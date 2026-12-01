import fs from 'node:fs';

const url = process.argv[2] || 'http://localhost:5199/?clean=1';
const output = process.argv[3] || 'scene-check.png';
const expr = process.argv[4] || '';
const targets = await (await fetch('http://localhost:9222/json')).json();
const page = targets.find((target) => target.type === 'page');
if (!page) throw new Error('No browser page target');
const socket = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  socket.onopen = resolve;
  socket.onerror = reject;
});
let sequence = 0;
const pending = new Map();
socket.onmessage = (event) => {
  const message = JSON.parse(event.data);
  if (message.id && pending.has(message.id)) {
    const { resolve, reject } = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) reject(new Error(JSON.stringify(message.error)));
    else resolve(message.result);
  }
};
function send(method, params = {}) {
  const id = ++sequence;
  socket.send(JSON.stringify({ id, method, params }));
  return new Promise((resolve, reject) => pending.set(id, { resolve, reject }));
}
await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1500, height: 1000, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url });
await new Promise((resolve) => setTimeout(resolve, 11000));
if (expr) {
  const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
  if (r.result?.value !== undefined) console.log('EVAL', typeof r.result.value === 'string' ? r.result.value : JSON.stringify(r.result.value));
  await new Promise((resolve) => setTimeout(resolve, 1500));
}
const screenshot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
fs.writeFileSync(output, Buffer.from(screenshot.data, 'base64'));
console.log('SCREENSHOT', output, fs.statSync(output).size);
socket.close();
