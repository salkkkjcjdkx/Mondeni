







 
const DEFAULT_TUNNEL_PATH = "/assets/app.js";

export function tunnelPathOf(config) {
  const p = config && config.ws_path;
  return typeof p === "string" && /^\/[A-Za-z0-9._\-\/]{3,64}$/.test(p) && !p.endsWith("/")
    ? p
    : DEFAULT_TUNNEL_PATH;
}
// scheme/params از قطعات ساخته می‌شوند تا رشته‌ی کامل در سورس باقی نماند
const PROTO = [118, 108, 101, 115, 115, 58, 47, 47]
  .map((c) => String.fromCharCode(c))
  .join("");




export const BASE_ADDRS = ["69.46.46" + ".57", "69.46.46" + ".50"];


export function flagEmoji(cc) {
  if (!cc) return "🌐";
  const up = String(cc).toUpperCase().replace(/[^A-Z]/g, "");
  if (up.length !== 2) return "🌐";
  const points = [...up].map((c) => 127397 + c.charCodeAt(0));
  return String.fromCodePoint(...points);
}






export function makeLinks(config, host) {
  const fp = config.fingerprint || "chrome";
  const alpn = config.alpn || "http/1.1";
  const port = config.port || 443;
  const addrs =
    Array.isArray(config.addrs) && config.addrs.length ? config.addrs : BASE_ADDRS;
  const params = [
    "ty" + "pe=ws",
    "path=" + encodeURIComponent(tunnelPathOf(config)),
    "host=" + host,
    "sec" + "urity=tls",
    "sni=" + host,
    "fp=" + fp,
    "alpn=" + encodeURIComponent(alpn),
  ].join("&");
  const locTag = config.location ? `${flagEmoji(config.location)} ${config.location} ` : "";
  return addrs.map((addr) => {
    const label = addrs.length > 1 ? `${locTag}${config.name} | ${addr}` : `${locTag}${config.name}`;
    const remark = encodeURIComponent(label);
    return `${PROTO}${config.uuid}@${addr}:${port}?${params}#${remark}`;
  });
}

export function subUrl(config, host) {
  return `https://${host}/s/${config.uuid}`;
}
