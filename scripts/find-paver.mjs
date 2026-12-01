// 找前坪大铺地板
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
  const out = [];
  d.scene.traverse((o) => {
    if (!o.isMesh || !o.geometry.parameters) return;
    const p = o.geometry.parameters;
    if (p.width > 10 && p.depth > 2 && p.height < 0.1) {
      o.updateWorldMatrix(true, false);
      const w = new (d.scene.position.constructor)();
      o.getWorldPosition(w);
      out.push('size=' + p.width.toFixed(1) + 'x' + p.depth.toFixed(1) + ' h=' + p.height.toFixed(2)
        + ' world=(' + w.x.toFixed(1) + ',' + w.y.toFixed(2) + ',' + w.z.toFixed(1) + ')'
        + ' plan=(' + (w.x + 9.02).toFixed(1) + ',' + (7.22 - w.z).toFixed(1) + ')'
        + ' mat=' + (o.material.color ? o.material.color.getHexString() : '?'));
    }
  });
  return out.join(' || ') || 'none';
})()`;
const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true });
console.log(r.result.value);
socket.close();
