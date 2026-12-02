import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// 外墙装修版本存储：Vite dev/preview 中间件提供 REST API，数据落盘 server/data/。
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA_DIR = path.join(ROOT, 'server', 'data');
const DATA_FILE = path.join(DATA_DIR, 'cladding-versions.json');
const MAX_VERSIONS = 60;
const SCENE_STATE_FILE = path.join(DATA_DIR, 'scene-interaction-state.json');
const MODES = new Set(['full', 'half', 'quarter']);
const MODEL_IDS = new Set([
  '28501', '28521', '28504', '28524', '28505',
  '28525', '28506', '28526', '28507', '28527',
  'finish-ivory-brick', 'finish-sand-rib', 'finish-charcoal-stone',
  'finish-blue-rib', 'finish-ivory-splitstone', 'finish-charcoal-splitstone',
]);
const MAX_PATCHES = 20000;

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

function loadSceneState() {
  try {
    const state = JSON.parse(fs.readFileSync(SCENE_STATE_FILE, 'utf8'));
    if (state && state.components && typeof state.components === 'object' && !Array.isArray(state.components)) return state;
  } catch { /* 首次运行时使用空状态 */ }
  return { updatedAt: null, components: {} };
}

function validSceneState(state) {
  if (!state || typeof state !== 'object' || !state.components
    || typeof state.components !== 'object' || Array.isArray(state.components)) return false;
  const entries = Object.entries(state.components);
  if (entries.length > 3000) return false;
  if (state.revision !== undefined
    && (!Number.isSafeInteger(state.revision) || state.revision < 0)) return false;
  if (state.settings !== undefined) {
    if (!state.settings || typeof state.settings !== 'object' || Array.isArray(state.settings)) return false;
    const booleanKeys = [
      'textUiVisible', 'detailViewEnabled', 'daynightAuto',
      'autoRotate', 'wireframe', 'groundGrid', 'panelCollapsed',
    ];
    for (const key of booleanKeys) {
      if (state.settings[key] !== undefined && typeof state.settings[key] !== 'boolean') return false;
    }
    const numberRanges = {
      sunlight: [0.8, 4.5],
      daytime: [0, 24],
      daySpeed: [30, 600],
    };
    for (const [key, [min, max]] of Object.entries(numberRanges)) {
      const value = state.settings[key];
      if (value !== undefined && (!Number.isFinite(value) || value < min || value > max)) return false;
    }
    const views = new Set(['hero', 'floor1', 'floor2', 'attic', 'interior', 'roof']);
    if (state.settings.currentView !== undefined && !views.has(state.settings.currentView)) return false;
    if (state.settings.interiorFloor !== undefined
      && state.settings.interiorFloor !== 1 && state.settings.interiorFloor !== 2) return false;
  }
  for (const [id, item] of entries) {
    if (!/^[A-Za-z0-9_-]{1,64}$/.test(id) || !item || typeof item !== 'object') return false;
    if (typeof item.visible !== 'boolean') return false;
    if (item.open !== undefined && (!Array.isArray(item.open) || item.open.length > 64
      || item.open.some((value) => typeof value !== 'boolean'))) return false;
    if (item.wireframe !== undefined && typeof item.wireframe !== 'boolean') return false;
    if (item.name !== undefined && (typeof item.name !== 'string' || item.name.length > 180)) return false;
    if (item.category !== undefined && !['opening', 'furniture', 'wall', 'other'].includes(item.category)) return false;
  }
  return true;
}

function saveSceneState(body) {
  const current = loadSceneState();
  const revision = Number.isSafeInteger(body.revision) ? body.revision : 0;
  // pagehide 的最终快照修订号更大；迟到的旧请求只能得到成功确认，不能覆盖新状态。
  if (Number.isSafeInteger(current.revision) && current.revision > revision) {
    return {
      ok: true, stale: true, updatedAt: current.updatedAt,
      revision: current.revision, count: Object.keys(current.components).length,
    };
  }
  const state = {
    updatedAt: Date.now(),
    revision,
    components: body.components,
    settings: body.settings || {},
  };
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = `${SCENE_STATE_FILE}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(state));
  fs.renameSync(tmp, SCENE_STATE_FILE);
  return {
    ok: true, updatedAt: state.updatedAt, revision,
    count: Object.keys(state.components).length,
  };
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
  if (!Array.isArray(state.patches) || state.patches.length > MAX_PATCHES) return false;
  const walls = Object.entries(state.walls);
  if (walls.length > 200) return false;
  for (const [key, wall] of walls) {
    if (typeof key !== 'string' || key.length > 128) return false;
    if (!wall || !MODES.has(wall.mode) || !MODEL_IDS.has(wall.model)) return false;
  }
  for (const p of state.patches) {
    if (!p || typeof p.facade !== 'string' || p.facade.length > 128) return false;
    if (!MODEL_IDS.has(p.model)) return false;
    if (p.base !== undefined && typeof p.base !== 'boolean') return false;
    for (const k of ['x1', 'x2', 'y1', 'y2']) {
      if (!Number.isFinite(p[k])) return false;
    }
  }
  return true;
}

function send(res, code, data) {
  if (res.destroyed || res.writableEnded) return;
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let bytes = 0;
    let settled = false;
    const fail = (error) => {
      if (settled) return;
      settled = true;
      reject(error);
    };
    req.on('data', (chunk) => {
      if (settled) return;
      bytes += chunk.length;
      if (bytes > 8_000_000) {
        const error = new Error('request body exceeds 8 MB');
        error.statusCode = 413;
        fail(error);
        req.resume();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (settled) return;
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        settled = true;
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        fail(new Error('invalid json'));
      }
    });
    req.on('aborted', () => fail(new Error('request aborted')));
    req.on('error', fail);
  });
}

function attach(middlewares) {
  middlewares.use('/api/scene-state', (req, res) => {
    const route = (req.url || '/').split('?')[0];
    Promise.resolve()
      .then(async () => {
        if (req.method === 'GET' && (route === '/' || route === '/state')) return send(res, 200, loadSceneState());
        if (req.method === 'POST' && route === '/save') {
          const body = await readBody(req);
          if (!validSceneState(body)) return send(res, 400, { error: 'invalid scene state' });
          return send(res, 200, saveSceneState(body));
        }
        return send(res, 404, { error: 'not found' });
      })
      .catch((err) => {
        console.error('[scene-state] 保存接口失败：', err);
        const status = err?.statusCode || (err?.code ? 500 : 400);
        send(res, status, { error: String(err.message || err) });
      });
  });

  middlewares.use('/api/cladding', (req, res) => {
    const route = (req.url || '/').split('?')[0];
    Promise.resolve()
      .then(async () => {
        if (req.method === 'GET' && route === '/scene-state/state') {
          return send(res, 200, loadSceneState());
        }
        if (req.method === 'POST' && route === '/scene-state/save') {
          const body = await readBody(req);
          if (!validSceneState(body)) return send(res, 400, { error: 'invalid scene state' });
          return send(res, 200, saveSceneState(body));
        }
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
      .catch((err) => {
        console.error('[cladding-api] 请求处理失败：', err);
        const status = err?.statusCode || (err?.code ? 500 : 400);
        send(res, status, { error: String(err.message || err) });
      });
  });
}

export function claddingApi() {
  return {
    name: 'cladding-api',
    configureServer(server) { attach(server.middlewares); },
    configurePreviewServer(server) { attach(server.middlewares); },
  };
}