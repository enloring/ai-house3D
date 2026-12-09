import './style.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createHouse } from './house.js';
import { createPBRMaterial, setTextureQuality } from './materials.js';
import { createCladdingEditor } from './cladding.js';
import { createDayNightSystem, formatTime } from './daynight.js';
import { getFurnitureIndex } from './interior.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const container = document.querySelector('#scene');
const scene = new THREE.Scene();

scene.fog = new THREE.Fog(0xcbdde0, 90, 225);

const camera = new THREE.PerspectiveCamera(32, window.innerWidth / window.innerHeight, 0.25, 160);
camera.position.set(23, 10.5, 27);

// 渲染管线：EffectComposer（显式 MSAA HalfFloat RT）→ GTAO → OutputPass（ACES 色调映射 + sRGB 输出）。
// composer 默认 RT 无 MSAA，必须显式传带 samples 的 RenderTarget 才能保住边缘抗锯齿。
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: false });
renderer.setSize(window.innerWidth, window.innerHeight);
// 提高物理渲染像素：常规桌面最高 2× DPR，低核心数设备最高 1.5×，避免 1.25× 造成明显采样不足。
const mobileDevice = (navigator.maxTouchPoints || 0) > 0 || window.innerWidth < 760;
const lowPowerDevice = mobileDevice || (navigator.hardwareConcurrency || 8) <= 4
  || (navigator.deviceMemory && navigator.deviceMemory <= 4);
const MAX_DPR = mobileDevice ? 1.25 : lowPowerDevice ? 1.5 : 2;
const getRenderPixelRatio = () => Math.min(window.devicePixelRatio || 1, MAX_DPR);
renderer.setPixelRatio(getRenderPixelRatio());
renderer.shadowMap.enabled = true;
// 阴影贴图仅在太阳位置、可见性或运动部件变化时重绘（由各 needsUpdate 触发点驱动），
// 纯相机移动/自动旋转复用已有阴影，避免每帧重画整张阴影贴图。
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.type = THREE.PCFShadowMap;
// ACES 电影级色调映射：高光 roll-off、中间调过渡自然；实际映射由链尾 OutputPass 执行，
// daynight.js 写入的 toneMappingExposure 由此从死代码变为生效。
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;
container.appendChild(renderer.domElement);
setTextureQuality(renderer);

// URL 预览参数（?view/?time/?speed/?auto/?clean）：显式指定的项优先于服务器保存的交互状态，
// 避免异步 restoreSceneInteractionState 覆盖 URL 参数。
const previewParams = new URLSearchParams(window.location.search);

// —— 后处理链护栏 ——
// ?postfx=0：全局回退直渲（composer 为 null）；GTAO 移动端默认关闭，?gtao=1 强开、?gtao=0 关闭。
const postfxEnabled = previewParams.get('postfx') !== '0';
const gtaoEnabled = postfxEnabled
  && (previewParams.get('gtao') === '1' || (!mobileDevice && previewParams.get('gtao') !== '0'));
let composer = null;
if (postfxEnabled) {
  const renderTarget = new THREE.WebGLRenderTarget(
    Math.floor(window.innerWidth * getRenderPixelRatio()),
    Math.floor(window.innerHeight * getRenderPixelRatio()),
    { type: THREE.HalfFloatType, samples: mobileDevice ? 0 : 4 },
  );
  composer = new EffectComposer(renderer, renderTarget);
  composer.addPass(new RenderPass(scene, camera));
  if (gtaoEnabled) {
    const gtao = new GTAOPass(scene, camera, window.innerWidth, window.innerHeight);
    // GTAO 初值：0.3m 半径贴合建筑尺度；PD 降噪 radius 6 略小于默认 8，避免弱细节被抹平。
    gtao.updateGtaoMaterial({
      radius: 0.3, distanceExponent: 1, thickness: 1, distanceFallOff: 1, samples: 16, screenSpaceRadius: false,
    });
    gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, radiusExponent: 2, samples: 16 });
    gtao.blendIntensity = 0.9;
    composer.addPass(gtao);
  }
  composer.addPass(new OutputPass());
  composer.setSize(window.innerWidth, window.innerHeight);
}
function renderScene() {
  if (composer) composer.render();
  else renderer.render(scene, camera);
}
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 3.4, 0.8);
controls.enableDamping = true;
controls.dampingFactor = 0.065;
controls.minDistance = 11;
controls.maxDistance = 48;
controls.minPolarAngle = 0.2;
controls.maxPolarAngle = Math.PI / 2 - 0.025;

// 按需渲染：场景静止（时间暂停、无交互、无动画）时不再重复渲染相同帧，
// 只在“当前可见内容可能变化”时渲染，大幅降低空闲 GPU/电量消耗。
let renderRequested = true;
function requestRender() {
  renderRequested = true;
}
controls.addEventListener('change', requestRender);
for (const eventName of ['pointerdown', 'pointermove', 'wheel', 'touchstart', 'touchmove']) {
  renderer.domElement.addEventListener(eventName, requestRender, { passive: true });
}
window.addEventListener('keydown', requestRender);
THREE.DefaultLoadingManager.onLoad = requestRender;
const uiLayer = document.querySelector('.ui-layer');
if (uiLayer) {
  for (const eventName of ['input', 'change', 'click']) {
    uiLayer.addEventListener(eventName, requestRender);
  }
}
controls.autoRotateSpeed = 0.65;
controls.update();

const hemisphere = new THREE.HemisphereLight(0xdceeff, 0x777465, 0.82);
scene.add(hemisphere);

const sun = new THREE.DirectionalLight(0xfff2e3, 3.2);
sun.position.set(-11, 17, 16);
sun.castShadow = true;
// 4096 阴影贴图每帧重绘是沉重负担；2048 在 ±18m 阴影相机内仍有 ~9mm/texel，视觉足够。
const SHADOW_MAP_SIZE = lowPowerDevice ? 1024 : 2048;
sun.shadow.mapSize.set(SHADOW_MAP_SIZE, SHADOW_MAP_SIZE);
sun.shadow.camera.left = -18;
sun.shadow.camera.right = 18;
sun.shadow.camera.top = 18;
sun.shadow.camera.bottom = -18;
sun.shadow.camera.near = 1;
sun.shadow.camera.far = 110;
sun.shadow.bias = -0.00018;
sun.shadow.normalBias = 0.018;
sun.shadow.radius = 3; // PCFSoft：柔化阴影边缘但保留建筑轮廓清晰度
// 阴影相机参数在构造后修改，必须手动刷新投影矩阵，否则仍按默认 ±5/500 计算。
sun.shadow.camera.updateProjectionMatrix();
scene.add(sun);

const fill = new THREE.DirectionalLight(0xcbd8df, 0.32);
fill.position.set(14, 9, -12);
scene.add(fill);
const interiorAmbient = new THREE.AmbientLight(0xfff4e2, 0.22);
scene.add(interiorAmbient);

const groundMaterial = createPBRMaterial('grass_path_2', {
  repeat: [32, 32], color: 0x849b66, normalScale: 0.68, roughness: 1,
});
const ground = new THREE.Mesh(new THREE.PlaneGeometry(150, 150), groundMaterial);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.46;
ground.receiveShadow = true;
scene.add(ground);

const pavingMaterial = createPBRMaterial('concrete_floor_03', {
  repeat: [4, 4], color: 0xc8c3b8, normalScale: 0.22, roughness: 0.92,
});
// 前坪改造：南缘裁到红线（planZ 2000 → 世界 z 5.22），以南区域由 createPlinth 的新铺地接管。
const paving = new THREE.Mesh(new THREE.BoxGeometry(30, 0.09, 7.78), pavingMaterial);
paving.position.set(0, -0.45, 1.33);
paving.receiveShadow = true;
scene.add(paving);

const house = createHouse();
scene.add(house);

// 室内已有的照明灯（神案射灯、补光等）也纳入昼夜开关，火焰等常亮光源除外。
const ceilingLamps = new Set(house.userData.lighting.lamps);
house.traverse((object) => {
  if ((object.isPointLight || object.isSpotLight) && !ceilingLamps.has(object) && !object.userData.alwaysOn) {
    object.userData.maxIntensity = object.intensity;
    house.userData.lighting.lamps.push(object);
  }
});

// 家具动画（壁炉火焰摇曳等）：一次性收集，每帧驱动。
const furnitureAnimations = [];
const openingAnimations = [];
const ceilingFans = [];
house.traverse((object) => {
  if (object.userData.update) furnitureAnimations.push(object.userData.update);
  if (object.userData.openingMotion) openingAnimations.push(object.userData.openingMotion);
  if (object.userData.interactiveFan && object.userData.rotor) ceilingFans.push(object);
});

// 家具拾取 + 详情面板：点击家具 → 高亮 → 右侧弹出详情卡。
const furnitureIndex = getFurnitureIndex();
const furnitureRaycaster = new THREE.Raycaster();
const furniturePointer = new THREE.Vector2();
let highlightedPiece = null;
let componentIsolation = null;
const componentWireframeStates = new Map();
const furniturePanel = document.querySelector('#furniture-panel');
const fpHideToggle = document.querySelector('#fp-hide-toggle');
const fpIsolateToggle = document.querySelector('#fp-isolate-toggle');
const fpWireToggle = document.querySelector('#fp-wire-toggle');
const fpName = document.querySelector('#fp-name');
const fpId = document.querySelector('#fp-id');
const fpRoom = document.querySelector('#fp-room');
const fpFloor = document.querySelector('#fp-floor');
const fpDims = document.querySelector('#fp-dims');
const fpMaterial = document.querySelector('#fp-material');
const fpDesc = document.querySelector('#fp-desc');
const detailViewToggle = document.querySelector('#detail-view-toggle');
detailViewToggle?.addEventListener('click', () => {
  const enabled = detailViewToggle.getAttribute('aria-checked') !== 'true';
  detailViewToggle.setAttribute('aria-checked', String(enabled));
  if (!enabled) closeFurniturePanel();
  saveSceneInteractionState();
});
detailViewToggle?.setAttribute('aria-checked', 'true');

function updateFurnitureActionButtons() {
  const hasTarget = Boolean(highlightedPiece?.userData?.tag);
  for (const button of [fpHideToggle, fpIsolateToggle, fpWireToggle]) {
    if (button) button.disabled = !hasTarget;
  }
  if (!hasTarget) return;
  if (fpHideToggle) fpHideToggle.textContent = isPieceVisible(highlightedPiece) ? '隐藏' : '显示';
  if (fpIsolateToggle) {
    const isolated = componentIsolation?.piece === highlightedPiece;
    fpIsolateToggle.textContent = isolated ? '恢复分离' : '分离';
    fpIsolateToggle.setAttribute('aria-pressed', String(isolated));
  }
  if (fpWireToggle) {
    fpWireToggle.setAttribute('aria-pressed', String(componentWireframeStates.has(highlightedPiece)));
  }
}

function clearFurnitureHighlight() {
  highlightedPiece = null;
  updateFurnitureActionButtons();
}

function setFurnitureHighlight(piece) {
  if (!piece?.userData?.tag) return;
  if (componentIsolation && componentIsolation.piece !== piece) restoreComponentIsolation(true);
  highlightedPiece = piece;
  updateFurnitureActionButtons();
}

function isPieceVisible(piece) {
  let node = piece;
  while (node) {
    if (!node.visible) return false;
    node = node.parent;
  }
  return true;
}

function showFurnitureDetail(tag) {
  if (!furniturePanel || detailViewToggle?.getAttribute('aria-checked') !== 'true') return;
  fpName.textContent = tag.name;
  fpId.textContent = tag.id;
  fpRoom.textContent = tag.room || '—';
  fpFloor.textContent = tag.floor || '—';
  fpDims.textContent = `${(tag.size.w * 1000).toFixed(0)} × ${(tag.size.d * 1000).toFixed(0)} × ${(tag.size.h * 1000).toFixed(0)} mm`;
  fpMaterial.textContent = tag.material || '—';
  fpDesc.textContent = tag.desc || '—';
  furniturePanel.classList.add('open');
  furniturePanel.setAttribute('aria-hidden', 'false');
  updateFurnitureActionButtons();
}

function closeFurniturePanel() {
  if (componentIsolation) restoreComponentIsolation(true);
  if (furniturePanel) {
    furniturePanel.classList.remove('open');
    furniturePanel.setAttribute('aria-hidden', 'true');
  }
  clearFurnitureHighlight();
}

function findFurniturePiece(object) {
  let node = object;
  while (node) {
    if (node.userData && node.userData.tag) return node;
    node = node.parent;
  }
  return null;
}

function findOpeningController(object) {
  let node = object;
  while (node && node !== house) {
    if (node.userData?.openLeafMotion) return node.userData.openLeafMotion;
    if (node.userData?.openingMotion) return node.userData.openingMotion;
    node = node.parent;
  }
  return null;
}

function isWithinComponentBranch(node, ancestor) {
  for (let current = node; current; current = current.parent) {
    if (current === ancestor) return true;
  }
  return false;
}

function refreshComponentTreeActions() {
  for (const entry of componentTreeRowRefs.values()) {
    updateComponentTreeEye(entry.eye, entry.row, entry.piece, entry.tag);
  }
}

function setComponentVisibility(piece, visible) {
  if (!piece?.userData?.tag) return;
  if (componentIsolation) restoreComponentIsolation(false);
  if (visible) {
    for (let parent = piece.parent; parent && parent !== house; parent = parent.parent) {
      if (parent.userData?.tag) parent.visible = true;
    }
  }
  piece.visible = visible;
  refreshComponentTreeActions();
  updateFurnitureActionButtons();
  renderer.shadowMap.needsUpdate = true;
  saveSceneInteractionState();
  requestRender();
}

function restoreComponentIsolation(save = true) {
  if (!componentIsolation) return;
  for (const [object, visible] of componentIsolation.snapshot) object.visible = visible;
  componentIsolation = null;
  refreshComponentTreeActions();
  updateFurnitureActionButtons();
  renderer.shadowMap.needsUpdate = true;
  requestRender();
  if (save) saveSceneInteractionState();
}

function isolateComponent(piece) {
  if (!piece?.userData?.tag) return;
  if (componentIsolation?.piece === piece) {
    restoreComponentIsolation(true);
    return;
  }
  if (componentIsolation) restoreComponentIsolation(false);
  const snapshot = [];
  house.traverse((object) => snapshot.push([object, object.visible]));
  componentIsolation = { piece, snapshot };
  house.traverse((object) => {
    object.visible = isWithinComponentBranch(object, piece)
      || isWithinComponentBranch(piece, object);
  });
  refreshComponentTreeActions();
  updateFurnitureActionButtons();
  renderer.shadowMap.needsUpdate = true;
  requestRender();
}

function setMaterialWireframe(material, enabled) {
  if (Array.isArray(material)) {
    for (const item of material) if (item) item.wireframe = enabled;
  } else if (material) {
    material.wireframe = enabled;
  }
}

function setComponentWireframe(piece, enabled, persist = true) {
  if (!piece?.userData?.tag) return;
  if (enabled) {
    if (!componentWireframeStates.has(piece)) {
      const records = [];
      piece.traverse((object) => {
        if (!object.isMesh || object.userData?.tagbox || !object.material) return;
        const original = object.material;
        const wireframe = Array.isArray(original)
          ? original.map((material) => material?.clone?.() || material)
          : original.clone?.() || original;
        setMaterialWireframe(wireframe, true);
        object.material = wireframe;
        records.push({ object, original, wireframe });
      });
      if (records.length) componentWireframeStates.set(piece, records);
    }
  } else {
    const records = componentWireframeStates.get(piece);
    if (records) {
      for (const { object, original, wireframe } of records) {
        if (object.material === wireframe) object.material = original;
        if (Array.isArray(wireframe)) {
          for (let i = 0; i < wireframe.length; i += 1) {
            const clone = wireframe[i];
            const source = Array.isArray(original) ? original[i] : null;
            if (clone && clone !== source) clone.dispose?.();
          }
        } else if (wireframe && wireframe !== original) {
          wireframe.dispose?.();
        }
      }
      componentWireframeStates.delete(piece);
    }
  }
  updateFurnitureActionButtons();
  if (persist) saveSceneInteractionState();
  requestRender();
}

fpHideToggle?.addEventListener('click', () => {
  if (!highlightedPiece) return;
  setComponentVisibility(highlightedPiece, !isPieceVisible(highlightedPiece));
});

fpIsolateToggle?.addEventListener('click', () => {
  if (highlightedPiece) isolateComponent(highlightedPiece);
});

fpWireToggle?.addEventListener('click', () => {
  if (highlightedPiece) setComponentWireframe(highlightedPiece, !componentWireframeStates.has(highlightedPiece));
});

// 场景组件树：仅列出家具、门窗和真实墙体；每一行直接控制登记对象的 visible。
const componentTreePanel = document.querySelector('#component-tree-panel');
const componentTreeToggle = document.querySelector('#component-tree-toggle');
const componentTreeClose = document.querySelector('#component-tree-close');
const controlPanel = document.querySelector('#control-panel');
const panelToggle = document.querySelector('#panel-toggle');
const mobileSettingsMedia = window.matchMedia('(max-width: 759px)');
const componentTreeList = document.querySelector('#component-tree-list');
const componentTreeFilter = document.querySelector('#component-tree-filter');
const componentTreeTabs = document.querySelector('#component-tree-tabs');
let componentTreeActiveTab = 'all';
const componentTreeCount = document.querySelector('#component-tree-count');
const componentTreeGroups = [
  { id: 'hidden', label: '已隐藏' },
  { id: 'furniture', label: '家具与设备' },
  { id: 'opening', label: '门窗' },
  { id: 'wall', label: '墙体' },
];
const componentTreeItems = furnitureIndex
  .filter((piece) => piece.userData?.tag && componentTreeGroups.some((item) => item.id === piece.userData.tag.category))
  .map((piece) => ({ piece, tag: piece.userData.tag }))
  .sort((a, b) => {
    const floorOrder = { 一层: 1, 二层: 2, 阁楼: 3, 室外: 4 };
    return (floorOrder[a.tag.floor] || 9) - (floorOrder[b.tag.floor] || 9)
      || a.tag.name.localeCompare(b.tag.name, 'zh-CN');
  });
// 门窗开合与家具/组件显示状态统一持久化到服务端文件，不依赖浏览器本地存储。
const sceneStateEndpoint = '/api/cladding/scene-state';
let sceneStateReady = false;
let sceneStateSaveTimer = null;
let sceneStateSavePending = false;
let sceneStateSaveInFlight = false;
let sceneStateRetryCount = 0;
// 用递增修订号阻止 pagehide 最后快照与在途旧请求乱序覆盖。
let sceneStateRevision = Date.now() * 1000 + Math.floor(Math.random() * 1000);
function nextSceneStateRevision() {
  sceneStateRevision = Math.max(sceneStateRevision + 1, Date.now() * 1000);
  return sceneStateRevision;
}

function componentStateKey(tag) {
  const source = [tag.category, tag.floor, tag.room, tag.name].join('|');
  let hash = 2166136261;
  for (let i = 0; i < source.length; i += 1) {
    hash ^= source.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return 'c' + (hash >>> 0).toString(16).padStart(8, '0');
}

function collectSceneInteractionState() {
  const components = {};
  for (const piece of furnitureIndex) {
    const tag = piece.userData?.tag;
    if (!tag?.id) continue;
    const motion = piece.userData?.openingMotion;
    const openState = motion?.getState?.();
    const hasOpenState = Array.isArray(openState) && openState.some(Boolean);
    const wireframe = componentWireframeStates.has(piece);
    // 默认可见、关闭、非线框的组件不必重复上传；缺省即代表场景默认状态。
    if (piece.visible !== false && !hasOpenState && !wireframe) continue;
    const record = { visible: piece.visible !== false };
    if (hasOpenState) record.open = openState;
    if (wireframe) record.wireframe = true;
    components[componentStateKey(tag)] = record;
  }
  const textToggle = document.querySelector('#text-ui-toggle');
  const detailToggle = document.querySelector('#detail-view-toggle');
  return {
    components,
    settings: {
      textUiVisible: textToggle?.getAttribute('aria-checked') === 'true',
      detailViewEnabled: detailToggle?.getAttribute('aria-checked') !== 'false',
      sunlight: Number(document.querySelector('#sunlight')?.value ?? 2.7),
      daytime: daynight.state.hours,
      daynightAuto: daynight.state.auto,
      daySpeed: daynight.state.secondsPerDay,
      autoRotate: controls.autoRotate,
      wireframe: document.querySelector('#wire-toggle')?.getAttribute('aria-checked') === 'true',
      groundGrid: grid.visible,
      panelCollapsed: document.querySelector('#control-panel')?.classList.contains('collapsed') || false,
      currentView,
      interiorFloor,
    },
  };
}

function scheduleSceneStateFlush(delay = 160) {
  if (sceneStateSaveTimer !== null) window.clearTimeout(sceneStateSaveTimer);
  sceneStateSaveTimer = window.setTimeout(() => {
    sceneStateSaveTimer = null;
    flushSceneInteractionState();
  }, delay);
}

async function flushSceneInteractionState() {
  if (!sceneStateReady || !sceneStateSavePending || sceneStateSaveInFlight) return;
  sceneStateSavePending = false;
  sceneStateSaveInFlight = true;
  let retryDelay = 160;
  const snapshot = collectSceneInteractionState();
  snapshot.revision = nextSceneStateRevision();
  try {
    const response = await fetch(sceneStateEndpoint + '/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      cache: 'no-store',
      // 普通保存不使用 keepalive；只有 pagehide 最终快照才走卸载通道。
      body: JSON.stringify(snapshot),
    });
    if (!response.ok) {
      const detail = await response.text().catch(() => '');
      throw new Error('HTTP ' + response.status + (detail ? ': ' + detail : ''));
    }
    const result = await response.json();
    if (!result?.ok) throw new Error('服务端未确认保存');
    sceneStateRetryCount = 0;
  } catch (error) {
    console.error('[scene-state] 保存交互状态失败：', error);
    if (sceneStateRetryCount < 1) {
      sceneStateRetryCount += 1;
      sceneStateSavePending = true;
      retryDelay = 800;
    } else {
      sceneStateRetryCount = 0;
    }
  } finally {
    sceneStateSaveInFlight = false;
    if (sceneStateSavePending) scheduleSceneStateFlush(retryDelay);
  }
}

function saveSceneInteractionState() {
  if (!sceneStateReady) return;
  sceneStateSavePending = true;
  scheduleSceneStateFlush();
}

async function restoreSceneInteractionState() {
  try {
    const response = await fetch(sceneStateEndpoint + '/state', { cache: 'no-store' });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const saved = await response.json();
    if (Number.isSafeInteger(saved?.revision)) {
      sceneStateRevision = Math.max(sceneStateRevision, saved.revision);
    }
    const records = saved?.components || {};
    const settings = saved?.settings || {};
    if (typeof settings.textUiVisible === 'boolean') {
      const toggle = document.querySelector('#text-ui-toggle');
      toggle?.setAttribute('aria-checked', String(settings.textUiVisible));
      uiLayer?.classList.toggle('text-ui-hidden', !settings.textUiVisible);
    }
    if (typeof settings.detailViewEnabled === 'boolean') {
      detailViewToggle?.setAttribute('aria-checked', String(settings.detailViewEnabled));
      if (!settings.detailViewEnabled) closeFurniturePanel();
    }
    if (Number.isFinite(settings.sunlight)) {
      sunlightInput.value = String(THREE.MathUtils.clamp(settings.sunlight, 0.8, 4.5));
      updateSunlight();
    }
    // URL 显式指定的预览参数优先，跳过对应状态恢复。
    if (Number.isFinite(settings.daytime) && !previewParams.has('time')) {
      timeInput.value = String(THREE.MathUtils.clamp(settings.daytime, 0, 24));
      daynight.setTime(Number(timeInput.value));
      paintRange(timeInput);
    }
    if (Number.isFinite(settings.daySpeed) && !previewParams.has('speed')) {
      speedInput.value = String(THREE.MathUtils.clamp(settings.daySpeed, 30, 600));
      daynight.setSpeed(Number(speedInput.value));
      document.querySelector('#speed-value').value = `${speedInput.value}s / 天`;
      paintRange(speedInput);
    }
    if (settings.interiorFloor === 1 || settings.interiorFloor === 2) {
      interiorFloor = settings.interiorFloor;
      document.querySelectorAll('[data-interior-floor]').forEach((button) => {
        button.classList.toggle('active', Number(button.dataset.interiorFloor) === interiorFloor);
      });
    }
    if (['hero', 'floor1', 'floor2', 'attic', 'interior', 'roof'].includes(settings.currentView)
      && !previewParams.has('view')) {
      setView(settings.currentView, true);
    }
    if (typeof settings.wireframe === 'boolean') {
      setWireframe(settings.wireframe);
      document.querySelector('#wire-toggle')?.setAttribute('aria-checked', String(settings.wireframe));
    }
    if (typeof settings.groundGrid === 'boolean') {
      grid.visible = settings.groundGrid;
      document.querySelector('#grid-toggle')?.setAttribute('aria-checked', String(settings.groundGrid));
    }
    if (typeof settings.panelCollapsed === 'boolean') {
      controlPanel?.classList.toggle('collapsed', settings.panelCollapsed);
      syncMobileSettingsLayout();
    }
    if (typeof settings.daynightAuto === 'boolean' && !previewParams.has('auto')) setAutoCycle(settings.daynightAuto);
    if (typeof settings.autoRotate === 'boolean') setAutoRotate(settings.autoRotate);
    for (const piece of furnitureIndex) {
      const tag = piece.userData?.tag;
      if (!tag) continue;
      const record = records[componentStateKey(tag)];
      if (!record) continue;
      if (typeof record.visible === 'boolean') piece.visible = record.visible;
      if (Array.isArray(record.open) && piece.userData?.openingMotion?.restoreState) {
        piece.userData.openingMotion.restoreState(record.open);
      }
      if (record.wireframe === true) setComponentWireframe(piece, true, false);
    }
  } catch (error) {
    console.error('[scene-state] 读取交互状态失败：', error);
  } finally {
    sceneStateReady = true;
    renderComponentTree();
    requestRender();
  }
}
restoreSceneInteractionState();

const componentTreeRowRefs = new Map();
const componentTreeEye = (visible) => visible
  ? '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2.5 12s3.3-6 9.5-6 9.5 6 9.5 6-3.3 6-9.5 6-9.5-6-9.5-6Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="12" r="2.7" stroke="currentColor" stroke-width="1.6"/></svg>'
  : '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m3 3 18 18M10.6 6.2A9.6 9.6 0 0 1 12 6c6.2 0 9.5 6 9.5 6a15.8 15.8 0 0 1-3.1 3.6M6.2 6.2C3.8 7.7 2.5 12 2.5 12s3.3 6 9.5 6c1.3 0 2.4-.3 3.4-.7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function isComponentTreeVisible(piece) {
  let node = piece;
  while (node && node !== house) {
    if (node.userData?.tag && !node.visible) return false;
    node = node.parent;
  }
  return true;
}

function updateComponentTreeEye(button, row, piece, tag) {
  const visible = isComponentTreeVisible(piece);
  button.innerHTML = componentTreeEye(visible);
  button.setAttribute('aria-pressed', String(visible));
  button.setAttribute('aria-label', (visible ? '隐藏 ' : '显示 ') + tag.name);
  button.title = visible ? '隐藏该组件' : '显示该组件';
  row.classList.toggle('is-hidden', !visible);
}

function renderComponentTree() {
  if (!componentTreeList) return;
  const query = (componentTreeFilter?.value || '').trim().toLocaleLowerCase();
  if (componentTreeTabs) {
    const tabDefinitions = [{ id: 'all', label: '全部' }, ...componentTreeGroups];
    const counts = Object.fromEntries(tabDefinitions.map((tab) => [tab.id, 0]));
    for (const { piece, tag } of componentTreeItems) {
      const category = isComponentTreeVisible(piece) ? tag.category : 'hidden';
      if (Object.hasOwn(counts, category)) counts[category] += 1;
      counts.all += 1;
    }
    componentTreeTabs.replaceChildren();
    for (const tab of tabDefinitions) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'component-tree-tab' + (componentTreeActiveTab === tab.id ? ' active' : '');
      button.setAttribute('aria-pressed', String(componentTreeActiveTab === tab.id));
      button.textContent = tab.label;
      const count = document.createElement('span');
      count.className = 'component-tree-tab-count';
      count.textContent = String(counts[tab.id]);
      button.append(count);
      button.addEventListener('click', () => {
        componentTreeActiveTab = tab.id;
        renderComponentTree();
      });
      componentTreeTabs.append(button);
    }
  }
  componentTreeList.replaceChildren();
  componentTreeRowRefs.clear();
  componentTreeCount.textContent = componentTreeItems.length + ' 项';
  let renderedCount = 0;
  for (const definition of componentTreeGroups) {
    const items = componentTreeItems.filter(({ piece, tag }) => {
      const hidden = !isComponentTreeVisible(piece);
      if (definition.id === 'hidden' ? !hidden : (tag.category !== definition.id || hidden)) return false;
      if (componentTreeActiveTab !== 'all' && componentTreeActiveTab !== definition.id) return false;
      if (!query) return true;
      return [tag.name, tag.floor, tag.room, tag.material, tag.desc]
        .filter(Boolean).join(' ').toLocaleLowerCase().includes(query);
    });
    if (query && items.length === 0) continue;
    const section = document.createElement('section');
    section.className = 'component-tree-group expanded';
    const heading = document.createElement('button');
    heading.type = 'button';
    heading.className = 'component-tree-group-toggle';
    heading.innerHTML = '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m5 3 5 5-5 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const label = document.createElement('span');
    label.textContent = definition.label;
    const count = document.createElement('span');
    count.className = 'component-tree-group-count';
    count.textContent = items.length + ' 项';
    heading.append(label, count);
    const rows = document.createElement('div');
    rows.className = 'component-tree-items';
    heading.addEventListener('click', () => section.classList.toggle('expanded'));
    section.append(heading, rows);
    for (const entry of items) {
      const { piece, tag } = entry;
      renderedCount += 1;
      const row = document.createElement('div');
      row.className = 'component-tree-item';
      const eye = document.createElement('button');
      eye.type = 'button';
      eye.className = 'component-tree-eye';
      updateComponentTreeEye(eye, row, piece, tag);
      eye.addEventListener('click', (event) => {
        event.stopPropagation();
        const nextVisible = !isComponentTreeVisible(piece);
        setComponentVisibility(piece, nextVisible);
        if (!nextVisible && highlightedPiece) {
          let node = highlightedPiece;
          while (node && node !== piece) node = node.parent;
          if (node === piece) closeFurniturePanel();
        }
      });
      const name = document.createElement('button');
      name.type = 'button';
      name.className = 'component-tree-name';
      name.textContent = tag.name;
      name.title = [tag.floor, tag.room].filter(Boolean).join(' · ');
      name.addEventListener('click', () => {
        setComponentTreeOpen(false);
        setFurnitureHighlight(piece);
        showFurnitureDetail(tag);
      });
      row.append(eye, name);
      rows.append(row);
      componentTreeRowRefs.set(piece, { eye, row, piece, tag });
    }
    componentTreeList.append(section);
  }
  if (renderedCount === 0) {
    const empty = document.createElement('div');
    empty.className = 'component-tree-empty';
    empty.textContent = '没有匹配的组件';
    componentTreeList.append(empty);
  }
}

function syncMobileSettingsLayout() {
  const treeOpen = Boolean(componentTreePanel?.classList.contains('open'));
  const controlOpen = Boolean(controlPanel && !controlPanel.classList.contains('collapsed'));
  uiLayer?.classList.toggle(
    'mobile-settings-open',
    mobileSettingsMedia.matches && (treeOpen || controlOpen),
  );
  panelToggle?.setAttribute('aria-expanded', String(controlOpen));
  componentTreeToggle?.setAttribute('aria-expanded', String(treeOpen));
}

function setControlPanelOpen(open) {
  if (!controlPanel) return;
  if (open && mobileSettingsMedia.matches && componentTreePanel?.classList.contains('open')) {
    setComponentTreeOpen(false);
  }
  controlPanel.classList.toggle('collapsed', !open);
  syncMobileSettingsLayout();
}

function setComponentTreeOpen(open) {
  if (open && mobileSettingsMedia.matches && controlPanel && !controlPanel.classList.contains('collapsed')) {
    controlPanel.classList.add('collapsed');
    saveSceneInteractionState();
  }
  componentTreePanel.classList.toggle('open', open);
  componentTreePanel.setAttribute('aria-hidden', String(!open));
  if (open) renderComponentTree();
  syncMobileSettingsLayout();
}
renderComponentTree();
componentTreeToggle?.addEventListener('click', () => {
  setComponentTreeOpen(!componentTreePanel.classList.contains('open'));
});
componentTreeClose?.addEventListener('click', () => setComponentTreeOpen(false));
componentTreeFilter?.addEventListener('input', renderComponentTree);
window.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (componentTreePanel?.classList.contains('open')) {
    setComponentTreeOpen(false);
  } else if (mobileSettingsMedia.matches && controlPanel && !controlPanel.classList.contains('collapsed')) {
    setControlPanelOpen(false);
    saveSceneInteractionState();
  }
});
window.addEventListener('resize', () => {
  if (mobileSettingsMedia.matches && componentTreePanel?.classList.contains('open')
    && controlPanel && !controlPanel.classList.contains('collapsed')) {
    controlPanel.classList.add('collapsed');
  }
  syncMobileSettingsLayout();
}, { passive: true });
// 区分点击与拖拽：位移 < 6px 视为点击。
let downX = 0, downY = 0, isDown = false;
renderer.domElement.addEventListener('pointerdown', (e) => {
  downX = e.clientX; downY = e.clientY; isDown = true;
});
renderer.domElement.addEventListener('pointerup', (e) => {
  if (!isDown) return;
  isDown = false;
  const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
  if (moved > 6) return; // 是拖拽，不是点击
  if (roaming || claddingEditor?.isActive()) return; // 漫游/换材时不触发场景拾取
  furniturePointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  furniturePointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  furnitureRaycaster.setFromCamera(furniturePointer, camera);
  for (const fan of ceilingFans) {
    if (!isPieceVisible(fan)) continue;
    if (furnitureRaycaster.intersectObject(fan, true).length) {
      fan.userData.toggleSpin?.();
      requestRender();
      return;
    }
  }
  const visible = furnitureIndex.filter(isPieceVisible);
  const hits = furnitureRaycaster.intersectObjects(visible, true);
  if (!hits.length) { closeFurniturePanel(); return; }
  const hit = hits[0];
  const piece = findFurniturePiece(hit.object);
  if (!piece) { closeFurniturePanel(); return; }
  const openingController = findOpeningController(hit.object);
  if (openingController?.toggle) {
    openingController.toggle();
    saveSceneInteractionState();
    requestRender();
  }
  setFurnitureHighlight(piece);
  showFurnitureDetail(piece.userData.tag);
});
document.querySelector('#fp-close')?.addEventListener('click', closeFurniturePanel);
window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && furniturePanel?.classList.contains('open')) closeFurniturePanel();
});

// 第三人称漫游：从 FDM1833 大门外进入一层，WASD/方向键移动，拖动鼠标环视。
const roamToggle = document.querySelector('#roam-toggle');
const roamHint = document.querySelector('#roam-hint');
const roamPad = document.querySelector('#roam-pad');
const roamKeys = new Set();
const roamRaycaster = new THREE.Raycaster();
const roamDirection = new THREE.Vector3();
const roamCameraTarget = new THREE.Vector3();
let roaming = false;
let roamYaw = 0;
let roamPitch = 0.16;
let roamPointer = null;
let roamPreviousView = null;
let roamVisibility = null;
let roamDoorMotion = null;
let roamDoorState = null;
let roamDoorWorldPosition = null;
let roamDoorAutoOpened = false;
let roamColliders = [];
let roamFacadeMeshes = [];
const roamColliderGrid = new Map();
const ROAM_COLLIDER_CELL = 2;
let roamLastMove = 0;
// 飞行高度基准值（Space/Shift 与移动端升降按钮修改它），
// updateRoamCharacter 在其上叠加悬停微动后写入 player.position.y。
let roamBaseY = 0.12;

const player = new THREE.Group();
player.name = 'RoamingButterfly';

// 素白小蝴蝶（菜粉蝶风格）：象牙白身体、纯白翅面与浅灰翅脉，无橙黑斑纹。
const butterflyBody = new THREE.MeshStandardMaterial({ color: 0xf5f1e8, roughness: 0.6 });
const butterflyAbdomen = new THREE.MeshStandardMaterial({ color: 0xf0ebdf, roughness: 0.75 });
const butterflyClub = new THREE.MeshStandardMaterial({ color: 0xd9d3c4, roughness: 0.55 });
const butterflyWing = new THREE.MeshStandardMaterial({
  color: 0xffffff, roughness: 0.58, side: THREE.DoubleSide,
  transparent: true, opacity: 0.97, depthWrite: false,
});
const butterflyWingLight = new THREE.MeshStandardMaterial({
  color: 0xf7f5ee, roughness: 0.6, side: THREE.DoubleSide,
  transparent: true, opacity: 0.95, depthWrite: false,
});
const butterflyWingVein = new THREE.MeshStandardMaterial({
  color: 0xd8d2c3, roughness: 0.66, side: THREE.DoubleSide,
});

const thorax = new THREE.Mesh(new THREE.SphereGeometry(0.075, 20, 16), butterflyBody);
thorax.position.y = 0.43; thorax.scale.set(0.78, 1.55, 0.8); thorax.castShadow = true; player.add(thorax);
const abdomen = new THREE.Mesh(new THREE.CapsuleGeometry(0.047, 0.28, 5, 12), butterflyAbdomen);
abdomen.position.set(0, 0.22, -0.012); abdomen.castShadow = true; player.add(abdomen);
const head = new THREE.Mesh(new THREE.SphereGeometry(0.073, 20, 16), butterflyBody);
head.position.set(0, 0.57, 0.018); head.castShadow = true; player.add(head);
for (const side of [-1, 1]) {
  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 10),
    new THREE.MeshStandardMaterial({ color: 0x08090c, roughness: 0.24 }));
  eye.position.set(side * 0.047, 0.585, 0.071); player.add(eye);
  const antennaCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(side * 0.025, 0.62, 0.02),
    new THREE.Vector3(side * 0.055, 0.73, 0.035),
    new THREE.Vector3(side * 0.105, 0.79, 0.045),
  ]);
  player.add(new THREE.Mesh(new THREE.TubeGeometry(antennaCurve, 10, 0.006, 5, false), butterflyBody));
  const club = new THREE.Mesh(new THREE.SphereGeometry(0.012, 10, 8), butterflyClub);
  club.position.set(side * 0.105, 0.79, 0.045); player.add(club);
}

// Fore- and hindwings are separate meshes on paired hinges, with soft gray veins.
const wingPivots = [];
function makeButterflyWing(parent, points, material, zOffset) {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i + 2 < points.length; i += 3) {
    shape.bezierCurveTo(
      points[i][0], points[i][1],
      points[i + 1][0], points[i + 1][1],
      points[i + 2][0], points[i + 2][1],
    );
  }
  shape.closePath();
  const mesh = new THREE.Mesh(new THREE.ShapeGeometry(shape, 18), material);
  mesh.position.z = zOffset; mesh.castShadow = true; parent.add(mesh);
  const outline = new THREE.LineSegments(
    new THREE.EdgesGeometry(mesh.geometry, 12),
    new THREE.LineBasicMaterial({ color: 0xc9c2b2, transparent: true, opacity: 0.55 }),
  );
  outline.position.z = zOffset + 0.002; parent.add(outline);
}
const forewingShape = [
  [0.018, 0.015],
  [0.14, 0.28], [0.36, 0.48], [0.53, 0.39],
  [0.64, 0.29], [0.59, 0.08], [0.43, -0.055],
  [0.25, -0.105], [0.09, -0.075], [0.018, 0.015],
];
const hindwingShape = [
  [0.012, -0.015],
  [0.16, -0.10], [0.36, -0.20], [0.39, -0.36],
  [0.36, -0.49], [0.23, -0.51], [0.12, -0.40],
  [0.045, -0.25], [0.012, -0.015], [0.012, -0.015],
];
for (const side of [-1, 1]) {
  const hinge = new THREE.Group();
  hinge.position.set(side * 0.035, 0.48, 0);
  hinge.scale.x = side;
  player.add(hinge);
  makeButterflyWing(hinge, forewingShape, butterflyWing, 0.018);
  makeButterflyWing(hinge, hindwingShape, butterflyWingLight, -0.012);
  const veinPaths = [
    [[0.025, 0.025], [0.18, 0.16], [0.43, 0.36]],
    [[0.025, 0.025], [0.22, 0.08], [0.57, 0.22]],
    [[0.025, 0.025], [0.19, -0.015], [0.48, -0.035]],
    [[0.025, 0.015], [0.15, -0.13], [0.34, -0.32]],
    [[0.025, 0.015], [0.11, -0.22], [0.22, -0.46]],
  ];
  for (const path of veinPaths) {
    const curve = new THREE.CatmullRomCurve3(path.map(([x, y]) => new THREE.Vector3(x, y, 0.025)));
    hinge.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.0045, 5, false), butterflyWingVein));
  }
  wingPivots.push({ hinge, side });
}

// Six delicate legs hang beneath the thorax.
for (const side of [-1, 1]) {
  for (let leg = 0; leg < 3; leg += 1) {
    const x = side * (0.035 + leg * 0.008);
    const y = 0.39 - leg * 0.065;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(x, y, 0),
      new THREE.Vector3(x + side * 0.075, y - 0.045, 0.025),
      new THREE.Vector3(x + side * 0.11, y - 0.13, 0.04),
    ]);
    player.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 7, 0.005, 5, false), butterflyBody));
  }
}
player.visible = false;
// 整体缩小为“非常小”：翼展约 0.5m，相机跟随参数随之下调。
player.scale.setScalar(0.45);
scene.add(player);

function isRoamMeshVisible(object) {
  let node = object;
  while (node && node !== house) {
    if (!node.visible) return false;
    node = node.parent;
  }
  return true;
}
function updateRoamCharacter(time, moving) {
  const flapRate = moving ? 18 : 7.5;
  const flap = Math.sin(time * flapRate);
  for (const { hinge, side } of wingPivots) {
    hinge.rotation.z = side * (0.08 + flap * (moving ? 0.62 : 0.3));
    hinge.rotation.x = Math.cos(time * flapRate) * (moving ? 0.12 : 0.055);
  }
  player.rotation.z = moving ? Math.sin(time * 4.5) * 0.035 : Math.sin(time * 2.2) * 0.012;
  player.position.y = roamBaseY + Math.sin(time * (moving ? 9 : 3.8)) * (moving ? 0.05 : 0.018);
}

const roamInput = { x: 0, y: 0 };
const roamPadBase = document.querySelector('#roam-pad-base');
const roamPadKnob = document.querySelector('#roam-pad-knob');
let roamJoystickPointer = null;
let roamJoystickCenter = null;
function setRoamJoystick(clientX, clientY) {
  if (!roamJoystickCenter) return;
  const dx = clientX - roamJoystickCenter.x;
  const dy = clientY - roamJoystickCenter.y;
  const radius = roamJoystickCenter.radius;
  const length = Math.hypot(dx, dy);
  const scale = length > radius ? radius / length : 1;
  const px = dx * scale, py = dy * scale;
  roamInput.x = THREE.MathUtils.clamp(px / radius, -1, 1);
  roamInput.y = THREE.MathUtils.clamp(py / radius, -1, 1);
  if (roamPadKnob) roamPadKnob.style.transform = `translate(calc(-50% + ${px}px), calc(-50% + ${py}px))`;
}
function resetRoamJoystick() {
  roamJoystickPointer = null;
  roamJoystickCenter = null;
  roamInput.x = 0; roamInput.y = 0;
  if (roamPadKnob) roamPadKnob.style.transform = 'translate(-50%, -50%)';
}
roamPadBase?.addEventListener('pointerdown', (event) => {
  if (!roaming) return;
  event.preventDefault(); event.stopPropagation();
  const rect = roamPadBase.getBoundingClientRect();
  roamJoystickPointer = event.pointerId;
  roamJoystickCenter = {
    x: rect.left + rect.width / 2, y: rect.top + rect.height / 2,
    radius: rect.width * 0.34,
  };
  setRoamJoystick(event.clientX, event.clientY);
});
window.addEventListener('pointermove', (event) => {
  if (roamJoystickPointer === event.pointerId) {
    event.preventDefault(); setRoamJoystick(event.clientX, event.clientY);
  }
});
window.addEventListener('pointerup', (event) => {
  if (roamJoystickPointer === event.pointerId) resetRoamJoystick();
});
window.addEventListener('pointercancel', (event) => {
  if (roamJoystickPointer === event.pointerId) resetRoamJoystick();
});

// 移动端升降按钮：按住持续加入垂直键，与 Space/Shift 共用六向移动逻辑。
function bindRoamLiftButton(selector, keyName) {
  const button = document.querySelector(selector);
  if (!button) return;
  button.addEventListener('pointerdown', (event) => {
    if (!roaming) return;
    event.preventDefault(); event.stopPropagation();
    roamKeys.add(keyName);
    requestRender();
  });
  for (const eventName of ['pointerup', 'pointerleave', 'pointercancel']) {
    button.addEventListener(eventName, () => roamKeys.delete(keyName));
  }
}
bindRoamLiftButton('#roam-up', ' ');
bindRoamLiftButton('#roam-down', 'shift');

function buildRoamColliderGrid() {
  roamColliders = [];
  roamFacadeMeshes = [];
  roamColliderGrid.clear();
  house.updateMatrixWorld(true);
  const bounds = new THREE.Box3();
  const addToCell = (key, mesh) => {
    let items = roamColliderGrid.get(key);
    if (!items) { items = []; roamColliderGrid.set(key, items); }
    items.push(mesh);
  };
  house.traverse((object) => {
    if (!object.isMesh || !isRoamMeshVisible(object)) return;
    if (object.userData.tagbox || (object.material?.transparent && object.material.opacity === 0)) return;
    roamColliders.push(object);
    if (object.userData?.facade) roamFacadeMeshes.push(object);
    bounds.setFromObject(object);
    if (bounds.isEmpty()) return;
    const minX = Math.floor(bounds.min.x / ROAM_COLLIDER_CELL);
    const maxX = Math.floor(bounds.max.x / ROAM_COLLIDER_CELL);
    const minZ = Math.floor(bounds.min.z / ROAM_COLLIDER_CELL);
    const maxZ = Math.floor(bounds.max.z / ROAM_COLLIDER_CELL);
    // Large room-scale floors are kept as a short global list rather than copied into dozens of cells.
    if ((maxX - minX + 1) * (maxZ - minZ + 1) > 12) {
      addToCell('global', object);
      return;
    }
    for (let gx = minX; gx <= maxX; gx += 1) {
      for (let gz = minZ; gz <= maxZ; gz += 1) addToCell(gx + ':' + gz, object);
    }
  });
}
function nearbyRoamColliders(x, z) {
  const gx = Math.floor(x / ROAM_COLLIDER_CELL);
  const gz = Math.floor(z / ROAM_COLLIDER_CELL);
  const found = new Set(roamColliderGrid.get('global') || []);
  for (let dx = -1; dx <= 1; dx += 1) {
    for (let dz = -1; dz <= 1; dz += 1) {
      const items = roamColliderGrid.get((gx + dx) + ':' + (gz + dz));
      if (items) for (const item of items) found.add(item);
    }
  }
  return [...found];
}
function canRoamMove(direction, distance) {
  if (direction.lengthSq() < 1e-8) return false;
  roamDirection.copy(direction).normalize();
  // 碰撞射线从蝴蝶身体高度发出并随飞行高度变化：低空被墙体/家具阻挡，
  // 升到墙高以上时二层与屋面已隐藏、无碰撞体，可自由穿行。
  roamRaycaster.set(new THREE.Vector3(player.position.x, player.position.y + 0.24, player.position.z), roamDirection);
  roamRaycaster.near = 0;
  roamRaycaster.far = distance + 0.24;
  const candidates = nearbyRoamColliders(player.position.x, player.position.z);
  const hits = roamRaycaster.intersectObjects(candidates, false);
  return !hits.some((hit) => hit.distance > 0.035 && hit.distance < distance + 0.24);
}
function updateRoaming(dt, time) {
  if (!roaming) return false;
  const forward = new THREE.Vector3(-Math.sin(roamYaw), 0, -Math.cos(roamYaw));
  const right = new THREE.Vector3(Math.cos(roamYaw), 0, -Math.sin(roamYaw));
  const move = new THREE.Vector3();
  if (roamKeys.has('w') || roamKeys.has('arrowup')) move.add(forward);
  if (roamKeys.has('s') || roamKeys.has('arrowdown')) move.sub(forward);
  if (roamKeys.has('d') || roamKeys.has('arrowright')) move.add(right);
  if (roamKeys.has('a') || roamKeys.has('arrowleft')) move.sub(right);
  move.addScaledVector(forward, -roamInput.y);
  move.addScaledVector(right, roamInput.x);
  // 垂直六向：Space 上升、Shift 下降。
  if (roamKeys.has(' ')) move.y += 1;
  if (roamKeys.has('shift')) move.y -= 1;
  const moving = move.lengthSq() > 0.025;
  if (moving) {
    move.normalize();
    const distance = Math.min(2.65 * dt, 0.105);
    const dx = new THREE.Vector3(move.x, 0, 0);
    const dz = new THREE.Vector3(0, 0, move.z);
    if (Math.abs(dx.x) > 0.0001 && canRoamMove(dx, distance)) player.position.x += dx.x * distance;
    if (Math.abs(dz.z) > 0.0001 && canRoamMove(dz, distance)) player.position.z += dz.z * distance;
    player.position.x = THREE.MathUtils.clamp(player.position.x, -10.2, 10.2);
    player.position.z = THREE.MathUtils.clamp(player.position.z, -7.8, 8.1);
    if (Math.abs(move.y) > 0.0001) {
      roamBaseY = THREE.MathUtils.clamp(roamBaseY + move.y * distance, 0.12, 8.5);
    }
    // 仅有水平分量时才更新朝向，避免纯垂直升降原地打转。
    if (Math.hypot(move.x, move.z) > 0.05) {
      const targetYaw = Math.atan2(move.x, move.z);
      let angleDelta = targetYaw - player.rotation.y;
      angleDelta = Math.atan2(Math.sin(angleDelta), Math.cos(angleDelta));
      player.rotation.y += angleDelta * (1 - Math.exp(-dt * 11));
    }
  }

  // Door only moves when the character walks to the entrance. It returns to the
  // original closed state after the character has passed beyond the doorway.
  if (roamDoorMotion && roamDoorWorldPosition) {
    const doorDistance = Math.hypot(
      player.position.x - roamDoorWorldPosition.x,
      player.position.z - roamDoorWorldPosition.z,
    );
    const state = roamDoorMotion.getState?.() || [];
    if (doorDistance < 1.55 && state.some((open) => !open)) {
      roamDoorMotion.setOpen?.(true);
      roamDoorAutoOpened = true;
    } else if (doorDistance > 2.65 && roamDoorAutoOpened) {
      roamDoorMotion.setOpen?.(false);
      roamDoorAutoOpened = false;
    }
  }

  updateRoamCharacter(time, moving);
  // 小蝴蝶体积小：跟随相机拉近，目标点与相机高度偏移相应下调。
  const baseDistance = window.innerWidth < 680 ? 2.1 : 2.6;
  const horizontal = Math.cos(roamPitch) * baseDistance;
  roamCameraTarget.set(player.position.x, player.position.y + 0.24, player.position.z);
  const away = new THREE.Vector3(
    Math.sin(roamYaw) * horizontal,
    0.78 + Math.sin(roamPitch) * baseDistance,
    Math.cos(roamYaw) * horizontal,
  );
  const desiredDirection = away.clone().normalize();
  let cameraDistance = baseDistance;
  // Preserve all walls: shorten the camera boom if an exterior wall blocks it.
  roamRaycaster.set(roamCameraTarget, desiredDirection);
  roamRaycaster.near = 0.12;
  roamRaycaster.far = baseDistance;
  const wallHit = roamRaycaster.intersectObjects(roamFacadeMeshes, false)
    .find((hit) => hit.object.visible);
  if (wallHit) cameraDistance = Math.max(0.72, wallHit.distance - 0.22);
  const desiredCamera = roamCameraTarget.clone().addScaledVector(desiredDirection, cameraDistance);
  camera.position.lerp(desiredCamera, 1 - Math.exp(-dt * 9));
  controls.target.copy(roamCameraTarget);
  camera.lookAt(roamCameraTarget);
  requestRender();
  return true;
}
function startRoaming() {
  if (roaming) return;
  if (claddingEditor?.isActive()) claddingEditor.toggle(false);
  cameraTween = null;
  controls.autoRotate = false;
  setAutoRotate(false);
  roamPreviousView = { position: camera.position.clone(), target: controls.target.clone(), enabled: controls.enabled };
  roamVisibility = new Map();
  house.traverse((object) => roamVisibility.set(object, object.visible));

  // Preserve all first-floor walls, windows, doors, furniture and partitions.
  // Only upper floors and roof are hidden for a walkable first-floor cutaway.
  layers.exterior1.visible = true;
  layers.floor1.visible = true;
  layers.exterior2.visible = false;
  layers.floor2.visible = false;
  layers.atticShell.visible = false;
  layers.attic.visible = false;
  layers.roof.visible = false;
  layers.gutters.visible = false;
  renderer.shadowMap.needsUpdate = true;

  const entryPiece = furnitureIndex.find((piece) => piece.userData?.tag?.name?.includes('FDM1833'));
  roamDoorMotion = entryPiece?.userData?.openingMotion || null;
  roamDoorState = roamDoorMotion?.getState?.() || null;
  house.updateMatrixWorld(true);
  roamDoorWorldPosition = entryPiece ? entryPiece.getWorldPosition(new THREE.Vector3()) : null;
  roamDoorAutoOpened = false;

  // Spawn outside the main door with the back of the character facing the camera.
  roamBaseY = 0.12;
  if (roamDoorWorldPosition) player.position.set(
    roamDoorWorldPosition.x, roamBaseY, roamDoorWorldPosition.z + 1.8,
  );
  else player.position.set(0.15, roamBaseY, 3.72);
  player.rotation.y = Math.PI;
  player.visible = true;
  roamYaw = 0;
  roamPitch = 0.12;
  roamKeys.clear();
  resetRoamJoystick();
  buildRoamColliderGrid();

  controls.enabled = false;
  roaming = true;
  renderer.domElement.style.touchAction = 'none';
  document.body.classList.add('roaming-active');
  roamToggle?.classList.add('active');
  roamToggle?.setAttribute('aria-pressed', 'true');
  roamHint.hidden = false;
  roamPad.hidden = window.innerWidth >= 760;
  document.querySelectorAll('.view-button').forEach((button) => { button.disabled = true; });
  requestRender();
}
function stopRoaming() {
  if (!roaming) return;
  roaming = false;
  roamKeys.clear();
  resetRoamJoystick();
  player.visible = false;
  if (roamVisibility) {
    for (const [object, visible] of roamVisibility) object.visible = visible;
  }
  if (roamDoorMotion?.restoreState && roamDoorState) roamDoorMotion.restoreState(roamDoorState);
  renderer.shadowMap.needsUpdate = true;
  roamColliders = [];
  roamFacadeMeshes = [];
  roamColliderGrid.clear();
  roamDoorWorldPosition = null;
  roamDoorAutoOpened = false;
  if (roamPreviousView) {
    camera.position.copy(roamPreviousView.position);
    controls.target.copy(roamPreviousView.target);
    controls.enabled = roamPreviousView.enabled;
    controls.update();
  } else {
    controls.enabled = true;
  }
  renderer.domElement.style.touchAction = '';
  document.body.classList.remove('roaming-active');
  roamToggle?.classList.remove('active');
  roamToggle?.setAttribute('aria-pressed', 'false');
  roamHint.hidden = true;
  roamPad.hidden = true;
  document.querySelectorAll('.view-button').forEach((button) => { button.disabled = false; });
  roamVisibility = null;
  roamDoorMotion = null;
  roamDoorState = null;
  requestRender();
}
roamToggle?.addEventListener('click', () => roaming ? stopRoaming() : startRoaming());
window.addEventListener('keydown', (event) => {
  if (!roaming || event.target instanceof HTMLInputElement) return;
  const key = event.key.toLowerCase();
  if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' ', 'shift'].includes(key)) {
    event.preventDefault();
    roamKeys.add(key);
  }
  if (key === 'escape') stopRoaming();
});
window.addEventListener('keyup', (event) => roamKeys.delete(event.key.toLowerCase()));
window.addEventListener('blur', () => roamKeys.clear());
renderer.domElement.addEventListener('pointerdown', (event) => {
  if (!roaming || event.button !== 0) return;
  if (event.pointerType === 'touch' && event.clientX < window.innerWidth * 0.43) return;
  roamPointer = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
});
window.addEventListener('pointermove', (event) => {
  if (!roaming || !roamPointer || event.pointerId !== roamPointer.pointerId) return;
  const dx = event.clientX - roamPointer.x;
  const dy = event.clientY - roamPointer.y;
  roamPointer.x = event.clientX;
  roamPointer.y = event.clientY;
  roamYaw -= dx * 0.0042;
  roamPitch = THREE.MathUtils.clamp(roamPitch + dy * 0.003, -0.08, 0.62);
  requestRender();
});
window.addEventListener('pointerup', () => { roamPointer = null; });
window.addEventListener('pointercancel', () => { roamPointer = null; });
document.querySelector('#roam-exit')?.addEventListener('click', stopRoaming);

// 昼夜系统：太阳/天空/环境反射随 24 小时轮转，傍晚自动点亮室内灯。
// 手动调时间后灯光亮度仍按指数渐变收敛，收敛期间持续标脏补帧。
let lastLampLevel = 0;
const daynight = createDayNightSystem({
  scene,
  renderer,
  sun,
  hemisphere,
  fill,
  lighting: house.userData.lighting,
  onUpdate: (state) => {
    if (Math.abs(state.lampLevel - lastLampLevel) > 0.002) {
      lastLampLevel = state.lampLevel;
      requestRender();
    }
    interiorAmbient.intensity = (currentView === 'interior' ? 0.39 : 0.24) + state.lampLevel * 0.25;
    // 室内压低均匀的环境光/天光；按昼夜基准直接赋值，避免每帧乘法造成亮度指数衰减。
    // 环境反射强度由每材质 envMapIntensity 分区控制，不再写全局 environmentIntensity。
    hemisphere.intensity = (0.16 + state.dayFactor * 0.62) * (currentView === 'interior' ? 0.72 : 1);
    document.querySelector('#time-value').value = formatTime(state.hours);
    const slider = document.querySelector('#daytime');
    if (document.activeElement !== slider) slider.value = state.hours.toFixed(2);
  },
});
window.__debug = { scene, camera, controls, renderer, house, daynight };

const grid = new THREE.GridHelper(42, 42, 0x647d76, 0x91a49e);
grid.position.y = -0.395;
grid.material.transparent = true;
grid.material.opacity = 0.25;
grid.visible = false;
scene.add(grid);

const views = {
  hero: { position: [23, 10.5, 27], target: [0, 3.4, 0.8] },
  floor1: { position: [8, 27, 11], target: [0, 0.2, 0] },
  floor2: { position: [8, 30, 11], target: [0, 3.75, 0] },
  attic: { position: [10, 22, 12], target: [0, 7.2, 0] },
  interior1: { position: [-0.3, 1.65, 0.4], target: [6.2, 1.35, 0.3] },
  interior2: { position: [1.5, 5.4, 0.8], target: [6.2, 5.15, 2.2] },
  roof: { position: [0, 33, 0.01], target: [0, 0, 0] },
  plan1: { position: [0, 46, 2.4], target: [0, 0, 0] },
  plan2: { position: [0, 46, 2.4], target: [0, 3.75, 0] },
};
const layers = house.userData.layers;
let cameraTween = null;
let currentView = 'hero';
let interiorFloor = 1;
let claddingEditor;

function setAutoRotate(enabled) {
  controls.autoRotate = enabled;
  const button = document.querySelector('#rotate-toggle');
  button.setAttribute('aria-checked', String(enabled));
  saveSceneInteractionState();
}

const drawingMap = {
  hero: { src: '/drawings/page-7.png', caption: '立面图' },
  floor1: { src: '/drawings/page-2.png', caption: '一层平面图' },
  floor2: { src: '/drawings/page-3.jpg', caption: '二层平面图' },
  attic: { src: '/drawings/page-4.jpg', caption: '阁楼平面图' },
  interior: { src: '/drawings/page-9.png', caption: '1-1 剖面图' },
  roof: { src: '/drawings/page-6.jpg', caption: '屋顶平面图' },
};
const drawingImage = document.querySelector('#drawing-image');
const drawingCaption = document.querySelector('#drawing-caption');

function updateDrawing(name) {
  const drawing = drawingMap[name];
  if (!drawing) return;
  drawingImage.src = drawing.src;
  drawingCaption.textContent = drawing.caption;
}

const drawingModal = document.querySelector('#drawing-modal');
const drawingModalImage = document.querySelector('#drawing-modal-image');
const drawingModalCaption = document.querySelector('#drawing-modal-caption');

function openDrawingPreview() {
  drawingModalImage.src = drawingImage.src;
  drawingModalCaption.textContent = drawingCaption.textContent;
  drawingModal.hidden = false;
}

function closeDrawingPreview() {
  drawingModal.hidden = true;
  drawingModalImage.removeAttribute('src');
}

document.querySelector('.drawing-viewport').addEventListener('click', openDrawingPreview);
drawingModal.addEventListener('click', (event) => {
  if (event.target.closest('[data-close-drawing]')) closeDrawingPreview();
});
window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !drawingModal.hidden) closeDrawingPreview();
});

function applyViewMode(name) {
  const complete = name === 'hero' || name === 'roof' || name === 'interior';
  layers.exterior1.visible = complete || name === 'floor1' || name === 'plan1';
  layers.floor1.visible = complete || name === 'floor1' || name === 'plan1';
  layers.exterior2.visible = complete || name === 'floor2' || name === 'plan2';
  layers.floor2.visible = complete || name === 'floor2' || name === 'plan2';
  // 二层剖切时额外打开下半层楼梯；其他视图隐藏副本，避免与一层原楼梯重叠。
  layers.floor2.traverse((object) => {
    if (object.userData.showOnlyInFloor2) object.visible = name === 'floor2';
  });
  layers.atticShell.visible = complete || name === 'attic';
  layers.attic.visible = complete || name === 'attic';
  layers.attic.traverse((object) => {
    if (object.userData.hideWhenRoofVisible) object.visible = !complete;
  });
  layers.roof.visible = complete;
  // 阁楼视图隐藏整片瓦屋面（露出顺水条与檩条），但保留檐口天沟参与呈现。
  layers.gutters.visible = complete || name === 'attic';
  renderer.shadowMap.needsUpdate = true;
  document.querySelector('#interior-controls').hidden = name !== 'interior';
  controls.minDistance = name === 'interior' ? 0.7 : 8;
  controls.maxDistance = name === 'interior' ? 11 : 65;
  controls.minPolarAngle = name === 'interior' ? 0.2 : 0.001;
  controls.maxPolarAngle = name === 'interior' ? Math.PI * 0.72 : Math.PI / 2 - 0.025;
}

function setView(name, instant = false) {
  if (claddingEditor?.isActive() && name !== 'hero') claddingEditor.toggle(false);
  currentView = name;
  const viewKey = name === 'interior' ? `interior${interiorFloor}` : name;
  const view = views[viewKey];
  if (!view) return;
  setAutoRotate(false);
  applyViewMode(name);
  updateDrawing(name);
  requestRender();
  document.querySelectorAll('.view-button').forEach((button) => {
    button.classList.toggle('active', button.dataset.view === name);
  });

  const destination = new THREE.Vector3(...view.position);
  const target = new THREE.Vector3(...view.target);
  if (window.innerWidth < 680 && name !== 'interior' && name !== 'roof') {
    destination.sub(target).multiplyScalar(1.2).add(target);
  }

  if (instant) {
    camera.position.copy(destination);
    controls.target.copy(target);
    controls.update();
    saveSceneInteractionState();
    return;
  }

  cameraTween = {
    start: performance.now(),
    duration: 950,
    fromPosition: camera.position.clone(),
    fromTarget: controls.target.clone(),
    destination,
    target,
  };
  controls.enabled = false;
  saveSceneInteractionState();
}

function setInteriorFloor(floor) {
  interiorFloor = floor;
  document.querySelectorAll('[data-interior-floor]').forEach((button) => {
    button.classList.toggle('active', Number(button.dataset.interiorFloor) === floor);
  });
  if (currentView === 'interior') setView('interior');
  saveSceneInteractionState();
}

document.querySelectorAll('[data-interior-floor]').forEach((button) => {
  button.addEventListener('click', () => setInteriorFloor(Number(button.dataset.interiorFloor)));
});

document.querySelectorAll('.view-button').forEach((button) => {
  button.addEventListener('click', () => setView(button.dataset.view));
});
document.querySelector('#reset-view').addEventListener('click', () => setView(currentView));
controls.addEventListener('start', () => {
  if (controls.autoRotate) setAutoRotate(false);
});

document.querySelector('#rotate-toggle').addEventListener('click', (event) => {
  setAutoRotate(event.currentTarget.getAttribute('aria-checked') !== 'true');
});

function setWireframe(enabled) {
  house.traverse((object) => {
    if (object.isMesh) setMaterialWireframe(object.material, enabled);
  });
  // 全局线框调整原材质；选中组件的独立副本始终保持线框，关闭局部线框后再回到全局状态。
  for (const records of componentWireframeStates.values()) {
    for (const { original, wireframe } of records) {
      setMaterialWireframe(original, enabled);
      setMaterialWireframe(wireframe, true);
    }
  }
}

document.querySelector('#wire-toggle').addEventListener('click', (event) => {
  const enabled = event.currentTarget.getAttribute('aria-checked') !== 'true';
  event.currentTarget.setAttribute('aria-checked', String(enabled));
  setWireframe(enabled);
  saveSceneInteractionState();
});

document.querySelector('#grid-toggle').addEventListener('click', (event) => {
  const enabled = event.currentTarget.getAttribute('aria-checked') !== 'true';
  event.currentTarget.setAttribute('aria-checked', String(enabled));
  grid.visible = enabled;
  saveSceneInteractionState();
});

function paintRange(input) {
  const percentage = ((Number(input.value) - Number(input.min)) / (Number(input.max) - Number(input.min))) * 100;
  input.style.background = `linear-gradient(to right, #607d75 ${percentage}%, #d5dad7 ${percentage}%)`;
}

const sunlightInput = document.querySelector('#sunlight');
function updateSunlight() {
  const value = Number(sunlightInput.value);
  daynight.state.sunScale = value / 2.7;
  document.querySelector('#sun-value').value = `${Math.round((value / 2.7) * 100)}%`;
  paintRange(sunlightInput);
}
sunlightInput.addEventListener('input', updateSunlight);
sunlightInput.addEventListener('change', saveSceneInteractionState);
updateSunlight();

// 昼夜控制：自动轮转默认关闭，打开开关后时间才开始推进；手动拖动时间即暂停轮转，便于停在黄昏/夜晚观察灯光。
const timeInput = document.querySelector('#daytime');
const speedInput = document.querySelector('#dayspeed');
const cycleToggle = document.querySelector('#daynight-toggle');
function setAutoCycle(enabled) {
  daynight.setAuto(enabled);
  cycleToggle.setAttribute('aria-checked', String(enabled));
}
setAutoCycle(false);
timeInput.addEventListener('input', () => {
  setAutoCycle(false);
  daynight.setTime(Number(timeInput.value));
  paintRange(timeInput);
});
timeInput.addEventListener('change', saveSceneInteractionState);
speedInput.addEventListener('input', () => {
  daynight.setSpeed(Number(speedInput.value));
  document.querySelector('#speed-value').value = `${speedInput.value}s / 天`;
  paintRange(speedInput);
});
speedInput.addEventListener('change', saveSceneInteractionState);
cycleToggle.addEventListener('click', () => {
  setAutoCycle(cycleToggle.getAttribute('aria-checked') !== 'true');
  saveSceneInteractionState();
});
paintRange(timeInput);
paintRange(speedInput);

panelToggle?.addEventListener('click', () => {
  setControlPanelOpen(Boolean(controlPanel?.classList.contains('collapsed')));
  saveSceneInteractionState();
});

const textUiToggle = document.querySelector('#text-ui-toggle');
textUiToggle.addEventListener('click', () => {
  const visible = textUiToggle.getAttribute('aria-checked') !== 'true';
  textUiToggle.setAttribute('aria-checked', String(visible));
  uiLayer.classList.toggle('text-ui-hidden', !visible);
  saveSceneInteractionState();
});

window.addEventListener('pagehide', () => {
  if (!sceneStateReady) return;
  if (sceneStateSaveTimer !== null) {
    window.clearTimeout(sceneStateSaveTimer);
    sceneStateSaveTimer = null;
  }
  sceneStateSavePending = false;
  if (componentIsolation) restoreComponentIsolation(false);
  const snapshot = collectSceneInteractionState();
  snapshot.revision = nextSceneStateRevision();
  const body = JSON.stringify(snapshot);
  const bytes = new TextEncoder().encode(body).byteLength;
  const url = sceneStateEndpoint + '/save';
  let queued = false;
  try {
    if (typeof navigator.sendBeacon === 'function' && bytes <= 64 * 1024) {
      queued = navigator.sendBeacon(url, new Blob([body], { type: 'application/json' }));
    }
  } catch (error) {
    console.warn('[scene-state] sendBeacon 不可用：', error);
  }
  if (!queued && bytes <= 60 * 1024) {
    // sendBeacon 不可用或浏览器未接收时，使用单次小体积 keepalive 兜底。
    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      cache: 'no-store',
      keepalive: true,
      body,
    }).catch((error) => console.warn('[scene-state] 页面离开时保存未确认：', error));
  } else if (!queued) {
    console.error('[scene-state] 最终状态超过浏览器卸载请求体积限制；请在离开前等待自动保存完成。', bytes);
  }
});
if (window.innerWidth < 760) {
  controlPanel?.classList.add('collapsed');
  setView('hero', true);
}
syncMobileSettingsLayout();

let toastTimer;
function showToast(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

claddingEditor = createCladdingEditor({
  renderer, camera, controls, layers, setView, showToast, requestRender,
});

document.querySelector('#capture-button').addEventListener('click', () => {
  renderScene();
  const link = document.createElement('a');
  link.download = `modern-villa-${new Date().toISOString().slice(0, 10)}.png`;
  link.href = renderer.domElement.toDataURL('image/png');
  link.click();
  showToast('场景图片已保存');
});

document.querySelector('#fullscreen-button').addEventListener('click', async () => {
  try {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  } catch {
    showToast('当前浏览器不支持全屏模式');
  }
});

window.addEventListener('keydown', (event) => {
  if (event.target instanceof HTMLInputElement) return;
  const keyViews = { 1: 'hero', 2: 'floor1', 3: 'floor2', 4: 'attic', 5: 'interior', 6: 'roof' };
  if (keyViews[event.key]) setView(keyViews[event.key]);
  if (event.key.toLowerCase() === 'r') setView(currentView);
  if (event.key.toLowerCase() === 'a') setAutoRotate(!controls.autoRotate);
  if (event.key.toLowerCase() === 'g') document.querySelector('#grid-toggle').click();
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(getRenderPixelRatio());
  if (composer) {
    composer.setSize(window.innerWidth, window.innerHeight);
    composer.setPixelRatio(getRenderPixelRatio());
  }
  requestRender();
});

// ── 屏幕边缘移动按钮：鼠标靠近屏幕边缘时出现，按住持续平移相机 ──
const EDGE_TRIGGER_PX = 130;   // 距屏幕边缘的触发距离
const EDGE_BTN_SIZE = 44;     // 按钮直径
const EDGE_BTN_MARGIN = 14;   // 按钮距屏幕边缘的留白
const EDGE_TAP_MS = 160;      // 短于该时长的按压视为“点击”，给一次即时小步进

const edgeMoveLayer = document.createElement('div');
edgeMoveLayer.className = 'edge-move-layer';
const edgeMoveBtn = document.createElement('button');
edgeMoveBtn.type = 'button';
edgeMoveBtn.className = 'edge-move-btn';
edgeMoveBtn.tabIndex = -1;
edgeMoveBtn.title = '按住平移视角';
edgeMoveBtn.setAttribute('aria-label', '按住平移视角');
// 基准箭头朝右，CSS 按 data-dir 旋转到对应方向
edgeMoveBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
edgeMoveLayer.appendChild(edgeMoveBtn);
(uiLayer || document.body).appendChild(edgeMoveLayer);

let edgePanDir = null; // 'left' | 'right' | 'top' | 'bottom'，箭头指向的边缘
let edgePanPressed = false;
let edgePanPressTime = 0;
const edgePanVec = new THREE.Vector3();

function hideEdgeMove() {
  edgeMoveLayer.classList.remove('visible');
  edgePanDir = null;
}

function showEdgeMove(dir, x, y) {
  edgePanDir = dir;
  edgeMoveBtn.dataset.dir = dir;
  const w = window.innerWidth;
  const h = window.innerHeight;
  let left;
  let top;
  if (dir === 'left' || dir === 'right') {
    left = dir === 'left' ? EDGE_BTN_MARGIN : w - EDGE_BTN_MARGIN - EDGE_BTN_SIZE;
    top = Math.min(Math.max(y - EDGE_BTN_SIZE / 2, EDGE_BTN_MARGIN), h - EDGE_BTN_MARGIN - EDGE_BTN_SIZE);
  } else {
    top = dir === 'top' ? EDGE_BTN_MARGIN : h - EDGE_BTN_MARGIN - EDGE_BTN_SIZE;
    left = Math.min(Math.max(x - EDGE_BTN_SIZE / 2, EDGE_BTN_MARGIN), w - EDGE_BTN_MARGIN - EDGE_BTN_SIZE);
  }
  edgeMoveBtn.style.left = `${left}px`;
  edgeMoveBtn.style.top = `${top}px`;
  edgeMoveLayer.classList.add('visible');
}

// 屏幕空间平移方向：由相机朝向导出，箭头指向哪边相机就往哪边平移
function edgePanVector(dir, out) {
  if (dir === 'left' || dir === 'right') out.set(1, 0, 0);
  else out.set(0, 1, 0);
  out.applyQuaternion(camera.quaternion);
  if (dir === 'left' || dir === 'bottom') out.negate();
  return out;
}

// 每帧调用：按住时连续平移相机与轨道目标（两者同幅平移，OrbitControls 内部偏移不变，无冲突）
function updateEdgePan(dt) {
  if (roaming || cameraTween) {
    if (edgeMoveLayer.classList.contains('visible')) hideEdgeMove();
    return;
  }
  if (!edgePanPressed || !edgePanDir) return;
  // 速度随相机到目标的距离缩放，保证不同缩放级别下移过屏幕的手感一致
  const speed = camera.position.distanceTo(controls.target) * 0.5;
  const vec = edgePanVector(edgePanDir, edgePanVec);
  camera.position.addScaledVector(vec, speed * dt);
  controls.target.addScaledVector(vec, speed * dt);
  requestRender();
}

// 短按点击给一次即时小步进，让“点击”也有可见位移
function nudgeEdgePan() {
  if (!edgePanDir || roaming || cameraTween) return;
  const step = camera.position.distanceTo(controls.target) * 0.06;
  const vec = edgePanVector(edgePanDir, edgePanVec);
  camera.position.addScaledVector(vec, step);
  controls.target.addScaledVector(vec, step);
  requestRender();
}

edgeMoveBtn.addEventListener('pointerdown', (event) => {
  if (event.pointerType !== 'mouse' || event.button !== 0) return;
  event.preventDefault();
  event.stopPropagation();
  edgeMoveBtn.setPointerCapture(event.pointerId);
  edgePanPressed = true;
  edgePanPressTime = performance.now();
  edgeMoveBtn.classList.add('holding');
});
function endEdgePan() {
  if (!edgePanPressed) return;
  edgePanPressed = false;
  edgeMoveBtn.classList.remove('holding');
  if (performance.now() - edgePanPressTime < EDGE_TAP_MS) nudgeEdgePan();
}
edgeMoveBtn.addEventListener('pointerup', endEdgePan);
edgeMoveBtn.addEventListener('pointercancel', endEdgePan);
edgeMoveBtn.addEventListener('lostpointercapture', endEdgePan);

// 悬停检测：仅鼠标指针；面板/按钮上不触发；按住期间冻结；漫游或视角过渡期间停用
window.addEventListener('pointermove', (event) => {
  if (event.pointerType !== 'mouse' || edgePanPressed) return;
  const onCanvas = event.target === renderer.domElement || edgeMoveLayer.contains(event.target);
  if (!onCanvas || roaming || cameraTween) { hideEdgeMove(); return; }
  const x = event.clientX;
  const y = event.clientY;
  const dLeft = x;
  const dRight = window.innerWidth - x;
  const dTop = y;
  const dBottom = window.innerHeight - y;
  const nearest = Math.min(dLeft, dRight, dTop, dBottom);
  if (nearest > EDGE_TRIGGER_PX) { hideEdgeMove(); return; }
  // 四角不浮现按钮：同时距相邻两条边缘都在触发距离内（角部命中区）时隐藏
  if (Math.min(dLeft, dRight) < EDGE_TRIGGER_PX && Math.min(dTop, dBottom) < EDGE_TRIGGER_PX) { hideEdgeMove(); return; }
  let dir;
  if (dTop === nearest) dir = 'top';
  else if (dBottom === nearest) dir = 'bottom';
  else if (dLeft === nearest) dir = 'left';
  else dir = 'right';
  showEdgeMove(dir, x, y);
}, { passive: true });

// 鼠标移出窗口时隐藏
window.addEventListener('pointerout', (event) => {
  if (!event.relatedTarget) hideEdgeMove();
}, { passive: true });

function easeInOutCubic(value) {
  return value < 0.5 ? 4 * value ** 3 : 1 - ((-2 * value + 2) ** 3) / 2;
}

let lastFrameTime = 0;
let lastRenderTime = 0;
const RENDER_INTERVAL = 1000 / 60;
// 阴影内容只随太阳位置（时刻）变化，纯相机移动不触发阴影贴图重绘。
let lastShadowHours = -1;
function animate(time) {
  requestAnimationFrame(animate);
  const dt = Math.min(lastFrameTime ? (time - lastFrameTime) / 1000 : 0, 0.05);
  lastFrameTime = time;
  let tweening = false;
  if (cameraTween) {
    tweening = true;
    const progress = Math.min((time - cameraTween.start) / cameraTween.duration, 1);
    const eased = easeInOutCubic(progress);
    camera.position.lerpVectors(cameraTween.fromPosition, cameraTween.destination, eased);
    controls.target.lerpVectors(cameraTween.fromTarget, cameraTween.target, eased);
    if (progress === 1) {
      cameraTween = null;
      controls.enabled = true;
    }
  }
  updateEdgePan(dt);
  if (roaming) updateRoaming(dt, time / 1000);
  else controls.update();
  daynight.update(dt);
  let openingMotionActive = false;
  let fanSpinning = false;
  for (const fan of ceilingFans) {
    if (fan.userData.spinEnabled && fan.userData.rotor) {
      fan.userData.rotor.rotation.y += dt * (fan.userData.spinSpeed || 2.4);
      fanSpinning = true;
    }
  }
  for (const motion of openingAnimations) {
    if (motion.update(dt)) openingMotionActive = true;
  }
  // 壁炉火焰等家具动画只在能看到壁炉的视角下驱动，避免空转。
  const fireplaceActive = furnitureAnimations.length > 0 && (currentView === 'hero' || currentView === 'floor1' || currentView === 'interior');
  if (fireplaceActive) for (const update of furnitureAnimations) update(time / 1000);
  // 门扇/窗扇运动与吊扇旋转会改变阴影内容，autoUpdate 关闭后需显式标脏。
  if (openingMotionActive || fanSpinning) renderer.shadowMap.needsUpdate = true;
  // 连续动画限制为 30 FPS；被帧率限制跳过的标脏请求保留到下一帧。
  const continuous = roaming || fanSpinning || daynight.state.auto || controls.autoRotate || tweening || fireplaceActive || openingMotionActive;
  const renderDue = time - lastRenderTime >= RENDER_INTERVAL - 0.5;
  if ((continuous || renderRequested) && (!lastRenderTime || renderDue)) {
    renderRequested = false;
    lastRenderTime = time;
    // 自动昼夜最多每 0.025 小时更新一次阴影；手动拖时间仍立即响应。
    const shadowStep = daynight.state.auto ? 0.025 : 0;
    const shadowHours = daynight.state.hours;
    if (shadowHours !== lastShadowHours && Math.abs(shadowHours - lastShadowHours) >= shadowStep) {
      lastShadowHours = shadowHours;
      renderer.shadowMap.needsUpdate = true;
    }
    renderScene();
  }
}

if (previewParams.has('clean')) {
  document.querySelector('.ui-layer').hidden = true;
}
setView(previewParams.get('view') || 'hero', true);
if (previewParams.has('time')) daynight.setTime(Number(previewParams.get('time')));
if (previewParams.has('speed')) {
  speedInput.value = previewParams.get('speed');
  speedInput.dispatchEvent(new Event('input'));
}
if (previewParams.get('auto') === '0') setAutoCycle(false);
daynight.update(0);

setTimeout(() => document.querySelector('#loading-screen').classList.add('loaded'), 350);
requestAnimationFrame(animate);
