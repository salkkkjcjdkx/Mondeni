






 

function fullUrl(req) {
  const proto = req.headers["x-forwarded-proto"] || "https";
  const host = req.headers["x-forwarded-host"] || req.headers.host || "localhost";
  return `${proto}://${host}${req.url}`;
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    if (req.method === "GET" || req.method === "HEAD") return resolve(undefined);
    const chunks = [];
    let total = 0;
    req.on("data", (c) => {
      total += c.length;
      if (total > 25 * 1024 * 1024) {
        reject(new Error("request body too large"));
        try {
          req.destroy();
        } catch {}
        return;
      }
      chunks.push(c);
    });
    req.on("end", () => resolve(chunks.length ? Buffer.concat(chunks) : undefined));
    req.on("error", reject);
  });
}

export async function toWebRequest(req) {
  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (value === undefined) continue;
    headers.set(key, Array.isArray(value) ? value.join(", ") : value);
  }
  const body = await readBody(req);
  return new Request(fullUrl(req), {
    method: req.method,
    headers,
    body,
  });
}

export async function writeResponse(res, response) {
  res.statusCode = response.status;
  
  const setCookies = typeof response.headers.getSetCookie === "function" ? response.headers.getSetCookie() : [];
  for (const [key, value] of response.headers.entries()) {
    if (key.toLowerCase() === "set-cookie") continue; 
    res.setHeader(key, value);
  }
  if (setCookies.length) res.setHeader("Set-Cookie", setCookies);
  const buf = Buffer.from(await response.arrayBuffer());
  res.end(buf);
}
