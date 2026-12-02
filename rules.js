








 

function isIpv4(str) {
  return /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(str);
}

function ipv4ToInt(ip) {
  const parts = ip.split(".").map(Number);
  if (parts.length !== 4 || parts.some((p) => Number.isNaN(p) || p < 0 || p > 255)) return null;
  return ((parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3]) >>> 0;
}

function ipv4MatchesEntry(ip, entry) {
  if (entry.includes("/")) {
    const [base, prefixStr] = entry.split("/");
    const prefix = parseInt(prefixStr, 10);
    if (!isIpv4(base) || Number.isNaN(prefix) || prefix < 0 || prefix > 32) return false;
    const ipInt = ipv4ToInt(ip);
    const baseInt = ipv4ToInt(base);
    if (ipInt === null || baseInt === null) return false;
    const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
    return (ipInt & mask) === (baseInt & mask);
  }
  return isIpv4(entry) && ip === entry;
}

function domainMatchesEntry(domain, entry) {
  const d = domain.toLowerCase();
  let e = entry.toLowerCase();
  if (e.startsWith("*.")) e = e.slice(2);
  if (!e) return false;
  return d === e || d.endsWith("." + e);
}





 
function ipv6ToHex(text) {
  const s = String(text).trim().toLowerCase();
  const halves = s.split("::");
  if (halves.length > 2) return null;
  const parse = (part) =>
    part === "" ? [] : part.split(":").map((g) => (/^[0-9a-f]{1,4}$/.test(g) ? parseInt(g, 16) : NaN));
  const head = parse(halves[0]);
  const tail = halves.length === 2 ? parse(halves[1]) : [];
  if (head.some(Number.isNaN) || tail.some(Number.isNaN)) return null;
  const fill = 8 - head.length - tail.length;
  if (fill < 0 || (halves.length === 1 && fill !== 0)) return null;
  const all = [...head, ...new Array(fill).fill(0), ...tail];
  return all.map((g) => g.toString(16).padStart(4, "0")).join("");
}

function ipv6MatchesEntry(target, entry) {
  const tHex = ipv6ToHex(target);
  if (!tHex) return false;
  if (!entry.includes("/")) {
    const eHex = ipv6ToHex(entry);
    return !!eHex && eHex === tHex;
  }
  const [base, prefixStr] = entry.split("/");
  const prefix = parseInt(prefixStr, 10);
  if (!Number.isInteger(prefix) || prefix < 0 || prefix > 128) return false;
  const baseHex = ipv6ToHex(base);
  if (!baseHex) return false;
  const tBytes = new Uint8Array(16);
  const bBytes = new Uint8Array(16);
  for (let i = 0; i < 16; i++) {
    tBytes[i] = parseInt(tHex.substr(i * 2, 2), 16);
    bBytes[i] = parseInt(baseHex.substr(i * 2, 2), 16);
  }
  const fullBytes = Math.floor(prefix / 8);
  for (let i = 0; i < fullBytes; i++) {
    if (tBytes[i] !== bBytes[i]) return false;
  }
  if (prefix % 8) {
    const mask = (0xff << (8 - (prefix % 8))) & 0xff;
    if ((tBytes[fullBytes] & mask) !== (bBytes[fullBytes] & mask)) return false;
  }
  return true;
}

export function isDenied(address, blocklist) {
  if (!address || !Array.isArray(blocklist) || !blocklist.length) return false;
  const target = String(address).trim();
  if (!target) return false;
  const isIpv6 = target.includes(":");
  const isIp = isIpv4(target) || isIpv6;

  for (const raw of blocklist) {
    const entry = String(raw || "").trim();
    if (!entry) continue;

    if (isIp) {
      if (isIpv4(target)) {
        if (ipv4MatchesEntry(target, entry)) return true;
      } else if (isIpv6 && entry.includes(":") && ipv6MatchesEntry(target, entry)) {
        return true;
      }
    } else if (!isIpv4(entry) && !entry.includes("/") && !entry.includes(":")) {
      
      if (domainMatchesEntry(target, entry)) return true;
    }
  }
  return false;
}
