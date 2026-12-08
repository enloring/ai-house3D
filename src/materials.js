import * as THREE from 'three';

const loader = new THREE.TextureLoader();
let anisotropy = 4;

export function setTextureQuality(renderer) {
  anisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy());
}

// 供程序化贴图（Canvas 纹理）读取当前设备支持的各项异性过滤值，
// 避免各处硬编码：setTextureQuality 之前调用时返回保守默认值 4。
export function getTextureAnisotropy() {
  return anisotropy;
}

// 贴图实例缓存：同一 (asset, channel) 只创建一个基础实例，采样参数（wrap/anisotropy/colorSpace）
// 一次设全。材质按需 clone 后只改 repeat/offset——clone 共享同一 Texture Source（显存单份上传），
// 而 repeat 是 uniform 不进 GPU 缓存键，因此不同 repeat 的克隆零额外显存。
// 注意：Texture.copy() 会置 needsUpdate=true；基础图未加载完成前克隆 version 归零，
// 避免渲染器每帧刷 "no image data found" 警告；加载完成后由 onLoad 统一 bump 各克隆触发首次上传。
const textureCache = new Map();

function getBaseTexture(asset, channel, isColor) {
  const key = `${asset}_${channel}`;
  let entry = textureCache.get(key);
  if (!entry) {
    const clones = [];
    const texture = loader.load(`/textures/${asset}_${channel}.jpg`, () => {
      for (const clone of clones) clone.needsUpdate = true;
    });
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.anisotropy = anisotropy;
    if (isColor) texture.colorSpace = THREE.SRGBColorSpace;
    entry = { texture, clones };
    textureCache.set(key, entry);
  }
  return entry;
}

function loadMap(asset, channel, repeat, isColor = false) {
  const { texture: base, clones } = getBaseTexture(asset, channel, isColor);
  const texture = base.clone();
  clones.push(texture);
  texture.repeat.set(...repeat);
  if (!base.image) texture.version = 0;
  return texture;
}

export function createPBRMaterial(asset, options = {}) {
  const {
    repeat = [1, 1],
    color = 0xffffff,
    roughness = 1,
    metalness = 0,
    normalScale = 0.35,
    useColorMap = true,
    envMapIntensity = 1,
    aoMap = false,
    aoMapIntensity = 0.8,
    physical = false,
    clearcoat = 0,
    clearcoatRoughness = 0,
  } = options;

  const params = {
    color,
    map: useColorMap ? loadMap(asset, 'color', repeat, true) : null,
    normalMap: loadMap(asset, 'normal', repeat),
    normalScale: new THREE.Vector2(normalScale, normalScale),
    roughnessMap: loadMap(asset, 'roughness', repeat),
    roughness,
    metalness,
    // aoMap 默认采样基础 uv（Texture.channel=0），无需几何提供 uv1。
    // 仅对确实带 *_ao.jpg 的资产开启，避免 404。
    aoMap: aoMap ? loadMap(asset, 'ao', repeat) : null,
    aoMapIntensity: aoMap ? aoMapIntensity : 1,
    envMapIntensity,
  };
  if (physical) {
    // 漆面木作等需要清漆层的表面走 MeshPhysicalMaterial clearcoat。
    params.clearcoat = clearcoat;
    params.clearcoatRoughness = clearcoatRoughness;
    return new THREE.MeshPhysicalMaterial(params);
  }
  return new THREE.MeshStandardMaterial(params);
}

// ---------------------------------------------------------------------------
// 程序化微观细节贴图库：为纯色 PBR 材质补充真实表面的磨损、污渍与颗粒。
// 全部周期可平铺（整数频率正弦叠加 + 细颗粒），避免重复感与接缝。
// 仅在浏览器首次使用时生成一次，之后按 repeat 缓存克隆，控制显存占用。
// ---------------------------------------------------------------------------
const DETAIL_SIZE = 512;
let detailSource = null;
const detailCloneCache = new Map();

function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// 周期值噪声：整数频率正弦叠加，天然首尾相接，可无缝平铺。
function periodicField(size, seed, octaves, baseFreq) {
  const rnd = mulberry(seed);
  const waves = [];
  for (let o = 0; o < octaves; o += 1) {
    const f = baseFreq * (2 ** o);
    const count = 3 + o * 2;
    for (let i = 0; i < count; i += 1) {
      waves.push({
        fx: Math.round((rnd() * 2 - 1) * f),
        fy: Math.round((rnd() * 2 - 1) * f),
        phase: rnd() * Math.PI * 2,
        amp: 1 / (2 ** o),
      });
    }
  }
  const field = new Float32Array(size * size);
  let norm = 0;
  for (const w of waves) norm += w.amp;
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      let v = 0;
      for (const w of waves) {
        v += w.amp * Math.sin((2 * Math.PI * (w.fx * x + w.fy * y)) / size + w.phase);
      }
      field[y * size + x] = v / norm * 0.5 + 0.5;
    }
  }
  return field;
}

function buildDetailSource() {
  const size = DETAIL_SIZE;
  const rnd = mulberry(90210);
  // 低频污渍/水痕场 + 中频斑驳 + 高频颗粒。
  const stain = periodicField(size, 1337, 3, 2);
  const mottle = periodicField(size, 4242, 4, 4);
  const grain = new Float32Array(size * size);
  for (let i = 0; i < grain.length; i += 1) grain[i] = rnd();

  const grunge = document.createElement('canvas');
  const normal = document.createElement('canvas');
  const rough = document.createElement('canvas');
  grunge.width = normal.width = rough.width = size;
  grunge.height = normal.height = rough.height = size;
  const gc = grunge.getContext('2d');
  const nc = normal.getContext('2d');
  const rc = rough.getContext('2d');
  const gi = gc.createImageData(size, size);
  const ni = nc.createImageData(size, size);
  const ri = rc.createImageData(size, size);

  // 高度场用于法线：中频斑驳 + 细颗粒。
  const height = new Float32Array(size * size);
  for (let i = 0; i < height.length; i += 1) {
    height[i] = mottle[i] * 0.6 + grain[i] * 0.4;
  }

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const i = y * size + x;
      const p = i * 4;

      // 颜色磨损图：接近白底，低频污渍处轻微压暗，叠加细颗粒。供 map 相乘。
      const dirt = Math.max(0, stain[i] - 0.55) * 0.5 + Math.max(0, 0.42 - stain[i]) * 0.35;
      const g = Math.round(255 * (1 - dirt * 0.16 - (grain[i] - 0.5) * 0.05));
      gi.data[p] = g; gi.data[p + 1] = g; gi.data[p + 2] = g; gi.data[p + 3] = 255;

      // 粗糙度图：中频变化 + 颗粒，围绕 0.82 上下浮动（磨损处略光滑、污渍处略粗糙）。
      const rv = 0.82 + (mottle[i] - 0.5) * 0.22 + (grain[i] - 0.5) * 0.1;
      const r = Math.round(255 * Math.min(1, Math.max(0, rv)));
      ri.data[p] = r; ri.data[p + 1] = r; ri.data[p + 2] = r; ri.data[p + 3] = 255;

      // 法线：中心差分求高度梯度，编码为切线空间法线。
      const xl = height[y * size + ((x - 1 + size) % size)];
      const xr = height[y * size + ((x + 1) % size)];
      const yu = height[((y - 1 + size) % size) * size + x];
      const yd = height[((y + 1) % size) * size + x];
      const strength = 1.6;
      let nx = (xl - xr) * strength;
      let ny = (yu - yd) * strength;
      let nz = 1;
      const inv = 1 / Math.hypot(nx, ny, nz);
      nx *= inv; ny *= inv; nz *= inv;
      ni.data[p] = Math.round((nx * 0.5 + 0.5) * 255);
      ni.data[p + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      ni.data[p + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      ni.data[p + 3] = 255;
    }
  }
  gc.putImageData(gi, 0, 0);
  nc.putImageData(ni, 0, 0);
  rc.putImageData(ri, 0, 0);

  const make = (canvas, srgb) => {
    const t = new THREE.CanvasTexture(canvas);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = anisotropy;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  return { grunge: make(grunge, true), normal: make(normal, false), rough: make(rough, false) };
}

function detailClone(kind, repeat) {
  if (!detailSource) detailSource = buildDetailSource();
  const key = `${kind}:${repeat[0]}x${repeat[1]}`;
  if (detailCloneCache.has(key)) return detailCloneCache.get(key);
  const t = detailSource[kind].clone();
  t.repeat.set(repeat[0], repeat[1]);
  t.needsUpdate = true;
  detailCloneCache.set(key, t);
  return t;
}

/**
 * 为材质注入微观表面细节。只填补空缺通道，不覆盖已有贴图：
 * - grunge：颜色磨损/污渍（map 相乘），适合哑光建筑与木作表面。
 * - normal：细颗粒法线，消除“塑料平面”感。
 * - rough：粗糙度微变化，让高光随表面自然波动。
 * 玻璃/金属/自发光等光滑表面应跳过 grunge，仅按需加 normal/rough。
 */
export function applySurfaceDetail(material, options = {}) {
  const {
    grunge = 0,
    normalScale = 0,
    rough = false,
    repeat = [2, 2],
  } = options;
  if (grunge > 0 && !material.map) {
    material.map = detailClone('grunge', repeat);
  }
  if (normalScale > 0 && !material.normalMap) {
    material.normalMap = detailClone('normal', repeat);
    material.normalScale = new THREE.Vector2(normalScale, normalScale);
  }
  if (rough && !material.roughnessMap) {
    material.roughnessMap = detailClone('rough', repeat);
  }
  material.needsUpdate = true;
  return material;
}