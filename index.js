















 
import http from "node:http";
import { WebSocketServer } from "ws";
import app from "./router.js";
import { runPipe, ipFromReq } from "./session.js";
import { toWebRequest, writeResponse } from "./compat.js";
import { getDb } from "./db.js";


const server = http.createServer(async (req, res) => {
  try {
    const webRequest = await toWebRequest(req);
    const ctx = { waitUntil: (p) => { Promise.resolve(p).catch(() => {}); } };
    const response = await app.fetch(webRequest, process.env, ctx);
    await writeResponse(res, response);
  } catch (err) {
    console.error("request error:", err && err.message ? err.message : err);
    res.statusCode = 500;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ detail: "internal error" }));
  }
});




const wss = new WebSocketServer({ noServer: true, perMessageDeflate: false, maxPayload: 4 * 1024 * 1024 });

server.on("upgrade", async (req, socket, head) => {
  const path = (req.url || "").split("?")[0];
  let tunnelPaths = new Set();
  try {
    tunnelPaths = await getDb().listTunnelPaths();
  } catch {
      
  }
  if (!tunnelPaths.has(path)) {
    socket.write("HTTP/1.1 404 Not Found\r\nConnection: close\r\nContent-Length: 0\r\n\r\n");
    socket.destroy();
    return;
  }
  socket.setNoDelay(true); 
  wss.handleUpgrade(req, socket, head, (ws) => {
    ws.isAlive = true;
    ws.on("pong", () => {
      ws.isAlive = true;
    });
    const clientIp = ipFromReq(req);
    runPipe(ws, clientIp).catch(() => {
      try {
        ws.close(1011, "internal error");
      } catch {
         
      }
    });
  });
});




const HEARTBEAT_MS = 25_000;
setInterval(() => {
  for (const ws of wss.clients) {
    if (ws._paused) continue;
    if (ws.isAlive === false) {
      ws.terminate();
      continue;
    }
    ws.isAlive = false;
    try {
      ws.ping();
    } catch {
       
    }
  }
}, HEARTBEAT_MS).unref();


server.on("error", (e) => {
  console.error("server error:", e && e.message ? e.message : e);
  process.exit(1);
});
server.keepAliveTimeout = 65_000;


process.on("uncaughtException", (e) => console.error("uncaughtException:", e));
process.on("unhandledRejection", (e) => console.error("unhandledRejection:", e));


process.on("SIGTERM", () => {
  getDb().flushSync();
  for (const ws of wss.clients) {
    try {
      ws.close(1001, "server restarting");
    } catch {
       
    }
  }
  setTimeout(() => process.exit(0), 3000).unref();
});
process.on("SIGINT", () => {
  getDb().flushSync();
  process.exit(0);
});
process.on("exit", () => {
  getDb().flushSync();
});




const port = Number(process.env.PORT) || 3000;
server.headersTimeout = 66_000;
server.requestTimeout = 120_000; 
server.listen(port, "0.0.0.0", () => {
  console.log(`service listening on 0.0.0.0:${port}`);
});

export default server;
