// 地面网格点 → 屏幕坐标投影 v2（覆盖更大范围：门前区 z -6~5）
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
  const off = d.house.position;
  const out = [];
  for (const x of [0, 3, 6, 9, 12, 15, 18]) {
    const row = [];
    for (const z of [-6, -4.5, -3, -1.5, 0, 1.5, 3, 4.5]) {
      const v = new d.scene.position.constructor(x + off.x, -0.45, (14.44 - z) + off.z);
      v.project(d.camera);
      row.push([+((v.x * 0.5 + 0.5) * 500).toFixed(1), +((-v.y * 0.5 + 0.5) * 1000).toFixed(1)]);
    }
    out.push(row);
  }
  return JSON.stringify(out);
})()`;
const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true });
console.log(r.result.value);
socket.close();
