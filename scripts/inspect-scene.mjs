import fs from 'node:fs';

const url = process.argv[2] || 'http://localhost:5173/?clean=1';
const output = process.argv[3] || 'scene-check.png';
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
  if (message.method === 'Runtime.exceptionThrown') {
    console.error('PAGE EXCEPTION', JSON.stringify(message.params.exceptionDetails));
  }
  if (message.method === 'Runtime.consoleAPICalled') {
    console.log('PAGE CONSOLE', message.params.type, message.params.args.map((arg) => arg.value || arg.description).join(' '));
  }
  if (message.method === 'Log.entryAdded') console.log('PAGE LOG', message.params.entry.level, message.params.entry.text);
};
function send(method, params = {}) {
  const id = ++sequence;
  socket.send(JSON.stringify({ id, method, params }));
  return new Promise((resolve, reject) => pending.set(id, { resolve, reject }));
}
await send('Page.enable');
await send('Runtime.enable');
await send('Log.enable');
const vw = Number(process.argv[4]) || 1280;
const vh = Number(process.argv[5]) || 900;
await send('Emulation.setDeviceMetricsOverride', { width: vw, height: vh, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url });
await new Promise((resolve) => setTimeout(resolve, 12000));
const state = await send('Runtime.evaluate', { expression: 'JSON.stringify({title:document.title,canvas:document.querySelectorAll("canvas").length,loading:document.querySelector("#loading-screen")?.className})', returnByValue: true });
console.log('PAGE STATE', state.result.value);
const screenshot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
fs.writeFileSync(output, Buffer.from(screenshot.data, 'base64'));
console.log('SCREENSHOT', output, fs.statSync(output).size);
socket.close();
