// 找出台阶/平台网格的实际平面坐标（世界包围盒 → plan 坐标）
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
  const box = new (Object.getPrototypeOf(d.scene).constructor)();
  d.scene.traverse((o) => {
    if (!o.isMesh) return;
    o.updateWorldMatrix(true, false);
    if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
    const b = o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
    // ±0.000 平台顶与台阶：顶面在 -0.36~0.02 之间、位于房屋南半的大型扁盒
    if (b.max.y > -0.36 && b.max.y <= 0.03 && b.min.y < 0 && b.max.y - b.min.y < 0.5
        && (b.max.x - b.min.x) > 0.8 && (b.max.z - b.min.z) > 0.2 && b.min.z > 2 && b.max.z < 9) {
      const px1 = b.min.x + 9.02, px2 = b.max.x + 9.02;
      const pz1 = 7.22 - b.max.z, pz2 = 7.22 - b.min.z;
      out.push('x[' + px1.toFixed(2) + ',' + px2.toFixed(2) + '] z[' + pz1.toFixed(2) + ',' + pz2.toFixed(2) + '] yTop=' + b.max.y.toFixed(3)
        + ' sx=' + Math.round(((b.min.x + b.max.x) / 2 * 0.5 + 0.5) * 0 + 0));
    }
  });
  return out.join(' || ');
})()`;
const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true });
console.log(r.result.value || 'none');
socket.close();
