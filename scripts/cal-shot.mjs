// 重设竖屏视口 → 投影平台四角 → 画到校准图上
import fs from 'node:fs';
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
await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 500, height: 1000, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: 'http://localhost:5180?view=hero&clean&auto=0&time=21.2' });
await new Promise((r) => setTimeout(r, 13000));
const shot = await send('Page.captureScreenshot', { format: 'png' });
fs.writeFileSync('E:/c/ai-house3D/shots/cal-base.png', Buffer.from(shot.data, 'base64'));
const expr = `(() => {
  const d = window.__debug;
  d.camera.updateMatrixWorld(true);
  const V = d.scene.position.constructor;
  const proj = (px_, pz_, y) => {
    const v = new V(px_ - 9.02, y, -pz_);
    v.project(d.camera);
    return [+((v.x * 0.5 + 0.5) * 500).toFixed(1), +((-v.y * 0.5 + 0.5) * 1000).toFixed(1)];
  };
  const plat = [[8, 4.42], [13, 4.42], [13, 2.92], [8, 2.92]].map((c) => proj(c[0], c[1], 0));
  const stepBase = [[8, 2.02], [13, 2.02]].map((c) => proj(c[0], c[1], -0.34));
  return JSON.stringify({ plat, stepBase });
})()`;
const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true });
console.log(r.result.value);
socket.close();
