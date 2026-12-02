







 
import net from "node:net";
import { Duplex } from "node:stream";

export function connect({ hostname, port }) {
  const sock = net.connect({ host: hostname, port, allowHalfOpen: true });
  sock.setNoDelay(true);
  
  const connectTimer = setTimeout(() => sock.destroy(new Error("connect timeout")), 10000);
  sock.once("connect", () => clearTimeout(connectTimer));
  sock.once("close", () => clearTimeout(connectTimer));
  
  sock.on("error", () => {});
  sock.setKeepAlive(true, 30000); 

  
  
  const { readable, writable } = Duplex.toWeb(sock);

  return {
    readable,
    writable,
    close: () =>
      new Promise((resolve) => {
        if (sock.destroyed) return resolve();
        sock.end(() => resolve());
        sock.once("error", () => resolve());
      }),
  };
}
