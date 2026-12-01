import './style.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { createHouse } from './house.js';
import { createPBRMaterial, setTextureQuality } from './materials.js';
import { createCladdingEditor } from './cladding.js';
import { createDayNightSystem, formatTime } from './daynight.js';
import { getFurnitureIndex } from './interior.js';

const container = document.querySelector('#scene');
const scene = new THREE.Scene();

scene.fog = new THREE.Fog(0xcbdde0, 90, 225);

const camera = new THREE.PerspectiveCamera(32, window.innerWidth / window.innerHeight, 0.25, 160);
camera.position.set(23, 10.5, 27);

// 对数深度缓冲：俯视/远景相机距场景 46m，普通深度缓冲在共面贴层上会 z-fighting 闪烁。
// 恢复默认帧缓冲抗锯齿；主画面同时使用下方的 4× 离屏 MSAA。
// preserveDrawingBuffer 关闭：截图按钮在同一次任务内先 composer.render() 再读取像素，无需常驻保留。
const renderer = new THREE.WebGLRenderer({
  antialias: true, preserveDrawingBuffer: false, logarithmicDepthBuffer: true,
});
renderer.setSize(window.innerWidth, window.innerHeight);
// 提高物理渲染像素：常规桌面最高 2× DPR，低核心数设备最高 1.5×，避免 1.25× 造成明显采样不足。
const mobileDevice = (navigator.maxTouchPoints || 0) > 0 || window.innerWidth < 760;
const lowPowerDevice = mobileDevice || (navigator.hardwareConcurrency || 8) <= 4
  || (navigator.deviceMemory && navigator.deviceMemory <= 4);
const MAX_DPR = mobileDevice ? 1.25 : lowPowerDevice ? 1.5 : 2;
const getRenderPixelRatio = () => Math.min(window.devicePixelRatio || 1, MAX_DPR);
renderer.setPixelRatio(getRenderPixelRatio());
renderer.shadowMap.enabled = true;
// 阴影贴图改为按需更新：配合下面的按需渲染，静止/空闲时不再每帧重绘阴影。
renderer.shadowMap.autoUpdate = false;
// PCFSoft 的 9 点采样在部分驱动（含软件渲染）下比较失效导致阴影整体消失，PCF 兼容性最好。
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.outputColorSpace = THREE.SRGBColorSpace;
container.appendChild(renderer.domElement);
setTextureQuality(renderer);
scene.environmentIntensity = 0.82;
const pmremGenerator = new THREE.PMREMGenerator(renderer);
pmremGenerator.compileEquirectangularShader();
new RGBELoader().load(
  '/textures/kloppenheim_06_puresky_1k.hdr',
  (hdr) => {
    const environment = pmremGenerator.fromEquirectangular(hdr).texture;
    scene.environment = environment;
    scene.environmentIntensity = 0.82;
    hdr.dispose();
    pmremGenerator.dispose();
    requestRender();
  },
  undefined,
  (error) => {
    console.warn('[environment] HDR environment map unavailable; using ambient lighting.', error);
    pmremGenerator.dispose();
  },
);
scene.fog = new THREE.Fog(0xc9d8d2, 90, 225);

// 调色：随昼夜冷暖 tint、对比与饱和、暗角。
const GradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    tint: { value: new THREE.Color(1, 1, 1) },
    vignette: { value: 0.018 },
    contrast: { value: 1.075 },
    saturation: { value: 1.025 },
  },
  vertexShader: /* glsl */`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse;
    uniform vec3 tint;
    uniform float vignette;
    uniform float contrast;
    uniform float saturation;
    varying vec2 vUv;
    void main() {
      vec2 centered = vUv - 0.5;
      vec3 color = texture2D(tDiffuse, vUv).rgb;
      color *= tint;
      color = (color - 0.5) * contrast + 0.5;
      float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
      color = mix(vec3(luma), color, saturation);
      float vig = smoothstep(0.92, 0.28, length(centered) * 1.32);
      color *= mix(1.0, vig, vignette);
      gl_FragColor = vec4(color, 1.0);
    }
  `,
};

// 后处理链：GTAO 接触阴影 → 轻量泛光 → 调色 → 色调映射输出。
// 读取当前 WebGL2 硬件的 MSAA 上限，尽可能使用 8×，低端设备自动回退到支持值。
const gl = renderer.getContext();
const maxSamples = gl.getParameter(gl.MAX_SAMPLES) || 4;
const AA_SAMPLES = Math.max(2, Math.min(lowPowerDevice ? 4 : 8, maxSamples));
const composerTarget = new THREE.WebGLRenderTarget(1, 1, {
  type: THREE.HalfFloatType,
  samples: AA_SAMPLES,
});
const composer = new EffectComposer(renderer, composerTarget);
composer.setPixelRatio(getRenderPixelRatio());
composer.setSize(window.innerWidth, window.innerHeight);
// GTAO 在半分辨率下计算（AO 是低频信息，上采样后视觉差异很小），采样数减半，大幅降低每帧开销。
const gtaoPass = new GTAOPass(scene, camera, Math.ceil(window.innerWidth / 2), Math.ceil(window.innerHeight / 2));
gtaoPass.blendIntensity = lowPowerDevice ? 0.64 : 0.78;
gtaoPass.updateGtaoMaterial({
  radius: lowPowerDevice ? 0.42 : 0.55,
  distanceExponent: 1.5,
  thickness: 1.1,
  distanceFallOff: 0.7,
  scale: 1.1,
  samples: lowPowerDevice ? 4 : 8,
});
// GTAO 只能在线性深度下重建位置；主渲染仍用对数深度避免共面贴层 z-fighting。
const renderGtao = gtaoPass.render.bind(gtaoPass);
gtaoPass.render = (...args) => {
  renderer.capabilities.logarithmicDepthBuffer = false;
  renderGtao(...args);
  renderer.capabilities.logarithmicDepthBuffer = true;
};
// 轻量泛光只保留高亮区域的少量辉光，不对整个画面施加模糊。
const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight), 0.045, 0.32, 0.985,
);
// 个别网格（阁楼 z9220 剖切墙等）会渲出 NaN/Inf 像素，沿 Bloom 模糊链扩散成黑色矩形，
// 在泛光前中和掉，避免切视角时整屏闪烁。
const nanScrubPass = new ShaderPass({
  uniforms: { tDiffuse: { value: null } },
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `
    uniform sampler2D tDiffuse;
    varying vec2 vUv;
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      if (c.r != c.r || c.g != c.g || c.b != c.b || c.a != c.a) c = vec4(0.0);
      c.rgb = clamp(c.rgb, vec3(0.0), vec3(1e4));
      gl_FragColor = c;
    }`,
});
const gradePass = new ShaderPass(GradeShader);
const smaaPass = new SMAAPass();
const outputPass = new OutputPass();
composer.addPass(new RenderPass(scene, camera));
composer.addPass(gtaoPass);
composer.addPass(nanScrubPass);
composer.addPass(bloomPass);
composer.addPass(gradePass);
composer.addPass(smaaPass);
composer.addPass(outputPass);
// addPass 会按 Composer 全尺寸重设 Pass；在最后重新降为实际渲染像素的一半。
function resizeGtao() {
  const ratio = getRenderPixelRatio();
  const halfW = Math.max(1, Math.ceil(window.innerWidth * ratio / 2));
  const halfH = Math.max(1, Math.ceil(window.innerHeight * ratio / 2));
  gtaoPass.setSize(halfW, halfH);
  smaaPass.setSize(
    Math.max(1, Math.ceil(window.innerWidth * ratio)),
    Math.max(1, Math.ceil(window.innerHeight * ratio)),
  );
}
resizeGtao();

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

const hemisphere = new THREE.HemisphereLight(0xdceeff, 0x777465, 0.95);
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
const interiorAmbient = new THREE.AmbientLight(0xfff4e2, 0.25);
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
const furniturePanel = document.querySelector('#furniture-panel');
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

function clearFurnitureHighlight() {
  // 保留清理入口；点击拾取不再修改模型材质。
}

function setFurnitureHighlight() {
  // 保留调用兼容性；关闭点击拾取高亮。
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
}

function closeFurniturePanel() {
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

// 场景组件树：仅列出家具、门窗和真实墙体；每一行直接控制登记对象的 visible。
const componentTreePanel = document.querySelector('#component-tree-panel');
const componentTreeToggle = document.querySelector('#component-tree-toggle');
const componentTreeClose = document.querySelector('#component-tree-close');
const componentTreeList = document.querySelector('#component-tree-list');
const componentTreeFilter = document.querySelector('#component-tree-filter');
const componentTreeCount = document.querySelector('#component-tree-count');
const componentTreeGroups = [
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
let sceneStateSaveQueue = Promise.resolve();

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
  for (const { piece, tag } of componentTreeItems) {
    if (!tag?.id) continue;
    const record = { name: tag.name, category: tag.category, visible: piece.visible };
    const motion = piece.userData?.openingMotion;
    if (motion?.getState) record.open = motion.getState();
    components[componentStateKey(tag)] = record;
  }
  const textToggle = document.querySelector('#text-ui-toggle');
  const detailToggle = document.querySelector('#detail-view-toggle');
  return {
    components,
    settings: {
      textUiVisible: textToggle?.getAttribute('aria-checked') === 'true',
      detailViewEnabled: detailToggle?.getAttribute('aria-checked') !== 'false',
    },
  };
}

function saveSceneInteractionState() {
  if (!sceneStateReady) return;
  const snapshot = collectSceneInteractionState();
  sceneStateSaveQueue = sceneStateSaveQueue.catch(() => {}).then(() => fetch(sceneStateEndpoint + '/save', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    cache: 'no-store',
    body: JSON.stringify(snapshot),
  })).then(async (response) => {
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const result = await response.json();
    if (!result?.ok) throw new Error('服务端未确认保存');
  }).catch((error) => console.error('[scene-state] 保存交互状态失败：', error));
}

async function restoreSceneInteractionState() {
  try {
    const response = await fetch(sceneStateEndpoint + '/state', { cache: 'no-store' });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const saved = await response.json();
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
    for (const { piece, tag } of componentTreeItems) {
      const record = records[componentStateKey(tag)];
      if (!record) continue;
      if (typeof record.visible === 'boolean') piece.visible = record.visible;
      if (Array.isArray(record.open) && piece.userData?.openingMotion?.restoreState) {
        piece.userData.openingMotion.restoreState(record.open);
      }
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
  componentTreeList.replaceChildren();
  componentTreeRowRefs.clear();
  componentTreeCount.textContent = componentTreeItems.length + ' 项';
  let renderedCount = 0;
  for (const definition of componentTreeGroups) {
    const items = componentTreeItems.filter(({ tag }) => {
      if (tag.category !== definition.id) return false;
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
        if (nextVisible) {
          let parent = piece.parent;
          while (parent && parent !== house) {
            if (parent.userData?.tag) parent.visible = true;
            parent = parent.parent;
          }
          piece.visible = true;
        } else {
          piece.visible = false;
        }
        renderer.shadowMap.needsUpdate = true;
        for (const entry of componentTreeRowRefs.values()) {
          updateComponentTreeEye(entry.eye, entry.row, entry.piece, entry.tag);
        }
        saveSceneInteractionState();
        if (!piece.visible && highlightedPiece) {
          let node = highlightedPiece;
          while (node && node !== piece) node = node.parent;
          if (node === piece) closeFurniturePanel();
        }
        requestRender();
      });
      const name = document.createElement('button');
      name.type = 'button';
      name.className = 'component-tree-name';
      name.textContent = tag.name;
      name.title = [tag.floor, tag.room].filter(Boolean).join(' · ');
      name.addEventListener('click', () => {
        componentTreePanel.classList.remove('open');
        componentTreePanel.setAttribute('aria-hidden', 'true');
        componentTreeToggle.setAttribute('aria-expanded', 'false');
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

function setComponentTreeOpen(open) {
  componentTreePanel.classList.toggle('open', open);
  componentTreePanel.setAttribute('aria-hidden', String(!open));
  componentTreeToggle.setAttribute('aria-expanded', String(open));
  if (open) renderComponentTree();
}
renderComponentTree();
componentTreeToggle?.addEventListener('click', () => {
  setComponentTreeOpen(!componentTreePanel.classList.contains('open'));
});
componentTreeClose?.addEventListener('click', () => setComponentTreeOpen(false));
componentTreeFilter?.addEventListener('input', renderComponentTree);
window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && componentTreePanel?.classList.contains('open')) setComponentTreeOpen(false);
});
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

const player = new THREE.Group();
player.name = 'RoamingCharacter';
const playerSkin = new THREE.MeshStandardMaterial({ color: 0xc58f70, roughness: 0.72 });
const playerHair = new THREE.MeshStandardMaterial({ color: 0x29231f, roughness: 0.94 });
const playerJacket = new THREE.MeshStandardMaterial({ color: 0x304d50, roughness: 0.8 });
const playerShirt = new THREE.MeshStandardMaterial({ color: 0xe8e0d1, roughness: 0.88 });
const playerPants = new THREE.MeshStandardMaterial({ color: 0x343b42, roughness: 0.9 });
const playerShoes = new THREE.MeshStandardMaterial({ color: 0x262321, roughness: 0.48 });
const playerSole = new THREE.MeshStandardMaterial({ color: 0x171717, roughness: 0.85 });
const playerDetail = new THREE.MeshStandardMaterial({ color: 0xb49a72, metalness: 0.32, roughness: 0.48 });

// Tapered jacket torso and pelvis define a waist and shoulder line instead of a single capsule.
const torsoProfile = [
  [0.145, 0.73], [0.17, 0.79], [0.18, 0.90], [0.205, 1.02],
  [0.235, 1.17], [0.265, 1.30], [0.235, 1.38], [0.15, 1.435], [0, 1.435],
].map(([radius, y]) => new THREE.Vector2(radius, y));
const playerBody = new THREE.Mesh(new THREE.LatheGeometry(torsoProfile, 36), playerJacket);
playerBody.castShadow = true; playerBody.receiveShadow = true; player.add(playerBody);
const shirtFront = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 18), playerShirt);
shirtFront.position.set(0, 1.265, 0.105); shirtFront.scale.set(0.112, 0.145, 0.045); player.add(shirtFront);
const jacketHem = new THREE.Mesh(new THREE.TorusGeometry(0.158, 0.012, 8, 36), playerDetail);
jacketHem.rotation.x = Math.PI / 2; jacketHem.position.y = 0.79; player.add(jacketHem);
const placket = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.31, 0.012), playerDetail);
placket.position.set(0, 1.135, 0.219); player.add(placket);
for (const side of [-1, 1]) {
  const lapel = new THREE.Shape();
  lapel.moveTo(side * 0.025, 1.405);
  lapel.lineTo(side * 0.145, 1.34);
  lapel.lineTo(side * 0.08, 1.17);
  lapel.lineTo(side * 0.012, 1.29);
  lapel.closePath();
  const lapelMesh = new THREE.Mesh(new THREE.ShapeGeometry(lapel), playerShirt);
  lapelMesh.position.z = 0.222; player.add(lapelMesh);
  const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.075, 0.012), playerJacket);
  pocket.position.set(side * 0.145, 1.07, 0.205); player.add(pocket);
  const pocketTrim = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.009, 0.014), playerDetail);
  pocketTrim.position.set(side * 0.145, 1.111, 0.211); player.add(pocketTrim);
}
const belt = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.045, 0.24), playerShoes);
belt.position.set(0, 0.82, 0); player.add(belt);
const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.04, 0.012), playerDetail);
buckle.position.set(0, 0.82, 0.126); player.add(buckle);

// Neck and head with hair, ears and readable face details.
const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.078, 0.16, 20), playerSkin);
neck.position.y = 1.475; neck.castShadow = true; player.add(neck);
const head = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), playerSkin);
head.position.set(0, 1.675, 0.012); head.scale.set(0.145, 0.205, 0.137);
head.castShadow = true; player.add(head);
const hairCap = new THREE.Mesh(
  new THREE.SphereGeometry(1, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.62), playerHair,
);
hairCap.position.set(0, 1.718, 0.006); hairCap.scale.set(0.151, 0.207, 0.142); player.add(hairCap);
const hairBack = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 16), playerHair);
hairBack.position.set(0, 1.605, -0.085); hairBack.scale.set(0.143, 0.19, 0.09); player.add(hairBack);
for (const side of [-1, 1]) {
  const ear = new THREE.Mesh(new THREE.SphereGeometry(0.038, 16, 12), playerSkin);
  ear.position.set(side * 0.143, 1.67, 0.005); ear.scale.set(0.62, 1, 0.72); player.add(ear);
  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.013, 12, 10),
    new THREE.MeshStandardMaterial({ color: 0x211d1b, roughness: 0.35 }));
  eye.position.set(side * 0.052, 1.69, 0.139); player.add(eye);
  const brow = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.009, 0.012), playerHair);
  brow.position.set(side * 0.052, 1.724, 0.138); player.add(brow);
}
const nose = new THREE.Mesh(new THREE.SphereGeometry(0.026, 16, 12), playerSkin);
nose.position.set(0, 1.646, 0.15); nose.scale.set(0.72, 1.05, 0.82); player.add(nose);
const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.006, 0.008),
  new THREE.MeshStandardMaterial({ color: 0x764b42, roughness: 0.8 }));
mouth.position.set(0, 1.592, 0.143); player.add(mouth);

// Articulated shoulders, upper arms, elbows, forearms, palms and fingers.
const armPivots = [];
const forearmPivots = [];
for (const side of [-1, 1]) {
  const arm = new THREE.Group(); arm.position.set(side * 0.242, 1.315, 0);
  const shoulder = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 14), playerJacket);
  shoulder.scale.set(0.092, 0.108, 0.092); shoulder.position.set(side * 0.012, -0.018, 0); arm.add(shoulder);
  const upperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.082, 0.31, 18), playerJacket);
  upperArm.position.y = -0.17; upperArm.castShadow = true; arm.add(upperArm);
  const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.067, 16, 12), playerJacket);
  elbow.position.y = -0.325; arm.add(elbow);
  const forearm = new THREE.Group(); forearm.position.y = -0.325; arm.add(forearm);
  const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.051, 0.066, 0.285, 18), playerJacket);
  sleeve.position.y = -0.145; sleeve.castShadow = true; forearm.add(sleeve);
  const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.008, 8, 20), playerShirt);
  cuff.rotation.x = Math.PI / 2; cuff.position.y = -0.278; forearm.add(cuff);
  const palm = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), playerSkin);
  palm.position.set(0, -0.335, 0.018); palm.scale.set(0.055, 0.074, 0.045); palm.castShadow = true; forearm.add(palm);
  for (let finger = 0; finger < 4; finger += 1) {
    const digit = new THREE.Mesh(new THREE.CapsuleGeometry(0.011, 0.045, 3, 6), playerSkin);
    digit.position.set((finger - 1.5) * 0.022, -0.398, 0.039);
    digit.rotation.z = (finger - 1.5) * -0.06; forearm.add(digit);
  }
  player.add(arm); armPivots.push(arm); forearmPivots.push(forearm);
}

// Separate thigh, knee, shin and shoe geometry prevents the old sausage silhouette.
const legPivots = [];
const shinPivots = [];
for (const side of [-1, 1]) {
  const leg = new THREE.Group(); leg.position.set(side * 0.105, 0.74, 0);
  const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.102, 0.36, 20), playerPants);
  thigh.position.y = -0.18; thigh.castShadow = true; leg.add(thigh);
  const knee = new THREE.Mesh(new THREE.SphereGeometry(0.078, 18, 14), playerPants);
  knee.position.y = -0.36; leg.add(knee);
  const shin = new THREE.Group(); shin.position.y = -0.36; leg.add(shin);
  const calf = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.078, 0.34, 20), playerPants);
  calf.position.y = -0.17; calf.castShadow = true; shin.add(calf);
  const ankle = new THREE.Mesh(new THREE.SphereGeometry(0.052, 14, 10), playerPants);
  ankle.position.y = -0.335; shin.add(ankle);
  const shoeGroup = new THREE.Group(); shoeGroup.position.set(0, -0.33, 0.055); shin.add(shoeGroup);
  const sole = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.028, 0.25), playerSole);
  sole.position.set(0, -0.035, 0.015); shoeGroup.add(sole);
  const shoe = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), playerShoes);
  shoe.position.set(0, 0.012, 0.035); shoe.scale.set(0.078, 0.062, 0.145); shoe.castShadow = true; shoeGroup.add(shoe);
  const tongue = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.018, 0.075), playerShirt);
  tongue.position.set(0, 0.052, 0.005); shoeGroup.add(tongue);
  player.add(leg); legPivots.push(leg); shinPivots.push(shin);
}
player.visible = false;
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
  const stride = moving ? Math.sin(time * 8.5) * 0.52 : 0;
  legPivots[0].rotation.x = stride;
  legPivots[1].rotation.x = -stride;
  shinPivots[0].rotation.x = moving ? Math.max(0, -stride) * 0.72 : 0;
  shinPivots[1].rotation.x = moving ? Math.max(0, stride) * 0.72 : 0;
  armPivots[0].rotation.x = -stride * 0.62;
  armPivots[1].rotation.x = stride * 0.62;
  forearmPivots[0].rotation.x = moving ? 0.12 + Math.max(0, stride) * 0.22 : 0.04;
  forearmPivots[1].rotation.x = moving ? 0.12 + Math.max(0, -stride) * 0.22 : 0.04;
  playerBody.rotation.z = moving ? Math.sin(time * 4.2) * 0.012 : 0;
  player.position.y = 0.015 + (moving ? Math.abs(Math.sin(time * 8.5)) * 0.018 : 0);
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
  roamRaycaster.set(new THREE.Vector3(player.position.x, 0.88, player.position.z), roamDirection);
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
    const targetYaw = Math.atan2(move.x, move.z);
    let angleDelta = targetYaw - player.rotation.y;
    angleDelta = Math.atan2(Math.sin(angleDelta), Math.cos(angleDelta));
    player.rotation.y += angleDelta * (1 - Math.exp(-dt * 11));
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
  const baseDistance = window.innerWidth < 680 ? 3.0 : 3.55;
  const horizontal = Math.cos(roamPitch) * baseDistance;
  roamCameraTarget.set(player.position.x, player.position.y + 1.08, player.position.z);
  const away = new THREE.Vector3(
    Math.sin(roamYaw) * horizontal,
    1.12 + Math.sin(roamPitch) * baseDistance,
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
  if (roamDoorWorldPosition) player.position.set(
    roamDoorWorldPosition.x, 0.015, roamDoorWorldPosition.z + 1.8,
  );
  else player.position.set(0.15, 0.015, 3.72);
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
  if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)) {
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
    interiorAmbient.intensity = (currentView === 'interior' ? 0.45 : 0.28) + state.lampLevel * 0.25;
    // 室内压低均匀的环境光/天光；按昼夜基准直接赋值，避免每帧乘法造成亮度指数衰减。
    const interiorLightingScale = currentView === 'interior' ? 0.55 : 1;
    scene.environmentIntensity = (0.12 + state.dayFactor * 0.78) * interiorLightingScale;
    hemisphere.intensity = (0.18 + state.dayFactor * 0.72) * (currentView === 'interior' ? 0.72 : 1);
    bloomPass.strength = 0.035 + state.lampLevel * 0.055;
    // 黄昏整体偏暖、夜晚偏冷的画面色调。
    const duskWarm = state.warm * state.dayFactor;
    gradePass.uniforms.tint.value.setRGB(
      1 + duskWarm * 0.09 - (1 - state.dayFactor) * 0.04,
      1 - duskWarm * 0.03 + (1 - state.dayFactor) * 0.01,
      1 - duskWarm * 0.17 + (1 - state.dayFactor) * 0.08,
    );
    document.querySelector('#time-value').value = formatTime(state.hours);
    const slider = document.querySelector('#daytime');
    if (document.activeElement !== slider) slider.value = state.hours.toFixed(2);
  },
});
window.__debug = { scene, camera, controls, renderer, house, composer, gradePass, daynight };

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
}

function setInteriorFloor(floor) {
  interiorFloor = floor;
  document.querySelectorAll('[data-interior-floor]').forEach((button) => {
    button.classList.toggle('active', Number(button.dataset.interiorFloor) === floor);
  });
  if (currentView === 'interior') setView('interior');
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

document.querySelector('#wire-toggle').addEventListener('click', (event) => {
  const enabled = event.currentTarget.getAttribute('aria-checked') !== 'true';
  event.currentTarget.setAttribute('aria-checked', String(enabled));
  house.traverse((object) => {
    if (object.isMesh && !object.material.transparent) {
      object.material.wireframe = enabled;
    }
  });
});

document.querySelector('#grid-toggle').addEventListener('click', (event) => {
  const enabled = event.currentTarget.getAttribute('aria-checked') !== 'true';
  event.currentTarget.setAttribute('aria-checked', String(enabled));
  grid.visible = enabled;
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
speedInput.addEventListener('input', () => {
  daynight.setSpeed(Number(speedInput.value));
  document.querySelector('#speed-value').value = `${speedInput.value}s / 天`;
  paintRange(speedInput);
});
cycleToggle.addEventListener('click', () => {
  setAutoCycle(cycleToggle.getAttribute('aria-checked') !== 'true');
});
paintRange(timeInput);
paintRange(speedInput);

document.querySelector('#panel-toggle').addEventListener('click', () => {
  document.querySelector('#control-panel').classList.toggle('collapsed');
});

const textUiToggle = document.querySelector('#text-ui-toggle');
textUiToggle.addEventListener('click', () => {
  const visible = textUiToggle.getAttribute('aria-checked') !== 'true';
  textUiToggle.setAttribute('aria-checked', String(visible));
  uiLayer.classList.toggle('text-ui-hidden', !visible);
  saveSceneInteractionState();
});
if (window.innerWidth < 680) {
  document.querySelector('#control-panel').classList.add('collapsed');
  setView('hero', true);
}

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
  composer.render();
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
  composer.setSize(window.innerWidth, window.innerHeight);
  composer.setPixelRatio(getRenderPixelRatio());
  resizeGtao();
  requestRender();
});

function easeInOutCubic(value) {
  return value < 0.5 ? 4 * value ** 3 : 1 - ((-2 * value + 2) ** 3) / 2;
}

let lastFrameTime = 0;
let lastRenderTime = 0;
const RENDER_INTERVAL = lowPowerDevice ? 1000 / 30 : 1000 / 45;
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
  if (openingMotionActive) renderer.shadowMap.needsUpdate = true;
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
    composer.render();
  }
}

const previewParams = new URLSearchParams(window.location.search);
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
