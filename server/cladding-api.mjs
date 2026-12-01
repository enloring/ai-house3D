import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// 外墙装修版本存储：Vite dev/preview 中间件提供 REST API，数据落盘 server/data/。
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA_DIR = path.join(ROOT, 'server', 'data');
const DATA_FILE = path.join(DATA_DIR, 'cladding-versions.json');
const MAX_VERSIONS = 60;
const MODES = new Set(['full', 'half', 'quarter']);

function loadStore() {
  try {
    const store = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    if (Array.isArray(store.versions)) return store;
  } catch { /* 首次运行或文件损坏时重建空存储 */ }
  return { nextSeq: 1, currentId: null, versions: [] };
}

function saveStore(store) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = `${DATA_FILE}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(store));
  fs.renameSync(tmp, DATA_FILE);
}

function canonical(value) {
  if (Array.isArray(value)) return `[${value.map(canonical).join(',')}]`;
  if (value && typeof value === 'object') {
    return `{${Object.keys(value).sort().map((k) => `${JSON.stringify(k)}:${canonical(value[k])}`).join(',')}}`;
  }
  return JSON.stringify(value);
}

function validState(state) {
  if (!state || typeof state !== 'object') return false;
  if (!state.walls || typeof state.walls !== 'object' || Array.isArray(state.walls)) return false;
  if (!Array.isArray(state.patches) || state.patches.length > 500) return false;
  const walls = Object.entries(state.walls);
  if (walls.length > 200) return false;
  for (const [key, wall] of walls) {
    if (typeof key !== 'string' || key.length > 128) return false;
    if (!wall || !MODES.has(wall.mode) || !/^\d{5}$/.test(wall.model || '')) return false;
  }
  for (const p of state.patches) {
    if (!p || typeof p.facade !== 'string' || p.facade.length > 128) return false;
    if (!/^\d{5}$/.test(p.model || '')) return false;
    for (const k of ['x1', 'x2', 'y1', 'y2']) {
      if (!Number.isFinite(p[k])) return false;
    }
  }
  return true;
}

function send(res, code, data) {
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 2_000_000) { reject(new Error('body too large')); req.destroy(); }
    });
    req.on('end', () => {
      try { resolve(raw ? JSON.parse(raw) : {}); } catch { reject(new Error('invalid json')); }
    });
    req.on('error', reject);
  });
}

function attach(middlewares) {
  middlewares.use('/api/cladding', (req, res) => {
    const route = (req.url || '/').split('?')[0];
    Promise.resolve()
      .then(async () => {
        if (req.method === 'GET' && (route === '/' || route === '/state')) {
          return send(res, 200, loadStore());
        }
        if (req.method === 'POST' && route === '/save') {
          const body = await readBody(req);
          if (!validState(body.state)) return send(res, 400, { error: 'invalid state' });
          const store = loadStore();
          const current = store.versions.find((v) => v.id === store.currentId);
          const stateJson = canonical(body.state);
          // 与当前版本完全相同的重复保存不产生新版本，避免历史膨胀。
          if (current && canonical(current.state) === stateJson) {
            return send(res, 200, { currentId: store.currentId, versions: store.versions, dedup: true });
          }
          const version = {
            id: store.nextSeq,
            createdAt: Date.now(),
            label: typeof body.label === 'string' ? body.label.slice(0, 120) : '',
            state: body.state,
          };
          store.nextSeq += 1;
          store.versions.push(version);
          if (store.versions.length > MAX_VERSIONS) store.versions.splice(0, store.versions.length - MAX_VERSIONS);
          store.currentId = version.id;
          saveStore(store);
          return send(res, 200, { currentId: store.currentId, versions: store.versions });
        }
        if (req.method === 'POST' && route === '/activate') {
          const body = await readBody(req);
          const store = loadStore();
          const target = store.versions.find((v) => v.id === body.id);
          if (!target) return send(res, 404, { error: 'version not found' });
          store.currentId = target.id;
          saveStore(store);
          return send(res, 200, { currentId: store.currentId, versions: store.versions });
        }
        return send(res, 404, { error: 'not found' });
      })
      .catch((err) => send(res, 400, { error: String(err.message || err) }));
  });
}

export function claddingApi() {
  return {
    name: 'cladding-api',
    configureServer(server) { attach(server.middlewares); },
    configurePreviewServer(server) { attach(server.middlewares); },
  };
}