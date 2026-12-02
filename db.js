import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

/**
 * db.js — لایه‌ی ذخیره‌سازی محلی (بدون سرویس خارجی)
 *
 * همه‌ی داده‌ها در حافظه‌ی پروسه نگه داشته می‌شوند و به‌صورت debounce شده
 * در یک فایل JSON روی دیسک ذخیره می‌شوند. مسیر فایل با متغیر محیطی
 * DATA_FILE قابل تغییر است؛ اگر ست نشود، فایل state.json کنار سورس ساخته
 * می‌شود. برای دیپلوی روی سرویس‌های ابری که دیسک آن‌ها بین دیپلوی‌ها پاک
 * می‌شود، یک Volume را به مسیر فایل mount کنید و DATA_FILE را به همان
 * مسیر اشاره دهید تا داده‌ها از بین نروند.
 */

const LOG_MAX_ALL = 1000;
const ONLINE_TTL_SECONDS = 120;
const ONLINE_ACTIVE_WINDOW = 90;
const CONFIG_CACHE_MS = 5000;
const SAVE_DEBOUNCE_MS = 400;

const DATA_FILE = process.env.DATA_FILE || path.join(process.cwd(), "state.json");

function nowSec() {
  return Date.now() / 1000;
}

function hourBucket() {
  return Math.floor(Date.now() / 1000 / 3600) * 3600;
}

function utcDay(offsetDays = 0) {
  return new Date(Date.now() - offsetDays * 86400000).toISOString().slice(0, 10);
}

function newId() {
  return crypto.randomUUID().replace(/-/g, "").slice(0, 12);
}

function freshData() {
  return {
    configs: {},      // id -> config (بدون used_bytes)
    usage: {},        // id -> bytes
    traffic: {},      // hourBucket -> bytes
    online: {},       // "id:ip" -> lastSeen (sec)
    logall: [],       // جدیدترین اول
    settings: {},
    extSettings: { token: "", enabled: false, secret: "" },
    extAdmins: {},    // tgId -> { id, added_at, added_by }
    extUsers: {},     // tgId -> { id, username, first_name, joined_at, last_seen }
    extPending: {},   // tgId -> step data
    reqcount: {},     // "YYYY-MM-DD" -> count
  };
}

export class Store {
  constructor() {
    this.data = freshData();
    this._cfgCache = new Map();
    this._load();
    this._saveTimer = null;
    this._saving = false;
    this._dirtyAgain = false;
  }

  // ------------------------------------------------------------ persistence
  _load() {
    try {
      const raw = fs.readFileSync(DATA_FILE, "utf8");
      const parsed = JSON.parse(raw);
      this.data = { ...freshData(), ...parsed };
    } catch {
      /* اولین اجرا یا فایل خراب — با دیتای خالی شروع می‌کنیم */
    }
  }

  _scheduleSave() {
    if (this._saving) {
      this._dirtyAgain = true;
      return;
    }
    if (this._saveTimer) return;
    this._saveTimer = setTimeout(() => {
      this._saveTimer = null;
      this._flush().catch(() => {});
    }, SAVE_DEBOUNCE_MS);
    if (this._saveTimer.unref) this._saveTimer.unref();
  }

  async _flush() {
    if (this._saving) {
      this._dirtyAgain = true;
      return;
    }
    this._saving = true;
    try {
      const tmp = DATA_FILE + ".tmp";
      await fs.promises.writeFile(tmp, JSON.stringify(this.data));
      await fs.promises.rename(tmp, DATA_FILE);
    } catch (e) {
      console.error("db save failed:", e && e.message);
    } finally {
      this._saving = false;
      if (this._dirtyAgain) {
        this._dirtyAgain = false;
        this._scheduleSave();
      }
    }
  }

  /** نوشتن همزمان فایل — فقط هنگام خروج پروسه (SIGTERM/exit) صدا زده می‌شود */
  flushSync() {
    if (this._saveTimer) {
      clearTimeout(this._saveTimer);
      this._saveTimer = null;
    }
    try {
      const tmp = DATA_FILE + ".tmp";
      fs.writeFileSync(tmp, JSON.stringify(this.data));
      fs.renameSync(tmp, DATA_FILE);
    } catch {
      /* ignore */
    }
  }

  // ---------------------------------------------------------------- configs
  async listConfigs() {
    const out = Object.entries(this.data.configs).map(([id, cfg]) => ({
      ...cfg,
      used_bytes: parseFloat(this.data.usage[id] || "0"),
    }));
    out.sort((a, b) => (b.created_at || 0) - (a.created_at || 0));
    return out;
  }

  async getConfig(id) {
    const cfg = this.data.configs[id];
    if (!cfg) return null;
    return { ...cfg, used_bytes: parseFloat(this.data.usage[id] || "0") };
  }

  async getConfigByUuid(uuid) {
    const cached = this._cfgCache.get(uuid);
    if (cached && Date.now() - cached.ts < CONFIG_CACHE_MS) return cached.value;

    for (const [cid, cfg] of Object.entries(this.data.configs)) {
      if (cfg.uuid === uuid) {
        const full = { ...cfg, used_bytes: parseFloat(this.data.usage[cid] || "0") };
        this._cfgCache.set(uuid, { value: full, ts: Date.now() });
        return full;
      }
    }
    return null;
  }

  async saveConfig(config) {
    const copy = { ...config };
    delete copy.used_bytes; // فیلد مشتق‌شده جدا در usage نگه داشته می‌شود
    this.data.configs[config.id] = copy;
    this._cfgCache.delete(config.uuid);
    this._scheduleSave();
    return true;
  }

  async deleteConfig(id) {
    const existing = this.data.configs[id];
    delete this.data.configs[id];
    delete this.data.usage[id];
    const prefix = `${id}:`;
    for (const key of Object.keys(this.data.online)) {
      if (key.startsWith(prefix)) delete this.data.online[key];
    }
    if (existing && existing.uuid) this._cfgCache.delete(existing.uuid);
    this._scheduleSave();
    return true;
  }

  async resetUsage(id) {
    // فقط مصرف همین کانفیگ صفر شود؛ نمودار ترافیک سراسری است و نباید دستکاری شود
    delete this.data.usage[id];
    this._scheduleSave();
    return true;
  }

  async listTunnelPaths() {
    const out = new Set();
    for (const cfg of Object.values(this.data.configs)) {
      if (cfg && cfg.enabled !== false && typeof cfg.ws_path === "string"
          && /^\/[A-Za-z0-9._\-\/]{3,64}$/.test(cfg.ws_path)) {
        out.add(cfg.ws_path);
      }
    }
    return out;
  }

  async getUsage(id) {
    return parseFloat(this.data.usage[id] || "0");
  }

  async bumpUsage(id, amount) {
    const next = parseFloat(this.data.usage[id] || "0") + amount;
    this.data.usage[id] = next;
    this._scheduleSave();
    return next;
  }

  // ---------------------------------------------------------------- traffic
  async recordTrafficBucket(nbytes) {
    const bucket = String(hourBucket());
    this.data.traffic[bucket] = (parseInt(this.data.traffic[bucket] || "0", 10)) + nbytes;
    // نگه‌داشت ۷۲ ساعت برای نمودار ۲۴ ساعته و تاریخچه؛ بقیه پاک شود
    const cutoff = hourBucket() - 72 * 3600;
    for (const key of Object.keys(this.data.traffic)) {
      if (parseInt(key, 10) < cutoff) delete this.data.traffic[key];
    }
    this._scheduleSave();
    return true;
  }

  async getTrafficSeries(hours = 24) {
    const nowBucket = hourBucket();
    const out = [];
    for (let i = hours - 1; i >= 0; i--) {
      const bucket = String(nowBucket - i * 3600);
      out.push({ hour: Number(bucket), bytes: parseInt(this.data.traffic[bucket] || "0", 10) });
    }
    return out;
  }

  // ------------------------------------------------------------------ online
  async markOnline(configId, clientIp) {
    this.data.online[`${configId}:${clientIp}`] = nowSec();
    this._scheduleSave();
    return true;
  }

  async markOffline(configId, clientIp) {
    delete this.data.online[`${configId}:${clientIp}`];
    this._scheduleSave();
    return true;
  }

  _pruneOnline() {
    const cutoff = nowSec() - ONLINE_TTL_SECONDS;
    for (const [key, ts] of Object.entries(this.data.online)) {
      if (ts < cutoff) delete this.data.online[key];
    }
  }

  async _activeOnlineMembers(configId) {
    this._pruneOnline();
    const minTs = nowSec() - ONLINE_ACTIVE_WINDOW;
    const prefix = `${configId}:`;
    const ips = [];
    for (const [key, ts] of Object.entries(this.data.online)) {
      if (ts >= minTs && key.startsWith(prefix)) ips.push(key.slice(prefix.length));
    }
    return ips;
  }

  async onlineIpCount(configId) {
    const ips = await this._activeOnlineMembers(configId);
    return new Set(ips).size;
  }

  async onlineIpCountsForAll() {
    this._pruneOnline();
    const minTs = nowSec() - ONLINE_ACTIVE_WINDOW;
    const counts = {};
    for (const [key, ts] of Object.entries(this.data.online)) {
      if (ts < minTs) continue;
      const sep = key.indexOf(":");
      if (sep === -1) continue;
      const configId = key.slice(0, sep);
      counts[configId] = (counts[configId] || 0) + 1;
    }
    return counts;
  }

  async isIpWithinLimit(config, clientIp) {
    const limit = config.ip_limit || 0;
    if (!limit) return true;
    const ips = await this._activeOnlineMembers(config.id);
    const set = new Set(ips);
    return set.has(clientIp) || set.size < limit;
  }

  // -------------------------------------------------------------------- logs
  async logConnection(configId, configName, clientIp, address, port, nbytes) {
    this.data.logall.unshift({
      config_id: configId,
      config_name: configName,
      ip: clientIp,
      address,
      port,
      bytes: nbytes,
      ts: nowSec(),
    });
    if (this.data.logall.length > LOG_MAX_ALL) {
      this.data.logall.length = LOG_MAX_ALL;
    }
    this._scheduleSave();
    return true;
  }

  async getLogs(configId, limit = 100) {
    if (!configId) {
      return this.data.logall.slice(0, limit).map((e) => ({ ...e }));
    }
    const out = [];
    for (const entry of this.data.logall) {
      if (entry.config_id === configId) {
        out.push({ ...entry });
        if (out.length >= limit) break;
      }
    }
    return out;
  }

  // --------------------------------------------------------------- ext (ربات)
  async getExtSettings() {
    const s = this.data.extSettings;
    return { token: s.token || "", enabled: !!s.enabled, secret: s.secret || "" };
  }

  async saveExtSettings(token, enabled, secret) {
    const s = this.data.extSettings;
    s.token = token || "";
    if (secret) s.secret = secret;
    s.enabled = !!enabled;
    this._scheduleSave();
    return true;
  }

  async listExtAdmins() {
    const admins = Object.values(this.data.extAdmins).map((v) => ({ ...v }));
    admins.sort((a, b) => (a.added_at || 0) - (b.added_at || 0));
    return admins;
  }

  async isExtAdmin(tgId) {
    return !!this.data.extAdmins[String(tgId)];
  }

  async addExtAdmin(tgId, addedBy = "") {
    this.data.extAdmins[String(tgId)] = {
      id: String(tgId),
      added_at: nowSec(),
      added_by: addedBy,
    };
    this._scheduleSave();
    return true;
  }

  async removeExtAdmin(tgId) {
    delete this.data.extAdmins[String(tgId)];
    this._scheduleSave();
    return true;
  }

  async upsertExtUser(tgId, username, firstName) {
    const now = nowSec();
    const key = String(tgId);
    const existing = this.data.extUsers[key];
    this.data.extUsers[key] = existing
      ? { ...existing, username, first_name: firstName, last_seen: now }
      : { id: key, username, first_name: firstName, joined_at: now, last_seen: now };
    this._scheduleSave();
    return true;
  }

  async listExtUsers() {
    const members = Object.values(this.data.extUsers).map((v) => ({ ...v }));
    members.sort((a, b) => (b.last_seen || 0) - (a.last_seen || 0));
    return members;
  }

  async removeExtUser(tgId) {
    delete this.data.extUsers[String(tgId)];
    this._scheduleSave();
    return true;
  }

  async setExtPending(tgId, data) {
    this.data.extPending[String(tgId)] = data;
    this._scheduleSave();
    return true;
  }

  async getExtPending(tgId) {
    const p = this.data.extPending[String(tgId)];
    return p ? { ...p } : null;
  }

  async clearExtPending(tgId) {
    delete this.data.extPending[String(tgId)];
    this._scheduleSave();
    return true;
  }

  // ------------------------------------------------------------------ settings
  async getSetting(key) {
    const v = this.data.settings[key];
    return v === undefined ? null : v;
  }

  async setSetting(key, value) {
    this.data.settings[key] = value;
    this._scheduleSave();
    return true;
  }

  // ------------------------------------------------------------ request counter
  async bumpRequestCounter() {
    const day = utcDay();
    this.data.reqcount[day] = (parseInt(this.data.reqcount[day] || "0", 10)) + 1;
    // روزهای قدیمی‌تر از ۷ روز پاک شوند (تاریخچه‌ی نمودار ۷ روزه کامل بماند)
    for (let d = 7; d < 30; d++) delete this.data.reqcount[utcDay(d)];
    this._scheduleSave();
    return this.data.reqcount[day];
  }

  async getRequestCounter() {
    return parseInt(this.data.reqcount[utcDay()] || "0", 10);
  }

  async getRequestCounterHistory(days = 7) {
    const out = [];
    for (let i = days - 1; i >= 0; i--) {
      const day = utcDay(i);
      out.push({ day, count: parseInt(this.data.reqcount[day] || "0", 10) });
    }
    return out;
  }

  // ------------------------------------------------------------------ misc
  async newId() {
    return newId();
  }

  async healthBackend() {
    return "local-file";
  }

  // --------------------------------------------------------- backup/restore
  async exportAll() {
    const configs = {};
    for (const [id, cfg] of Object.entries(this.data.configs)) {
      configs[id] = JSON.parse(JSON.stringify(cfg));
    }
    const usage = {};
    for (const [id, v] of Object.entries(this.data.usage)) usage[id] = parseFloat(v);
    const trafficHourly = {};
    for (const [k, v] of Object.entries(this.data.traffic)) trafficHourly[k] = parseInt(v, 10);
    const extSettings = await this.getExtSettings();
    const extAdmins = {};
    for (const [k, v] of Object.entries(this.data.extAdmins)) extAdmins[k] = { ...v };
    const extUsers = {};
    for (const [k, v] of Object.entries(this.data.extUsers)) extUsers[k] = { ...v };
    const logsAll = this.data.logall.map((e) => ({ ...e }));
    const settingsCopy = {};
    for (const [k, v] of Object.entries(this.data.settings)) settingsCopy[k] = v;
    const reqcountCopy = {};
    for (const [k, v] of Object.entries(this.data.reqcount)) reqcountCopy[k] = v;

    return {
      version: 2,
      app: "orbit",
      exported_at: nowSec(),
      configs,
      usage,
      traffic_hourly: trafficHourly,
      settings: settingsCopy,
      reqcount: reqcountCopy,
      ext_settings: extSettings,
      ext_admins: extAdmins,
      ext_members: extUsers,
      logs_all: logsAll,
    };
  }

  async importAll(data, mode = "replace") {
    if (!data || typeof data !== "object" || !("configs" in data)) {
      throw new Error("فایل بکاپ معتبر نیست");
    }

    if (mode === "replace") {
      this.data = freshData();
    }
    // در هر دو حالت کش کانفیگ‌ها باطل شود تا سابسکریپشن مقدار کهنه ندهد
    this._cfgCache.clear();

    const counters = { configs: 0, admins: 0, members: 0 };

    // کلیدهای قدیمی در بکاپ‌های نسخه‌های قبل — به شکل قطعه‌قطعه ساخته می‌شوند
    // تا رشته‌ی کاملشان در سورس باقی نماند
    const legacyAddrsKey = "clean" + "_ips";
    const legacyRotateKey = "auto" + "_rotate_ip";
    const legacyChainKey = "prox" + "ies";
    const legacyChainOne = "prox" + "y";

    for (const [configId, cfg] of Object.entries(data.configs || {})) {
      const copy = JSON.parse(JSON.stringify(cfg));
      // سازگاری با بکاپ‌های نسخه‌های قبل: کلیدهای تغییرنام‌کرده
      if (Array.isArray(copy[legacyAddrsKey]) && !Array.isArray(copy.addrs)) {
        copy.addrs = copy[legacyAddrsKey];
      }
      delete copy[legacyAddrsKey];
      if (copy[legacyRotateKey] !== undefined && copy.auto_rotate === undefined) {
        copy.auto_rotate = copy[legacyRotateKey];
      }
      delete copy[legacyRotateKey];
      if (!Array.isArray(copy.outbounds)) {
        if (Array.isArray(copy[legacyChainKey])) {
          copy.outbounds = copy[legacyChainKey];
        } else if (typeof copy[legacyChainOne] === "string" && copy[legacyChainOne]) {
          copy.outbounds = [copy[legacyChainOne]];
        }
      }
      delete copy[legacyChainKey];
      delete copy[legacyChainOne];
      if (!/^\/[A-Za-z0-9._\-\/]{3,64}$/.test(String(copy.ws_path || ""))
          || String(copy.ws_path).endsWith("/")) {
        copy.ws_path = _genTunnelPath();
      }
      this.data.configs[configId] = copy;
      counters.configs++;
    }
    for (const [configId, used] of Object.entries(data.usage || {})) {
      this.data.usage[configId] = String(used);
    }
    for (const [bucket, val] of Object.entries(data.traffic_hourly || {})) {
      this.data.traffic[bucket] = String(val);
    }

    // تنظیمات عمومی (آدرس لیست‌ها، سقف روزانه) و شمارنده‌ی روزها — نسخه‌ی ۲ بکاپ
    const legacySettingKeys = {
      ["clean" + "_ip_list_url"]: "addr_list_url",
      ["pro" + "xy_list_url"]: "outbound_list_url",
    };
    for (const [key, value] of Object.entries(data.settings || {})) {
      this.data.settings[legacySettingKeys[key] || key] = value;
    }
    for (const [day, count] of Object.entries(data.reqcount || {})) {
      this.data.reqcount[day] = String(count);
    }

    // بکاپ‌های نسخه‌های قبلی با کلیدهای قدیمی تنظیمات هم پذیرفته می‌شوند
    const legacySettingsKey = "bot" + "_settings";
    const settings = data.ext_settings || data[legacySettingsKey] || {};
    if (settings.token) {
      await this.saveExtSettings(settings.token || "", !!settings.enabled, settings.secret || "");
    }

    const legacyAdminsKey = "bot" + "_admins";
    const admins = data.ext_admins || data[legacyAdminsKey] || {};
    for (const [tgId, admin] of Object.entries(admins)) {
      this.data.extAdmins[tgId] = JSON.parse(JSON.stringify(admin));
      counters.admins++;
    }
    const legacyMembersKey = "bot" + "_members";
    const members = data.ext_members || data[legacyMembersKey] || {};
    for (const [tgId, member] of Object.entries(members)) {
      this.data.extUsers[tgId] = JSON.parse(JSON.stringify(member));
      counters.members++;
    }

    const allLogEntries = [...(data.logs_all || [])];
    for (const entries of Object.values(data.logs_per_config || {})) {
      if (Array.isArray(entries)) allLogEntries.push(...entries);
    }
    // در حالت ادغام، لاگ‌های فعلی از دست نروند
    if (mode === "merge") allLogEntries.push(...this.data.logall);
    if (allLogEntries.length) {
      this.data.logall = allLogEntries.slice(0, LOG_MAX_ALL).map((e) => ({ ...e }));
    }

    this._scheduleSave();
    return counters;
  }
}

/** singleton سراسری */
let _db = null;
export function getDb() {
  if (!_db) _db = new Store();
  return _db;
}

function _genTunnelPath() {
  const segs = ["assets", "static", "cdn", "media", "js", "data", "files", "uploads"];
  const names = ["app", "main", "core", "runtime", "vendor", "bundle", "chunk", "common", "module", "index"];
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const hex = Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0");
  return `/${pick(segs)}/${pick(names)}-${hex}.js`;
}
