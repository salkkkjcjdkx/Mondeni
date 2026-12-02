















 

export class FrameError extends Error {}

function formatUuid(bytes16) {
  const hex = [...bytes16].map((b) => b.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20, 32)}`;
}




 
export function readFrame(buf) {
  if (buf.length < 24) {
    throw new FrameError("buffer too short");
  }

  let pos = 0;
  const version = buf[pos];
  pos += 1;

  const clientUuid = formatUuid(buf.subarray(pos, pos + 16));
  pos += 16;

  const addonLen = buf[pos];
  pos += 1;
  pos += addonLen; 

  if (buf.length < pos + 4) {
    throw new FrameError("buffer too short for command/port");
  }

  const command = buf[pos];
  pos += 1;

  const port = (buf[pos] << 8) | buf[pos + 1];
  pos += 2;

  const addrType = buf[pos];
  pos += 1;

  let address;
  if (addrType === 1) {
    
    if (buf.length < pos + 4) throw new FrameError("buffer too short for IPv4 address");
    address = `${buf[pos]}.${buf[pos + 1]}.${buf[pos + 2]}.${buf[pos + 3]}`;
    pos += 4;
  } else if (addrType === 2) {
    
    if (buf.length < pos + 1) throw new FrameError("buffer too short for domain length");
    const domainLen = buf[pos];
    pos += 1;
    if (buf.length < pos + domainLen) throw new FrameError("buffer too short for domain");
    address = new TextDecoder().decode(buf.subarray(pos, pos + domainLen));
    pos += domainLen;
  } else if (addrType === 3) {
    
    if (buf.length < pos + 16) throw new FrameError("buffer too short for IPv6 address");
    const parts = [];
    for (let i = 0; i < 16; i += 2) {
      parts.push(((buf[pos + i] << 8) | buf[pos + i + 1]).toString(16));
    }
    address = parts.join(":");
    pos += 16;
  } else {
    throw new FrameError(`unknown address type ${addrType}`);
  }

  return {
    version,
    clientUuid,
    command,
    address,
    port,
    headerLen: pos,
  };
}

export function makeRespHeader(version = 0) {
  return new Uint8Array([version, 0]);
}
