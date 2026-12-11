import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  getBoxGeometry, getBoxGeometryWorldUV, getRoundedBoxGeometry, getCylinderGeometry,
  getSphereGeometry, getTorusGeometry,
} from './geometry.js';
import { createPBRMaterial, applySurfaceDetail, getTextureAnisotropy } from './materials.js';
import {
  u, X, ZA, FLOOR_2, EAVE, RIDGE, Z,
  ROOF_SOUTH, ROOF_NORTH, ROOF_RIDGE_Z, ROOF_EAVE, ROOF_RIGHT, roofSurfaceY,
} from './dimensions.js';

function box(width, height, depth, material, x = 0, y = 0, z = 0, uvScale = null) {
  // uvScale 给定时使用世界空间 UV 几何（贴图密度 = uvScale 次/米），否则保持 0..1 UV。
  const geometry = uvScale === null
    ? getBoxGeometry(width, height, depth)
    : getBoxGeometryWorldUV(width, height, depth, uvScale);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function cylinder(radius, height, material, x = 0, y = 0, z = 0, segments = 24) {
  const mesh = new THREE.Mesh(getCylinderGeometry(radius, radius, height, segments), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

// 圆角家具件：以倒角替代硬边，近看有磨圆的木作轮廓。
function roundedBox(width, height, depth, radius, material, x = 0, y = 0, z = 0, segments = 3) {
  const mesh = new THREE.Mesh(
    getRoundedBoxGeometry(width, height, depth, radius, segments), material,
  );
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

// 圆材家具腿与枨：沿两点连线生成上下收分的圆料。
function taperedLeg(start, end, bottomRadius, topRadius, material, segments = 12) {
  const from = new THREE.Vector3(...start);
  const to = new THREE.Vector3(...end);
  const direction = to.clone().sub(from);
  const mesh = new THREE.Mesh(
    getCylinderGeometry(topRadius, bottomRadius, direction.length(), segments, 1),
    material,
  );
  mesh.position.copy(from.clone().add(to).multiplyScalar(0.5));
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function beamBetween(start, end, width, material, depth = width) {
  const a = new THREE.Vector3(...start);
  const b = new THREE.Vector3(...end);
  const direction = b.clone().sub(a);
  const mesh = box(width, direction.length(), depth, material);
  mesh.position.copy(a.add(b).multiplyScalar(0.5));
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
  return mesh;
}

// 高定梳妆台：浅胡桃木、分层抽面、黄铜细节、拱形镜与暖光灯。
// 欧式法式梳妆台：保留原 1.50×0.52m 占地、墙面锚点和凳子中心。
function createVanitySet(materials, parent, { x, y, z, mirrorZ, stoolZ }) {
  const vanity = new THREE.Group();
  vanity.name = 'FrenchVanity';
  parent.add(vanity);
  const tableZ = Z(z);
  const backZ = Z(mirrorZ);
  const stoolWorldZ = Z(stoolZ);
  const topY = y + 0.75;
  const add = (mesh) => { vanity.add(mesh); return mesh; };
  const ivory = new THREE.MeshStandardMaterial({ color: 0xeee5d6, roughness: 0.34, metalness: 0.04 });
  const ivoryShade = new THREE.MeshStandardMaterial({ color: 0xd8c9b5, roughness: 0.42 });
  const gilt = new THREE.MeshStandardMaterial({ color: 0xb99a62, roughness: 0.26, metalness: 0.78 });
  const marble = new THREE.MeshStandardMaterial({ color: 0xe8e1d6, roughness: 0.25, metalness: 0.04 });
  const glass = materials.glass;

  // 两侧法式弧形腿与落地柜脚，台面由两侧柜体和前沿围板实际承托。
  for (const side of [-1, 1]) {
    const sx = x + side * 0.56;
    add(roundedBox(0.255, 0.52, 0.40, 0.035, ivory, sx, y + 0.35, tableZ + 0.012, 6));
    add(roundedBox(0.215, 0.39, 0.018, 0.018, ivoryShade, sx, y + 0.37, Z(z - 0.198), 5));
    add(roundedBox(0.19, 0.34, 0.012, 0.012, ivory, sx, y + 0.37, Z(z - 0.209), 5));
    add(box(0.23, 0.018, 0.025, gilt, sx, y + 0.56, Z(z - 0.219)));
    add(roundedBox(0.31, 0.07, 0.45, 0.025, ivoryShade, sx, y + 0.045, tableZ + 0.01, 5));
    add(box(0.27, 0.012, 0.014, gilt, sx, y + 0.085, Z(z - 0.22)));
    // 弧形腿：向外微张，落地端带黄铜鞋套。
    for (const front of [-1, 1]) {
      const legZ = tableZ + front * 0.145;
      add(taperedLeg([sx, y + 0.02, legZ], [sx - side * 0.035, y + 0.42, legZ + front * 0.018], 0.026, 0.018, ivory, 16));
      add(cylinder(0.028, 0.045, gilt, sx, y + 0.025, legZ, 16));
    }
  }

  // 中央膝位与两只浅浮雕抽屉，黄铜弧形拉手。
  add(roundedBox(0.62, 0.12, 0.40, 0.025, ivoryShade, x, y + 0.65, tableZ + 0.012, 5));
  for (let i = 0; i < 2; i += 1) {
    const dy = y + 0.64 - i * 0.105;
    add(roundedBox(0.56, 0.087, 0.025, 0.018, ivory, x, dy, Z(z - 0.205), 5));
    add(box(0.47, 0.009, 0.008, gilt, x, dy + 0.032, Z(z - 0.22)));
    add(box(0.47, 0.009, 0.008, gilt, x, dy - 0.032, Z(z - 0.22)));
    for (const dx of [-0.205, 0.205]) {
      const knob = new THREE.Mesh(getSphereGeometry(0.018, 16, 12), gilt);
      knob.position.set(x + dx, dy, Z(z - 0.235));
      add(knob);
    }
  }

  // 原尺寸石材台面与细金边。
  add(roundedBox(1.5, 0.065, 0.52, 0.025, marble, x, topY, tableZ, 6));
  add(box(1.42, 0.008, 0.012, gilt, x, topY - 0.034, Z(z - 0.244)));

  // 三片式法式镜：中央高拱镜，两侧窄翼镜，外圈双层金色线脚。
  const archShape = (w, h) => {
    const shape = new THREE.Shape();
    shape.moveTo(-w / 2, -h / 2);
    shape.lineTo(-w / 2, h * 0.18);
    shape.quadraticCurveTo(-w / 2, h / 2, 0, h / 2);
    shape.quadraticCurveTo(w / 2, h / 2, w / 2, h * 0.18);
    shape.lineTo(w / 2, -h / 2);
    shape.closePath();
    return new THREE.ShapeGeometry(shape, 32);
  };
  const mirrorY = y + 1.39;
  for (const [dx, w, h] of [[0, 0.48, 0.98], [-0.39, 0.22, 0.72], [0.39, 0.22, 0.72]]) {
    const frame = new THREE.Mesh(archShape(w + 0.045, h + 0.045), gilt);
    frame.position.set(x + dx, mirrorY, backZ);
    add(frame);
    const inset = new THREE.Mesh(archShape(w, h), glass);
    inset.position.set(x + dx, mirrorY, backZ + 0.008);
    inset.castShadow = false;
    add(inset);
  }
  // 镜顶花饰与两侧烛台式壁灯。
  const crest = new THREE.Mesh(getSphereGeometry(0.075, 24, 16), gilt);
  crest.scale.set(1.25, 0.72, 0.28);
  crest.position.set(x, mirrorY + 0.515, backZ + 0.012);
  add(crest);
  for (const dx of [-0.57, 0.57]) {
    add(roundedBox(0.055, 0.22, 0.045, 0.02, gilt, x + dx, mirrorY + 0.02, backZ + 0.02, 5));
    const bulb = new THREE.Mesh(getSphereGeometry(0.027, 16, 12), materials.light);
    bulb.position.set(x + dx, mirrorY + 0.035, backZ + 0.052);
    add(bulb);
  }

  // 克制的香水瓶与首饰盒，全部落在原台面范围内。
  add(roundedBox(0.19, 0.018, 0.13, 0.02, gilt, x - 0.49, topY + 0.042, Z(z - 0.03), 5));
  add(roundedBox(0.16, 0.012, 0.105, 0.016, ivory, x - 0.49, topY + 0.054, Z(z - 0.03), 5));
  const perfume = new THREE.Mesh(getCylinderGeometry(0.024, 0.03, 0.09, 20), glass);
  perfume.position.set(x - 0.5, topY + 0.105, Z(z - 0.03));
  add(perfume);
  add(cylinder(0.015, 0.025, gilt, x - 0.5, topY + 0.16, Z(z - 0.03), 16));
  add(roundedBox(0.11, 0.075, 0.09, 0.018, ivoryShade, x - 0.18, topY + 0.047, Z(z - 0.03), 5));

  // 原中心位置、占地尺寸不变的法式圆凳：弧形腿、软包与金色滚边。
  add(new THREE.Mesh(getCylinderGeometry(0.205, 0.19, 0.12, 48), ivory));
  vanity.children[vanity.children.length - 1].position.set(x, y + 0.47, stoolWorldZ);
  const seat = new THREE.Mesh(getTorusGeometry(0.192, 0.012, 10, 48), gilt);
  seat.rotation.x = Math.PI / 2;
  seat.position.set(x, y + 0.535, stoolWorldZ);
  add(seat);
  add(new THREE.Mesh(getCylinderGeometry(0.19, 0.19, 0.025, 48), ivoryShade)).position.set(x, y + 0.535, stoolWorldZ);
  for (const [lx, lz] of [[-0.14, -0.12], [0.14, -0.12], [-0.14, 0.12], [0.14, 0.12]]) {
    const legX = x + lx;
    const legZ = Z(stoolZ + lz);
    add(taperedLeg([legX, y + 0.01, legZ], [legX - lx * 0.12, y + 0.43, legZ - lz * 0.12], 0.022, 0.014, ivory, 14));
    add(cylinder(0.022, 0.035, gilt, legX, y + 0.02, legZ, 14));
  }
  return vanity;
}

// 家具可拾取注册：每件家具一个唯一 tag，供 main.js 射线拾取 + 详情面板。
const FURNITURE_INDEX = [];
let FURNITURE_SEQ = 0;
const _box = new THREE.Box3();
// 动画/交互标记：带任一标记的节点必须保留独立身份，不参与静态合并。
const ANIMATION_FLAGS = ['update', 'openingMotion', 'openLeafMotion', 'interactiveFan', 'rotor'];
function hasAnimationFlag(node) {
  return ANIMATION_FLAGS.some((key) => node.userData[key]);
}
// 组内静态合并：把同一件家具内材质与阴影/渲染设置相同的直属子网格合并为单个网格，
// 降低主 pass 与阴影 pass 的 draw call。拾取不受影响：射线仍命中合并网格，
// findFurniturePiece 沿父级回溯到 tag 组；隐藏/分离/线框均按 piece 粒度操作，同样不受影响。
// 排除：带 tag 的子件、tagbox、hideWhenRoofVisible、材质数组、不可见网格、带子节点的网格；
// 组自身带动画标记时整组跳过。仅合并直属子网格，子组内部结构保持原样。
function mergeStaticMeshes(group) {
  if (hasAnimationFlag(group)) return group;
  const buckets = new Map();
  for (const child of group.children) {
    if (!child.isMesh || child.children.length) continue;
    const ud = child.userData;
    if (ud.tag || ud.tagbox || ud.hideWhenRoofVisible) continue;
    if (hasAnimationFlag(child)) continue;
    if (Array.isArray(child.material) || !child.visible) continue;
    const geometry = child.geometry;
    // mergeGeometries 要求属性集合与索引情况完全一致，不一致者跳过（避免运行期报错）。
    const attrKeys = Object.keys(geometry.attributes).sort().join(',');
    const key = `${child.material.uuid}|${child.castShadow}|${child.receiveShadow}`
      + `|${child.renderOrder}|${attrKeys}|${geometry.index ? 1 : 0}`;
    let bucket = buckets.get(key);
    if (!bucket) { bucket = []; buckets.set(key, bucket); }
    bucket.push(child);
  }
  const inv = new THREE.Matrix4();
  for (const bucket of buckets.values()) {
    if (bucket.length < 2) continue;
    inv.copy(group.matrixWorld).invert();
    const geometries = bucket.map((mesh) => {
      // 必须克隆：原几何可能是几何缓存中的共享实例，不能就地烘焙变换。
      const geo = mesh.geometry.clone();
      geo.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, mesh.matrixWorld));
      return geo;
    });
    const merged = mergeGeometries(geometries, false);
    for (const geo of geometries) geo.dispose();
    if (!merged) continue; // 合并失败则保留原网格
    const mesh = new THREE.Mesh(merged, bucket[0].material);
    mesh.castShadow = bucket[0].castShadow;
    mesh.receiveShadow = bucket[0].receiveShadow;
    mesh.renderOrder = bucket[0].renderOrder;
    mesh.userData.mergedStatic = true;
    // 保留外墙 facade 标记：cladding.js 装修拾取与 main.js 漫游碰撞都依赖 userData.facade，
    // 合并后必须转移到合并网格上，否则外墙无法被装修选中。
    const facadeSource = bucket.find((item) => item.userData.facade);
    if (facadeSource) mesh.userData.facade = facadeSource.userData.facade;
    for (const original of bucket) group.remove(original);
    group.add(mesh);
  }
  return group;
}
function registerPiece(group, tag) {
  if (!group || !tag) return group;
  FURNITURE_SEQ += 1;
  const info = Object.assign({}, tag, { category: tag.category || 'other', name: tag.name });
  group.updateWorldMatrix(true, true);
  mergeStaticMeshes(group);
  _box.setFromObject(group);
  const size = _box.getSize(new THREE.Vector3());
  const center = _box.getCenter(new THREE.Vector3());
  group.userData.tag = Object.assign({ id: `F${String(FURNITURE_SEQ).padStart(2, '0')}` }, info, {
    size: { w: size.x, h: size.y, d: size.z },
    center: { x: center.x, y: center.y, z: center.z },
    // 复制被拾取网格的材质，高亮时改自发光色不会污染共享材质。
    cloneMaterials: () => {
      group.traverse((object) => {
        if (object.isMesh && !object.userData._matCloned && !object.userData.tagbox) {
          object.material = object.material.clone();
          object.userData._matCloned = true;
        }
      });
    },
  });
  FURNITURE_INDEX.push(group);
  return group;
}
function tagPiece(piece, info) {
  return registerPiece(piece, { ...info, category: info.category || 'furniture' });
}

// 建筑构件（门窗等，由 house.js 生成）复用同一套拾取与详情面板。
export function registerBuildingPiece(piece, info) {
  return registerPiece(piece, { ...info, category: info.category || 'other' });
}
// 组合件（向传入 group 内部添加多个子件的 createXxx）：包一层带 tag 的子组承载整件家具。
function makePiece(parent, build, info) {
  const piece = new THREE.Group();
  piece.name = info.name;
  parent.add(piece);
  build(piece);
  return registerPiece(piece, { ...info, category: info.category || 'furniture' });
}
// 不可见拾取盒：为没有独立子组的部件（散点几何/组合中的子区域）提供精确拾取包围盒。
// material.visible=false 让渲染器直接跳过（省掉每帧透明 pass 的绘制与排序）；
// Mesh.raycast 不检查 material.visible，射线拾取不受影响。
const tagboxMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, visible: false });
function tagbox(group, cx, cy, cz, w, h, d) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), tagboxMat);
  m.position.set(cx, cy, cz);
  m.renderOrder = -1;
  m.userData.tagbox = true;
  m.castShadow = false;
  m.receiveShadow = false;
  group.add(m);
  return group;
}
export function getFurnitureIndex() {
  return FURNITURE_INDEX;
}
// 程序化木地板贴图：还原升级前的 canvas 木纹（8 板条 + 随机纹理 + 接缝），不使用图像贴图。
// 世界空间 UV 为 0.5 次/米，repeat(2,2) 即 1 贴/米，512px 8 板条 → 板宽约 12.5cm。
function createWoodFloorTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const context = canvas.getContext('2d');
  const plankColors = ['#9a826b', '#a08a72', '#927a64', '#a58d73', '#988069', '#9f866c', '#947c65', '#a18970'];
  let seed = 733;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let plank = 0; plank < 8; plank += 1) {
    const x = plank * 64;
    context.fillStyle = plankColors[plank];
    context.fillRect(x, 0, 64, 512);
    for (let i = 0; i < 65; i += 1) {
      const gx = x + random() * 64;
      const drift = (random() - 0.5) * 12;
      context.beginPath();
      context.moveTo(gx, -10);
      context.bezierCurveTo(gx + drift, 150, gx - drift, 340, gx + drift * 0.3, 522);
      context.strokeStyle = random() > 0.45 ? '#5c4938' : '#c6b094';
      context.globalAlpha = 0.035 + random() * 0.075;
      context.lineWidth = 0.4 + random() * 1.1;
      context.stroke();
    }
    context.globalAlpha = 0.42;
    context.fillStyle = '#4b3b2e';
    context.fillRect(x, 0, 1, 512);
    for (let joint = 0; joint < 3; joint += 1) {
      const y = (joint * 197 + plank * 71) % 512;
      context.fillRect(x, y, 64, 1);
    }
  }
  context.globalAlpha = 1;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  texture.anisotropy = getTextureAnisotropy();
  return texture;
}

function interiorMaterials(base) {
  // 地板还原为升级前的程序化木纹：canvas 颜色图 + 同图 bump，不使用任何图像贴图；
  // 一/二层楼板、楼梯踏步与平台共用此材质。
  const floor = new THREE.MeshStandardMaterial({
    color: 0xffffff, roughness: 0.68, envMapIntensity: 0.85,
  });
  floor.map = createWoodFloorTexture();
  floor.bumpMap = floor.map;
  floor.bumpScale = 0.004;
  // 大理石程序化贴图（石灰纹 + 云斑）
  const marbleCanvas = document.createElement('canvas');
  marbleCanvas.width = 512; marbleCanvas.height = 512;
  const mc = marbleCanvas.getContext('2d');
  mc.fillStyle = '#f2f0ec'; mc.fillRect(0, 0, 512, 512);
  let mseed = 137;
  const mrnd = () => { mseed = (mseed * 16807) % 2147483647; return (mseed - 1) / 2147483646; };
  for (let i = 0; i < 38; i += 1) {
    const ox = mrnd() * 512, oy = mrnd() * 512;
    const dx = (mrnd() - 0.5) * 280, dy = (mrnd() - 0.5) * 280;
    const a = 0.015 + mrnd() * 0.04;
    mc.strokeStyle = mrnd() > 0.6 ? '#b8b0a4' : (mrnd() > 0.5 ? '#8c8478' : '#cfc8bc');
    mc.globalAlpha = a;
    mc.lineWidth = 0.8 + mrnd() * 5;
    mc.beginPath();
    mc.moveTo(ox, oy);
    mc.bezierCurveTo(ox + dx * 0.3, oy + dy * 0.3, ox + dx * 0.7, oy - dy * 0.2, ox + dx, oy + dy);
    mc.stroke();
  }
  mc.globalAlpha = 1;
  for (let i = 0; i < 60; i += 1) {
    mc.fillStyle = '#e8e5e0';
    mc.globalAlpha = 0.04 + mrnd() * 0.06;
    mc.beginPath();
    mc.ellipse(mrnd() * 512, mrnd() * 512, 4 + mrnd() * 18, 3 + mrnd() * 12, mrnd() * 3.14, 0, 6.28);
    mc.fill();
  }
  mc.globalAlpha = 1;
  const marbleTex = new THREE.CanvasTexture(marbleCanvas);
  marbleTex.colorSpace = THREE.SRGBColorSpace;
  marbleTex.wrapS = marbleTex.wrapT = THREE.RepeatWrapping;
  marbleTex.repeat.set(2, 2);
  marbleTex.anisotropy = getTextureAnisotropy();
  const marble = new THREE.MeshPhysicalMaterial({
    map: marbleTex, color: 0xf5f3ef,
    roughness: 0.18, metalness: 0.02,
    clearcoat: 0.55, clearcoatRoughness: 0.2,
    envMapIntensity: 1.2,
    bumpMap: marbleTex, bumpScale: 0.001,
  });

  const tile = createPBRMaterial('concrete_floor_03', {
    repeat: [4, 4], color: 0xdce2df, normalScale: 0.4, roughness: 0.82,
  });
  const fabric = new THREE.MeshPhysicalMaterial({
    color: 0xc9c1b2, roughness: 0.94, sheen: 0.55, sheenRoughness: 0.6,
    sheenColor: new THREE.Color(0xfff7e8),
  });
  applySurfaceDetail(fabric, { normalScale: 0.35, rough: true, repeat: [3, 3] });
  const fabricDark = new THREE.MeshPhysicalMaterial({
    color: 0x6f7d7b, roughness: 0.92, sheen: 0.6, sheenRoughness: 0.55,
    sheenColor: new THREE.Color(0xdfe8e4),
  });
  applySurfaceDetail(fabricDark, { normalScale: 0.35, rough: true, repeat: [3, 3] });
  const linen = new THREE.MeshPhysicalMaterial({
    color: 0xeee9df, roughness: 0.97, sheen: 0.45, sheenRoughness: 0.7,
    sheenColor: new THREE.Color(0xffffff),
  });
  applySurfaceDetail(linen, { normalScale: 0.3, rough: true, repeat: [3, 3] });
  const leather = new THREE.MeshPhysicalMaterial({
    color: 0x806b54, roughness: 0.58, clearcoat: 0.4, clearcoatRoughness: 0.5,
  });
  applySurfaceDetail(leather, { normalScale: 0.25, rough: true, repeat: [2, 2] });
  const metal = new THREE.MeshStandardMaterial({ color: 0xaeb7b8, roughness: 0.22, metalness: 0.9 });
  applySurfaceDetail(metal, { rough: true, repeat: [2, 2] });
  const black = new THREE.MeshStandardMaterial({ color: 0x202628, roughness: 0.32, metalness: 0.35 });
  applySurfaceDetail(black, { normalScale: 0.15, rough: true, repeat: [2, 2] });
  const white = new THREE.MeshPhysicalMaterial({
    color: 0xf3f2ed, roughness: 0.5, clearcoat: 0.6, clearcoatRoughness: 0.28,
  });
  applySurfaceDetail(white, { normalScale: 0.12, rough: true, repeat: [2, 2] });
  const green = new THREE.MeshStandardMaterial({ color: 0x315e50, roughness: 0.85 });
  applySurfaceDetail(green, { grunge: 1, normalScale: 0.3, rough: true, repeat: [2, 2] });
  return {
    ...base,
    floor,
    marble,
    tile,
    fabric,
    fabricDark,
    linen,
    leather,
    metal,
    black,
    white,
    green,
    light: new THREE.MeshStandardMaterial({ color: 0xfff3d8, emissive: 0xffd99a, emissiveIntensity: 0.42 }),
  };
}

function floorRect(group, material, x1, x2, z1, z2, y, foundationMaterial = null) {
  // 楼板/地面：世界空间 UV（uvScale 0.5），程序化木纹贴图 repeat(2,2) 即 1 贴/米。
  const geometry = getBoxGeometryWorldUV(x2 - x1, u(14), z2 - z1, 0.5);
  const mesh = new THREE.Mesh(geometry, foundationMaterial
    ? [foundationMaterial, foundationMaterial, material, foundationMaterial, foundationMaterial, foundationMaterial]
    : material);
  mesh.position.set((x1 + x2) / 2, y - u(7), Z((z1 + z2) / 2));
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);

  if (foundationMaterial) {
    const top = y - u(14);
    const bottom = Math.min(-u(45), top - u(14));
    group.add(box(
      x2 - x1, top - bottom, z2 - z1, foundationMaterial,
      (x1 + x2) / 2, (top + bottom) / 2, Z((z1 + z2) / 2),
    ));
  }
}

function addFloorSlabs(group, materials, y, options = {}) {
  const {
    stairOpening = false, bathroomDrop = false, serviceRoom = false, foundation = false,
    northAnteroom = false, northAnteroomFrom = u(1100),
  } = options;
  const add = (material, x1, x2, z1, z2, floorY = y) => floorRect(
    group, material, x1, x2, z1, z2, floorY, foundation ? materials.plinth : null,
  );

  // 室内楼板收至外墙中线，避免板侧与外墙外表面共面而透出、闪面。
  add(materials.floor, X[2], X[4], ZA.A, ZA.C);
  add(materials.floor, X[3], X[4], ZA.C, ZA.E);
  add(bathroomDrop ? materials.tile : materials.floor,
    X[1], X[3], ZA.C, ZA.E, bathroomDrop ? y - u(40) : y);
  add(materials.floor, X[1], X[3], ZA.E, ZA.F);
  add(materials.floor, X[3], X[4], ZA.E, ZA.F);
  add(materials.floor, X[2], X[4], ZA.F, ZA.G);
  add(materials.floor, X[4], u(800), ZA.A, u(442));
  add(materials.floor, X[4], X[7], u(442), u(922));
  // 客厅南墙外延至 z2920；门前阳台石材地面随阳台整体在 house.js 登记，此处只铺室内部分。
  add(materials.floor, X[7], X[8], u(292), u(922));
  // 一层 x5220~7120 / planZ 11000~13120 是第二间降板 400 卫生间，不能再铺普通木地板。
  // 二层同一房间的南墙在 z10840（page-3），降板砖面自该处起铺，北侧小过厅保持木地板。
  add(materials.floor, X[4], X[5], u(922), northAnteroom ? northAnteroomFrom : ZA.G);
  if (northAnteroom) add(materials.tile, X[4], X[5], northAnteroomFrom, ZA.G, y - u(40));
  add(bathroomDrop ? materials.tile : materials.floor,
    X[4], X[5], ZA.G, ZA.H, bathroomDrop ? y - u(40) : y);
  if (stairOpening) {
    add(materials.floor, X[5], u(982), u(1312), ZA.H);
  } else {
    add(materials.floor, X[5], u(982), u(922), ZA.H);
  }
  // x9820~13120 为露天天井，任何楼层均不得封楼板。
  add(serviceRoom ? materials.tile : materials.floor,
    X[7], X[8], u(922), ZA.H, serviceRoom ? y - u(5) : y);
}

function createSofa(materials, x, planZ, floorY, rotation = 0, width = 2.5, seats = 3) {
  const group = new THREE.Group();
  group.add(roundedBox(width, 0.24, 0.9, 0.035, materials.fabricDark, 0, 0.28, 0, 4));
  group.add(roundedBox(width, 0.65, 0.2, 0.05, materials.fabricDark, 0, 0.66, -0.38, 4));
  group.add(roundedBox(0.18, 0.52, 0.9, 0.055, materials.fabricDark, -width / 2 + 0.09, 0.49, 0, 4));
  group.add(roundedBox(0.18, 0.52, 0.9, 0.055, materials.fabricDark, width / 2 - 0.09, 0.49, 0, 4));
  // 扶手滚边与靠背顶线
  for (const px of [-width / 2 + 0.09, width / 2 - 0.09]) {
    group.add(roundedBox(0.2, 0.04, 0.92, 0.018, materials.leather, px, 0.77, 0, 3));
  }
  group.add(roundedBox(width, 0.05, 0.23, 0.02, materials.leather, 0, 1.0, -0.38, 3));
  const cushionWidth = (width - 0.42) / seats;
  for (let i = 0; i < seats; i += 1) {
    const px = -width / 2 + 0.21 + cushionWidth * (i + 0.5);
    group.add(roundedBox(cushionWidth - 0.025, 0.14, 0.65, 0.05, materials.fabric, px, 0.47, 0.06, 4));
    const back = roundedBox(cushionWidth - 0.04, 0.42, 0.15, 0.06, materials.fabric, px, 0.75, -0.28, 4);
    back.rotation.x = -0.12;
    group.add(back);
  }
  // 两端皮革抱枕
  for (const sign of [-1, 1]) {
    const pillow = roundedBox(0.3, 0.3, 0.11, 0.04, materials.leather, sign * (width / 2 - 0.36), 0.7, -0.14, 4);
    pillow.rotation.z = sign * 0.18;
    group.add(pillow);
  }
  for (const px of [-width / 2 + 0.16, width / 2 - 0.16]) {
    for (const pz of [-0.3, 0.3]) {
      group.add(taperedLeg([px, 0.01, pz], [px, 0.16, pz], 0.02, 0.025, materials.dark, 14));
    }
  }
  group.position.set(x, floorY, Z(planZ));
  group.rotation.y = rotation;
  return group;
}

function createChair(materials, x, planZ, floorY, rotation = 0) {
  const group = new THREE.Group();
  group.add(roundedBox(0.52, 0.1, 0.52, 0.012, materials.wood, 0, 0.48, 0, 3));
  // 软包坐垫与座面下牙板
  group.add(roundedBox(0.46, 0.05, 0.46, 0.016, materials.fabric, 0, 0.552, 0, 4));
  for (const px of [-0.21, 0.21]) {
    group.add(roundedBox(0.025, 0.06, 0.44, 0.008, materials.wood, px, 0.4, 0, 2));
  }
  // 靠背：立柱、横枨与软包芯
  for (const px of [-0.21, 0.21]) {
    group.add(roundedBox(0.05, 0.62, 0.05, 0.015, materials.wood, px, 0.79, -0.23, 3));
  }
  group.add(roundedBox(0.42, 0.06, 0.06, 0.018, materials.wood, 0, 1.06, -0.23, 3));
  group.add(roundedBox(0.42, 0.34, 0.05, 0.016, materials.fabric, 0, 0.84, -0.185, 4));
  group.add(roundedBox(0.52, 0.58, 0.07, 0.014, materials.wood, 0, 0.78, -0.235, 3));
  for (const px of [-0.21, 0.21]) {
    for (const pz of [-0.2, 0.2]) {
      group.add(taperedLeg([px, 0.005, pz], [px, 0.43, pz], 0.019, 0.026, materials.wood, 14));
    }
    group.add(taperedLeg([px, 0.13, -0.2], [px, 0.13, 0.2], 0.012, 0.012, materials.wood, 12));
  }
  group.position.set(x, floorY, Z(planZ));
  group.rotation.y = rotation;
  return group;
}

// 八仙桌配套餐椅：按 0.8 倍常规尺寸直接建模（座高 384、背高 872），不走整体缩放。
function createDiningChair(materials, x, planZ, floorY, rotation = 0) {
  const group = new THREE.Group();
  const ivory = new THREE.MeshStandardMaterial({ color: 0xeee5d6, roughness: 0.36 });
  const fabric = new THREE.MeshStandardMaterial({ color: 0xd9cbb9, roughness: 0.78 });
  const gilt = new THREE.MeshStandardMaterial({ color: 0xb99a62, roughness: 0.25, metalness: 0.78 });
  // 法式弧形椅背、软包靠垫与滚边。
  group.add(roundedBox(0.416, 0.08, 0.416, 0.025, ivory, 0, 0.384, 0, 5));
  group.add(roundedBox(0.37, 0.055, 0.37, 0.035, fabric, 0, 0.447, 0, 6));
  group.add(roundedBox(0.34, 0.47, 0.075, 0.035, ivory, 0, 0.63, -0.17, 6));
  group.add(roundedBox(0.29, 0.37, 0.025, 0.025, fabric, 0, 0.66, -0.212, 6));
  group.add(roundedBox(0.38, 0.045, 0.08, 0.025, ivory, 0, 0.87, -0.17, 6));
  const backCrest = new THREE.Mesh(getSphereGeometry(0.045, 18, 12), gilt);
  backCrest.scale.set(1.6, 0.55, 0.3);
  backCrest.position.set(0, 0.87, -0.22);
  group.add(backCrest);
  // 四条微外张的弧形椅腿与黄铜脚套。
  for (const [px, pz] of [[-0.15, -0.15], [0.15, -0.15], [-0.15, 0.15], [0.15, 0.15]]) {
    group.add(taperedLeg([px, 0.012, pz], [px * 0.86, 0.37, pz * 0.86], 0.018, 0.026, ivory, 16));
    group.add(cylinder(0.02, 0.04, gilt, px, 0.02, pz, 14));
  }
  // 椅背边框细金线和坐垫滚边。
  const pipePts = [
    [-0.178, 0.478, -0.178], [0.178, 0.478, -0.178], [0.178, 0.478, 0.178], [-0.178, 0.478, 0.178],
  ].map((p) => new THREE.Vector3(...p));
  group.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pipePts, true), 48, 0.004, 8, true), gilt));
  group.position.set(x, floorY, Z(planZ));
  group.rotation.y = rotation;
  return group;
}

function createFineWoodMaterials(base, palette = {}) {
  const {
    textureBase = '#6b4b38',
    wood = 0xd9cfc5,
    darkWood = 0xa8998b,
    raisedWood = 0xdfd5cb,
    doorWood = 0xc4b6a8,
    roughness = 0.46,
    clearcoat = 0.12,
  } = palette;
  const grainCanvas = document.createElement('canvas');
  grainCanvas.width = 512;
  grainCanvas.height = 512;
  const grainContext = grainCanvas.getContext('2d');
  grainContext.fillStyle = textureBase;
  grainContext.fillRect(0, 0, 512, 512);
  let seed = 417;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  // 木纹只留极淡的丝理，避免大条纹抢戏。
  for (let i = 0; i < 520; i += 1) {
    const gx = random() * 512;
    const drift = (random() - 0.5) * 26;
    grainContext.beginPath();
    grainContext.moveTo(gx, -16);
    grainContext.bezierCurveTo(gx + drift, 130, gx - drift * 0.6, 340, gx + drift * 0.25, 528);
    grainContext.strokeStyle = random() > 0.5 ? '#2a1c13' : '#a9886c';
    grainContext.globalAlpha = 0.012 + random() * 0.035;
    grainContext.lineWidth = 0.35 + random() * 1.4;
    grainContext.stroke();
  }
  for (let i = 0; i < 22; i += 1) {
    const gx = random() * 512;
    const drift = (random() - 0.5) * 60;
    grainContext.beginPath();
    grainContext.moveTo(gx, -20);
    grainContext.bezierCurveTo(gx + drift, 140, gx - drift * 0.5, 360, gx + drift * 0.2, 532);
    grainContext.strokeStyle = i % 3 === 0 ? '#a9886c' : '#33231a';
    grainContext.globalAlpha = 0.014 + random() * 0.026;
    grainContext.lineWidth = 1.5 + random() * 4;
    grainContext.stroke();
  }
  for (let i = 0; i < 120; i += 1) {
    const gx = random() * 512;
    const gy = random() * 512;
    grainContext.beginPath();
    grainContext.moveTo(gx, gy);
    grainContext.lineTo(gx + (random() - 0.5) * 2, gy + 3 + random() * 12);
    grainContext.strokeStyle = '#1d130d';
    grainContext.globalAlpha = 0.025 + random() * 0.045;
    grainContext.lineWidth = 0.45 + random() * 0.7;
    grainContext.stroke();
  }
  grainContext.globalAlpha = 1;
  const grainTexture = new THREE.CanvasTexture(grainCanvas);
  grainTexture.colorSpace = THREE.SRGBColorSpace;
  grainTexture.wrapS = grainTexture.wrapT = THREE.RepeatWrapping;
  grainTexture.repeat.set(1.5, 1);
  grainTexture.anisotropy = base.wood.map.anisotropy;
  const makeWood = (color, materialRoughness, vertical = false) => {
    const material = new THREE.MeshPhysicalMaterial({
      color,
      map: grainTexture,
      normalMap: base.wood.normalMap,
      normalScale: new THREE.Vector2(0.14, 0.14),
      roughnessMap: base.wood.roughnessMap,
      roughness: materialRoughness,
      metalness: 0,
      envMapIntensity: 0.9,
      clearcoat,
      clearcoatRoughness: 0.52,
      bumpMap: grainTexture,
      bumpScale: 0.005,
    });
    if (vertical) {
      material.map = grainTexture.clone();
      material.map.center.set(0.5, 0.5);
      material.map.rotation = Math.PI / 2;
      material.map.repeat.set(1, 1.5);
      material.bumpMap = material.map;
    }
    return material;
  };
  return {
    wood: makeWood(wood, roughness),
    darkWood: makeWood(darkWood, roughness + 0.06),
    raisedWood: makeWood(raisedWood, roughness - 0.04, true),
    doorWood: makeWood(doorWood, roughness + 0.02, true),
  };
}

// 太师椅：硬木方座、束腰牙板、管脚枨、高屏风靠背、出头搭脑与两侧扶手。
// 局部朝向与 createChair 一致（靠背在 −z，正面朝 +z），旋转参数可直接沿用。
function createTaishiChair(materials, x, planZ, floorY, rotation = 0) {
  // 太师椅按图纸配套小尺寸直接建模（约为常规圈椅的 70%：座高 336、背高 714），不走整体缩放。
  const group = new THREE.Group();
  const wood = materials.wood;
  const darkWood = materials.darkWood || materials.dark;
  const raisedWood = materials.raisedWood || wood;
  const seatY = 0.336;
  const roundTube = (points, radius, material = wood, segments = 56, radial = 16) => {
    const curve = new THREE.CatmullRomCurve3(points.map((point) => new THREE.Vector3(...point)));
    return new THREE.Mesh(new THREE.TubeGeometry(curve, segments, radius, radial, false), material);
  };

  // 座面随马蹄形扶手收成圆角：前缘平直、左右削角、后缘起弧，与连续圈背衔接。
  const seatOutline = (inset = 1) => {
    const halfWidth = 0.224 * inset;
    const front = -0.203 * inset;
    const side = 0.112 * inset;
    const back = 0.224 * inset;
    const backHalf = 0.098 * inset;
    const outline = new THREE.Shape();
    outline.moveTo(-halfWidth, front);
    outline.lineTo(halfWidth, front);
    outline.lineTo(halfWidth, side);
    outline.quadraticCurveTo(halfWidth, back, backHalf, back);
    outline.lineTo(-backHalf, back);
    outline.quadraticCurveTo(-halfWidth, back, -halfWidth, side);
    outline.closePath();
    return outline;
  };
  const seat = new THREE.Mesh(new THREE.ExtrudeGeometry(seatOutline(), {
    depth: 0.049, bevelEnabled: true, bevelSize: 0.0035, bevelThickness: 0.0035,
    bevelSegments: 3, curveSegments: 28,
  }), wood);
  seat.rotation.x = -Math.PI / 2;
  seat.position.y = seatY - 0.0245;
  seat.castShadow = true;
  seat.receiveShadow = true;
  group.add(seat);
  const seatInset = new THREE.Mesh(new THREE.ExtrudeGeometry(seatOutline(0.92), {
    depth: 0.008, bevelEnabled: true, bevelSize: 0.003, bevelThickness: 0.002,
    bevelSegments: 3, curveSegments: 28,
  }), raisedWood);
  seatInset.rotation.x = -Math.PI / 2;
  seatInset.position.y = seatY + 0.028;
  group.add(seatInset);
  group.add(roundedBox(0.392, 0.049, 0.018, 0.006, darkWood, 0, seatY - 0.05, -0.175));
  group.add(roundedBox(0.413, 0.049, 0.018, 0.006, darkWood, 0, seatY - 0.05, 0.186));
  for (const px of [-0.2, 0.2]) {
    group.add(roundedBox(0.018, 0.049, 0.35, 0.006, darkWood, px, seatY - 0.05, 0));
  }

  // 四腿改圆材收分并轻微外撇，管脚枨同样用圆料，触感更接近手工硬木圈椅。
  for (const side of [-1, 1]) {
    for (const front of [-1, 1]) {
      group.add(taperedLeg(
        [side * 0.21, 0.02, front * 0.182],
        [side * 0.2, seatY - 0.021, front * 0.165], 0.024, 0.02, wood, 20,
      ));
    }
    group.add(taperedLeg(
      [side * 0.2, 0.105, -0.168], [side * 0.2, 0.105, 0.168], 0.008, 0.008, darkWood, 14,
    ));
  }
  group.add(taperedLeg([-0.2, 0.119, 0.168], [0.2, 0.119, 0.168], 0.011, 0.011, wood, 16));
  group.add(taperedLeg([-0.2, 0.091, -0.168], [0.2, 0.091, -0.168], 0.009, 0.009, darkWood, 14));
  group.add(roundTube([
    [-0.175, seatY - 0.042, 0.2], [-0.105, seatY - 0.091, 0.2],
    [0, seatY - 0.105, 0.2], [0.105, seatY - 0.091, 0.2], [0.175, seatY - 0.042, 0.2],
  ], 0.01, raisedWood, 48));

  // 连续圆形扶手与弯背：平面为 horseshoe，标高由前端 0.56 升至背中 0.714。
  const armPoints = [
    [0.231, 0.56, 0.175], [0.259, 0.588, 0.056], [0.245, 0.63, -0.119],
    [0.175, 0.679, -0.217], [0, 0.714, -0.252], [-0.175, 0.679, -0.217],
    [-0.245, 0.63, -0.119], [-0.259, 0.588, 0.056], [-0.231, 0.56, 0.175],
  ];
  group.add(roundTube(armPoints, 0.024, wood, 96));
  for (const side of [-1, 1]) {
    const endCap = new THREE.Mesh(getSphereGeometry(0.024, 24, 16), wood);
    endCap.position.set(side * 0.231, 0.56, 0.175);
    group.add(endCap);
    group.add(roundTube([
      [side * 0.189, seatY + 0.014, 0.154], [side * 0.21, 0.441, 0.168], [side * 0.231, 0.56, 0.175],
    ], 0.018));
    group.add(roundTube([
      [side * 0.189, seatY + 0.014, -0.14], [side * 0.21, 0.504, -0.161], [side * 0.224, 0.658, -0.175],
    ], 0.019));
    group.add(roundTube([
      [side * 0.203, seatY + 0.021, 0.014], [side * 0.224, 0.469, 0.01], [side * 0.252, 0.602, -0.014],
    ], 0.013, darkWood));
  }

  // S 形独板靠背与浅浮雕，不用原方框、竖棂和铜饰拼背。
  const splatShape = new THREE.Shape();
  splatShape.moveTo(-0.07, 0);
  splatShape.bezierCurveTo(-0.091, 0.084, -0.06, 0.189, -0.084, 0.301);
  splatShape.quadraticCurveTo(0, 0.336, 0.084, 0.301);
  splatShape.bezierCurveTo(0.06, 0.189, 0.091, 0.084, 0.07, 0);
  splatShape.closePath();
  const splat = new THREE.Mesh(new THREE.ExtrudeGeometry(splatShape, {
    depth: 0.018, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.005,
    bevelSegments: 3, curveSegments: 32,
  }), raisedWood);
  splat.position.set(0, seatY + 0.01, -0.172);
  splat.rotation.x = -0.11;
  group.add(splat);
  const backMedallion = new THREE.Mesh(getTorusGeometry(0.039, 0.006, 12, 40), darkWood);
  backMedallion.scale.y = 1.35;
  backMedallion.position.set(0, 0.553, -0.144);
  group.add(backMedallion);

  group.position.set(x, floorY, Z(planZ));
  group.rotation.y = rotation;
  return group;
}

function createDining(materials, group, floorY) {
  // 欧式法式圆餐桌：保留直径约 1.55m、原中心位置、桌高和八把椅子的环绕位置。
  const x = 11.6;
  const z = 5.9;
  const table = new THREE.Group();
  group.add(table);
  const ivory = new THREE.MeshStandardMaterial({ color: 0xeee5d6, roughness: 0.34 });
  const ivoryShadow = new THREE.MeshStandardMaterial({ color: 0xd3c2ad, roughness: 0.42 });
  const gilt = new THREE.MeshStandardMaterial({ color: 0xb99a62, roughness: 0.24, metalness: 0.8 });
  const topStone = new THREE.MeshStandardMaterial({ color: 0xe7dfd3, roughness: 0.25 });
  // 浅色石材圆桌面、倒角边缘与金色细嵌线。
  table.add(cylinder(0.78, 0.08, topStone, x, floorY + 0.765, Z(z), 112));
  const outerRim = new THREE.Mesh(getTorusGeometry(0.758, 0.016, 14, 112), gilt);
  outerRim.rotation.x = Math.PI / 2;
  outerRim.position.set(x, floorY + 0.765, Z(z));
  table.add(outerRim);
  const innerInlay = new THREE.Mesh(getTorusGeometry(0.69, 0.004, 10, 128), gilt);
  innerInlay.rotation.x = Math.PI / 2;
  innerInlay.position.set(x, floorY + 0.807, Z(z));
  table.add(innerInlay);

  // 法式束腰裙边与细密珠边。
  table.add(cylinder(0.69, 0.105, ivoryShadow, x, floorY + 0.675, Z(z), 96));
  const apron = new THREE.Mesh(getTorusGeometry(0.69, 0.012, 10, 96), gilt);
  apron.rotation.x = Math.PI / 2;
  apron.position.set(x, floorY + 0.625, Z(z));
  table.add(apron);
  const bead = new THREE.Mesh(getTorusGeometry(0.704, 0.008, 10, 96), ivory);
  bead.rotation.x = Math.PI / 2;
  bead.position.set(x, floorY + 0.72, Z(z));
  table.add(bead);

  // 中央车制柱脚与四向卷叶式支脚，全部保持桌面原有高度。
  const pedestal = new THREE.Mesh(new THREE.LatheGeometry([
    [0.17, 0.04], [0.23, 0.075], [0.22, 0.12], [0.16, 0.17],
    [0.125, 0.24], [0.14, 0.31], [0.12, 0.39], [0.15, 0.48],
    [0.19, 0.56], [0.21, 0.63], [0.19, 0.70], [0.17, 0.73],
  ].map(([radius, yy]) => new THREE.Vector2(radius, yy)), 72), ivory);
  pedestal.position.set(x, floorY, Z(z));
  pedestal.castShadow = true;
  pedestal.receiveShadow = true;
  table.add(pedestal);
  for (const [radius, yy] of [[0.15, 0.2], [0.13, 0.41], [0.19, 0.69]]) {
    const collar = new THREE.Mesh(getTorusGeometry(radius, 0.006, 10, 56), gilt);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(x, floorY + yy, Z(z));
    table.add(collar);
  }
  for (let i = 0; i < 4; i += 1) {
    const a = i * Math.PI / 2 + Math.PI / 4;
    const footX = x + Math.sin(a) * 0.31;
    const footZ = Z(z + Math.cos(a) * 0.31);
    table.add(taperedLeg([x + Math.sin(a) * 0.13, floorY + 0.36, Z(z + Math.cos(a) * 0.13)],
      [footX, floorY + 0.035, footZ], 0.065, 0.038, ivory, 20));
    const foot = new THREE.Mesh(getSphereGeometry(0.075, 20, 12), gilt);
    foot.scale.set(1.15, 0.42, 0.72);
    foot.position.set(footX, floorY + 0.055, footZ);
    table.add(foot);
  }

  // 玻璃转盘保留原直径和高度，增加细黄铜包边。
  table.add(cylinder(0.42, 0.018, materials.glass, x, floorY + 0.845, Z(z), 72));
  const susanRim = new THREE.Mesh(getTorusGeometry(0.42, 0.006, 8, 72), gilt);
  susanRim.rotation.x = Math.PI / 2;
  susanRim.position.set(x, floorY + 0.854, Z(z));
  table.add(susanRim);
  table.add(cylinder(0.055, 0.13, materials.white, x, floorY + 0.925, Z(z), 32));
  table.add(cylinder(0.035, 0.03, materials.white, x, floorY + 1.005, Z(z), 32));
  for (const [dx, dz, lean] of [[0.03, 0.01, 0.2], [-0.04, -0.03, -0.25], [0.01, -0.05, 0.1]]) {
    const stem = new THREE.Mesh(getCylinderGeometry(0.004, 0.006, 0.22, 8), materials.dark);
    stem.position.set(x + dx, floorY + 1.12, Z(z + dz));
    stem.rotation.z = lean;
    table.add(stem);
    const bud = new THREE.Mesh(getSphereGeometry(0.018, 12, 10), materials.white);
    bud.position.set(x + dx + Math.sin(lean) * 0.11, floorY + 1.24, Z(z + dz));
    table.add(bud);
  }
  tagPiece(table, {
    name: '堂屋 · 八仙圆桌', room: '堂屋', floor: '一层',
    material: '细木圆桌 / 玻璃转盘', desc: '堂屋中心八仙圆桌，独脚柱石座，转盘上供白瓷瓶。',
  });
  // 八把餐椅：每把独立成件，面心而放。
  const chairSides = ['北', '东北', '东', '东南', '南', '西南', '西', '西北'];
  for (let i = 0; i < 8; i += 1) {
    const angle = i * Math.PI / 4;
    const dx = Math.sin(angle);
    const dz = Math.cos(angle);
    group.add(tagPiece(createDiningChair(materials, x + dx * 1.1, z + dz * 1.1, floorY, -angle), {
      name: `堂屋 · 圆桌餐椅 ${chairSides[i]}（${i + 1}号）`, room: '堂屋', floor: '一层',
      material: '细木椅 / 软包座面', desc: '八仙圆桌围合的第 ' + (i + 1) + ' 把餐椅，面心而放。',
    }));
  }
  // 八只白瓷茶盏：每只独立成件，置圆桌转盘外侧。
  for (let i = 0; i < 8; i += 1) {
    const angle = i * Math.PI / 4;
    const dx = Math.sin(angle);
    const dz = Math.cos(angle);
    const cup = new THREE.Group();
    cup.add(cylinder(0.13, 0.01, materials.white, 0, 0.833, 0, 40));
    cup.add(cylinder(0.105, 0.005, materials.white, 0, 0.84, 0, 40));
    cup.position.set(x + dx * 0.52, floorY, Z(z + dz * 0.52));
    group.add(tagPiece(cup, {
      name: `堂屋 · 圆桌茶盏 ${chairSides[i]}（${i + 1}号）`, room: '堂屋', floor: '一层',
      material: '白瓷 / 叠盏', desc: '八仙圆桌转盘上的第 ' + (i + 1) + ' 只茶盏。',
    }));
  }
}

function createDiningTable(materials, group, x, planZ, floorY) {
  // 餐厅长桌：长边沿 x（1.6m）、短边沿 planZ（0.8m），南北各两把椅子。
  group.add(box(1.6, 0.08, 0.8, materials.wood, x, floorY + 0.76, Z(planZ)));
  for (const dx of [-0.68, 0.68]) {
    for (const dz of [-0.28, 0.28]) {
      group.add(box(0.06, 0.72, 0.06, materials.dark, x + dx, floorY + 0.36, Z(planZ + dz)));
    }
  }
  for (const dx of [-0.42, 0.42]) {
    group.add(createChair(materials, x + dx, planZ + 0.72, floorY, 0));
    group.add(createChair(materials, x + dx, planZ - 0.72, floorY, Math.PI));
    for (const dz of [-0.2, 0.2]) {
      group.add(cylinder(0.14, 0.016, materials.white, x + dx, floorY + 0.81, Z(planZ + dz), 24));
    }
  }
  // 桌旗与桌腿横枨
  group.add(box(0.3, 0.014, 0.78, materials.fabricDark, x, floorY + 0.82, Z(planZ)));
  for (const dz of [-0.28, 0.28]) {
    group.add(box(1.3, 0.04, 0.035, materials.wood, x, floorY + 0.17, Z(planZ + dz)));
  }
}

function createFireplace(materials, group, x, planZ, floorY) {
  // 参考图款式：黑色钢板燃木炉，1.6×0.867m 大桌面、三面观火玻璃、独立底座与圆烟囱。
  // 整体长边沿东西向摆放，炉口朝南面向沙发区。
  const fp = new THREE.Group();
  const bodyMaterial = new THREE.MeshStandardMaterial({
    color: 0x25292a, roughness: 0.38, metalness: 0.72, envMapIntensity: 0.85,
  });
  const topMaterial = new THREE.MeshStandardMaterial({
    color: 0x403a35, roughness: 0.3, metalness: 0.78, envMapIntensity: 1.0,
  });
  const trimMaterial = new THREE.MeshStandardMaterial({
    color: 0x111415, roughness: 0.28, metalness: 0.82,
  });
  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x9aafb2, roughness: 0.1, metalness: 0.08,
    transparent: true, opacity: 0.2, depthWrite: false,
    clearcoat: 0.7, clearcoatRoughness: 0.12, side: THREE.DoubleSide,
  });
  const flameMaterials = [
    new THREE.MeshStandardMaterial({
      color: 0xffb347, emissive: 0xff7a1e, emissiveIntensity: 2.6, roughness: 1,
    }),
    new THREE.MeshStandardMaterial({
      color: 0xffd98a, emissive: 0xffb347, emissiveIntensity: 3.2, roughness: 1,
    }),
    new THREE.MeshStandardMaterial({
      color: 0xff7a2e, emissive: 0xff5a12, emissiveIntensity: 2.2, roughness: 1,
    }),
  ];
  const emberMaterial = new THREE.MeshStandardMaterial({
    color: 0xff9a3c, emissive: 0xff4f0e, emissiveIntensity: 1.8, roughness: 1,
  });
  const hearthGlowMaterial = new THREE.MeshStandardMaterial({
    color: 0x241a15, roughness: 0.92,
    emissive: 0xff5a12, emissiveIntensity: 0.3,
  });

  // 局部坐标：x 为进深（旋转后对应南北 867），z 为炉体长度（旋转后对应东西 1600）。
  const bodyDepth = 0.62;
  const bodyWidth = 1.36;
  const bodyBottom = 0.13;
  const bodyTop = 0.69;
  const bodyHeight = bodyTop - bodyBottom;
  const frontX = -bodyDepth / 2 - 0.014;

  // 1.48×0.70m 底座与炉体钢板外壳；炉体不使用实心方块，避免挡住观火玻璃。
  fp.add(roundedBox(0.70, 0.13, 1.48, 0.014, bodyMaterial, 0, 0.065, 0, 3));
  fp.add(roundedBox(0.68, 0.018, 1.46, 0.005, trimMaterial, 0, 0.131, 0, 2));
  fp.add(box(bodyDepth, 0.035, bodyWidth, bodyMaterial, 0, bodyBottom + 0.0175, 0));
  fp.add(box(bodyDepth, 0.035, bodyWidth, bodyMaterial, 0, bodyTop - 0.0175, 0));
  fp.add(box(0.024, bodyHeight - 0.04, bodyWidth, bodyMaterial, bodyDepth / 2 - 0.012, (bodyBottom + bodyTop) / 2, 0));
  for (const px of [-bodyDepth / 2 + 0.018, bodyDepth / 2 - 0.018]) {
    for (const pz of [-bodyWidth / 2 + 0.018, bodyWidth / 2 - 0.018]) {
      fp.add(roundedBox(0.036, bodyHeight - 0.04, 0.036, 0.004, bodyMaterial,
        px, (bodyBottom + bodyTop) / 2, pz, 2));
    }
  }

  // 正面观火门：黑钢门框、耐高温玻璃、门轴与竖向拉手，下方为独立接灰抽屉。
  const doorY = 0.425;
  for (const pz of [-0.44, 0.44]) {
    fp.add(roundedBox(0.035, 0.43, 0.035, 0.005, trimMaterial, frontX, doorY, pz, 2));
  }
  for (const py of [0.2275, 0.6225]) {
    fp.add(roundedBox(0.035, 0.035, 0.92, 0.005, trimMaterial, frontX, py, 0, 2));
  }
  const frontGlass = box(0.006, 0.36, 0.85, glassMaterial, frontX + 0.006, doorY, 0);
  frontGlass.castShadow = false;
  frontGlass.receiveShadow = false;
  fp.add(frontGlass);
  // 炉门四角精密铆钉与窄铜线，形成真实的耐热玻璃压框层次。
  for (const pz of [-0.405, 0.405]) {
    for (const py of [0.245, 0.605]) {
      const rivet = new THREE.Mesh(getSphereGeometry(0.008, 10, 8), materials.brass);
      rivet.position.set(frontX - 0.021, py, pz);
      fp.add(rivet);
    }
  }
  fp.add(roundedBox(0.008, 0.006, 0.78, 0.002, materials.brass, frontX - 0.02, 0.655, 0, 2));
  fp.add(roundedBox(0.035, 0.065, 0.92, 0.004, bodyMaterial, frontX, 0.1775, 0, 2));
  const ashHandle = cylinder(0.009, 0.3, trimMaterial, frontX - 0.042, 0.18, 0, 12);
  ashHandle.rotation.x = Math.PI / 2;
  fp.add(ashHandle);
  for (const pz of [-0.11, 0.11]) {
    const mount = cylinder(0.007, 0.035, trimMaterial, frontX - 0.025, 0.18, pz, 10);
    mount.rotation.z = Math.PI / 2;
    fp.add(mount);
  }
  fp.add(cylinder(0.012, 0.15, trimMaterial, frontX - 0.06, 0.43, -0.41, 16));
  for (const py of [0.37, 0.49]) {
    const mount = cylinder(0.008, 0.045, trimMaterial, frontX - 0.038, py, -0.41, 12);
    mount.rotation.z = Math.PI / 2;
    fp.add(mount);
  }
  for (const py of [0.28, 0.57]) {
    fp.add(cylinder(0.014, 0.07, trimMaterial, frontX - 0.012, py, 0.41, 16));
  }

  // 两侧观火窗，黑色压框与正面门保持同一中心高度。
  for (const side of [-1, 1]) {
    const sideZ = side * (bodyWidth / 2 + 0.004);
    const sideGlass = box(0.4, 0.245, 0.006, glassMaterial, -0.01, doorY, sideZ);
    sideGlass.castShadow = false;
    sideGlass.receiveShadow = false;
    fp.add(sideGlass);
    for (const py of [doorY - 0.14, doorY + 0.14]) {
      fp.add(roundedBox(0.47, 0.035, 0.025, 0.004, trimMaterial, -0.01, py, sideZ, 2));
    }
    for (const px of [-0.215, 0.195]) {
      fp.add(roundedBox(0.035, 0.315, 0.025, 0.004, trimMaterial, px, doorY, sideZ, 2));
    }
    fp.add(box(bodyDepth - 0.05, 0.075, 0.024, bodyMaterial, 0, 0.1925, sideZ));
    fp.add(box(bodyDepth - 0.05, 0.065, 0.024, bodyMaterial, 0, 0.6225, sideZ));
  }

  // 炉膛后壁与炉底仅保留薄板，火焰和木柴位于玻璃内侧。
  fp.add(box(0.012, 0.39, 1.25, hearthGlowMaterial, bodyDepth / 2 - 0.03, 0.415, 0));
  fp.add(box(0.5, 0.018, 1.25, hearthGlowMaterial, -0.015, 0.178, 0));
  for (const [lx, ly, lz, length] of [
    [-0.1, 0.225, -0.04, 1.05], [0.08, 0.225, 0.05, 0.95], [-0.02, 0.28, 0.0, 0.78],
  ]) {
    const log = cylinder(0.045, length, materials.wood, lx, ly, lz, 16);
    log.rotation.x = Math.PI / 2;
    fp.add(log);
  }
  const embers = [];
  for (const [ex, ez, size] of [
    [-0.12, -0.5, 0.035], [-0.08, 0.42, 0.04], [0.02, -0.3, 0.038],
    [0.09, 0.33, 0.033], [0.11, -0.06, 0.036], [0.04, 0.12, 0.034],
  ]) {
    const ember = new THREE.Mesh(getSphereGeometry(size, 12, 8), emberMaterial);
    ember.scale.y = 0.5;
    ember.position.set(ex, 0.198, ez);
    fp.add(ember);
    embers.push(ember);
  }
  const flames = [];
  const flameSpecs = [
    [-0.12, -0.5, 0.8, 0.24, 2], [-0.08, -0.28, 1, 0.34, 0],
    [0.0, -0.06, 1.05, 0.4, 1], [0.08, 0.16, 0.95, 0.36, 0],
    [0.12, 0.42, 0.85, 0.3, 1], [-0.04, 0.5, 0.8, 0.26, 2], [0.02, 0.28, 0.9, 0.32, 0],
  ];
  // 以多段 LatheGeometry 生成不规则收尖火舌；外焰与内焰叠层，避免简单圆锥塑料感。
  for (const [fx, fz, flare, flameHeight, tone] of flameSpecs) {
    const radius = 0.075;
    const profile = [
      new THREE.Vector2(0, -flameHeight * 0.5),
      new THREE.Vector2(radius * 0.62, -flameHeight * 0.42),
      new THREE.Vector2(radius, -flameHeight * 0.17),
      new THREE.Vector2(radius * 0.82, flameHeight * 0.08),
      new THREE.Vector2(radius * 0.54, flameHeight * 0.29),
      new THREE.Vector2(radius * 0.22, flameHeight * 0.43),
      new THREE.Vector2(0, flameHeight * 0.5),
    ];
    const flameGeometry = new THREE.LatheGeometry(profile, 18);
    const flame = new THREE.Group();
    const outer = new THREE.Mesh(flameGeometry, flameMaterials[tone]);
    outer.castShadow = false;
    outer.receiveShadow = false;
    const inner = new THREE.Mesh(
      flameGeometry,
      flameMaterials[tone === 2 ? 1 : 2],
    );
    inner.scale.set(0.48, 0.68, 0.48);
    inner.position.y = -flameHeight * 0.025;
    inner.castShadow = false;
    inner.receiveShadow = false;
    flame.add(outer, inner);
    flame.position.set(fx, 0.22 + flameHeight / 2, fz);
    flame.scale.z = flare;
    flame.userData.baseY = 0.22;
    flame.userData.fullHeight = flameHeight;
    fp.add(flame);
    flames.push(flame);
  }

  // 少量火星在炉膛内缓慢升腾，采用独立轻量材质，不产生额外阴影。
  const sparks = [];
  const sparkGeometry = getSphereGeometry(0.005, 6, 5);
  const sparkBaseMaterial = new THREE.MeshBasicMaterial({
    color: 0xffc477, transparent: true, opacity: 0.8,
    blending: THREE.AdditiveBlending, depthWrite: false,
  });
  for (let i = 0; i < 7; i += 1) {
    const spark = new THREE.Mesh(sparkGeometry, sparkBaseMaterial.clone());
    spark.position.set(-0.12 + (i % 4) * 0.075, 0.26 + (i % 3) * 0.04, -0.38 + i * 0.12);
    spark.userData.phase = i * 0.73;
    spark.userData.baseX = spark.position.x;
    spark.castShadow = false;
    spark.receiveShadow = false;
    fp.add(spark);
    sparks.push(spark);
  }
  const fireLight = new THREE.PointLight(0xff8b3d, 1.5, 3.4, 2);
  fireLight.userData.alwaysOn = true;
  fireLight.position.set(-0.08, 0.43, 0);
  fp.add(fireLight);

  fp.userData.update = (t) => {
    flames.forEach((flame, i) => {
      const phase = t * (6.5 + i * 1.45) + i * 1.9;
      flame.scale.x = 0.88 + Math.sin(phase) * 0.14;
      flame.scale.y = 0.82 + Math.sin(phase * 1.35 + 1.1) * 0.2;
      flame.position.y = flame.userData.baseY + flame.userData.fullHeight * flame.scale.y / 2;
      flame.rotation.z = Math.sin(phase * 0.75) * 0.07;
    });
    const flicker = 0.82 + Math.sin(t * 9.3) * 0.09 + Math.sin(t * 23.7 + 2) * 0.05;
    fireLight.intensity = 1.5 * flicker;
    hearthGlowMaterial.emissiveIntensity = 0.24 + flicker * 0.12;
    emberMaterial.emissiveIntensity = 1.55 + Math.sin(t * 5.1) * 0.24 + Math.sin(t * 13.7) * 0.08;
    sparks.forEach((spark) => {
      const phase = (t * 0.42 + spark.userData.phase) % 1;
      spark.position.y = 0.24 + phase * 0.29;
      spark.position.x = spark.userData.baseX + Math.sin(t * 2.1 + spark.userData.phase) * 0.025;
      spark.material.opacity = Math.max(0, Math.sin(phase * Math.PI)) * 0.72;
      spark.scale.setScalar(0.55 + Math.sin(t * 8 + spark.userData.phase) * 0.22);
    });
  };

  // 大桌面总高 73cm：1.6m 长边（东西向）× 0.867m 宽（南北向），桌沿下设置细长护栏。
  fp.add(roundedBox(0.867, 0.04, 1.6, 0.012, topMaterial, 0, 0.71, 0, 3));
  const guardRail = cylinder(0.012, 1.42, trimMaterial, -0.405, 0.665, 0, 16);
  guardRail.rotation.x = Math.PI / 2;
  fp.add(guardRail);
  for (const pz of [-0.6, 0.6]) {
    const support = cylinder(0.01, 0.09, trimMaterial, -0.365, 0.665, pz, 12);
    support.rotation.z = Math.PI / 2;
    fp.add(support);
  }

  // 台面外沿加细窄金属收口，烟管根部设置双层压环。
  for (const side of [-1, 1]) {
    fp.add(roundedBox(0.005, 0.004, 1.42, 0.001, materials.brass, side * 0.424, 0.733, 0, 2));
    fp.add(roundedBox(0.79, 0.004, 0.005, 0.001, materials.brass, 0, 0.733, side * 0.785, 2));
  }

  // 两个圆形炉盘带同心压纹，置于桌面远离烟管的一侧。
  const hotplateAt = (pz, radius) => {
    fp.add(cylinder(radius, 0.006, trimMaterial, -0.12, 0.733, pz, 40));
    for (const ringRadius of [radius * 0.42, radius * 0.7, radius * 0.92]) {
      const ring = new THREE.Mesh(getTorusGeometry(ringRadius, 0.003, 6, 40), topMaterial);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(-0.12, 0.738, pz);
      fp.add(ring);
    }
  };
  hotplateAt(-0.42, 0.14);
  hotplateAt(0.1, 0.115);

  // 114mm 圆烟囱接至一层顶棚下方，不穿二层楼板与屋顶。
  const flueX = 0.22;
  const flueZ = 0.52;
  const ceilingY = FLOOR_2 - u(14);
  const flueHeight = ceilingY - 0.73;
  fp.add(cylinder(0.057, flueHeight, bodyMaterial, flueX, 0.73 + flueHeight / 2, flueZ, 32));
  fp.add(cylinder(0.085, 0.025, trimMaterial, flueX, 0.7425, flueZ, 32));
  fp.add(cylinder(0.082, 0.02, trimMaterial, flueX, ceilingY - 0.01, flueZ, 32));
  const flueCollarLower = new THREE.Mesh(getTorusGeometry(0.066, 0.004, 8, 32), materials.brass);
  flueCollarLower.rotation.x = Math.PI / 2;
  flueCollarLower.position.set(0.22, 0.757, 0.52);
  fp.add(flueCollarLower);
  const flueCollarUpper = new THREE.Mesh(getTorusGeometry(0.063, 0.003, 8, 32), materials.brass);
  flueCollarUpper.rotation.x = Math.PI / 2;
  flueCollarUpper.position.set(0.22, ceilingY - 0.045, 0.52);
  fp.add(flueCollarUpper);

  // 长边沿东西向摆放：整体旋转 90°，炉口朝南面向沙发区；
  // 东端距 E6 内表面 20mm，避免穿墙。
  fp.rotation.y = Math.PI / 2;
  fp.position.set(x, floorY, Z(planZ));
  group.add(fp);
}

function createHallTable(materials, group, x, planZ, floorY) {
  // 堂屋西侧条案按图纸独立摆放（中心 x≈6840 / planZ≈6090，与西墙留约 1.1 m 通道）：
  // 案为浅胡桃哑光，太师椅为深色硬木半哑，各自成一套。
  const fineWood = createFineWoodMaterials(materials, {
    textureBase: '#8a6c51',
    wood: 0xeadfd2,
    darkWood: 0xc2b1a0,
    raisedWood: 0xf1e7db,
    doorWood: 0xd8c8b7,
    roughness: 0.55,
    clearcoat: 0.06,
  });
  const { wood, darkWood, raisedWood } = fineWood;
  const chairMaterials = {
    ...materials,
    ...createFineWoodMaterials(materials, {
      textureBase: '#573c2c',
      wood: 0xe0d6cc,
      darkWood: 0xa89b8e,
      raisedWood: 0xe9e0d7,
      doorWood: 0xcabfb4,
      roughness: 0.38,
      clearcoat: 0.28,
    }),
  };
  // 案面倒圆棱，束腰、边线随形收圆；腿与横枨改圆材收分。
  group.add(roundedBox(0.85, 0.085, 2.35, 0.012, wood, x, floorY + 0.78, Z(planZ), 4));
  group.add(roundedBox(0.8, 0.028, 2.26, 0.008, darkWood, x, floorY + 0.735, Z(planZ)));
  group.add(roundedBox(0.77, 0.018, 2.25, 0.006, raisedWood, x, floorY + 0.831, Z(planZ)));
  for (const dx of [-0.405, 0.405]) {
    group.add(roundedBox(0.018, 0.022, 2.28, 0.006, darkWood, x + dx, floorY + 0.812, Z(planZ)));
    group.add(roundedBox(0.035, 0.12, 2.04, 0.012, darkWood, x + dx * 0.82, floorY + 0.66, Z(planZ)));
    group.add(roundedBox(0.018, 0.018, 1.94, 0.006, raisedWood, x + dx * 0.84, floorY + 0.625, Z(planZ)));
  }
  for (const dz of [-1, 1]) {
    group.add(roundedBox(0.68, 0.12, 0.035, 0.012, darkWood, x, floorY + 0.66, Z(planZ + dz)));
  }
  for (const dx of [-0.32, 0.32]) {
    for (const dz of [-1, 1]) {
      group.add(taperedLeg(
        [x + dx * 1.08, floorY + 0.03, Z(planZ + dz * 1.03)],
        [x + dx * 0.96, floorY + 0.735, Z(planZ + dz * 0.97)], 0.036, 0.028, wood, 20,
      ));
      group.add(taperedLeg(
        [x + dx, floorY + 0.53, Z(planZ + dz * 0.96)],
        [x + dx, floorY + 0.69, Z(planZ + dz * 0.79)], 0.017, 0.017, raisedWood, 12,
      ));
    }
    group.add(taperedLeg(
      [x + dx * 1.08, floorY + 0.17, Z(planZ - 1.02)],
      [x + dx * 1.08, floorY + 0.17, Z(planZ + 1.02)], 0.018, 0.018, wood, 16,
    ));
  }
  for (const dz of [-1, 1]) {
    group.add(taperedLeg(
      [x - 0.346, floorY + 0.17, Z(planZ + dz * 1.02)],
      [x + 0.346, floorY + 0.17, Z(planZ + dz * 1.02)], 0.018, 0.018, wood, 16,
    ));
  }

  // 四把太师椅（70% 小尺寸建模）按图纸「左一右三」布置：东侧三把面西、西侧一把面东。
  for (const dz of [-0.63, 0, 0.63]) {
    group.add(createTaishiChair(chairMaterials, x + 0.76, planZ + dz, floorY, -Math.PI / 2));
  }
  group.add(createTaishiChair(chairMaterials, x - 0.67, planZ, floorY, Math.PI / 2));

  // 案上茶席：按参考图做成黑框竹排茶盘、汝窑青瓷壶、公道杯与六只金口小杯。
  const celadon = new THREE.MeshPhysicalMaterial({
    color: 0xb9c6b1, roughness: 0.17, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 0.9,
  });
  // 未使用 clearcoat/sheen 等 Physical 专属特性：降级为 Standard 省去对应 shader 变体，成像一致。
  const gold = new THREE.MeshStandardMaterial({
    color: 0xc9a86a, metalness: 0.92, roughness: 0.22, envMapIntensity: 1.4,
  });
  const bamboo = new THREE.MeshStandardMaterial({ color: 0xbfa068, roughness: 0.56 });
  const trayFrame = new THREE.MeshStandardMaterial({ color: 0x232322, roughness: 0.46 });
  const darkHandle = new THREE.MeshStandardMaterial({ color: 0x4a3324, roughness: 0.5 });
  const redBead = new THREE.MeshPhysicalMaterial({
    color: 0x7b1f2a, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.2,
  });
  const lathe = (profile, material, segments = 48) => new THREE.Mesh(
    new THREE.LatheGeometry(
      profile.map(([radius, height]) => new THREE.Vector2(radius, height)), segments,
    ), material,
  );
  const tea = new THREE.Group();
  tea.position.set(x, floorY + 0.84, Z(planZ));
  group.add(tea);
  // 托盘：黑色框体 + 竹条排面，长边沿 planZ 直接建好。
  tea.add(roundedBox(0.34, 0.018, 0.5, 0.006, trayFrame, 0, 0.009, 0, 3));
  for (const [w, d, px, pz] of [
    [0.02, 0.5, 0.16, 0], [0.02, 0.5, -0.16, 0],
    [0.3, 0.02, 0, -0.24], [0.3, 0.02, 0, 0.24],
  ]) {
    tea.add(roundedBox(w, 0.022, d, 0.006, trayFrame, px, 0.024, pz));
  }
  for (let i = 0; i < 12; i += 1) {
    tea.add(roundedBox(0.019, 0.007, 0.44, 0.003, bamboo, 0.132 - i * 0.024, 0.028, 0, 2));
  }

  // 青瓷提梁壶：矮鼓腹、金口盖、金丝提梁、红珠壶钮；壶嘴朝南、提梁横跨东西。
  const pot = new THREE.Group();
  pot.position.set(0.03, 0.032, -0.12);
  tea.add(pot);
  pot.add(lathe([
    [0, 0], [0.044, 0], [0.049, 0.004], [0.057, 0.018], [0.062, 0.042],
    [0.057, 0.066], [0.043, 0.086], [0.034, 0.094],
  ], celadon));
  const potLid = new THREE.Mesh(
    getSphereGeometry(0.035, 36, 14, 0, Math.PI * 2, 0, Math.PI / 2), celadon,
  );
  potLid.scale.y = 0.5;
  potLid.position.y = 0.094;
  pot.add(potLid);
  const lidRing = new THREE.Mesh(getTorusGeometry(0.0345, 0.0012, 6, 36), gold);
  lidRing.rotation.x = Math.PI / 2;
  lidRing.position.y = 0.096;
  pot.add(lidRing);
  pot.add(cylinder(0.004, 0.007, gold, 0, 0.106, 0, 14));
  const knobBead = new THREE.Mesh(getSphereGeometry(0.0075, 18, 12), redBead);
  knobBead.position.y = 0.115;
  pot.add(knobBead);
  pot.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.03, -0.05), new THREE.Vector3(0, 0.04, -0.072),
    new THREE.Vector3(0, 0.058, -0.09),
  ]), 24, 0.0085, 10, false), celadon));
  pot.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.062, 0.058), new THREE.Vector3(0, 0.135, 0.05),
    new THREE.Vector3(0, 0.168, 0), new THREE.Vector3(0, 0.135, -0.05),
    new THREE.Vector3(0, 0.062, -0.058),
  ]), 48, 0.0024, 8, false), gold));

  // 公道杯：青瓷小斗，配深色木把。
  const fair = new THREE.Group();
  fair.position.set(-0.095, 0.032, -0.055);
  tea.add(fair);
  fair.add(lathe([
    [0, 0], [0.026, 0], [0.03, 0.004], [0.036, 0.02],
    [0.038, 0.04], [0.033, 0.052], [0.031, 0.056],
  ], celadon));
  const fairRing = new THREE.Mesh(getTorusGeometry(0.0315, 0.0011, 6, 32), gold);
  fairRing.rotation.x = Math.PI / 2;
  fairRing.position.y = 0.057;
  fair.add(fairRing);
  fair.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.048, -0.034), new THREE.Vector3(0, 0.046, -0.054),
    new THREE.Vector3(0, 0.028, -0.058), new THREE.Vector3(0, 0.018, -0.038),
  ]), 24, 0.005, 8, false), darkHandle));

  // 六只薄胎小杯，杯沿描金。
  const cupProfile = [
    [0, 0], [0.013, 0], [0.017, 0.002], [0.022, 0.007], [0.026, 0.018],
    [0.0275, 0.028], [0.025, 0.029], [0.0235, 0.019], [0.02, 0.009], [0, 0.007],
  ];
  for (const [cx, cz] of [
    [0.08, -0.08], [0.08, 0.03], [0.08, 0.14],
    [-0.03, -0.08], [-0.03, 0.03], [-0.03, 0.14],
  ]) {
    const cup = lathe(cupProfile, celadon, 40);
    cup.position.set(cx, 0.032, cz);
    tea.add(cup);
    const rim = new THREE.Mesh(getTorusGeometry(0.0268, 0.0011, 6, 32), gold);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(cx, 0.0605, cz);
    tea.add(rim);
  }

  // 北端盆景：按参考图做成深灰蓝长方浅盆、粗壮扭曲老干与层叠白花；盆长边顺 planZ。
  const bonsai = new THREE.Group();
  bonsai.position.set(x, floorY + 0.84, Z(planZ + 0.82));
  group.add(bonsai);
  const potMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x454e54, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.4,
  });
  bonsai.add(roundedBox(0.24, 0.07, 0.34, 0.012, potMaterial, 0, 0.043, 0, 3));
  bonsai.add(roundedBox(0.262, 0.016, 0.362, 0.006, potMaterial, 0, 0.084, 0, 3));
  for (const [fx, fz] of [[-0.09, -0.13], [-0.09, 0.13], [0.09, -0.13], [0.09, 0.13]]) {
    bonsai.add(roundedBox(0.052, 0.016, 0.052, 0.006, potMaterial, fx, 0.008, fz, 2));
  }
  const mossMaterial = new THREE.MeshStandardMaterial({ color: 0x50663a, roughness: 0.96 });
  bonsai.add(roundedBox(0.22, 0.016, 0.318, 0.005, mossMaterial, 0, 0.081, 0, 3));
  for (const [mx, mz, size] of [[-0.05, -0.09, 0.04], [0.05, 0.08, 0.034], [-0.07, 0.02, 0.03]]) {
    const mound = new THREE.Mesh(getSphereGeometry(size, 14, 10), mossMaterial);
    mound.scale.y = 0.35;
    mound.position.set(mx, 0.088, mz);
    bonsai.add(mound);
  }
  const bark = new THREE.MeshStandardMaterial({ color: 0x4a3a2e, roughness: 0.92 });
  const branch = (points, radius, segments = 28) => new THREE.Mesh(
    new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(points.map((point) => new THREE.Vector3(...point))),
      segments, radius, 12, false,
    ), bark,
  );
  // 主干粗壮、三折上行，自根至梢分四段收分。
  const trunkPath = [
    [0, 0.095, 0.015], [-0.008, 0.15, 0.0], [0, 0.198, 0.032],
    [-0.008, 0.252, 0.004], [0, 0.303, -0.018], [-0.004, 0.358, 0.01],
  ];
  bonsai.add(branch(trunkPath.slice(0, 3), 0.032, 40));
  bonsai.add(branch(trunkPath.slice(2, 5), 0.021, 36));
  bonsai.add(branch(trunkPath.slice(4), 0.013, 28));
  bonsai.add(branch([[-0.004, 0.165, 0], [-0.02, 0.196, -0.075], [-0.022, 0.234, -0.118]], 0.012, 28));
  bonsai.add(branch([[0, 0.205, 0.031], [0, 0.232, 0.09], [0, 0.26, 0.124]], 0.011, 28));
  bonsai.add(branch([[-0.008, 0.252, 0.004], [0.03, 0.288, -0.052], [0.046, 0.306, -0.066]], 0.0085, 24));
  bonsai.add(branch([[-0.008, 0.252, 0.004], [-0.05, 0.278, 0.05], [-0.06, 0.294, 0.062]], 0.0085, 24));
  bonsai.add(branch([[0, 0.303, -0.018], [0, 0.34, 0.022]], 0.0072, 16));
  let leafSeed = 233;
  const leafRandom = () => {
    leafSeed = (leafSeed * 16807) % 2147483647;
    return (leafSeed - 1) / 2147483646;
  };
  const blossomMaterials = [
    new THREE.MeshStandardMaterial({ color: 0xf3f2ec, roughness: 0.92, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0xe7eae1, roughness: 0.92, flatShading: true }),
  ];
  const foliageMaterial = new THREE.MeshStandardMaterial({
    color: 0x7f9663, roughness: 0.9, flatShading: true,
  });
  // 每一片花云由多颗小球堆成扁平的层片，边缘再点几簇嫩叶。
  const blossomPad = (cx, cy, cz, rx, rz, count) => {
    for (let i = 0; i < count; i += 1) {
      const angle = leafRandom() * Math.PI * 2;
      const distance = Math.sqrt(leafRandom());
      const size = 0.021 + leafRandom() * 0.017;
      const bloom = new THREE.Mesh(
        new THREE.IcosahedronGeometry(size, 1), blossomMaterials[i % 2],
      );
      bloom.position.set(
        cx + Math.cos(angle) * rx * distance,
        cy + (leafRandom() - 0.5) * 0.026,
        cz + Math.sin(angle) * rz * distance,
      );
      bloom.scale.set(1, 0.7, 1);
      bloom.castShadow = true;
      bonsai.add(bloom);
    }
  };
  blossomPad(-0.022, 0.246, -0.12, 0.056, 0.078, 10);
  blossomPad(0.0, 0.272, 0.122, 0.058, 0.072, 10);
  blossomPad(0.0, 0.362, 0.0, 0.07, 0.086, 13);
  blossomPad(0.048, 0.312, -0.062, 0.05, 0.062, 8);
  blossomPad(-0.062, 0.3, 0.058, 0.05, 0.06, 8);
  blossomPad(-0.05, 0.246, -0.018, 0.046, 0.052, 7);
  for (const [gx, gy, gz] of [
    [-0.032, 0.246, -0.168], [-0.014, 0.276, 0.17], [-0.078, 0.338, 0.03],
    [0.028, 0.332, -0.104], [0.036, 0.238, 0.07], [-0.088, 0.288, -0.02],
  ]) {
    const sprout = new THREE.Mesh(new THREE.IcosahedronGeometry(0.026, 1), foliageMaterial);
    sprout.position.set(gx, gy, gz);
    sprout.scale.y = 0.62;
    sprout.castShadow = true;
    bonsai.add(sprout);
  }
  const stoneMaterial = new THREE.MeshStandardMaterial({
    color: 0x8b8b84, roughness: 0.9, flatShading: true,
  });
  for (const [sx, sz, size] of [[-0.06, 0.12, 0.024], [-0.045, -0.115, 0.02]]) {
    const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(size, 0), stoneMaterial);
    stone.position.set(sx, 0.091, sz);
    stone.rotation.set(sx * 7, sz * 9, sx * 3);
    bonsai.add(stone);
  }
}

// 堂屋西墙茶叶与茶具陈列架（博古架）：下柜收纳茶叶，上部错落开格陈列
// 青瓷壶、盖碗、茶杯、茶叶罐与茶饼；木作用浅胡桃，与西侧条案同色系。
function createTeaShelf(materials, group, x, planZ, floorY) {
  const fineWood = createFineWoodMaterials(materials, {
    textureBase: '#8a6c51',
    wood: 0xeadfd2,
    darkWood: 0xc2b1a0,
    raisedWood: 0xf1e7db,
    doorWood: 0xd8c8b7,
    roughness: 0.55,
    clearcoat: 0.06,
  });
  const { wood, darkWood, raisedWood } = fineWood;
  const shelf = new THREE.Group();
  shelf.position.set(x, floorY, Z(planZ));
  group.add(shelf);

  const D = 0.32;        // 进深（东西）
  const L = 2.0;         // 长度（南北）
  const BASE_H = 0.405;  // 下柜台面标高
  const TOP_Y = 2.0;     // 立框顶标高

  // 下柜：踢脚、柜体、台面与四扇对开门（铜拉手）
  shelf.add(box(D - 0.03, 0.06, L - 0.03, darkWood, 0, 0.03, 0));
  shelf.add(roundedBox(D, 0.32, L, 0.008, wood, 0, 0.22, 0, 3));
  shelf.add(roundedBox(D + 0.03, 0.025, L + 0.03, 0.006, darkWood, 0, BASE_H - 0.0125, 0, 2));
  for (const dz of [-0.75, -0.25, 0.25, 0.75]) {
    shelf.add(roundedBox(0.012, 0.28, 0.46, 0.004, raisedWood, D / 2 + 0.005, 0.22, dz, 2));
    shelf.add(cylinder(0.011, 0.03, materials.brass, D / 2 + 0.02, 0.22, dz + 0.17, 12));
  }

  // 立框：两侧板、背板、顶帽
  for (const dz of [-(L / 2 - 0.014), L / 2 - 0.014]) {
    shelf.add(roundedBox(D, TOP_Y - BASE_H, 0.028, 0.006, wood, 0, (BASE_H + TOP_Y) / 2, dz, 3));
  }
  shelf.add(box(0.016, TOP_Y - BASE_H, L - 0.056, raisedWood, -D / 2 + 0.008, (BASE_H + TOP_Y) / 2, 0));
  shelf.add(roundedBox(D + 0.05, 0.045, L + 0.05, 0.008, darkWood, 0, TOP_Y + 0.0225, 0, 3));

  // 四层搁板与竖向分隔（部分隔板只占一段，形成博古架的错落格子）
  const shelfYs = [0.72, 1.06, 1.40, 1.72];
  for (const sy of shelfYs) {
    shelf.add(roundedBox(D - 0.02, 0.022, L - 0.05, 0.004, wood, 0, sy, 0, 2));
  }
  for (const dz of [-0.5, 0, 0.5]) {
    shelf.add(roundedBox(D - 0.03, TOP_Y - BASE_H - 0.02, 0.026, 0.005, wood,
      0, (BASE_H + TOP_Y) / 2, dz, 2));
  }
  for (const [dz, y1, y2] of [
    [-0.25, BASE_H, 0.72], [0.25, 1.06, 1.40], [-0.75, 1.40, 1.72], [0.75, 0.72, 1.06],
  ]) {
    shelf.add(roundedBox(D - 0.03, y2 - y1, 0.024, 0.005, wood, 0, (y1 + y2) / 2, dz, 2));
  }

  // 茶器材质
  const celadon = new THREE.MeshPhysicalMaterial({
    color: 0xb9c6b1, roughness: 0.17, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 0.9,
  });
  const celadonDeep = new THREE.MeshPhysicalMaterial({
    color: 0x8fa38c, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 0.9,
  });
  const clay = new THREE.MeshStandardMaterial({ color: 0x4a3a2e, roughness: 0.62 });
  const paper = new THREE.MeshStandardMaterial({ color: 0xe7dfd0, roughness: 0.92 });
  // 未使用 clearcoat/sheen 等 Physical 专属特性：降级为 Standard 省去对应 shader 变体，成像一致。
  const gold = new THREE.MeshStandardMaterial({
    color: 0xc9a86a, metalness: 0.92, roughness: 0.22, envMapIntensity: 1.4,
  });
  const labelMat = new THREE.MeshStandardMaterial({ color: 0xf2ece0, roughness: 0.95 });

  // 茶叶罐：鼓腹筒身 + 铜盖 + 正面纸签
  const canister = (z, y, material, r = 0.042, h = 0.13) => {
    const g = new THREE.Group();
    g.position.set(0.01, y, z);
    shelf.add(g);
    g.add(cylinder(r, h, material, 0, h / 2, 0, 20));
    g.add(cylinder(r * 0.98, 0.012, material, 0, h - 0.004, 0, 20));
    g.add(cylinder(r * 1.04, 0.014, gold, 0, h + 0.011, 0, 20));
    g.add(cylinder(0.008, 0.012, gold, 0, h + 0.024, 0, 10));
    g.add(box(0.002, 0.05, 0.036, labelMat, r + 0.001, h * 0.52, 0));
  };
  // 小茶杯：外撇薄壁杯 + 金口
  const cup = (z, y, material = celadon) => {
    const body = new THREE.Mesh(getCylinderGeometry(0.027, 0.019, 0.038, 20), material);
    body.position.set(0.01, y + 0.019, z);
    shelf.add(body);
    const rim = new THREE.Mesh(getTorusGeometry(0.0268, 0.0011, 6, 24), gold);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(0.01, y + 0.038, z);
    shelf.add(rim);
  };
  // 青瓷壶：扁鼓腹 + 铜盖钮 + 短流 + 提梁
  const teapot = (z, y, r = 0.062) => {
    const g = new THREE.Group();
    g.position.set(0.01, y, z);
    shelf.add(g);
    const body = new THREE.Mesh(getSphereGeometry(r, 24, 16), celadon);
    body.scale.y = 0.76;
    body.position.y = r * 0.76;
    body.castShadow = true;
    g.add(body);
    g.add(cylinder(r * 0.52, 0.011, celadon, 0, r * 1.52 - 0.004, 0, 20));
    g.add(cylinder(0.007, 0.014, gold, 0, r * 1.52 + 0.006, 0, 12));
    const spout = cylinder(0.008, 0.07, celadon, r * 0.92, r * 0.9, 0, 10);
    spout.rotation.z = -Math.PI / 3.2;
    g.add(spout);
    const bail = new THREE.Mesh(getTorusGeometry(r * 0.72, 0.0035, 8, 24, Math.PI), gold);
    bail.position.y = r * 1.5;
    g.add(bail);
  };
  // 盖碗：碗身 + 拱盖 + 盖钮
  const gaiwan = (z, y) => {
    const g = new THREE.Group();
    g.position.set(0.01, y, z);
    shelf.add(g);
    const bowl = new THREE.Mesh(getCylinderGeometry(0.052, 0.032, 0.05, 20), celadon);
    bowl.position.y = 0.025;
    g.add(bowl);
    const lid = new THREE.Mesh(getSphereGeometry(0.05, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), celadonDeep);
    lid.scale.y = 0.42;
    lid.position.y = 0.05;
    g.add(lid);
    g.add(cylinder(0.009, 0.018, celadonDeep, 0, 0.085, 0, 12));
  };
  // 茶饼：纸包圆饼 + 红绳十字
  const teaCake = (z, y, n = 1) => {
    for (let i = 0; i < n; i += 1) {
      const cake = cylinder(0.055, 0.024, paper, 0.01, y + 0.012 + i * 0.026, z, 24);
      shelf.add(cake);
      shelf.add(box(0.112, 0.003, 0.008, new THREE.MeshStandardMaterial({ color: 0x8f2f2f, roughness: 0.8 }),
        0.01, y + 0.024 + i * 0.026, z));
    }
  };
  // 茶盘 + 壶 + 杯
  const tray = (z, y) => {
    shelf.add(roundedBox(0.2, 0.012, 0.16, 0.004, darkWood, 0.01, y + 0.006, z, 2));
    teapot(z, y + 0.012, 0.05);
    cup(z - 0.062, y + 0.012);
    cup(z + 0.062, y + 0.012);
  };
  const teaBox = (z, y, w = 0.1, h = 0.12) => {
    shelf.add(roundedBox(0.13, h, w, 0.004, raisedWood, 0.005, y + h / 2, z, 2));
    shelf.add(box(0.002, 0.05, w * 0.6, labelMat, 0.071, y + h * 0.55, z));
    shelf.add(cylinder(0.009, 0.02, gold, 0.02, y + h + 0.008, z, 12));
  };

  // 第一层（下柜台面）
  canister(-0.85, BASE_H, clay);
  canister(-0.72, BASE_H, celadon);
  canister(-0.6, BASE_H, clay);
  teaCake(-0.15, BASE_H, 3);
  tray(0.25, BASE_H);
  cup(0.62, BASE_H); cup(0.72, BASE_H); cup(0.82, BASE_H);
  // 第二层
  canister(-0.72, 0.7325, celadon);
  canister(-0.58, 0.7325, clay);
  teaCake(-0.2, 0.7325, 2);
  teapot(0.3, 0.7325);
  cup(0.68, 0.7325); cup(0.78, 0.7325);
  // 第三层
  gaiwan(-0.75, 1.0725);
  canister(0.13, 1.0725, clay);
  canister(0.4, 1.0725, celadon);
  cup(0.72, 1.0725);
  // 第四层
  teaBox(-0.9, 1.4125);
  teaBox(-0.6, 1.4125);
  teapot(0.3, 1.4125, 0.055);
  cup(0.75, 1.4125);
  // 第五层（顶层）
  canister(-0.3, 1.7325, celadon);
  canister(-0.16, 1.7325, clay);
  teaCake(0.3, 1.7325, 1);
  cup(0.72, 1.7325); cup(0.82, 1.7325);
}

function createHallRug(group, x, planZ, floorY) {
  // 堂屋神案前的地毯：米灰底色、细密织纹与双道边框，参考图中的浅色满铺效果。
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const context = canvas.getContext('2d');
  context.fillStyle = '#9a8d7b';
  context.fillRect(0, 0, 512, 512);
  let seed = 733;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 9000; i += 1) {
    context.fillStyle = random() > 0.5 ? 'rgba(255, 248, 234, 0.07)' : 'rgba(62, 54, 42, 0.07)';
    context.fillRect(random() * 512, random() * 512, 1.3, 1.3);
  }
  for (let column = 0; column < 512; column += 3) {
    context.fillStyle = column % 6 === 0 ? 'rgba(255, 250, 240, 0.05)' : 'rgba(58, 50, 40, 0.04)';
    context.fillRect(column, 0, 1, 512);
  }
  context.strokeStyle = '#776b59';
  context.lineWidth = 34;
  context.strokeRect(34, 34, 444, 444);
  context.strokeStyle = '#615645';
  context.lineWidth = 3;
  context.strokeRect(60, 60, 392, 392);
  context.strokeStyle = 'rgba(104, 93, 77, 0.7)';
  context.lineWidth = 10;
  context.strokeRect(80, 80, 352, 352);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = getTextureAnisotropy();
  const rug = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 0.012, 3.4),
    new THREE.MeshStandardMaterial({ map: texture, roughness: 0.97 }),
  );
  rug.position.set(x, floorY + 0.006, Z(planZ));
  rug.receiveShadow = true;
  group.add(rug);
}

function createFloorPine(materials, x, planZ, floorY) {
  // 神案东侧的松树盆景：石质圆盆、盘旋老干与层层松云。
  const pine = new THREE.Group();
  const stone = new THREE.MeshPhysicalMaterial({
    color: 0x79786f, roughness: 0.55, clearcoat: 0.18, clearcoatRoughness: 0.5,
  });
  const pot = new THREE.Mesh(getCylinderGeometry(0.235, 0.195, 0.32, 48), stone);
  pot.position.y = 0.16;
  pot.castShadow = true;
  pot.receiveShadow = true;
  pine.add(pot);
  const potRim = new THREE.Mesh(getCylinderGeometry(0.248, 0.242, 0.028, 48), stone);
  potRim.position.y = 0.334;
  pine.add(potRim);
  const soil = new THREE.Mesh(
    getCylinderGeometry(0.222, 0.214, 0.02, 40),
    new THREE.MeshStandardMaterial({ color: 0x3b2e24, roughness: 0.96 }),
  );
  soil.position.y = 0.348;
  pine.add(soil);
  const moss = new THREE.MeshStandardMaterial({ color: 0x55703f, roughness: 0.95 });
  for (const [mx, mz, size] of [[-0.1, 0.05, 0.05], [0.08, -0.06, 0.045], [0.02, 0.1, 0.038]]) {
    const patch = new THREE.Mesh(getSphereGeometry(size, 14, 10), moss);
    patch.scale.y = 0.3;
    patch.position.set(mx, 0.356, mz);
    pine.add(patch);
  }
  const bark = new THREE.MeshStandardMaterial({ color: 0x4f3f2e, roughness: 0.93 });
  const branch = (points, radius, segments = 32) => new THREE.Mesh(
    new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(points.map((point) => new THREE.Vector3(...point))),
      segments, radius, 12, false,
    ), bark,
  );
  const trunkPath = [
    [0.02, 0.35, 0], [0.055, 0.52, 0.02], [0.01, 0.7, -0.01],
    [-0.055, 0.88, 0.01], [-0.02, 1.06, 0], [0.045, 1.2, 0.01], [0.02, 1.32, 0],
  ];
  pine.add(branch(trunkPath.slice(0, 4), 0.048, 40));
  pine.add(branch(trunkPath.slice(2, 6), 0.032, 40));
  pine.add(branch(trunkPath.slice(4), 0.02, 32));
  pine.add(branch([[0.055, 0.52, 0.02], [0.15, 0.58, 0.03], [0.24, 0.64, 0.02]], 0.017, 28));
  pine.add(branch([[0.01, 0.7, -0.01], [-0.13, 0.76, -0.02], [-0.22, 0.82, -0.01]], 0.015, 28));
  pine.add(branch([[-0.055, 0.88, 0.01], [0.1, 0.92, 0.02], [0.21, 0.96, 0.01]], 0.014, 28));
  pine.add(branch([[-0.02, 1.06, 0], [-0.14, 1.1, 0.01], [-0.2, 1.14, 0]], 0.012, 26));
  pine.add(branch([[0.045, 1.2, 0.01], [0.14, 1.24, 0], [0.18, 1.28, 0]], 0.011, 24));
  pine.add(branch([[0.02, 1.32, 0], [-0.04, 1.38, 0.01]], 0.009, 20));
  const needles = [
    new THREE.MeshStandardMaterial({ color: 0x3b5334, roughness: 0.93, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0x496440, roughness: 0.93, flatShading: true }),
  ];
  const pad = (px, py, pz, size, tone) => {
    for (let index = 0; index < 6; index += 1) {
      const blob = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 1), needles[tone]);
      const angle = index * 1.1 + px * 5;
      blob.position.set(
        px + Math.cos(angle) * size * 0.52,
        py + ((index % 3) - 1) * size * 0.17,
        pz + Math.sin(angle) * size * 0.44,
      );
      blob.scale.set(size * 0.7, size * 0.34, size * 0.6);
      blob.castShadow = true;
      pine.add(blob);
    }
  };
  pad(0.25, 0.64, 0.02, 0.15, 0);
  pad(-0.23, 0.8, -0.01, 0.14, 1);
  pad(0.08, 0.85, 0.06, 0.1, 0);
  pad(0.22, 0.96, 0.01, 0.14, 0);
  pad(-0.19, 1.1, 0.01, 0.13, 1);
  pad(-0.02, 1.14, -0.06, 0.1, 0);
  pad(0.19, 1.24, 0, 0.12, 0);
  pad(0.02, 1.38, 0.01, 0.12, 1);
  pad(-0.08, 1.3, 0.06, 0.1, 0);
  pad(0.03, 1.48, -0.01, 0.09, 1);
  pine.position.set(x, floorY, Z(planZ));
  return pine;
}

function createAltar(materials, group, x, planZ, floorY) {
  // 堂屋北墙神案：翘头长案、五抽屉、两侧雕花柜与前置方桌，正面朝南、正对南侧大门。
  // 案身原作按 3.18 m 案面构图，这里沿 x 整体压缩到 2.15 m，避免宽度超过 2.7 m 的楼梯间。
  const CASE_WIDTH = 2.15;
  const CASE_SOURCE_WIDTH = 3.18;
  // 进深按 0.42 m 重做：以最深的案面（0.68）为基准做 z 向压缩，保持案背贴墙位置不变。
  const CASE_DEPTH = 0.42;
  const CASE_SOURCE_DEPTH = 0.68;
  const altar = new THREE.Group();
  // 神案按参考图取深红胡桃色，缎面清漆；与堂屋条案、太师椅分属三种木作。
  const { wood, darkWood, raisedWood, doorWood } = createFineWoodMaterials(materials, {
    textureBase: '#6a4633',
    wood: 0xdccfc4,
    darkWood: 0xaa9a8c,
    raisedWood: 0xe6dacf,
    doorWood: 0xcdbbab,
    roughness: 0.44,
    clearcoat: 0.22,
  });
  const brass = new THREE.MeshPhysicalMaterial({
    color: 0xc5a365, metalness: 0.88, roughness: 0.24, envMapIntensity: 1.5,
    clearcoat: 0.18, clearcoatRoughness: 0.22,
  });
  // 未使用 Physical 专属特性：降级为 Standard，成像一致。
  const bronze = new THREE.MeshStandardMaterial({
    color: 0x665037, metalness: 0.82, roughness: 0.34, envMapIntensity: 1.25,
  });
  const ceramic = new THREE.MeshPhysicalMaterial({
    color: 0xe8dfcd, roughness: 0.18, clearcoat: 0.85, clearcoatRoughness: 0.12,
  });
  const leafMaterial = new THREE.MeshStandardMaterial({ color: 0x98452d, roughness: 0.76 });
  const leafGeometry = getSphereGeometry(1, 10, 6);
  const tube = (points, radius = 0.008, material = raisedWood) => {
    const curve = new THREE.CatmullRomCurve3(points.map((point) => new THREE.Vector3(...point)));
    return new THREE.Mesh(new THREE.TubeGeometry(curve, 20, radius, 7, false), material);
  };
  const leaf = (lx, ly, lz, angle, material = raisedWood, scale = 1) => {
    const mesh = new THREE.Mesh(leafGeometry, material);
    mesh.scale.set(0.032 * scale, 0.014 * scale, 0.007 * scale);
    mesh.position.set(lx, ly, lz);
    mesh.rotation.z = angle;
    return mesh;
  };
  const beveledPanel = (width, height, depth, material, px, py, pz) => {
    const radius = 0.012;
    const shape = new THREE.Shape();
    shape.moveTo(-width / 2 + radius, -height / 2);
    shape.lineTo(width / 2 - radius, -height / 2);
    shape.quadraticCurveTo(width / 2, -height / 2, width / 2, -height / 2 + radius);
    shape.lineTo(width / 2, height / 2 - radius);
    shape.quadraticCurveTo(width / 2, height / 2, width / 2 - radius, height / 2);
    shape.lineTo(-width / 2 + radius, height / 2);
    shape.quadraticCurveTo(-width / 2, height / 2, -width / 2, height / 2 - radius);
    shape.lineTo(-width / 2, -height / 2 + radius);
    shape.quadraticCurveTo(-width / 2, -height / 2, -width / 2 + radius, -height / 2);
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth, steps: 1, bevelEnabled: true, bevelSegments: 2,
      bevelSize: 0.006, bevelThickness: 0.005, curveSegments: 3,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(px, py, pz);
    return mesh;
  };

  // 长案两侧为落地柜，中部留空；案背距北墙内表面 40mm。
  for (const side of [-1, 1]) {
    const cx = side * 1.15;
    altar.add(box(0.7, 0.82, 0.58, wood, cx, 0.5, 0));
    altar.add(box(0.76, 0.07, 0.63, darkWood, cx, 0.1, 0));
    for (const dx of [-0.27, 0.27]) {
      for (const dz of [-0.23, 0.23]) {
        altar.add(box(0.075, 0.14, 0.075, darkWood, cx + dx, 0.07, dz));
      }
    }
    // 柜门采用竖纹芯板、双道斜面线脚与花瓶卷草浮雕，近看也有明暗层次。
    altar.add(box(0.56, 0.65, 0.025, darkWood, cx, 0.5, 0.302));
    altar.add(beveledPanel(0.48, 0.57, 0.018, doorWood, cx, 0.5, 0.315));
    for (const dx of [-0.21, 0.21]) {
      altar.add(box(0.022, 0.52, 0.02, raisedWood, cx + dx, 0.5, 0.346));
    }
    for (const y of [0.25, 0.75]) {
      altar.add(box(0.44, 0.022, 0.02, raisedWood, cx, y, 0.346));
    }
    const vaseShape = new THREE.Shape();
    vaseShape.moveTo(-0.035, 0.06);
    vaseShape.bezierCurveTo(-0.032, 0.025, -0.065, 0.005, -0.058, -0.035);
    vaseShape.quadraticCurveTo(0, -0.075, 0.058, -0.035);
    vaseShape.bezierCurveTo(0.065, 0.005, 0.032, 0.025, 0.035, 0.06);
    vaseShape.closePath();
    const vaseRelief = new THREE.Mesh(new THREE.ExtrudeGeometry(vaseShape, {
      depth: 0.009, bevelEnabled: true, bevelSize: 0.003, bevelThickness: 0.003, bevelSegments: 2,
    }), raisedWood);
    vaseRelief.position.set(cx, 0.39, 0.342);
    altar.add(vaseRelief);
    for (const direction of [-1, 0, 1]) {
      const tipX = cx + direction * 0.09;
      const tipY = direction === 0 ? 0.7 : 0.65;
      altar.add(tube([
        [cx, 0.43, 0.351], [cx + direction * 0.025, 0.53, 0.351],
        [cx + direction * 0.065, 0.59, 0.351], [tipX, tipY, 0.351],
      ], 0.006));
      altar.add(leaf(cx + direction * 0.045 - 0.025, 0.55, 0.354, 0.65));
      altar.add(leaf(cx + direction * 0.065 + 0.025, 0.59, 0.354, -0.55));
      for (let petal = 0; petal < 5; petal += 1) {
        const angle = petal * Math.PI * 2 / 5;
        altar.add(leaf(
          tipX + Math.cos(angle) * 0.026, tipY + Math.sin(angle) * 0.026,
          0.354, angle, raisedWood, 0.65,
        ));
      }
    }
    const handleX = cx - side * 0.19;
    altar.add(box(0.045, 0.07, 0.012, brass, handleX, 0.7, 0.36));
    const cabinetKnob = new THREE.Mesh(getSphereGeometry(0.017, 16, 10), brass);
    cabinetKnob.position.set(handleX, 0.71, 0.375);
    altar.add(cabinetKnob);
    const pull = new THREE.Mesh(getTorusGeometry(0.025, 0.0045, 8, 24), brass);
    pull.position.set(handleX, 0.68, 0.382);
    altar.add(pull);
  }

  // 两柜之间的中部加背板，避免案下直接透出明亮墙面，也补出进深层次。
  altar.add(box(1.6, 0.75, 0.025, darkWood, 0, 0.5, -0.27));

  // 五格抽屉使用斜面芯板和下垂式铜环拉手，不再只是平面贴块。
  altar.add(box(3.02, 0.25, 0.56, wood, 0, 1.0, 0));
  for (let i = 0; i < 5; i += 1) {
    const cx = (i - 2) * 0.59;
    altar.add(box(0.55, 0.19, 0.025, darkWood, cx, 1.0, 0.295));
    altar.add(beveledPanel(0.49, 0.135, 0.018, raisedWood, cx, 1.0, 0.315));
    altar.add(box(0.065, 0.045, 0.01, brass, cx, 1.015, 0.35));
    const knob = new THREE.Mesh(getSphereGeometry(0.016, 16, 10), brass);
    knob.position.set(cx, 1.015, 0.366);
    altar.add(knob);
    const ring = new THREE.Mesh(getTorusGeometry(0.024, 0.004, 8, 24), brass);
    ring.position.set(cx, 0.99, 0.373);
    altar.add(ring);
  }
  altar.add(roundedBox(3.18, 0.075, 0.68, 0.01, wood, 0, 1.16, 0, 3));
  altar.add(box(3.12, 0.018, 0.025, raisedWood, 0, 1.135, 0.35));
  altar.add(box(3.06, 0.025, 0.58, darkWood, 0, 1.085, 0));
  // 抽屉带下沿加束腰线与一排如意卷珠，两端补铜包角，呼应参考图的雕工密度。
  altar.add(roundedBox(3.04, 0.03, 0.022, 0.006, raisedWood, 0, 0.862, 0.302));
  for (const cx of [-1.475, -0.885, -0.295, 0.295, 0.885, 1.475]) {
    const curl = new THREE.Mesh(getTorusGeometry(0.013, 0.0035, 6, 18), raisedWood);
    curl.position.set(cx, 0.862, 0.316);
    altar.add(curl);
  }
  for (const side of [-1, 1]) {
    altar.add(roundedBox(0.018, 0.22, 0.016, 0.005, brass, side * 1.5, 1.0, 0.305, 2));
    const end = roundedBox(0.24, 0.065, 0.7, 0.012, wood, side * 1.57, 1.235, 0, 3);
    end.rotation.z = side * 0.32;
    altar.add(end);
    altar.add(beamBetween(
      [side * 1.42, 0.89, 0.3], [side * 1.19, 1.09, 0.3], 0.045, darkWood,
    ));
    const scroll = new THREE.Mesh(getTorusGeometry(0.026, 0.005, 8, 20), darkWood);
    scroll.position.set(side * 1.42, 1.11, 0.305);
    scroll.rotation.z = Math.PI / 2;
    scroll.scale.y = 1.2;
    altar.add(scroll);
  }

  // 案身各构件按原构图生成后整体压缩，方桌、香炉、供器与挂画按米制独立摆放，不参与压缩。
  const caseGroup = new THREE.Group();
  caseGroup.scale.x = CASE_WIDTH / CASE_SOURCE_WIDTH;
  caseGroup.scale.z = CASE_DEPTH / CASE_SOURCE_DEPTH;
  // 案面后沿原在 z=-0.34，压缩后平移使后沿保持不动，进深只向前收。
  caseGroup.position.z = -0.34 * (1 - CASE_DEPTH / CASE_SOURCE_DEPTH);
  for (const piece of altar.children.splice(0)) caseGroup.add(piece);
  altar.add(caseGroup);

  // 前置方桌：案身前脸压缩后位于 z≈0.05。方桌深 0.85，向北塞入案下 0.42，留在案外 0.43。
  // 桌面平面按 1.0×1.0 构图生成，整体缩放至 0.85×0.85（桌高不变）。
  const TABLE_SIZE = 0.85;
  const CASE_FRONT_Z = 0.05;
  const tableZ = CASE_FRONT_Z + 0.43 - TABLE_SIZE / 2; // ≈ 0.055
  const table = new THREE.Group();
  table.position.set(0, 0, tableZ);
  table.scale.set(TABLE_SIZE, 1, TABLE_SIZE);
  altar.add(table);
  table.add(box(1.0, 0.075, 1.0, wood, 0, 0.79, 0));
  table.add(box(0.95, 0.02, 0.95, raisedWood, 0, 0.752, 0));
  table.add(box(0.9, 0.05, 0.9, darkWood, 0, 0.716, 0));
  for (const dx of [-0.44, 0.44]) {
    for (const dz of [-0.44, 0.44]) {
      table.add(box(0.05, 0.7, 0.05, wood, dx, 0.35, dz));
      table.add(box(0.06, 0.028, 0.06, darkWood, dx, 0.014, dz));
    }
  }
  for (let side = 0; side < 4; side += 1) {
    const face = new THREE.Group();
    face.rotation.y = side * Math.PI / 2;
    const apronZ = 1.0 / 2 - 0.065;
    face.add(box(0.83, 0.11, 0.05, wood, 0, 0.665, apronZ));
    for (const y of [0.612, 0.718]) {
      face.add(box(0.78, 0.02, 0.02, raisedWood, 0, y, apronZ + 0.03));
    }
    face.add(box(0.72, 0.022, 0.022, raisedWood, 0, 0.52, apronZ + 0.03));
    for (const dx of [-0.33, 0.33]) {
      face.add(box(0.022, 0.11, 0.022, raisedWood, dx, 0.575, apronZ + 0.03));
    }
    const medallion = new THREE.Mesh(getTorusGeometry(0.03, 0.005, 8, 28), raisedWood);
    medallion.position.set(0, 0.664, apronZ + 0.032);
    face.add(medallion);
    for (const dir of [-1, 1]) {
      face.add(tube([
        [dir * 0.025, 0.664, apronZ + 0.03], [dir * 0.1, 0.71, apronZ + 0.03],
        [dir * 0.2, 0.665, apronZ + 0.03], [dir * 0.18, 0.575, apronZ + 0.03],
        [dir * 0.12, 0.575, apronZ + 0.03], [dir * 0.11, 0.625, apronZ + 0.03],
      ], 0.005));
      face.add(tube([
        [dir * 0.2, 0.65, apronZ + 0.03], [dir * 0.26, 0.7, apronZ + 0.03],
        [dir * 0.32, 0.645, apronZ + 0.03], [dir * 0.27, 0.58, apronZ + 0.03],
      ], 0.005));
      face.add(leaf(dir * 0.25, 0.615, apronZ + 0.038, dir * 0.5, raisedWood, 0.6));
    }
    table.add(face);
  }

  // 暗铜香炉：三足、双耳、炉盖与香头；白瓷瓶配参考图中的疏枝红叶。
  const burnerProfile = [
    [0.055, 0], [0.085, 0.015], [0.108, 0.055], [0.103, 0.09], [0.082, 0.115],
  ].map(([radius, height]) => new THREE.Vector2(radius, height));
  const burner = new THREE.Mesh(new THREE.LatheGeometry(burnerProfile, 40), bronze);
  burner.position.set(0, 1.215, 0);
  altar.add(burner);
  for (let i = 0; i < 3; i += 1) {
    const angle = i * Math.PI * 2 / 3;
    const foot = new THREE.Mesh(getSphereGeometry(0.02, 12, 8), bronze);
    foot.position.set(Math.cos(angle) * 0.07, 1.218, Math.sin(angle) * 0.07);
    altar.add(foot);
  }
  for (const side of [-1, 1]) {
    const handle = new THREE.Mesh(getTorusGeometry(0.034, 0.007, 8, 24), bronze);
    handle.rotation.y = Math.PI / 2;
    handle.position.set(side * 0.112, 1.29, 0);
    altar.add(handle);
  }
  altar.add(cylinder(0.085, 0.018, bronze, 0, 1.334, 0, 32));
  const finial = new THREE.Mesh(getSphereGeometry(0.018, 16, 10), bronze);
  finial.position.set(0, 1.35, 0);
  altar.add(finial);
  const ember = new THREE.MeshStandardMaterial({
    color: 0xb94b25, emissive: 0xff5a24, emissiveIntensity: 0.55, roughness: 0.9,
  });
  for (const dx of [-0.035, 0, 0.035]) {
    altar.add(cylinder(0.004, 0.22, darkWood, dx, 1.405, 0, 8));
    const tip = new THREE.Mesh(getSphereGeometry(0.005, 8, 6), ember);
    tip.position.set(dx, 1.516, 0);
    altar.add(tip);
  }
  const vaseProfile = [
    [0.042, 0], [0.065, 0.018], [0.076, 0.1], [0.068, 0.18],
    [0.04, 0.25], [0.029, 0.3], [0.03, 0.34], [0.039, 0.35],
  ].map(([radius, height]) => new THREE.Vector2(radius, height));
  const vase = new THREE.Mesh(new THREE.LatheGeometry(vaseProfile, 40), ceramic);
  const vaseX = -0.7;
  vase.position.set(vaseX, 1.2, 0);
  altar.add(vase);
  for (const [dx, dy, dz] of [[-0.17, 0.29, 0.015], [0.13, 0.34, -0.02], [0.03, 0.4, 0.025]]) {
    altar.add(tube([
      [vaseX, 1.51, 0], [vaseX + dx * 0.35, 1.62, dz * 0.4],
      [vaseX + dx * 0.72, 1.62 + dy * 0.55, dz * 0.8], [vaseX + dx, 1.51 + dy, dz],
    ], 0.004, darkWood));
  }
  for (const [lx, ly, lz, angle] of [
    [-0.8, 1.68, 0.01, 0.5], [-0.86, 1.77, 0.015, -0.4], [-0.76, 1.74, 0.02, 0.9],
    [-0.63, 1.7, -0.015, -0.6], [-0.58, 1.81, -0.02, 0.45], [-0.66, 1.79, 0, -0.8],
    [-0.68, 1.86, 0.02, 0.2], [-0.72, 1.82, 0.025, -0.5], [-0.67, 1.91, 0.025, 0.8],
  ]) {
    altar.add(leaf(lx, ly, lz, angle, leafMaterial, 0.8));
  }

  // 参考图中的圆形挂画：木框、米色绢面与淡墨枝干，悬挂在神案上方的北墙。
  const artCanvas = document.createElement('canvas');
  artCanvas.width = 512;
  artCanvas.height = 512;
  const artContext = artCanvas.getContext('2d');
  const paper = artContext.createRadialGradient(256, 256, 60, 256, 256, 256);
  paper.addColorStop(0, '#f1e9da');
  paper.addColorStop(1, '#e2d7c4');
  artContext.fillStyle = paper;
  artContext.beginPath();
  artContext.arc(256, 256, 254, 0, Math.PI * 2);
  artContext.fill();
  let artSeed = 913;
  const artRandom = () => {
    artSeed = (artSeed * 16807) % 2147483647;
    return (artSeed - 1) / 2147483646;
  };
  artContext.lineCap = 'round';
  const drawBranch = (x, y, angle, length, width, depth) => {
    const endX = x + Math.cos(angle) * length;
    const endY = y + Math.sin(angle) * length;
    artContext.beginPath();
    artContext.moveTo(x, y);
    artContext.quadraticCurveTo(
      (x + endX) / 2 + (artRandom() - 0.5) * length * 0.35,
      (y + endY) / 2 + (artRandom() - 0.5) * length * 0.35,
      endX, endY,
    );
    artContext.strokeStyle = 'rgba(92, 72, 54, 0.62)';
    artContext.lineWidth = width;
    artContext.stroke();
    if (depth === 0) {
      artContext.globalAlpha = 0.5;
      for (let i = 0; i < 9; i += 1) {
        artContext.beginPath();
        artContext.ellipse(
          endX + (artRandom() - 0.5) * 34, endY + (artRandom() - 0.5) * 30,
          3 + artRandom() * 4, 1.6 + artRandom() * 2,
          artRandom() * Math.PI, 0, Math.PI * 2,
        );
        artContext.fillStyle = artRandom() > 0.55 ? '#95583a' : '#b07f5e';
        artContext.fill();
      }
      artContext.globalAlpha = 1;
      return;
    }
    const branches = 2 + (artRandom() > 0.55 ? 1 : 0);
    for (let i = 0; i < branches; i += 1) {
      drawBranch(endX, endY, angle + (artRandom() - 0.5) * 1.15, length * 0.7,
        Math.max(1.4, width * 0.62), depth - 1);
    }
  };
  drawBranch(244, 486, -Math.PI / 2 + 0.04, 128, 13, 4);
  drawBranch(296, 486, -Math.PI / 2 - 0.22, 96, 8, 3);
  const artTexture = new THREE.CanvasTexture(artCanvas);
  artTexture.colorSpace = THREE.SRGBColorSpace;
  const painting = new THREE.Mesh(
    new THREE.CircleGeometry(0.56, 64),
    new THREE.MeshStandardMaterial({ map: artTexture, roughness: 0.94 }),
  );
  painting.position.set(0, 2.12, -0.352);
  altar.add(painting);
  const artFrame = new THREE.Mesh(getTorusGeometry(0.56, 0.015, 10, 64), doorWood);
  artFrame.position.set(0, 2.12, -0.34);
  altar.add(artFrame);

  // 中性柔光照亮浮雕，不以暖色光覆盖木材本身的灰棕纹理。
  const keyLight = new THREE.SpotLight(0xfff7ee, 12, 7, Math.PI / 5, 0.82, 2);
  keyLight.position.set(-1.8, 3.05, 2.35);
  keyLight.target.position.set(0, 0.82, 0.1);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 0.2;
  keyLight.shadow.camera.far = 7;
  keyLight.shadow.bias = -0.00015;
  keyLight.shadow.normalBias = 0.012;
  altar.add(keyLight, keyLight.target);
  // 补光移到方桌西上方，避免落在东侧屏风内部形成亮斑
  const fillLight = new THREE.PointLight(0xf7f2e9, 1.05, 3.8, 2);
  fillLight.position.set(-0.95, 2.1, 0.95);
  altar.add(fillLight);

  altar.position.set(x, floorY, Z(planZ));
  group.add(altar);
}

function createMahjongTable(materials, group, x, z, floorY) {
  // 图纸为 45° 菱形方桌，四凳位于四个斜边；子件全部使用组局部坐标，不能再套 Z()。
  const table = new THREE.Group();
  const top = u(120);
  table.add(roundedBox(top, u(8), top, u(3), materials.wood, 0, floorY + u(74), 0, 3));
  table.add(box(u(112), u(2), u(112), materials.green, 0, floorY + u(79), 0));
  for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    table.add(taperedLeg(
      [dx * u(50), floorY + u(2), dz * u(50)], [dx * u(50), floorY + u(70), dz * u(50)],
      u(4), u(3), materials.dark, 14,
    ));
  }
  for (const [dx, dz] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
    const stool = new THREE.Group();
    stool.add(roundedBox(u(36), u(42), u(36), u(3), materials.tile, 0, floorY + u(21), 0, 3));
    stool.add(roundedBox(u(32), u(4), u(32), u(1.4), materials.fabric, 0, floorY + u(44), 0, 3));
    stool.position.set(dx * u(86), 0, dz * u(86));
    table.add(stool);
  }
  // 高出桌沿的木包边与四组牌堆
  for (const [dx, dz, w, d] of [
    [0, -1, u(120), u(4)], [0, 1, u(120), u(4)],
    [-1, 0, u(4), u(112)], [1, 0, u(4), u(112)],
  ]) {
    table.add(box(w, u(3), d, materials.wood, dx * u(58), floorY + u(84), dz * u(58)));
  }
  for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    table.add(box(u(28), u(4), u(9), materials.white, dx * u(32), floorY + u(82), dz * u(40)));
  }
  table.position.set(x, 0, Z(z));
  table.rotation.y = Math.PI / 4;
  group.add(table);
}

function createOctagonCoffeeTable(materials, group, x, planZ, floorY) {
  // 客厅八角桌：方形四角内收成八边形，台面有十字与对角拼缝。
  const octagon = (r, cut) => {
    const shape = new THREE.Shape();
    shape.moveTo(-r + cut, -r);
    shape.lineTo(r - cut, -r);
    shape.lineTo(r, -r + cut);
    shape.lineTo(r, r - cut);
    shape.lineTo(r - cut, r);
    shape.lineTo(-r + cut, r);
    shape.lineTo(-r, r - cut);
    shape.lineTo(-r, -r + cut);
    shape.closePath();
    return shape;
  };
  const layer = (shape, depth, material, y) => {
    const mesh = new THREE.Mesh(
      new THREE.ExtrudeGeometry(shape, {
        depth, bevelEnabled: true, bevelSize: 0.007, bevelThickness: 0.006,
        bevelSegments: 3, curveSegments: 4,
      }),
      material,
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, floorY + y, Z(planZ));
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  };
  layer(octagon(0.62, 0.22), 0.07, materials.wood, 0.43);
  layer(octagon(0.575, 0.205), 0.012, materials.linen, 0.505);
  const seamY = floorY + 0.525;
  group.add(box(1.1, 0.004, 0.012, materials.dark, x, seamY, Z(planZ)));
  group.add(box(0.012, 0.004, 1.1, materials.dark, x, seamY, Z(planZ)));
  for (const sign of [-1, 1]) {
    const diagonal = box(1.42, 0.004, 0.01, materials.dark, x, seamY, Z(planZ));
    diagonal.rotation.y = sign * Math.PI / 4;
    group.add(diagonal);
  }
  for (const dx of [-0.44, 0.44]) {
    for (const dz of [-0.44, 0.44]) {
      group.add(taperedLeg(
        [x + dx, floorY + 0.01, Z(planZ + dz)], [x + dx, floorY + 0.43, Z(planZ + dz)],
        0.026, 0.022, materials.dark, 16,
      ));
    }
  }
  // 腿间横枨与台面茶具
  for (const dz of [-0.44, 0.44]) {
    group.add(taperedLeg(
      [x - 0.44, floorY + 0.15, Z(planZ + dz)], [x + 0.44, floorY + 0.15, Z(planZ + dz)],
      0.014, 0.014, materials.wood, 12,
    ));
  }
  for (const dx of [-0.44, 0.44]) {
    group.add(taperedLeg(
      [x + dx, floorY + 0.15, Z(planZ - 0.44)], [x + dx, floorY + 0.15, Z(planZ + 0.44)],
      0.014, 0.014, materials.wood, 12,
    ));
  }
  group.add(cylinder(0.1, 0.05, materials.white, x + 0.18, floorY + 0.56, Z(planZ - 0.16), 32));
  group.add(cylinder(0.055, 0.06, materials.white, x - 0.2, floorY + 0.56, Z(planZ + 0.14), 24));
}

function createSideTable(materials, group, x, planZ, floorY) {
  // 沙发组角几（图纸为带圆形台灯的方几）
  group.add(roundedBox(0.52, 0.48, 0.52, 0.014, materials.wood, x, floorY + 0.24, Z(planZ), 3));
  group.add(cylinder(0.14, 0.03, materials.dark, x, floorY + 0.5, Z(planZ), 32));
  group.add(cylinder(0.12, 0.24, materials.linen, x, floorY + 0.63, Z(planZ), 32));
  group.add(cylinder(0.09, 0.012, materials.brass, x, floorY + 0.748, Z(planZ), 32));
  // 抽屉线与铜拉手
  group.add(box(0.42, 0.012, 0.012, materials.dark, x, floorY + 0.32, Z(planZ) + 0.272));
  group.add(box(0.1, 0.025, 0.02, materials.brass, x, floorY + 0.33, Z(planZ) + 0.282));
}

// 带后背的木方凳：方座四腿带管脚枨，靠背为双立柱 + 顶部横枨 + 两道横板。
// 局部朝向与 createChair 一致（靠背在 −z、正面朝 +z）。
function createWoodStool(materials, x, planZ, floorY, rotation = 0) {
  const group = new THREE.Group();
  const wood = materials.wood;
  const accent = materials.dark;
  // 座面与束腰
  group.add(roundedBox(0.36, 0.05, 0.36, 0.012, wood, 0, 0.435, 0, 3));
  group.add(roundedBox(0.31, 0.03, 0.31, 0.008, accent, 0, 0.397, 0, 2));
  // 四边牙板
  for (const pz of [-0.155, 0.155]) {
    group.add(roundedBox(0.3, 0.055, 0.018, 0.006, wood, 0, 0.383, pz, 2));
  }
  for (const px of [-0.155, 0.155]) {
    group.add(roundedBox(0.018, 0.055, 0.3, 0.006, wood, px, 0.383, 0, 2));
  }
  // 四条外撇腿
  for (const px of [-0.145, 0.145]) {
    for (const pz of [-0.145, 0.145]) {
      group.add(taperedLeg([px, 0.006, pz], [px, 0.42, pz], 0.014, 0.021, wood, 14));
    }
  }
  // 管脚枨：左右两侧与后背各一道
  for (const px of [-0.145, 0.145]) {
    group.add(taperedLeg([px, 0.14, -0.145], [px, 0.14, 0.145], 0.011, 0.011, accent, 10));
  }
  group.add(taperedLeg([-0.145, 0.14, -0.145], [0.145, 0.14, -0.145], 0.011, 0.011, accent, 10));
  // 靠背
  for (const px of [-0.145, 0.145]) {
    group.add(roundedBox(0.04, 0.36, 0.04, 0.01, wood, px, 0.62, -0.145, 2));
  }
  group.add(roundedBox(0.33, 0.07, 0.045, 0.012, wood, 0, 0.785, -0.145, 3));
  for (const py of [0.58, 0.68]) {
    group.add(roundedBox(0.26, 0.045, 0.032, 0.008, wood, 0, py, -0.145, 2));
  }
  group.position.set(x, floorY, Z(planZ));
  group.rotation.y = rotation;
  return group;
}

function createArmchair(materials, x, planZ, floorY, rotation = 0) {
  const group = new THREE.Group();
  group.add(roundedBox(0.74, 0.2, 0.74, 0.05, materials.leather, 0, 0.34, 0, 4));
  group.add(roundedBox(0.74, 0.62, 0.16, 0.06, materials.leather, 0, 0.68, -0.29, 4));
  for (const px of [-0.32, 0.32]) {
    group.add(roundedBox(0.14, 0.32, 0.74, 0.055, materials.leather, px, 0.5, 0, 4));
  }
  group.add(roundedBox(0.46, 0.09, 0.46, 0.035, materials.fabric, 0, 0.475, 0.01, 4));
  for (const px of [-0.28, 0.28]) {
    for (const pz of [-0.28, 0.28]) {
      group.add(taperedLeg([px, 0.005, pz], [px, 0.24, pz], 0.018, 0.024, materials.dark, 14));
    }
  }
  group.position.set(x, floorY, Z(planZ));
  group.rotation.y = rotation;
  return group;
}

function createNightstand(materials, x, planZ, floorY) {
  const group = new THREE.Group();
  group.add(roundedBox(0.48, 0.42, 0.44, 0.014, materials.wood, 0, 0.21, 0, 3));
  group.add(roundedBox(0.44, 0.02, 0.4, 0.008, materials.white, 0, 0.43, 0, 2));
  // 双抽屉分格、铜拉手、外挑踢脚与台灯铜圈
  group.add(box(0.4, 0.012, 0.012, materials.dark, 0, 0.28, 0.231));
  group.add(box(0.4, 0.012, 0.012, materials.dark, 0, 0.12, 0.231));
  group.add(box(0.12, 0.025, 0.02, materials.brass, 0, 0.33, 0.241));
  group.add(box(0.12, 0.025, 0.02, materials.brass, 0, 0.17, 0.241));
  group.add(roundedBox(0.5, 0.035, 0.46, 0.012, materials.dark, 0, 0.022, 0, 2));
  group.add(cylinder(0.1, 0.02, materials.dark, 0, 0.46, 0, 32));
  group.add(cylinder(0.11, 0.01, materials.brass, 0, 0.475, 0, 32));
  group.add(cylinder(0.08, 0.22, materials.linen, 0, 0.58, 0, 32));
  group.position.set(x, floorY, Z(planZ));
  return group;
}

function createWardrobe(materials, group, x, planZ, floorY, width = 2.1, rotation = 0) {
  // 欧式法式衣柜：保留原柜体宽度、深度、高度、位置与朝向。
  const wardrobe = new THREE.Group();
  const depth = 0.58;
  const ivory = new THREE.MeshStandardMaterial({ color: 0xeee5d6, roughness: 0.36 });
  const ivoryShadow = new THREE.MeshStandardMaterial({ color: 0xd4c5b2, roughness: 0.42 });
  const gilt = new THREE.MeshStandardMaterial({ color: 0xb99a62, roughness: 0.27, metalness: 0.76 });
  wardrobe.add(roundedBox(width, 2.3, depth, 0.018, ivory, 0, 1.15, 0, 5));
  // 多层顶冠线脚与底部踢脚。
  wardrobe.add(roundedBox(width + 0.08, 0.075, depth + 0.05, 0.022, ivoryShadow, 0, 2.31, 0, 5));
  wardrobe.add(roundedBox(width + 0.12, 0.035, depth + 0.06, 0.012, gilt, 0, 2.36, 0, 5));
  wardrobe.add(roundedBox(width + 0.04, 0.085, depth + 0.035, 0.018, ivoryShadow, 0, 0.045, 0, 5));
  const doors = Math.max(2, Math.round(width / 0.55));
  const panelW = width / doors;
  for (let i = 0; i < doors; i += 1) {
    const cx = -width / 2 + panelW * (i + 0.5);
    // 独立门板、内凹边框与双层浮雕线脚。
    wardrobe.add(roundedBox(panelW - 0.035, 2.13, 0.035, 0.012, ivoryShadow, cx, 1.16, depth / 2 + 0.012, 4));
    wardrobe.add(roundedBox(panelW - 0.075, 1.98, 0.018, 0.018, gilt, cx, 1.16, depth / 2 + 0.034, 5));
    wardrobe.add(roundedBox(panelW - 0.095, 1.95, 0.018, 0.014, ivory, cx, 1.16, depth / 2 + 0.046, 5));
    wardrobe.add(roundedBox(panelW - 0.17, 1.72, 0.012, 0.012, ivoryShadow, cx, 1.16, depth / 2 + 0.058, 5));
    wardrobe.add(roundedBox(panelW - 0.205, 1.68, 0.012, 0.01, ivory, cx, 1.16, depth / 2 + 0.066, 5));
    // 中轴黄铜把手与小型花形饰章。
    const handleX = cx + (i % 2 === 0 ? panelW * 0.34 : -panelW * 0.34);
    wardrobe.add(roundedBox(0.018, 0.25, 0.025, 0.008, gilt, handleX, 1.16, depth / 2 + 0.082, 4));
    for (const yy of [1.04, 1.28]) {
      const knob = new THREE.Mesh(getSphereGeometry(0.018, 14, 10), gilt);
      knob.position.set(handleX, yy, depth / 2 + 0.095);
      wardrobe.add(knob);
    }
    const medallion = new THREE.Mesh(getSphereGeometry(0.042, 18, 12), gilt);
    medallion.scale.set(1, 1.25, 0.18);
    medallion.position.set(cx, 1.91, depth / 2 + 0.072);
    wardrobe.add(medallion);
  }
  wardrobe.position.set(x, floorY, Z(planZ));
  wardrobe.rotation.y = rotation;
  group.add(wardrobe);
}
function createLivingRoom(materials, group, floorY) {
  // 客厅（x13.12~18.04 / planZ 2.92~9.22）：八角桌居中，西三座＋南北两座沙发围合，
  // 地面为带回字纹与流苏的深色织毯，电视贴东墙，其南侧为斜放矮柜。
  // 每件独立成 tag：织毯 / 3 沙发 / 茶几 / 2 角几 / 电视柜+电视 / 斜放矮柜。
  const rugX = 15.5;
  const rugZ = 5.05;
  const rugW = 3.0;
  const rugD = 3.9;
  // 回字纹三层互相嵌入但顶面各差 10mm，避免不同材质近共面闪烁；不悬空、不留缝。
  const rug = new THREE.Group();
  group.add(rug);
  rug.add(box(rugW, 0.02, rugD, materials.fabricDark, rugX, floorY + 0.01, Z(rugZ)));
  rug.add(box(rugW - 0.2, 0.02, rugD - 0.2, materials.fabric, rugX, floorY + 0.02, Z(rugZ)));
  rug.add(box(rugW - 0.42, 0.02, rugD - 0.42, materials.fabricDark, rugX, floorY + 0.03, Z(rugZ)));
  for (let i = -8; i <= 8; i += 1) {
    for (const edge of [-1, 1]) {
      rug.add(box(0.045, 0.006, 0.1, materials.linen,
        rugX + i * 0.17, floorY + 0.008, Z(rugZ + edge * (rugD / 2 + 0.045))));
    }
  }
  tagPiece(rug, {
    name: '客厅 · 回字纹织毯', room: '客厅', floor: '一层',
    material: '深色织毯 / 流苏边', desc: '客厅中央回字纹三层织毯，顶面差 10mm。',
  });
  // 与 createSofa 的 (width - 0.42) / seats 对应：两侧扶手合计 420，
  // 每个座位固定 620，三座 2280 / 两座 1660，长度随座位数成正比。
  const arms = 0.42;
  const seatWidth = 0.62;
  const sofaWidth = (seats) => arms + seatWidth * seats;
  group.add(tagPiece(createSofa(materials, 15.1, 6.55, floorY, 0, sofaWidth(2), 2), {
    name: '客厅 · 北沙发（两座）', room: '客厅', floor: '一层',
    material: '亚麻布面 / 皮革抱枕', desc: '北墙两座沙发，朝南。',
  }));
  group.add(tagPiece(createSofa(materials, 15.1, 3.55, floorY, Math.PI, sofaWidth(2), 2), {
    name: '客厅 · 南沙发（两座）', room: '客厅', floor: '一层',
    material: '亚麻布面 / 皮革抱枕', desc: '南墙两座沙发，朝北。',
  }));
  group.add(tagPiece(createSofa(materials, 13.75, 5.05, floorY, Math.PI / 2, sofaWidth(3), 3), {
    name: '客厅 · 西沙发（三座）', room: '客厅', floor: '一层',
    material: '亚麻布面 / 皮革抱枕', desc: '西墙三座沙发，朝东。',
  }));
  makePiece(group, (p) => createOctagonCoffeeTable(materials, p, 15.2, 5.05, floorY), {
    name: '客厅 · 八角茶几', room: '客厅', floor: '一层',
    material: '细木桌身 / 石材台面', desc: '客厅中央八角茶几，围合三面沙发。',
  });
  makePiece(group, (p) => createSideTable(materials, p, 13.65, 6.7, floorY), {
    name: '客厅 · 西北角几', room: '客厅', floor: '一层',
    material: '细木角几 / 圆材腿', desc: '西墙北侧角几，配沙发扶手。',
  });
  makePiece(group, (p) => createSideTable(materials, p, 13.65, 3.4, floorY), {
    name: '客厅 · 西南角几', room: '客厅', floor: '一层',
    material: '细木角几 / 圆材腿', desc: '西墙南侧角几，配沙发扶手。',
  });
  // 电视柜与电视贴东墙，屏幕朝西
  const tv = new THREE.Group();
  group.add(tv);
  tv.add(roundedBox(0.38, 0.44, 2.6, 0.012, materials.wood, 17.76, floorY + 0.22, Z(5.25), 3));
  tv.add(box(0.06, 0.98, 1.7, materials.black, 17.55, floorY + 1.32, Z(5.25)));
  tv.add(box(0.08, 0.06, 0.5, materials.dark, 17.6, floorY + 0.48, Z(5.25)));
  // 电视柜：石台面、柜门分格与铜拉手
  tv.add(roundedBox(0.42, 0.03, 2.66, 0.008, materials.white, 17.76, floorY + 0.455, Z(5.25), 3));
  for (const dz of [-0.65, 0, 0.65]) {
    tv.add(box(0.012, 0.36, 0.012, materials.dark, 17.555, floorY + 0.22, Z(5.25 + dz)));
  }
  for (const dz of [-0.32, 0.32]) {
    tv.add(box(0.012, 0.03, 0.1, materials.brass, 17.545, floorY + 0.28, Z(5.25 + dz)));
  }
  tagPiece(tv, {
    name: '客厅 · 电视柜与电视', room: '客厅', floor: '一层',
    material: '细木柜体 / 石材台面 / 黑晶电视', desc: '贴东墙的 2.6m 电视柜，石台面、三格门与铜拉手，中央 1.7m 大尺寸电视。',
  });
  // 电视背景墙：贴东墙内表面（x17.80），2.9m 宽石纹大板、深色木包边与双侧铜嵌条
  const tvWall = new THREE.Group();
  tvWall.add(roundedBox(0.04, 2.6, 2.9, 0.008, materials.marble, 17.775, floorY + 1.3, Z(5.25), 3));
  for (const dz of [-1.43, 1.43]) {
    tvWall.add(box(0.07, 2.62, 0.06, materials.dark, 17.765, floorY + 1.3, Z(5.25 + dz)));
  }
  tvWall.add(box(0.07, 0.06, 2.92, materials.dark, 17.765, floorY + 2.6, Z(5.25)));
  tvWall.add(box(0.07, 0.06, 2.92, materials.dark, 17.765, floorY + 0.03, Z(5.25)));
  for (const dz of [-0.9, 0.9]) {
    tvWall.add(box(0.045, 2.48, 0.012, materials.brass, 17.755, floorY + 1.3, Z(5.25 + dz)));
  }
  group.add(tagPiece(tvWall, {
    name: '客厅 · 电视背景墙', room: '客厅', floor: '一层',
    material: '石纹大板 / 深色木包边 / 黄铜嵌条',
    desc: '电视柜后东墙的石纹背景墙，2.9m 宽、2.6m 高，深色木包边与双侧黄铜嵌条。',
  }));
  // 电视南侧（右侧）独立小柜：单格单门，宽度为主柜的一半（0.5m），
  // 斜倚 -135°，位置内收避开东北墙角，不与 2.6m 主柜连体。
  const cabinet = new THREE.Group();
  cabinet.add(roundedBox(0.5, 0.56, 0.46, 0.012, materials.wood, 0, 0.28, 0, 3));
  cabinet.add(roundedBox(0.54, 0.03, 0.5, 0.008, materials.white, 0, 0.575, 0, 3));
  cabinet.add(box(0.04, 0.04, 0.02, materials.brass, -0.17, 0.32, 0.242));
  cabinet.position.set(16.85, floorY, Z(3.55));
  cabinet.rotation.y = -Math.PI * 3 / 4;
  group.add(tagPiece(cabinet, {
    name: '客厅 · 斜放矮柜', room: '客厅', floor: '一层',
    material: '细木单门 / 石材顶', desc: '电视柜南侧独立矮柜，斜倚 -135°，单格单门。',
  }));
  // 立式空调：斜放矮柜东侧，机身背面紧贴东墙内表面 x17800
  const ac = new THREE.Group();
  const acX = 17.625;
  const acZ = 3.55;
  ac.add(roundedBox(0.34, 1.86, 0.42, 0.03, materials.white, acX, floorY + 0.93, Z(acZ), 4));
  ac.add(box(0.28, 0.05, 0.36, materials.dark, acX, floorY + 0.025, Z(acZ)));
  // 正面（朝西）竖向进风格栅
  for (let i = 0; i < 9; i += 1) {
    ac.add(box(0.012, 0.52, 0.012, materials.dark,
      acX - 0.172, floorY + 0.56, Z(acZ - 0.16 + i * 0.04)));
  }
  // 上部出风横格与显示面板
  ac.add(box(0.03, 0.15, 0.34, materials.dark, acX - 0.163, floorY + 1.62, Z(acZ)));
  for (let i = 0; i < 4; i += 1) {
    ac.add(box(0.012, 0.012, 0.3, materials.metal, acX - 0.177, floorY + 1.58 + i * 0.03, Z(acZ)));
  }
  ac.add(box(0.008, 0.05, 0.12, materials.black, acX - 0.172, floorY + 1.3, Z(acZ)));
  ac.add(box(0.006, 0.018, 0.018, materials.light, acX - 0.176, floorY + 1.3, Z(acZ)));
  group.add(tagPiece(ac, {
    name: '客厅 · 立式空调', room: '客厅', floor: '一层',
    material: '白色柜机外壳 / 深色格栅', desc: '斜放矮柜东侧、贴东墙内表面的立式空调，0.42×0.34m，高 1.86m。',
  }));
}

function createBed(materials, x, planZ, floorY, rotation = 0) {
  const group = new THREE.Group();
  group.add(roundedBox(1.9, 0.24, 2.2, 0.03, materials.wood, 0, 0.12, 0, 4));
  group.add(roundedBox(1.82, 0.24, 2.08, 0.05, materials.linen, 0, 0.35, 0.02, 4));
  group.add(roundedBox(1.86, 0.12, 1.42, 0.045, materials.fabric, 0, 0.5, 0.35, 4));
  group.add(roundedBox(1.95, 1.05, 0.12, 0.035, materials.fabricDark, 0, 0.56, -1.06, 4));
  // 床头软包分格、床旗、被子折边与靠枕
  for (const px of [-0.62, 0, 0.62]) {
    group.add(roundedBox(0.56, 0.7, 0.045, 0.018, materials.fabric, px, 0.72, -0.985, 4));
  }
  group.add(roundedBox(1.86, 0.02, 0.42, 0.01, materials.fabricDark, 0, 0.585, 0.86, 3));
  group.add(roundedBox(1.86, 0.035, 0.12, 0.012, materials.linen, 0, 0.6, -0.33, 3));
  for (const px of [-0.48, 0.48]) {
    const pillow = roundedBox(0.72, 0.15, 0.42, 0.05, materials.linen, px, 0.54, -0.66, 4);
    pillow.rotation.x = -0.08;
    group.add(pillow);
    group.add(roundedBox(0.42, 0.1, 0.26, 0.03, materials.leather, px, 0.655, -0.3, 3));
  }
  group.position.set(x, floorY, Z(planZ));
  group.rotation.y = rotation;
  return group;
}

function createKitchen(materials, group, floorY) {
  // 厨房内净 x1324~1780 / z928~1420（降板 50）。按一层平面图实测：
  // 北墙通长 600 深操作台；x1450~1570 为向室内伸出 1.8m 的圆槽锅台，正对北墙烟道；
  // 双眼燃气灶在 x1637~1701；东墙窗下为双电器矮柜；东南角为双开门冰箱；
  // 西墙 FDM0922 外门在南段 z954~1044，其北为 C1821 窗 z1107~1287。
  const topY = floorY + 0.86;

  // 台面分段：东段（西段原灶台改为放柴火的矮池）
  const counter = (x1, x2, z1, z2) => {
    const cx = (x1 + x2) / 2;
    const cz = Z((z1 + z2) / 2);
    group.add(roundedBox(x2 - x1 - 0.02, 0.86, z2 - z1 - 0.02, 0.012, materials.wood, cx, floorY + 0.43, cz, 3));
    group.add(roundedBox(x2 - x1, 0.04, z2 - z1, 0.008, materials.white, cx, topY + 0.02, cz, 3));
  };
  counter(u(1570), u(1720), u(1360), u(1420));
  // 东墙柜腿 + 南侧转角柜：图纸把这段画成一整只 L 形柜，
  // 东腿 x1720~1780 贯通 z1054~1360，west 臂 x1540~1720 只占 z1054~1129，两段不重叠。
  counter(u(1720), u(1780), u(1054), u(1360));
  counter(u(1540), u(1720), u(1054), u(1129));
  // 灶台、油烟机右侧的东北转角柜：北墙台面与东墙柜腿在这里转角，
  // 缺这一格会在 x1720~1780 / z1360~1420 留下一个 600×600 的空缺口。
  counter(u(1720), u(1780), u(1360), u(1420));

  // 柴火矮池：原北墙西段灶台位置，敞口木框矮池，内堆劈柴，方便灶前取用
  const woodbin = new THREE.Group();
  const binX1 = u(1330);
  const binX2 = u(1444);
  const binZ1 = u(1364);
  const binZ2 = u(1418);
  const binH = 0.42;
  const binCX = (binX1 + binX2) / 2;
  const binCZ = (binZ1 + binZ2) / 2;
  const logMat = new THREE.MeshStandardMaterial({ color: 0x8d6a48, roughness: 0.92 });
  woodbin.add(box(binX2 - binX1, 0.04, binZ2 - binZ1, materials.dark, binCX, floorY + 0.02, Z(binCZ)));
  // 四角立柱
  for (const px of [binX1 + 0.035, binX2 - 0.035]) {
    for (const pz of [binZ1 + 0.035, binZ2 - 0.035]) {
      woodbin.add(box(0.06, binH, 0.06, materials.wood, px, floorY + binH / 2, Z(pz)));
    }
  }
  // 三道板条围壁（上下留缝，露出内部劈柴）
  for (const y of [0.10, 0.235, 0.37]) {
    woodbin.add(box(binX2 - binX1 - 0.04, 0.075, 0.03, materials.wood, binCX, floorY + y, Z(binZ1 + 0.03)));
    woodbin.add(box(binX2 - binX1 - 0.04, 0.075, 0.03, materials.wood, binCX, floorY + y, Z(binZ2 - 0.03)));
    woodbin.add(box(0.03, 0.075, binZ2 - binZ1 - 0.1, materials.wood, binX1 + 0.03, floorY + y, Z(binCZ)));
    woodbin.add(box(0.03, 0.075, binZ2 - binZ1 - 0.1, materials.wood, binX2 - 0.03, floorY + y, Z(binCZ)));
  }
  // 内部劈柴：两层圆木沿东西向码放
  for (const [y, dz, len] of [[0.14, -0.11, 0.94], [0.14, 0.01, 0.86], [0.14, 0.12, 0.9],
    [0.25, -0.06, 0.88], [0.25, 0.07, 0.94], [0.33, 0.0, 0.9]]) {
    const log = cylinder(0.055, len, logMat, binCX + (y > 0.3 ? 0.02 : 0), floorY + y, Z(binCZ + dz), 12);
    log.rotation.z = Math.PI / 2;
    woodbin.add(log);
  }
  group.add(tagPiece(woodbin, {
    name: '厨房 · 柴火矮池', room: '厨房', floor: '一层',
    material: '木框板条 / 劈柴', desc: '圆槽锅台（柴火灶）北段西侧的敞口矮池，高 0.42m，内堆劈柴。',
  }));

  // 圆槽锅台：1.2m 宽 × 1.8m 深，自北墙向南伸出
  counter(u(1450), u(1570), u(1240), u(1420));
  const sinkX = u(1513);
  const sinkZ = u(1312);
  group.add(cylinder(0.36, 0.03, materials.metal, sinkX, topY + 0.03, Z(sinkZ), 56));
  group.add(cylinder(0.31, 0.02, materials.dark, sinkX, topY + 0.045, Z(sinkZ), 56));
  group.add(cylinder(0.03, 0.006, materials.metal, sinkX, topY + 0.056, Z(sinkZ), 20));
  const faucet = new THREE.Mesh(getTorusGeometry(0.14, 0.018, 14, 40, Math.PI), materials.metal);
  faucet.position.set(sinkX, floorY + 1.06, Z(u(1352)));
  faucet.rotation.y = Math.PI / 2;
  group.add(faucet);
  group.add(cylinder(0.02, 0.2, materials.metal, sinkX, floorY + 0.97, Z(u(1352)), 12));

  // 东墙窗下洗菜水槽：东墙柜腿台面（x1720~1780）上嵌入不锈钢方槽，龙头靠窗
  const veg = new THREE.Group();
  const vegX = 17.50;
  const vegZ = u(1197);
  veg.add(box(0.36, 0.008, 0.56, materials.dark, vegX, topY + 0.042, Z(vegZ)));
  for (const dz of [-0.305, 0.305]) {
    veg.add(box(0.46, 0.014, 0.05, materials.metal, vegX, topY + 0.045, Z(vegZ + dz)));
  }
  for (const dx of [-0.205, 0.205]) {
    veg.add(box(0.05, 0.014, 0.66, materials.metal, vegX + dx, topY + 0.045, Z(vegZ)));
  }
  veg.add(cylinder(0.026, 0.006, materials.metal, vegX, topY + 0.048, Z(vegZ), 20));
  // 立管、横臂与出水嘴
  veg.add(cylinder(0.018, 0.3, materials.metal, 17.745, topY + 0.17, Z(vegZ), 16));
  const vegArm = cylinder(0.016, 0.26, materials.metal, 17.625, topY + 0.305, Z(vegZ), 16);
  vegArm.rotation.z = Math.PI / 2;
  veg.add(vegArm);
  veg.add(cylinder(0.014, 0.1, materials.metal, 17.505, topY + 0.27, Z(vegZ), 12));
  veg.add(box(0.06, 0.02, 0.02, materials.metal, 17.71, topY + 0.33, Z(vegZ + 0.06)));
  // 台面沥水篮与青菜
  veg.add(cylinder(0.13, 0.06, materials.metal, 17.48, topY + 0.07, Z(u(1112)), 24));
  const vegLeaf = new THREE.MeshStandardMaterial({ color: 0x4a7a3c, roughness: 0.85 });
  for (const [dx, dz] of [[-0.04, 0.02], [0.03, -0.03], [0.05, 0.04], [-0.02, -0.05]]) {
    veg.add(roundedBox(0.07, 0.05, 0.06, 0.02, vegLeaf,
      17.48 + dx, topY + 0.11, Z(u(1112)) + dz, 2));
  }
  group.add(tagPiece(veg, {
    name: '厨房 · 洗菜水槽', room: '厨房', floor: '一层',
    material: '不锈钢方槽 / 金属龙头', desc: '东墙窗下柜台上嵌入式洗菜水槽，龙头靠窗，旁置沥水篮。',
  }));

  // 北墙双眼燃气灶（x1637~1701）
  group.add(box(0.64, 0.03, 0.4, materials.black, u(1669), topY + 0.035, Z(u(1390))));
  for (const bx of [u(1654), u(1686)]) {
    group.add(cylinder(0.1, 0.02, materials.metal, bx, topY + 0.06, Z(u(1390)), 24));
    group.add(cylinder(0.06, 0.02, materials.dark, bx, topY + 0.075, Z(u(1390)), 24));
  }
  for (const dx of [u(1646), u(1662), u(1678), u(1694)]) {
    group.add(cylinder(0.014, 0.025, materials.brass, dx, topY + 0.02, Z(u(1368)), 10));
  }

  // 柜门分格线：北墙东段、锅台前脸（西段已改为柴火矮池，不再有柜门）
  for (const x of [u(1610), u(1726)]) {
    group.add(box(0.012, 0.68, 0.012, materials.dark, x, floorY + 0.45, Z(u(1361))));
  }
  for (const x of [u(1480), u(1512), u(1544)]) {
    group.add(box(0.012, 0.68, 0.012, materials.dark, x, floorY + 0.45, Z(u(1241))));
  }

  // 灶台上方抽油烟机（与灶中心对位）—— 独立成件
  const hood = new THREE.Group();
  group.add(hood);
  hood.add(box(0.7, 0.12, 0.46, materials.metal, u(1669), floorY + 1.82, Z(u(1390))));
  hood.add(box(0.36, 0.5, 0.3, materials.metal, u(1669), floorY + 2.13, Z(u(1390))));
  tagPiece(hood, {
    name: '厨房 · 抽油烟机', room: '厨房', floor: '一层',
    material: '不锈钢', desc: '贴北墙双眼灶上方，烟罩与罩体一体。',
  });

  // 东墙柜腿前脸双电器（嵌在东柜腿上，z1153~1237），门板朝西 —— 独立成件
  const ex1 = u(1720);
  const ex2 = u(1780);
  const appliances = new THREE.Group();
  group.add(appliances);
  for (const zc of [u(1174), u(1216)]) {
    appliances.add(box(0.02, 0.5, 0.34, materials.black, ex1 - 0.005, floorY + 0.52, Z(zc)));
    appliances.add(box(0.025, 0.34, 0.28, materials.metal, ex1 - 0.012, floorY + 0.52, Z(zc)));
    appliances.add(box(0.02, 0.02, 0.24, materials.brass, ex1 - 0.03, floorY + 0.68, Z(zc)));
  }
  tagPiece(appliances, {
    name: '厨房 · 嵌入式双电器', room: '厨房', floor: '一层',
    material: '不锈钢 / 黑色玻璃', desc: '贴东墙柜腿，上下双电器（微波炉/烤箱）。',
  });

  // 东墙柜腿前脸门缝线（沿 z 分格）
  for (const z of [u(1250), u(1340)]) {
    group.add(box(0.012, 0.68, 0.012, materials.dark, ex1 - 0.006, floorY + 0.45, Z(z)));
  }

  // 东南角双开门冰箱（x1727~1780 / z934~1034），门朝西 —— 独立成件
  const fz1 = u(934);
  const fz2 = u(1034);
  const fridgeH = 1.9;
  const fridge = new THREE.Group();
  group.add(fridge);
  fridge.add(box(ex2 - ex1, fridgeH, fz2 - fz1, materials.metal,
    (ex1 + ex2) / 2, floorY + fridgeH / 2, Z((fz1 + fz2) / 2)));
  for (const [za, zb] of [[fz1, u(984)], [u(984), fz2]]) {
    fridge.add(box(0.03, fridgeH - 0.16, zb - za - 0.015, materials.white,
      ex1 - 0.008, floorY + fridgeH / 2, Z((za + zb) / 2)));
  }
  for (const hz of [u(978), u(990)]) {
    fridge.add(box(0.02, 0.9, 0.02, materials.dark, ex1 - 0.03, floorY + 1.05, Z(hz)));
  }
  tagPiece(fridge, {
    name: '厨房 · 双开门冰箱', room: '厨房', floor: '一层',
    material: '不锈钢 / 白色门板', desc: '东南角双开门冰箱，门朝西。',
  });

  // 北墙吊柜：西段通长、东段避开油烟机；柜下暖光灯带由昼夜系统夜间自动点亮 —— 独立成件
  const hanging = new THREE.Group();
  group.add(hanging);
  const hangingCabinet = (x1, x2, seams) => {
    const cx = (x1 + x2) / 2;
    hanging.add(roundedBox(x2 - x1, 0.72, 0.34, 0.012, materials.wood, cx, floorY + 1.88, Z(u(1403)), 3));
    hanging.add(roundedBox(x2 - x1, 0.025, 0.36, 0.008, materials.white, cx, floorY + 2.255, Z(u(1403)), 2));
    for (const sx of seams) {
      hanging.add(box(0.012, 0.66, 0.012, materials.dark, sx, floorY + 1.88, Z(u(1386))));
      hanging.add(box(0.1, 0.016, 0.014, materials.metal, sx + (sx - x1 > x2 - sx ? 0.15 : -0.15), floorY + 1.72, Z(u(1385))));
    }
    // 柜下灯带：暖白自发光条 + 照向台面的点光源
    hanging.add(box(x2 - x1 - 0.06, 0.014, 0.024, materials.light, cx, floorY + 1.505, Z(u(1388))));
    const under = new THREE.PointLight(0xffe2b8, 6, 3.2, 2);
    under.position.set(cx, floorY + 1.42, Z(u(1390)));
    hanging.add(under);
  };
  hangingCabinet(u(1324), u(1570), [u(1406), u(1478)]);
  hangingCabinet(u(1706), u(1780), [u(1743)]);
  tagPiece(hanging, {
    name: '厨房 · 北墙吊柜', room: '厨房', floor: '一层',
    material: '白色烤漆门板 / 石材顶', desc: '贴北墙两段吊柜，柜下暖光灯带夜间点亮。',
  });

  // 地柜门拉手：沿各段门缝补金属横条
  for (const hx of [u(1590), u(1655), u(1753)]) {
    group.add(box(0.1, 0.016, 0.014, materials.metal, hx, floorY + 0.72, Z(u(1360)) - 0.012));
  }
  for (const hx of [u(1465), u(1496), u(1528)]) {
    group.add(box(0.1, 0.016, 0.014, materials.metal, hx, floorY + 0.72, Z(u(1240)) - 0.012));
  }
  group.add(box(0.014, 0.016, 0.1, materials.metal, ex1 - 0.012, floorY + 0.72, Z(u(1295))));

  // 台面生活道具：微波炉、汤锅、砧板菜刀、调料瓶与叠碗
  // 微波炉与砧板移到圆槽锅台北段台面，原西段台面已改为柴火矮池。
  const counterTop = topY + 0.04;
  const microwaveX = 15.30;
  group.add(roundedBox(0.5, 0.3, 0.34, 0.02, materials.metal, microwaveX, counterTop + 0.15, Z(u(1398)), 3));
  group.add(box(0.4, 0.24, 0.015, materials.glass, microwaveX, counterTop + 0.14, Z(u(1381))));
  group.add(box(0.016, 0.03, 0.1, materials.metal, microwaveX + 0.1, counterTop + 0.09, Z(u(1380))));
  const potX = u(1669);
  group.add(cylinder(0.13, 0.15, materials.metal, potX, topY + 0.135, Z(u(1390)), 28));
  group.add(cylinder(0.134, 0.02, materials.metal, potX, topY + 0.215, Z(u(1390)), 28));
  group.add(cylinder(0.126, 0.018, materials.metal, potX, topY + 0.24, Z(u(1390)), 28));
  group.add(cylinder(0.018, 0.032, materials.black, potX, topY + 0.265, Z(u(1390)), 12));
  for (const dz of [-0.13, 0.13]) {
    group.add(cylinder(0.013, 0.02, materials.black, potX, topY + 0.2, Z(u(1390)) + dz, 10));
  }
  const boardX = 14.74;
  group.add(roundedBox(0.32, 0.024, 0.22, 0.01, materials.wood, boardX, counterTop + 0.012, Z(u(1398)), 2));
  group.add(box(0.2, 0.012, 0.05, materials.metal, boardX - 0.02, counterTop + 0.031, Z(u(1394))));
  const knifeHandle = cylinder(0.013, 0.09, materials.black, boardX - 0.15, counterTop + 0.037, Z(u(1394)), 10);
  knifeHandle.rotation.z = Math.PI / 2;
  group.add(knifeHandle);
  const condimentLid = new THREE.MeshStandardMaterial({ color: 0x9a6a3c, roughness: 0.4, metalness: 0.1 });
  for (const [cx2, fill] of [[u(1602), 0x4e7a3a], [u(1622), 0xf0e6d8], [u(1640), 0xa63c2a]]) {
    group.add(cylinder(0.026, 0.13, materials.glass, cx2, counterTop + 0.075, Z(u(1398)), 14));
    group.add(cylinder(0.02, 0.09, new THREE.MeshStandardMaterial({ color: fill, roughness: 0.8 }), cx2, counterTop + 0.05, Z(u(1398)), 12));
    group.add(cylinder(0.02, 0.016, condimentLid, cx2, counterTop + 0.15, Z(u(1398)), 12));
  }
  const bowlX = u(1472);
  group.add(cylinder(0.08, 0.05, materials.white, bowlX, counterTop + 0.025, Z(u(1262)), 24));
  group.add(cylinder(0.065, 0.045, materials.white, bowlX, counterTop + 0.07, Z(u(1262)), 24));

  // 西墙南段 z954~1044 现为 C0921 窗（原 900 外门改为窗），窗框与玻璃由 house.js 生成，
  // 此处不再生成门框、门槛与门扇。
}

// 西南卫生间（x1200~3720 / planZ 4020~5920，降板 400，M0822 门在东墙 z4240~5040）：
// 马桶与洗手台并排贴北墙；坐便器西侧补西墙淋浴区（瓷砖底盘 + 东侧玻璃隔断 + 西墙花洒），
// 地面中部 i=1% 找坡地漏。
// 内部逐件独立打标：马桶 / 洗手台 / 镜柜毛巾杆 / 淋浴洁具 / 地漏。
function createBathroomFixtures(materials, group, floorY, shift = 0) {
  const fixtures = new THREE.Group();
  // 马桶：水箱贴北墙，座圈朝南
  const toilet = new THREE.Group();
  toilet.add(cylinder(u(19), u(42), materials.white, u(200), floorY + u(21), Z(u(548)), 40));
  const seat = cylinder(u(21), u(8), materials.white, u(200), floorY + u(45), Z(u(548)), 40);
  seat.scale.z = 1.2;
  toilet.add(seat);
  toilet.add(roundedBox(u(45), u(38), u(16), u(5), materials.white, u(200), floorY + u(56), Z(u(578)), 3));
  tagPiece(toilet, {
    name: '卫生间 · 坐便器', room: '卫生间', floor: '一层',
    material: '陶瓷 / 白色', desc: '贴北墙，水箱靠墙、座圈朝南。',
  });
  // 洗手台：贴北墙东端，盆与龙头靠墙一侧
  const sink = new THREE.Group();
  sink.add(roundedBox(u(80), u(12), u(50), u(4), materials.white, u(320), floorY + u(78), Z(u(560)), 3));
  sink.add(roundedBox(u(76), u(76), u(46), u(3), materials.wood, u(320), floorY + u(38), Z(u(560)), 3));
  sink.add(cylinder(u(14), u(3), materials.white, u(320), floorY + u(86), Z(u(558)), 32));
  sink.add(cylinder(u(4), u(20), materials.metal, u(320), floorY + u(96), Z(u(578)), 16));
  tagPiece(sink, {
    name: '卫生间 · 木质洗手台', room: '卫生间', floor: '一层',
    material: '木质柜体 / 白色陶瓷盆', desc: '贴北墙东端，盆与龙头靠墙一侧。',
  });
  // 镜柜与毛巾杆
  const mirror = new THREE.Group();
  mirror.add(box(u(70), u(60), u(3), materials.glass, u(320), floorY + u(160), Z(u(588))));
  mirror.add(box(u(60), u(3), u(4), materials.metal, u(320), floorY + u(120), Z(u(528))));
  tagPiece(mirror, {
    name: '卫生间 · 镜柜与毛巾杆', room: '卫生间', floor: '一层',
    material: '玻璃 / 金属', desc: '洗手台上方镜柜与横杆。',
  });
  // 淋浴洁具：坐便器西侧贴西墙，底盘 planX[0.24,1.10]×planZ[4.96,5.86]，
  // 东侧玻璃隔断与坐便器西缘（x1.775）留 0.675 通道，入口在南端；西墙立杆配顶喷、手持花洒与地漏。
  const shower = new THREE.Group();
  const showerCX = 0.67;
  const showerCZ = 5.41;
  shower.add(box(0.86, 0.04, 0.90, materials.tile, showerCX, floorY + 0.02, Z(showerCZ)));
  shower.add(cylinder(0.06, 0.008, materials.metal, 0.79, floorY + 0.044, Z(5.55), 20));
  // 玻璃隔断北端距 I3 墙内表面留 2cm 缝，避免端面与墙面共面闪烁。
  const showerPane = box(0.01, 1.9, 0.88, materials.glass, 1.10, floorY + 0.99, Z(showerCZ - 0.01));
  showerPane.castShadow = false;
  showerPane.receiveShadow = false;
  shower.add(showerPane);
  // 西墙立杆、顶喷、手持花洒与置物架
  shower.add(cylinder(0.026, 1.0, materials.metal, 0.29, floorY + 1.10, Z(showerCZ), 14));
  shower.add(box(0.30, 0.026, 0.03, materials.metal, 0.39, floorY + 1.60, Z(showerCZ)));
  shower.add(cylinder(0.10, 0.016, materials.metal, 0.63, floorY + 1.59, Z(showerCZ), 24));
  shower.add(box(0.03, 0.18, 0.03, materials.metal, 0.29, floorY + 0.95, Z(showerCZ + 0.14)));
  shower.add(cylinder(0.04, 0.03, materials.metal, 0.29, floorY + 1.04, Z(showerCZ + 0.16), 16));
  shower.add(box(0.26, 0.02, 0.12, materials.metal, 0.37, floorY + 0.85, Z(showerCZ - 0.28)));
  tagPiece(shower, {
    name: '卫生间 · 淋浴洁具', room: '卫生间', floor: '一层',
    material: '瓷砖底盘 / 玻璃隔断 / 金属花洒',
    desc: '坐便器西侧贴西墙 0.86×0.90m 淋浴区，东侧玻璃隔断，西墙立杆配顶喷、手持花洒与地漏。',
  });
  // 地面找坡地漏与水箱按钮
  const drain = new THREE.Group();
  drain.add(cylinder(u(6), u(1), materials.metal, u(265), floorY + u(1), Z(u(480)), 16));
  drain.add(cylinder(u(4), u(2), materials.brass, u(200), floorY + u(76), Z(u(578)), 16));
  tagPiece(drain, {
    name: '卫生间 · 地漏与冲水按钮', room: '卫生间', floor: '一层',
    material: '不锈钢 / 黄铜', desc: '地面中部找坡地漏与水箱冲水按钮。',
  });
  fixtures.add(toilet, sink, mirror, shower, drain);
  fixtures.position.z = shift;
  group.add(fixtures);
}

// 二层西侧卫生间按图重做：东侧以普通隔墙（J1b）与盥洗区分隔，北端为常用卫生间门；
// 北墙按用户要求取消门洞、恢复实墙；
// 卫生间内部仅放蹲便器与地漏，洗手台位于东侧盥洗区凹位。
function createFloor2BathroomFixtures(materials, group, floorY) {
  // 卫生间东侧隔断已按用户要求由 10mm 通高玻璃墙改为普通墙（120），
  // 北端设常用卫生间门 M0822；墙体与门由 WALLS_INT_F2 的 J1b 生成，此处不再实做。
  // 蹲便器 + 地漏：独立成件。按 page-3 矢量实测，蹲便器位于 planX1.99 / planZ4.58，
  // 长轴南北向，南侧为便坑端，北侧为进水端，距南墙内表面约 30mm。
  const panX = 1.986;
  const panZ = 4.579;
  const squat = new THREE.Group();
  squat.add(roundedBox(0.58, 0.07, 0.82, 0.06, materials.white,
    panX, floorY + 0.035, Z(panZ), 5));
  const bowl = cylinder(0.17, 0.022, materials.interior, panX, floorY + 0.076, Z(panZ), 40);
  bowl.scale.set(0.78, 1, 1.65);
  squat.add(bowl);
  for (const side of [-1, 1]) {
    const footX = panX + side * 0.215;
    squat.add(roundedBox(0.11, 0.025, 0.6, 0.018, materials.white,
      footX, floorY + 0.083, Z(panZ), 3));
    for (let i = -3; i <= 3; i += 1) {
      squat.add(box(0.085, 0.006, 0.012, materials.metal,
        footX, floorY + 0.099, Z(panZ + i * 0.07)));
    }
  }
  group.add(tagPiece(squat, {
    name: '二层卫生间 · 蹲便器', room: '二层卫生间', floor: '二层',
    material: '白色陶瓷 / 金属防滑', desc: '按图使用蹲便器，两侧防滑条。',
  }));
  // 卫生间西南侧地漏，篦子与地面齐平
  const drain = new THREE.Group();
  drain.add(cylinder(0.075, 0.012, materials.metal, 1.5, floorY + 0.006, Z(4.42), 24));
  for (let i = -2; i <= 2; i += 1) {
    drain.add(box(0.1, 0.005, 0.008, materials.interior,
      1.5, floorY + 0.014, Z(4.42 + i * 0.022)));
  }
  group.add(tagPiece(drain, {
    name: '二层卫生间 · 地面地漏', room: '二层卫生间', floor: '二层',
    material: '不锈钢篦子', desc: '西南侧地漏，篦子与地面齐平。',
  }));
  // 蹲便器西侧 600 的南墙淋浴区：0.86×0.90 瓷砖底盘 + 东侧玻璃隔断 + 墙面花洒，
  // 底盘东缘 x1.10 距蹲便器基座西缘（x1.696）600，西缘贴西墙内表面 x0.24。
  const shower = new THREE.Group();
  const showerX = 0.67;
  const showerZ = 4.59;
  shower.add(box(0.86, 0.04, 0.9, materials.tile, showerX, floorY + 0.02, Z(showerZ)));
  shower.add(cylinder(0.06, 0.008, materials.metal, showerX, floorY + 0.044, Z(4.62), 20));
  const showerPane = box(0.01, 1.9, 0.9, materials.glass, 1.1, floorY + 0.99, Z(showerZ));
  showerPane.castShadow = false;
  showerPane.receiveShadow = false;
  shower.add(showerPane);
  shower.add(box(0.02, 1.9, 0.03, materials.metal, 1.1, floorY + 0.99, Z(4.16)));
  shower.add(box(0.02, 1.9, 0.03, materials.metal, 1.1, floorY + 0.99, Z(5.02)));
  shower.add(box(0.02, 0.03, 0.9, materials.metal, 1.1, floorY + 1.93, Z(showerZ)));
  // 花洒：贴南墙立杆 + 顶喷 + 手持花洒 + 置物架
  shower.add(cylinder(0.016, 1.15, materials.metal, showerX, floorY + 1.045, Z(4.2), 14));
  shower.add(box(0.03, 0.03, 0.18, materials.metal, showerX, floorY + 1.64, Z(4.28)));
  shower.add(cylinder(0.1, 0.015, materials.metal, showerX, floorY + 1.645, Z(4.36), 24));
  shower.add(cylinder(0.028, 0.22, materials.metal, showerX, floorY + 1.02, Z(4.24), 14));
  shower.add(box(0.24, 0.02, 0.12, materials.metal, showerX, floorY + 1.1, Z(4.19)));
  group.add(tagPiece(shower, {
    name: '二层卫生间 · 淋浴区', room: '二层卫生间', floor: '二层',
    material: '瓷砖底盘 / 玻璃隔断 / 金属花洒', desc: '蹲便器西侧南墙淋浴区，配顶喷与手持花洒。',
  }));
  // 盥洗盆：按图贴在卫生间东南侧凹位，台面东西向填满凹位（西起 x2.70、东抵东墙内表面），
  // 台盆居中，龙头与镜面在南侧（使用者面南）。
  const vanityX = 3.15;
  const vanityZ = 4.445;
  const vanity = new THREE.Group();
  vanity.add(roundedBox(0.84, 0.74, 0.56, 0.018, materials.wood,
    vanityX, floorY + 0.37, Z(vanityZ), 3));
  vanity.add(roundedBox(0.9, 0.06, 0.62, 0.025, materials.white,
    vanityX, floorY + 0.77, Z(vanityZ), 4));
  vanity.add(cylinder(0.2, 0.035, materials.white, vanityX, floorY + 0.815, Z(vanityZ), 40));
  vanity.add(cylinder(0.145, 0.012, materials.interior, vanityX, floorY + 0.837, Z(vanityZ), 40));
  vanity.add(cylinder(0.025, 0.23, materials.metal, vanityX, floorY + 0.915, Z(4.23), 20));
  vanity.add(box(0.04, 0.035, 0.16, materials.metal, vanityX, floorY + 1.03, Z(4.31)));
  vanity.add(box(0.82, 0.72, 0.025, materials.glass, vanityX, floorY + 1.46, Z(4.145)));
  for (const dx of [-0.08, 0.08]) {
    vanity.add(box(0.025, 0.18, 0.025, materials.brass,
      vanityX + dx, floorY + 0.43, Z(4.735)));
  }
  group.add(tagPiece(vanity, {
    name: '二层卫生间 · 盥洗台', room: '二层盥洗区', floor: '二层',
    material: '木质柜体 / 白色台盆', desc: '贴南墙盥洗台，配镜柜与黄铜拉手。',
  }));
}

function createPoolTable(materials, group, floorY) {
  // 美式九尺比赛台：比赛区 2540×1270mm，外轮廓 2920×1640mm。
  // 六个袋口由库边分段留空，袋口本身不再被连续木边、胶条或装饰圈覆盖。
  const table = new THREE.Group();
  table.name = 'PoolTable_American9ft_Classic';
  table.position.set(8.5, floorY, Z(6.6));
  group.add(table);

  const topY = 0.805;
  const ballRadius = 0.028575;
  const add = (mesh) => {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    table.add(mesh);
    return mesh;
  };
  const walnutMaps = createPBRMaterial('fine_grained_wood', {
    repeat: [2.8, 1.2], color: 0xffffff, normalScale: 0.24,
    roughness: 0.38, envMapIntensity: 0.86,
  });
  const wood = new THREE.MeshPhysicalMaterial({
    color: 0x9b724d,
    map: walnutMaps.map,
    normalMap: walnutMaps.normalMap,
    roughnessMap: walnutMaps.roughnessMap,
    normalScale: new THREE.Vector2(0.24, 0.24),
    roughness: 0.34,
    metalness: 0,
    clearcoat: 0.3,
    clearcoatRoughness: 0.28,
    envMapIntensity: 0.9,
  });
  const woodDark = new THREE.MeshStandardMaterial({ color: 0x2a1a12, roughness: 0.44 });
  const woodInset = new THREE.MeshPhysicalMaterial({
    color: 0x3d281b, roughness: 0.36, clearcoat: 0.18, clearcoatRoughness: 0.34,
  });
  const brass = new THREE.MeshStandardMaterial({ color: 0xb38a4e, metalness: 0.72, roughness: 0.27 });
  const rubber = new THREE.MeshStandardMaterial({ color: 0x14251e, roughness: 0.88 });
  const leather = new THREE.MeshStandardMaterial({ color: 0x171311, roughness: 0.93, side: THREE.DoubleSide });
  const feltCanvas = document.createElement('canvas');
  feltCanvas.width = 512; feltCanvas.height = 512;
  const feltCtx = feltCanvas.getContext('2d');
  feltCtx.fillStyle = '#174d3b'; feltCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 5200; i += 1) {
    const x = (i * 137) % 512, y = (i * 229) % 512;
    feltCtx.fillStyle = i % 3 ? 'rgba(218,231,211,0.035)' : 'rgba(0,15,10,0.055)';
    feltCtx.fillRect(x, y, 1, 2);
  }
  const feltMap = new THREE.CanvasTexture(feltCanvas);
  feltMap.colorSpace = THREE.SRGBColorSpace;
  feltMap.wrapS = feltMap.wrapT = THREE.RepeatWrapping;
  feltMap.anisotropy = getTextureAnisotropy();
  const felt = new THREE.MeshStandardMaterial({ map: feltMap, color: 0xffffff, roughness: 0.98 });

  // 球台台呢轮廓：角袋与中袋均为向内收口的标准弧形缺口。
  const field = new THREE.Shape();
  field.moveTo(-1.27, -0.49);
  field.lineTo(-1.27, 0.49);
  field.quadraticCurveTo(-1.27, 0.635, -1.12, 0.635);
  field.lineTo(-0.17, 0.635);
  field.quadraticCurveTo(0, 0.49, 0.17, 0.635);
  field.lineTo(1.12, 0.635);
  field.quadraticCurveTo(1.27, 0.635, 1.27, 0.49);
  field.lineTo(1.27, -0.49);
  field.quadraticCurveTo(1.27, -0.635, 1.12, -0.635);
  field.lineTo(0.17, -0.635);
  field.quadraticCurveTo(0, -0.49, -0.17, -0.635);
  field.lineTo(-1.12, -0.635);
  field.quadraticCurveTo(-1.27, -0.635, -1.27, -0.49);
  field.closePath();

  // 石板、台呢、底衬三层，台呢仅覆盖比赛区，不延伸到袋口缺口。
  add(new THREE.Mesh(new THREE.BoxGeometry(2.78, 0.09, 1.51), woodDark))
    .position.set(0, topY - 0.085, 0);
  const slate = new THREE.Mesh(new THREE.BoxGeometry(2.67, 0.052, 1.39),
    new THREE.MeshStandardMaterial({ color: 0x343b39, roughness: 0.9 }));
  slate.position.set(0, topY - 0.039, 0); add(slate);
  const clothGeo = new THREE.ShapeGeometry(field, 48);
  clothGeo.rotateX(-Math.PI / 2); clothGeo.computeVertexNormals();
  const cloth = new THREE.Mesh(clothGeo, felt);
  cloth.position.y = topY; cloth.receiveShadow = true; table.add(cloth);

  // 库边分段：长边各两段、短边各一段；四角和中袋的袋口区域完全留空。
  const railY = topY + 0.026;
  const railSegments = [];
  // Four long-rail sections stop short of each corner pocket and the two side pockets.
  for (const z of [-0.73, 0.73]) {
    railSegments.push({ x: -0.665, z, w: 0.97, d: 0.18 });
    railSegments.push({ x: 0.665, z, w: 0.97, d: 0.18 });
  }
  // End rails stop exactly before the corner-pocket throat.
  for (const x of [-1.37, 1.37]) railSegments.push({ x, z: 0, w: 0.18, d: 1.0 });
  for (const seg of railSegments) {
    const rail = roundedBox(seg.w, 0.075, seg.d, 0.025, wood,
      seg.x, railY, seg.z, 5);
    add(rail);
    // 深绿色橡胶库边只铺在木边内沿，同样在袋口处断开。
    const isEndRail = Math.abs(seg.z) < 0.001;
    const cushion = isEndRail
      ? roundedBox(seg.d - 0.055, 0.034, 0.042, 0.012, rubber, 0, topY + 0.017, 0, 4)
      : roundedBox(seg.w - 0.055, 0.034, 0.042, 0.012, rubber,
        seg.x, topY + 0.017, seg.z > 0 ? 0.642 : -0.642, 4);
    if (isEndRail) {
      cushion.rotation.y = Math.PI / 2;
      cushion.position.set(seg.x > 0 ? 1.282 : -1.282, topY + 0.017, 0);
    }
    add(cushion);
    // 木库边外沿嵌入式黄铜瞄准点。
    const count = seg.w > 0.5 ? 3 : 0;
    for (let n = 0; n < count; n += 1) {
      const sight = new THREE.Mesh(getSphereGeometry(0.009, 12, 8), brass);
      sight.position.set(seg.x - seg.w * 0.31 + n * seg.w * 0.31, railY + 0.068,
        seg.z > 0 ? 0.744 : seg.z < 0 ? -0.744 : seg.z);
      if (Math.abs(seg.z) < 0.001) sight.position.set(seg.x > 0 ? 1.384 : -1.384, railY + 0.039, -0.31 + n * 0.31);
      sight.scale.y = 0.45; add(sight);
    }
  }

  // 六只皮革袋：角袋与中袋中心精准落在六处库边断口，不加会挡洞的金属圈。
  const pockets = [
    { x: -1.235, z: 0.585, r: 0.078 }, { x: 0, z: 0.555, r: 0.082 }, { x: 1.235, z: 0.585, r: 0.078 },
    { x: -1.235, z: -0.585, r: 0.078 }, { x: 0, z: -0.555, r: 0.082 }, { x: 1.235, z: -0.585, r: 0.078 },
  ];
  for (const pocket of pockets) {
    const hole = new THREE.Mesh(new THREE.CircleGeometry(pocket.r, 32),
      new THREE.MeshBasicMaterial({ color: 0x030605, side: THREE.DoubleSide }));
    hole.rotation.x = -Math.PI / 2; hole.position.set(pocket.x, topY + 0.002, pocket.z);
    hole.castShadow = false; table.add(hole);
    const bag = new THREE.Mesh(getCylinderGeometry(pocket.r * 0.92, pocket.r * 0.56, 0.19, 28, 1, true), leather);
    bag.position.set(pocket.x, topY - 0.095, pocket.z); bag.castShadow = false; table.add(bag);
    const bagBottom = new THREE.Mesh(new THREE.CircleGeometry(pocket.r * 0.56, 24), leather);
    bagBottom.rotation.x = -Math.PI / 2; bagBottom.position.set(pocket.x, topY - 0.193, pocket.z);
    bagBottom.castShadow = false; table.add(bagBottom);
  }

  // 传统厚重桌裙、内侧压线与六根雕刻车木腿。
  const apronMat = wood;
  for (const z of [-0.68, 0.68]) {
    add(roundedBox(2.56, 0.19, 0.105, 0.018, apronMat, 0, 0.565, z, 5));
    add(roundedBox(1.72, 0.105, 0.018, 0.014, woodInset, 0, 0.565, z > 0 ? 0.738 : -0.738, 5));
    add(roundedBox(1.62, 0.009, 0.008, 0.004, brass, 0, 0.565, z > 0 ? 0.75 : -0.75, 3));
    for (const x of [-0.91, 0.91]) {
      const medallion = new THREE.Mesh(new THREE.CircleGeometry(0.045, 24), brass);
      medallion.position.set(x, 0.565, z > 0 ? 0.75 : -0.75);
      medallion.rotation.y = z > 0 ? 0 : Math.PI;
      medallion.castShadow = false; add(medallion);
    }
  }
  for (const x of [-1.31, 1.31]) {
    add(roundedBox(0.105, 0.19, 1.25, 0.018, apronMat, x, 0.565, 0, 5));
    add(roundedBox(0.018, 0.105, 0.78, 0.014, woodInset, x > 0 ? 1.372 : -1.372, 0.565, 0, 5));
  }
  const profile = [
    [0, 0.018], [0.062, 0.018], [0.074, 0.055], [0.066, 0.105],
    [0.052, 0.18], [0.061, 0.235], [0.083, 0.29], [0.09, 0.35],
    [0.073, 0.41], [0.066, 0.48], [0.082, 0.54], [0.095, 0.585],
    [0.095, 0.62], [0, 0.62],
  ].map(([r, y]) => new THREE.Vector2(r, y));
  const legGeo = new THREE.LatheGeometry(profile, 48); legGeo.computeVertexNormals();
  for (const x of [-1.08, 0, 1.08]) for (const z of [-0.55, 0.55]) {
    const foot = new THREE.Mesh(getCylinderGeometry(0.066, 0.072, 0.026, 32), woodDark);
    foot.position.set(x, 0.013, z); add(foot);
    const leg = new THREE.Mesh(legGeo, wood); leg.position.set(x, 0, z); add(leg);
    const collar = new THREE.Mesh(getTorusGeometry(0.083, 0.008, 8, 32), brass);
    collar.rotation.x = Math.PI / 2; collar.position.set(x, 0.57, z); add(collar);
  }

  // 15 颗编号目标球（1–15）+ 1 颗母球，采用正确的五排三角球阵。
  const palette = {
    1: 0xf0c72e, 2: 0x315a9b, 3: 0xc43c32, 4: 0x68477f,
    5: 0xe57a2d, 6: 0x3d794e, 7: 0x743c37, 8: 0x17191b,
  };
  const ballMaterials = new Map();
  const getBallMaterial = (number) => {
    if (ballMaterials.has(number)) return ballMaterials.get(number);
    const base = palette[number > 8 ? number - 8 : number];
    const striped = number > 8;
    const canvas = document.createElement('canvas'); canvas.width = 512; canvas.height = 256;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = striped ? '#f5f2e9' : '#' + base.toString(16).padStart(6, '0');
    ctx.fillRect(0, 0, 512, 256);
    if (striped) {
      ctx.fillStyle = '#' + base.toString(16).padStart(6, '0');
      ctx.fillRect(0, 91, 512, 74);
    }
    for (const x of [128, 384]) {
      ctx.beginPath(); ctx.arc(x, 128, 31, 0, Math.PI * 2);
      ctx.fillStyle = '#f8f5ec'; ctx.fill();
      ctx.strokeStyle = 'rgba(25,22,18,.55)'; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = '#171717'; ctx.font = 'bold 38px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(String(number), x, 130);
    }
    const map = new THREE.CanvasTexture(canvas); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = getTextureAnisotropy();
    const material = new THREE.MeshPhysicalMaterial({ map, roughness: 0.13, clearcoat: 1, clearcoatRoughness: 0.045 });
    ballMaterials.set(number, material); return material;
  };
  const ballGeo = getSphereGeometry(ballRadius, 32, 24);
  const addBall = (number, x, z, material = getBallMaterial(number)) => {
    const ball = new THREE.Mesh(ballGeo, material);
    ball.position.set(x, topY + ballRadius, z);
    ball.castShadow = true; ball.receiveShadow = true; add(ball);
  };
  const rows = [[1], [9, 2], [3, 8, 10], [11, 4, 12, 5], [6, 13, 7, 14, 15]];
  const spacing = ballRadius * 2.04;
  let objectBallCount = 0;
  rows.forEach((row, r) => row.forEach((number, c) => {
    addBall(number, 0.38 + r * spacing * 0.866, (c - r / 2) * spacing);
    objectBallCount += 1;
  }));
  const cueMaterial = new THREE.MeshPhysicalMaterial({ color: 0xf8f6ef, roughness: 0.12, clearcoat: 1 });
  addBall(0, -0.78, 0, cueMaterial);

  // 两支完整球杆存放在桌侧双槽立式球杆架：皮头、先角、枫木前节、接牙和握把分段可辨。
  const cueRack = new THREE.Group();
  cueRack.position.set(-1.63, 0, 0);
  const rackFoot = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.045, 0.46), woodDark);
  rackFoot.position.set(0, 0.055, 0); cueRack.add(rackFoot);
  // 两个槽位各有独立背板，分别托住对应球杆，避免其中一根缺少支撑而悬空。
  for (const postZ of [-0.17, 0.17]) {
    const rackPost = roundedBox(0.13, 0.88, 0.09, 0.025, wood, 0, 0.48, postZ, 4);
    cueRack.add(rackPost);
  }
  for (const z of [-0.12, 0.12]) {
    const lowerCup = new THREE.Mesh(getTorusGeometry(0.035, 0.008, 8, 24), brass);
    lowerCup.position.set(0, 0.15, z); lowerCup.rotation.x = Math.PI / 2; cueRack.add(lowerCup);
    const upperGuide = new THREE.Mesh(getTorusGeometry(0.025, 0.006, 8, 24), woodDark);
    upperGuide.position.set(0, 0.94, z); upperGuide.rotation.x = Math.PI / 2; cueRack.add(upperGuide);

    const cue = new THREE.Group();
    const makeCueSection = (radiusBottom, radiusTop, length, y, material) => {
      const part = new THREE.Mesh(getCylinderGeometry(radiusTop, radiusBottom, length, 16), material);
      part.position.y = y; part.castShadow = true; cue.add(part);
    };
    const maple = new THREE.MeshStandardMaterial({ color: 0xd0a978, roughness: 0.42 });
    const ebony = new THREE.MeshStandardMaterial({ color: 0x241b17, roughness: 0.34 });
    const wrap = new THREE.MeshStandardMaterial({ color: 0x171819, roughness: 0.91 });
    const ferrule = new THREE.MeshStandardMaterial({ color: 0xe8e2d6, roughness: 0.3 });
    const cueTip = new THREE.MeshStandardMaterial({ color: 0x315b78, roughness: 0.76 });
    makeCueSection(0.0055, 0.0055, 0.018, 1.775, cueTip);
    makeCueSection(0.006, 0.0065, 0.045, 1.744, ferrule);
    makeCueSection(0.0065, 0.0115, 0.82, 1.311, maple);
    makeCueSection(0.0115, 0.014, 0.055, 0.874, ebony);
    makeCueSection(0.014, 0.015, 0.40, 0.646, wrap);
    makeCueSection(0.015, 0.016, 0.045, 0.424, ebony);
    const buttCap = new THREE.Mesh(getCylinderGeometry(0.016, 0.016, 0.025, 20), brass);
    buttCap.position.y = 0.389; cue.add(buttCap);
    // 球杆整体下移，使黄铜尾帽底面精确落在底座顶面（y=0.0775m），
    // 下托环与上导环同时穿过杆身，不再出现球杆脱离底座的悬空间隙。
    cue.position.set(0, -0.299, z);
    cueRack.add(cue);
  }
  table.add(cueRack);

  const chalk = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.024, 0.028),
    new THREE.MeshStandardMaterial({ color: 0x315d78, roughness: 0.78 }));
  chalk.position.set(-1.22, topY + 0.012, 0.43); add(chalk);

  table.userData.poolTable = {
    type: 'American nine-foot eight-ball',
    playingSurface: { length: 2.54, width: 1.27, height: topY },
    outerDimensions: { length: 2.92, width: 1.64 },
    objectBallCount, cueBallCount: 1, totalBallCount: objectBallCount + 1,
    cueCount: 2, pocketCount: pockets.length, floorContactY: floorY, feetBottomOffset: 0,
  };
}

// 投影幕与投影机共用材质状态；幕布先创建，投影机随后接入开关控制。
let projectionScreenMaterial = null;
let projectionTexture = null;

function createProjectionArtwork() {
  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  canvas.height = 720;
  const ctx = canvas.getContext('2d');
  const sky = ctx.createLinearGradient(0, 0, 0, 720);
  sky.addColorStop(0, '#071a36');
  sky.addColorStop(0.55, '#24628a');
  sky.addColorStop(1, '#f1a66e');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 720);
  // 远山与前景剪影，构成真正贴在幕面上的宽银幕画面。
  ctx.fillStyle = '#183b55';
  ctx.beginPath(); ctx.moveTo(0, 470); ctx.lineTo(180, 285); ctx.lineTo(330, 430);
  ctx.lineTo(520, 230); ctx.lineTo(760, 465); ctx.lineTo(960, 300);
  ctx.lineTo(1280, 485); ctx.lineTo(1280, 720); ctx.lineTo(0, 720); ctx.fill();
  ctx.fillStyle = '#102b3c';
  ctx.beginPath(); ctx.moveTo(0, 560); ctx.lineTo(260, 430); ctx.lineTo(470, 560);
  ctx.lineTo(760, 390); ctx.lineTo(1030, 570); ctx.lineTo(1280, 445);
  ctx.lineTo(1280, 720); ctx.lineTo(0, 720); ctx.fill();
  const glow = ctx.createRadialGradient(930, 245, 10, 930, 245, 250);
  glow.addColorStop(0, 'rgba(255,224,173,.85)');
  glow.addColorStop(1, 'rgba(255,190,130,0)');
  ctx.fillStyle = glow; ctx.fillRect(650, 0, 630, 600);
  ctx.fillStyle = 'rgba(5,16,30,.42)';
  ctx.fillRect(70, 500, 470, 145);
  ctx.fillStyle = '#f7f2e8';
  ctx.font = '600 24px Arial, sans-serif';
  ctx.fillText('家庭影院  ·  HOME CINEMA', 105, 550);
  ctx.font = '500 48px Arial, sans-serif';
  ctx.fillText('沉浸式观影体验', 105, 612);
  ctx.font = '20px Arial, sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,.82)';
  ctx.fillText('4K ULTRA HD  /  DOLBY SURROUND', 105, 660);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = getTextureAnisotropy();
  return texture;
}

// 家庭厅投影幕布：挂在台球桌以西的西墙内表面（x5.34），120 英寸 16:9 画框幕，幕面朝东。
function createProjectionScreen(materials, group, floorY) {
  const wallX = 5.34; // J4 内表面
  const cz = Z(7.2);
  projectionScreenMaterial = new THREE.MeshStandardMaterial({
    color: 0xf2f1ec, roughness: 0.94, metalness: 0,
    emissive: 0x000000, emissiveIntensity: 0,
  });
  projectionTexture = createProjectionArtwork();
  // 电动幕盒：贴墙横挂，底部出幕
  group.add(box(0.13, 0.14, 2.76, materials.black, wallX + 0.08, floorY + 2.50, cz));
  for (const dz of [-1.2, 1.2]) {
    group.add(box(0.10, 0.06, 0.06, materials.dark, wallX + 0.05, floorY + 2.50, Z(7.2 + dz)));
  }
  // 黑色幕框与白塑幕面（幕面略靠外，留出均匀黑边）
  group.add(box(0.012, 1.52, 2.70, materials.black, wallX + 0.062, floorY + 1.67, cz));
  const screenFace = new THREE.Mesh(new THREE.PlaneGeometry(2.60, 1.42), projectionScreenMaterial);
  screenFace.rotation.y = Math.PI / 2; // 正面朝东，接收投影机画面
  screenFace.position.set(wallX + 0.078, floorY + 1.67, cz);
  screenFace.castShadow = false;
  screenFace.receiveShadow = true;
  group.add(screenFace);
  // 下配重杆
  group.add(box(0.03, 0.05, 2.72, materials.dark, wallX + 0.064, floorY + 0.885, cz));
}

// 家庭厅投影机：吊装在幕布以东 5m 的天花板上，镜头朝西对准幕面。
function createProjector(materials, group, floorY) {
  const x = 10.41; // 幕面 x5.414 以东 5.0m
  const ceilY = EAVE - u(14);
  const cz = Z(7.2);
  const lensMat = new THREE.MeshStandardMaterial({
    color: 0x0c1a26, emissive: 0x1b4a6e, emissiveIntensity: 0.12, roughness: 0.15, metalness: 0.2,
  });
  // 吊架：吸顶盘 + 吊管 + 万向头
  group.add(box(0.18, 0.03, 0.18, materials.dark, x, ceilY - 0.015, cz));
  group.add(cylinder(0.024, 0.28, materials.metal, x, ceilY - 0.17, cz, 16));
  group.add(cylinder(0.045, 0.05, materials.black, x, ceilY - 0.325, cz, 16));
  // 机身：镜头朝西并略向下仰（正对幕布中心）
  const body = new THREE.Group();
  body.position.set(x, ceilY - 0.45, cz);
  body.rotation.z = 0.10;
  body.add(roundedBox(0.38, 0.13, 0.29, 0.02, materials.dark, 0, 0, 0, 3));
  body.add(box(0.30, 0.012, 0.22, materials.black, 0, 0.070, 0)); // 顶盖分缝
  for (const dy of [-0.035, 0, 0.035]) {
    body.add(box(0.22, 0.010, 0.008, materials.black, 0.04, dy, 0.147)); // 侧面散热格栅
  }
  const barrel = cylinder(0.052, 0.045, materials.black, -0.195, 0, 0, 24);
  barrel.rotation.z = Math.PI / 2;
  body.add(barrel);
  const lens = cylinder(0.040, 0.008, lensMat, -0.220, 0, 0, 24);
  lens.rotation.z = Math.PI / 2;
  body.add(lens);
  group.add(body);

  let powered = false;
  const togglePower = () => {
    powered = !powered;
    if (projectionScreenMaterial) {
      projectionScreenMaterial.map = powered ? projectionTexture : null;
      projectionScreenMaterial.emissiveMap = powered ? projectionTexture : null;
      projectionScreenMaterial.emissive.setHex(powered ? 0xffffff : 0x000000);
      projectionScreenMaterial.emissiveIntensity = powered ? 0.72 : 0;
      projectionScreenMaterial.color.setHex(powered ? 0xffffff : 0xf2f1ec);
      projectionScreenMaterial.needsUpdate = true;
    }
    lensMat.emissive.setHex(powered ? 0x8bdcff : 0x1b4a6e);
    lensMat.emissiveIntensity = powered ? 2.2 : 0.12;
    return powered;
  };
  // 复用场景点击控制通道：点击投影机本体即可开关机。
  body.userData.openingMotion = { toggle: togglePower, update: () => false };
}

function createWasher(materials, group, x, z, floorY, rotation = 0) {
  const washer = new THREE.Group();
  washer.add(box(0.72, 0.86, 0.68, materials.white, 0, 0.43, 0));
  const door = cylinder(0.24, 0.055, materials.dark, 0, 0.45, 0.365, 40);
  door.rotation.x = Math.PI / 2;
  washer.add(door);
  const glass = cylinder(0.18, 0.06, materials.glass, 0, 0.45, 0.4, 40);
  glass.rotation.x = Math.PI / 2;
  washer.add(glass);
  washer.add(box(0.48, 0.1, 0.03, materials.metal, 0, 0.75, 0.35));
  washer.position.set(x, floorY, Z(z));
  washer.rotation.y = rotation;
  group.add(washer);
}

// 楼梯间净空按墙内表面计算：西墙 x7120(120)→7240；东墙一层 x9820(240)→9700、
// 二层 x9820(240)→9700；北墙 z14320(240)→14200；南墙 z9220(240)→9340。
// 按图纸实测：西跑净宽 1140（x7240~8380），东跑净宽 1140（x8560~9700），
// 两跑之间为 60 扶手 + 120 隔墙（x8380~8560）；梯下储藏室位于东跑正下方。
const STAIR_WELL_WEST = u(724);
const STAIR_WELL_EAST_1F = u(970);
const STAIR_WELL_EAST_2F = u(970);
const STAIR_WELL_NORTH = u(1420);
const STAIR_WELL_SOUTH = u(934);
const STAIR_WELL_GAP = u(18);

function createStair(materials, group, baseY, rise) {
  const lowerCount = 10;
  const upperCount = 14;
  const stepRise = rise / (lowerCount + upperCount);
  const tread = u(27);
  const slab = u(16);
  const wellEast = baseY > 0 ? STAIR_WELL_EAST_2F : STAIR_WELL_EAST_1F;
  // 两跑按图纸各占井道一半：下跑在西侧 x7240~8380，上跑在东侧 x8560~9700。
  const runWidth = (wellEast - STAIR_WELL_WEST - STAIR_WELL_GAP) / 2;
  const westX = STAIR_WELL_WEST + runWidth / 2;
  const eastX = STAIR_WELL_WEST + runWidth + STAIR_WELL_GAP + runWidth / 2;
  // 图纸首级踏步线在 z10520：下跑 10 级到 z12950 的休息平台，上跑 14 级回到 z9440。
  const zStart = u(1052);
  const zTurn = zStart + (lowerCount - 1) * tread;
  const upperEnd = zTurn - (upperCount - 1) * tread;
  const landingY = baseY + lowerCount * stepRise;

  // 起步处楼板：楼梯井南缘（z9.34）到首级踏步（z10.52）之间补满，顶面与楼层面平齐。
  const startDepth = zStart - STAIR_WELL_SOUTH;
  group.add(box(runWidth, slab, startDepth, materials.floor,
    westX, baseY - slab / 2, Z(STAIR_WELL_SOUTH + startDepth / 2), 0.5));

  // 两跑贴墙：西侧下跑自南向北起步（左边起步），北端折返后东侧上跑自北向南；
  // 东侧上跑净空较高，其下方即梯下储藏室。踏步面铺木地板，与室内地面同色；斜梁仍为石材。
  for (let i = 0; i < lowerCount; i += 1) {
    const top = baseY + (i + 1) * stepRise;
    group.add(box(runWidth, slab, tread, materials.floor,
      westX, top - slab / 2, Z(zStart + i * tread), 0.5));
  }
  for (let j = 0; j < upperCount; j += 1) {
    const top = baseY + (lowerCount + j + 1) * stepRise;
    group.add(box(runWidth, slab, tread, materials.floor,
      eastX, top - slab / 2, Z(zTurn - j * tread), 0.5));
  }
  for (const [x, startZ, endZ, y1, y2] of [
    [westX - runWidth / 2 + 0.08, zStart, zTurn, baseY + stepRise - slab, landingY - slab],
    [westX + runWidth / 2 - 0.08, zStart, zTurn, baseY + stepRise - slab, landingY - slab],
    [eastX - runWidth / 2 + 0.08, zTurn, upperEnd, landingY - slab, baseY + rise - slab],
    [eastX + runWidth / 2 - 0.08, zTurn, upperEnd, landingY - slab, baseY + rise - slab],
  ]) {
    group.add(beamBetween([x, y1, Z(startZ)], [x, y2, Z(endZ)], 0.09, materials.marble));
  }

  // 北端休息平台一直铺到北墙内表面，横跨整个楼梯间净宽；平台下方做实体基座，
  // 从楼梯间看过去不再是一个悬空薄板的内凹空洞。
  const landingStart = zTurn + tread / 2;
  const landingDepth = STAIR_WELL_NORTH - landingStart;
  group.add(box(wellEast - STAIR_WELL_WEST, 0.16, landingDepth, materials.floor,
    (STAIR_WELL_WEST + wellEast) / 2, landingY - 0.08,
    Z((landingStart + STAIR_WELL_NORTH) / 2), 0.5));
  const landingBaseH = landingY - 0.16 - baseY;
  group.add(box(wellEast - STAIR_WELL_WEST, landingBaseH, landingDepth, materials.interiorWall,
    (STAIR_WELL_WEST + wellEast) / 2, baseY + landingBaseH / 2,
    Z((landingStart + STAIR_WELL_NORTH) / 2)));

  // 扶手（0.9m 高）：贴墙外侧与梯井内侧。
  // 造型：黄铜宝瓶柱（下粗中细上粗）顶球形柱头，上方双层木扶手（主扶手 70×50、
  // 副扶手 40×30），中段加一道黄铜安全横杆。柱脚踩在每级踏步顶面上。
  const outerWest = STAIR_WELL_WEST + 0.04;
  const innerWest = westX + runWidth / 2 - 0.04;
  const innerEast = eastX - runWidth / 2 + 0.04;
  const outerEast = eastX + runWidth / 2 - 0.04;
  const HANDRAIL_H = 0.9;
  const baluster = (x, base, z) => {
    const seg = (r1, r2, h, yc) => {
      const m = new THREE.Mesh(getCylinderGeometry(r1, r2, h, 16), materials.brass);
      m.position.set(x, base + yc, Z(z));
      m.castShadow = true; m.receiveShadow = true;
      group.add(m);
    };
    seg(0.026, 0.038, 0.05, 0.025);
    seg(0.038, 0.018, 0.55, 0.325);
    seg(0.018, 0.024, 0.13, 0.655);
    seg(0.024, 0.028, 0.15, 0.825);
    const finial = new THREE.Mesh(getSphereGeometry(0.042, 20, 14), materials.brass);
    finial.position.set(x, base + 0.89, Z(z));
    finial.castShadow = true;
    group.add(finial);
  };
  for (const [x, z1, z2, y1, y2] of [
    [outerWest, zStart, zTurn, baseY + stepRise + HANDRAIL_H, landingY + HANDRAIL_H],
    [innerWest, zStart, zTurn, baseY + stepRise + HANDRAIL_H, landingY + HANDRAIL_H],
    [innerEast, zTurn, upperEnd, landingY + stepRise + HANDRAIL_H, baseY + rise + HANDRAIL_H],
    [outerEast, zTurn, upperEnd, landingY + stepRise + HANDRAIL_H, baseY + rise + HANDRAIL_H],
  ]) {
    // 主扶手（木）
    group.add(beamBetween([x, y1, Z(z1)], [x, y2, Z(z2)], 0.05, materials.wood));
    // 副扶手（木，低 22cm）
    group.add(beamBetween([x, y1 - 0.22, Z(z1)], [x, y2 - 0.22, Z(z2)], 0.035, materials.dark));
    // 黄铜中段横杆
    group.add(beamBetween([x, y1 - 0.44, Z(z1)], [x, y2 - 0.44, Z(z2)], 0.022, materials.brass));
  }
  for (const i of [0, 2, 5, 8]) {
    for (const x of [outerWest, innerWest]) {
      baluster(x, baseY + (i + 1) * stepRise, zStart + i * tread);
    }
  }
  for (const j of [0, 4, 9, 13]) {
    const top = baseY + (lowerCount + j + 1) * stepRise;
    for (const x of [innerEast, outerEast]) {
      baluster(x, top, zTurn - j * tread);
    }
  }

  // 两跑之间的隔墙占满 x8380~8560 整条缝（120 隔墙 + 60 扶手槽一并砌实），
  // 墙顶随东跑逐级降到底板；一层南端 z9440~10340 是梯下储藏室门洞。
  const partitionZ0 = baseY > 0 ? u(944) : u(1034);
  const partitionX = STAIR_WELL_WEST + runWidth + STAIR_WELL_GAP / 2;
  for (let j = 0; j < upperCount; j += 1) {
    const zc = zTurn - j * tread;
    const z1 = Math.max(zc - tread / 2, partitionZ0);
    const z2 = Math.min(zc + tread / 2, landingStart);
    if (z2 - z1 <= 0.001) continue;
    const height = baseY + (lowerCount + j + 1) * stepRise - slab - baseY;
    group.add(box(STAIR_WELL_GAP, height, z2 - z1, materials.interiorWall,
      partitionX, baseY + height / 2, Z((z1 + z2) / 2)));
  }
}

// 一层楼梯按 1-1 剖面：下跑 10 步（短）、上跑 14 步（长），共 24 步，上下跑长度与左右均按用户要求互换。
// 与二层共用同一套平面几何与上下朝向，仅整体标高不同；东跑下方仍是梯下储藏室。
function createStairFloor1(materials, group) {
  createStair(materials, group, 0, FLOOR_2);
}

// 梯下储藏室门 M0922B：开在两跑之间的隔墙 x8380~8560 上，洞口 z9440~10340，
// 合页在南端，门扇向储藏室内（东）开启，对应图纸门弧。
function createStorageDoor(materials, group) {
  const x = u(847);
  const z1 = u(944);
  const z2 = u(1034);
  const height = u(220);
  const t = u(6);
  for (const z of [z1, z2]) {
    group.add(box(u(18), height, t, materials.dark, x, height / 2, Z(z)));
  }
  group.add(box(u(18), t, z2 - z1, materials.dark, x, height + t / 2, Z((z1 + z2) / 2)));
  group.add(box(u(18), u(2), z2 - z1, materials.brass, x, u(1), Z((z1 + z2) / 2)));
  const leafX = (z2 - z1) - u(4);
  const leaf = new THREE.Group();
  leaf.add(box(leafX, height - u(8), u(5), materials.wood, leafX / 2, height / 2, 0));
  leaf.add(box(u(10), u(6), u(6), materials.brass, leafX - u(14), u(105), u(4)));
  leaf.position.set(x, 0, Z(z1));
  leaf.rotation.y = 0.35;
  group.add(leaf);
}

// 梯下储藏室（x8560~9700 / planZ 9340~12950）与北部第二间降板卫生间。
// 储藏室由两跑之间隔墙上的 M0922B 门进入，南墙 I7a、东墙 E10a 均为实墙（E10a 上为 C1515 窗）。
function createNorthServiceRooms(materials, group) {
  const wall = materials.interiorWall;
  const drop = -u(40);

  // 储藏室：范围按图纸，只有 x8560~9700 / z9340~12950 这一跨，地面铺薄砖；
  // 货架贴东墙，避让北端上跑斜板下的低净空。
  group.add(box(u(114), 0.02, u(361), materials.tile,
    u(913), 0.016, Z(u(1114.5))));
  const shelves = new THREE.Group();
  for (const z of [u(1215), u(1285)]) {
    shelves.add(box(u(36), u(120), u(30), materials.wood, u(943), u(60), Z(z)));
    for (let i = 0; i < 3; i += 1) {
      shelves.add(box(u(34), u(3), u(28), materials.wood, u(943), u(26) + i * u(38), Z(z)));
    }
  }
  group.add(tagPiece(shelves, {
    name: '储藏室 · 木质货架', room: '储藏室', floor: '一层',
    material: '木质货架', desc: '贴东墙两层货架，避让上跑斜板净空。',
  }));
  createStorageDoor(materials, group);

  // 盥洗区（x5220~7120 / planZ 11000~13120，降板 400）：
  // 按一层平面图，西墙内侧自北向南为洗衣机（方形带圆形舱门）与洗手台（方盆+龙头），均面东；
  // 西墙一列管井，z11000 为降板边。
  group.add(box(X[5] - X[4], u(40), u(12), wall,
    (X[4] + X[5]) / 2, -u(20), Z(u(1100))));
  // 洗衣机：贴西墙北端，机身背面靠管井面（x5380），正面朝东
  const washer = new THREE.Group();
  const washerX = u(538) + 0.29;
  const washerZ = u(1202);
  washer.add(box(0.58, 0.85, 0.60, materials.white, washerX, drop + 0.425, Z(washerZ)));
  washer.add(box(0.54, 0.02, 0.56, materials.metal, washerX, drop + 0.86, Z(washerZ)));
  washer.add(box(0.02, 0.14, 0.52, materials.dark, washerX + 0.29, drop + 0.76, Z(washerZ)));
  const washerDoor = cylinder(0.2, 0.02, materials.glass, washerX + 0.29, drop + 0.44, Z(washerZ), 40);
  washerDoor.rotation.z = Math.PI / 2;
  washer.add(washerDoor);
  const washerRim = new THREE.Mesh(getTorusGeometry(0.205, 0.018, 10, 40), materials.metal);
  washerRim.rotation.y = Math.PI / 2;
  washerRim.position.set(washerX + 0.295, drop + 0.44, Z(washerZ));
  washer.add(washerRim);
  group.add(tagPiece(washer, {
    name: '盥洗区 · 洗衣机', room: '盥洗区', floor: '一层',
    material: '白色机身 / 玻璃舱门 / 不锈钢面板',
    desc: '贴西墙北端的滚筒洗衣机，正面朝东，与南侧洗手台成组布置。',
  }));
  // 洗手台：贴西墙南段，柜体 0.62 深、0.78 长，方盆与龙头居中，面东使用
  const vanity = new THREE.Group();
  const vanityX = u(534) + 0.31;
  const vanityZ = u(1131);
  vanity.add(roundedBox(0.58, 0.72, 0.74, 0.015, materials.wood, vanityX, drop + 0.36, Z(vanityZ), 3));
  vanity.add(roundedBox(0.62, 0.06, 0.80, 0.02, materials.white, vanityX, drop + 0.75, Z(vanityZ), 4));
  vanity.add(roundedBox(0.38, 0.10, 0.32, 0.03, materials.white,
    vanityX + 0.05, drop + 0.83, Z(vanityZ), 3));
  vanity.add(box(0.30, 0.02, 0.24, materials.interior, vanityX + 0.05, drop + 0.878, Z(vanityZ)));
  vanity.add(cylinder(0.018, 0.22, materials.metal, vanityX - 0.19, drop + 0.89, Z(vanityZ), 16));
  vanity.add(box(0.16, 0.03, 0.03, materials.metal, vanityX - 0.11, drop + 0.995, Z(vanityZ)));
  vanity.add(box(0.02, 0.70, 0.60, materials.glass, u(529), drop + 1.48, Z(vanityZ)));
  for (const dz of [-0.31, 0.31]) {
    vanity.add(box(0.03, 0.74, 0.025, materials.metal, u(529), drop + 1.48, Z(vanityZ + dz)));
  }
  vanity.add(box(0.03, 0.025, 0.62, materials.metal, u(529), drop + 1.13, Z(vanityZ)));
  vanity.add(box(0.03, 0.025, 0.62, materials.metal, u(529), drop + 1.83, Z(vanityZ)));
  group.add(tagPiece(vanity, {
    name: '盥洗区 · 洗手台', room: '盥洗区', floor: '一层',
    material: '木质柜体 / 白色方盆 / 镜面',
    desc: '贴西墙南段的洗手台，方盆配单孔龙头，上方为金属边框镜面，面东使用。',
  }));
  for (const z of [u(1200), u(1240)]) {
    group.add(box(u(12), u(150), u(28), materials.metal, u(532), drop + u(75), Z(z)));
  }
}

function createBathroomBase(materials, group, levelY, eastX = X[3]) {
  // 降板房间的墙体必须继续落到 −400 地面，不能从本层 ±0 悬空开始。
  // 西带只补 E4 墙内半侧（墙中线 x120 以东）：墙外半侧已由散水带（−450~0 收至墙中线）填充，
  // 基座若占满墙厚会与散水体积互穿，且外半侧内外均不可见。
  const height = u(40);
  const centerY = levelY - height / 2 - 0.02;
  group.add(box(u(12), height, ZA.E - ZA.C, materials.interiorWall,
    X[1] + u(6), centerY, Z((ZA.C + ZA.E) / 2)));
  group.add(box(u(12), height, ZA.E - ZA.C, materials.interiorWall,
    eastX, centerY, Z((ZA.C + ZA.E) / 2)));
  const x1 = X[1] + u(12);
  const x2 = eastX - u(6);
  for (const z of [ZA.C, ZA.E]) {
    group.add(box(x2 - x1, height, u(12), materials.interiorWall,
      (x1 + x2) / 2, centerY, Z(z)));
  }
}

function createNorthBathroomBase(materials, group, levelY, southZ = u(1242)) {
  // 南隔墙位置随楼层不同：一层 z12420，二层按 page-3 为 z10840，降板基座随之延伸。
  const height = u(40);
  const centerY = levelY - height / 2 - 0.02;
  for (const x of [X[4], X[5]]) {
    group.add(box(u(12), height, ZA.H - southZ, materials.interiorWall,
      x, centerY, Z((southZ + ZA.H) / 2)));
  }
  const x1 = X[4] + u(6);
  const x2 = X[5] - u(6);
  group.add(box(x2 - x1, height, u(12), materials.interiorWall,
    (x1 + x2) / 2, centerY, Z(southZ)));
  group.add(box(x2 - x1, height, u(24), materials.wall,
    (x1 + x2) / 2, centerY, Z(ZA.H)));
}

// 一层北卫生间（x5220~7120 / planZ 12420~14320，降板 400）：
// 南隔墙南移至 z12420（净深约 1.9m）：蹲便器与淋浴洁具同在西墙一侧，
// 蹲便器靠南、淋浴占北端；不设柱盆与坐便器，地面 i=1% 找坡至淋浴地漏。
function createNorthBathroomFixtures(materials, group, floorY) {
  // 蹲便器：西墙南段，长轴沿东西向，排水口在西端、脚踏板在东端
  const squat = new THREE.Group();
  const squatX = u(562);
  const squatZ = u(1294);
  squat.add(roundedBox(u(64), u(5), u(48), u(2), materials.white,
    squatX, floorY + u(2.5), Z(squatZ), 3));
  const squatBowl = cylinder(u(15), u(1.6), materials.interior,
    squatX + u(3), floorY + u(4.4), Z(squatZ), 32);
  squatBowl.scale.z = 0.62;
  squat.add(squatBowl);
  squat.add(cylinder(u(3.5), u(1), materials.metal,
    squatX - u(22), floorY + u(5.3), Z(squatZ), 16));
  for (const dz of [-u(13), u(13)]) {
    squat.add(box(u(18), u(2), u(10), materials.white,
      squatX + u(21), floorY + u(6), Z(squatZ + dz)));
  }
  // 贴西墙的冲洗阀与供水立管：紧贴墙面（x5280）、阀体高于蹲便器，不再悬在便器西沿上方
  squat.add(cylinder(u(2), u(80), materials.metal, u(529), floorY + u(100), Z(squatZ), 12));
  squat.add(box(u(10), u(10), u(6), materials.metal, u(533), floorY + u(120), Z(squatZ)));
  group.add(tagPiece(squat, {
    name: '北卫生间 · 蹲便器', room: '北卫生间', floor: '一层',
    material: '白色陶瓷 / 金属冲洗阀',
    desc: '西墙南段蹲便器，排水口在西端、脚踏板朝东，贴西墙设冲洗阀。',
  }));
  // 淋浴：西墙北端 0.9×0.88m，瓷砖底盘 + 西墙花洒与地漏（与蹲便器之间不设隔挡）
  const shower = new THREE.Group();
  const showerX = u(573);
  const showerZ = u(1374);
  shower.add(box(u(90), u(2), u(88), materials.tile, showerX, floorY + u(1), Z(showerZ)));
  shower.add(cylinder(u(6), u(1), materials.metal, showerX + u(12), floorY + u(2.6), Z(showerZ + u(14)), 16));
  // 西墙立杆、顶喷、手持花洒与置物架
  shower.add(cylinder(u(2.6), u(100), materials.metal, u(533), floorY + u(110), Z(showerZ), 14));
  shower.add(box(u(30), u(2.6), u(3), materials.metal, u(548), floorY + u(160), Z(showerZ)));
  shower.add(cylinder(u(10), u(1.6), materials.metal, u(563), floorY + u(159), Z(showerZ), 24));
  shower.add(box(u(3), u(18), u(3), materials.metal, u(533), floorY + u(95), Z(showerZ + u(14))));
  shower.add(cylinder(u(4), u(3), materials.metal, u(533), floorY + u(104), Z(showerZ + u(16)), 16));
  shower.add(box(u(26), u(2), u(12), materials.metal, u(541), floorY + u(85), Z(u(1402))));
  group.add(tagPiece(shower, {
    name: '北卫生间 · 淋浴洁具', room: '北卫生间', floor: '一层',
    material: '瓷砖底盘 / 金属花洒',
    desc: '西墙北端 0.9×0.88m 淋浴区，与蹲便器同侧且不设隔挡，配顶喷、手持花洒与地漏，地面 1% 找坡。',
  }));
}

// 二层北卫生间（x5220~7120 / planZ 10700~14320，降板 400）：
// 按 page-3 二层平面图，洁具全部贴东墙（楼梯间隔墙）自北向南排列：
// 北端淋浴（东墙花洒、东北角地漏、z13.18/z13.62 的 L 形挡水条）、
// 中部坐便器（水箱贴东墙、便器朝西）、南端洗手台；与一层西墙蹲便器布局不同。
function createFloor2NorthBathroomFixtures(materials, group, floorY) {
  const room = '二层北卫生间';
  const eastFace = u(706); // 东墙内表面 x7060
  // ── 淋浴区：北端瓷砖石基 ──
  const shower = new THREE.Group();
  const panDepth = u(102); // z13.18~14.20
  shower.add(box(u(178), u(1.2), panDepth, materials.tile,
    u(617), floorY + u(0.6), Z(u(1369))));
  // L 形挡水条：先沿 z13.18 从西侧铺至 x6.24，再北折至 z13.62 后抵东墙
  shower.add(box(u(84), u(4), u(6), materials.tile,
    u(582), floorY + u(2), Z(u(1318))));
  shower.add(box(u(6), u(4), u(44), materials.tile,
    u(624), floorY + u(2), Z(u(1340))));
  shower.add(box(u(82), u(4), u(6), materials.tile,
    u(665), floorY + u(2), Z(u(1362))));
  // 地漏：东北角，金属篦子与石基齐平
  shower.add(cylinder(u(6), u(0.8), materials.metal,
    u(682), floorY + u(1.4), Z(u(1398)), 24));
  for (const dz of [-u(2), u(2)]) {
    shower.add(box(u(9), u(0.4), u(0.8), materials.dark,
      u(682), floorY + u(1.9), Z(u(1398) + dz)));
  }
  // 东墙立杆、顶喷横臂与花洒、混水阀、手持花洒滑杆
  shower.add(cylinder(u(1.3), u(100), materials.metal,
    u(703), floorY + u(160), Z(u(1362)), 14));
  shower.add(box(u(32), u(2), u(2), materials.metal,
    u(690), floorY + u(212), Z(u(1362))));
  shower.add(cylinder(u(10), u(1.6), materials.metal,
    u(674), floorY + u(210), Z(u(1362)), 24));
  shower.add(box(u(5), u(10), u(16), materials.metal,
    u(702), floorY + u(105), Z(u(1362))));
  shower.add(cylinder(u(1.2), u(70), materials.metal,
    u(703), floorY + u(140), Z(u(1378)), 12));
  shower.add(cylinder(u(3.6), u(2.4), materials.metal,
    u(694), floorY + u(112), Z(u(1378)), 16));
  group.add(tagPiece(shower, {
    name: `${room} · 淋浴洁具`, room, floor: '二层',
    material: '瓷砖石基 / 金属花洒',
    desc: '二层平面图北端淋浴区：东墙立杆配顶喷与手持花洒，东北角地漏，z13.18/z13.62 设 L 形挡水条。',
  }));
  // ── 坐便器：水箱贴东墙，便器朝西，中心 z12.42 ──
  const toilet = new THREE.Group();
  const toiletZ = u(1242);
  toilet.add(roundedBox(u(17), u(40), u(50), u(2), materials.white,
    eastFace - u(8.5), floorY + u(55), Z(toiletZ), 3));
  toilet.add(roundedBox(u(50), u(16), u(38), u(10), materials.white,
    u(660), floorY + u(36), Z(toiletZ), 4));
  toilet.add(roundedBox(u(46), u(3), u(34), u(3), materials.white,
    u(660), floorY + u(45.5), Z(toiletZ), 4));
  toilet.add(box(u(20), u(32), u(30), materials.white,
    u(672), floorY + u(16), Z(toiletZ)));
  toilet.add(cylinder(u(2.5), u(1.2), materials.metal,
    u(697), floorY + u(75.6), Z(toiletZ), 20));
  group.add(tagPiece(toilet, {
    name: `${room} · 坐便器`, room, floor: '二层',
    material: '白色陶瓷 / 金属冲水按钮',
    desc: '二层平面图中部坐便器：水箱贴东墙、便器朝西，避让北侧淋浴挡水条。',
  }));
  // ── 洗手台：东墙南段，台面 z10.84~11.74，深 660 ──
  const vanity = new THREE.Group();
  const vanityZ = u(1129);
  vanity.add(roundedBox(u(62), u(70), u(86), u(1.5), materials.wood,
    u(673), floorY + u(35), Z(vanityZ), 3));
  vanity.add(roundedBox(u(66), u(4), u(90), u(1.2), materials.white,
    u(673), floorY + u(72), Z(vanityZ), 4));
  vanity.add(roundedBox(u(35), u(9), u(47), u(2), materials.white,
    u(666), floorY + u(78), Z(vanityZ), 3));
  vanity.add(box(u(30), u(2), u(40), materials.interior,
    u(666), floorY + u(83), Z(vanityZ)));
  vanity.add(cylinder(u(1.6), u(20), materials.metal,
    u(699), floorY + u(87), Z(vanityZ), 14));
  vanity.add(box(u(14), u(2.4), u(2.4), materials.metal,
    u(692), floorY + u(96), Z(vanityZ)));
  vanity.add(box(u(2), u(72), u(80), materials.glass,
    u(705), floorY + u(150), Z(vanityZ)));
  for (const dz of [-u(42), u(42)]) {
    vanity.add(box(u(2.4), u(76), u(2.4), materials.metal,
      u(705), floorY + u(150), Z(vanityZ + dz)));
  }
  group.add(tagPiece(vanity, {
    name: `${room} · 洗手台`, room, floor: '二层',
    material: '木质柜体 / 陶瓷方盆 / 镜面',
    desc: '二层平面图南端洗手台：贴东墙，台面 900 长、660 深，方盆配单孔龙头，上方挂镜。',
  }));
}

function addCeilingLights(group, materials, ceilingY) {
  // 西南卧室灯向西移入房间内，避开 x5220 的南北向内墙（I5/J4）造成穿模。
  const lamps = [];
  for (const [x, z] of [[10.7, 6.2], [15.2, 5.8], [4.4, 3], [15.4, 11.5]]) {
    const disc = cylinder(0.22, 0.045, materials.light, x, ceilingY - 0.06, Z(z), 32);
    disc.castShadow = false; // 自发光灯盘不参与阴影投射。
    group.add(disc);
    // 每盏吸顶灯对应一个暖色点光源，由昼夜系统在傍晚自动点亮、白天熄灭。
    const lamp = new THREE.PointLight(0xffd8a8, 0, 9.5, 2);
    lamp.position.set(x, ceilingY - 0.24, Z(z));
    lamp.userData.maxIntensity = 45;
    group.add(lamp);
    lamps.push(lamp);
  }
  group.userData.lamps = lamps;
}

function createEntryCabinet(materials, group, floorY) {
  // 为左侧 C1527 窗下移到 450 窗台腾出墙面：鞋柜改靠门厅西墙（I5，x5220）北端，
  // 柜背贴墙、柜门朝东；宽高比调为 1200 宽 × 950 高 × 340 深，换鞋凳置于柜前。
  const x = 5.45;
  const z = 3.66;
  const cab = new THREE.Group();
  cab.add(roundedBox(0.34, 0.95, 1.2, 0.012, materials.wood, x, floorY + 0.475, Z(z), 3));
  cab.add(roundedBox(0.38, 0.04, 1.26, 0.008, materials.white, x, floorY + 0.97, Z(z), 3));
  for (const dz of [-0.4, 0, 0.4]) {
    cab.add(box(0.012, 0.78, 0.012, materials.dark, x + 0.17, floorY + 0.49, Z(z + dz)));
  }
  // 柜门铜拉手与台面花器
  for (const dz of [-0.2, 0.2]) {
    cab.add(box(0.02, 0.025, 0.1, materials.brass, x + 0.18, floorY + 0.56, Z(z + dz)));
  }
  cab.add(cylinder(0.07, 0.18, materials.white, x, floorY + 1.08, Z(z + 0.42), 16));
  group.add(tagPiece(cab, {
    name: '门厅 · 鞋柜', room: '门厅', floor: '一层',
    material: '木质柜体 / 白色台面 / 黄铜拉手', desc: '门厅西墙鞋柜，柜门朝东，三格门配黄铜拉手，台面点缀花器。',
  }));
  const stoolX = 6.02;
  const stoolZ = 3.66;
  const stool = new THREE.Group();
  stool.add(roundedBox(0.34, 0.09, 0.46, 0.035, materials.fabric, stoolX, floorY + 0.44, Z(stoolZ), 4));
  for (const [dx, dz] of [[-0.12, -0.18], [0.12, -0.18], [-0.12, 0.18], [0.12, 0.18]]) {
    stool.add(taperedLeg(
      [stoolX + dx, floorY + 0.005, Z(stoolZ + dz)], [stoolX + dx, floorY + 0.4, Z(stoolZ + dz)],
      0.014, 0.019, materials.dark, 12,
    ));
  }
  stool.add(roundedBox(0.36, 0.015, 0.48, 0.006, materials.leather, stoolX, floorY + 0.5, Z(stoolZ), 2));
  group.add(tagPiece(stool, {
    name: '门厅 · 软包换鞋凳', room: '门厅', floor: '一层',
    material: '软包凳面 / 细木腿', desc: '鞋柜前东侧的软包换鞋凳，凳面皮革滚边。',
  }));
}

function createCourtyardFeatures(materials, group) {
  // 庭院地坪整体抬高 400（−450 → −50），并补 400 高基座填满墙内表面范围，构件不悬空。
  const baseY = -u(45) + 0.40;
  group.add(box(13.00 - 9.94, 0.40, 14.32 - 9.28, materials.plinth,
    (9.94 + 13.00) / 2, baseY - 0.22, Z((9.28 + 14.32) / 2)));
  const put = (mesh) => { mesh.castShadow = true; mesh.receiveShadow = true; group.add(mesh); return mesh; };
  const soil = new THREE.MeshStandardMaterial({ color: 0x3a2f24, roughness: 1 });
  const water = new THREE.MeshStandardMaterial({ color: 0x2f4a52, roughness: 0.12, metalness: 0.35 });
  const stoneDark = new THREE.MeshStandardMaterial({ color: 0x6f746f, roughness: 0.85 });
  const wellInner = new THREE.MeshStandardMaterial({ color: 0x2a2c28, roughness: 0.95, side: THREE.BackSide });
  const leafA = new THREE.MeshStandardMaterial({ color: 0x3f6b3a, roughness: 0.95, flatShading: true });
  const leafB = new THREE.MeshStandardMaterial({ color: 0x557f42, roughness: 0.95, flatShading: true });
  const leafC = new THREE.MeshStandardMaterial({ color: 0x2f5533, roughness: 0.95, flatShading: true });

  // ── 绿化带：取消石砌边框，改为地栽培土，三丛高低错落的灌木，点缀花枝 ──
  const planter = new THREE.Group();
  const planterPut = (mesh) => {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    planter.add(mesh);
    return mesh;
  };
  // 培土反补 0.40：组整体下沉后，培土顶面仍与庭院地面齐平。
  planter.add(box(0.5, 0.05, 2.36, soil, 12.74, baseY + 0.397, Z(11.9)));
  const flowerColors = [0xd9899b, 0xf2ede2, 0xe6c34f];
  for (const [ci, cz] of [11.05, 11.9, 12.75].entries()) {
    for (const [dx, dz, dy, r, mat] of [
      [0, 0, 0.66, 0.24, leafA], [-0.1, -0.14, 0.56, 0.18, leafB],
      [0.08, 0.16, 0.58, 0.17, leafC], [0.02, -0.02, 0.82, 0.16, leafB],
    ]) {
      const bush = planterPut(new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), mat));
      bush.position.set(12.78 + dx, baseY + dy, Z(cz + dz));
    }
    for (const [fi, [dx, dz, fy]] of [
      [-0.12, 0.1, 0.86], [0.12, -0.06, 0.92], [0, 0.22, 0.8], [0.06, -0.2, 0.84], [-0.06, -0.02, 0.98],
    ].entries()) {
      planter.add(cylinder(0.005, fy - 0.42, leafC, 12.78 + dx, baseY + (fy + 0.42) / 2, Z(cz + dz), 6));
      const bloomMat = new THREE.MeshStandardMaterial({ color: flowerColors[(ci + fi) % 3], roughness: 0.7 });
      const bloom = planterPut(new THREE.Mesh(new THREE.IcosahedronGeometry(0.035, 1), bloomMat));
      bloom.position.set(12.78 + dx, baseY + fy, Z(cz + dz));
    }
  }
  // 取消池壁后植栽整体下沉 0.40，直接落在培土面上。
  planter.position.y = -0.40;
  group.add(tagPiece(planter, {
    name: '天井 · 石砌花池', room: '天井', floor: '室外',
    material: '培土 / 灌木花枝',
    desc: '贴天井东侧的地栽绿化带，长 2.4m、宽 0.5m，无池壁边框，三丛灌木与点缀花枝。',
  }));

  // ── 天井地面满铺青石板；水井北侧贴西墙 1m 宽范围改为香芋种植带 ──
  const paverMat = new THREE.MeshStandardMaterial({ color: 0x8b9089, roughness: 0.9 });
  const jointMat = new THREE.MeshStandardMaterial({ color: 0x4b504a, roughness: 0.95 });
  const paverZ1 = 9.34;
  const paverZ2 = 14.32; // 北侧无墙，石板延伸至墙轴线，与北沿台阶相接
  const plantX1 = 9.94;
  const plantX2 = 10.94;
  const plantZ1 = 12.10;
  // 顶面略低于构件底面 2mm，避免与井台、花池底面共面闪烁。
  put(box(13.00 - plantX2, 0.03, paverZ2 - paverZ1, paverMat,
    (plantX2 + 13.00) / 2, baseY - 0.017, Z((paverZ1 + paverZ2) / 2)));
  put(box(plantX2 - plantX1, 0.03, plantZ1 - paverZ1, paverMat,
    (plantX1 + plantX2) / 2, baseY - 0.017, Z((paverZ1 + plantZ1) / 2)));
  for (let pz = paverZ1 + 0.59; pz < paverZ2 - 0.04; pz += 0.59) {
    const jx1 = pz > plantZ1 ? plantX2 : plantX1;
    put(box(13.00 - jx1, 0.004, 0.012, jointMat,
      (jx1 + 13.00) / 2, baseY + 0.001, Z(pz)));
  }
  for (let px = plantX1 + 0.76; px < 13.00 - 0.05; px += 0.76) {
    put(box(0.012, 0.004, plantZ1 - paverZ1, jointMat,
      px, baseY + 0.001, Z((paverZ1 + plantZ1) / 2)));
    if (px > plantX2) {
      put(box(0.012, 0.004, paverZ2 - plantZ1, jointMat,
        px, baseY + 0.001, Z((plantZ1 + paverZ2) / 2)));
    }
  }
  // ── 天井北沿两级台阶：向外出挑 600，与东西两侧散水同进深；
  //    第一级踏面 ±0.000 与散水顶面齐平，第二级 −0.225，下接室外地坪 ──
  const stepGrade = -u(45);
  const stepX1 = 9.82; // 与西侧散水东端（E10a 轴线）齐平
  const stepX2 = 13.12; // 与东侧散水西端（E10b 轴线）齐平
  for (const [z1, z2, top] of [[14.32, 14.62, 0], [14.62, 14.92, -0.225]]) {
    const cap = 0.03;
    put(box(stepX2 - stepX1, top - cap - stepGrade, z2 - z1, materials.plinth,
      (stepX1 + stepX2) / 2, (top - cap + stepGrade) / 2, Z((z1 + z2) / 2)));
    put(box(stepX2 - stepX1, cap, z2 - z1, paverMat,
      (stepX1 + stepX2) / 2, top - cap / 2, Z((z1 + z2) / 2)));
  }
  // 香芋种植带：培土 + 一株大叶香芋
  const taroSoil = new THREE.MeshStandardMaterial({ color: 0x3a2f24, roughness: 1 });
  put(box(plantX2 - plantX1 - 0.04, 0.05, paverZ2 - plantZ1 - 0.04, taroSoil,
    (plantX1 + plantX2) / 2, baseY - 0.005, Z((plantZ1 + paverZ2) / 2)));
  const taroStem = new THREE.MeshStandardMaterial({ color: 0x4c7a3d, roughness: 0.9 });
  const taroLeaf = new THREE.MeshStandardMaterial({ color: 0x2e5b33, roughness: 0.85, side: THREE.DoubleSide });
  const taroX = 10.44;
  const taroZ = 13.15;
  for (const [ox, oz, h, r, tilt] of [
    [0.02, 0.02, 1.12, 0.33, 0.18], [-0.20, 0.16, 0.94, 0.30, 0.34],
    [0.22, -0.14, 0.88, 0.28, 0.36], [-0.12, -0.22, 0.76, 0.27, 0.42],
    [0.16, 0.26, 0.72, 0.26, 0.44], [-0.24, -0.06, 0.58, 0.24, 0.5],
    [0.10, -0.04, 0.5, 0.23, 0.52],
  ]) {
    const lx = taroX + ox;
    const lz = taroZ + oz;
    put(taperedLeg([taroX, baseY + 0.02, Z(taroZ)], [lx, baseY + h, Z(lz)], 0.02, 0.013, taroStem, 8));
    const leaf = put(new THREE.Mesh(getSphereGeometry(1, 14, 10), taroLeaf));
    leaf.position.set(lx, baseY + h, Z(lz));
    leaf.scale.set(r, 0.022, r * 0.88);
    leaf.rotation.set(tilt, ox * 2.2, oz * 1.6);
  }

  // ── 天井庭院给排水：压水井（原井位）+ 水泵 + 1吨无塔供水器，沿 x=10.40 南北一字排开 ──
  // 布局：
  //   planZ=11.50  压水井（原八角井台 + 铸铁手摇压泵头）
  //   planZ=11.05  管道（压水井→水泵）
  //   planZ=10.60  水泵（方形带电机，浅灰金属）
  //   planZ=10.30  管道（水泵→供水器）
  //   planZ=9.90   无塔供水器（Φ800×2000 立罐，白色喷塑）
  // 供水器罐体 planX[10.00,10.80]、基础 planX[9.95,10.85]，占 x=10.40 轴线；
  // 厨房粗加工平台西端相应从 x=10.98 起（原 9.98 起），缩短 1.00m 让出供水器与西侧过道，
  // 台面与基础保持 0.13 净距，两者不再互穿。
  const wellX = 10.4;
  const wellZ = Z(11.5);
  const pumpZ = Z(10.6);
  const tankZ = Z(9.9);

  // ① 压水井：保留八角井台 + 石井圈 + 井筒水面，顶部装铸铁手摇压泵头
  const wellBase = put(new THREE.Mesh(getCylinderGeometry(0.56, 0.6, 0.12, 8), materials.plinth));
  wellBase.position.set(wellX, baseY + 0.06, wellZ);
  const curbProfile = [
    [0.36, 0], [0.44, 0], [0.46, 0.05], [0.46, 0.42],
    [0.44, 0.48], [0.38, 0.5], [0.33, 0.48], [0.33, 0.08],
  ].map(([px, py]) => new THREE.Vector2(px, py));
  const curb = put(new THREE.Mesh(new THREE.LatheGeometry(curbProfile, 48), materials.plinth));
  curb.position.set(wellX, baseY + 0.12, wellZ);
  const shaft = put(new THREE.Mesh(getCylinderGeometry(0.328, 0.328, 0.4, 32, 1, true), wellInner));
  shaft.position.set(wellX, baseY + 0.36, wellZ);
  group.add(cylinder(0.326, 0.01, water, wellX, baseY + 0.3, wellZ, 32));
  // 铸铁手摇压泵头：方形底座 + 立式泵体 + 横向曲柄把手
  const pumpHeadMat = new THREE.MeshStandardMaterial({ color: 0x3a3a36, roughness: 0.55, metalness: 0.4 });
  group.add(box(0.32, 0.06, 0.28, pumpHeadMat, wellX, baseY + 0.5, wellZ));          // 底座
  group.add(box(0.16, 0.44, 0.18, pumpHeadMat, wellX, baseY + 0.75, wellZ));        // 泵体
  group.add(cylinder(0.022, 0.14, pumpHeadMat, wellX, baseY + 1.04, wellZ, 12));    // 曲柄竖轴
  const crankArm = put(new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.03, 0.03), pumpHeadMat));
  crankArm.position.set(wellX + 0.19, baseY + 1.04, wellZ);
  group.add(crankArm);                                                               // 曲柄横臂
  group.add(cylinder(0.025, 0.06, pumpHeadMat, wellX + 0.38, baseY + 1.04, wellZ, 10)); // 把手

  // ② 管道段（压水井 → 水泵）：沿 Z 轴南北向镀锌管
  const pipeMat = new THREE.MeshStandardMaterial({ color: 0xa8a292, roughness: 0.4, metalness: 0.6 });
  const pipe1 = put(new THREE.Mesh(getCylinderGeometry(0.025, 0.025, 0.9, 16), pipeMat));
  pipe1.rotation.x = Math.PI / 2;
  pipe1.position.set(wellX, baseY + 0.6, Z(11.05));
  group.add(pipe1);

  // ③ 水泵：方形带电机外壳（浅灰）+ 底座 + 出水口法兰
  const pumpMat = new THREE.MeshStandardMaterial({ color: 0x9a9a9a, roughness: 0.6, metalness: 0.35 });
  group.add(box(0.44, 0.05, 0.34, materials.plinth, wellX, baseY + 0.025, pumpZ));   // 水泥底座
  group.add(box(0.40, 0.28, 0.30, pumpMat, wellX, baseY + 0.19, pumpZ));            // 泵体
  group.add(box(0.18, 0.16, 0.20, pumpMat, wellX, baseY + 0.41, pumpZ - 0.05));     // 电机端盖
  // 水泵接线盒
  group.add(box(0.10, 0.08, 0.06, pumpMat, wellX - 0.18, baseY + 0.34, pumpZ + 0.12));

  // ④ 管道段（水泵 → 无塔供水器）
  const pipe2 = put(new THREE.Mesh(getCylinderGeometry(0.025, 0.025, 0.72, 16), pipeMat));
  pipe2.rotation.x = Math.PI / 2;
  pipe2.position.set(wellX, baseY + 0.6, Z(10.36));
  group.add(pipe2);

  // ⑤ 1吨无塔供水器：Φ800×2000 立罐（白色喷塑压力容器）+ 鞍座支座
  const tankMat = new THREE.MeshStandardMaterial({ color: 0xe8e4dc, roughness: 0.55, metalness: 0.15 });
  group.add(box(0.90, 0.06, 0.90, materials.plinth, wellX, baseY + 0.03, tankZ));    // 混凝土基础
  group.add(cylinder(0.40, 2.0, tankMat, wellX, baseY + 1.06, tankZ, 32));            // 罐体
  // 上下封头：用半球近似（Lathe 半圆）
  const capProfileTop = [
    [0, 0], [0.08, 0.24], [0.18, 0.36], [0.30, 0.40], [0.40, 0.40], [0.40, 0],
  ].map(([px, py]) => new THREE.Vector2(px, py));
  const topCap = put(new THREE.Mesh(new THREE.LatheGeometry(capProfileTop, 32), tankMat));
  topCap.position.set(wellX, baseY + 2.06, tankZ);
  group.add(topCap);
  const botCap = put(topCap.clone());
  botCap.rotation.z = Math.PI;
  botCap.position.set(wellX, baseY + 0.06, tankZ);
  group.add(botCap);
  // 顶部排气阀（小圆柱）
  group.add(cylinder(0.02, 0.06, pumpHeadMat, wellX, baseY + 2.54, tankZ, 10));
  // 侧面压力表
  group.add(cylinder(0.04, 0.015, pumpHeadMat, wellX + 0.41, baseY + 1.5, tankZ, 12));
  // 鞍形支座（两块三角形板 + 横梁，简化为两个小立柱）
  group.add(box(0.08, 0.30, 0.60, pumpMat, wellX - 0.28, baseY + 0.21, tankZ));
  group.add(box(0.08, 0.30, 0.60, pumpMat, wellX + 0.28, baseY + 0.21, tankZ));

  // 管道三通（供水器出水口 → 向东接厨房粗洗平台台身，端头埋入 2.5cm 避免端面共面）
  const pipeOut = put(new THREE.Mesh(getCylinderGeometry(0.02, 0.02, 0.30, 14), pipeMat));
  pipeOut.rotation.z = Math.PI / 2;
  pipeOut.position.set(10.845, baseY + 0.6, Z(9.70));
  group.add(pipeOut);

  // ── 厨房粗加工平台：水井南侧、贴天井南墙 C1821 窗下（窗台 900，台面与龙头均低于窗台） ──
  // 砖砌台身＋凹进踢脚＋正面石材分缝；台面留洞嵌入不锈钢水槽，龙头朝水井，取水转身即可粗洗、剁切。
  // 西端自 x=10.98 起，为无塔供水器（基础东缘 x10.85）让出位置，台面长度缩至 1.40m。
  const prepX1 = 10.98;
  const prepX2 = 12.38;
  const prepZ1 = 9.36;
  const prepZ2 = 9.86; // 台面进深按 500mm 收窄，仍贴天井南墙
  const prepCX = (prepX1 + prepX2) / 2;
  const prepCZ = Z((prepZ1 + prepZ2) / 2);
  const prepTop = baseY + 0.82;
  group.add(box(prepX2 - prepX1 - 0.16, 0.08, prepZ2 - prepZ1 - 0.16, stoneDark,
    prepCX, baseY + 0.04, prepCZ));
  group.add(box(prepX2 - prepX1 - 0.04, 0.68, prepZ2 - prepZ1 - 0.04, materials.plinth,
    prepCX, baseY + 0.42, prepCZ));
  for (const sx of [11.35, 11.75]) {
    group.add(box(0.008, 0.56, 0.006, stoneDark, sx, baseY + 0.44, Z(prepZ2 - 0.018)));
  }
  // 台面分四块拼出水槽洞口（洞 x11050~11570 / z9440~9800），台厚 50、表面 820
  const slab = (x1, x2, z1, z2) => group.add(box(x2 - x1, 0.05, z2 - z1, materials.white,
    (x1 + x2) / 2, prepTop - 0.025, Z((z1 + z2) / 2)));
  slab(prepX1, 11.05, prepZ1, prepZ2);
  slab(11.57, prepX2, prepZ1, prepZ2);
  slab(11.05, 11.57, prepZ1, 9.44);
  slab(11.05, 11.57, 9.8, prepZ2);
  // 嵌入式不锈钢水槽：槽沿四边压住洞口，槽壁槽底下沉 180，槽底带排水口
  const sinkX = 11.31;
  const sinkPlanZ = 9.62;
  for (const s of [-1, 1]) {
    group.add(box(0.58, 0.012, 0.03, materials.metal, sinkX, prepTop + 0.002, Z(sinkPlanZ + s * 0.195)));
    group.add(box(0.03, 0.012, 0.42, materials.metal, sinkX + s * 0.275, prepTop + 0.002, Z(sinkPlanZ)));
    group.add(box(0.52, 0.18, 0.012, materials.metal, sinkX, prepTop - 0.09, Z(sinkPlanZ + s * 0.174)));
    group.add(box(0.012, 0.18, 0.36, materials.metal, sinkX + s * 0.254, prepTop - 0.09, Z(sinkPlanZ)));
  }
  group.add(box(0.52, 0.012, 0.36, materials.metal, sinkX, prepTop - 0.18, Z(sinkPlanZ)));
  group.add(cylinder(0.035, 0.006, materials.dark, sinkX, prepTop - 0.172, Z(sinkPlanZ), 16));
  // 鹅颈龙头：弯管自台面升起、探向水槽上方，带底座与手柄
  group.add(cylinder(0.032, 0.03, materials.metal, sinkX, prepTop + 0.015, Z(9.4), 16));
  const neck = put(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(sinkX, prepTop + 0.02, Z(9.4)),
    new THREE.Vector3(sinkX, prepTop + 0.24, Z(9.4)),
    new THREE.Vector3(sinkX, prepTop + 0.32, Z(9.48)),
    new THREE.Vector3(sinkX, prepTop + 0.3, Z(9.58)),
    new THREE.Vector3(sinkX, prepTop + 0.22, Z(9.6)),
  ]), 24, 0.014, 10), materials.metal));
  group.add(box(0.05, 0.015, 0.02, materials.metal, sinkX + 0.05, prepTop + 0.06, Z(9.4)));
  // 台面东侧：砧板菜刀、叠碗与一碗青菜
  group.add(roundedBox(0.42, 0.025, 0.3, 0.01, materials.wood, 11.81, prepTop + 0.013, Z(9.7), 2));
  group.add(box(0.16, 0.008, 0.035, materials.metal, 11.77, prepTop + 0.03, Z(9.7)));
  group.add(box(0.07, 0.02, 0.025, materials.dark, 11.64, prepTop + 0.032, Z(9.7)));
  const bowlProfile = [
    [0.04, 0], [0.12, 0.015], [0.165, 0.1], [0.17, 0.105], [0.16, 0.11], [0.115, 0.03], [0.04, 0.012],
  ].map(([px, py]) => new THREE.Vector2(px, py));
  for (const by of [0, 0.05]) {
    const bowl = put(new THREE.Mesh(new THREE.LatheGeometry(bowlProfile, 32), materials.white));
    bowl.position.set(12.20, prepTop + by, Z(9.68));
  }
  for (const [dx, dz] of [[-0.05, -0.03], [0.05, 0.02], [0, -0.06]]) {
    const veg = put(new THREE.Mesh(new THREE.IcosahedronGeometry(0.05, 1), leafB));
    veg.position.set(12.20 + dx, prepTop + 0.14, Z(9.68 + dz));
  }
  // 正面毛巾杆与亚麻擦手布
  const towelBar = cylinder(0.012, 0.42, materials.metal, 11.75, baseY + 0.6, Z(prepZ2 + 0.03), 12);
  towelBar.rotation.z = Math.PI / 2;
  group.add(towelBar);
  for (const s of [-1, 1]) {
    group.add(box(0.02, 0.03, 0.05, materials.metal, 11.75 + s * 0.2, baseY + 0.6, Z(prepZ2 + 0.005)));
  }
  group.add(roundedBox(0.24, 0.32, 0.02, 0.008, materials.linen, 11.75, baseY + 0.45, Z(prepZ2 + 0.045), 2));
}

// 家庭厅点歌机：落地式点歌台，柜背贴推拉门东侧墙垛内表面（planZ 4.54），屏面朝北面向厅内。
function createKaraokeConsole(materials, group, floorY) {
  const cx = 12.57; // 墙垛 x12.02~13.12 居中
  const backZ = 4.54; // 家庭厅南墙内表面
  const cz = Z(backZ + 0.19);
  const screenMat = new THREE.MeshStandardMaterial({
    color: 0x0b1622, emissive: 0x1f5f8c, emissiveIntensity: 0.5, roughness: 0.24, metalness: 0.1,
  });
  // 踢脚、柜体、台面与铜收边
  group.add(box(0.36, 0.04, 0.28, materials.black, cx, floorY + 0.02, cz));
  group.add(roundedBox(0.42, 0.92, 0.38, 0.012, materials.dark, cx, floorY + 0.50, cz, 3));
  group.add(box(0.44, 0.02, 0.40, materials.black, cx, floorY + 0.97, cz));
  group.add(box(0.34, 0.014, 0.012, materials.brass, cx, floorY + 0.88, Z(backZ + 0.008)));
  group.add(box(0.05, 0.016, 0.012, materials.light, cx + 0.12, floorY + 0.80, Z(backZ + 0.008)));
  // 倾斜触控屏：屏顶向墙侧后仰
  const panel = new THREE.Group();
  panel.position.set(cx, floorY + 0.97, cz - 0.03);
  panel.rotation.x = 0.3;
  panel.add(box(0.36, 0.26, 0.02, materials.black, 0, 0.15, 0));
  panel.add(box(0.32, 0.22, 0.008, screenMat, 0, 0.15, -0.013));
  group.add(panel);
  // 前方托板与两支无线麦克风
  group.add(box(0.30, 0.015, 0.10, materials.dark, cx, floorY + 0.74, Z(backZ + 0.41)));
  for (const dx of [-0.07, 0.07]) {
    const mic = cylinder(0.017, 0.18, materials.black, cx + dx, floorY + 0.756, Z(backZ + 0.41), 12);
    mic.rotation.z = Math.PI / 2;
    group.add(mic);
    const ring = cylinder(0.021, 0.025, materials.brass, cx + dx + 0.09, floorY + 0.756, Z(backZ + 0.41), 12);
    ring.rotation.z = Math.PI / 2;
    group.add(ring);
  }
}

function createFloor2Lounge(materials, group, floorY) {
  // 参考图为 U 型一体木作：东墙高柜 →(转角)→ 南窗卧榻 →(转角)→ 西端直角书桌往北返。
  // 沙发在 U 外西侧背贴书桌；单椅 + 满铺地毯在 U 内侧。木作统一浅橡木细纹。
  const ceilY = EAVE - u(14);
  const roomH = ceilY - floorY;

  // ── 参考图浅橡木：低饱和暖色、细密纵向导管与轻微山纹，哑光木蜡油质感 ──
  const oakCanvas = document.createElement('canvas');
  oakCanvas.width = 1024; oakCanvas.height = 1024;
  const oc = oakCanvas.getContext('2d');
  const oakPixels = oc.createImageData(1024, 1024);
  for (let y = 0; y < 1024; y += 1) {
    for (let x = 0; x < 1024; x += 1) {
      const flow = x + 3 * Math.sin(y * 0.008) + 1.2 * Math.sin(y * 0.03 + x * 0.004);
      const grain = Math.sin(flow * 0.16) * 3 + Math.sin(flow * 0.51) * 2.4 + Math.sin(flow * 1.43) * 1.6 + Math.sin(flow * 3.1) * 0.9;
      const noise = (Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
      const tone = grain + noise * 3.2;
      const i = (y * 1024 + x) * 4;
      oakPixels.data[i] = 203 + tone;
      oakPixels.data[i + 1] = 158 + tone * 0.84;
      oakPixels.data[i + 2] = 108 + tone * 0.66;
      oakPixels.data[i + 3] = 255;
    }
  }
  oc.putImageData(oakPixels, 0, 0);
  let os = 911;
  const orand = () => { os = (os * 16807) % 2147483647; return (os - 1) / 2147483646; };
  for (let i = 0; i < 250; i += 1) {
    const gx = orand() * 1024;
    const drift = (orand() - 0.5) * 22;
    oc.beginPath();
    oc.moveTo(gx, -12);
    oc.bezierCurveTo(gx + drift, 280, gx - drift, 730, gx + drift * 0.3, 1036);
    oc.strokeStyle = orand() > 0.42 ? '#7a5636' : '#e8c99b';
    oc.globalAlpha = 0.04 + orand() * 0.06;
    oc.lineWidth = 0.45 + orand() * 1.1;
    oc.stroke();
  }
  for (let i = 0; i < 5; i += 1) {
    const cx = orand() * 1024; const cy = orand() * 1024;
    for (let r = 12; r < 76; r += 8) {
      oc.beginPath();
      oc.ellipse(cx, cy, r * 0.3, r, 0.03, 0, Math.PI * 2);
      oc.strokeStyle = '#76543a';
      oc.globalAlpha = 0.045;
      oc.lineWidth = 1.2;
      oc.stroke();
    }
  }
  oc.globalAlpha = 1;
  const oakTex = new THREE.CanvasTexture(oakCanvas);
  oakTex.colorSpace = THREE.SRGBColorSpace;
  oakTex.wrapS = oakTex.wrapT = THREE.RepeatWrapping;
  oakTex.anisotropy = getTextureAnisotropy();
  const oak = (rx, ry, rot = 0) => {
    const t = oakTex.clone();
    t.repeat.set(rx, ry);
    t.center.set(0.5, 0.5);
    t.rotation = rot;
    return new THREE.MeshPhysicalMaterial({
      map: t, bumpMap: t, bumpScale: 0.0016, color: 0xffffff,
      roughness: 0.62, clearcoat: 0.1, clearcoatRoughness: 0.55,
      specularIntensity: 0.35, envMapIntensity: 0.65,
    });
  };
  const oakBar = oak(1.1, 1.1);                 // 书桌与卧榻转角使用同一张连续纹理
  const oakDaybed = oak(3.5 / 0.9, 1, Math.PI / 2);
  const oakShelf = oak(1.4 / 0.9, roomH / 0.9); // 高柜门板保持竖纹
  const oakSmall = oak(1, 1);
  const oakShadow = oak(1, 1);
  oakShadow.color.setHex(0xa8835a);

  // 沙发与卧榻使用暖灰米色织物；细织纹只参与微表面，不形成夸张凹凸。
  const weaveCanvas = document.createElement('canvas');
  weaveCanvas.width = 256; weaveCanvas.height = 256;
  const wc = weaveCanvas.getContext('2d');
  wc.fillStyle = '#f3f0e9'; wc.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 256; i += 3) {
    wc.strokeStyle = i % 6 === 0 ? 'rgba(105,91,73,.13)' : 'rgba(255,255,255,.28)';
    wc.beginPath(); wc.moveTo(i + 0.5, 0); wc.lineTo(i + 0.5, 256); wc.stroke();
    wc.beginPath(); wc.moveTo(0, i + 0.5); wc.lineTo(256, i + 0.5); wc.stroke();
  }
  const weaveTex = new THREE.CanvasTexture(weaveCanvas);
  weaveTex.colorSpace = THREE.SRGBColorSpace;
  weaveTex.wrapS = weaveTex.wrapT = THREE.RepeatWrapping;
  weaveTex.repeat.set(5, 5); weaveTex.anisotropy = getTextureAnisotropy();
  const upholstery = (color) => new THREE.MeshPhysicalMaterial({
    color, map: weaveTex, bumpMap: weaveTex, bumpScale: 0.0008,
    roughness: 0.93, sheen: 0.62, sheenRoughness: 0.68,
    sheenColor: new THREE.Color(0xfff7ea), envMapIntensity: 0.65,
  });
  const loungeFabric = upholstery(0xcbbca7);
  const loungeLinen = upholstery(0xddd1bd);
  const rugFabric = upholstery(0xb9ab95);
  const rugTop = upholstery(0xc9bda8);

  // ── U 型一体木作组：高柜 + 卧榻 + 吧台 同一组、同标高基座，转角相接 ──
  const builtIn = new THREE.Group();
  group.add(builtIn);
  const BASE_H = 0.43; // 高柜地柜与卧榻台基同高，转角连续

  // 东墙高柜：背贴东墙内表面 x17800（轴线 17920、厚 240），面西；地柜通长，北段通高门板、南段开放格接卧榻
  const shelf = new THREE.Group();
  const shelfW = 1.4, shelfD = 0.34, shelfH = roomH - 0.02;
  shelf.add(roundedBox(shelfW, 0.06, shelfD - 0.055, 0.012, oakShadow, 0, 0.03, -0.012, 3));
  shelf.add(roundedBox(shelfW, BASE_H - 0.045, shelfD, 0.012, oakShelf, 0, 0.045 + (BASE_H - 0.045) / 2, 0, 3));
  shelf.add(box(shelfW, shelfH - BASE_H, 0.03, oakShelf, 0, BASE_H + (shelfH - BASE_H) / 2, -shelfD / 2 + 0.015));
  for (const sx of [-1, 1]) shelf.add(box(0.05, shelfH - BASE_H, shelfD, oakShelf, sx * (shelfW / 2 - 0.025), BASE_H + (shelfH - BASE_H) / 2, 0));
  shelf.add(box(shelfW, 0.05, shelfD, oakShelf, 0, shelfH - 0.025, 0));
  shelf.add(box(0.55, shelfH - BASE_H - 0.05, 0.024, oakShelf, -0.4, BASE_H + (shelfH - BASE_H) / 2, shelfD / 2 - 0.008)); // 北段通高门
  const knob = cylinder(0.014, 0.03, materials.brass, -0.2, 1.05, shelfD / 2 + 0.012, 14);
  knob.rotation.x = Math.PI / 2; shelf.add(knob);
  shelf.add(box(0.04, shelfH - BASE_H, shelfD - 0.04, oakShelf, -0.125, BASE_H + (shelfH - BASE_H) / 2, 0));
  const levels = 4, gap = (shelfH - BASE_H - 0.1) / levels;
  for (let i = 0; i <= levels; i += 1) {
    const y = BASE_H + 0.05 + i * gap;
    shelf.add(box(0.775, 0.035, shelfD - 0.05, oakShelf, 0.2875, y, 0.01));
    if (i > 0) shelf.add(box(0.72, 0.012, 0.018, materials.light, 0.2875, y - 0.026, 0.1));
  }
  const bookMats = [0x59675e, 0xa58a62, 0xd7cbb4, 0x6f5140, 0x90988d].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.9 }));
  for (let l = 0; l < levels; l += 1) {
    const base = BASE_H + 0.05 + l * gap + 0.0175;
    for (let i = 0; i < 6; i += 1) {
      const h = 0.22 + ((i * 5 + l * 2) % 4) * 0.024;
      const b = box(0.05 + (i % 2) * 0.014, h, 0.2, bookMats[(i + l) % 5], -0.05 + i * 0.068, base + h / 2, 0.02);
      if (i === 5) b.rotation.z = -0.14;
      shelf.add(b);
    }
  }
  shelf.position.set(17.63, floorY, Z(3.68));
  shelf.rotation.y = -Math.PI / 2; // 面西，local −x=北
  builtIn.add(shelf);

  // 东墙北段 3.3m 开放格书架：紧靠原书柜北端（z4.38）往北到 z7.68，背贴东墙内表面，面西。
  const shelf2 = new THREE.Group();
  const shelf2W = 3.3, shelf2D = 0.34;
  shelf2.add(roundedBox(shelf2W, 0.06, shelf2D - 0.055, 0.012, oakShadow, 0, 0.03, -0.012, 3));
  shelf2.add(roundedBox(shelf2W, BASE_H - 0.045, shelf2D, 0.012, oakShelf, 0, 0.045 + (BASE_H - 0.045) / 2, 0, 3));
  shelf2.add(box(shelf2W, shelfH - BASE_H, 0.03, oakShelf, 0, BASE_H + (shelfH - BASE_H) / 2, -shelf2D / 2 + 0.015));
  for (const sx of [-1, 1]) shelf2.add(box(0.05, shelfH - BASE_H, shelf2D, oakShelf, sx * (shelf2W / 2 - 0.025), BASE_H + (shelfH - BASE_H) / 2, 0));
  shelf2.add(box(shelf2W, 0.05, shelf2D, oakShelf, 0, shelfH - 0.025, 0));
  const levels2 = 4, gap2 = (shelfH - BASE_H - 0.1) / levels2;
  for (let i = 0; i <= levels2; i += 1) {
    const y = BASE_H + 0.05 + i * gap2;
    shelf2.add(box(shelf2W - 0.14, 0.035, shelf2D - 0.05, oakShelf, 0, y, 0.01));
    if (i > 0) shelf2.add(box(shelf2W - 0.2, 0.012, 0.018, materials.light, 0, y - 0.026, 0.1));
  }
  for (let l = 0; l < levels2; l += 1) {
    const base = BASE_H + 0.05 + l * gap2 + 0.0175;
    // 参考图：每层只放少量书籍与摆件，以留白为主，不再整层塞满。
    const slots = [-1.38, -1.31, -1.24, -0.72, -0.65, 0.12, 0.19, 0.26, 0.86, 0.93];
    slots.forEach((sx, i) => {
      const h = 0.21 + ((i * 3 + l * 2) % 4) * 0.026;
      const b = box(0.045 + (i % 2) * 0.014, h, 0.19, bookMats[(i + l) % 5], sx, base + h / 2, 0.02);
      if (i % 5 === 4) b.rotation.z = -0.13;
      shelf2.add(b);
    });
    shelf2.add(cylinder(0.055, 0.16, materials.white, -0.95, base + 0.08, 0.02, 20)); // 陶瓷瓶
    shelf2.add(roundedBox(0.26, 0.09, 0.18, 0.01, materials.linen, 0.52, base + 0.045, 0.02, 2)); // 收纳盒
    shelf2.add(roundedBox(0.2, 0.05, 0.16, 0.008, materials.leather, 0.52, base + 0.115, 0.02, 2));
    shelf2.add(cylinder(0.04, 0.1, materials.brass, 1.22, base + 0.05, 0.02, 16)); // 黄铜摆件
  }
  shelf2.position.set(17.63, floorY, Z(6.03));
  shelf2.rotation.y = -Math.PI / 2; // 面西
  builtIn.add(shelf2);

  // 燃柴火炉：贴东墙（内表面 x17.80），南端距 3.3m 书架北端（z7.68）30cm。
  const stoveStone = new THREE.MeshStandardMaterial({ color: 0x8c8880, roughness: 0.9 });
  const stove = new THREE.Group();
  const stW = 0.85, stD = 0.55, stH = 1.02;
  stove.add(roundedBox(stW + 0.06, 0.08, stD + 0.04, 0.02, stoveStone, 0, 0.04, 0, 3)); // 石基
  stove.add(roundedBox(stW, stH, stD, 0.02, materials.dark, 0, 0.08 + stH / 2, 0, 4)); // 炉身
  stove.add(roundedBox(stW + 0.03, 0.04, stD + 0.03, 0.008, materials.dark, 0, 0.08 + stH + 0.02, 0, 3)); // 顶盖
  stove.add(box(stW - 0.1, 0.006, 0.012, materials.brass, 0, 0.08 + stH - 0.05, -stD / 2 - 0.004)); // 正面装饰条
  // 正面圆形炉门（西侧，local +z 经 rot -PI/2 后朝西）
  const door = new THREE.Mesh(getCylinderGeometry(0.2, 0.2, 0.02, 32), new THREE.MeshStandardMaterial({ color: 0x22201d, roughness: 0.6, metalness: 0.35 }));
  door.rotation.x = Math.PI / 2;
  door.position.set(0, 0.08 + stH * 0.45, stD / 2 + 0.005);
  stove.add(door);
  const handle = cylinder(0.011, 0.16, materials.brass, 0, 0.08 + stH * 0.45, stD / 2 + 0.025, 10);
  handle.rotation.x = Math.PI / 2; stove.add(handle);
  // 顶部通风口
  stove.add(cylinder(0.05, 0.015, materials.brass, stW / 4, 0.08 + stH + 0.05, 0, 16));
  stove.add(box(0.005, 0.005, 0.05, materials.brass, stW / 4, 0.08 + stH + 0.045, 0.025));
  stove.position.set(17.525, floorY, Z(8.405)); // 南端 z7.98，距书架北端 30cm
  stove.rotation.y = -Math.PI / 2; // 面西
  builtIn.add(stove);

  // 南窗卧榻：与高柜地柜同顶标高，东端紧靠东墙书架（书架前脸 x17.46），取消独立柜门和把手。
  const benchX = 16.62, benchZ = 3.75, benchW = 1.68;
  builtIn.add(roundedBox(benchW - 0.14, 0.06, 1.14, 0.012, oakShadow, benchX, floorY + 0.03, Z(benchZ - 0.025), 3));
  builtIn.add(roundedBox(benchW, BASE_H - 0.045, 1.38, 0.018, oakDaybed, benchX, floorY + 0.045 + (BASE_H - 0.045) / 2, Z(benchZ), 4));
  builtIn.add(roundedBox(benchW - 0.08, 0.16, 1.26, 0.06, loungeLinen, benchX, floorY + BASE_H + 0.08, Z(benchZ), 5));
  for (const dx of [-0.58, 0.58]) {
    builtIn.add(box(0.009, 0.31, 0.009, oakShadow, benchX + dx, floorY + 0.245, Z(3.754)));
  }
  const bolster = cylinder(0.12, 0.56, loungeLinen, 16.7, floorY + BASE_H + 0.28, Z(3.75), 32);
  bolster.rotation.z = Math.PI / 2;
  builtIn.add(bolster);
  // 参考图中的方抱枕：斜靠东端书架，暖灰与米色各一只。
  for (const [pz, mat, tilt] of [[3.45, loungeFabric, -0.24], [4.08, rugTop, -0.3]]) {
    const cushion = roundedBox(0.13, 0.42, 0.42, 0.05, mat, 17.32, floorY + BASE_H + 0.16 + 0.2, Z(pz), 4);
    cushion.rotation.z = tilt;
    builtIn.add(cushion);
  }

  // 茶水机：卧榻西端（x15.78）往西 1.5m（x14.28），南缘贴南墙内表面（z3.04）。
  const tea = new THREE.Group();
  const teaW = 0.42, teaD = 0.42, teaH = 0.95;
  tea.add(roundedBox(teaW + 0.02, 0.05, teaD + 0.02, 0.01, materials.dark, 0, 0.025, 0, 3)); // 底座
  tea.add(roundedBox(teaW, teaH - 0.05, teaD, 0.02, materials.white, 0, 0.05 + (teaH - 0.05) / 2, 0, 4)); // 机身
  tea.add(box(teaW - 0.1, 0.18, 0.012, materials.dark, 0, teaH - 0.22, teaD / 2 + 0.004)); // 控制面板
  tea.add(box(teaW - 0.1, 0.02, 0.012, materials.brass, 0, teaH - 0.12, teaD / 2 + 0.004)); // 出水位
  tea.add(cylinder(0.05, 0.16, materials.glass, 0, teaH - 0.22, teaD / 2 + 0.03, 20)); // 玻璃水桶
  tea.add(box(teaW - 0.06, 0.06, 0.05, materials.dark, 0, teaH - 0.4, teaD / 2 + 0.018)); // 出水槽
  tea.position.set(13.81, floorY, Z(3.25)); // 东缘 x14.02 紧靠南墙窗（C3024）西端，背面贴南墙，面板朝北
  builtIn.add(tea);

  // 一体化吧台：书桌一条通长台面，南端顶到南墙、贴卧榻西端；卧榻朝房间一侧完全敞开。
  // 台面顶 0.835 与原书桌一致，卧榻软垫维持 0.59。
  const barX = 15.3, barZ = 5.99, hw = 0.45, hl = 1.65;
  const endR = 0.32;
  const yWall = 3.06 - barZ; // 南端：贴南墙内表面
  const topShape = new THREE.Shape();
  topShape.moveTo(-hw, yWall);
  topShape.lineTo(hw, yWall);
  topShape.lineTo(hw, hl);
  topShape.lineTo(-hw + endR, hl);
  topShape.absarc(-hw + endR, hl - endR, endR, Math.PI / 2, Math.PI, false);
  topShape.lineTo(-hw, yWall);
  topShape.closePath();
  const barTop = new THREE.Mesh(new THREE.ExtrudeGeometry(topShape, {
    depth: 0.09, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.006, bevelSegments: 3, curveSegments: 32,
  }), oakBar);
  barTop.rotation.x = -Math.PI / 2;
  barTop.position.set(barX, floorY + 0.745, Z(barZ));
  barTop.castShadow = true; barTop.receiveShadow = true;
  builtIn.add(barTop);
  // 北端宽板与桌面端部收齐，形成参考图的瀑布式落地支撑。
  builtIn.add(roundedBox(0.78, 0.745, 0.13, 0.032, oakBar, barX, floorY + 0.3725, Z(7.575), 5));
  builtIn.add(roundedBox(0.66, 0.055, 0.12, 0.012, oakShadow, barX, floorY + 0.0275, Z(7.575), 3));
  // 南段基座：书桌南段贴卧榻西端，顶到台面底；其北紧接一块竖板支撑转角。
  builtIn.add(roundedBox(0.9, 0.685, 1.38, 0.012, oakDaybed, barX, floorY + 0.4025, Z(3.75), 3));
  builtIn.add(roundedBox(0.8, 0.06, 1.325, 0.012, oakShadow, barX, floorY + 0.03, Z(3.7225), 3));
  builtIn.add(roundedBox(0.78, 0.745, 0.18, 0.026, oakDaybed, barX, floorY + 0.3725, Z(4.53), 5));

  // 桌面保留参考图中的平整整板，不设托盘围沿。
  const trayY = floorY + 0.843;
  const vaseProfile = [[0.045, 0], [0.095, 0.02], [0.115, 0.11], [0.095, 0.2], [0.05, 0.26], [0.055, 0.3]].map(([r, y]) => new THREE.Vector2(r, y));
  const vase = new THREE.Mesh(new THREE.LatheGeometry(vaseProfile, 36), materials.white);
  vase.position.set(barX, trayY, Z(4.85)); vase.castShadow = true;
  builtIn.add(vase);
  const dried = new THREE.MeshStandardMaterial({ color: 0x8a6f52, roughness: 0.9 });
  for (let i = 0; i < 7; i += 1) {
    const a = i * Math.PI * 2 / 7;
    const end = [barX + Math.cos(a) * 0.19, trayY + 0.62 + (i % 3) * 0.09, Z(4.85) + Math.sin(a) * 0.15];
    builtIn.add(taperedLeg([barX, trayY + 0.28, Z(4.85)], end, 0.004, 0.002, dried, 8));
    const bl = new THREE.Mesh(new THREE.IcosahedronGeometry(0.045, 1), materials.linen);
    bl.scale.y = 0.8; bl.position.set(...end); builtIn.add(bl);
  }
  const flatBook = (w, d, t, cover, pz, ry = 0) => {
    const b = new THREE.Group();
    b.add(roundedBox(w, t, d, 0.006, cover, 0, 0, 0, 2));
    b.add(box(w - 0.016, t - 0.01, d - 0.012, materials.white, 0.01, 0, 0));
    b.position.set(barX, trayY + t / 2, Z(pz)); b.rotation.y = ry;
    builtIn.add(b);
  };
  flatBook(0.32, 0.44, 0.03, materials.leather, 5.2, 0.06);
  flatBook(0.29, 0.4, 0.026, materials.linen, 5.24, -0.05);
  // 未使用 clearcoat/transmission 等 Physical 专属特性：降级为 Standard，成像一致。
  const waterMat = new THREE.MeshStandardMaterial({ color: 0xbfd2d8, roughness: 0.05, transparent: true, opacity: 0.55 });
  builtIn.add(cylinder(0.036, 0.115, materials.glass, barX + 0.06, trayY + 0.0575, Z(5.9), 24));
  builtIn.add(cylinder(0.031, 0.07, waterMat, barX + 0.06, trayY + 0.045, Z(5.9), 24));
  builtIn.add(roundedBox(0.05, 0.018, 0.16, 0.008, materials.black, barX - 0.05, trayY + 0.009, Z(6.5), 2));
  flatBook(0.3, 0.42, 0.025, materials.fabricDark, 7.0, 0.1);

  // ── U 外西侧：沙发背贴书桌西沿（书桌东移后随之东移），面西，暖灰布艺与卧榻软垫一致 ──
  const sofa = new THREE.Group();
  const sofaW = 2.9;
  sofa.add(roundedBox(sofaW - 0.12, 0.1, 0.78, 0.02, oakSmall, 0, 0.05, 0, 3));
  sofa.add(roundedBox(sofaW, 0.24, 0.88, 0.055, loungeFabric, 0, 0.22, 0, 5));
  sofa.add(roundedBox(sofaW, 0.46, 0.17, 0.055, loungeFabric, 0, 0.56, -0.355, 5));
  for (let i = 0; i < 3; i += 1) {
    const px = (i - 1) * 0.88;
    sofa.add(roundedBox(0.85, 0.17, 0.7, 0.065, loungeLinen, px, 0.425, 0.05, 5));
    const back = roundedBox(0.83, 0.4, 0.16, 0.065, loungeLinen, px, 0.68, -0.235, 5);
    back.rotation.x = -0.1; sofa.add(back);
  }
  for (const sx of [-1, 1]) sofa.add(roundedBox(0.15, 0.36, 0.86, 0.055, loungeFabric, sx * (sofaW / 2 - 0.075), 0.5, 0, 5));
  sofa.position.set(14.41, floorY, Z(6.3));
  sofa.rotation.y = -Math.PI / 2;
  group.add(sofa);

  // ── 三座沙发正前方（西侧）：条形茶几，浅橡木台面 + 下层搁板 + 收分圆腿 ──
  const coffee = new THREE.Group();
  const tw = 0.52, tl = 2.2, th = 0.38;
  coffee.add(roundedBox(tw, 0.05, tl, 0.018, oakSmall, 0, th, 0, 3));
  coffee.add(roundedBox(tw - 0.09, 0.022, tl - 0.1, 0.01, oakShadow, 0, 0.14, 0, 3));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      coffee.add(taperedLeg(
        [sx * (tw / 2 - 0.055), 0, sz * (tl / 2 - 0.085)],
        [sx * (tw / 2 - 0.045), th - 0.02, sz * (tl / 2 - 0.075)],
        0.015, 0.02, oakSmall, 12,
      ));
    }
  }
  // 台面摆件：深色托盘 + 亚麻面册子
  coffee.add(box(0.26, 0.012, 0.34, materials.black, -0.03, th + 0.031, 0.16));
  coffee.add(box(0.22, 0.02, 0.30, materials.linen, -0.03, th + 0.047, 0.16));
  coffee.position.set(13.47, floorY, Z(6.3));
  group.add(coffee);

  // ── U 内侧：满铺米色织毯，单椅在地毯上面西 ──
  group.add(box(2.9, 0.014, 4.2, rugFabric, 16.1, floorY + 0.007, Z(5.86)));
  group.add(box(2.7, 0.014, 4.0, rugTop, 16.1, floorY + 0.018, Z(5.86)));
  const chair = new THREE.Group();
  chair.add(roundedBox(0.56, 0.05, 0.54, 0.015, oakSmall, 0, 0.42, 0, 3));
  chair.add(roundedBox(0.52, 0.1, 0.5, 0.045, loungeLinen, 0, 0.49, 0.01, 5));
  const cb = roundedBox(0.5, 0.42, 0.09, 0.045, loungeLinen, 0, 0.74, -0.225, 5);
  cb.rotation.x = -0.13; chair.add(cb);
  for (const sx of [-1, 1]) {
    chair.add(taperedLeg([sx * 0.27, 0.005, 0.26], [sx * 0.23, 0.44, 0.22], 0.017, 0.024, oakSmall, 14));
    chair.add(taperedLeg([sx * 0.27, 0.005, -0.26], [sx * 0.21, 0.9, -0.27], 0.017, 0.022, oakSmall, 14));
    chair.add(taperedLeg([sx * 0.225, 0.66, -0.24], [sx * 0.25, 0.62, 0.2], 0.018, 0.018, oakSmall, 14));
    chair.add(taperedLeg([sx * 0.25, 0.44, 0.22], [sx * 0.25, 0.62, 0.2], 0.014, 0.014, oakSmall, 12));
  }
  chair.add(roundedBox(0.5, 0.05, 0.05, 0.015, oakSmall, 0, 0.93, -0.285, 3));
  chair.position.set(16.2, floorY, Z(5.3));
  chair.rotation.y = -Math.PI / 2 + 0.15;
  group.add(chair);

  // 落地绿植放在沙发西南端的窗墙边，与书桌转角脱开；细长三角叶替代球状叶片。
  const plant = new THREE.Group();
  const potMat = new THREE.MeshStandardMaterial({ color: 0xd9d3c7, roughness: 0.82 });
  const potProfile = [[0.135, 0], [0.17, 0.025], [0.195, 0.32], [0.185, 0.39], [0.17, 0.4]]
    .map(([r, y]) => new THREE.Vector2(r, y));
  const pot = new THREE.Mesh(new THREE.LatheGeometry(potProfile, 48), potMat);
  pot.castShadow = true; pot.receiveShadow = true; plant.add(pot);
  plant.add(cylinder(0.155, 0.018, materials.dark, 0, 0.372, 0, 32));
  const leafGeometry = new THREE.PlaneGeometry(0.13, 0.48, 4, 12);
  const lp = leafGeometry.attributes.position;
  for (let i = 0; i < lp.count; i += 1) {
    const t = (lp.getY(i) + 0.24) / 0.48;
    lp.setX(i, lp.getX(i) * Math.pow(Math.sin(Math.PI * t), 0.65));
    lp.setY(i, t * 0.48);
    lp.setZ(i, Math.sin(t * Math.PI) * 0.065 - t * t * 0.075);
  }
  leafGeometry.computeVertexNormals();
  const leafMats = [0x294f36, 0x376247].map((color) => new THREE.MeshStandardMaterial({
    color, roughness: 0.78, side: THREE.DoubleSide,
  }));
  const stemMat = new THREE.MeshStandardMaterial({ color: 0x667052, roughness: 0.9 });
  for (const [dx, dz, h, lean] of [[0, 0, 1.28, 0.04], [-0.065, 0.045, 1.02, -0.09], [0.06, -0.045, 0.82, 0.1]]) {
    const tx = dx + lean, ty = 0.37 + h;
    plant.add(taperedLeg([dx, 0.36, dz], [tx, ty, dz], 0.014, 0.007, stemMat, 12));
    for (let i = 0; i < 7; i += 1) {
      const a = i * 2.399 + dx * 11;
      const leaf = new THREE.Mesh(leafGeometry, leafMats[i % 2]);
      leaf.position.set(tx + Math.cos(a) * 0.055, ty - 0.1 - (i % 3) * 0.12, dz + Math.sin(a) * 0.055);
      leaf.rotation.set(0.42 + (i % 2) * 0.32, a, (i % 2 ? -1 : 1) * (0.48 + (i % 3) * 0.13));
      leaf.scale.setScalar(0.82 + (i % 3) * 0.1);
      leaf.castShadow = true; plant.add(leaf);
    }
  }
  plant.position.set(12.55, floorY, Z(4.15));
  group.add(plant);

  // 绿植：茶水机（东缘 x14.02）与吧台转角基座（西缘 x14.85）之间，南墙旁。
  const plant2 = plant.clone(true);
  plant2.position.set(14.45, floorY, Z(3.35));
  plant2.rotation.y = 0.9;
  group.add(plant2);

  // 立式空调：书桌北端（z7.64）往北 1m，机身南缘 z8.64；机身东缘 x16.42，距东墙 1.5m。
  const ac = new THREE.Group();
  const acW = 0.34, acD = 0.34, acH = 1.72;
  ac.add(roundedBox(acW, acH, acD, 0.03, materials.white, 0, acH / 2, 0, 5));
  ac.add(box(acW - 0.05, 0.06, acD - 0.05, materials.dark, 0, acH - 0.045, 0)); // 顶部出风口格栅
  ac.add(box(acW - 0.16, 0.1, 0.012, materials.light, 0, acH - 0.28, acD / 2 - 0.002)); // 显示面板
  ac.add(roundedBox(acW + 0.01, 0.03, acD + 0.01, 0.008, materials.white, 0, 0.015, 0, 3));
  ac.position.set(16.25, floorY, Z(8.81));
  group.add(ac);

  // 挂画改到南墙卧榻东端上方（高柜已占东墙南段）
  const frame = (w, h, py) => {
    group.add(box(w, h, 0.022, oakSmall, 17.2, py, Z(3.06)));
    group.add(box(w - 0.05, h - 0.05, 0.012, materials.linen, 17.2, py, Z(3.06) - 0.012));
  };
  frame(0.26, 0.32, floorY + 1.6);
  frame(0.22, 0.26, floorY + 1.98);

  // 灯槽/筒灯/纱帘/吊扇：东段灯槽与纱帘北移避开高柜
  group.add(box(4.0, 0.1, 0.16, oakSmall, 15.6, ceilY - 0.11, Z(3.38)));
  group.add(box(3.9, 0.018, 0.03, materials.light, 15.6, ceilY - 0.05, Z(3.24)));
  group.add(box(0.16, 0.1, 4.1, oakSmall, 17.62, ceilY - 0.11, Z(6.65)));
  group.add(box(0.03, 0.018, 4.0, materials.light, 17.76, ceilY - 0.05, Z(6.65)));
  for (const [lx, lz] of [[16.1, 4.9], [17.15, 4.9], [16.1, 7.2], [17.15, 7.2]]) {
    group.add(box(0.11, 0.014, 0.11, materials.white, lx, ceilY - 0.007, Z(lz)));
    group.add(box(0.065, 0.016, 0.065, materials.light, lx, ceilY - 0.01, Z(lz)));
  }
  const sheerMat = new THREE.MeshPhysicalMaterial({
    color: 0xfaf6ee, roughness: 0.95, transparent: true, opacity: 0.34,
    side: THREE.DoubleSide, depthWrite: false, sheen: 0.4, sheenColor: new THREE.Color(0xffffff),
  });
  const curtain = (w, h, m, waves, amp) => {
    const g = new THREE.PlaneGeometry(w, h, 72, 1);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i += 1) p.setZ(i, Math.sin((p.getX(i) / w + 0.5) * Math.PI * 2 * waves) * amp);
    g.computeVertexNormals();
    const mesh = new THREE.Mesh(g, m); mesh.castShadow = false; mesh.receiveShadow = false;
    return mesh;
  };
  const southH = ceilY - 0.04 - (floorY + 0.63);
  const ss = curtain(3.5, southH, sheerMat, 10, 0.035);
  ss.position.set(15.75, floorY + 0.63 + southH / 2, Z(3.13)); group.add(ss);
  const eastH = ceilY - 0.04 - (floorY + 0.02);
  const es = curtain(4.1, eastH, sheerMat, 11, 0.035);
  es.rotation.y = Math.PI / 2; es.position.set(17.85, floorY + 0.02 + eastH / 2, Z(6.65)); group.add(es);
  const fan = new THREE.Group();
  fan.name = 'SecondFloor_Lounge_CeilingFan';
  fan.add(cylinder(0.025, 0.34, materials.dark, 0, 0.24, 0, 24));
  const rotor = new THREE.Group();
  rotor.add(cylinder(0.12, 0.12, oakSmall, 0, 0, 0, 40));
  rotor.add(cylinder(0.1, 0.045, materials.light, 0, -0.08, 0, 40));
  for (let i = 0; i < 3; i += 1) {
    const bladeRoot = new THREE.Group();
    bladeRoot.rotation.y = i * Math.PI * 2 / 3 + 0.18;
    bladeRoot.position.y = 0.012;
    const blade = roundedBox(0.98, 0.024, 0.19, 0.045, oakSmall, 0.55, 0, 0, 5);
    blade.rotation.x = 0.065;
    blade.userData.noShadow = true;
    bladeRoot.add(blade);
    const bladeSpine = roundedBox(0.74, 0.006, 0.012, 0.003, materials.light, 0.49, 0.015, 0, 3);
    bladeSpine.rotation.x = 0.065;
    bladeSpine.userData.noShadow = true;
    bladeRoot.add(bladeSpine);
    rotor.add(bladeRoot);
  }
  fan.add(rotor);
  fan.userData.interactiveFan = true;
  fan.userData.rotor = rotor;
  fan.userData.spinEnabled = false;
  fan.userData.spinSpeed = 2.2;
  fan.userData.toggleSpin = () => {
    fan.userData.spinEnabled = !fan.userData.spinEnabled;
    return fan.userData.spinEnabled;
  };
  fan.position.set(15.2, EAVE - 0.43, Z(5.8));
  group.add(fan);
}

function createLaundryArea(materials, group, floorY) {
  // 东北「洗衣及晾晒区」：靠东墙一台洗衣机、一只斜放洗衣池，
  // 其余为晾晒空地，北墙下设一根晾衣杆。
  createWasher(materials, group, 17.45, 9.65, floorY, -Math.PI / 2);
  const tub = new THREE.Group();
  tub.add(box(0.6, 0.55, 0.5, materials.white, 0, 0.275, 0));
  tub.add(box(0.5, 0.02, 0.4, materials.metal, 0, 0.56, 0));
  tub.position.set(17.3, floorY, Z(10.4));
  tub.rotation.y = -0.35;
  group.add(tub);
  // 吊杆接到阁楼楼板底面，晾衣杆不再悬在半空。
  const railY = floorY + 2.15;
  const ceilingY = EAVE - u(14);
  group.add(box(2.6, 0.04, 0.04, materials.metal, 15.6, railY, Z(12.9)));
  for (const x of [14.4, 16.8]) {
    const hangerH = ceilingY - railY;
    group.add(box(0.035, hangerH, 0.035, materials.metal,
      x, railY + hangerH / 2, Z(12.9)));
  }
}

function createFloor1(materials) {
  const group = new THREE.Group();
  group.name = 'InteriorFloor1';
  addFloorSlabs(group, materials, 0, {
    bathroomDrop: true, serviceRoom: true, foundation: true, northAnteroom: true,
  });
  createBathroomBase(materials, group, 0);
  createNorthBathroomBase(materials, group, 0);
  // 堂屋：圆桌八椅居中偏东，西侧条案配四椅，北墙正中安放神案，神案中线对准南侧大门（x9170）。
  createDining(materials, group, 0);
  makePiece(group, (p) => {
    createHallTable(materials, p, 6.84, 6.09, 0);
    return tagbox(p, 6.84, 0.79, Z(6.09), 0.95, 0.9, 2.45);
  }, {
    name: '堂屋 · 条案', room: '堂屋', floor: '一层',
    material: '浅胡桃细木 / 圆材腿', desc: '西侧条案，案上设茶席。',
  });
  // 条案以西：西墙内表面（I5 墙东face x5.28）设茶叶与茶具陈列架，与条案同轴。
  makePiece(group, (p) => {
    createTeaShelf(materials, p, 5.44, 6.09, 0);
    return tagbox(p, 5.44, 1.0, Z(6.09), 0.36, 2.1, 2.05);
  }, {
    name: '堂屋 · 茶叶茶具陈列架', room: '堂屋', floor: '一层',
    material: '浅胡桃细木 / 青瓷茶具', desc: '西墙博古架，下柜收纳茶叶，上部错落格子陈列茶壶、盖碗、茶杯与茶饼。',
  });
  makePiece(group, (p) => {
    createHallRug(p, 9.17, 7.15, 0);
    return tagbox(p, 9.17, 0.04, Z(7.15), 3.1, 0.12, 4.0);
  }, {
    name: '堂屋 · 手工织毯', room: '堂屋', floor: '一层',
    material: '织毯 / 羊毛混纺', desc: '堂屋中央地毯，带传统回字纹边框。',
  });
  makePiece(group, (p) => {
    createAltar(materials, p, 9.17, 8.8, 0);
    return tagbox(p, 9.17, 0.8, Z(8.8), 2.15, 1.7, 0.5);
  }, {
    name: '堂屋 · 神案', room: '堂屋', floor: '一层',
    material: '深红胡桃 / 铜拉手', desc: '北墙正中供桌，五抽屉配两侧雕花柜。',
  });
  group.add(tagPiece(createFloorPine(materials, 11.0, 8.35, 0), {
    name: '堂屋 · 松树盆景', room: '堂屋', floor: '一层',
    material: '松柏 / 石盆', desc: '神案前东侧的松柏盆景，与条案相呼应。',
  }));
  makePiece(group, (p) => createMahjongTable(materials, p, u(660), u(220), 0), {
    name: '堂屋 · 麻将桌', room: '堂屋', floor: '一层',
    material: '细木桌面 / 塑料牌', desc: '45° 摆位方桌，四周配四把矮凳与牌墙。',
  });
  // 客厅：织毯 / 三面沙发 / 八角茶几 / 两只角几 / 电视柜+电视 / 斜放矮柜 —— 内部逐件独立打标。
  createLivingRoom(materials, group, 0);
  // 东侧原四人餐桌位置改为三面观火燃木炉：长边沿东西向（1.6m），宽 0.867m 沿南北，
  // 炉口朝南面向沙发区；北侧炉背距客厅北墙（I7c，内表面 planZ9.16）0.65m。
  makePiece(group, (p) => createFireplace(materials, p, 16.98, 8.0765, 0), {
    name: '客厅 · 燃木壁炉', room: '客厅', floor: '一层',
    material: '钢制炉体 / 石砌炉床', desc: '1.6m 长边东西向摆放，北距客厅北墙 0.65m，炉口朝南面向沙发，火苗循环动画。',
  });
  // 壁炉南北两侧各两只带后背的木方凳，均面向炉体（北侧朝南、南侧朝北）。
  for (const [sx, sz, rot, label] of [
    [16.55, 8.85, 0, '北一'], [17.4, 8.85, 0, '北二'],
    [16.55, 7.3, Math.PI, '南一'], [17.4, 7.3, Math.PI, '南二'],
  ]) {
    group.add(tagPiece(createWoodStool(materials, sx, sz, 0, rot), {
      name: `客厅 · 木方凳（${label}）`, room: '客厅', floor: '一层',
      material: '实木方座 / 木靠背', desc: '炉边方凳，带靠背，面向壁炉围坐。',
    }));
  }
  // 西南卧室 14.69：床头靠西侧 E5 墙，衣柜沿北墙，床头柜夹住床头。
  group.add(tagPiece(createBed(materials, 2.85, 1.85, 0, Math.PI / 2), {
    name: '西南卧室 · 双人床', room: '西南卧室', floor: '一层',
    material: '实木床架 / 亚麻软包', desc: '床头靠西墙，双床头柜夹床两侧。',
  }));
  group.add(tagPiece(createNightstand(materials, 1.9, 2.95, 0), {
    name: '西南卧室 · 床头柜 A', room: '西南卧室', floor: '一层',
    material: '实木 / 黄铜拉手', desc: '双抽屉床头柜，台面带铜圈台灯底座。',
  }));
  group.add(tagPiece(createNightstand(materials, 1.9, 0.75, 0), {
    name: '西南卧室 · 床头柜 B', room: '西南卧室', floor: '一层',
    material: '实木 / 黄铜拉手', desc: '双抽屉床头柜，台面带铜圈台灯底座。',
  }));
  makePiece(group, (p) => createWardrobe(materials, p, 2.8, 3.7, 0, 2.1, 0), {
    name: '西南卧室 · 通高衣柜', room: '西南卧室', floor: '一层',
    material: '实木门板 / 黄铜拉手', desc: '沿北墙布置，深 0.58m 通高收纳。',
  });
  // 西中卧室 10.28：床头靠北侧墙，衣柜沿东墙且避开 z6140~7040 的房门。
  group.add(tagPiece(createBed(materials, 1.65, 7.85, 0, 0), {
    name: '西中卧室 · 双人床', room: '西中卧室', floor: '一层',
    material: '实木床架 / 亚麻软包', desc: '床头靠北墙，双床头柜夹床两侧。',
  }));
  group.add(tagPiece(createNightstand(materials, 0.4, 8.85, 0), {
    name: '西中卧室 · 床头柜 A', room: '西中卧室', floor: '一层',
    material: '实木 / 黄铜拉手', desc: '双抽屉床头柜。',
  }));
  group.add(tagPiece(createNightstand(materials, 2.85, 8.85, 0), {
    name: '西中卧室 · 床头柜 B', room: '西中卧室', floor: '一层',
    material: '实木 / 黄铜拉手', desc: '双抽屉床头柜。',
  }));
  makePiece(group, (p) => createWardrobe(materials, p, 3.42, 8.15, 0, 1.6, -Math.PI / 2), {
    name: '西中卧室 · 沿墙衣柜', room: '西中卧室', floor: '一层',
    material: '实木门板 / 黄铜拉手', desc: '沿东墙布置，避让房门洞。',
  });
  // 西北卧室 12.30：床头靠西侧 E5 墙，衣柜沿南墙。
  group.add(tagPiece(createBed(materials, 2.8, 11.45, 0, Math.PI / 2), {
    name: '西北卧室 · 双人床', room: '西北卧室', floor: '一层',
    material: '实木床架 / 亚麻软包', desc: '床头靠西墙，双床头柜夹床两侧。',
  }));
  group.add(tagPiece(createNightstand(materials, 1.9, 12.55, 0), {
    name: '西北卧室 · 床头柜 A', room: '西北卧室', floor: '一层',
    material: '实木 / 黄铜拉手', desc: '双抽屉床头柜。',
  }));
  group.add(tagPiece(createNightstand(materials, 1.9, 10.35, 0), {
    name: '西北卧室 · 床头柜 B', room: '西北卧室', floor: '一层',
    material: '实木 / 黄铜拉手', desc: '双抽屉床头柜。',
  }));
  makePiece(group, (p) => createWardrobe(materials, p, 2.8, 9.6, 0, 2.1, Math.PI), {
    name: '西北卧室 · 通高衣柜', room: '西北卧室', floor: '一层',
    material: '实木门板 / 黄铜拉手', desc: '沿南墙布置，深 0.58m 通高收纳。',
  });
  makePiece(group, (p) => createKitchen(materials, p, -u(5)), {
    name: '一层 · 整体厨房', room: '厨房', floor: '一层',
    material: '白色烤漆柜门 / 不锈钢台面', desc: 'L 型操作台，含水槽、灶台、油烟机、冰箱与微波炉。',
  });
  makePiece(group, (p) => createBathroomFixtures(materials, p, -u(40)), {
    name: '一层 · 主卫洁具', room: '卫生间', floor: '一层',
    material: '陶瓷洁具 / 玻璃隔断 / 不锈钢花洒', desc: '贴北墙的坐便器与木质洗手台、镜柜，坐便器西侧为贴西墙的淋浴区。',
  });
  makePiece(group, (p) => createNorthBathroomFixtures(materials, p, -u(40)), {
    name: '一层 · 北卫洁具', room: '北卫生间', floor: '一层',
    material: '陶瓷洁具 / 不锈钢龙头', desc: '立柱盆、坐便器与淋浴区。',
  });
  makePiece(group, (p) => createNorthServiceRooms(materials, p), {
    name: '一层 · 储藏与盥洗', room: '储藏 / 盥洗', floor: '一层',
    material: '木质货架 / 洗衣机 / 陶瓷盆', desc: '梯下储藏室货架、储间门，盥洗区洗衣机与洗手台。',
  });
  makePiece(group, (p) => createStairFloor1(materials, p), {
    name: '一层 · 双跑楼梯', room: '楼梯间', floor: '一层',
    material: '木地板踏步 / 石材斜梁 / 黄铜栏杆', desc: '西下东上的双跑楼梯，下跑 10 级、上跑 14 级，踏面与室内木地板同色。',
  });
  makePiece(group, (p) => createEntryCabinet(materials, p, 0), {
    name: '门厅 · 鞋柜与换鞋凳', room: '门厅', floor: '一层',
    material: '木质柜体 / 软包凳面', desc: '入口鞋柜配软包换鞋凳，台面点缀花器。',
  });
  // x9820~13120 / z9220~14320 为露天天井，不铺任何室内地板；
  // 庭院地坪在室外草地（y=−0.46）之上整体抬高 400，由自带基座承托。
  makePiece(group, (p) => createCourtyardFeatures(materials, p), {
    name: '天井 · 庭院景', room: '露天天井', floor: '一层',
    material: '石砌花池 / 压水井 / 水泵 / 无塔供水器 / 不锈钢水槽', desc: '石砌绿化带、压水井-水泵-1吨无塔供水器给排水组、贴墙厨房粗洗平台（西端缩短为供水器让位）。',
  });
  addCeilingLights(group, materials, FLOOR_2);
  return group;
}

function createFloor2(materials) {
  const group = new THREE.Group();
  group.name = 'InteriorFloor2';
  addFloorSlabs(group, materials, FLOOR_2, {
    stairOpening: true, bathroomDrop: true, serviceRoom: true,
    northAnteroom: true, northAnteroomFrom: u(1084),
  });
  // 二层楼板止于 planZ 9300；上跑末级踏步南边为 z9305，留 5mm 实际净距。
  floorRect(group, materials.floor, X[5], u(982), ZA.F, u(930), FLOOR_2);
  createBathroomBase(materials, group, FLOOR_2, u(366));
  createNorthBathroomBase(materials, group, FLOOR_2, u(1084));
  // 西段南露台（x7920~13120，z1720~4420）与客厅门前东段阳台地面均在 house.js 随阳台构件登记。
  // 中部 71.25m² 起居室：图纸只摆一张台球桌，不再有书柜墙、吧台、办公桌等臆造家具。
  makePiece(group, (p) => createPoolTable(materials, p, FLOOR_2), {
    name: '二层 · 台球桌', room: '二层起居室', floor: '二层',
    material: '木质柜体 / 绒面台呢', desc: '起居室中央台球桌，配球架与球杆。',
  });
  makePiece(group, (p) => createKaraokeConsole(materials, p, FLOOR_2), {
    name: '家庭厅 · 点歌机', room: '家庭厅', floor: '二层',
    material: '深色柜体 / 钢化触控屏 / 无线麦克风',
    desc: '推拉门东侧墙垛前的落地点歌台，斜屏朝北面向家庭厅，前方托板放两支无线麦。',
  });
  makePiece(group, (p) => createProjectionScreen(materials, p, FLOOR_2), {
    name: '家庭厅 · 投影幕布', room: '家庭厅', floor: '二层',
    material: '白塑幕面 / 深色电动幕盒',
    desc: '台球桌以西的西墙内表面，120 英寸 16:9 画框幕，幕面朝东正对台球桌。',
  });
  makePiece(group, (p) => createProjector(materials, p, FLOOR_2), {
    name: '家庭厅 · 投影机', room: '家庭厅', floor: '二层',
    material: '深色机身 / 玻璃镜头 / 金属吊架',
    desc: '幕布以东 5m 的天花板吊装投影机，镜头朝西略下仰对准幕面中心。',
  });
  makePiece(group, (p) => createFloor2Lounge(materials, p, FLOOR_2), {
    name: '二层 · 一体化木作', room: '二层起居室', floor: '二层',
    material: '浅橡木一体成型', desc: '东墙高柜 → 南窗卧榻 → 西侧通长书桌吧台（南端顶到南墙、贴卧榻西端，台面顶 0.835）的 U 型一体木作。',
  });
  makePiece(group, (p) => createLaundryArea(materials, p, FLOOR_2 - u(5)), {
    name: '二层 · 洗衣区', room: '二层起居室', floor: '二层',
    material: '不锈钢洗衣机 / 石材洗衣盆', desc: '洗衣机、洗衣盆与吊杆晾衣区。',
  });

  // 西侧两间卧室（14.69m² / 12.80m²）：床横放、床头朝西；两间均按用户要求不设通高衣柜。
  // 床头柜 x2000 避开 x1620 西墙内表面 1740，z 落在床宽 1900 之外。
  const f2BedRooms = [
    { label: '二层西南卧室', bedZ: 2.0, nsA: 3.18, nsB: 0.82 },
    { label: '二层西北卧室', bedZ: 11.1, nsA: 12.28, nsB: 9.92 },
  ];
  for (const room of f2BedRooms) {
    group.add(tagPiece(createBed(materials, 2.85, room.bedZ, FLOOR_2, Math.PI / 2), {
      name: `${room.label} · 双人床`, room: room.label, floor: '二层',
      material: '实木床架 / 亚麻软包', desc: '床头靠西墙，双床头柜夹床两侧。',
    }));
    group.add(tagPiece(createNightstand(materials, 2.0, room.nsA, FLOOR_2), {
      name: `${room.label} · 床头柜 A`, room: room.label, floor: '二层',
      material: '实木 / 黄铜拉手', desc: '双抽屉床头柜。',
    }));
    group.add(tagPiece(createNightstand(materials, 2.0, room.nsB, FLOOR_2), {
      name: `${room.label} · 床头柜 B`, room: room.label, floor: '二层',
      material: '实木 / 黄铜拉手', desc: '双抽屉床头柜。',
    }));
  }
  // 衣帽间10㎡（x5.34~7.80 / z0.24~4.30）：西南卧室东墙门洞以东，沿东墙（x7.80）满铺通长衣柜，
  // 柜门朝西，南北向长 3.9m（z0.30~4.20），避开南侧 C1218 窗与北侧墙垛。
  makePiece(group, (p) => createWardrobe(materials, p, 7.51, 2.25, FLOOR_2, 3.9, -Math.PI / 2), {
    name: '衣帽间10㎡ · 东墙通长衣柜', room: '衣帽间10㎡', floor: '二层',
    material: '实木门板 / 黄铜拉手', desc: '沿东墙通长布置，柜门朝西，深 0.58m 通高收纳。',
  });
  // 西墙内表面、门洞（z2.47~3.67）南端至南墙内表面之间：柜门朝东的衣柜。
  makePiece(group, (p) => createWardrobe(materials, p, 5.63, 1.35, FLOOR_2, 2.2, Math.PI / 2), {
    name: '衣帽间10㎡ · 西墙衣柜', room: '衣帽间10㎡', floor: '二层',
    material: '实木门板 / 黄铜拉手',
    desc: '沿西墙内表面布置，北端齐门洞南沿、南端抵南墙内表面，柜门朝东，深 0.58m。',
  });
  // 衣帽间10㎡：北墙梳妆位保持原坐标，升级为拱镜与暖光精致木作。
  makePiece(group, (p) => {
    createVanitySet(materials, p, {
      x: 6.28, y: FLOOR_2, z: 4.06, mirrorZ: 4.288, stoolZ: 3.44,
    });
  }, {
    name: '衣帽间10㎡ · 北墙梳妆台', room: '衣帽间10㎡', floor: '二层',
    material: '胡桃木落地柜 / 米色石英石台面 / 黄铜细节 / 椭圆镜 / 软包圆凳',
    desc: '1.5m 落地式双侧柜体梳妆台，双抽屉、椭圆镜、双侧暖光灯与克制台面陈设。',
  });
  // 衣帽间 14.87m²：清空原东西侧衣柜与软凳，按图纸沿南北墙布置通长衣柜。
  // 两组柜体均止于 x3900，避开南侧 J3 与北侧 J5 墙 x4060~4960 的门洞。
  makePiece(group, (p) => createWardrobe(materials, p, 2.1, 6.33, FLOOR_2, 3.6, Math.PI), {
    name: '衣帽间 · 南墙通长衣柜', room: '衣帽间', floor: '二层',
    material: '实木门板 / 黄铜拉手', desc: '沿南墙通长布置，深 0.58m 通高收纳。',
  });
  makePiece(group, (p) => createWardrobe(materials, p, 1.3, 8.81, FLOOR_2, 2.0, 0), {
    name: '衣帽间 · 北墙通长衣柜', room: '衣帽间', floor: '二层',
    material: '实木门板 / 黄铜拉手', desc: '沿北墙西段布置，深 0.58m 通高收纳。',
  });
  // 衣帽间：北墙梳妆位保持原坐标，造型与另一间统一。
  makePiece(group, (p) => {
    createVanitySet(materials, p, {
      x: 3.05, y: FLOOR_2, z: 8.86, mirrorZ: 9.088, stoolZ: 8.24,
    });
  }, {
    name: '衣帽间 · 北墙梳妆台', room: '衣帽间', floor: '二层',
    material: '胡桃木落地柜 / 米色石英石台面 / 黄铜细节 / 椭圆镜 / 软包圆凳',
    desc: '1.5m 落地式双侧柜体梳妆台，双抽屉、椭圆镜、双侧暖光灯与克制台面陈设。',
  });
  // 二层卫生间按图使用蹲便器；洗手台放在东侧盥洗区，门洞位置沿用图纸。
  makePiece(group, (p) => createFloor2BathroomFixtures(materials, p, FLOOR_2 - u(40)), {
    name: '二层 · 主卫洁具', room: '二层卫生间', floor: '二层',
    material: '陶瓷洁具 / 不锈钢龙头', desc: '蹲便器与洗手台。',
  });
  makePiece(group, (p) => createFloor2NorthBathroomFixtures(materials, p, FLOOR_2 - u(40)), {
    name: '二层 · 北卫洁具', room: '二层北卫生间', floor: '二层',
    material: '陶瓷洁具 / 不锈钢龙头', desc: '东墙淋浴区、坐便器与洗手台。',
  });
  makePiece(group, (p) => createStair(materials, p, FLOOR_2, EAVE - FLOOR_2), {
    name: '二层 · 双跑楼梯', room: '楼梯间', floor: '二层',
    material: '木地板踏步 / 石材斜梁 / 黄铜栏杆', desc: '上跑 14 级通往阁楼，下跑 10 级回至一层，踏面与室内木地板同色。',
  });
  // 二层剖切视图同时展示一层上行楼梯；几何落在 y=0~3.75 的下半段楼梯井。
  // 该副本仅用于二层剖切，完整视图继续使用一层图层中的原始楼梯，避免重叠。
  const lowerFloorStair = makePiece(group, (p) => createStair(materials, p, 0, FLOOR_2), {
    name: '二层剖切 · 一层上行楼梯', room: '楼梯间', floor: '一层至二层',
    material: '木地板踏步 / 石材斜梁 / 黄铜栏杆',
    desc: '二层剖切专用显示：从一层地面向上通至二层，共 10 级下跑、14 级上跑，含北端休息平台与扶手。',
  });
  lowerFloorStair.userData.showOnlyInFloor2 = true;
  addCeilingLights(group, materials, EAVE);
  return group;
}

function createAttic(materials) {
  const group = new THREE.Group();
  group.name = 'InteriorAttic';
  addFloorSlabs(group, materials, EAVE, { stairOpening: true });
  // 阁楼出口楼板同样止于 planZ 9300，与上跑末级踏步南边 z9305 保持 5mm 净距。
  floorRect(group, materials.floor, X[5], u(982), ZA.F, u(930), EAVE);
  // x7.12~9.82、z9.22~13.12 为通高楼梯井，保持完全敞开，不铺楼板。
  // 阁楼平面仅保留楼梯口与两个设备箱，不再添加图纸没有的检修口。
  // 阁楼构件拾取标签：木梁 / 方柱 / 设备箱各自独立打标，名称唯一。
  const tagComponent = (piece, name, material, desc) => tagPiece(piece, {
    name, room: '阁楼', floor: '阁楼', material, desc,
  });
  // 阁楼视角需能从楼梯井向下看到二层至阁楼的双跑楼梯。
  // 楼梯本体仍保留在二层图层；此处仅在阁楼视图复制一份，完整/整体视图隐藏，避免重叠闪烁。
  const atticStair = new THREE.Group();
  atticStair.name = 'AtticStairWellDisplay';
  createStair(materials, atticStair, FLOOR_2, EAVE - FLOOR_2);
  group.add(tagComponent(
    atticStair,
    '阁楼 · 楼梯井 · 双跑楼梯',
    '木踏步 / 石材斜梁 / 黄铜栏杆',
    '从阁楼楼板开口向下可见的二层至阁楼双跑楼梯；西跑下行、北端平台折返、东跑上行，共 24 级。',
  ));
  atticStair.userData.hideWhenRoofVisible = true;
  // 主结构木梁的输入标高代表梁顶；按方木截面和梁坡度换算中心线，
  // 使木梁最高点贴合墙顶/屋面控制线，避免方梁上棱穿出屋面。
  const atticMainBeam = (start, end, size, material) => {
    const direction = new THREE.Vector3(
      end[0] - start[0], end[1] - start[1], end[2] - start[2],
    );
    const length = direction.length();
    direction.normalize();
    // beamBetween 将局部 Y 轴旋转到梁轴线；方梁的竖向包围高度
    // 必须按旋转后的局部 X/Z 轴投影求和，不能只用坡度余弦近似。
    const rotation = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0), direction,
    );
    const localX = new THREE.Vector3(1, 0, 0).applyQuaternion(rotation);
    const localZ = new THREE.Vector3(0, 0, 1).applyQuaternion(rotation);
    const verticalHalf = (size / 2) * (Math.abs(localX.y) + Math.abs(localZ.y));
    // 额外留 25mm 安装净空，避免木梁上棱穿过屋面瓦/封檐板。
    const roofClearance = 0.025;
    const centerlineDrop = verticalHalf + roofClearance;
    const startCenter = [start[0], start[1] - centerlineDrop, start[2]];
    const endCenter = [end[0], end[1] - centerlineDrop, end[2]];
    return beamBetween(startCenter, endCenter, size, material);
  };
  // 木梁：x5.22 处南北向斜梁；北端在 G 线西段墙南侧留 20mm 净缝，
  // 不让 120×120 方木端头嵌入 G 线墙体。
  const axis4BeamNorthZ = u(1310);
  const axis4BeamNorthY = ROOF_EAVE + u(66.5)
    + (RIDGE - (ROOF_EAVE + u(66.5))) * u(2) / u(390);
  group.add(tagComponent(atticMainBeam(
    [u(522), RIDGE, Z(u(922))],
    [u(522), axis4BeamNorthY, Z(axis4BeamNorthZ)],
    u(12), materials.wood,
  ), '阁楼 · 木梁 · 轴线④斜梁（x5.22）', '木梁 120×120', '南北向斜梁：南端 z9.22 顶标高 9.850 → 北端 z13.10 顶标高约 8.024；在 G 线西段墙南侧留 20mm 净缝。'));
  // 木梁：x1.62 处南北向斜梁，南端 z4.02 顶标高 7.35，北端 z9.22 顶标高 9.85（落屋脊高度）。
  group.add(tagComponent(atticMainBeam(
    [u(162), u(735), Z(u(402))],
    [u(162), RIDGE, Z(u(922))],
    u(12), materials.wood,
  ), '阁楼 · 木梁 · 轴线②斜梁（x1.62）', '木梁 120×120', '南北向斜梁：z4.02 顶标高 7.350 → z9.22 顶标高 9.850（落屋脊高度）。'));
  // 木梁：x7.92 处南北向斜梁，南端 z4.02 顶标高 7.35，北端 z9.22 顶标高 9.85（落屋脊高度）。
  group.add(tagComponent(atticMainBeam(
    [u(792), u(735), Z(u(402))],
    [u(792), RIDGE, Z(u(922))],
    u(12), materials.wood,
  ), '阁楼 · 木梁 · 斜梁 x7.92', '木梁 120×120', '南北向斜梁：z4.02 顶标高 7.350 → z9.22 顶标高 9.850（落屋脊高度）。'));
  // 木梁：x13.12 处南北向斜梁，南端 z4.02 顶标高 7.35，北端 z9.22 顶标高 9.85（落屋脊高度）。
  group.add(tagComponent(atticMainBeam(
    [u(1312), u(735), Z(u(402))],
    [u(1312), RIDGE, Z(u(922))],
    u(12), materials.wood,
  ), '阁楼 · 木梁 · 轴线⑦斜梁（x13.12）', '木梁 120×120', '南北向斜梁：z4.02 顶标高 7.350 → z9.22 顶标高 9.850（落屋脊高度）。'));
  // 方柱：以 planZ 3.27 / planX 4.77 为中心，截面 360×360，底 y=7.050，顶 y=8.950（柱高 1.90m，中心 y=8.000）。
  group.add(tagComponent(box(u(36), u(190), u(36), materials.wood, u(477), EAVE + u(95), Z(u(327))),
    '阁楼 · 柱 · 中柱①（x4.77，z3.27）', '木方柱 360×360', '方柱：中心 x4.77 / z3.27，底标高 7.050，顶标高 8.950，柱高 1.90m。'));
  // 方柱：以 planZ 7.17 / planX 4.77 为中心，截面 360×360，底 y=7.050，顶 y=8.950（柱高 1.90m，中心 y=8.000）。
  group.add(tagComponent(box(u(36), u(190), u(36), materials.wood, u(477), EAVE + u(95), Z(u(717))),
    '阁楼 · 柱 · 中柱②（x4.77，z7.17）', '木方柱 360×360', '方柱：中心 x4.77 / z7.17，底标高 7.050，顶标高 8.950，柱高 1.90m。'));
  // 木梁：x4.77 处南北向斜梁，南端 z7.17 顶标高 8.95（落 z7.17 柱顶），北端 z9.22 顶标高 9.85（落屋脊高度）。
  group.add(tagComponent(atticMainBeam(
    [u(477), u(895), Z(u(717))],
    [u(477), RIDGE, Z(u(922))],
    u(12), materials.wood,
  ), '阁楼 · 木梁 · 中柱斜梁（x4.77）', '木梁 120×120', '南北向斜梁：z7.17 顶标高 8.950（落柱顶）→ z9.22 顶标高 9.850（落屋脊高度）。'));
  // 木梁：x4.77 处水平梁，连接 z3.27 柱顶与 z7.17 柱顶，两端顶标高均为 8.95。
  group.add(tagComponent(atticMainBeam(
    [u(477), u(895), Z(u(327))],
    [u(477), u(895), Z(u(717))],
    u(12), materials.wood,
  ), '阁楼 · 木梁 · 中柱水平连梁（x4.77）', '木梁 120×120', '水平连梁：连接 z3.27 与 z7.17 柱顶，顶标高 8.950。'));
  // 木梁：对角斜梁，北端（x4.77, z7.17）顶标高 8.95，南端（x7.92, z4.02）顶标高 7.35。
  group.add(tagComponent(atticMainBeam(
    [u(477), u(895), Z(u(717))],
    [u(792), u(735), Z(u(402))],
    u(12), materials.wood,
  ), '阁楼 · 木梁 · 对角斜梁①', '木梁 120×120', '对角斜梁：北端（x4.77，z7.17）顶标高 8.950 → 南端（x7.92，z4.02）顶标高 7.350。'));
  // 木梁：对角斜梁，北端（x4.77, z7.17）顶标高 8.95，南端（x1.62, z4.02）顶标高 7.35。
  group.add(tagComponent(atticMainBeam(
    [u(477), u(895), Z(u(717))],
    [u(162), u(735), Z(u(402))],
    u(12), materials.wood,
  ), '阁楼 · 木梁 · 对角斜梁②', '木梁 120×120', '对角斜梁：北端（x4.77，z7.17）顶标高 8.950 → 南端（x1.62，z4.02）顶标高 7.350。'));
  // 木梁：对角斜梁，北端（x4.77, z3.27）顶标高 8.95，南端（x7.92, z0.12）顶标高 7.35。
  group.add(tagComponent(atticMainBeam(
    [u(477), u(895), Z(u(327))],
    [u(792), u(735), Z(u(12))],
    u(12), materials.wood,
  ), '阁楼 · 木梁 · 对角斜梁③', '木梁 120×120', '对角斜梁：北端（x4.77，z3.27）顶标高 8.950 → 南端（x7.92，z0.12）顶标高 7.350。'));
  // 木梁：对角斜梁，北端（x4.77, z3.27）顶标高 8.95，南端（x1.62, z0.12）顶标高 7.35。
  group.add(tagComponent(atticMainBeam(
    [u(477), u(895), Z(u(327))],
    [u(162), u(735), Z(u(12))],
    u(12), materials.wood,
  ), '阁楼 · 木梁 · 对角斜梁④', '木梁 120×120', '对角斜梁：北端（x4.77，z3.27）顶标高 8.950 → 南端（x1.62，z0.12）顶标高 7.350。'));
  // —— 南坡东西向檩条：层次 瓦面（最高）> 檩条 > 斜梁（最低），檩条底贴斜梁顶。
  // 主南坡：斜梁x7.92 ~ 轴线⑦斜梁x13.12，z=4.02~9.22。
  // 四坡北坡：对角斜梁①（xWest=11.94−z）~ 斜梁x7.92，z=4.02~7.17。
  const mainPurlinSpacing = u(60); // 600mm（原为 550mm，统一改为 60cm）
  const mainPurlinSize = u(8);     // 80×80mm 方木
  const purlinDrop = u(12);        // 全部檩条统一下压 120mm，使其落到下方承托构件上
  // 主南坡（屋面标高 = roofSurfaceY）；檩条东端止于轴线⑦墙西侧面内收 10mm，即 x13.01。
  let mainPurlinIdx = 0;
  for (let zPlan = ROOF_SOUTH + mainPurlinSpacing / 2; zPlan < ROOF_RIDGE_Z; zPlan += mainPurlinSpacing) {
    const xL = u(792), xR = u(1301);
    const yTop = roofSurfaceY(zPlan); // 斜梁顶
    const yCenter = yTop + mainPurlinSize / 2 - purlinDrop;
    mainPurlinIdx += 1;
    // z9.12 第9根恢复；该处檩条下移120mm，底面落在下方承托梁顶面。
    const piece = beamBetween(
      [xL, yCenter, Z(zPlan)],
      [xR, yCenter, Z(zPlan)],
      mainPurlinSize, materials.wood,
    );
    group.add(tagComponent(piece,
      `阁楼 · 檩条 · 主南坡（第${mainPurlinIdx}根，z${(zPlan).toFixed(2)}）`,
      '檩条 80×80 方木',
      `主南坡东西向檩条第 ${mainPurlinIdx} 根：架于斜梁x7.92至轴线⑦墙西侧面内收 10mm 的 x13.01 之间，planZ=${(zPlan).toFixed(2)}，截面 80×80mm，南北间距 550mm，层次瓦面>檩条>斜梁。`));
  }
  // 四坡北坡（屋面标高 = 四坡北坡梁顶标高）：每根檩条西端随 z 按三角形收缩到对角斜梁①。
  const hipNorthH = (z) => ROOF_EAVE + (u(895) - ROOF_EAVE) * (z - ROOF_SOUTH) / (u(717) - ROOF_SOUTH);
  let hipPurlinIdx = 0;
  for (let zPlan = ROOF_SOUTH + mainPurlinSpacing / 2; zPlan < u(717); zPlan += mainPurlinSpacing) {
    // zPlan 处对角斜梁①的 x 位置（planZ = 11.94 − x → x = 11.94 − zPlan）
    const xWest = u(1194) - zPlan;
    const xEast = u(792);
    const yTop = hipNorthH(zPlan); // 斜梁顶
    const yCenter = yTop + mainPurlinSize / 2 - purlinDrop;
    hipPurlinIdx += 1;
    const piece = beamBetween(
      [xWest, yCenter, Z(zPlan)],
      [xEast, yCenter, Z(zPlan)],
      mainPurlinSize, materials.wood,
    );
    group.add(tagComponent(piece,
      `阁楼 · 檩条 · 四坡北坡（第${hipPurlinIdx}根，z${(zPlan).toFixed(2)}）`,
      '檩条 80×80 方木',
      `四坡北坡东西向檩条第 ${hipPurlinIdx} 根：西端落对角斜梁①（x=${xWest.toFixed(2)}），东端落斜梁x7.92，planZ=${(zPlan).toFixed(2)}，截面 80×80mm，沿 z 间距 550mm。`));
  }
  // 四坡南坡东西向檩条：架于对角斜梁②与对角斜梁④之间的三角区（z0.12~3.27）。
  const hipSouthH = (z) => ROOF_EAVE + (u(895) - ROOF_EAVE) * (z - u(12)) / (u(327) - u(12));
  let hipSouthPurlinIdx = 0;
  for (let zPlan = u(12) + mainPurlinSpacing / 2; zPlan < u(327); zPlan += mainPurlinSpacing) {
    const xWest = u(162) + (u(477) - u(162)) * (zPlan - u(12)) / (u(327) - u(12)); // 对角斜梁④ x 位置
    const xEast = u(792) - (u(792) - u(477)) * (zPlan - u(12)) / (u(327) - u(12)); // 对角斜梁③ x 位置
    const yTop = hipSouthH(zPlan);
    const yCenter = yTop + mainPurlinSize / 2 - purlinDrop;
    hipSouthPurlinIdx += 1;
    const piece = beamBetween(
      [xWest, yCenter, Z(zPlan)],
      [xEast, yCenter, Z(zPlan)],
      mainPurlinSize, materials.wood,
    );
    group.add(tagComponent(piece,
      `阁楼 · 檩条 · 四坡南坡（第${hipSouthPurlinIdx}根，z${(zPlan).toFixed(2)}）`,
      '檩条 80×80 方木',
      `四坡南坡东西向檩条第 ${hipSouthPurlinIdx} 根：架于对角斜梁④与对角斜梁③之间三角区，planZ=${(zPlan).toFixed(2)}，截面 80×80mm。`));
  }
  // 对角斜梁①~③之间南北向檩条（四坡南坡中段 x4.77~7.92 三角区）。
  // 两根梁同高：yBeamCenter = 8.95 - 1.6*(x-4.77)/3.15；planZ：梁①=11.94−x（北）、梁③=8.04−x（南）。
  // 层次：瓦面 > 檩条 > 斜梁，檩条底贴斜梁顶（yBeamCenter + 0.06）。
  const crossPurlinSize = u(8);     // 80×80mm
  const crossPurlinSpacing = u(60); // 沿 x 向 600mm（原为 550mm）
  let crossPurlinIdx = 0;
  for (let xp = u(477) + crossPurlinSpacing; xp < u(792); xp += crossPurlinSpacing) {
    const yBeamCenter = u(895) - (u(160) * (xp - u(477))) / (u(315));
    // 斜梁顶 = yBeamCenter + 半高 60mm，檩条底贴此处，檩条中心再上移半个檩条
    const yPurlinCenter = yBeamCenter + u(6) + crossPurlinSize / 2 - purlinDrop;
    const zPlanSouth = u(804) - xp; // 对角斜梁③
    const zPlanNorth = u(1194) - xp; // 对角斜梁①
    // 保持原设计标高：整根檩条沿支撑斜梁顶标高布置，不再按屋面高度二次压低。
    crossPurlinIdx += 1;
    const piece = beamBetween(
      [xp, yPurlinCenter, Z(zPlanSouth)],
      [xp, yPurlinCenter, Z(zPlanNorth)],
      crossPurlinSize, materials.wood,
    );
    group.add(tagComponent(piece,
      `阁楼 · 檩条 · 对角梁①~③南北向（第${crossPurlinIdx}根，x${(xp).toFixed(2)}）`,
      '檩条 80×80 方木',
      `对角梁①~③之间南北向檩条第 ${crossPurlinIdx} 根：planX=${(xp).toFixed(2)}，南端落对角斜梁③（planZ=${zPlanSouth.toFixed(2)}），北端落对角斜梁①（planZ=${zPlanNorth.toFixed(2)}），截面 80×80mm，沿 x 间距 550mm。`));
  }
  // 中柱斜梁x4.77 ~ 斜梁x7.92 过渡段东西向檩条，层次瓦面>檩条>斜梁。
  const ridgeHipH = (z) => u(895) + (RIDGE - u(895)) * (z - u(717)) / (ROOF_RIDGE_Z - u(717));
  let midPurlin2Idx = 0;
  for (let zPlan = u(717) + mainPurlinSpacing / 2; zPlan < ROOF_RIDGE_Z; zPlan += mainPurlinSpacing) {
    const yBeamTop = ridgeHipH(zPlan);
    const yCenter = yBeamTop + mainPurlinSize / 2 - purlinDrop;
    midPurlin2Idx += 1;
    const piece = beamBetween(
      [u(477), yCenter, Z(zPlan)],
      [u(792), yCenter, Z(zPlan)],
      mainPurlinSize, materials.wood,
    );
    group.add(tagComponent(piece,
      `阁楼 · 檩条 · 中柱~x7.92 过渡段（第${midPurlin2Idx}根，z${(zPlan).toFixed(2)}）`,
      '檩条 80×80 方木',
      `中柱斜梁x4.77~斜梁x7.92 间过渡段东西向檩条第 ${midPurlin2Idx} 根：planZ=${(zPlan).toFixed(2)}，x=4.77~7.92 等宽，截面 80×80mm，间距 550mm。`));
  }
  // 轴线②斜梁x1.62 ~ 西山墙x0.12 南坡东西向檩条（z4.02~9.22）。
  // 两道支撑南坡同高 7.35→9.85 线性，檩条等宽平置，底贴支撑顶。
  // 两端支撑：西山墙 x0.12 南坡 z4.02~9.22 顶 7.35→9.85；
  //           轴线②南北向斜木梁 x1.62 z4.02~9.22 顶 7.35→9.85。
  let wallW2PurlinIdx = 0;
  for (let zPlan = u(402) + mainPurlinSpacing / 2; zPlan < u(922); zPlan += mainPurlinSpacing) {
    // 避免量级陷阱：直接用端点线性插值
    // z=4.02 处 y=ROOF_EAVE(7.350)，z=9.22 处 y=RIDGE(9.850)
    const yTop = ROOF_EAVE + (RIDGE - ROOF_EAVE) * (zPlan - u(402)) / (u(922) - u(402));
    wallW2PurlinIdx += 1;
    const piece = beamBetween(
      [u(12), yTop + mainPurlinSize / 2 - purlinDrop, Z(zPlan)],     // 西山墙 x0.12
      [u(162), yTop + mainPurlinSize / 2 - purlinDrop, Z(zPlan)],    // 轴线②斜梁 x1.62
      mainPurlinSize, materials.wood,
    );
    group.add(tagComponent(piece,
      `阁楼 · 檩条 · 西山墙~轴线②南坡（第${wallW2PurlinIdx}根，z${(zPlan).toFixed(2)}）`,
      '檩条 80×80 方木',
      `西山墙x0.12~轴线②斜梁x1.62 南坡东西向檩条第 ${wallW2PurlinIdx} 根：planZ=${(zPlan).toFixed(2)}，两端落支撑顶，截面 80×80mm，间距 550mm。`));
  }
  // 轴线②山墙x1.62 ~ 轴线④斜梁x5.22 北坡东西向檩条（z9.22~13.12）。
  // 两道支撑同高 9.85→8.015 线性，檩条等宽平置，底贴支撑顶。
  // 统一函数 beam4TopYNew：避免 u(1835)=18.35m 的量级错误（实际 drop=1.835m）。
  const beam4SouthY = RIDGE, beam4NorthY = ROOF_EAVE + u(66.5);  // 抬高后的主屋脊 → 8.015
  const beam4SouthZ = u(922), beam4NorthZ = u(1312);
  const beam4TopYNew = (z) => beam4SouthY - (beam4SouthY - beam4NorthY) * (z - beam4SouthZ) / (beam4NorthZ - beam4SouthZ);
  let wall24PurlinIdx = 0;
  for (let zPlan = u(922) + mainPurlinSpacing / 2; zPlan < u(1312); zPlan += mainPurlinSpacing) {
    const yTop = beam4TopYNew(zPlan);
    wall24PurlinIdx += 1;
    const piece = beamBetween(
      [u(162), yTop + mainPurlinSize / 2 - purlinDrop, Z(zPlan)],
      [u(522), yTop + mainPurlinSize / 2 - purlinDrop, Z(zPlan)],
      mainPurlinSize, materials.wood,
    );
    group.add(tagComponent(piece,
      `阁楼 · 檩条 · 轴线②~④北坡（第${wall24PurlinIdx}根，z${(zPlan).toFixed(2)}）`,
      '檩条 80×80 方木',
      `轴线②山墙x1.62~轴线④斜梁x5.22 北坡东西向檩条第 ${wall24PurlinIdx} 根：planZ=${(zPlan).toFixed(2)}，两端落支撑顶，截面 80×80mm，间距 550mm。`));
  }
  // 轴线④斜梁x5.22（已修复 z9.22~13.12）~ 轴线③隔墙x7.12（z9.22~14.42）北坡东西向檩条。
  // 两端统一跟随轴线④屋面坡度（9.85→8.015），避免檩条跨向扭斜。
  let beam4PurlinIdx = 0;
  for (let zPlan = u(922) + mainPurlinSpacing / 2; zPlan < u(1312); zPlan += mainPurlinSpacing) {
    // 同一根东西向檩条必须处于同一标高；两端共用轴线④斜梁的屋面坡度，
    // 不再混用轴线③墙顶（9.87→7.37）造成两端高差与扭斜。
    const yTop = beam4TopYNew(zPlan);
    beam4PurlinIdx += 1;
    const piece = beamBetween(
      [u(522), yTop + mainPurlinSize / 2 - purlinDrop, Z(zPlan)],
      [u(712), yTop + mainPurlinSize / 2 - purlinDrop, Z(zPlan)],
      mainPurlinSize, materials.wood,
    );
    group.add(tagComponent(piece,
      `阁楼 · 檩条 · 轴线④~③北坡（第${beam4PurlinIdx}根，z${(zPlan).toFixed(2)}）`,
      '檩条 80×80 方木',
      `轴线④斜梁x5.22~轴线③隔墙x7.12 北坡东西向檩条第 ${beam4PurlinIdx} 根：planZ=${(zPlan).toFixed(2)}，西端落斜梁顶，东端落隔墙顶，截面 80×80mm，间距 550mm。`));
  }
  // 轴线③隔墙x7.12 ~ 轴线⑥隔墙x9.82 之间的北坡檩条。
  // 两端距墙面各留 10mm：轴线③东侧 x7.23，轴线⑥西侧 x9.71；不穿过任一隔墙。
  let wall36PurlinIdx = 0;
  for (let zPlan = u(922) + mainPurlinSpacing / 2; zPlan < u(1442); zPlan += mainPurlinSpacing) {
    const yTop = RIDGE - (RIDGE - ROOF_EAVE) * (zPlan - u(922)) / u(520); // 新屋脊标高线性过渡至北檐7.35
    wall36PurlinIdx += 1;
    const piece = beamBetween(
      [u(723), yTop + mainPurlinSize / 2 - purlinDrop, Z(zPlan)],
      [u(971), yTop + mainPurlinSize / 2 - purlinDrop, Z(zPlan)],
      mainPurlinSize, materials.wood,
    );
    group.add(tagComponent(piece,
      `阁楼 · 檩条 · 轴线③~⑥北坡（第${wall36PurlinIdx}根，z${(zPlan).toFixed(2)}）`,
      '檩条 80×80 方木',
      `轴线③~⑥隔墙净跨x7.22~x9.72北坡檩条第 ${wall36PurlinIdx} 根：planZ=${(zPlan).toFixed(2)}，两端与墙面各留 10mm 净缝，截面 80×80mm，间距 550mm，不穿墙。`));
  }
  // 轴线⑦隔墙x13.12 ~ 东山墙x17.92 之间北坡檩条。
  // 两端分别止于轴线⑦东侧墙面 x13.23、东山墙西侧 x17.81（墙面各留 10mm 净缝）。
  let wall7EPurlinIdx = 0;
  for (let zPlan = u(922) + mainPurlinSpacing / 2; zPlan < u(1442); zPlan += mainPurlinSpacing) {
    const yTop = RIDGE - (RIDGE - ROOF_EAVE) * (zPlan - u(922)) / u(520); // 新屋脊标高线性过渡至北檐7.35
    wall7EPurlinIdx += 1;
    const piece = beamBetween(
      [u(1323), yTop + mainPurlinSize / 2 - purlinDrop, Z(zPlan)],
      [u(1781), yTop + mainPurlinSize / 2 - purlinDrop, Z(zPlan)],
      mainPurlinSize, materials.wood,
    );
    group.add(tagComponent(piece,
      `阁楼 · 檩条 · 轴线⑦~东山墙北坡（第${wall7EPurlinIdx}根，z${(zPlan).toFixed(2)}）`,
      '檩条 80×80 方木',
      `轴线⑦~东山墙北坡东西向檩条第 ${wall7EPurlinIdx} 根：净跨 x13.23~17.81，与两端墙面各留 10mm 净缝，截面 80×80mm，间距 550mm。`));
  }
  const equipSpecs = [
    { z: u(1090), name: '阁楼 · 设备箱 · 设备箱①（z10.90）' },
    { z: u(660), name: '阁楼 · 设备箱 · 设备箱②（z6.60）' },
  ];
  for (const spec of equipSpecs) {
    const eq = new THREE.Group();
    eq.name = spec.name;
    eq.add(box(u(60), u(60), u(60), materials.metal, u(432), EAVE + u(30), Z(spec.z)));
    eq.add(box(u(66), u(4), u(66), materials.dark, u(432), EAVE + u(62), Z(spec.z)));
    group.add(tagComponent(eq, spec.name, '金属设备箱', `阁楼设备箱：中心 x4.32 / z${spec.z === u(1090) ? '10.90' : '6.60'}，含 600×600 金属箱体与顶板。`));
  }
  // 南坡东段檩条：轴线⑦隔墙东侧墙面（x13.22）至东山墙西侧墙面（x17.82），东西向，间距 600mm。
  // 檩条架在南北向斜梁顶面，位于瓦面之下、阁楼内部可见。
  const purlinSpacing = u(60); // 600mm（原为 550mm，统一改为 60cm）
  const purlinSize = u(8); // 80×80mm 方木截面
  const purlinX1 = u(1323); // 轴线⑦隔墙东侧墙面，向东净跨起点
  const purlinX2 = u(1781); // 东山墙西侧墙面，向西净跨终点
  let purlinIdx = 0;
  for (let zPlan = ROOF_SOUTH + purlinSpacing / 2; zPlan < ROOF_RIDGE_Z; zPlan += purlinSpacing) {
    // 斜梁顶标高即瓦面落点标高，檩条底面紧贴斜梁顶。
    // 全部檩条统一下压，与主南坡及其他屋面檩条保持同一安装标高关系。
    const yCenter = roofSurfaceY(zPlan) + purlinSize / 2 - purlinDrop;
    purlinIdx += 1;
    const piece = beamBetween(
      [purlinX1, yCenter, Z(zPlan)],
      [purlinX2, yCenter, Z(zPlan)],
      purlinSize, materials.wood,
    );
    group.add(tagComponent(piece,
      `阁楼 · 檩条 · 南坡东段（第${purlinIdx}根，z${zPlan.toFixed(2)}）`,
      '檩条 80×80 方木',
      `南坡东段东西向檩条第 ${purlinIdx} 根：净跨轴线⑦墙东侧 x13.23 至东山墙西侧 x17.81，距墙面各留 10mm，底面紧贴斜梁顶，中心 z=${zPlan.toFixed(2)}m，截面 80×80mm，南北间距 550mm。`));
  }
  // 南坡东段顺水条：钉在檩条顶面之上，沿南北向（屋面坡度方向），间距 380mm，截面 80×17mm。
  // 仅覆盖轴线⑦斜梁~东山墙东段（purlinX1~purlinX2），z=ROOF_SOUTH~ROOF_RIDGE_Z 全线。
  const counterSpacing = u(38);  // 380mm（注意：u(count) = count × 10mm）
  const counterWidth = u(8);     // 80mm（东西向）
  const counterThick = u(1.7);   // 17mm（竖向）
  const counterX1 = purlinX1;
  const counterX2 = purlinX2;
  const counterXCount = Math.floor((counterX2 - counterX1) / counterSpacing);
  const counterEndClearance = u(1); // 顺水条截面外沿距东山墙至少 10mm
  let counterIdx = 0;
  for (let i = 1; i <= counterXCount; i += 1) {
    const nominalXc = counterX1 + i * counterSpacing;
    const maxCounterCenterX = counterX2 - counterWidth / 2 - counterEndClearance;
    // 最末一根顺水条单独内收，避免 80mm 截面碰穿东山墙。
    const xc = i === counterXCount ? Math.min(nominalXc, maxCounterCenterX) : nominalXc;
    // 南端：z=ROOF_SOUTH=4.02，y = 檩条顶(roofSurfaceY(z) + purlinSize) + 顺水条半厚
    const zS = ROOF_SOUTH;
    const yS = roofSurfaceY(zS) + purlinSize + counterThick / 2;
    // 北端：z=ROOF_RIDGE_Z=9.22
    const zN = ROOF_RIDGE_Z;
    const yN = roofSurfaceY(zN) + purlinSize + counterThick / 2;
    counterIdx += 1;
    const piece = beamBetween(
      [xc, yS, Z(zS)],
      [xc, yN, Z(zN)],
      counterWidth, materials.wood, counterThick,
    );
    group.add(tagComponent(piece,
      `阁楼 · 顺水条 · 南坡东段（第${counterIdx}根，x=${(xc).toFixed(2)}）`,
      '顺水条 80×17mm',
      `南坡东段南北向顺水条第 ${counterIdx} 根：x=${(xc).toFixed(2)}m，z=4.02~9.22，截面 80×17mm，间距 380mm，钉于檩条顶面。`));
  }
  // 南坡东段挂瓦条：钉在顺水条顶面之上，沿东西向（垂直屋面坡度），南北向间距 370mm，截面 30×20mm。
  // 层次（高→低）：瓦面 > 挂瓦条 > 顺水条 > 檩条 > 斜梁。
  const battenSpacing = u(37);   // 370mm 南北向间距
  const battenWidth = u(3);      // 30mm（东西向，条的宽度）
  const battenThick = u(2);      // 20mm（竖向厚度）
  const battenX1 = counterX1;
  const battenX2 = counterX2 - u(6); // 顺水条东端内收 60mm，挂瓦条与瓦片端头藏入封檐/收边内，避免从山墙侧面露出
  let battenIdx = 0;
  for (let zPlan = ROOF_SOUTH + battenSpacing / 2; zPlan < ROOF_RIDGE_Z; zPlan += battenSpacing) {
    const yBatten = roofSurfaceY(zPlan) + purlinSize + counterThick + battenThick / 2;
    battenIdx += 1;
    const piece = beamBetween(
      [battenX1, yBatten, Z(zPlan)],
      [battenX2, yBatten, Z(zPlan)],
      battenWidth, materials.wood, battenThick,
    );
    piece.userData.hideWhenRoofVisible = true;
    group.add(tagComponent(piece,
      `阁楼 · 挂瓦条 · 南坡东段（第${battenIdx}根，z=${(zPlan).toFixed(2)}）`,
      '挂瓦条 30×20mm',
      `南坡东段东西向挂瓦条第 ${battenIdx} 根：z=${(zPlan).toFixed(2)}m，x13.22~17.76，截面 30×20mm，东端内收避免穿出封檐，南北间距 370mm，钉于顺水条顶面。`));
  }
  return group;
}

// 小件细节（旋钮、拉手、小型雕饰等）退出阴影投射：阴影 pass 只保留大件构件，
// 减少每次阴影重绘的 draw call 与顶点负载。按几何包围盒最大边判定，
// 带非单位缩放或拾取盒的网格跳过，保持既有行为。
const TRIM_SHADOW_MAX_SIZE = 0.15;
const _trimSize = new THREE.Vector3();
function trimShadowCasters(root) {
  root.traverse((object) => {
    if (!object.isMesh || !object.castShadow || object.userData.tagbox) return;
    if (object.scale.x !== 1 || object.scale.y !== 1 || object.scale.z !== 1) return;
    const geometry = object.geometry;
    if (!geometry.boundingBox) geometry.computeBoundingBox();
    geometry.boundingBox.getSize(_trimSize);
    if (Math.max(_trimSize.x, _trimSize.y, _trimSize.z) < TRIM_SHADOW_MAX_SIZE) {
      object.castShadow = false;
    }
  });
}

export function createInteriors(baseMaterials) {
  const materials = interiorMaterials(baseMaterials);
  const floor1 = createFloor1(materials);
  const floor2 = createFloor2(materials);
  const attic = createAttic(materials);
  for (const level of [floor1, floor2, attic]) trimShadowCasters(level);
  return {
    floor1,
    floor2,
    attic,
    // 灯盘自发光材质与两层点光源统一交给昼夜系统调度。
    lighting: {
      material: materials.light,
      lamps: [...(floor1.userData.lamps || []), ...(floor2.userData.lamps || [])],
    },
  };
}
