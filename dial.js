






 
import { connect } from "./socket.js";

const OUT_URL_RE = /^(socks5|socks|http|https):\/\/(?:([^:@/]+):([^@/]*)@)?([^:/]+):(\d+)\/?$/i;

export async function dialOut(config, address, port) {
  const list =
    Array.isArray(config && config.outbounds) && config.outbounds.length
      ? config.outbounds
      : config && config.outbound
      ? [config.outbound]
      : [];
  const outboundUrl = list.length ? String(list[Math.floor(Math.random() * list.length)]).trim() : "";

  if (!outboundUrl) {
    return connect({ hostname: address, port });
  }

  const m = outboundUrl.match(OUT_URL_RE);
  if (!m) throw new Error("آدرس پروکسی نامعتبر است");
  const [, schemeRaw, user, pass, outboundHost, outboundPortStr] = m;
  const scheme = schemeRaw.toLowerCase();
  const outboundPort = parseInt(outboundPortStr, 10);

  const socket = connect({ hostname: outboundHost, port: outboundPort });
  const reader = socket.readable.getReader();

  let leftover;
  try {
    const handshake =
      scheme === "socks5" || scheme === "socks"
        ? socks5Handshake(socket, reader, address, port, user, pass)
        : httpConnectHandshake(socket, reader, address, port, user, pass);
    const hsTimeout = new Promise((_, reject) => {
      const t = setTimeout(() => reject(new Error("پاسخ پروکسی بیش از حد طول کشید")), 15_000);
      if (typeof t.unref === "function") t.unref();
    });
    leftover = await Promise.race([handshake, hsTimeout]);
  } catch (e) {
    try {
      reader.releaseLock();
    } catch {
      
    }
    try {
      socket.close();
    } catch {
      
    }
    throw e;
  }

  
  
  
  
  
  
  const wrappedReadable = new ReadableStream({
    start(controller) {
      if (leftover && leftover.length) controller.enqueue(leftover);
    },
    async pull(controller) {
      const { value, done } = await reader.read();
      if (done) {
        controller.close();
        return;
      }
      controller.enqueue(value);
    },
    cancel(reason) {
      try {
        reader.cancel(reason);
      } catch {
         
      }
    },
  });

  return {
    readable: wrappedReadable,
    writable: socket.writable,
    close: () => socket.close(),
  };
}

async function readExact(reader, n, leftover) {
  const chunks = leftover && leftover.length ? [leftover] : [];
  let total = chunks.reduce((s, c) => s + c.length, 0);
  while (total < n) {
    const { value, done } = await reader.read();
    if (done) throw new Error("اتصال پروکسی به‌طور غیرمنتظره بسته شد");
    chunks.push(value);
    total += value.length;
  }
  const out = new Uint8Array(total);
  let offset = 0;
  for (const c of chunks) {
    out.set(c, offset);
    offset += c.length;
  }
  return { data: out.subarray(0, n), rest: out.subarray(n) };
}



async function socks5Handshake(socket, reader, address, port, user, pass) {
  const writer = socket.writable.getWriter();
  try {
    const authMethods = user ? [0x00, 0x02] : [0x00];
    await writer.write(new Uint8Array([0x05, authMethods.length, ...authMethods]));

    let r = await readExact(reader, 2, new Uint8Array(0));
    if (r.data[0] !== 0x05) throw new Error("پاسخ SOCKS5 نامعتبر است");

    if (r.data[1] === 0x02) {
      if (!user) throw new Error("این پروکسی نیاز به نام‌کاربری/رمز دارد");
      const u = new TextEncoder().encode(user);
      const p = new TextEncoder().encode(pass || "");
      await writer.write(new Uint8Array([0x01, u.length, ...u, p.length, ...p]));
      r = await readExact(reader, 2, r.rest);
      if (r.data[1] !== 0x00) throw new Error("احراز هویت پروکسی ناموفق بود");
    } else if (r.data[1] !== 0x00) {
      throw new Error("پروکسی هیچ روش احراز هویت قابل‌قبولی نپذیرفت");
    }

    const tail = [(port >> 8) & 0xff, port & 0xff];
    let req;
    if (/^(\d{1,3}\.){3}\d{1,3}$/.test(address)) {
      const octets = address.split(".").map((x) => parseInt(x, 10) & 0xff);
      req = new Uint8Array([0x05, 0x01, 0x00, 0x01, ...octets, ...tail]);
    } else if (address.includes(":")) {
      req = new Uint8Array([0x05, 0x01, 0x00, 0x04, ...ipv6Bytes(address), ...tail]);
    } else {
      const addrBytes = new TextEncoder().encode(address);
      req = new Uint8Array([0x05, 0x01, 0x00, 0x03, addrBytes.length, ...addrBytes, ...tail]);
    }
    await writer.write(req);

    r = await readExact(reader, 4, r.rest);
    if (r.data[1] !== 0x00) throw new Error("پروکسی اتصال را رد کرد (کد " + r.data[1] + ")");
    const atyp = r.data[3];
    if (atyp === 0x01) r = await readExact(reader, 4 + 2, r.rest);
    else if (atyp === 0x04) r = await readExact(reader, 16 + 2, r.rest);
    else if (atyp === 0x03) {
      const lenR = await readExact(reader, 1, r.rest);
      r = await readExact(reader, lenR.data[0] + 2, lenR.rest);
    }
    return r.rest;
  } finally {
    writer.releaseLock();
  }
}



async function httpConnectHandshake(socket, reader, address, port, user, pass) {
  const writer = socket.writable.getWriter();
  try {
    let req = `CONNECT ${address}:${port} HTTP/1.1\r\nHost: ${address}:${port}\r\n`;
    if (user) {
      req += `Proxy-Authorization: Basic ${btoa(`${user}:${pass || ""}`)}\r\n`;
    }
    req += `Connection: keep-alive\r\n\r\n`;
    await writer.write(new TextEncoder().encode(req));

    let buf = new Uint8Array(0);
    let headerEnd = -1;
    while (headerEnd === -1) {
      const { value, done } = await reader.read();
      if (done) break;
      const merged = new Uint8Array(buf.length + value.length);
      merged.set(buf, 0);
      merged.set(value, buf.length);
      buf = merged;
      const text = new TextDecoder().decode(buf);
      const idx = text.indexOf("\r\n\r\n");
      if (idx !== -1) headerEnd = new TextEncoder().encode(text.slice(0, idx)).length + 4;
    }
    const headerBytes = headerEnd === -1 ? buf : buf.subarray(0, headerEnd);
    const rest = headerEnd === -1 ? new Uint8Array(0) : buf.subarray(headerEnd);
    const statusLine = new TextDecoder().decode(headerBytes).split("\r\n")[0] || "";
    const statusCode = parseInt(statusLine.split(" ")[1], 10);
    if (!(statusCode >= 200 && statusCode < 300)) {
      throw new Error("پروکسی HTTP خطا داد: " + statusLine);
    }
    return rest;
  } finally {
    writer.releaseLock();
  }
}

function ipv6Bytes(text) {
  const s = String(text).trim().toLowerCase();
  const halves = s.split("::");
  if (halves.length > 2) throw new Error("آدرس پروکسی نامعتبر است");
  const parse = (part) =>
    part === ""
      ? []
      : part.split(":").map((g) => {
          if (!/^[0-9a-f]{1,4}$/.test(g)) throw new Error("آدرس پروکسی نامعتبر است");
          return parseInt(g, 16);
        });
  const head = parse(halves[0]);
  const tail = halves.length === 2 ? parse(halves[1]) : [];
  const fill = 8 - head.length - tail.length;
  if (fill < 0 || (halves.length === 1 && fill !== 0)) throw new Error("آدرس پروکسی نامعتبر است");
  const all = [...head, ...new Array(fill).fill(0), ...tail];
  const out = new Uint8Array(16);
  all.forEach((g, i) => {
    out[i * 2] = (g >> 8) & 0xff;
    out[i * 2 + 1] = g & 0xff;
  });
  return out;
}
