// 校验：把平台网格自身的实际角点投影到屏幕，与视觉位置对比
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
  d.camera.updateMatrixWorld(true);
  const V = d.scene.position.constructor;
  const proj = (wx, wy, wz) => {
    const v = new V(wx, wy, wz);
    v.project(d.camera);
    return [+((v.x * 0.5 + 0.5) * 500).toFixed(1), +((-v.y * 0.5 + 0.5) * 1000).toFixed(1)];
  };
  // 平台实际 mesh 的世界角点（x8~13, z2.92~4.42, top 0）→ 世界 = (x-9.02, 0, -z)
  const corners = [
    ['NW(8,4.42)', proj(8 - 9.02, 0, -4.42)],
    ['NE(13,4.42)', proj(13 - 9.02, 0, -4.42)],
    ['SE(13,2.92)', proj(13 - 9.02, 0, -2.92)],
    ['SW(8,2.92)', proj(8 - 9.02, 0, -2.92)],
    ['stepBaseW(8,2.02)', proj(8 - 9.02, -0.34, -2.02)],
    ['stepBaseE(13,2.02)', proj(13 - 9.02, -0.34, -2.02)],
  ];
  return JSON.stringify(corners) + ' cam=' + JSON.stringify(d.camera.position.toArray().map((n) => +n.toFixed(1)));
})()`;
const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true });
console.log(r.result.value);
socket.close();
