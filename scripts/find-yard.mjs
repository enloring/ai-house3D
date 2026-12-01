// 检查前坪铺地/坡道/花池网格是否存在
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
  const out = { paver: 0, planterWalls: 0, bushes: 0, ramp: 0, planters: [] };
  d.scene.traverse((o) => {
    if (!o.isMesh) return;
    o.updateWorldMatrix(true, false);
    if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
    const b = o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
    const cx = b.min.x + 9.02, cy = (b.min.y + b.max.y) / 2;
    const pzA = 7.22 - b.max.z, pzB = 7.22 - b.min.z;
    // 前坪铺地: 顶 -0.45~-0.42, x 1.6~18.1
    if (b.max.y > -0.455 && b.max.y < -0.415 && cx > 1.5 && cx < 18.2 && pzA < 2.2 && pzB > -1.8) out.paver += 1;
    // 花池壁: 高 0.4~0.5 顶≈0
    if (b.max.y > -0.02 && b.max.y < 0.02 && b.max.y - b.min.y > 0.35 && b.max.y - b.min.y < 0.55 && pzB < -1.0) {
      out.planterWalls += 1;
      if (out.planters.length < 6) out.planters.push('x[' + (b.min.x + 9.02).toFixed(1) + ',' + (b.max.x + 9.02).toFixed(1) + '] z[' + pzA.toFixed(1) + ',' + pzB.toFixed(1) + '] y[' + b.min.y.toFixed(2) + ',' + b.max.y.toFixed(2) + ']');
    }
    // 灌木球
    if (o.geometry.type === 'IcosahedronGeometry') out.bushes += 1;
    // 坡道斜板（旋转过的 trim 盒）
    if (Math.abs(o.rotation && o.rotation.x) > 0.05 && Math.abs(o.rotation.x) < 0.3) out.ramp += 1;
  });
  return JSON.stringify(out);
})()`;
const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true });
console.log(r.result.value);
socket.close();
