import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { getTextureAnisotropy } from './materials.js';

const MODEL_IDS = ['28501', '28521', '28504', '28524', '28505', '28525', '28506', '28526', '28507', '28527'];
const TILE_WIDTH = 0.285;
const TILE_HEIGHT = 0.075;

// 四种参考图片对应的程序化外墙饰面；尺寸均按真实米制 UV 映射。
const FINISHES = {
  'finish-ivory-brick': { label: '米白小砖 145×45', width: 0.145, height: 0.045, kind: 'brick' },
  'finish-sand-rib': { label: '暖米横纹板', width: 0.6, height: 0.18, kind: 'sand' },
  'finish-charcoal-stone': { label: '炭灰粗纹石材', width: 0.3, height: 0.9, kind: 'stone' },
  'finish-blue-rib': { label: '蓝灰细纹板', width: 0.6, height: 0.12, kind: 'blue' },
  'finish-ivory-splitstone': { label: '暖白粗面长条石砖', width: 0.3, height: 0.9, kind: 'ivory-stone' },
  'finish-charcoal-splitstone': { label: '深炭灰粗面长条石砖', width: 0.3, height: 0.9, kind: 'charcoal-stone' },
};
const ALL_MODELS = [...MODEL_IDS, ...Object.keys(FINISHES)];

function makeProceduralFinish(kind) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  const aspect = ({ brick: 0.145 / 0.045, sand: 0.6 / 0.18, stone: 0.3 / 0.9, blue: 0.6 / 0.12, 'ivory-stone': 0.3 / 0.9, 'charcoal-stone': 0.3 / 0.9 })[kind];
  canvas.height = Math.round(canvas.width / aspect);
  const ctx = canvas.getContext('2d');
  // 绘图坐标统一按 512×256 设计，再按真实板材宽高比缩放纹理像素。
  let seed = ({ brick: 14501, sand: 22031, stone: 33017, blue: 44021, 'ivory-stone': 55221, 'charcoal-stone': 66331 })[kind];
  const random = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  ctx.scale(1, canvas.height / 256);
  const base = ({ brick: '#e9e6dc', sand: '#bca17d', stone: '#343638', blue: '#687985', 'ivory-stone': '#e9e5dc', 'charcoal-stone': '#343638' })[kind];
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 512, 256);
  if (kind === 'brick') {
    // 单块 145×45mm 面砖，边缘留浅灰细缝；纹理采用柔和矿物颗粒。
    for (let y = 0; y < 256; y += 256) {
      ctx.fillStyle = '#c9c7bf'; ctx.fillRect(0, y, 512, 8);
      ctx.fillStyle = '#f5f2e9'; ctx.fillRect(5, y + 5, 502, 246);
      ctx.fillStyle = '#e6e3d9'; ctx.fillRect(5, y + 5, 502, 3);
    }
    ctx.strokeStyle = 'rgba(130,128,119,.42)'; ctx.lineWidth = 5;
    ctx.strokeRect(2.5, 2.5, 507, 251);
    for (let i = 0; i < 9000; i++) {
      const v = random() > 0.5 ? 255 : 105;
      ctx.fillStyle = `rgba(${v},${v},${v},${0.025 + random() * 0.07})`;
      ctx.fillRect(random() * 512, random() * 256, 1 + random() * 3, 1 + random() * 2);
    }
  } else if (kind === 'sand' || kind === 'blue') {
    // 连续横向板材：细密平行槽线与柔和明暗，避免明显重复贴图感。
    const spacing = kind === 'sand' ? 22 : 9;
    for (let y = 0; y < 256; y += spacing) {
      ctx.fillStyle = kind === 'sand' ? 'rgba(71,55,37,.25)' : 'rgba(24,37,46,.32)';
      ctx.fillRect(0, y, 512, kind === 'sand' ? 3 : 1.5);
      ctx.fillStyle = kind === 'sand' ? 'rgba(255,238,208,.28)' : 'rgba(220,232,238,.22)';
      ctx.fillRect(0, y + (kind === 'sand' ? 3 : 1.5), 512, kind === 'sand' ? 2 : 1.5);
    }
    for (let i = 0; i < 11000; i++) {
      const a = 0.018 + random() * 0.055;
      ctx.fillStyle = random() > 0.5 ? `rgba(255,255,255,${a})` : `rgba(20,25,28,${a})`;
      ctx.fillRect(random() * 512, random() * 256, 1 + random() * 8, 1);
    }
  } else {
    // 天然粗面石材：细碎矿物颗粒、柔和云斑与低对比石纹。
    const ivory = kind === 'ivory-stone';
    for (let i = 0; i < 22000; i++) {
      const a = 0.018 + random() * (ivory ? 0.085 : 0.14);
      const light = random() > (ivory ? 0.46 : 0.53);
      ctx.fillStyle = light ? `rgba(${ivory ? '255,252,244' : '205,205,198'},${a})` : `rgba(0,0,0,${a * (ivory ? 0.65 : 1)})`;
      const x = random() * 512, y = random() * 256;
      ctx.beginPath(); ctx.ellipse(x, y, 0.5 + random() * 4.5, 0.5 + random() * 3.2, random() * Math.PI, 0, Math.PI * 2); ctx.fill();
    }
    for (let y = 0; y < 256; y += 85.33) {
      ctx.fillStyle = ivory ? 'rgba(120,116,106,.32)' : 'rgba(190,190,184,.24)'; ctx.fillRect(0, y, 512, 2.2);
      ctx.fillStyle = ivory ? 'rgba(255,255,255,.5)' : 'rgba(0,0,0,.22)'; ctx.fillRect(0, y + 2.2, 512, 1.3);
    }
    for (let i = 0; i < 28; i++) {
      ctx.strokeStyle = ivory ? `rgba(145,138,126,${0.018 + random() * 0.045})` : `rgba(210,208,199,${0.018 + random() * 0.055})`;
      ctx.lineWidth = 0.6 + random() * 1.8; const y = random() * 256;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.bezierCurveTo(120, y - 8, 360, y + 10, 512, y + (random() - 0.5) * 18); ctx.stroke();
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = getTextureAnisotropy();
  return texture;
}

// 装修模式：整面 / 自底部半高 / 自底部四分之一高 / 20×20 网格单格点选。
const GRID_LIMIT = 100;
const MODES = [
  { id: 'full', factor: 1, label: '整面墙', help: '点击外墙即整面铺贴所选型号；同型号同模式再点一次取消。' },
  { id: 'half', factor: 0.5, label: '半高墙', help: '点击外墙自底部铺贴 1/2 墙高；同型号同模式再点一次取消。' },
  { id: 'quarter', factor: 0.25, label: '¼高墙', help: '点击外墙自底部铺贴 1/4 墙高；同型号同模式再点一次取消。' },
  { id: 'grid', factor: 0, label: '20×20 方格', help: '墙面细分为 20 列 × 20 行；悬停查看网格，点击单个小方格应用材质，门窗区域自动留空。' },
];

export function createCladdingEditor({ renderer, camera, controls, layers, setView, showToast, requestRender = () => {} }) {
  const canvas = renderer.domElement;
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const loader = new THREE.TextureLoader();
  const materialCache = new Map();
  const facades = new Map();
  const wallAssignments = new Map();
  const wallMeshes = new Map();
  const patches = [];
  const toggleButton = document.querySelector('#cladding-toggle');
  const controlsPanel = document.querySelector('#cladding-controls');
  const modelsContainer = document.querySelector('#cladding-models');
  const modesContainer = document.querySelector('#cladding-modes');
  const helpText = document.querySelector('#cladding-help');
  const historyContainer = document.querySelector('#cladding-history');
  const historyCount = document.querySelector('#cladding-version-count');
  const applyModeButton = document.querySelector('#cladding-apply-mode');
  const clearModeButton = document.querySelector('#cladding-clear-mode');
  const gridSettingsPanel = document.querySelector('#cladding-grid-settings');
  const gridColumnsInput = document.querySelector('#cladding-grid-columns');
  const gridRowsInput = document.querySelector('#cladding-grid-rows');
  const gridSummary = document.querySelector('#cladding-grid-summary');
  let active = false;
  let selectedModel = MODEL_IDS[0];
  let mode = 'full';
  let preview = null;
  let gridOverlay = null;
  let eraseMode = false;
  let gridColumns = 20;
  let gridRows = 20;
  let hoverKey = null;
  let downInfo = null;
  let store = { currentId: null, versions: [] };

  function loadTexture(model, channel, isColor = false) {
    const texture = loader.load(`/textures/cladding/${model}_${channel}.jpg`);
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(1 / TILE_WIDTH, 1 / TILE_HEIGHT);
    texture.anisotropy = getTextureAnisotropy();
    if (isColor) texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }

  function getMaterial(model) {
    if (!materialCache.has(model)) {
      const finish = FINISHES[model];
      if (finish) {
        const map = makeProceduralFinish(finish.kind);
        map.repeat.set(1 / finish.width, 1 / finish.height);
        const bumpMap = map.clone();
        bumpMap.colorSpace = THREE.NoColorSpace;
        const stoneFinish = ['stone', 'ivory-stone', 'charcoal-stone'].includes(finish.kind);
        materialCache.set(model, new THREE.MeshStandardMaterial({
          map, roughness: stoneFinish ? 0.96 : 0.88,
          metalness: 0.015, bumpMap, bumpScale: finish.kind === 'brick' ? 0.012 : 0.018,
          polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
        }));
      } else {
        materialCache.set(model, new THREE.MeshStandardMaterial({
          map: loadTexture(model, 'color', true),
          normalMap: loadTexture(model, 'normal'),
          normalScale: new THREE.Vector2(0.42, 0.42),
          roughnessMap: loadTexture(model, 'roughness'),
          roughness: 0.88, metalness: 0.02,
          polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
        }));
      }
    }
    return materialCache.get(model);
  }

  // 只允许具有完整 facadeInfo 的真实立面组参与拾取，忽略装饰物、临时网格及失效引用。
  function getFacadeInfo(facade) {
    const info = facade?.userData?.facadeInfo;
    if (!facade?.isObject3D || !info
      || !Number.isFinite(info.length) || info.length <= 0
      || !Number.isFinite(info.height) || info.height <= 0
      || !Number.isFinite(info.thickness) || info.thickness <= 0) return null;
    return info;
  }

  // 立面稳定标识：世界位置(mm) + 朝向 + 尺寸，跨会话/刷新保持一致，供服务器持久化引用。
  function facadeKey(facade) {
    const info = getFacadeInfo(facade);
    if (!info) return null;
    if (facade.userData.claddingKey) return facade.userData.claddingKey;
    facade.updateWorldMatrix(true, false);
    const position = facade.getWorldPosition(new THREE.Vector3());
    const euler = new THREE.Euler().setFromQuaternion(facade.getWorldQuaternion(new THREE.Quaternion()));
    const { length, height } = info;
    const key = [position.x, position.y, position.z, euler.y, length, height]
      .map((n) => Math.round(n * 1000)).join(':');
    facade.userData.claddingKey = key;
    return key;
  }

  for (const layer of [layers.exterior1, layers.exterior2]) {
    layer.traverse((node) => {
      const key = facadeKey(node);
      if (key) facades.set(key, node);
    });
  }

  function facadeName(facade) {
    return facade.userData.tag?.name || '外墙';
  }

  function selectionShape(selection, includeOpenings = false) {
    if (!selection || !getFacadeInfo(selection.facade)) return null;
    const { x1, x2, y1, y2, facade } = selection;
    const shape = new THREE.Shape();
    shape.moveTo(x1, y1);
    shape.lineTo(x2, y1);
    shape.lineTo(x2, y2);
    shape.lineTo(x1, y2);
    shape.closePath();
    if (includeOpenings) {
      for (const opening of (getFacadeInfo(facade).openings || [])) {
        const left = opening.u - opening.width / 2;
        const right = opening.u + opening.width / 2;
        const bottom = opening.bottom || 0;
        const top = bottom + opening.height;
        const hx1 = Math.max(x1, left);
        const hx2 = Math.min(x2, right);
        const hy1 = Math.max(y1, bottom);
        const hy2 = Math.min(y2, top);
        if (hx2 - hx1 > 0.005 && hy2 - hy1 > 0.005) {
          const hole = new THREE.Path();
          hole.moveTo(hx1, hy1);
          hole.lineTo(hx1, hy2);
          hole.lineTo(hx2, hy2);
          hole.lineTo(hx2, hy1);
          hole.closePath();
          shape.holes.push(hole);
        }
      }
    }
    return shape;
  }

  function wallSelection(facade, modeId) {
    const info = getFacadeInfo(facade);
    if (!info) return null;
    const { length, height } = info;
    const factor = MODES.find((m) => m.id === modeId)?.factor ?? 1;
    return { facade, x1: -length / 2, x2: length / 2, y1: 0, y2: height * factor };
  }

  function makeCladdingMesh(selection, model, z) {
    if (!selection || !getFacadeInfo(selection.facade)) return null;
    const shape = selectionShape(selection, true);
    if (!shape) return null;
    const geometry = new THREE.ShapeGeometry(shape);
    const mesh = new THREE.Mesh(geometry, getMaterial(model));
    mesh.position.z = z;
    mesh.castShadow = false;
    mesh.receiveShadow = true;
    mesh.userData.facade = selection.facade;
    mesh.userData.isCladding = true;
    mesh.userData.model = model;
    mesh.name = `Cladding_${model}`;
    selection.facade.add(mesh);
    return mesh;
  }

  // 侧面墙皮：墙两端头、装修带顶面、门窗洞口侧边按统一工艺覆盖同型号材质，
  // UV 以米计保证瓷砖尺度与主墙面一致；合并为单个网格控制 draw call。
  function makeSideMesh(facade, bandHeight, model) {
    const info = getFacadeInfo(facade);
    if (!info) return null;
    const { length, thickness, openings = [] } = info;
    const eps = 0.012;
    const parts = [];
    const quad = (w, h, px, py, pz, rx, ry) => {
      const geometry = new THREE.PlaneGeometry(w, h);
      const pos = geometry.attributes.position;
      const uv = geometry.attributes.uv;
      for (let i = 0; i < uv.count; i += 1) uv.setXY(i, pos.getX(i), pos.getY(i));
      geometry.rotateX(rx);
      geometry.rotateY(ry);
      geometry.translate(px, py, pz);
      parts.push(geometry);
    };
    quad(thickness, bandHeight, length / 2 + eps, bandHeight / 2, 0, 0, Math.PI / 2);
    quad(thickness, bandHeight, -length / 2 - eps, bandHeight / 2, 0, 0, -Math.PI / 2);
    // 顶面横带需跳过“装修带高度落在洞口内”的区段，避免在窗洞中出现横向盖板。
    let cursor = -length / 2;
    const cuts = openings
      .filter((o) => (o.bottom || 0) < bandHeight - 0.001 && (o.bottom || 0) + o.height > bandHeight + 0.001)
      .sort((a, b) => a.u - b.u);
    for (const opening of cuts) {
      const left = opening.u - opening.width / 2;
      const right = opening.u + opening.width / 2;
      if (left > cursor) quad(left - cursor, thickness, (cursor + left) / 2, bandHeight + eps, 0, -Math.PI / 2, 0);
      cursor = right;
    }
    if (cursor < length / 2) quad(length / 2 - cursor, thickness, (cursor + length / 2) / 2, bandHeight + eps, 0, -Math.PI / 2, 0);
    for (const opening of openings) {
      const left = opening.u - opening.width / 2;
      const right = opening.u + opening.width / 2;
      const bottom = opening.bottom || 0;
      const top = bottom + opening.height;
      const y1 = Math.max(0, bottom);
      const y2 = Math.min(bandHeight, top);
      if (y2 - y1 <= 0.005) continue;
      const midY = (y1 + y2) / 2;
      quad(thickness, y2 - y1, left + eps, midY, 0, 0, Math.PI / 2);
      quad(thickness, y2 - y1, right - eps, midY, 0, 0, -Math.PI / 2);
      if (top <= bandHeight + 0.001) quad(opening.width, thickness, opening.u, top - eps, 0, Math.PI / 2, 0);
      if (bottom > 0) quad(opening.width, thickness, opening.u, bottom + eps, 0, -Math.PI / 2, 0);
    }
    const mesh = new THREE.Mesh(mergeGeometries(parts), getMaterial(model));
    for (const geometry of parts) geometry.dispose();
    mesh.castShadow = false;
    mesh.receiveShadow = true;
    mesh.userData.facade = facade;
    mesh.userData.isCladding = true;
    mesh.name = `CladdingSides_${model}`;
    facade.add(mesh);
    return mesh;
  }

  function wallZ(facade) {
    const info = getFacadeInfo(facade);
    return info ? info.thickness / 2 + 0.012 : 0;
  }

  function basePatchZ(facade) {
    return wallZ(facade) + 0.0002;
  }

  function patchZ(facade, index) {
    const info = getFacadeInfo(facade);
    return info ? info.thickness / 2 + 0.016 + index * 0.00015 : 0;
  }

  function disposeMesh(mesh) {
    mesh.parent?.remove(mesh);
    mesh.geometry.dispose();
  }

  function rebuildWall(key) {
    const old = wallMeshes.get(key);
    if (old) { disposeMesh(old.front); disposeMesh(old.sides); wallMeshes.delete(key); }
    const assignment = wallAssignments.get(key);
    const facade = facades.get(key);
    if (!assignment || !facade) return;
    const selection = wallSelection(facade, assignment.mode);
    if (!selection) return;
    const front = makeCladdingMesh(selection, assignment.model, wallZ(facade));
    const sides = makeSideMesh(facade, selection.y2, assignment.model);
    if (front && sides) wallMeshes.set(key, { front, sides });
    else {
      if (front) disposeMesh(front);
      if (sides) disposeMesh(sides);
    }
  }

  function clearScene() {
    for (const wall of wallMeshes.values()) { disposeMesh(wall.front); disposeMesh(wall.sides); }
    wallMeshes.clear();
    wallAssignments.clear();
    for (const patch of patches) disposeMesh(patch.mesh);
    patches.length = 0;
  }

  function removePreview() {
    if (!preview) return;
    preview.parent?.remove(preview);
    preview.geometry.dispose();
    preview.material.dispose();
    preview = null;
  }

  function removeGridOverlay() {
    if (!gridOverlay) return;
    gridOverlay.parent?.remove(gridOverlay);
    gridOverlay.geometry.dispose();
    gridOverlay.material.dispose();
    gridOverlay = null;
  }

  function updatePreview(selection) {
    removePreview();
    if (!selection) return;
    const shape = selectionShape(selection, mode === 'grid');
    if (!shape) return;
    const geometry = new THREE.ShapeGeometry(shape);
    const material = new THREE.MeshBasicMaterial({
      color: eraseMode ? 0xe45f58 : 0x55d6bd,
      transparent: true,
      opacity: eraseMode ? 0.3 : 0.36,
      side: THREE.DoubleSide,
      depthTest: false,
      depthWrite: false,
    });
    preview = new THREE.Mesh(geometry, material);
    preview.position.z = getFacadeInfo(selection.facade).thickness / 2 + 0.045;
    preview.renderOrder = 20;
    selection.facade.add(preview);
    requestRender();
  }


  function gridCellSelection(hit) {
    const facade = hit?.object?.userData?.facade;
    const info = getFacadeInfo(facade);
    if (!info || !hit.point?.isVector3) return null;
    const { length, height } = info;
    const local = facade.worldToLocal(hit.point.clone());
    const cellWidth = length / gridColumns;
    const cellHeight = height / gridRows;
    const col = THREE.MathUtils.clamp(Math.floor((local.x + length / 2) / cellWidth), 0, gridColumns - 1);
    const row = THREE.MathUtils.clamp(Math.floor(local.y / cellHeight), 0, gridRows - 1);
    return {
      facade, col, row,
      x1: -length / 2 + col * cellWidth,
      x2: -length / 2 + (col + 1) * cellWidth,
      y1: row * cellHeight,
      y2: (row + 1) * cellHeight,
    };
  }

  function updateGridOverlay(facade) {
    if (gridOverlay?.userData.facade === facade) return;
    removeGridOverlay();
    const info = getFacadeInfo(facade);
    if (!info) return;
    const { length, height, thickness, openings = [] } = info;
    const positions = [];
    const z = thickness / 2 + 0.024;
    const addSegment = (x1, y1, x2, y2) => positions.push(x1, y1, z, x2, y2, z);

    // 竖向线遇到窗洞时拆段，不把网格画进玻璃或空洞。
    for (let col = 0; col <= gridColumns; col += 1) {
      const x = -length / 2 + length * col / gridColumns;
      const cuts = openings
        .filter((o) => x >= o.u - o.width / 2 - 0.001 && x <= o.u + o.width / 2 + 0.001)
        .map((o) => [Math.max(0, o.bottom || 0), Math.min(height, (o.bottom || 0) + o.height)])
        .filter(([a, b]) => b > a)
        .sort((a, b) => a[0] - b[0]);
      let cursor = 0;
      for (const [a, b] of cuts) {
        if (a > cursor + 0.002) addSegment(x, cursor, x, a);
        cursor = Math.max(cursor, b);
      }
      if (cursor < height - 0.002) addSegment(x, cursor, x, height);
    }

    // 横向线遇到窗洞时拆段，避免在开口中出现悬空线条。
    for (let row = 0; row <= gridRows; row += 1) {
      const y = height * row / gridRows;
      const cuts = openings
        .filter((o) => y > (o.bottom || 0) + 0.001 && y < (o.bottom || 0) + o.height - 0.001)
        .map((o) => [Math.max(-length / 2, o.u - o.width / 2), Math.min(length / 2, o.u + o.width / 2)])
        .filter(([a, b]) => b > a)
        .sort((a, b) => a[0] - b[0]);
      let cursor = -length / 2;
      for (const [a, b] of cuts) {
        if (a > cursor + 0.002) addSegment(cursor, y, a, y);
        cursor = Math.max(cursor, b);
      }
      if (cursor < length / 2 - 0.002) addSegment(cursor, y, length / 2, y);
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    const material = new THREE.LineBasicMaterial({
      color: 0x38c9b0, transparent: true, opacity: 0.78,
      depthTest: true, depthWrite: false,
    });
    gridOverlay = new THREE.LineSegments(geometry, material);
    gridOverlay.renderOrder = 18;
    gridOverlay.userData.facade = facade;
    gridOverlay.userData.isGridOverlay = true;
    facade.add(gridOverlay);
    requestRender();
  }

  const round4 = (n) => Math.round(n * 10000) / 10000;

  function serialize() {
    return {
      walls: Object.fromEntries([...wallAssignments].map(([key, w]) => [key, { model: w.model, mode: w.mode }])),
      patches: patches.map(({ data }) => ({
        facade: data.facade, model: data.model,
        x1: round4(data.x1), x2: round4(data.x2), y1: round4(data.y1), y2: round4(data.y2),
        ...(data.base ? { base: true } : {}),
      })),
    };
  }

  function summarize(state) {
    const counts = { full: 0, half: 0, quarter: 0 };
    for (const wall of Object.values(state.walls)) counts[wall.mode] += 1;
    const parts = [];
    if (counts.full) parts.push(`整面×${counts.full}`);
    if (counts.half) parts.push(`半高×${counts.half}`);
    if (counts.quarter) parts.push('¼高×' + counts.quarter);
    if (state.patches.length) parts.push(`局部×${state.patches.length}`);
    const models = [...new Set([...Object.values(state.walls).map((w) => w.model), ...state.patches.map((p) => p.model)])];
    if (models.length) parts.push(models.join('/'));
    return parts.join(' · ') || '空白';
  }

  function applyState(state) {
    clearScene();
    for (const [key, wall] of Object.entries(state.walls || {})) {
      const facade = facades.get(key);
      if (!facade || !MODES.some((m) => m.id === wall.mode && m.id !== 'grid')) continue;
      wallAssignments.set(key, { model: wall.model, mode: wall.mode });
      rebuildWall(key);
    }
    for (const p of state.patches || []) {
      const facade = facades.get(p.facade);
      if (!facade) continue;
      const data = { facade: p.facade, model: p.model, x1: p.x1, x2: p.x2, y1: p.y1, y2: p.y2 };
      if (p.base === true) data.base = true;
      const mesh = makeCladdingMesh(
        { facade, ...data },
        p.model,
        p.base ? basePatchZ(facade) : patchZ(facade, patches.length),
      );
      if (mesh) patches.push({ mesh, data });
    }
    requestRender();
  }

  // ---- 服务器持久化与历史版本 ----
  let apiQueue = Promise.resolve();
  function api(route, options) {
    const run = () => fetch(`/api/cladding${route}`, options).then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    });
    apiQueue = apiQueue.catch(() => {}).then(run);
    return apiQueue;
  }

  function renderHistory() {
    historyCount.textContent = String(store.versions.length);
    historyContainer.textContent = '';
    if (!store.versions.length) {
      const empty = document.createElement('p');
      empty.className = 'control-help';
      empty.textContent = '暂无历史版本，修改后自动保存。';
      historyContainer.appendChild(empty);
      return;
    }
    for (const version of [...store.versions].reverse()) {
      const row = document.createElement('div');
      row.className = `cladding-version${version.id === store.currentId ? ' current' : ''}`;
      const info = document.createElement('div');
      info.className = 'cv-info';
      const title = document.createElement('span');
      title.className = 'cv-title';
      const time = new Date(version.createdAt);
      const pad = (n) => String(n).padStart(2, '0');
      title.textContent = `#${version.id} · ${pad(time.getMonth() + 1)}-${pad(time.getDate())} ${pad(time.getHours())}:${pad(time.getMinutes())}`;
      const label = document.createElement('span');
      label.className = 'cv-label';
      label.textContent = version.label || summarize(version.state);
      info.append(title, label);
      row.appendChild(info);
      if (version.id === store.currentId) {
        const badge = document.createElement('span');
        badge.className = 'cv-current';
        badge.textContent = '当前';
        row.appendChild(badge);
      } else {
        row.title = '点击切换到该版本';
      }
      row.addEventListener('click', () => activateVersion(version.id));
      historyContainer.appendChild(row);
    }
  }

  function persist() {
    const state = serialize();
    api('/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ state, label: summarize(state) }),
    })
      .then((data) => { store = data; renderHistory(); })
      .catch(() => showToast('服务器保存失败，效果仅保留在本页'));
  }

  function activateVersion(id) {
    const version = store.versions.find((v) => v.id === id);
    if (!version || id === store.currentId) return;
    applyState(version.state);
    store.currentId = id;
    renderHistory();
    showToast(`已切换到版本 #${id}`);
    api('/activate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    })
      .then((data) => { store = data; renderHistory(); })
      .catch(() => showToast('服务器记录切换失败，本地已应用该版本'));
  }

  api('/state')
    .then((data) => {
      store = data;
      const current = data.versions.find((v) => v.id === data.currentId);
      if (current) applyState(current.state);
      renderHistory();
    })
    .catch(() => renderHistory());

  // ---- 交互 ----
  function isVisible(object) {
    for (let current = object; current; current = current.parent) {
      if (!current.visible) return false;
    }
    return true;
  }

  function wallHit(event) {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    pointer.set(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1,
    );
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects([layers.exterior1, layers.exterior2], true);
    return hits.find((hit) => {
      const facade = hit.object.userData?.facade;
      return !hit.object.userData?.isGridOverlay && getFacadeInfo(facade) && isVisible(hit.object);
    }) || null;
  }

  function applyWall(facade) {
    if (!getFacadeInfo(facade)) return;
    const key = facadeKey(facade);
    if (!key) return;
    const existing = wallAssignments.get(key);
    const modeLabel = MODES.find((m) => m.id === mode)?.label || '';
    if (existing && existing.model === selectedModel && existing.mode === mode) {
      wallAssignments.delete(key);
      rebuildWall(key);
      showToast(`已取消 ${facadeName(facade)} 的装修`);
    } else {
      wallAssignments.set(key, { model: selectedModel, mode });
      rebuildWall(key);
      showToast(`${facadeName(facade)} · ${modeLabel} · ${selectedModel}`);
    }
    removePreview();
    hoverKey = null;
    persist();
    requestRender();
  }

  function applySelection(selection) {
    if (!selection || !getFacadeInfo(selection.facade)) return;
    const { facade, x1, x2, y1, y2 } = selection;
    if (x2 - x1 < 0.0005 || y2 - y1 < 0.0005) return;
    const data = { facade: facadeKey(facade), model: selectedModel, x1, x2, y1, y2 };
    const mesh = makeCladdingMesh(selection, selectedModel, patchZ(facade, patches.length));
    if (!mesh) return;
    patches.push({ mesh, data });
    showToast(`已应用 ${FINISHES[selectedModel]?.label || selectedModel} 外墙饰面`);
    persist();
    requestRender();
  }

  const RECT_EPSILON = 0.0005;

  function rectanglesIntersect(a, b) {
    return Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1) > RECT_EPSILON
      && Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1) > RECT_EPSILON;
  }

  // 从现有矩形区域减去选区，最多得到四块互不重叠的剩余区域。
  function subtractRectangle(source, cut) {
    const ix1 = Math.max(source.x1, cut.x1);
    const ix2 = Math.min(source.x2, cut.x2);
    const iy1 = Math.max(source.y1, cut.y1);
    const iy2 = Math.min(source.y2, cut.y2);
    if (ix2 - ix1 <= RECT_EPSILON || iy2 - iy1 <= RECT_EPSILON) return [source];

    const result = [];
    const push = (x1, x2, y1, y2) => {
      if (x2 - x1 > RECT_EPSILON && y2 - y1 > RECT_EPSILON) result.push({ x1, x2, y1, y2 });
    };
    push(source.x1, source.x2, source.y1, iy1);
    push(source.x1, source.x2, iy2, source.y2);
    push(source.x1, ix1, iy1, iy2);
    push(ix2, source.x2, iy1, iy2);
    return result;
  }

  function clearSelection(selection) {
    if (!selection || !getFacadeInfo(selection.facade)) return;
    const facade = selection.facade;
    const key = facadeKey(facade);
    if (!key) return;
    const cut = { x1: selection.x1, x2: selection.x2, y1: selection.y1, y2: selection.y2 };
    let changed = false;
    const pending = [];

    // 墙面分配原本是整块矩形；局部擦除时转成底层剩余矩形，保留原材质。
    const assignment = wallAssignments.get(key);
    if (assignment) {
      const assigned = wallSelection(facade, assignment.mode);
      if (rectanglesIntersect(assigned, cut)) {
        changed = true;
        const remainder = subtractRectangle(assigned, cut);
        wallAssignments.delete(key);
        rebuildWall(key);
        for (const rect of remainder) pending.push({
          data: { facade: key, model: assignment.model, ...rect, base: true },
          z: basePatchZ(facade),
        });
      }
    }

    const kept = [];
    for (let patchIndex = 0; patchIndex < patches.length; patchIndex += 1) {
      const patch = patches[patchIndex];
      if (patch.data.facade !== key || !rectanglesIntersect(patch.data, cut)) {
        kept.push(patch);
        continue;
      }
      changed = true;
      disposeMesh(patch.mesh);
      const remainder = subtractRectangle(patch.data, cut);
      remainder.forEach((rect, partIndex) => {
        const data = {
          facade: key, model: patch.data.model, ...rect,
          ...(patch.data.base ? { base: true } : {}),
        };
        const z = data.base
          ? basePatchZ(facade)
          : patchZ(facade, patchIndex + partIndex * 0.2);
        pending.push({ data, z });
      });
    }
    patches.splice(0, patches.length, ...kept);

    for (const item of pending) {
      const { data, z } = item;
      const targetFacade = facades.get(data.facade);
      if (!targetFacade) continue;
      const mesh = makeCladdingMesh({ facade: targetFacade, ...data }, data.model, z);
      if (mesh) patches.push({ mesh, data });
    }

    removePreview();
    hoverKey = null;
    if (!changed) {
      showToast(`${facadeName(facade)}：所选范围没有装修`);
      return;
    }
    showToast(`已清除 ${facadeName(facade)} 的所选范围装修`);
    persist();
    requestRender();
  }

  function onPointerDown(event) {
    if (!active || event.button !== 0) return;
    downInfo = { x: event.clientX, y: event.clientY, moved: false };
  }

  function onPointerMove(event) {
    if (!active) return;
    if (downInfo) {
      if (Math.hypot(event.clientX - downInfo.x, event.clientY - downInfo.y) > 6) {
        downInfo.moved = true;
        removePreview();
      }
      return;
    }
    const hit = wallHit(event);
    const facade = hit?.object.userData.facade || null;
    if (mode === 'grid') updateGridOverlay(facade);
    else removeGridOverlay();

    const selection = mode === 'grid'
      ? gridCellSelection(hit)
      : (facade ? wallSelection(facade, mode) : null);
    const key = selection
      ? (mode === 'grid'
        ? facadeKey(facade) + ':cell:' + selection.col + ':' + selection.row
        : facadeKey(facade))
      : null;
    if (key !== hoverKey) {
      hoverKey = key;
      updatePreview(selection);
    }
  }

  function onPointerUp(event) {
    if (!active) return;
    if (downInfo && !downInfo.moved && event.button === 0) {
      const hit = wallHit(event);
      if (hit) {
        const facade = hit.object.userData.facade;
        if (mode === 'grid') {
          const selection = gridCellSelection(hit);
          if (selection) {
            if (eraseMode) clearSelection(selection);
            else applySelection(selection);
          }
        } else if (eraseMode) {
          clearSelection(wallSelection(facade, mode));
        } else {
          applyWall(facade);
        }
      }
    }
    downInfo = null;
  }

  function onPointerCancel() {
    downInfo = null;
    removePreview();
  }

  function clearAll() {
    clearScene();
    persist();
    requestRender();
    showToast('已清除全部外墙装修');
  }

  function gridHelp() {
    return eraseMode
      ? '清除模式：墙面按 ' + gridColumns + ' 列 × ' + gridRows + ' 行划分；点击单个小方格只清除该格装修。'
      : '墙面划分为 ' + gridColumns + ' 列 × ' + gridRows + ' 行；悬停查看网格，点击单个小方格应用材质，门窗区域自动留空。';
  }

  function updateModeHelp() {
    if (mode === 'grid') {
      helpText.textContent = gridHelp();
      return;
    }
    const selectedMode = MODES.find((item) => item.id === mode);
    helpText.textContent = eraseMode
      ? `清除模式：点击外墙清除${selectedMode?.label || '选定范围'}内的装修，范围外的材质保留。`
      : (selectedMode?.help || '');
  }

  function setEraseMode(enabled, notify = true) {
    eraseMode = Boolean(enabled);
    clearModeButton?.classList.toggle('active', eraseMode);
    clearModeButton?.setAttribute('aria-pressed', String(eraseMode));
    applyModeButton?.classList.toggle('active', !eraseMode);
    applyModeButton?.setAttribute('aria-pressed', String(!eraseMode));
    updateModeHelp();
    hoverKey = null;
    removePreview();
    if (notify) showToast(eraseMode ? '已开启清除模式，请选择范围并点击外墙' : '已退出清除模式');
    requestRender();
  }

  function updateGridSettings() {
    const columns = Number.parseInt(gridColumnsInput.value, 10);
    const rows = Number.parseInt(gridRowsInput.value, 10);
    if (Number.isFinite(columns)) gridColumns = THREE.MathUtils.clamp(columns, 1, GRID_LIMIT);
    if (Number.isFinite(rows)) gridRows = THREE.MathUtils.clamp(rows, 1, GRID_LIMIT);
    gridColumnsInput.value = String(gridColumns);
    gridRowsInput.value = String(gridRows);
    gridSummary.textContent = gridColumns + ' × ' + gridRows;
    if (mode === 'grid') updateModeHelp();
    hoverKey = null;
    removePreview();
    removeGridOverlay();
    requestRender();
  }

  gridColumnsInput.addEventListener('change', updateGridSettings);
  gridRowsInput.addEventListener('change', updateGridSettings);

  function setMode(id) {
    mode = id;
    downInfo = null;
    hoverKey = null;
    removePreview();
    removeGridOverlay();
    gridSettingsPanel.hidden = id !== 'grid';
    modesContainer.querySelectorAll('.cladding-mode').forEach((button) => {
      button.classList.toggle('active', button.dataset.mode === id);
    });
    updateModeHelp();
    requestRender();
  }

  function toggle(force) {
    active = typeof force === 'boolean' ? force : !active;
    if (!active && eraseMode) setEraseMode(false, false);
    removePreview();
    downInfo = null;
    hoverKey = null;
    removeGridOverlay();
    controls.enabled = true;
    controlsPanel.hidden = !active;
    document.querySelector('#environment-controls').hidden = active;
    document.querySelector('#display-controls').hidden = active;
    toggleButton.classList.toggle('active', active);
    toggleButton.querySelector('span').textContent = active ? '完成外墙装修' : '外墙装修';
    canvas.style.cursor = active ? 'pointer' : 'grab';
    if (active) showToast(helpText.textContent);
  }

  for (const m of MODES) {
    const button = document.createElement('button');
    button.className = `cladding-mode${m.id === mode ? ' active' : ''}`;
    button.dataset.mode = m.id;
    button.textContent = m.label;
    button.addEventListener('click', () => {
      setMode(m.id);
      canvas.style.cursor = active ? 'pointer' : 'grab';
    });
    modesContainer.appendChild(button);
  }
  updateModeHelp();

  for (const model of ALL_MODELS) {
    const button = document.createElement('button');
    button.className = `cladding-model${model === selectedModel ? ' active' : ''}`;
    button.dataset.model = model;
    if (FINISHES[model]) {
      button.innerHTML = `<span class="cladding-swatch swatch-${FINISHES[model].kind}" aria-hidden="true"></span><span>${FINISHES[model].label}</span>`;
    } else {
      button.innerHTML = `<img src="/textures/cladding/${model}_color.jpg" alt="丹霞石 ${model}"><span>${model}</span>`;
    }
    button.addEventListener('click', () => {
      selectedModel = model;
      modelsContainer.querySelectorAll('.cladding-model').forEach((item) => item.classList.toggle('active', item.dataset.model === model));
      const label = FINISHES[model]?.label || model;
      showToast(`已选择 ${label}，${mode === 'grid' ? '请点击墙面 ' + gridColumns + '×' + gridRows + ' 网格中的小方格' : '点击外墙应用'}`);
    });
    modelsContainer.appendChild(button);
  }

  toggleButton.addEventListener('click', () => toggle());
  applyModeButton?.addEventListener('click', () => setEraseMode(false));
  clearModeButton?.addEventListener('click', () => setEraseMode(!eraseMode));
  document.querySelector('#clear-cladding').addEventListener('click', clearAll);
  canvas.addEventListener('pointerdown', onPointerDown, { capture: true });
  canvas.addEventListener('pointermove', onPointerMove, { capture: true });
  canvas.addEventListener('pointerup', onPointerUp, { capture: true });
  canvas.addEventListener('pointercancel', onPointerCancel, { capture: true });
  canvas.addEventListener('pointerleave', () => { hoverKey = null; removePreview(); removeGridOverlay(); });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && active) toggle(false);
  });

  return { toggle, clearPatches: clearAll, isActive: () => active };
}