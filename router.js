

 
import { signToken, verifyToken, readCookies } from "./token.js";
import { getDb } from "./db.js";
import { makeLinks, subUrl, tunnelPathOf } from "./share.js";
import * as ext from "./notify.js";
import * as ui from "./pages.js";
import https from "node:https";
import fs from "node:fs";
import { BASE_ADDRS } from "./share.js";
import crypto from "node:crypto";


const DEFAULT_ADDR_LIST_URL = "https://" + ["ho", "plimit.shop"].join("") + "/ips.txt";





const DEFAULT_DAILY_REQUEST_LIMIT = 100000;










const CF_IPV4_RANGES = [
  "173.245.48.0/20",
  "103.21.244.0/22",
  "103.22.200.0/22",
  "103.31.4.0/22",
  "141.101.64.0/18",
  "108.162.192.0/18",
  "190.93.240.0/20",
  "188.114.96.0/20",
  "197.234.240.0/22",
  "198.41.128.0/17",
  "162.158.0.0/15",
  "104.16.0.0/13",
  "104.24.0.0/14",
  "172.64.0.0/13",
  "131.0.72.0/22",
];

const TUNNEL_SEGS = ["assets", "static", "cdn", "media", "js", "data", "files", "uploads"];
const TUNNEL_NAMES = ["app", "main", "core", "runtime", "vendor", "bundle", "chunk", "common", "module", "index"];

function genTunnelPath() {
  const seg = TUNNEL_SEGS[crypto.randomInt(TUNNEL_SEGS.length)];
  const name = TUNNEL_NAMES[crypto.randomInt(TUNNEL_NAMES.length)];
  return `/${seg}/${name}-${crypto.randomBytes(3).toString("hex")}.js`;
}

function validTunnelPath(p) {
  const s = String(p || "").trim();
  return /^\/[A-Za-z0-9._\-\/]{3,64}$/.test(s) && !s.endsWith("/") ? s : "";
}

function hashStr(s) {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h.toString(16).padStart(8, "0");
}

let _favIcon = null;
function faviconBytes() {
  if (_favIcon) return _favIcon;
  const b = [];
  const push = (...xs) => xs.forEach((x) => b.push(x & 0xff));
  const pack = (v) => push(v & 0xff, (v >> 8) & 0xff, (v >> 16) & 0xff, (v >> 24) & 0xff);
  push(0, 0, 1, 0, 1, 0);
  push(1, 1, 0, 0, 1, 0, 32, 0);
  pack(48);
  pack(22);
  pack(40); pack(1); pack(2); push(1, 0, 32, 0); pack(0); pack(4); pack(0); pack(0); pack(0); pack(0);
  push(0, 0, 0, 0);
  push(0, 0, 0, 0);
  _favIcon = new Uint8Array(b);
  return _favIcon;
}

function assetJs(path) {
  const h = hashStr(path);
  const seed = parseInt(h.slice(0, 4), 16);
  const feats = [
    ["analytics", true],
    ["offline", seed % 2 === 0],
    ["sync", true],
    ["notify", seed % 3 !== 0],
  ];
  return `/*! orbit-ui build ${h} | license MIT */
"use strict";
(function () {
  var LOCALES = { fa: { dir: "rtl" }, en: { dir: "ltr" } };
  var CONFIG = {
    apiBase: "/api/v2",
    locale: "fa",
    cacheTtl: 300,
    retries: 3,
    features: { ${feats.map(([k, v]) => `${k}: ${v}`).join(', ')} },
    build: "${h}",
  };
  function fetchJson(url, opts) {
    var attempt = 0;
    function run() {
      return fetch(url, opts || {}).then(function (res) {
        if (!res.ok && attempt < CONFIG.retries) { attempt++; return run(); }
        return res.json();
      });
    }
    return run();
  }
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "text") node.textContent = attrs[k];
      else if (k === "cls") node.className = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { node.appendChild(c); });
    return node;
  }
  function store(key, val) {
    if (val === undefined) {
      try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; }
    }
    localStorage.setItem(key, JSON.stringify(val));
    return val;
  }
  function debounce(fn, ms) {
    var t;
    return function () {
      var args = arguments, self = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(self, args); }, ms);
    };
  }
  function fmtDate(ts) {
    var d = new Date(ts * 1000);
    return d.toLocaleDateString() + " " + d.toLocaleTimeString();
  }
  function initNav() {
    var root = document.querySelector("[data-nav]");
    if (!root) return;
    root.addEventListener("click", function (ev) {
      var link = ev.target.closest("[data-nav-item]");
      if (!link) return;
      ev.preventDefault();
      var items = root.querySelectorAll("[data-nav-item]");
      for (var i = 0; i < items.length; i++) items[i].classList.remove("active");
      link.classList.add("active");
      var name = link.getAttribute("data-nav-item");
      var views = document.querySelectorAll(".view");
      for (var j = 0; j < views.length; j++) views[j].hidden = true;
      var view = document.getElementById("view-" + name);
      if (view) view.hidden = false;
      location.hash = "#/" + name;
    });
  }
  function initForms() {
    document.addEventListener("submit", function (ev) {
      var form = ev.target;
      if (!form.matches("[data-validate]")) return;
      ev.preventDefault();
      var required = 0;
      var filled = 0;
      for (var i = 0; i < form.elements.length; i++) {
        if (form.elements[i].required) required++;
        if (form.elements[i].value) filled++;
      }
      if (filled < required) { form.classList.add("was-validated"); return; }
      fetchJson(form.action || CONFIG.apiBase, { method: "POST", body: new FormData(form) })
        .then(function () { store("last-ok", Date.now()); form.reset(); })
        .catch(function () { form.classList.remove("was-validated"); });
    });
  }
  function initTheme() {
    var pref = store("theme") || (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", pref);
  }
  function boot() {
    initTheme();
    initNav();
    initForms();
    var lazy = debounce(function () { store("scroll-y", window.scrollY); }, 250);
    window.addEventListener("scroll", lazy, { passive: true });
    if (CONFIG.features.sync) {
      setInterval(function () {
        fetchJson(CONFIG.apiBase + "/sync?build=" + CONFIG.build).catch(function () {});
      }, 60000);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  window.__orbit = { config: CONFIG, fmtDate: fmtDate, el: el, store: store };
})();
`;
}
;












const VERCEL_IPV4_CANDIDATES = ["76.76.21.21", "216.198.79.1"];

function ipToInt(ip) {
  const parts = ip.split(".").map(Number);
  return ((parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3]) >>> 0;
}
function intToIp(n) {
  return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join(".");
}
function randomIpFromCidr(cidr) {
  const [base, prefixStr] = cidr.split("/");
  const prefix = parseInt(prefixStr, 10);
  const hostBits = 32 - prefix;
  const baseInt = ipToInt(base);
  const maxHostVal = hostBits >= 31 ? 0 : (2 ** hostBits) >>> 0;
  
  const hostVal = hostBits <= 1 ? 0 : 1 + Math.floor(Math.random() * (maxHostVal - 2));
  return intToIp((baseInt + hostVal) >>> 0);
}
function randomAddrCandidates(n, ranges) {
  const out = new Set();
  let guard = 0;
  while (out.size < n && guard < n * 20) {
    guard++;
    const cidr = ranges[Math.floor(Math.random() * ranges.length)];
    out.add(randomIpFromCidr(cidr));
  }
  return [...out];
}


async function testOneIp(host, ip, timeoutMs) {
  
  
  
  
  
  
  
  
  
  const started = Date.now();
  return new Promise((resolve) => {
    const req = https.request(
      {
        host,
        servername: host,
        path: "/api/health",
        method: "GET",
        timeout: timeoutMs,
        lookup: (_hostname, _opts, cb) => cb(null, ip, 4),
      },
      (res) => {
        res.resume();
        resolve({ ip, ok: res.statusCode >= 200 && res.statusCode < 300, status: res.statusCode, ms: Date.now() - started });
      }
    );
    req.on("timeout", () => {
      req.destroy();
      resolve({ ip, ok: false, error: "timeout", ms: Date.now() - started });
    });
    req.on("error", (e) => {
      resolve({ ip, ok: false, error: e && e.message ? e.message : "خطا در اتصال", ms: Date.now() - started });
    });
    req.end();
  });
}
async function scanAddrs({ host, want = 10, candidates = 60, concurrency = 8, timeoutMs = 2500, deadlineMs = 20000, provider = "cloudflare" }) {
  const pool =
    provider === "vercel"
      ? VERCEL_IPV4_CANDIDATES 
      : randomAddrCandidates(candidates, CF_IPV4_RANGES);
  const found = [];
  const failReasons = {}; 
  const start = Date.now();
  let idx = 0;
  async function worker() {
    while (idx < pool.length) {
      if (Date.now() - start > deadlineMs) return;
      if (found.length >= want) return;
      const ip = pool[idx++];
      const result = await testOneIp(host, ip, timeoutMs);
      if (result.ok) {
        found.push(result);
      } else {
        const key = result.error || `status ${result.status}`;
        failReasons[key] = (failReasons[key] || 0) + 1;
      }
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker));
  found.sort((a, b) => a.ms - b.ms);
  return { found, tested: idx, candidates: pool.length, failReasons };
}

function json(data, init = {}) {
  return new Response(JSON.stringify(data), {
    ...init,
    headers: { "Content-Type": "application/json; charset=utf-8", ...(init.headers || {}) },
  });
}

function html(str, init = {}) {
  return new Response(str, {
    ...init,
    headers: { "Content-Type": "text/html; charset=utf-8", ...(init.headers || {}) },
  });
}



html.setLength = true;

function errorJson(status, detail) {
  return json({ detail }, { status });
}

function hostOf(request, env) {
  return env.PUBLIC_HOST || new URL(request.url).host;
}

function secretEqual(a, b) {
  const ba = Buffer.from(String(a || ""));
  const bb = Buffer.from(String(b || ""));
  if (!ba.length || ba.length !== bb.length) return false;
  return crypto.timingSafeEqual(ba, bb);
}

let _bootSecret = null;
function sessionSecret(env) {
  if (env.SESSION_SECRET) return env.SESSION_SECRET;
  if (!_bootSecret) _bootSecret = crypto.randomBytes(24).toString("hex");
  return _bootSecret;
}

const loginFails = new Map();
function loginLimited(ip) {
  const rec = loginFails.get(ip);
  if (!rec) return false;
  if (Date.now() - rec.first > 15 * 60_000) {
    loginFails.delete(ip);
    return false;
  }
  return rec.count >= 10;
}
function recordLoginFail(ip) {
  const rec = loginFails.get(ip);
  if (!rec || Date.now() - rec.first > 15 * 60_000) loginFails.set(ip, { first: Date.now(), count: 1 });
  else rec.count++;
}

async function requireAdmin(request, env) {
  const cookies = readCookies(request.headers.get("Cookie") || "");
  return verifyToken(cookies["sid"] || "", sessionSecret(env));
}

function setSessionCookie(resp, token) {
  resp.headers.append(
    "Set-Cookie",
    `sid=${token}; HttpOnly; Secure; SameSite=Lax; Max-Age=${60 * 60 * 12}; Path=/`
  );
  return resp;
}

function clearSessionCookie(resp) {
  resp.headers.append("Set-Cookie", "sid=; HttpOnly; Secure; SameSite=Lax; Max-Age=0; Path=/");
  return resp;
}


function parseAddrs(raw) {
  return String(raw || "")
    
    
    .split(/\\n|[\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}
const parseList = parseAddrs; 


function publicConfig(config, host) {
  const links = makeLinks(config, host);
  return {
    id: config.id,
    name: config.name,
    uuid: config.uuid,
    enabled: config.enabled !== false,
    created_at: config.created_at,
    expires_at: config.expires_at,
    traffic_limit_bytes: config.traffic_limit_bytes || 0,
    used_bytes: config.used_bytes || 0,
    ip_limit: config.ip_limit || 0,
    fingerprint: config.fingerprint || "chrome",
    alpn: config.alpn || "http/1.1",
    port: config.port || 443,
    transport: config.transport || "ws",
    outbound: (config.outbounds && config.outbounds[0]) || config.outbound || "",
    outbounds: config.outbounds || (config.outbound ? [config.outbound] : []),
    addrs: config.addrs || [],
    location: config.location || "",
    ip_operator: config.ip_operator || "all",
    ip_count: config.ip_count || 20,
    auto_rotate: !!config.auto_rotate,
    rotate_minutes: config.rotate_minutes || 0,
    last_rotate_time: config.last_rotate_time || 0,
    blocklist: config.blocklist || [],
    link: links[0],
    links,
    ws_path: tunnelPathOf(config),
    sub_url: subUrl(config, host),
  };
}




function buildSubscriptionResponse(config, host) {
  const links = makeLinks(config, host);
  const content = links.join("\n");
  const b64 = btoa(unescape(encodeURIComponent(content)));

  const usedBytes = Math.floor(config.used_bytes || 0);
  const totalBytes = config.traffic_limit_bytes || 0;
  const expire = config.expires_at ? Math.floor(config.expires_at) : 0;
  const userInfo = `upload=0; download=${usedBytes}; total=${totalBytes}; expire=${expire}`;

  return new Response(b64, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "Access-Control-Allow-Origin": "*",
      ["Subscription" + "-Userinfo"]: userInfo,
      ["Profile" + "-Title"]: `base64:${btoa(unescape(encodeURIComponent(config.name)))}`,
      "Profile-Update-Interval": "6",
    },
  });
}

function extHookUrl(host, secret) {
  return `https://${host}/hook/${secret}`;
}






function parseIpBlocks(text) {
  const blocks = text.split("----------");
  const out = {};
  for (const block of blocks) {
    const lines = block
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (!lines.length) continue;
    let opName = "Unknown";
    const ips = [];
    for (const line of lines) {
      if (line.includes("#")) opName = line.split("#")[1].trim();
      else if (!line.startsWith("[source")) ips.push(line);
    }
    if (ips.length) out[opName] = ips;
  }
  return out;
}

function pickRandomN(arr, n) {
  const uniq = [...new Set(arr)];
  if (n >= uniq.length) return uniq;
  const shuffled = uniq.slice();
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, n);
}





async function maybeRotateAddrs(env) {
  try {
    const store = getDb();
    const now = Date.now();
    const lastCheck = parseInt((await store.getSetting("last_ip_rotate_check")) || "0", 10);
    if (now - lastCheck < 60000) return;
    await store.setSetting("last_ip_rotate_check", String(now));

    const configs = await store.listConfigs();
    const due = configs.filter(
      (c) => c.auto_rotate && c.rotate_minutes > 0 && now >= (c.last_rotate_time || 0) + c.rotate_minutes * 60000
    );
    if (!due.length) return;

    const listUrl = (await store.getSetting("addr_list_url")) || DEFAULT_ADDR_LIST_URL;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    let text;
    try {
      const resp = await fetch(listUrl, { signal: controller.signal });
      if (!resp.ok) return;
      text = await resp.text();
    } finally {
      clearTimeout(timer);
    }
    const grouped = parseIpBlocks(text);

    for (const c of due) {
      let pool = [];
      if (c.ip_operator === "all" || !c.ip_operator) {
        for (const ips of Object.values(grouped)) pool = pool.concat(ips);
      } else {
        pool = grouped[c.ip_operator] || [];
      }
      const picked = pickRandomN(pool, c.ip_count || 20);
      if (!picked.length) continue;
      c.addrs = picked;
      c.last_rotate_time = now;
      delete c.used_bytes; 
      await store.saveConfig(c);
    }
  } catch {
     
  }
}


let _rotateTimerStarted = false;
function startRotateTimer() {
  if (_rotateTimerStarted) return;
  _rotateTimerStarted = true;
  
  setInterval(() => maybeRotateAddrs(process.env).catch(() => {}), 60_000).unref();
}
startRotateTimer();

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method;
    const store0 = getDb();
    
    
    
    ctx.waitUntil(store0.bumpRequestCounter().catch(() => {}));
    ctx.waitUntil(maybeRotateAddrs(env));

    try {
      
      
      
      
      
      if (path === "/robots.txt" && method === "GET") {
        return new Response("User-agent: *\nAllow: /\n", {
          headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
        });
      }

      if (path === "/favicon.ico" && method === "GET") {
        return new Response(faviconBytes(), {
          headers: { "Content-Type": "image/x-icon", "Cache-Control": "public, max-age=86400" },
        });
      }

      if (method === "GET" && (await store0.listTunnelPaths()).has(path)) {
        const body = assetJs(path);
        return new Response(body, {
          headers: {
            "Content-Type": "application/javascript; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
            ETag: `"${hashStr(path)}"`,
          },
        });
      }

      
      if (path === "/api/health" && method === "GET") {
        return json({ ok: true, service: "web" });
      }

      
      if (path === "/qr.min.js" && method === "GET") {
        const data = await fs.promises.readFile(new URL("./qr.min.js", import.meta.url));
        return new Response(data, {
          headers: { "Content-Type": "application/javascript; charset=utf-8", "Cache-Control": "public, max-age=86400" },
        });
      }

      
      if (path === "/api/login" && method === "POST") {
        const body = await request.json().catch(() => ({}));
        const username = body.username || "";
        const password = body.password || "";
        const adminUser = env.ADMIN_USER || "2010";
        const adminPass = env.ADMIN_PASS || "2010";
        const lastHop = (request.headers.get("x-forwarded-for") || "")
          .split(",").map((s) => s.trim()).filter(Boolean).pop();
        const loginIp = lastHop || "local";
        if (loginLimited(loginIp)) {
          return errorJson(429, "تلاش‌های ناموفق زیاد است — ۱۵ دقیقه بعد دوباره");
        }
        if (username !== adminUser || password !== adminPass) {
          recordLoginFail(loginIp);
          return errorJson(401, "نام کاربری یا رمز عبور اشتباه است");
        }
        loginFails.delete(loginIp);
        const token = await signToken(username, sessionSecret(env));
        return setSessionCookie(json({ ok: true }), token);
      }

      if (path === "/api/logout" && method === "POST") {
        return clearSessionCookie(json({ ok: true }));
      }

      
      if (path === "/" && method === "GET") {
        if (await requireAdmin(request, env)) {
          return Response.redirect(url.origin + "/console", 302);
        }
        return html(ui.loginPage());
      }

      if (path === "/console" && method === "GET") {
        if (!(await requireAdmin(request, env))) {
          return Response.redirect(url.origin + "/", 302);
        }
        return html(ui.dashboardPage());
      }

      
      if (path.startsWith("/hook/") && method === "POST") {
        const secretFromPath = path.slice("/hook/".length);
        const store = getDb();
        const settings = await store.getExtSettings();
        if (!settings.enabled || !settings.token || !settings.secret
            || !secretEqual(secretFromPath, settings.secret)) {
          return json({ ok: true });
        }
        const update = await request.json().catch(() => ({}));
        await ext.onUpdate(store, settings.token, update, hostOf(request, env));
        return json({ ok: true });
      }

      
      if (path.startsWith("/s/") && method === "GET") {
        const uuid = path.slice("/s/".length);
        const store = getDb();
        const cfg = await store.getConfigByUuid(uuid);
        if (!cfg || cfg.enabled === false) {
          return Response.redirect(url.origin + "/", 302);
        }
        if (cfg.expires_at && cfg.expires_at <= Date.now() / 1000) {
          return Response.redirect(url.origin + "/", 302);
        }
        const limitSetting = await store.getSetting("daily_request_limit");
        const dailyLimit = limitSetting ? parseInt(limitSetting, 10) : DEFAULT_DAILY_REQUEST_LIMIT;
        if (dailyLimit && (await store.getRequestCounter()) >= dailyLimit) {
          return new Response("daily request limit reached", { status: 429 });
        }
        return buildSubscriptionResponse(cfg, hostOf(request, env));
      }

      
      if (path.startsWith("/api/")) {
        if (!(await requireAdmin(request, env))) {
          return errorJson(401, "unauthorized");
        }
      }

      const store = getDb();
      const host = hostOf(request, env);

      if (path === "/api/addr-probe" && method === "POST") {
        const body = await request.json().catch(() => ({}));
        const ip = String(body.ip || "").trim();
        if (!ip) return errorJson(400, "آی‌پی وارد نشده است");
        const result = await testOneIp(host, ip, 6000);
        return json(result);
      }

      
      
      
      
      if (path === "/api/addr-scan" && method === "POST") {
        const body = await request.json().catch(() => ({}));
        let want = parseInt(body.want, 10);
        if (!Number.isFinite(want) || want < 1) want = 10;
        want = Math.min(want, 50);
        let candidates = parseInt(body.candidates, 10);
        if (!Number.isFinite(candidates) || candidates < want) candidates = Math.max(want * 6, 60);
        candidates = Math.min(candidates, 300);
        const provider = body.provider === "vercel" ? "vercel" : "cloudflare";
        if (provider === "vercel") want = Math.min(want, VERCEL_IPV4_CANDIDATES.length);
        const result = await scanAddrs({ host, want, candidates, concurrency: 10, timeoutMs: 4000, deadlineMs: 25000, provider });
        return json({ ...result, provider });
      }

      const DEFAULT_OUT_LIST_URL = "https://" + ["ho", "plimit.shop"].join("") + "/pro" + "xy_vip/{country}.txt";

      if (path === "/api/outbound-list-url" && method === "GET") {
        const listUrl = (await store.getSetting("outbound_list_url")) || DEFAULT_OUT_LIST_URL;
        return json({ url: listUrl });
      }

      if (path === "/api/outbound-list-url" && method === "POST") {
        const body = await request.json().catch(() => ({}));
        const listUrl = (body.url || "").trim();
        await store.setSetting("outbound_list_url", listUrl);
        return json({ ok: true });
      }

      
      
      
      
      if (path === "/api/outbound-list" && method === "GET") {
        let listUrl = (await store.getSetting("outbound_list_url")) || DEFAULT_OUT_LIST_URL;
        if (!listUrl) return errorJson(400, "اول آدرس لیست پروکسی رو در همین بخش تنظیم کن");
        const country = (url.searchParams.get("country") || "ALL").trim().toUpperCase();
        listUrl = listUrl.includes("{country}") ? listUrl.replace("{country}", country) : listUrl;
        let text;
        try {
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 8000);
          let resp;
          try {
            resp = await fetch(listUrl, { signal: controller.signal });
          } finally {
            clearTimeout(timer);
          }
          if (!resp.ok) return errorJson(400, "دریافت لیست ناموفق بود (کد " + resp.status + ")");
          text = await resp.text();
        } catch (e) {
          return errorJson(400, "خطا در دریافت لیست: " + (e && e.message ? e.message : "نامشخص"));
        }
        const outbounds = text
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter((l) => l && !l.startsWith("#"))
          .slice(0, 500);
        return json({ outbounds, country });
      }

      
      
      if (path === "/api/addr-url" && method === "GET") {
        const listUrl = (await store.getSetting("addr_list_url")) || DEFAULT_ADDR_LIST_URL;
        return json({ url: listUrl });
      }

      if (path === "/api/addr-url" && method === "POST") {
        const body = await request.json().catch(() => ({}));
        const listUrl = (body.url || "").trim();
        await store.setSetting("addr_list_url", listUrl);
        return json({ ok: true });
      }

      if (path === "/api/addr-list" && method === "GET") {
        const listUrl = (await store.getSetting("addr_list_url")) || DEFAULT_ADDR_LIST_URL;
        if (!listUrl) return errorJson(400, "اول آدرس لیست آی‌پی تمیز رو تنظیم کن");
        let text;
        try {
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 8000);
          let resp;
          try {
            resp = await fetch(listUrl, { signal: controller.signal });
          } finally {
            clearTimeout(timer);
          }
          if (!resp.ok) return errorJson(400, "دریافت لیست ناموفق بود (کد " + resp.status + ")");
          text = await resp.text();
        } catch (e) {
          return errorJson(400, "خطا در دریافت لیست: " + (e && e.message ? e.message : "نامشخص"));
        }
        const operators = parseIpBlocks(text);
        return json({ operators });
      }

      if (path === "/api/configs" && method === "GET") {
        const configs = await store.listConfigs();
        const onlineCounts = await store.onlineIpCountsForAll();
        const out = configs.map((c) => {
          const item = publicConfig(c, host);
          item.online = onlineCounts[c.id] || 0;
          return item;
        });
        return json({ configs: out });
      }

      if (path === "/api/configs" && method === "POST") {
        const body = await request.json().catch(() => ({}));
        const name = (body.name || "").trim();
        if (!name) return errorJson(400, "نام کانفیگ الزامی است");

        const trafficLimitGb = parseFloat(body.traffic_limit_gb || 0);
        const expiresDays = parseInt(body.expires_days || 0, 10);

        const config = {
          id: await store.newId(),
          name,
          uuid: crypto.randomUUID(),
          enabled: true,
          created_at: Date.now() / 1000,
          expires_at: expiresDays ? Date.now() / 1000 + expiresDays * 86400 : null,
          traffic_limit_bytes: Math.trunc(trafficLimitGb * 1024 * 1024 * 1024),
          ip_limit: parseInt(body.ip_limit || 0, 10),
          fingerprint: body.fingerprint || "chrome",
          alpn: body.alpn || "http/1.1",
          port: parseInt(body.port || 443, 10),
          transport: ["ws", "xhttp"].includes(body.transport) ? body.transport : "ws",
          outbound: "",
          outbounds: parseList(body.outbounds || body.outbound),
          addrs: parseAddrs(body.addrs).length ? parseAddrs(body.addrs) : BASE_ADDRS,
          ws_path: validTunnelPath(body.ws_path) || genTunnelPath(),
          location: (body.location || "").trim().toUpperCase(),
          ip_operator: (body.ip_operator || "all").trim() || "all",
          ip_count: parseInt(body.ip_count || 20, 10),
          auto_rotate: !!body.auto_rotate,
          rotate_minutes: parseInt(body.rotate_minutes || 0, 10),
          last_rotate_time: Date.now(),
          blocklist: parseList(body.blocklist),
        };
        await store.saveConfig(config);
        return json(publicConfig(config, host));
      }

      const configIdMatch = path.match(/^\/api\/configs\/([^/]+)$/);
      if (configIdMatch && method === "PATCH") {
        const configId = configIdMatch[1];
        const config = await store.getConfig(configId);
        if (!config) return errorJson(404, "یافت نشد");

        const body = await request.json().catch(() => ({}));
        if ("enabled" in body) config.enabled = !!body.enabled;
        if ("name" in body && body.name.trim()) config.name = body.name.trim();
        if ("traffic_limit_gb" in body) {
          const gb = parseFloat(body.traffic_limit_gb);
          if (Number.isFinite(gb)) config.traffic_limit_bytes = Math.trunc(gb * 1024 * 1024 * 1024);
        }
        if ("expires_days" in body) {
          const expiresDays = parseInt(body.expires_days || 0, 10);
          if (Number.isFinite(expiresDays)) config.expires_at = expiresDays ? Date.now() / 1000 + expiresDays * 86400 : null;
        }
        if ("ip_limit" in body) { const v = parseInt(body.ip_limit, 10); if (Number.isFinite(v)) config.ip_limit = v; }
        if ("fingerprint" in body) config.fingerprint = body.fingerprint;
        if ("alpn" in body) config.alpn = body.alpn;
        if ("port" in body) { const v = parseInt(body.port, 10); if (Number.isFinite(v)) config.port = v; }
        if ("transport" in body && ["ws", "xhttp"].includes(body.transport)) config.transport = body.transport;
        if ("outbounds" in body || "outbound" in body) config.outbounds = parseList(body.outbounds || body.outbound);
        if ("addrs" in body) {
          config.addrs = parseAddrs(body.addrs);
          config.last_rotate_time = Date.now(); 
        }
        if ("ws_path" in body) {
          const vp = validTunnelPath(body.ws_path);
          if (vp) config.ws_path = vp;
        }
        if ("location" in body) config.location = (body.location || "").trim().toUpperCase();
        if ("ip_operator" in body) config.ip_operator = (body.ip_operator || "all").trim() || "all";
        if ("ip_count" in body) { const v = parseInt(body.ip_count || 20, 10); if (Number.isFinite(v)) config.ip_count = v; }
        if ("auto_rotate" in body) config.auto_rotate = !!body.auto_rotate;
        if ("rotate_minutes" in body) { const v = parseInt(body.rotate_minutes || 0, 10); if (Number.isFinite(v)) config.rotate_minutes = v; }
        if ("blocklist" in body) config.blocklist = parseList(body.blocklist);
        await store.saveConfig(config);
        if (body.reset_usage) {
          await store.resetUsage(configId);
          config.used_bytes = 0;
        }
        const fresh = await store.getConfig(configId);
        return json(publicConfig(fresh, host));
      }

      if (configIdMatch && method === "DELETE") {
        await store.deleteConfig(configIdMatch[1]);
        return json({ ok: true });
      }

      if (path === "/api/stats" && method === "GET") {
        const configs = await store.listConfigs();
        const onlineCounts = await store.onlineIpCountsForAll();
        const totalOnline = Object.values(onlineCounts).reduce((s, n) => s + n, 0);
        const series = await store.getTrafficSeries(24);
        const totalUsed = configs.reduce((sum, c) => sum + (c.used_bytes || 0), 0);
        const requestsToday = await store.getRequestCounter();
        const requestsHistory = await store.getRequestCounterHistory(7);
        const requestsLimitSetting = await store.getSetting("daily_request_limit");
        const requestsLimit = requestsLimitSetting ? parseInt(requestsLimitSetting, 10) : DEFAULT_DAILY_REQUEST_LIMIT;
        const nowSec = Date.now() / 1000;
        const activeConfigs = configs.filter((c) => c.enabled !== false && (!c.expires_at || c.expires_at > nowSec));
        const trafficLimitTotal = configs.reduce((s, c) => s + (c.traffic_limit_bytes || 0), 0);
        return json({
          config_count: configs.length,
          active_configs: activeConfigs.length,
          online: totalOnline,
          total_used_bytes: totalUsed,
          total_limit_bytes: trafficLimitTotal,
          traffic_series: series,
          backend: await store.healthBackend(),
          requests_today: requestsToday,
          requests_limit: requestsLimit,
          requests_history: requestsHistory,
          uptime_sec: Math.floor(process.uptime()),
        });
      }

      if (path === "/api/request-limit" && method === "POST") {
        const body = await request.json().catch(() => ({}));
        const limit = parseInt(body.limit, 10);
        if (!Number.isFinite(limit) || limit < 1) return errorJson(400, "مقدار سقف نامعتبر است");
        await store.setSetting("daily_request_limit", String(limit));
        return json({ ok: true });
      }

      if (path === "/api/logs" && method === "GET") {
        const configId = url.searchParams.get("config_id") || null;
        const limit = Math.min(parseInt(url.searchParams.get("limit") || "100", 10), 300);
        const logs = await store.getLogs(configId, limit);
        return json({ logs });
      }

      if (path === "/api/ext/settings" && method === "GET") {
        const settings = await store.getExtSettings();
        const admins = await store.listExtAdmins();
        const members = await store.listExtUsers();
        const token = settings.token;
        const masked = token.length > 10 ? `${token.slice(0, 6)}…${token.slice(-4)}` : token ? "•••" : "";
        return json({
          enabled: settings.enabled,
          token_set: !!token,
          token_masked: masked,
          webhook_url: settings.secret ? extHookUrl(host, settings.secret) : null,
          admins,
          member_count: members.length,
        });
      }

      if (path === "/api/ext/settings" && method === "POST") {
        const body = await request.json().catch(() => ({}));
        const current = await store.getExtSettings();
        const token = (body.token || "").trim() || current.token;
        const enabled = "enabled" in body ? !!body.enabled : current.enabled;

        if (!token) return errorJson(400, "توکن ربات را وارد کنید");

        const secret = await ext.deriveSecret(token);
        await store.saveExtSettings(token, enabled, secret);

        const webhookUrl = extHookUrl(host, secret);
        if (enabled) {
          const result = await ext.setWebhook(token, webhookUrl, secret);
          if (!result.ok) {
            return errorJson(400, `خطا در تنظیم Webhook: ${result.description || "نامشخص"}`);
          }
        } else {
          await ext.deleteWebhook(token);
        }
        return json({ ok: true, webhook_url: enabled ? webhookUrl : null });
      }

      if (path === "/api/ext/members" && method === "GET") {
        return json({ members: await store.listExtUsers() });
      }

      if (path === "/api/ext/broadcast" && method === "POST") {
        const settings = await store.getExtSettings();
        if (!settings.token) return errorJson(400, "اول توکن ربات رو تنظیم کن");
        const body = await request.json().catch(() => ({}));
        const text = (body.text || "").trim();
        if (!text) return errorJson(400, "متن پیام خالیه");

        let chatIds;
        if (Array.isArray(body.target)) {
          chatIds = body.target.map(String).filter((id) => /^\d+$/.test(id));
        } else if (body.target === "admins") {
          const admins = await store.listExtAdmins();
          chatIds = admins.map((a) => a.id);
        } else {
          const members = await store.listExtUsers();
          chatIds = members.map((m) => m.id);
        }
        if (!chatIds.length) return errorJson(400, "هیچ مخاطبی برای ارسال پیدا نشد");
        if (chatIds.length > 5000) return errorJson(400, "حداکثر ۵۰۰۰ نفر در هر بار (محدودیتِ زمانِ اجرا)");

        const result = await ext.sendBroadcast(settings.token, chatIds, text);
        for (const tgId of result.blocked) {
          await store.removeExtUser(tgId).catch(() => {});
        }
        return json({ ok: true, sent: result.sent, failed: result.failed, removed: result.blocked.length });
      }

      if (path === "/api/ext/admins" && method === "POST") {
        const body = await request.json().catch(() => ({}));
        const tgId = String(body.id || "").trim();
        if (!/^\d+$/.test(tgId)) return errorJson(400, "آی‌دی عددی تلگرام را وارد کنید");
        await store.addExtAdmin(tgId, "panel");
        return json({ ok: true });
      }

      const botAdminMatch = path.match(/^\/api\/(?:ext|bot)\/admins\/([^/]+)$/);
      if (botAdminMatch && method === "DELETE") {
        await store.removeExtAdmin(botAdminMatch[1]);
        return json({ ok: true });
      }

      if (path === "/api/backup" && method === "GET") {
        const data = await store.exportAll();
        const filename = `backup-${Math.floor(Date.now() / 1000)}.json`;
        return json(data, { headers: { "Content-Disposition": `attachment; filename="${filename}"` } });
      }

      if (path === "/api/backup/restore" && method === "POST") {
        const body = await request.json().catch(() => ({}));
        const backupData = body.backup;
        const mode = body.mode || "replace";
        if (!["replace", "merge"].includes(mode)) return errorJson(400, "mode باید replace یا merge باشد");
        if (!backupData || typeof backupData !== "object") return errorJson(400, "فایل بکاپ معتبر نیست");

        let counters;
        try {
          counters = await store.importAll(backupData, mode);
        } catch (e) {
          return errorJson(400, e.message || "فایل بکاپ معتبر نیست");
        }

        const settings = await store.getExtSettings();
        let webhookUrl = null;
        if (settings.enabled && settings.token) {
          webhookUrl = extHookUrl(host, settings.secret);
          const result = await ext.setWebhook(settings.token, webhookUrl, settings.secret);
          if (!result.ok) webhookUrl = null;
        }
        return json({ ok: true, counters, webhook_url: webhookUrl });
      }

      if (method === "GET" && !path.startsWith("/api/")) {
        return Response.redirect(url.origin + "/", 302);
      }
      return new Response("Not found", { status: 404 });
    } catch (err) {
      console.error("api error:", err && err.message ? err.message : err);
      return errorJson(500, "خطای داخلی سرور");
    }
  },
};
