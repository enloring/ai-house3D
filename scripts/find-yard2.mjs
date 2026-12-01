// 按材质颜色精确查花池/坡道/铺地
const targets = await (await fetch('http://localhost:9222/json')).json();
const page = targets.find((t) => t.type === 'page');
const socket = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((res, rej) => {
  socket.onopen = res;
  socket.onerror = rej;
});
let seq = 0;
const pending = new Map();
socket.onmessage = (event) => {
  const m = JSON.parse(event.data);
  if (m.id && pending.has(m.id)) {
    const p = pending.get(m.id);
    pending.delete(m.id);
    m.error ? p.rej(new Error(JSON.stringify(m.error))) : p.res(m.result);
  }
};
const send = (method, params = {}) => {
  const id = ++seq;
  socket.send(JSON.stringify({ id, method, params }));
  return new Promise((res, rej) => pending.set(id, { res, rej }));
};
await send('Runtime.enable');
const expr = `(() => {
  const d = window.__debug;
  const out = { soil: [], leaf: 0, trimLow: 0 };
  d.scene.traverse((o) => {
    if (!o.isMesh) return;
    const c = o.material && o.material.color ? o.material.color.getHexString() : '';
    if (c === '39302a') {
      o.updateWorldMatrix(true, false);
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      const b = o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
      out.soil.push('x[' + (b.min.x + 9.02).toFixed(1) + ',' + (b.max.x + 9.02).toFixed(1) + '] z[' + (7.22 - b.max.z).toFixed(1) + ',' + (7.22 - b.min.z).toFixed(1) + ']');
    }
    if (c === '41632e') out.leaf += 1;
  });
  return JSON.stringify(out);
})()`;
const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true });
console.log(r.result.value);
socket.close();
