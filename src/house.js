import * as THREE from 'three';
import { getBoxGeometry } from './geometry.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { createPBRMaterial, applySurfaceDetail } from './materials.js';
import { createInteriors, registerBuildingPiece } from './interior.js';

import {
  u, X, ZA, PLAN_WIDTH, PLAN_DEPTH, FLOOR_2, EAVE, RIDGE, WALL_T, PARTITION_T, Z,
  ROOF_LEFT, ROOF_RIGHT, ROOF_GUTTER_WIDTH, ROOF_SOUTH_OUTER, ROOF_NORTH_OUTER,
  ROOF_SOUTH, ROOF_NORTH, ROOF_RIDGE_Z, ROOF_EAVE, ROOF_SURF_EAVE, ROOF_LIFT, roofSurfaceY,
} from './dimensions.js';
import { WALLS_F1, WALLS_INT_F1, WALLS_F2, WALLS_INT_F2, WALL_ROOMS } from './schedule.js';

export {
  PLAN_WIDTH, PLAN_DEPTH, FLOOR_2, EAVE, RIDGE, WALL_T, PARTITION_T, Z, X, ZA, u,
};

function box(width, height, depth, material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(getBoxGeometry(width, height, depth), material);
  mesh.position.set(x, y, z);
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

// 圆柱管件：两点连线生成圆管（用于自行车车架等）。
function tubeBetween(start, end, radius, material, segments = 16) {
  const a = new THREE.Vector3(...start);
  const b = new THREE.Vector3(...end);
  const direction = b.clone().sub(a);
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, direction.length(), segments), material);
  mesh.position.copy(a.clone().add(b).multiplyScalar(0.5));
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.clone().normalize());
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

// 公路赛车：本地坐标车长沿 +x，两轮触地 y=0；弯把、细胎、菱形三角架。
// 公路自行车：700C 车轮、双三角车架、前叉、弯把、传动与制动系统。
// 本地 +X 为车头方向，车轮在 XY 平面，轮轴沿 Z；轮胎最低点 y=0。
// 门口两辆展示自行车共用结构生成器：公路车与山地车使用不同轮胎、前叉、车把和制动。
function createEntranceBike(spec) {
  const g = new THREE.Group();
  const mountain = spec.kind === 'mountain';
  const axleY = mountain ? 0.365 : 0.352;
  const tireTube = mountain ? 0.052 : 0.022;
  const tirePathR = axleY - tireTube - 0.004;
  const rimR = mountain ? 0.283 : 0.307;
  const rearX = -0.525;
  const frontX = 0.525;
  const bb = [-0.055, 0.355, 0];
  const seat = [-0.205, 0.735, 0];
  const headTop = [0.265, 0.685, 0];
  const headBottom = [0.235, 0.485, 0];

  const frame = new THREE.MeshPhysicalMaterial({
    color: spec.frameColor,
    metalness: 0.24,
    roughness: 0.29,
    clearcoat: 0.78,
    clearcoatRoughness: 0.18,
  });
  const accent = new THREE.MeshPhysicalMaterial({
    color: spec.accentColor,
    metalness: 0.18,
    roughness: 0.34,
    clearcoat: 0.45,
  });
  const black = new THREE.MeshStandardMaterial({ color: 0x17191c, roughness: 0.62 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x101214, roughness: 0.93 });
  const rimMat = new THREE.MeshStandardMaterial({ color: mountain ? 0xc8c9c6 : 0x15191d, roughness: 0.32, metalness: 0.72 });
  const alloy = new THREE.MeshStandardMaterial({ color: 0xaeb5b8, roughness: 0.31, metalness: 0.86 });
  const darkAlloy = new THREE.MeshStandardMaterial({ color: 0x3a4247, roughness: 0.4, metalness: 0.78 });
  const saddleMat = new THREE.MeshPhysicalMaterial({ color: 0x17191b, roughness: 0.58, clearcoat: 0.12 });
  const gripMat = new THREE.MeshStandardMaterial({ color: 0x181a1c, roughness: 0.9 });
  const chainMat = new THREE.MeshStandardMaterial({ color: 0x858b8e, roughness: 0.34, metalness: 0.88 });
  const cableMat = new THREE.MeshStandardMaterial({ color: 0x25292c, roughness: 0.78 });

  const add = (mesh) => {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    g.add(mesh);
    return mesh;
  };
  const tube = (a, b, radius, material, segments = 12) =>
    add(tubeBetween(a, b, radius, material, segments));
  const path = (points, radius, material, segments = 24) => {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
    return add(new THREE.Mesh(new THREE.TubeGeometry(curve, segments, radius, 8, false), material));
  };
  const axleCylinder = (x, y, z, radius, depth, material) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, depth, 24), material);
    mesh.rotation.x = Math.PI / 2;
    mesh.position.set(x, y, z);
    return add(mesh);
  };

  // 两个完整轮组：轮胎、胎唇、轮圈、交叉辐条、花鼓和气嘴。
  const makeWheel = (x, rear) => {
    const wheel = new THREE.Group();
    wheel.position.set(x, axleY, 0);
    g.add(wheel);

    const tire = new THREE.Mesh(
      new THREE.TorusGeometry(tirePathR, tireTube, mountain ? 18 : 14, 88),
      tireMat,
    );
    tire.castShadow = true;
    tire.receiveShadow = true;
    wheel.add(tire);

    if (mountain) {
      // 山地胎块沿胎冠分布，侧向胎齿略向外倾斜。
      for (let i = 0; i < 32; i += 1) {
        const angle = (i / 32) * Math.PI * 2;
        const tread = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.014, 0.068), tireMat);
        tread.position.set(Math.cos(angle) * (tirePathR + tireTube), Math.sin(angle) * (tirePathR + tireTube), 0);
        tread.rotation.z = angle - Math.PI / 2;
        tread.castShadow = true;
        wheel.add(tread);
      }
      for (const side of [-1, 1]) {
        for (let i = 0; i < 18; i += 1) {
          const angle = (i / 18) * Math.PI * 2;
          const lug = new THREE.Mesh(new THREE.BoxGeometry(0.027, 0.012, 0.018), tireMat);
          lug.position.set(
            Math.cos(angle) * (tirePathR + tireTube * 0.65),
            Math.sin(angle) * (tirePathR + tireTube * 0.65),
            side * 0.037,
          );
          lug.rotation.z = angle - Math.PI / 2;
          wheel.add(lug);
        }
      }
    }

    for (const side of [-1, 1]) {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(rimR, 0.0055, 9, 88), rimMat);
      rim.position.z = side * (mountain ? 0.047 : 0.026);
      wheel.add(rim);
      const bead = new THREE.Mesh(new THREE.TorusGeometry(rimR + 0.009, 0.002, 6, 88), darkAlloy);
      bead.position.z = side * (mountain ? 0.047 : 0.026);
      wheel.add(bead);

      const spokeCount = mountain ? 18 : 16;
      for (let i = 0; i < spokeCount; i += 1) {
        const angle = (i / spokeCount) * Math.PI * 2;
        const hubAngle = angle + (i % 2 === 0 ? 0.2 : -0.2);
        const from = [
          Math.cos(hubAngle) * 0.018,
          Math.sin(hubAngle) * 0.018,
          side * 0.018,
        ];
        const to = [
          Math.cos(angle) * (rimR - 0.006),
          Math.sin(angle) * (rimR - 0.006),
          side * (mountain ? 0.047 : 0.026),
        ];
        const spoke = tubeBetween(from, to, 0.00135, alloy, 6);
        spoke.castShadow = false;
        wheel.add(spoke);
      }
    }

    const hub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, mountain ? 0.145 : 0.13, 24),
      darkAlloy,
    );
    hub.rotation.x = Math.PI / 2;
    wheel.add(hub);

    if (mountain) {
      // 前后碟刹盘与打孔散热位。
      for (const side of [-1, 1]) {
        const rotor = new THREE.Mesh(new THREE.TorusGeometry(0.116, 0.0038, 8, 56), alloy);
        rotor.position.z = side * 0.068;
        wheel.add(rotor);
        for (let i = 0; i < 10; i += 1) {
          const a = i * Math.PI * 2 / 10;
          const hole = new THREE.Mesh(new THREE.SphereGeometry(0.0035, 8, 6), darkAlloy);
          hole.position.set(Math.cos(a) * 0.093, Math.sin(a) * 0.093, side * 0.069);
          wheel.add(hole);
        }
      }
    }

    const valveA = rear ? 2.15 : 0.75;
    const valve = tubeBetween(
      [Math.cos(valveA) * (rimR - 0.01), Math.sin(valveA) * (rimR - 0.01), 0.03],
      [Math.cos(valveA) * (rimR + 0.018), Math.sin(valveA) * (rimR + 0.018), 0.03],
      0.0025,
      darkAlloy,
      8,
    );
    wheel.add(valve);
  };
  makeWheel(rearX, true);
  makeWheel(frontX, false);

  // 双三角主车架。
  const mainTube = mountain ? 0.018 : 0.014;
  tube(bb, seat, mainTube, frame, 16);
  tube(seat, headTop, mainTube * 0.9, frame, 16);
  tube(headBottom, bb, mainTube * 1.12, frame, 16);
  tube(headBottom, headTop, mountain ? 0.024 : 0.021, accent, 16);
  for (const side of [-1, 1]) {
    tube([bb[0], bb[1], side * 0.034], [rearX, axleY, side * 0.028], mainTube * 0.72, frame, 12);
    tube([seat[0], seat[1], side * 0.034], [rearX, axleY, side * 0.028], mainTube * 0.62, frame, 12);
  }

  if (mountain) {
    // 红色车架配白色前叉与白色下叉点缀；前叉为带行程结构的避震叉。
    for (const side of [-1, 1]) {
      tube([headBottom[0], headBottom[1], side * 0.042], [frontX, axleY + 0.035, side * 0.052], 0.022, accent, 14);
      tube([headBottom[0] + 0.012, headBottom[1] + 0.055, side * 0.042],
        [frontX - 0.02, axleY + 0.17, side * 0.052], 0.010, alloy, 12);
      tube([bb[0], bb[1], side * 0.04], [rearX, axleY, side * 0.03], 0.012, accent, 12);
    }
    // 避震叉肩与防尘套。
    tube([frontX - 0.065, axleY + 0.18, -0.055], [frontX - 0.065, axleY + 0.18, 0.055], 0.026, frame, 12);
    for (const side of [-1, 1]) {
      const boot = new THREE.Mesh(new THREE.CylinderGeometry(0.021, 0.022, 0.055, 16), black);
      boot.position.set(frontX - 0.01, axleY + 0.115, side * 0.052);
      add(boot);
    }
  } else {
    // 公路车刚性前叉，黑色碳纤维叉腿与白色车架形成清晰黑白配色。
    for (const side of [-1, 1]) {
      tube([headBottom[0], headBottom[1], side * 0.034], [frontX, axleY, side * 0.03], 0.012, accent, 14);
    }
  }

  // 上下碗组、座杆和轻量坐垫。
  axleCylinder(seat[0], seat[1], 0, 0.022, 0.05, black);
  tube(seat, [-0.23, 0.805, 0], 0.012, mountain ? alloy : accent, 12);
  const saddle = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), saddleMat);
  saddle.scale.set(mountain ? 0.17 : 0.155, 0.026, mountain ? 0.075 : 0.056);
  saddle.position.set(-0.24, 0.825, 0);
  add(saddle);

  // 公路弯把与山地平把分开建模。
  if (mountain) {
    tube([0.285, 0.70, -0.285], [0.285, 0.70, 0.285], 0.012, black, 16);
    for (const side of [-1, 1]) {
      const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.019, 0.11, 16), gripMat);
      grip.rotation.x = Math.PI / 2;
      grip.position.set(0.285, 0.70, side * 0.235);
      add(grip);
      tube([0.285, 0.70, side * 0.18], [0.305, 0.645, side * 0.18], 0.006, alloy, 8);
      tube([0.285, 0.70, side * 0.13], [0.34, 0.67, side * 0.13], 0.006, cableMat, 8);
    }
  } else {
    tube(headTop, [0.39, 0.705, 0], 0.013, black, 12);
    path([
      [0.39, 0.705, -0.205],
      [0.435, 0.69, -0.225],
      [0.45, 0.625, -0.23],
      [0.43, 0.555, -0.22],
      [0.36, 0.52, -0.205],
      [0.31, 0.55, -0.195],
    ], 0.011, black, 28);
    path([
      [0.39, 0.705, 0.205],
      [0.435, 0.69, 0.225],
      [0.45, 0.625, 0.23],
      [0.43, 0.555, 0.22],
      [0.36, 0.52, 0.205],
      [0.31, 0.55, 0.195],
    ], 0.011, black, 28);
    tube([0.39, 0.705, -0.205], [0.39, 0.705, 0.205], 0.010, black, 12);
  }

  // 齿盘、曲柄、踏板、链条和后拨链器。
  axleCylinder(bb[0], bb[1], 0, 0.022, 0.15, darkAlloy);
  const chainring = new THREE.Mesh(new THREE.TorusGeometry(mountain ? 0.088 : 0.092, 0.0045, 8, 48), chainMat);
  chainring.position.set(bb[0], bb[1], 0.067);
  add(chainring);
  const cassette = new THREE.Mesh(new THREE.TorusGeometry(0.046, 0.0035, 8, 40), chainMat);
  cassette.position.set(rearX, axleY, 0.073);
  add(cassette);
  tube([bb[0], bb[1] + 0.09, 0.074], [rearX, axleY + 0.046, 0.074], 0.003, chainMat, 8);
  tube([rearX, axleY - 0.046, 0.074], [bb[0], bb[1] - 0.09, 0.074], 0.003, chainMat, 8);
  for (const side of [-1, 1]) {
    const angle = side > 0 ? 0 : Math.PI;
    const ex = bb[0] + Math.cos(angle) * 0.14;
    const ey = bb[1] + Math.sin(angle) * 0.14;
    tube([bb[0], bb[1], side * 0.08], [ex, ey, side * 0.105], 0.009, alloy, 10);
    const pedal = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.014, 0.034), black);
    pedal.position.set(ex, ey, side * 0.12);
    add(pedal);
  }
  path([
    [rearX - 0.025, axleY - 0.02, 0.085],
    [rearX - 0.05, axleY - 0.10, 0.09],
    [rearX + 0.01, axleY - 0.125, 0.09],
  ], 0.008, black, 16);

  if (mountain) {
    // 前后碟刹卡钳及白色刹车线。
    for (const x of [rearX + 0.03, frontX - 0.02]) {
      const caliper = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.07, 0.035), black);
      caliper.position.set(x, axleY + 0.11, 0.075);
      add(caliper);
    }
  } else {
    // 公路夹器刹车与刹车块，贴近轮圈边缘。
    for (const x of [rearX + 0.015, frontX - 0.015]) {
      tube([x - 0.045, axleY + 0.305, -0.045], [x, axleY + 0.335, 0], 0.0055, black, 8);
      tube([x + 0.045, axleY + 0.305, 0.045], [x, axleY + 0.335, 0], 0.0055, black, 8);
    }
  }

  // 变速/刹车线及脚撑；红白山地车车架上加一条白色识别装饰。
  path([[0.42, 0.69, 0.02], [0.22, 0.58, 0.025], [0.05, 0.46, 0.024], [-0.08, 0.38, 0.025]], 0.0025, cableMat, 18);
  path([[0.42, 0.69, -0.02], [0.20, 0.58, -0.025], [0.00, 0.48, -0.025], [-0.18, 0.52, -0.025]], 0.0025, cableMat, 18);
  if (mountain) {
    tube([-0.13, 0.405, 0.023], [0.10, 0.48, 0.023], 0.0045, accent, 12);
    tube([-0.17, 0.68, 0.023], [0.17, 0.655, 0.023], 0.0045, accent, 12);
  } else {
    // 白色公路车的黑色座管与头管饰件，强调干净黑白配色。
    tube([headBottom[0], headBottom[1], 0], [headTop[0], headTop[1], 0], 0.024, black, 16);
    tube([-0.19, 0.72, 0.024], [-0.08, 0.55, 0.024], 0.004, black, 10);
  }
  tube([-0.10, 0.34, 0.08], [-0.19, 0.012, 0.15], 0.006, black, 10);
  tube([-0.19, 0.012, 0.15], [-0.14, 0.012, 0.15], 0.007, black, 8);

  return g;
}

// 前坪青石板铺装：程序化 4×4 石板纹理（板 600mm、留缝 8mm、逐块明度微差与细斑点）。
function createPaverTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const context = canvas.getContext('2d');
  const tile = 128;
  const grout = 5;
  let seed = 20261117;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 4; i += 1) {
    for (let j = 0; j < 4; j += 1) {
      const l = 52 + random() * 10 + ((i + j) % 2) * 3;
      context.fillStyle = `hsl(${200 + random() * 12}, ${4 + random() * 3}%, ${l}%)`;
      context.fillRect(i * tile, j * tile, tile, tile);
      // 石板面细斑与浅划痕
      for (let k = 0; k < 42; k += 1) {
        context.fillStyle = random() > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(20,26,30,0.06)';
        context.fillRect(i * tile + random() * tile, j * tile + random() * tile, 1 + random() * 2, 1 + random() * 2);
      }
    }
  }
  context.strokeStyle = 'rgba(38,44,48,0.85)';
  context.lineWidth = grout;
  for (let i = 0; i <= 4; i += 1) {
    context.beginPath();
    context.moveTo(i * tile, 0);
    context.lineTo(i * tile, 512);
    context.stroke();
    context.beginPath();
    context.moveTo(0, i * tile);
    context.lineTo(512, i * tile);
    context.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 8;
  return texture;
}

function createMaterials() {
  // 外墙抹灰：提高法线强度还原颗粒，叠加低频水痕污渍做旧，避免“纸面”感。
  const wall = createPBRMaterial('grey_plaster_02', {
    repeat: [4, 2], color: 0xc9c4b8, useColorMap: false, normalScale: 0.38, roughness: 0.94,
  });
  // 初始外墙固定走不透明渲染路径，避免意外进入透明排序/混合队列。
  wall.transparent = false;
  wall.opacity = 1;
  wall.alphaTest = 0;
  wall.blending = THREE.NormalBlending;
  wall.depthTest = true;
  wall.depthWrite = true;
  wall.colorWrite = true;
  // 墙体是有厚度的封闭实体，使用 FrontSide 依靠正确外法线渲染内外表面；
  // 避免 DoubleSide 将错误朝向的重叠背面也绘制出来，产生旋转视角下的轮廓穿透感。
  wall.side = THREE.FrontSide;
  wall.needsUpdate = true;
  applySurfaceDetail(wall, { grunge: 1, repeat: [3, 2] });
  const trim = createPBRMaterial('grey_plaster_02', {
    repeat: [2, 2], color: 0xf2f1e9, useColorMap: false, normalScale: 0.3, roughness: 0.82,
  });
  applySurfaceDetail(trim, { grunge: 1, repeat: [2, 2] });
  const wood = createPBRMaterial('fine_grained_wood', {
    color: 0xe4bd8d, normalScale: 0.42, roughness: 0.62,
  });
  const interiorWall = createPBRMaterial('grey_plaster_02', {
    repeat: [3, 2], color: 0xb8bebc, useColorMap: false, normalScale: 0.34, roughness: 0.96,
  });
  interiorWall.transparent = false;
  interiorWall.opacity = 1;
  interiorWall.alphaTest = 0;
  interiorWall.blending = THREE.NormalBlending;
  interiorWall.depthTest = true;
  interiorWall.depthWrite = true;
  interiorWall.colorWrite = true;
  // 内墙同样由封闭实体几何提供两侧表面，不需要双面材质。
  interiorWall.side = THREE.FrontSide;
  interiorWall.needsUpdate = true;
  applySurfaceDetail(interiorWall, { grunge: 1, repeat: [3, 2] });
  const siding = new THREE.MeshStandardMaterial({ color: 0x879ba4, roughness: 0.88 });
  applySurfaceDetail(siding, { grunge: 1, normalScale: 0.35, rough: true, repeat: [3, 3] });
  const dark = new THREE.MeshPhysicalMaterial({ color: 0x1c2930, roughness: 0.34, metalness: 0.42, clearcoat: 0.25 });
  applySurfaceDetail(dark, { normalScale: 0.12, rough: true, repeat: [2, 2] });
  const plinth = createPBRMaterial('concrete_floor_02', {
    repeat: [4, 1], color: 0x3c484e, useColorMap: false, normalScale: 0.5, roughness: 0.88,
  });
  applySurfaceDetail(plinth, { grunge: 1, repeat: [4, 1] });
  // 现浇混凝土天沟：底板、内外挡水墙与压顶统一水泥灰。
  const gutterConcrete = createPBRMaterial('concrete_floor_02', {
    repeat: [4, 1], color: 0x9aa0a2, useColorMap: false, normalScale: 0.45, roughness: 0.92,
  });
  applySurfaceDetail(gutterConcrete, { grunge: 1, repeat: [4, 1] });
  // 前坪青石板铺装：600mm 板材对缝，略带暖灰。
  const yardPaver = (() => {
    const texture = createPaverTexture();
    texture.repeat.set(27.3, 6);
    const m = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.93, metalness: 0.02 });
    applySurfaceDetail(m, { normalScale: 0.3, rough: true, repeat: [27.3, 6] });
    return m;
  })();
  // 深色步道带与收边。
  const accentStrip = new THREE.MeshStandardMaterial({ color: 0x39424a, roughness: 0.95 });
  applySurfaceDetail(accentStrip, { grunge: 1, normalScale: 0.3, rough: true, repeat: [3, 3] });
  const roof = createPBRMaterial('grey_roof_01', {
    repeat: [2.7, 1.65], color: 0x8c9da6, normalScale: 0.72, roughness: 0.94, metalness: 0.008,
  });
  // 屋面必须是实体不透明表面；不使用透明混合，避免内侧木梁/家具透过屋面显示。
  Object.assign(roof, {
    transparent: false, opacity: 1, alphaTest: 0, depthTest: true, depthWrite: true,
    colorWrite: true, blending: THREE.NormalBlending, side: THREE.DoubleSide,
  });
  roof.needsUpdate = true;
  // 青灰瓦采用更沉稳的低金属度表面；屋脊收边压暗，突出瓦片起伏与檐口轮廓。
  const roofEdge = new THREE.MeshStandardMaterial({ color: 0x34434b, roughness: 0.88, metalness: 0.035 });
  applySurfaceDetail(roofEdge, { grunge: 1, normalScale: 0.3, rough: true, repeat: [3, 2] });
  const roofFlat = new THREE.MeshStandardMaterial({ color: 0x303b41, roughness: 0.97, metalness: 0.008 });
  applySurfaceDetail(roofFlat, { grunge: 1, normalScale: 0.35, rough: true, repeat: [3, 3] });
  const interior = new THREE.MeshStandardMaterial({ color: 0x172126, roughness: 0.94 });
  applySurfaceDetail(interior, { normalScale: 0.25, rough: true, repeat: [3, 3] });
  const curtain = new THREE.MeshStandardMaterial({ color: 0xd8d4c9, roughness: 1, side: THREE.DoubleSide });
  applySurfaceDetail(curtain, { normalScale: 0.2, rough: true, repeat: [2, 2] });
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0x87a4b3, roughness: 0.03, metalness: 0.05, transparent: true, opacity: 0.62,
    transmission: 0.48, thickness: 0.035, ior: 1.5, envMapIntensity: 2.2,
    clearcoat: 1, clearcoatRoughness: 0.03, depthWrite: false,
  });
  const railingGlass = new THREE.MeshPhysicalMaterial({
    color: 0xb1cbd5, roughness: 0.025, transparent: true, opacity: 0.28,
    transmission: 0.68, thickness: 0.025, ior: 1.5, envMapIntensity: 2.2,
    clearcoat: 1, side: THREE.DoubleSide, depthWrite: false,
  });
  const brass = new THREE.MeshStandardMaterial({ color: 0xb99a68, roughness: 0.26, metalness: 0.78 });
  applySurfaceDetail(brass, { rough: true, repeat: [2, 2] });
  return {
    wall, trim, wood, interiorWall, siding, dark, plinth, gutterConcrete,
    yardPaver, accentStrip, roof, roofEdge, roofFlat, interior, curtain,
    glass, railingGlass, brass,
  };
}

function createCurtain(width, height, material) {
  const geometry = new THREE.PlaneGeometry(width, height, 20, 1);
  const positions = geometry.attributes.position;
  for (let i = 0; i < positions.count; i += 1) {
    positions.setZ(i, Math.sin((positions.getX(i) / width) * Math.PI * 12) * 0.025);
  }
  geometry.computeVertexNormals();
  return new THREE.Mesh(geometry, material);
}

// 窗：noGlass=true 时只保留窗框与横竖梃，不装玻璃（敞口窗）。
// 门窗活动状态：每片扇叶有独立目标值，父组也可一次性切换全部活动扇。
function createOpeningMotion(group, parts) {
  const readAxis = (node, axis) => {
    if (axis === 'rotationY') return node.rotation.y;
    if (axis === 'rotationX') return node.rotation.x;
    return node.position.x;
  };
  const writeAxis = (node, axis, value) => {
    if (axis === 'rotationY') node.rotation.y = value;
    else if (axis === 'rotationX') node.rotation.x = value;
    else node.position.x = value;
  };
  const states = parts.map(({ node, axis = 'rotationY', openValue }) => ({
    node,
    axis,
    closedValue: readAxis(node, axis),
    openValue,
    target: 0,
    value: 0,
  }));
  const setTarget = (index, open) => {
    const state = states[index];
    if (state) state.target = open ? 1 : 0;
  };
  const motion = {
    states,
    togglePart(index) {
      const state = states[index];
      if (state) setTarget(index, state.target < 0.5);
    },
    toggle() {
      const shouldOpen = states.some((state) => state.target < 0.5);
      states.forEach((state, index) => setTarget(index, shouldOpen));
    },
    setOpen(open) {
      states.forEach((state, index) => setTarget(index, open));
    },
    getState() {
      return states.map((state) => state.target >= 0.5);
    },
    restoreState(values) {
      if (!Array.isArray(values)) return;
      states.forEach((state, index) => {
        if (typeof values[index] !== 'boolean') return;
        state.target = values[index] ? 1 : 0;
        state.value = state.target;
        writeAxis(state.node, state.axis, state.closedValue
          + (state.openValue - state.closedValue) * state.value);
      });
    },
    update(dt) {
      let moving = false;
      const alpha = 1 - Math.exp(-Math.max(0, dt) * 10);
      for (const state of states) {
        state.value += (state.target - state.value) * alpha;
        if (Math.abs(state.target - state.value) < 0.002) state.value = state.target;
        writeAxis(state.node, state.axis, state.closedValue
          + (state.openValue - state.closedValue) * state.value);
        if (state.value !== state.target) moving = true;
      }
      return moving;
    },
  };
  states.forEach((state, index) => {
    state.node.userData.openLeafMotion = {
      toggle: () => motion.togglePart(index),
      setOpen: (open) => setTarget(index, open),
    };
  });
  group.userData.openingMotion = motion;
  return motion;
}

function createWindow(materials, {
  width, height, code = '', curtains = false, columns = 2, rows = 1,
  transom = true, bottomTransom = false, largeCenter = false, noGlass = false,
}) {
  const group = new THREE.Group();
  const frame = 0.065;
  const depth = 0.115;
  const frameMat = materials.dark;
  const panes = [];
  const activeCells = [];
  const xEdges = largeCenter
    ? [-width / 2 + frame, -width / 2 + width * 0.24, -width / 2 + width * 0.76, width / 2 - frame]
    : Array.from({ length: columns + 1 }, (_, i) => -width / 2 + frame + (width - frame * 2) * i / columns);
  const yEdges = [-height / 2 + frame, height / 2 - frame];

  if (largeCenter) {
    yEdges.splice(1, 0, -height / 2 + height * 0.23, -height / 2 + height * 0.77);
  } else {
    for (let i = 1; i < rows; i += 1) {
      yEdges.splice(yEdges.length - 1, 0, -height / 2 + (height - frame * 2) * i / rows);
    }
    if (transom) {
      const transomY = height / 2 - Math.min(0.6, height * 0.28);
      if (transomY > yEdges[0] + 0.12 && transomY < yEdges[yEdges.length - 1] - 0.12) yEdges.push(transomY);
    }
    if (bottomTransom) {
      const bottomY = -height / 2 + Math.min(0.55, height * 0.22);
      if (bottomY > yEdges[0] + 0.12 && bottomY < yEdges[yEdges.length - 1] - 0.12) yEdges.push(bottomY);
    }
    yEdges.sort((a, b) => a - b);
  }

  // 固定外框与竖向/横向分格压条。
  group.add(box(width, frame, depth, frameMat, 0, height / 2 - frame / 2, 0.06));
  group.add(box(width, frame, depth, frameMat, 0, -height / 2 + frame / 2, 0.06));
  group.add(box(frame, height, depth, frameMat, -width / 2 + frame / 2, 0, 0.06));
  group.add(box(frame, height, depth, frameMat, width / 2 - frame / 2, 0, 0.06));
  for (let i = 1; i < xEdges.length - 1; i += 1) {
    group.add(box(0.042, height - frame * 2, depth, frameMat, xEdges[i], 0, 0.065));
  }
  for (let i = 1; i < yEdges.length - 1; i += 1) {
    group.add(box(width - frame * 2, 0.042, depth, frameMat, 0, yEdges[i], 0.065));
  }

  // 选择高度中心所在的中间行作为活动扇所在行。
  let activeRow = 0;
  let activeRowDistance = Infinity;
  for (let row = 0; row < yEdges.length - 1; row += 1) {
    const centerY = (yEdges[row] + yEdges[row + 1]) / 2;
    if (Math.abs(centerY) < activeRowDistance) {
      activeRowDistance = Math.abs(centerY);
      activeRow = row;
    }
  }

  for (let row = 0; row < yEdges.length - 1; row += 1) {
    for (let col = 0; col < xEdges.length - 1; col += 1) {
      const left = xEdges[col];
      const right = xEdges[col + 1];
      const bottom = yEdges[row];
      const top = yEdges[row + 1];
      const cellWidth = right - left;
      const cellHeight = top - bottom;
      const centerX = (left + right) / 2;
      const centerY = (bottom + top) / 2;
      const isActive = !noGlass && row === activeRow
        && (largeCenter ? col !== 1 : true);

      if (isActive) {
        const horizontalSlider = ['C2127', 'C3027', 'C2124', 'C3024', 'C1818', 'C1821'].includes(code);
        const hingeX = col === 0 ? left : right;
        const inwardSign = col === 0 ? 1 : -1;
        const pivot = new THREE.Group();
        const sash = new THREE.Group();
        if (horizontalSlider) {
          // C2127 / C3027 / C2124 / C3024 / C1818 / C1821 为左右平移窗；活动扇沿独立轨道滑移。
          const slideDirection = col === 0 ? 1 : -1;
          const closedX = centerX;
          pivot.position.set(0, centerY, largeCenter ? -0.018 : (col === 0 ? 0.073 : 0.037));
          sash.position.x = closedX;
          pivot.add(sash);
          activeCells.push({ node: sash, axis: 'positionX', openValue: closedX + slideDirection * cellWidth });
        } else {
          // 其它规格仍按原设计绕外侧立边平开。
          pivot.position.set(hingeX, centerY, 0.055);
          sash.position.x = inwardSign * cellWidth / 2;
          pivot.add(sash);
          activeCells.push({ node: pivot, axis: 'rotationY', openValue: inwardSign * 1.02 });
        }

        const sashGlass = new THREE.Mesh(
          new THREE.PlaneGeometry(Math.max(0.04, cellWidth - 0.065), Math.max(0.04, cellHeight - 0.065)),
          materials.glass,
        );
        sashGlass.position.z = 0.022;
        sashGlass.castShadow = false;
        sash.add(sashGlass);

        const sashRail = 0.032;
        sash.add(box(cellWidth - 0.018, sashRail, 0.07, frameMat, 0, cellHeight / 2 - sashRail / 2, 0.035));
        sash.add(box(cellWidth - 0.018, sashRail, 0.07, frameMat, 0, -cellHeight / 2 + sashRail / 2, 0.035));
        sash.add(box(sashRail, cellHeight - 0.018, 0.07, frameMat, -cellWidth / 2 + sashRail / 2, 0, 0.035));
        sash.add(box(sashRail, cellHeight - 0.018, 0.07, frameMat, cellWidth / 2 - sashRail / 2, 0, 0.035));
        const latch = new THREE.Mesh(
          new THREE.CylinderGeometry(0.008, 0.008, 0.045, 12),
          materials.brass,
        );
        latch.rotation.x = Math.PI / 2;
        latch.position.set(-inwardSign * (cellWidth / 2 - 0.045), 0, 0.075);
        sash.add(latch);

        group.add(pivot);
      } else if (!noGlass) {
        const pane = new THREE.Mesh(
          new THREE.PlaneGeometry(Math.max(0.04, cellWidth - 0.055), Math.max(0.04, cellHeight - 0.055)),
          materials.glass,
        );
        pane.position.set(centerX, centerY, 0.025);
        pane.castShadow = false;
        group.add(pane);
      }
    }
  }

  group.add(box(width + 0.16, 0.065, 0.24, frameMat, 0, -height / 2 - 0.055, 0.07));
  if (curtains) {
    const curtainWidth = width * 0.22;
    const left = createCurtain(curtainWidth, height - 0.15, materials.curtain);
    left.position.set(-width / 2 + curtainWidth / 2 + 0.06, 0, -0.035);
    group.add(left);
    const right = createCurtain(curtainWidth, height - 0.15, materials.curtain);
    right.position.set(width / 2 - curtainWidth / 2 - 0.06, 0, -0.035);
    group.add(right);
  }

  if (activeCells.length) createOpeningMotion(group, activeCells);
  return group;
}

function createLouver(materials, width, height) {
  const group = new THREE.Group();
  group.add(box(width, height, 0.045, materials.dark, 0, 0, 0));
  const slats = Math.max(5, Math.round(height / 0.13));
  const motionParts = [];
  for (let i = 0; i < slats; i += 1) {
    const y = -height / 2 + (i + 0.5) * height / slats;
    const pivot = new THREE.Group();
    pivot.position.set(0, y, 0.055);
    pivot.add(box(width - 0.1, 0.035, 0.075, materials.roofEdge, 0, 0, 0));
    group.add(pivot);
    motionParts.push({ node: pivot, axis: 'rotationX', openValue: -0.48 });
  }
  createOpeningMotion(group, motionParts);
  return group;
}

function createHingedDoorLeaf(group, {
  hingeX, centerOffset, width, height, depth = 0.075, openAngle = 1.12,
  material, materials, glass = false, panelStyle = 'plain',
}) {
  const pivot = new THREE.Group();
  pivot.position.set(hingeX, 0, 0.045);
  const leaf = new THREE.Group();
  leaf.position.x = centerOffset;
  pivot.add(leaf);

  const leafW = width;
  const leafH = height;
  if (panelStyle !== 'raised') {
    leaf.add(box(leafW, leafH, depth, material, 0, 0, 0));
  }
  if (panelStyle === 'raised') {
    const doorIvory = new THREE.MeshStandardMaterial({ color: 0xeee5d6, roughness: 0.34 });
    const doorShade = new THREE.MeshStandardMaterial({ color: 0xd6c7b4, roughness: 0.42 });
    const doorGilt = new THREE.MeshStandardMaterial({ color: 0xb99a62, roughness: 0.26, metalness: 0.78 });
    leaf.add(box(leafW, leafH, depth, doorIvory, 0, 0, 0));
    // 上下两组古典浮雕框板，门扇不再使用整片棕色平板。
    for (const [cy, pw, ph] of [[leafH * 0.22, leafW * 0.68, leafH * 0.34], [-leafH * 0.27, leafW * 0.68, leafH * 0.42]]) {
      leaf.add(box(pw, ph, 0.018, doorShade, 0, cy, depth / 2 + 0.012));
      leaf.add(box(pw - 0.055, ph - 0.055, 0.012, doorIvory, 0, cy, depth / 2 + 0.024));
      for (const sy of [-1, 1]) {
        leaf.add(box(pw - 0.06, 0.009, 0.008, doorGilt, 0, cy + sy * (ph / 2 - 0.025), depth / 2 + 0.033));
      }
    }
    leaf.add(box(leafW - 0.08, 0.018, 0.012, doorGilt, 0, -leafH * 0.49 + 0.04, depth / 2 + 0.025));
  }
  if (glass) {
    const pane = new THREE.Mesh(
      new THREE.PlaneGeometry(Math.max(0.05, leafW - 0.16), leafH * 0.56),
      materials.glass,
    );
    pane.position.set(0, leafH * 0.13, depth / 2 + 0.014);
    pane.castShadow = false;
    leaf.add(pane);
    leaf.add(box(leafW - 0.12, 0.035, 0.025, materials.wood, 0, leafH * 0.13, depth / 2 + 0.03));
  }
  const freeEdge = centerOffset > 0 ? 1 : -1;
  const handle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.009, 0.009, 0.18, 12),
    materials.brass,
  );
  handle.rotation.x = Math.PI / 2;
  handle.position.set(freeEdge * (leafW / 2 - 0.065), -0.025, depth / 2 + 0.035);
  leaf.add(handle);

  group.add(pivot);
  return { node: pivot, axis: 'rotationY', openValue: Math.sign(openAngle) * Math.abs(openAngle) };
}

function createEntryDoor(materials, width, height) {
  const group = new THREE.Group();
  const jamb = 0.065;
  group.add(box(width + 0.12, jamb, 0.15, materials.dark, 0, height / 2 - jamb / 2, -0.02));
  group.add(box(jamb, height, 0.15, materials.dark, -width / 2 + jamb / 2, 0, -0.02));
  group.add(box(jamb, height, 0.15, materials.dark, width / 2 - jamb / 2, 0, -0.02));

  const leafWidth = (width - jamb * 2 - 0.025) / 2;
  const leafHeight = height - 0.12;
  const motionParts = [
    createHingedDoorLeaf(group, {
      hingeX: -width / 2 + jamb,
      centerOffset: leafWidth / 2,
      width: leafWidth,
      height: leafHeight,
      material: new THREE.MeshStandardMaterial({ color: 0xeee5d6, roughness: 0.34 }),
      materials,
      glass: true,
      panelStyle: 'raised',
      openAngle: -1.12,
    }),
    createHingedDoorLeaf(group, {
      hingeX: width / 2 - jamb,
      centerOffset: -leafWidth / 2,
      width: leafWidth,
      height: leafHeight,
      material: new THREE.MeshStandardMaterial({ color: 0xeee5d6, roughness: 0.34 }),
      materials,
      glass: true,
      panelStyle: 'raised',
      openAngle: 1.12,
    }),
  ];
  createOpeningMotion(group, motionParts);
  return group;
}

function createInteriorDoor(materials, width, height) {
  const group = new THREE.Group();
  const jamb = 0.055;
  const leafWidth = width - jamb * 2 - 0.018;
  group.add(box(width + 0.04, jamb, 0.115, materials.dark, 0, height / 2 - jamb / 2, -0.015));
  group.add(box(jamb, height, 0.115, materials.dark, -width / 2 + jamb / 2, 0, -0.015));
  group.add(box(jamb, height, 0.115, materials.dark, width / 2 - jamb / 2, 0, -0.015));
  const part = createHingedDoorLeaf(group, {
    hingeX: -width / 2 + jamb,
    centerOffset: leafWidth / 2,
    width: leafWidth,
    height: height - 0.06,
    material: new THREE.MeshStandardMaterial({ color: 0xeee5d6, roughness: 0.34 }),
    materials,
    panelStyle: 'raised',
    openAngle: -1.1,
  });
  createOpeningMotion(group, [part]);
  return group;
}

function createSlidingDoor(materials, width, height) {
  const group = new THREE.Group();
  const frame = 0.06;
  const panelWidth = width / 2;
  group.add(box(width, frame, 0.1, materials.dark, 0, height / 2 - frame / 2, 0.04));
  group.add(box(width, frame, 0.1, materials.dark, 0, -height / 2 + frame / 2, 0.04));
  group.add(box(frame, height, 0.1, materials.dark, -width / 2 + frame / 2, 0, 0.04));
  group.add(box(frame, height, 0.1, materials.dark, width / 2 - frame / 2, 0, 0.04));

  const motionParts = [];
  for (const side of [-1, 1]) {
    const panel = new THREE.Group();
    const centerX = side * panelWidth / 2;
    panel.position.set(centerX, 0, 0.045);
    const glass = new THREE.Mesh(
      new THREE.PlaneGeometry(panelWidth - frame * 2, height - frame * 2),
      materials.glass,
    );
    glass.position.z = 0.025;
    glass.castShadow = false;
    panel.add(glass);
    panel.add(box(panelWidth, frame, 0.07, materials.dark, 0, height / 2 - frame / 2, 0.04));
    panel.add(box(panelWidth, frame, 0.07, materials.dark, 0, -height / 2 + frame / 2, 0.04));
    panel.add(box(frame, height, 0.07, materials.dark, -panelWidth / 2 + frame / 2, 0, 0.04));
    panel.add(box(frame, height, 0.07, materials.dark, panelWidth / 2 - frame / 2, 0, 0.04));
    group.add(panel);
    // 两扇门均向中间滑动：左扇向右进入右侧，右扇向左进入左侧。
    // openValue 是门扇的最终局部坐标，不是移动增量；两扇互换位置，限制在门洞宽度内。
    motionParts.push({ node: panel, axis: 'positionX', openValue: -side * panelWidth / 2 });
  }
  createOpeningMotion(group, motionParts);
  return group;
}

function createGlassDoor(materials, width, height) {
  const group = new THREE.Group();
  const jamb = 0.06;
  const leafWidth = width - jamb * 2 - 0.02;
  group.add(box(width + 0.04, jamb, 0.12, materials.dark, 0, height / 2 - jamb / 2, 0.03));
  group.add(box(width + 0.04, jamb, 0.12, materials.dark, 0, -height / 2 + jamb / 2, 0.03));
  group.add(box(jamb, height, 0.12, materials.dark, -width / 2 + jamb / 2, 0, 0.03));
  group.add(box(jamb, height, 0.12, materials.dark, width / 2 - jamb / 2, 0, 0.03));
  const part = createHingedDoorLeaf(group, {
    hingeX: -width / 2 + jamb,
    centerOffset: leafWidth / 2,
    width: leafWidth,
    height: height - jamb * 2,
    depth: 0.06,
    material: materials.dark,
    materials,
    glass: true,
    openAngle: -1.1,
  });
  createOpeningMotion(group, [part]);
  return group;
}

// 防盗保温门：固定钢门框，整板门扇绕侧边铰链开合。
function createSecurityDoor(materials, width, height) {
  const group = new THREE.Group();
  const jamb = 0.06;
  const leafWidth = width - jamb * 2 - 0.012;
  const leafHeight = height - jamb - 0.02;
  group.add(box(width, jamb, 0.16, materials.dark, 0, height / 2 - jamb / 2, -0.06));
  group.add(box(jamb, height, 0.16, materials.dark, -width / 2 + jamb / 2, 0, -0.06));
  group.add(box(jamb, height, 0.16, materials.dark, width / 2 - jamb / 2, 0, -0.06));
  group.add(box(width, 0.02, 0.16, materials.metal, 0, -height / 2 + 0.01, -0.06));

  const leafPivot = new THREE.Group();
  const hingeX = -width / 2 + jamb;
  leafPivot.position.set(hingeX, -jamb / 2 + 0.005, -0.025);
  const leaf = new THREE.Group();
  leaf.position.x = leafWidth / 2;
  leafPivot.add(leaf);
  leaf.add(box(leafWidth, leafHeight, 0.07, materials.dark, 0, 0, 0));
  for (const dy of [-0.22, 0.22]) {
    leaf.add(box(leafWidth - 0.18, 0.025, 0.075, materials.metal, 0, dy * height, 0));
  }
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.18, 12), materials.metal);
  handle.rotation.x = Math.PI / 2;
  handle.position.set(leafWidth / 2 - 0.10, -0.05, 0.055);
  leaf.add(handle);
  group.add(leafPivot);
  createOpeningMotion(group, [{ node: leafPivot, axis: 'rotationY', openValue: -1.12 }]);
  return group;
}

// 双扇保温防盗门：门框固定，两扇独立转轴。
function createInsulatedDoor(materials, width, height) {
  const group = new THREE.Group();
  const jamb = 0.075;
  group.add(box(width, jamb, 0.17, materials.dark, 0, height / 2 - jamb / 2, -0.06));
  group.add(box(jamb, height, 0.17, materials.dark, -width / 2 + jamb / 2, 0, -0.06));
  group.add(box(jamb, height, 0.17, materials.dark, width / 2 - jamb / 2, 0, -0.06));
  group.add(box(width - jamb * 2, 0.025, 0.2, materials.metal, 0, -height / 2 + 0.0125, -0.05));

  const leafWidth = (width - jamb * 2 - 0.012) / 2;
  const leafHeight = height - jamb - 0.02;
  const motionParts = [];
  for (const side of [-1, 1]) {
    const hingeX = side < 0 ? -width / 2 + jamb : width / 2 - jamb;
    const centerOffset = side < 0 ? leafWidth / 2 : -leafWidth / 2;
    const pivot = new THREE.Group();
    pivot.position.set(hingeX, -jamb / 2 + 0.005, -0.035);
    const leaf = new THREE.Group();
    leaf.position.x = centerOffset;
    pivot.add(leaf);
    leaf.add(box(leafWidth, leafHeight, 0.09, materials.dark, 0, 0, 0));
    for (const dy of [-0.22, 0.22]) {
      leaf.add(box(leafWidth - 0.14, 0.03, 0.095, materials.metal, 0, dy * leafHeight / 2, 0.012));
    }
    leaf.add(box(leafWidth - 0.06, 0.18, 0.095, materials.metal, 0, -leafHeight / 2 + 0.1, 0.012));
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.22, 12), materials.metal);
    handle.rotation.x = Math.PI / 2;
    handle.position.set(-side * (leafWidth / 2 - 0.085), -0.05, 0.06);
    leaf.add(handle);
    group.add(pivot);
    motionParts.push({ node: pivot, axis: 'rotationY', openValue: side < 0 ? -1.1 : 1.1 });
  }
  createOpeningMotion(group, motionParts);
  return group;
}

// 门窗详情面板：每樘门/窗（含百叶、窗框）独立打标，名称由楼层 + 房间 + 类型编号构成，重复时自动加序号。
const OPENING_TAGS = {
  entry: { type: '入户门', material: '钢制门樘 / 木饰门扇 / 玻璃' },
  insulated: { type: '保温防盗门', material: '钢制门樘 / 保温门扇' },
  securitydoor: { type: '防盗门', material: '钢制门樘 / 保温门扇' },
  door: { type: '门', material: '木饰面门扇' },
  glassdoor: { type: '玻璃门', material: '金属框 / 落地玻璃' },
  slider: { type: '推拉门', material: '金属框 / 玻璃推拉扇' },
  vent: { type: '百叶窗', material: '深色金属百叶' },
  frame: { type: '窗框', material: '深色金属窗框（无玻璃）' },
};
function floorLabel(baseY) {
  if (baseY === 0) return '一层';
  if (Math.abs(baseY - FLOOR_2) < 0.01) return '二层';
  if (Math.abs(baseY - EAVE) < 0.01) return '阁楼';
  return '建筑';
}
function registerFacadeOpening(feature, opening, meta, counts) {
  const spec = OPENING_TAGS[opening.kind] || { type: '窗', material: '深色金属窗框 / 中空玻璃' };
  const code = opening.code && opening.code !== '洞口' ? opening.code : '';
  const room = opening.room || meta.room;  // opening 级 override 优先
  const key = `${spec.type}:${code}`;
  const seq = (counts.get(key) || 0) + 1;
  counts.set(key, seq);
  const width = Math.round(opening.width * 1000);
  const height = Math.round(opening.height * 1000);
  const sill = Math.round((opening.bottom || 0) * 1000);
  const name = `${meta.floor} · ${room} · ${spec.type}${code ? ` ${code}` : ''}${seq > 1 ? `（${seq}）` : ''}`;
  registerBuildingPiece(feature, {
    category: 'opening',
    name,
    room,
    floor: meta.floor,
    material: spec.material,
    desc: `${code ? `图纸编号 ${code}，` : ''}洞口净宽 ${width}mm × 净高 ${height}mm，窗台/门槛高 ${sill}mm。${feature.userData.openingMotion ? ' 点击活动扇可开合；固定玻璃/门框可切换整樘开合。' : ''}`,
  });
}

function createFacade(materials, options) {
  const {
    length, baseY, height, thickness = 0.24, openings = [], material = materials.wall, meta = null,
  } = options;
  const typeCounts = new Map();
  const tagMeta = meta || { floor: floorLabel(baseY), room: '屋面山墙' };
  const group = new THREE.Group();
  const sorted = [...openings].sort((a, b) => a.u - b.u);
  // 洞口来自施工图数据：遇到越界、零尺寸或互相重叠时不生成该洞口，
  // 保留墙体为实体并给出定位信息，避免负宽度墙段和意外穿孔。
  const validOpenings = [];
  let previousRight = -length / 2;
  for (const opening of sorted) {
    const left = opening.u - opening.width / 2;
    const right = opening.u + opening.width / 2;
    const bottom = opening.bottom || 0;
    const top = bottom + opening.height;
    // 允许负窗台（如跨层楼梯间通高窗），但洞口上沿必须落在本片墙体高度内。
    const valid = Number.isFinite(left) && Number.isFinite(right)
      && Number.isFinite(bottom) && Number.isFinite(top)
      && Number.isFinite(opening.height) && opening.width > 0 && opening.height > 0
      && top <= height + 1e-6
      && left >= -length / 2 - 1e-6 && right <= length / 2 + 1e-6
      && left >= previousRight - 1e-6;
    if (!valid) {
      console.warn('[house] Invalid or overlapping wall opening skipped:', {
        wall: tagMeta.wallId || tagMeta.room, opening,
      });
      continue;
    }
    validOpenings.push(opening);
    previousRight = right;
  }
  const continuousFinishWall = meta?.wallId === 'E3' || meta?.wallId === 'F2-SE';
  if (continuousFinishWall) {
    const wallShape = new THREE.Shape();
    wallShape.moveTo(-length / 2, 0);
    wallShape.lineTo(length / 2, 0);
    wallShape.lineTo(length / 2, height);
    wallShape.lineTo(-length / 2, height);
    wallShape.closePath();
    for (const opening of validOpenings) {
      const left = opening.u - opening.width / 2;
      const right = opening.u + opening.width / 2;
      const bottom = opening.bottom || 0;
      const top = bottom + opening.height;
      const hole = new THREE.Path();
      hole.moveTo(left, bottom);
      hole.lineTo(right, bottom);
      hole.lineTo(right, top);
      hole.lineTo(left, top);
      hole.closePath();
      wallShape.holes.push(hole);
    }
    const wallGeometry = new THREE.ExtrudeGeometry(wallShape, {
      depth: thickness,
      bevelEnabled: false,
      curveSegments: 12,
    });
    wallGeometry.translate(0, 0, -thickness / 2);
    wallGeometry.computeVertexNormals();
    const continuousWall = new THREE.Mesh(wallGeometry, material);
    continuousWall.castShadow = true;
    continuousWall.receiveShadow = true;
    group.add(continuousWall);
  }

  let cursor = -length / 2;
  for (const opening of validOpenings) {
    const left = opening.u - opening.width / 2;
    const right = opening.u + opening.width / 2;
    if (!continuousFinishWall && left > cursor) {
      group.add(box(left - cursor, height, thickness, material, (cursor + left) / 2, height / 2, 0));
    }
    const bottom = opening.bottom || 0;
    const top = bottom + opening.height;
    if (!continuousFinishWall && bottom > 0) group.add(box(opening.width, bottom, thickness, material, opening.u, bottom / 2, 0));
    if (!continuousFinishWall && top < height) group.add(box(opening.width, height - top, thickness, material, opening.u, top + (height - top) / 2, 0));
    let feature;
    if (opening.kind === 'opening') feature = null;
    else if (opening.kind === 'vent') feature = createLouver(materials, opening.width, opening.height);
    else if (opening.kind === 'entry') feature = createEntryDoor(materials, opening.width, opening.height);
    else if (opening.kind === 'insulated') feature = createInsulatedDoor(materials, opening.width, opening.height);
    else if (opening.kind === 'slider') feature = createSlidingDoor(materials, opening.width, opening.height);
    else if (opening.kind === 'door') feature = createInteriorDoor(materials, opening.width, opening.height);
    else if (opening.kind === 'glassdoor') feature = createGlassDoor(materials, opening.width, opening.height);
    else if (opening.kind === 'securitydoor') feature = createSecurityDoor(materials, opening.width, opening.height);
    else if (opening.kind === 'frame') feature = createWindow(materials, { ...opening, noGlass: true });
    else feature = createWindow(materials, opening);
    if (feature) {
      // 门窗模型内部已在局部 +Z 方向建有窗框/压条（中心约 +60mm）。
      // 不再叠加半墙厚度偏移，否则整套门窗会悬在墙外，斜视时容易与相邻白墙重叠，
      // 看起来像门窗轮廓透过墙体。将框体锚定在墙厚内，外缘最多比墙面突出约 10mm。
      const featureFaceOffset = Math.min(0.0125, thickness / 2 - 0.1075);
      feature.position.set(opening.u, bottom + opening.height / 2, featureFaceOffset);
      group.add(feature);
      registerFacadeOpening(feature, opening, tagMeta, typeCounts);
    }
    cursor = right;
  }
  if (!continuousFinishWall && cursor < length / 2) {
    group.add(box(length / 2 - cursor, height, thickness, material, (cursor + length / 2) / 2, height / 2, 0));
  }
  group.userData.facadeInfo = { length, height, thickness, openings: validOpenings };
  for (const child of group.children) {
    if (child.isMesh && child.material === material) child.userData.facade = group;
  }
  group.position.y = baseY;
  return group;
}

function facadeX(materials, group, x1, x2, planZ, baseY, height, openings = [], back = false, material, thickness = WALL_T, meta = null) {
  const length = x2 - x1;
  const center = (x1 + x2) / 2;
  const mapped = openings.map((opening) => ({
    ...opening,
    u: (back ? x2 - opening.x : opening.x - x1) - length / 2,
  }));
  const facade = createFacade(materials, { length, baseY, height, openings: mapped, material, thickness, meta });
  facade.position.set(center, baseY, Z(planZ));
  facade.rotation.y = back ? Math.PI : 0;
  group.add(facade);
  const wallFloor = meta?.floor || floorLabel(baseY);
  const wallOrient = meta?.orient || (planZ > u(1000) ? '北墙' : '南墙');
  registerBuildingPiece(facade, {
    category: 'wall',
    name: meta?.tagName || (wallFloor + ' · 墙 · ' + wallOrient + '（x' + x1.toFixed(2) + '~' + x2.toFixed(2) + ' / z' + planZ.toFixed(2) + '）'),
    room: meta?.room || '墙体',
    floor: wallFloor,
    material: meta?.exterior ? '外墙涂料 / 石材' : '内墙涂料 / 混凝土',
    desc: meta
      ? (meta.floor || '') + (meta.orient || '') + '：' + (meta.room || '') + '（' + (meta.wallId || '') + '），长 ' + length.toFixed(2) + 'm × 高 ' + height.toFixed(2) + 'm × 厚 ' + thickness.toFixed(3) + 'm。'
      : wallFloor + wallOrient + '墙体，长 ' + length.toFixed(2) + 'm × 高 ' + height.toFixed(2) + 'm × 厚 ' + thickness.toFixed(3) + 'm。',
  });
  return facade;
}

function facadeZ(materials, group, x, z1, z2, baseY, height, openings = [], right = true, material, thickness = WALL_T, meta = null) {
  const length = z2 - z1;
  const center = (z1 + z2) / 2;
  const mapped = openings.map((opening) => ({
    ...opening,
    u: right ? opening.z - z1 - length / 2 : length / 2 - (opening.z - z1),
  }));
  const facade = createFacade(materials, { length, baseY, height, openings: mapped, material, thickness, meta });
  facade.position.set(x, baseY, Z(center));
  facade.rotation.y = right ? Math.PI / 2 : -Math.PI / 2;
  group.add(facade);
  const wallFloor = meta?.floor || floorLabel(baseY);
  const wallOrient = meta?.orient || (x > u(900) ? '东墙' : '西墙');
  registerBuildingPiece(facade, {
    category: 'wall',
    name: meta?.tagName || (wallFloor + ' · 墙 · ' + wallOrient + '（x' + x.toFixed(2) + ' / z' + z1.toFixed(2) + '~' + z2.toFixed(2) + '）'),
    room: meta?.room || '墙体',
    floor: wallFloor,
    material: meta?.exterior ? '外墙涂料 / 石材' : '内墙涂料 / 混凝土',
    desc: meta
      ? (meta.floor || '') + (meta.orient || '') + '：' + (meta.room || '') + '（' + (meta.wallId || '') + '），长 ' + length.toFixed(2) + 'm × 高 ' + height.toFixed(2) + 'm × 厚 ' + thickness.toFixed(3) + 'm。'
      : wallFloor + wallOrient + '墙体，长 ' + length.toFixed(2) + 'm × 高 ' + height.toFixed(2) + 'm × 厚 ' + thickness.toFixed(3) + 'm。',
  });
  return facade;
}

// 咖啡色丹霞石（色卡 28506，75×285mm）：一层东墙室外面顶部装饰带专用材质。
function createDanxiaStoneMaterial() {
  const loader = new THREE.TextureLoader();
  const load = (channel, srgb = false) => {
    const texture = loader.load(`/textures/cladding/28506_${channel}.jpg`);
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(1 / 0.285, 1 / 0.075); // 按真实米制 UV 铺贴
    texture.anisotropy = 8;
    if (srgb) texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  };
  return new THREE.MeshStandardMaterial({
    map: load('color', true),
    normalMap: load('normal'),
    normalScale: new THREE.Vector2(0.42, 0.42),
    roughnessMap: load('roughness'),
    roughness: 0.88,
    metalness: 0.02,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
}

// 在立面室外面贴一条水平石带：bandTop/bandBottom 为相对墙底（baseY）的局部标高。
function addWallStoneBand(facade, bandTop, bandBottom) {
  const { length, thickness } = facade.userData.facadeInfo;
  const bandH = bandTop - bandBottom;
  const bandY = (bandTop + bandBottom) / 2;
  const geometry = new THREE.PlaneGeometry(length, bandH);
  const pos = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  for (let i = 0; i < uv.count; i += 1) uv.setXY(i, pos.getX(i), pos.getY(i));
  geometry.translate(0, bandY, 0);
  const mesh = new THREE.Mesh(geometry, createDanxiaStoneMaterial());
  mesh.position.z = thickness / 2 + 0.012;
  mesh.castShadow = false;
  mesh.receiveShadow = true;
  mesh.name = 'StoneBand_28506';
  facade.add(mesh);
}

function addSidingX(group, materials, x1, x2, planZ, baseY, height, back = false) {
  for (let y = 0.42; y < height; y += 0.43) {
    group.add(box(x2 - x1, 0.018, 0.022, materials.siding, (x1 + x2) / 2, baseY + y, Z(planZ) + (back ? -0.135 : 0.135)));
  }
}

function addSidingZ(group, materials, x, z1, z2, baseY, height, right = true) {
  for (let y = 0.42; y < height; y += 0.43) {
    group.add(box(0.022, 0.018, z2 - z1, materials.siding, x + (right ? 0.135 : -0.135), baseY + y, Z((z1 + z2) / 2)));
  }
}

function openingKind(code) {
  if (code.startsWith('洞口') || code.startsWith('柜口')) return 'opening';
  if (code === 'M3027') return 'slider';
  if (code.startsWith('FDM')) return 'entry';
  if (code.startsWith('M')) return 'door';
  return undefined;
}

function toFacadeOpening(opening) {
  const width = opening.to - opening.from;
  const center = (opening.from + opening.to) / 2;
  return {
    u: center,
    x: center,
    z: center,
    code: opening.code,
    width,
    bottom: opening.sill,
    height: opening.head - opening.sill,
    kind: opening.kind || openingKind(opening.code),
    room: opening.room,  // opening 级 room override，可覆盖 meta.room
    columns: width > u(170) ? 2 : 1,
    largeCenter: width >= u(290),
    curtains: width >= u(140),
    bottomTransom: opening.sill >= u(90),
  };
}

// 按 schedule.js 的实测墙表生成墙体与洞口
function buildWall(group, materials, wall, baseY, height, material, exterior = false) {
  const openings = wall.openings.map(toFacadeOpening);
  // 推断方位（dir='x' → 南/北墙，dir='z' → 东/西墙）
  const isNorthSouth = wall.dir === 'x';
  // 一层外墙 z 范围：0~14.44；F 线屋脊墙 z=9.22 以北为北墙，以南为南墙
  // 对于 dir='x'（沿 x 轴延伸的墙），at 越大越靠北
  // 对于 dir='z'（沿 z 轴延伸的墙），at 越大越靠东
  const zOriginForF = u(922); // F 线参考（一层屋脊）
  let orient = '';
  if (isNorthSouth) {
    orient = wall.at > zOriginForF ? '北墙' : '南墙';
  } else {
    orient = wall.at > u(900) ? '东墙' : '西墙';
  }
  const floor = floorLabel(baseY);
  const room = WALL_ROOMS[wall.id] || '屋面山墙';
  // 外墙面板名格式：室外 + 楼层 + 方位 + 房间；内墙：直接房间名
  const tagName = exterior
    ? `室外${floor} · ${orient} · ${room}`
    : `${floor} · ${room}（${wall.id}）`;
  const meta = { floor, room, wallId: wall.id, orient, tagName, exterior };
  const from = Math.min(wall.from, wall.to);
  const to = Math.max(wall.from, wall.to);
  let facade;
  if (wall.dir === 'x') {
    facade = facadeX(materials, group, from, to, wall.at, baseY, height, openings, wall.at > u(1000), material, wall.t, meta);
  } else {
    // 个别位于建筑西翼、但实际为房间东侧边界的外墙：外侧明确朝 +X。
    // 其余南北向外墙仍按建筑东/西端默认规则判定。
    const exteriorOnPositiveX = wall.exteriorSide === 'positiveX'
      ? true
      : wall.exteriorSide === 'negativeX'
        ? false
        : wall.at > u(1500);
    facade = facadeZ(materials, group, wall.at, from, to, baseY, height, openings, exteriorOnPositiveX, material, wall.t, meta);
  }
  // 一层东墙（E6，x17920）室外面：标高 3.750 起向下 200mm 铺贴咖啡色丹霞石（28506）。
  if (exterior && wall.id === 'E6') addWallStoneBand(facade, FLOOR_2, FLOOR_2 - 0.20);
}

function buildWalls(group, materials, walls, baseY, height, exterior) {
  for (const wall of walls) {
    buildWall(group, materials, wall, baseY, height, exterior ? materials.wall : materials.interiorWall, exterior);
  }
}

function roofPanel(vertices, material) {
  const geometry = new THREE.BufferGeometry();
  const positions = vertices.flatMap(([x, y, z]) => [x, y, Z(z)]);
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(vertices.length === 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]);
  // 所有屋面片统一使用建筑世界平面坐标投影 UV。
  // 不再按每块几何的 flatX/flatZ 单独切换投影，避免相邻屋面片纹理尺度、
  // 方向和颜色采样重置，旋转观察时出现一块一块的拼贴感。
  const uvs = vertices.flatMap(([x, , z]) => [x / 19.2, z / 6]);
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.computeVertexNormals();
  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function createPlinth(group, materials) {
  // 门前台基按四色标注组织：
  // ① 蓝框高坪与大门同取 ±0.000，沿门廊及客厅南墙连成片；
  // ② 红框为两级台阶（踏面各 450），加高前坪共三级标高，黄框坡道区断开；
  // ③ 黄框为 1.5m 宽无障碍坡道，z1100→2000 与三级台阶同长对齐，由 -0.450 接入高坪；
  // ④ 低处前坪保留青石铺装，四个绿框新增低矮花池，原外侧花坛位置不变。
  const baseY = -0.45;
  const cap = 0.02;
  const surface = materials.trim;
  const slab = (x1, x2, z1, z2, top, capMat = surface) => {
    const width = x2 - x1;
    const depth = z2 - z1;
    const cx = (x1 + x2) / 2;
    const cz = Z((z1 + z2) / 2);
    group.add(box(width, Math.max(top - baseY - cap, 0.02), depth, materials.plinth,
      cx, (top - cap + baseY) / 2, cz));
    group.add(box(width, cap, depth, capMat, cx, top - cap / 2, cz));
  };
  // 高坪沿建筑南墙收边并向外（朝门外）拓展 1m，南缘自 z200 推至 z100，
  // 既与 FDM1833 大门齐平，也不覆盖东侧客厅地面。
  slab(u(800), u(1300), u(100), u(442), 0);
  slab(u(1300), u(1804), u(100), u(292), 0);
  // 台阶以南为低处青石前坪，铺装不再伸入台阶和高坪下方。
  slab(u(162), u(1804), u(-260), u(10), -0.43, materials.yardPaver);
  // 入口步道带对齐 FDM1833 大门轴线，止于台阶前缘。
  slab(u(827), u(1007), u(-260), u(10), -0.415, materials.accentStrip);
  slab(u(162), u(1804), u(-266), u(-256), -0.405, materials.accentStrip);
  // 两级台阶（踏面各 450）+ 加高前坪，共三个标高：0 / −150 / −300，下接 −450 低前坪。
  // 坡道按黄框标定东移至 x11400~12900，台阶断开段随之调整。
  const stepCount = 2;
  const stepRise = (0 - baseY) / (stepCount + 1);
  const stepDepth = u(90) / stepCount;
  for (let i = 1; i <= stepCount; i += 1) {
    const z2 = u(100) - stepDepth * (i - 1);
    const top = -stepRise * i;
    for (const [xa, xb] of [[u(800), u(1140)], [u(1290), u(1804)]]) {
      slab(xa, xb, z2 - stepDepth, z2, top, materials.yardPaver);
    }
  }
  // 黄框无障碍坡道：总宽 1.5m，纵向与三级台阶等长对齐（z1100→2000），两侧不设栏边。
  const rampLen = Math.hypot(u(90), 0.45);
  const rampAng = Math.atan2(0.45, u(90));
  const rampSlab = box(u(150), u(2), rampLen, materials.yardPaver, 0, 0, 0);
  rampSlab.rotation.x = rampAng;
  rampSlab.position.set(u(1215), -0.235, Z(u(55)));
  group.add(rampSlab);
  // 绿框花池：白色池壁 + 培土 + 层次种植（内沿绿篱、修剪球、观赏草、龙舌兰点缀）。
  // 植物全部用 InstancedMesh，每类一次 draw call，不增加渲染负担。
  const soilMat = new THREE.MeshStandardMaterial({ color: 0x39302a, roughness: 1 });
  const hedgeMat = new THREE.MeshStandardMaterial({ color: 0x2c4522, roughness: 0.96 });
  const ballMat = new THREE.MeshStandardMaterial({ color: 0x33512a, roughness: 0.9 });
  const grassMat = new THREE.MeshStandardMaterial({ color: 0x8aa054, roughness: 0.92 });
  const agaveMat = new THREE.MeshStandardMaterial({ color: 0x5f8577, roughness: 0.85 });
  const barkMat = new THREE.MeshStandardMaterial({ color: 0x4b3a2b, roughness: 0.95 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x4f6d37, roughness: 0.9 });
  const dummy = new THREE.Object3D();
  let seed = 917;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const planter = (x1, x2, z1, z2, balls, grasses, agaves, rootY = baseY, h = 0.45, label = '前坪花池', border = true) => {
    const bed = new THREE.Group();
    const t = Math.min(u(25), (x2 - x1) / 5, (z2 - z1) / 5);
    const cz = Z((z1 + z2) / 2);
    if (border) {
      bed.add(box(x2 - x1, h, t, surface, (x1 + x2) / 2, rootY + h / 2, Z(z1 + t / 2)));
      bed.add(box(x2 - x1, h, t, surface, (x1 + x2) / 2, rootY + h / 2, Z(z2 - t / 2)));
      bed.add(box(t, h, z2 - z1 - 2 * t, surface, x1 + t / 2, rootY + h / 2, cz));
      bed.add(box(t, h, z2 - z1 - 2 * t, surface, x2 - t / 2, rootY + h / 2, cz));
    }
    // 无边框时不做池壁内收，培土与植栽铺满整个花池进深。
    const edge = border ? t : 0.02;
    const soilMesh = box(x2 - x1 - 2 * edge, 0.06, z2 - z1 - 2 * edge, soilMat,
      (x1 + x2) / 2, rootY + h - 0.03, cz);
    bed.add(soilMesh);
    const register = (material, desc) => group.add(registerBuildingPiece(bed, {
      name: `前坪 · ${label}`,
      room: '前坪', floor: '室外',
      material, desc,
    }));
    // 大门东侧改为成片常绿灌木丛：多株错落、枝叶交叠，形成自然连续的绿量。
    if (label === '大门东侧花池') {
      // 单株自然生长的常绿灌木：一根主干、分枝、一整片不规则连冠和叶片实例。
      // 不使用球形修剪球，也不把多株灌木拼在一起。
      const base = rootY + h;
      const cx = (x1 + x2) / 2;
      const czz = Z((z1 + z2) / 2);
      const trunkMat = new THREE.MeshStandardMaterial({ color: 0x57412f, roughness: 0.96 });
      const branchMat = new THREE.MeshStandardMaterial({ color: 0x68503a, roughness: 0.95 });
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.055, 0.43, 12), trunkMat);
      trunk.position.set(cx, base + 0.215, czz);
      trunk.castShadow = true; bed.add(trunk);

      const branchSpecs = [
        [[0, 0.19, 0], [-0.25, 0.52, 0.08]],
        [[0, 0.22, 0], [0.22, 0.55, 0.14]],
        [[0, 0.24, 0], [0.04, 0.66, -0.23]],
        [[0, 0.26, 0], [-0.14, 0.62, -0.18]],
      ];
      for (const [from, to] of branchSpecs) {
        const a = new THREE.Vector3(cx + from[0], base + from[1], czz + from[2]);
        const b = new THREE.Vector3(cx + to[0], base + to[1], czz + to[2]);
        const direction = b.clone().sub(a);
        const branch = new THREE.Mesh(
          new THREE.CylinderGeometry(0.012, 0.022, direction.length(), 8),
          branchMat,
        );
        branch.position.copy(a.add(b).multiplyScalar(0.5));
        branch.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
        branch.castShadow = true; bed.add(branch);
      }

      // 单一连续的有机冠幅网格：微扰球面而非规则球体，顶端较疏、底部略收。
      const canopyGeometry = new THREE.IcosahedronGeometry(1, 4);
      const positions = canopyGeometry.attributes.position;
      const vertexColors = [];
      const colorA = new THREE.Color(0x284a31);
      const colorB = new THREE.Color(0x496b3e);
      const colorC = new THREE.Color(0x71884b);
      for (let i = 0; i < positions.count; i += 1) {
        const nx = positions.getX(i), ny = positions.getY(i), nz = positions.getZ(i);
        const wave = Math.sin(nx * 13 + ny * 17 + nz * 9) * 0.035
          + Math.sin(ny * 24 - nx * 8 + nz * 15) * 0.018;
        const radius = 1 + wave;
        const crownY = 0.385 + ny * 0.35 * radius;
        const taper = 0.96 - Math.max(0, -ny) * 0.10;
        positions.setXYZ(i,
          nx * 0.385 * radius * taper,
          crownY,
          nz * 0.385 * radius * taper,
        );
        const blend = THREE.MathUtils.clamp((ny + 0.55) * 0.72 + wave * 2.2, 0, 1);
        const leafColor = colorA.clone().lerp(colorB, blend).lerp(colorC, Math.max(0, ny) * 0.18);
        vertexColors.push(leafColor.r, leafColor.g, leafColor.b);
      }
      canopyGeometry.setAttribute('color', new THREE.Float32BufferAttribute(vertexColors, 3));
      canopyGeometry.computeVertexNormals();
      const canopy = new THREE.Mesh(canopyGeometry, new THREE.MeshStandardMaterial({
        color: 0xffffff, vertexColors: true, roughness: 0.94, metalness: 0,
      }));
      canopy.position.set(cx, base + 0.015, czz);
      canopy.castShadow = true; canopy.receiveShadow = true; bed.add(canopy);

      // 叶片使用一张窄椭圆叶片网格实例化，附着于同一冠幅表面，不生成一串球团。
      const leafShape = new THREE.Shape();
      leafShape.moveTo(0, -0.5);
      leafShape.quadraticCurveTo(-0.34, -0.02, 0, 0.5);
      leafShape.quadraticCurveTo(0.34, -0.02, 0, -0.5);
      const leafGeometry = new THREE.ShapeGeometry(leafShape, 8);
      const leafMaterial = new THREE.MeshStandardMaterial({
        color: 0xffffff, roughness: 0.88, side: THREE.DoubleSide,
      });
      const leafCount = 560;
      const leafInstances = new THREE.InstancedMesh(leafGeometry, leafMaterial, leafCount);
      const leafPalette = [0x294d32, 0x355d39, 0x426b41, 0x557849, 0x68824a, 0x789052];
      const leafColor = new THREE.Color();
      const leafDummy = new THREE.Object3D();
      for (let i = 0; i < leafCount; i += 1) {
        const ny = random() * 2 - 1;
        const angle = random() * Math.PI * 2;
        const ring = Math.sqrt(Math.max(0, 1 - ny * ny));
        const nx = Math.cos(angle) * ring;
        const nz = Math.sin(angle) * ring;
        const wave = Math.sin(nx * 13 + ny * 17 + nz * 9) * 0.035
          + Math.sin(ny * 24 - nx * 8 + nz * 15) * 0.018;
        const radius = 1 + wave;
        const taper = 0.96 - Math.max(0, -ny) * 0.10;
        const normal = new THREE.Vector3(nx, ny, nz).normalize();
        leafDummy.position.set(
          cx + nx * 0.385 * radius * taper,
          base + 0.385 + ny * 0.35 * radius,
          czz + nz * 0.385 * radius * taper,
        );
        leafDummy.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
        leafDummy.rotateZ(random() * Math.PI * 2);
        const size = 0.72 + random() * 0.58;
        leafDummy.scale.set(0.048 * size, 0.135 * size, 1);
        leafDummy.updateMatrix();
        leafInstances.setMatrixAt(i, leafDummy.matrix);
        leafColor.setHex(leafPalette[Math.floor(random() * leafPalette.length)]);
        leafInstances.setColorAt(i, leafColor);
      }
      leafInstances.instanceMatrix.needsUpdate = true;
      if (leafInstances.instanceColor) leafInstances.instanceColor.needsUpdate = true;
      leafInstances.castShadow = true; leafInstances.receiveShadow = true;
      bed.add(leafInstances);

      register('单株常绿阔叶灌木 / 自然连冠 / 培土',
        '大门东侧种植一株常绿阔叶灌木：单主干分枝、自然不规则连冠、细叶片层叠；花池位置和 800×800mm 尺寸保持不变。');
      return;
    }
    // 单株常绿灌木：池内只栽一株多球冠常绿灌木，不设内沿绿篱。
    if (balls === 1 && grasses === 0 && agaves === 0) {
      const cx = (x1 + x2) / 2;
      const czz = Z((z1 + z2) / 2);
      const base = rootY + h;
      const s = Math.min(1, (x2 - x1) / 1.0, (z2 - z1) / 1.0);
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.04 * s, 0.06 * s, 0.36 * s, 12), barkMat);
      trunk.position.set(cx, base + 0.16 * s, czz);
      trunk.castShadow = true;
      bed.add(trunk);
      for (const [ox, oy, oz, r] of [
        [0, 0.62, 0, 0.42], [-0.24, 0.52, 0.10, 0.27], [0.22, 0.55, -0.12, 0.29], [0.04, 0.86, 0.03, 0.24],
      ]) {
        const lobe = new THREE.Mesh(new THREE.SphereGeometry(r * s, 18, 13), ballMat);
        lobe.position.set(cx + ox * s, base + oy * s, czz + oz * s);
        lobe.scale.y = 0.82;
        lobe.castShadow = true;
        lobe.receiveShadow = true;
        bed.add(lobe);
      }
      register('单株常绿灌木 / 培土',
        `地栽花池，长 ${((x2 - x1) * 1000).toFixed(0)}mm × 宽 ${((z2 - z1) * 1000).toFixed(0)}mm，中央栽一株常绿灌木。`);
      return;
    }
    // 单株小乔木：3m 高、分枝稀疏、叶团疏朗。
    if (balls === 0 && grasses === 0 && agaves === 0 && label !== '低前坪西花池') {
      const cx = (x1 + x2) / 2;
      const czz = Z((z1 + z2) / 2);
      const base = rootY + h;
      const trunkH = 1.7;
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.09, trunkH, 12), barkMat);
      trunk.position.set(cx, base + trunkH / 2, czz);
      trunk.castShadow = true;
      bed.add(trunk);
      for (const [a, b] of [
        [[0, base + 1.35, 0], [0.55, base + 2.25, 0.30]],
        [[0, base + 1.45, 0], [-0.60, base + 2.30, -0.22]],
        [[0, base + 1.55, 0], [0.18, base + 2.55, -0.50]],
        [[0, base + 1.50, 0], [-0.25, base + 2.50, 0.45]],
      ]) {
        const start = new THREE.Vector3(cx + a[0], a[1], czz + a[2]);
        const end = new THREE.Vector3(cx + b[0], b[1], czz + b[2]);
        const dir = end.clone().sub(start);
        const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.04, dir.length(), 8), barkMat);
        branch.position.copy(start.clone().add(end).multiplyScalar(0.5));
        branch.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
        branch.castShadow = true;
        bed.add(branch);
      }
      for (const [ox, oy, oz, r] of [
        [0.55, 2.35, 0.30, 0.30], [-0.60, 2.40, -0.22, 0.28], [0.18, 2.65, -0.50, 0.26],
        [-0.25, 2.60, 0.45, 0.27], [0.05, 2.85, 0.05, 0.30], [0.75, 2.55, -0.15, 0.22],
        [-0.80, 2.60, 0.10, 0.22], [0.35, 2.72, 0.45, 0.20], [-0.30, 2.80, -0.40, 0.20],
        [0.62, 2.35, -0.55, 0.19], [-0.62, 2.30, 0.55, 0.19], [0.10, 2.45, 0.60, 0.18],
      ]) {
        const leaf = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), leafMat);
        leaf.position.set(cx + ox, base + oy, czz + oz);
        leaf.scale.set(1, 0.66, 1);
        leaf.castShadow = true;
        bed.add(leaf);
      }
      // 树下点缀各色花丛：细茎 + 花头，按颜色分组，每色一次 draw call。
      const FLOWER_COLORS = [0xd94f4f, 0xe8b23a, 0xe08fb0, 0x8a6fc4, 0xf2efe3, 0xe2793c];
      const flowerTotal = 72;
      const petalsPerFlower = 6;
      const stemMesh = new THREE.InstancedMesh(
        (() => { const g = new THREE.CylinderGeometry(0.006, 0.008, 1, 5); g.translate(0, 0.5, 0); return g; })(),
        new THREE.MeshStandardMaterial({ color: 0x4d6b34, roughness: 0.92 }), flowerTotal,
      );
      const leafMesh = new THREE.InstancedMesh(
        new THREE.SphereGeometry(1, 8, 6),
        new THREE.MeshStandardMaterial({ color: 0x54763a, roughness: 0.9 }), flowerTotal * 2,
      );
      const petalMesh = new THREE.InstancedMesh(
        new THREE.SphereGeometry(1, 10, 8),
        new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.62 }), flowerTotal * petalsPerFlower,
      );
      const coreMesh = new THREE.InstancedMesh(
        new THREE.SphereGeometry(1, 10, 8),
        new THREE.MeshStandardMaterial({ color: 0xe9c94f, roughness: 0.8 }), flowerTotal,
      );
      const fx1 = x1 + 0.2; const fx2 = x2 - 0.2;
      const fz1 = z1 + 0.2; const fz2 = z2 - 0.2;
      const color = new THREE.Color();
      let fn = 0;
      let guard = 0;
      while (fn < flowerTotal && guard < flowerTotal * 20) {
        guard += 1;
        const fx = fx1 + random() * (fx2 - fx1);
        const fz = fz1 + random() * (fz2 - fz1);
        if (Math.hypot(fx - cx, fz - (z1 + z2) / 2) < 0.2) continue; // 让开树干
        const wz = Z(fz);
        const stemH = 0.24 + random() * 0.22;
        const r = 0.045 + random() * 0.02;
        // 茎
        dummy.position.set(fx, base, wz);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, stemH, 1);
        dummy.updateMatrix();
        stemMesh.setMatrixAt(fn, dummy.matrix);
        // 两片斜出叶
        for (let l = 0; l < 2; l += 1) {
          const lyaw = random() * Math.PI * 2;
          const lh = 0.3 + random() * 0.35;
          dummy.rotation.order = 'YXZ';
          dummy.rotation.set(-0.55 - random() * 0.3, lyaw, 0);
          dummy.position.set(fx + Math.sin(lyaw) * 0.015, base + stemH * lh, wz + Math.cos(lyaw) * 0.015);
          dummy.scale.set(r * 0.42, r * 0.12, r * 0.95);
          dummy.updateMatrix();
          leafMesh.setMatrixAt(fn * 2 + l, dummy.matrix);
        }
        // 放射花瓣
        const headY = base + stemH;
        const yaw0 = random() * Math.PI * 2;
        for (let k = 0; k < petalsPerFlower; k += 1) {
          const yaw = yaw0 + (k * Math.PI * 2) / petalsPerFlower;
          dummy.rotation.order = 'YXZ';
          dummy.rotation.set(-0.42, yaw, 0);
          dummy.position.set(
            fx + Math.sin(yaw) * r * 0.62,
            headY,
            wz + Math.cos(yaw) * r * 0.62,
          );
          dummy.scale.set(r * 0.58, r * 0.15, r * 1.02);
          dummy.updateMatrix();
          petalMesh.setMatrixAt(fn * petalsPerFlower + k, dummy.matrix);
          color.setHex(FLOWER_COLORS[fn % FLOWER_COLORS.length]);
          petalMesh.setColorAt(fn * petalsPerFlower + k, color);
        }
        // 花心
        dummy.rotation.set(0, random() * Math.PI, 0);
        dummy.position.set(fx, headY + r * 0.14, wz);
        dummy.scale.set(r * 0.3, r * 0.22, r * 0.3);
        dummy.updateMatrix();
        coreMesh.setMatrixAt(fn, dummy.matrix);
        fn += 1;
      }
      dummy.rotation.order = 'XYZ';
      for (const mesh of [stemMesh, leafMesh, petalMesh, coreMesh]) {
        mesh.count = fn * (mesh === leafMesh ? 2 : mesh === petalMesh ? petalsPerFlower : 1);
        mesh.castShadow = true;
        bed.add(mesh);
      }
      // 绿草满铺：草色地被 + 密集草叶，完全遮住培土。
      bed.add(box(x2 - x1 - 0.36, 0.02, z2 - z1 - 0.36,
        new THREE.MeshStandardMaterial({ color: 0x46662f, roughness: 0.95 }),
        (x1 + x2) / 2, base + 0.01, Z((z1 + z2) / 2)));
      const bladeCount = 420;
      const bladeGeo = new THREE.ConeGeometry(0.016, 0.21, 4);
      bladeGeo.translate(0, 0.105, 0);
      const bladeMesh = new THREE.InstancedMesh(bladeGeo,
        new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95 }), bladeCount);
      const bladeGreens = [0x4e7233, 0x5c7f3a, 0x426a2c, 0x65893f];
      for (let i = 0; i < bladeCount; i += 1) {
        const gx = x1 + 0.18 + random() * (x2 - x1 - 0.36);
        const gz = z1 + 0.18 + random() * (z2 - z1 - 0.36);
        const yaw = random() * Math.PI * 2;
        const tilt = 0.12 + random() * 0.35;
        dummy.position.set(gx, base, Z(gz));
        dummy.rotation.set(Math.sin(yaw) * tilt, yaw, Math.cos(yaw) * tilt);
        const s = 0.7 + random() * 0.75;
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();
        bladeMesh.setMatrixAt(i, dummy.matrix);
        color.setHex(bladeGreens[i % bladeGreens.length]);
        bladeMesh.setColorAt(i, color);
      }
      bladeMesh.castShadow = true;
      bed.add(bladeMesh);
      register('3m 稀叶小乔木 / 各色花丛 / 绿草地被 / 培土',
        `花池内栽一株 3m 高稀叶小乔木，树下点缀红、黄、粉、紫、白、橙各色花丛，长 ${((x2 - x1) * 1000).toFixed(0)}mm × 宽 ${((z2 - z1) * 1000).toFixed(0)}mm。`);
      return;
    }
    // 低前坪东花池：Blender 建模，导出为 public/models/planter-east.glb。
    // 模型原点在该花池中心、土面标高；X 轴沿花池长向，Blender +Y（glTF −Z）朝北（后排绿篱一侧）。
    if (label === '低前坪东花池') {
      soilMesh.visible = false; // 模型自带土壤
      const model = new THREE.Group();
      model.name = '低前坪东花池 · glb';
      bed.add(model);
      new GLTFLoader().load(
        '/models/planter-east.glb',
        (gltf) => {
          gltf.scene.position.set((x1 + x2) / 2, rootY + h, cz);
          gltf.scene.traverse((node) => {
            if (node.isMesh) {
              node.castShadow = true;
              node.receiveShadow = true;
            }
          });
          model.add(gltf.scene);
        },
        undefined,
        (err) => console.error('加载花池模型失败：', err),
      );
      register(
        'Blender 建模 / 绿篱团块 / 透空分层灌木 / 修剪球 / 亮叶草丛 / 树皮覆盖 / 浅灰石沿',
        `低前坪东侧自然式花境（无池壁边框），长 ${((x2 - x1) * 1000).toFixed(0)}mm × 宽 ${((z2 - z1) * 1000).toFixed(0)}mm，由 Blender 建模导出 GLB：植被全部由上千片叶片卡片组成；中段暗绿绿篱团块，后排三丛透空分层灌木，西端一颗修剪球，前景亮黄绿弧形草丛带，树皮覆盖与浅灰石沿收边。`,
      );
      return;
    }
    // 客厅前花池：同样由 Blender 建模，导出为 public/models/planter-living.glb。
    if (label === '客厅前花池') {
      soilMesh.visible = false; // 模型自带土壤
      const model = new THREE.Group();
      model.name = '客厅前花池 · glb';
      bed.add(model);
      new GLTFLoader().load(
        '/models/planter-living.glb',
        (gltf) => {
          gltf.scene.position.set((x1 + x2) / 2, rootY + h, cz);
          gltf.scene.traverse((node) => {
            if (node.isMesh) {
              node.castShadow = true;
              node.receiveShadow = true;
            }
          });
          model.add(gltf.scene);
        },
        undefined,
        (err) => console.error('加载客厅前花池模型失败：', err),
      );
      register(
        'Blender 建模 / 修剪球列 / 白花灌木 / 景石 / 苔地 / 亮叶草丛 / 浅灰石沿',
        `客厅南墙前的现代简约花境（无池壁边框），长 ${((x2 - x1) * 1000).toFixed(0)}mm × 宽 ${((z2 - z1) * 1000).toFixed(0)}mm，由 Blender 建模导出 GLB：中排五颗尺寸渐变的修剪球列，西侧一丛白花灌木，点缀三块景石，地面铺苔地，前景亮黄绿弧形草丛带，浅灰石沿收边。`,
      );
      return;
    }
    // 低前坪西花池：带池壁的抬高花池，池内植被由 Blender 建模，导出为 public/models/planter-west.glb。
    if (label === '低前坪西花池') {
      soilMesh.visible = false; // 模型自带土壤
      const model = new THREE.Group();
      model.name = '低前坪西花池 · glb';
      bed.add(model);
      new GLTFLoader().load(
        '/models/planter-west.glb',
        (gltf) => {
          gltf.scene.position.set((x1 + x2) / 2, rootY + h, cz);
          gltf.scene.traverse((node) => {
            if (node.isMesh) {
              node.castShadow = true;
              node.receiveShadow = true;
            }
          });
          model.add(gltf.scene);
        },
        undefined,
        (err) => console.error('加载低前坪西花池模型失败：', err),
      );
      register(
        'Blender 建模 / 红枫小乔木 / 开花灌木 / 观赏草 / 白花地被 / 树皮覆盖',
        `低前坪西侧带池壁的抬高花池，池内净 ${((x2 - x1 - 2 * t) * 1000).toFixed(0)}mm × ${((z2 - z1 - 2 * t) * 1000).toFixed(0)}mm，由 Blender 建模导出 GLB：中心一株多干红枫，两侧粉、紫开花灌木球，两端观赏草丛，前排白花地被与树皮覆盖。`,
      );
      return;
    }
    // 池内沿一圈整形绿篱，小尺寸花池自动收窄池壁和绿篱。
    const inset = border ? Math.min(0.16, (x2 - x1) / 10, (z2 - z1) / 10) : 0.03;
    const ix1 = x1 + edge + inset;
    const ix2 = x2 - edge - inset;
    const iz1 = z1 + edge + inset;
    const iz2 = z2 - edge - inset;
    const hedgeH = Math.min(0.3, (z2 - z1) * 0.3);
    const hedgeD = Math.min(0.3, (iz2 - iz1) * 0.32);
    bed.add(box(ix2 - ix1, hedgeH, hedgeD, hedgeMat, (ix1 + ix2) / 2, rootY + h + hedgeH / 2, Z(iz1)));
    bed.add(box(ix2 - ix1, hedgeH, hedgeD, hedgeMat, (ix1 + ix2) / 2, rootY + h + hedgeH / 2, Z(iz2)));
    bed.add(box(hedgeD, hedgeH, iz2 - iz1, hedgeMat, ix1, rootY + h + hedgeH / 2, (Z(iz1) + Z(iz2)) / 2));
    bed.add(box(hedgeD, hedgeH, iz2 - iz1, hedgeMat, ix2, rootY + h + hedgeH / 2, (Z(iz1) + Z(iz2)) / 2));
    const sizeScale = Math.min(1, (x2 - x1) / 2.4, z2 - z1);
    const marginX = Math.min(0.5, (ix2 - ix1) * 0.3);
    const marginZ = Math.min(0.5, (iz2 - iz1) * 0.3);
    const spots = [];
    for (let i = 0; i < balls + grasses + agaves; i += 1) {
      spots.push([
        ix1 + marginX + random() * Math.max(0, ix2 - ix1 - 2 * marginX),
        iz1 + marginZ + random() * Math.max(0, iz2 - iz1 - 2 * marginZ),
      ]);
    }
    // 修剪球：三档球径，微扁整形。
    const ballMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 18, 13), ballMat, balls);
    for (let i = 0; i < balls; i += 1) {
      const r = (0.3 + 0.08 * (i % 3)) * sizeScale;
      dummy.position.set(spots[i][0], rootY + h + r * 0.72, Z(spots[i][1]));
      dummy.rotation.set(0, random() * Math.PI, 0);
      dummy.scale.set(r, r * 0.82, r);
      dummy.updateMatrix();
      ballMesh.setMatrixAt(i, dummy.matrix);
    }
    ballMesh.castShadow = true;
    bed.add(ballMesh);
    // 观赏草：一丛 9 叶，叶为细长锥体放射外倾。
    const blade = new THREE.ConeGeometry(0.02, 0.62, 4);
    blade.translate(0, 0.31, 0);
    const grassMesh = new THREE.InstancedMesh(blade, grassMat, grasses * 9);
    let gi = 0;
    for (let i = 0; i < grasses; i += 1) {
      const [gx, gz] = spots[balls + i];
      for (let b = 0; b < 9; b += 1) {
        const tilt = 0.16 + random() * 0.3;
        const yaw = b * Math.PI * 2 / 9 + random() * 0.5;
        dummy.position.set(gx + Math.sin(yaw) * 0.03, rootY + h + 0.05 * sizeScale, Z(gz + Math.cos(yaw) * 0.03));
        dummy.rotation.set(Math.sin(yaw) * tilt, yaw, Math.cos(yaw) * tilt);
        const s = (0.75 + random() * 0.5) * sizeScale;
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();
        grassMesh.setMatrixAt(gi, dummy.matrix);
        gi += 1;
      }
    }
    grassMesh.castShadow = true;
    bed.add(grassMesh);
    // 龙舌兰：莲座状厚叶外展。
    const agaveLeaf = new THREE.ConeGeometry(0.055, 0.58, 5);
    agaveLeaf.translate(0, 0.29, 0);
    agaveLeaf.scale(1, 1, 0.45);
    const agaveMesh = new THREE.InstancedMesh(agaveLeaf, agaveMat, agaves * 13);
    let ai = 0;
    for (let i = 0; i < agaves; i += 1) {
      const [ax, az] = spots[balls + grasses + i];
      for (let b = 0; b < 13; b += 1) {
        const tilt = 0.5 + random() * 0.45;
        const yaw = b * Math.PI * 2 / 13 + random() * 0.4;
        dummy.position.set(ax, rootY + h + 0.04 * sizeScale, Z(az));
        dummy.rotation.set(Math.sin(yaw) * tilt, yaw, Math.cos(yaw) * tilt);
        const s = (0.8 + random() * 0.4) * sizeScale;
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();
        agaveMesh.setMatrixAt(ai, dummy.matrix);
        ai += 1;
      }
    }
    agaveMesh.castShadow = true;
    bed.add(agaveMesh);
    register(
      border ? '白色池壁 / 培土 / 绿篱与观赏草' : '培土 / 绿篱与观赏草（无边框）',
      border
        ? `前坪绿框花池，长 ${((x2 - x1) * 1000).toFixed(0)}mm × 宽 ${((z2 - z1) * 1000).toFixed(0)}mm，池壁高 ${(h * 1000).toFixed(0)}mm，内含绿篱、修剪球与观赏草。`
        : `前坪地栽花池（无池壁边框），长 ${((x2 - x1) * 1000).toFixed(0)}mm × 宽 ${((z2 - z1) * 1000).toFixed(0)}mm，内含绿篱、修剪球与观赏草。`,
    );
  };
  // 四座绿框花池按标注框位布置：高坪两座（大门东侧、客厅前），低前坪前缘两座。
  // 高坪左侧花池西缘收至 x10100，避免压住 FDM1833 大门东扇的出门动线。
  // 大门东侧花池：800×800，中心距堂屋南墙内表面（z430）2.3m；单株常绿灌木、无池壁边框。
  planter(u(1035), u(1115), u(160), u(240), 1, 0, 0, 0, 0.10, '大门东侧花池', false);
  planter(u(1470), u(1770), u(130), u(215), 3, 3, 1, 0, 0.10, '客厅前花池', false);
  planter(u(650), u(960), u(-140), u(10), 0, 0, 0, -0.43, 0.28, '低前坪西花池');
  // 东侧低前坪花池北移紧靠两级台阶（北缘 z100，进深 1m），东缘与高坪东端 x18040 齐平，
  // 并取消池壁边框，改为地栽花池。
  planter(u(1444), u(1804), u(-90), u(10), 4, 4, 1, -0.43, 0.10, '低前坪东花池', false);

  // 堂屋 C1527(2) 以南的高坪上：左侧白黑公路车，右侧红白山地车，均车头朝北。
  for (const spec of [
    { x: u(1160), kind: 'road', frameColor: 0xf0f0eb, accentColor: 0x17191d, label: '公路车（白黑）' },
    { x: u(1250), kind: 'mountain', frameColor: 0xc92e35, accentColor: 0xf2f0e9, label: '山地车（红白）' },
  ]) {
    const bike = createEntranceBike(spec);
    bike.position.set(spec.x, 0, Z(u(290)));
    bike.rotation.y = Math.PI / 2;
    group.add(registerBuildingPiece(bike, {
      name: `堂屋 · ${spec.label}`, room: '前坪高坪', floor: '室外',
      material: spec.kind === 'road'
        ? '白色车架 / 黑色弯把 / 700C 公路细胎'
        : '红色车架 / 白色避震前叉 / 山地宽齿胎 / 前后碟刹',
      desc: spec.kind === 'road'
        ? '白黑配色公路自行车，弯把、轻量车架、细胎轮组与夹器制动。'
        : '红白配色山地自行车，平把、避震前叉、宽齿胎与前后碟刹。',
    }));
  }

  // 客厅前花池东端矮墙：与东山墙（E6，x17920）外皮齐平，自客厅南墙内表面向南 1780，高 1500。
  group.add(box(u(24), 1.5, u(178), materials.wall, u(1792), 0.75, Z(u(191))));
  // 矮墙压顶装饰：30mm 出挑托线 + 70mm 厚白石盖板（四周出挑 40mm），形成两级石材线脚。
  group.add(box(u(24) + 0.03, 0.03, u(178) + 0.03, materials.trim, u(1792), 1.515, Z(u(191))));
  group.add(box(u(24) + 0.08, 0.07, u(178) + 0.08, materials.trim, u(1792), 1.565, Z(u(191))));
}

function createBalcony(parent, materials) {
  // 阳台整体登记为一个可拾取构件：室外视图点击栏板即可打开标注面板。
  const group = new THREE.Group();
  group.name = '二层南阳台';
  // 二层南阳台完成面统一为 3.650：
  // ① 西段 x7920~13120、z1720~4420；
  // ② 客厅外延后，东段向南拓展至 z1720~2920，与西段南缘齐平。
  // 栏板沿 z1720 通长布置，并沿东缘 x18040 收至客厅南墙；西段东缘由客厅外延侧墙围合。
  const run = (x1, x2, planZ, baseY, extraH = 0) => {
    const floorY = baseY - u(10);
    const railZ = Z(planZ);
    const width = x2 - x1;
    const sections = Math.max(2, Math.round(width / u(180)));
    for (let i = 0; i <= sections; i += 1) {
      group.add(box(0.045, 0.95 + extraH, 0.055, materials.dark, x1 + width * i / sections, floorY + 0.5 + extraH / 2, railZ));
    }
    for (let i = 0; i < sections; i += 1) {
      const pane = box(width / sections - 0.06, 0.8 + extraH, 0.022, materials.railingGlass,
        x1 + (i + 0.5) * width / sections, floorY + 0.49 + extraH / 2, railZ);
      pane.castShadow = false;
      group.add(pane);
    }
    group.add(box(width + 0.1, 0.052, 0.065, materials.dark, (x1 + x2) / 2, floorY + 0.98 + extraH, railZ));
  };
  const runZ = (planX, z1, z2, baseY, extraH = 0) => {
    const floorY = baseY - u(10);
    const railX = planX;
    const depth = z2 - z1;
    const sections = Math.max(2, Math.round(depth / u(180)));
    for (let i = 0; i <= sections; i += 1) {
      group.add(box(0.055, 0.95 + extraH, 0.045, materials.dark, railX, floorY + 0.5 + extraH / 2, Z(z1 + depth * i / sections)));
    }
    for (let i = 0; i < sections; i += 1) {
      const pane = box(0.022, 0.8 + extraH, depth / sections - 0.06, materials.railingGlass,
        railX, floorY + 0.49 + extraH / 2, Z(z1 + (i + 0.5) * depth / sections));
      pane.castShadow = false;
      group.add(pane);
    }
    group.add(box(0.065, 0.052, depth + 0.1, materials.dark, railX, floorY + 0.98 + extraH, Z((z1 + z2) / 2)));
  };
  // 两段阳台均为 3.650，栏板采用相同高度并连续对齐。
  run(u(792), u(1804), u(172), FLOOR_2, 0.1);
  runZ(u(1804), u(172), u(292), FLOOR_2, 0.1);
  // 阳台地面石材并入本构件：西段 x8.00~13.12 / z1.72~4.42，东段 x13.12~18.04 / z1.72~2.92，
  // 完成面 3.650（板顶 FLOOR_2-10），点击地面同样归入「二层 · 南阳台」面板。
  const stone = createPBRMaterial('concrete_floor_03', {
    repeat: [4, 4], color: 0xdce2df, normalScale: 0.4, roughness: 0.82,
  });
  group.add(box(u(512), u(14), u(270), stone, u(1056), FLOOR_2 - u(17), Z(u(307))));
  group.add(box(u(492), u(14), u(120), stone, u(1558), FLOOR_2 - u(17), Z(u(232))));
  // 南缘、东缘 120mm 宽边缘带：顶面抬至二层楼面 3.750，板底向下加厚 300mm 至 3.210。
  const slabTop = FLOOR_2 - u(10);          // 3.650 完成面
  const slabBottom = slabTop - u(14);       // 3.510 板底
  const edgeTop = FLOOR_2;                  // 3.750
  const edgeBottom = slabBottom - u(30);    // 3.210
  const edgeH = edgeTop - edgeBottom;       // 0.540
  const edgeY = (edgeTop + edgeBottom) / 2; // 3.480
  group.add(box(u(1012), edgeH, u(12), stone, u(1298), edgeY, Z(u(172))));
  group.add(box(u(12), edgeH, u(120), stone, u(1804), edgeY, Z(u(232))));
  parent.add(registerBuildingPiece(group, {
    name: '二层 · 南阳台', room: '南阳台', floor: '二层',
    material: '石材地面 / 钢化玻璃栏板 / 深色金属立柱',
    desc: '二层南阳台完成面 3.650：西段 x7.92~13.12、z1.72~4.42；东段随客厅外延至 x18.04、z1.72~2.92，南缘与西段齐平。石材地面按 3.650 铺设，沿 z1.72 通长布置约 1.05m 高玻璃栏板，东缘收至客厅南墙；南缘与东缘设 120mm 宽翻边，顶面抬至 3.750、板底向下加厚 300mm。',
  }));
}

// 分体式空调室外机：850×300×580（宽×深×高），本地 +Z 为正面出风侧，底面 y=0。
// detailed = true 时补齐圆角外壳、顶盖、风扇腔与扇叶、同心护罩环、右侧百叶、铭牌、盘管护网、阀盖与冷媒管。
function createAcOutdoorUnit(materials, { detailed = false } = {}) {
  const g = new THREE.Group();
  const w = u(85), d = u(30), h = u(58), foot = u(3);
  const bodyY = foot + h / 2;
  const front = d / 2;
  const fanX = -w * 0.18, fanY = foot + h * 0.52, fanR = u(20);

  if (!detailed) {
    g.add(box(w, h, d, materials.trim, 0, bodyY, 0));                                  // 外壳
    const guard = new THREE.Mesh(new THREE.CylinderGeometry(fanR, fanR, u(1.2), 28), materials.dark);
    guard.rotation.x = Math.PI / 2;
    guard.position.set(fanX, fanY, front + u(0.4));                                     // 风扇护罩
    g.add(guard);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(u(3.5), u(3.5), u(2.4), 16), materials.metal);
    hub.rotation.x = Math.PI / 2;
    hub.position.set(fanX, fanY, front + u(1.4));
    g.add(hub);
    g.add(box(u(7), h * 0.62, u(1), materials.dark, w * 0.33, bodyY, front + u(0.5)));  // 右侧出风格栅
    g.add(box(u(7), foot, d * 0.8, materials.dark, -w * 0.36, foot / 2, 0));            // 底部脚垫
    g.add(box(u(7), foot, d * 0.8, materials.dark, w * 0.36, foot / 2, 0));
    return g;
  }

  const shell = (width, height, depth, radius, material, x, y, z) => {
    const mesh = new THREE.Mesh(new RoundedBoxGeometry(width, height, depth, 3, radius), material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  };
  const disc = (radius, thickness, material, x, y, z, segments = 40) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, thickness, segments), material);
    mesh.rotation.x = Math.PI / 2;
    mesh.position.set(x, y, z);
    return mesh;
  };

  // 外壳 + 顶盖
  g.add(shell(w, h, d, u(1.8), materials.trim, 0, bodyY, 0));
  g.add(shell(w + u(1.2), u(2.2), d + u(1.2), u(0.8), materials.trim, 0, foot + h + u(0.6), 0));

  // 风扇腔 + 扇叶 + 轮毂
  g.add(disc(fanR, u(0.6), materials.dark, fanX, fanY, front + u(0.3)));
  for (let i = 0; i < 5; i += 1) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(fanR * 0.86, u(4.2), u(0.4)), materials.metal);
    blade.position.set(fanX, fanY, front + u(0.9));
    blade.rotation.z = (i * Math.PI * 2) / 5;
    blade.translateX(fanR * 0.43);
    g.add(blade);
  }
  g.add(disc(u(4.2), u(1.6), materials.light, fanX, fanY, front + u(1.2), 20));

  // 护罩：外圈 + 同心环 + 放射筋
  const bezel = new THREE.Mesh(new THREE.TorusGeometry(fanR + u(0.8), u(0.7), 8, 48), materials.trim);
  bezel.position.set(fanX, fanY, front + u(1.2));
  g.add(bezel);
  for (let i = 1; i <= 5; i += 1) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry((fanR * i) / 5, u(0.35), 6, 40), materials.trim);
    ring.position.set(fanX, fanY, front + u(1.8));
    g.add(ring);
  }
  for (let i = 0; i < 8; i += 1) {
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(fanR * 2, u(0.5), u(0.4)), materials.trim);
    spoke.position.set(fanX, fanY, front + u(1.8));
    spoke.rotation.z = (i * Math.PI) / 8;
    g.add(spoke);
  }

  // 右侧百叶出风区 + 铭牌
  const ventW = u(22), ventH = h * 0.7, ventX = w * 0.3;
  g.add(box(ventW, ventH, u(0.5), materials.dark, ventX, bodyY, front + u(0.25)));
  for (let i = 0; i < 9; i += 1) {
    const slat = box(ventW - u(1), u(0.9), u(1.2), materials.trim, ventX, bodyY - ventH / 2 + (ventH * (i + 0.5)) / 9, front + u(0.9));
    slat.rotation.x = -0.35;
    g.add(slat);
  }
  g.add(shell(u(9), u(2.6), u(0.4), u(0.15), materials.light, ventX, foot + h * 0.9, front + u(0.2)));

  // 左侧盘管护网
  g.add(box(u(0.5), h * 0.78, d * 0.72, materials.dark, -w / 2 - u(0.2), bodyY, 0));
  for (let i = 0; i < 7; i += 1) {
    g.add(box(u(0.6), u(0.5), d * 0.72, materials.trim, -w / 2 - u(0.5), bodyY - h * 0.39 + (h * 0.78 * (i + 0.5)) / 7, 0));
  }

  // 右侧检修阀盖 + 冷媒管（保温层）
  g.add(shell(u(5), u(15), u(11), u(0.6), materials.trim, w / 2 + u(2.2), foot + u(13), -d * 0.18));
  for (const [dy, r] of [[u(3), u(1.3)], [-u(2.5), u(1)]]) {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(r, r, u(12), 14), materials.dark);
    pipe.rotation.x = Math.PI / 2;
    pipe.position.set(w / 2 + u(2.2), foot + u(13) + dy, -d * 0.18 - u(6));
    g.add(pipe);
  }

  // 底部安装脚：两条底梁 + 橡胶垫
  for (const sx of [-1, 1]) {
    g.add(box(u(6), foot, d * 0.9, materials.dark, sx * w * 0.36, foot / 2, 0));
    for (const sz of [-1, 1]) {
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(u(2.2), u(2.2), u(0.8), 16), materials.dark);
      pad.position.set(sx * w * 0.36, u(0.4), sz * d * 0.32);
      g.add(pad);
    }
  }
  return g;
}

// 一层东墙顶部外挑楼板：以 F 轴 z9.22 为中心南北各 600、向东外挑 600，板厚 150，顶面与二层楼面 3.750 齐平。
function createEastCantileverSlab(parent, materials) {
  const slab = box(u(72), u(15), u(120), materials.trim, u(1828), FLOOR_2 - u(7.5), Z(u(922)));
  slab.name = '东墙顶外挑楼板';
  parent.add(registerBuildingPiece(slab, {
    name: '东墙顶外挑楼板', room: '室外 · 东侧', floor: '一层',
    material: '钢筋混凝土 / 白色抹灰',
    desc: '一层东墙（E6）顶部外挑楼板：以 F 轴 z9.22 为中心，南北各 600mm（z8.62~9.82），自东墙面 x18.04 向东外挑 600mm，板厚 150mm，顶面与二层楼面 3.750 齐平。',
  }));
  // 板上空调外机：背贴东墙面、正面朝东。
  const ac = createAcOutdoorUnit(materials);
  ac.rotation.y = Math.PI / 2;
  ac.position.set(u(1820), FLOOR_2, Z(u(922)));
  ac.name = '空调外机 · 东墙顶';
  parent.add(registerBuildingPiece(ac, {
    name: '空调外机 · 东墙顶', room: '室外 · 东侧', floor: '一层',
    material: '白色喷涂钢板 / 深色风扇格栅',
    desc: '置于东墙顶外挑楼板上的分体式空调外机，850×300×580mm，背面贴东墙面（x18.04），正面朝东，底坐板顶 3.750。',
  }));
  // 空调冷凝水落水管：板北缘贴东墙外表面，DN50，下延至室外地坪 −0.450。
  const drain = new THREE.Mesh(new THREE.CylinderGeometry(u(2.5), u(2.5), u(420), 20), materials.trim);
  drain.position.set(u(1806.5), u(165), Z(u(982)));
  drain.castShadow = true;
  drain.receiveShadow = true;
  drain.name = '空调落水管 · 东墙顶';
  parent.add(registerBuildingPiece(drain, {
    name: '空调落水管 · 东墙顶', room: '室外 · 东侧', floor: '一层',
    material: '白色 PVC 落水管',
    desc: '东墙顶外挑楼板北缘（z9.82）、贴东墙外表面（x18.04）的空调冷凝水落水管，直径 50mm，自板顶 3.750 垂直下延至室外地坪 −0.450。',
  }));
}

// 一层西侧卫生间南墙顶部外挑楼板：x0.00~1.50，自南墙面向南外挑 600，板厚 150，顶面与二层楼面 3.750 齐平。
function createWestBathCantileverSlab(parent, materials) {
  // 南墙 I2 轴线 z4.02、厚 120（皮 3.96/4.08）：板向北嵌 120 入墙，向南外挑 600（z3.36~3.96 外露）。
  const slab = box(u(150), u(15), u(72), materials.trim, u(75), FLOOR_2 - u(7.5), Z(u(372)));
  slab.name = '西南卫生间南墙顶外挑楼板';
  parent.add(registerBuildingPiece(slab, {
    name: '西南卫生间南墙顶外挑楼板', room: '卫生间', floor: '一层',
    material: '钢筋混凝土 / 白色抹灰',
    desc: '一层卫生间（南墙 I2，轴线 z4.02）顶部外挑楼板：x0.00~1.50，自南墙面 z3.96 向南外挑 600mm，板厚 150mm，顶面与二层楼面 3.750 齐平。',
  }));
  // 板上空调外机：背贴南墙面、正面朝南（世界 +Z 即平面 −z 方向，故不旋转）。
  const ac = createAcOutdoorUnit(materials, { detailed: true });
  ac.rotation.y = 0;
  ac.position.set(u(75), FLOOR_2, Z(u(380)));
  ac.name = '空调外机 · 西南卫生间顶';
  parent.add(registerBuildingPiece(ac, {
    name: '空调外机 · 西南卫生间顶', room: '卫生间', floor: '一层',
    material: '白色喷涂钢板 / 深色风扇腔 / 同心护罩环 / 百叶出风区',
    desc: '置于西南卫生间南墙顶外挑楼板上的分体式空调外机，850×300×580mm，背面贴南墙面（z3.96），正面朝南，底坐板顶 3.750。含圆角外壳与顶盖、风扇腔与扇叶、同心护罩环、右侧百叶、铭牌、左侧盘管护网、检修阀盖与冷媒管。',
  }));
}

// 一层堂屋西墙顶部外挑楼板：z13.24~14.44，自西墙面向西外挑 600，板厚 150，顶面与二层楼面 3.750 齐平。
function createHallWestCantileverSlab(parent, materials) {
  // 西墙 I5 轴线 x5.22、厚 120（皮 5.16/5.28）：板向东嵌 120 入墙，向西外挑 600（x4.56~5.16 外露）。
  const slab = box(u(72), u(15), u(120), materials.trim, u(492), FLOOR_2 - u(7.5), Z(u(1384)));
  slab.name = '堂屋西墙顶外挑楼板';
  parent.add(registerBuildingPiece(slab, {
    name: '堂屋西墙顶外挑楼板', room: '堂屋', floor: '一层',
    material: '钢筋混凝土 / 白色抹灰',
    desc: '一层堂屋西墙（I5，轴线 x5.22）顶部外挑楼板：z13.24~14.44，自西墙面 x5.16 向西外挑 600mm，板厚 150mm，顶面与二层楼面 3.750 齐平。',
  }));
  // 板上空调外机：背贴西墙面、正面朝西。
  const ac = createAcOutdoorUnit(materials);
  ac.rotation.y = -Math.PI / 2;
  ac.position.set(u(500), FLOOR_2, Z(u(1384)));
  ac.name = '空调外机 · 堂屋西墙顶';
  parent.add(registerBuildingPiece(ac, {
    name: '空调外机 · 堂屋西墙顶', room: '堂屋', floor: '一层',
    material: '白色喷涂钢板 / 深色风扇格栅',
    desc: '置于堂屋西墙顶外挑楼板上的分体式空调外机，850×300×580mm，背面贴西墙面（x5.16），正面朝西，底坐板顶 3.750。',
  }));
}

const WING_ROOF = {
  x1: u(138), x2: u(792), ridgeX: u(465),
  south: u(-12), north: u(378), ridgeZ1: u(315), ridgeZ2: u(705),
  eaveY: ROOF_EAVE, ridgeY1: u(855), ridgeY2: u(879.8),
};

// PDF 披屋侧坡是沿“南檐角—北脊端”对折的两个三角面，不能按水平屋脊近似。
const WING_TRIANGLES = [
  [[WING_ROOF.x1, WING_ROOF.south, WING_ROOF.eaveY], [WING_ROOF.x2, WING_ROOF.south, WING_ROOF.eaveY], [WING_ROOF.ridgeX, WING_ROOF.ridgeZ1, WING_ROOF.ridgeY1]],
  [[WING_ROOF.x1, WING_ROOF.south, WING_ROOF.eaveY], [WING_ROOF.ridgeX, WING_ROOF.ridgeZ1, WING_ROOF.ridgeY1], [WING_ROOF.ridgeX, WING_ROOF.ridgeZ2, WING_ROOF.ridgeY2]],
  [[WING_ROOF.x1, WING_ROOF.south, WING_ROOF.eaveY], [WING_ROOF.ridgeX, WING_ROOF.ridgeZ2, WING_ROOF.ridgeY2], [WING_ROOF.x1, WING_ROOF.north, WING_ROOF.eaveY]],
  [[WING_ROOF.x2, WING_ROOF.south, WING_ROOF.eaveY], [WING_ROOF.ridgeX, WING_ROOF.ridgeZ2, WING_ROOF.ridgeY2], [WING_ROOF.ridgeX, WING_ROOF.ridgeZ1, WING_ROOF.ridgeY1]],
  [[WING_ROOF.x2, WING_ROOF.south, WING_ROOF.eaveY], [WING_ROOF.x2, WING_ROOF.north, WING_ROOF.eaveY], [WING_ROOF.ridgeX, WING_ROOF.ridgeZ2, WING_ROOF.ridgeY2]],
];

function wingRoofSurfaceY(x, planZ) {
  for (const [a, b, c] of WING_TRIANGLES) {
    const denominator = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]);
    const wa = ((b[1] - c[1]) * (x - c[0]) + (c[0] - b[0]) * (planZ - c[1])) / denominator;
    const wb = ((c[1] - a[1]) * (x - c[0]) + (a[0] - c[0]) * (planZ - c[1])) / denominator;
    const wc = 1 - wa - wb;
    if (wa >= -0.000001 && wb >= -0.000001 && wc >= -0.000001) {
      return wa * a[2] + wb * b[2] + wc * c[2];
    }
  }
  return WING_ROOF.eaveY;
}

function createIntegratedRoof(group, materials) {
  const roofMaterial = materials.roof.clone();
  Object.assign(roofMaterial, {
    transparent: false, opacity: 1, alphaTest: 0, depthTest: true, depthWrite: true,
    colorWrite: true, blending: THREE.NormalBlending, side: THREE.DoubleSide,
  });
  roofMaterial.needsUpdate = true;

  const left = ROOF_LEFT;
  const right = ROOF_RIGHT;
  const ridgeZ = ROOF_RIDGE_Z;
  const ridgeY = RIDGE;
  // 屋面（瓦面）落檐标高 7.050（1-1 剖面），天沟挡水墙顶 7.350 另用 ROOF_EAVE。
  const eaveY = ROOF_SURF_EAVE;
  const notchX1 = u(1041);
  const notchX2 = u(1229);
  const notchZ = u(992);
  const w = WING_ROOF;

  // 主屋顶不对称双坡：屋面抬至山墙/斜梁顶（檐口 7.350 → 屋脊 9.850），屋脊偏北至 F 轴线 9220。
  // 南坡在 x1.62~7.92、z<7.17 区域让给 x4.77 四坡屋面，故拆为西、东两段 + 中段过渡。
  const hipX = u(477), hipZ1 = u(327), hipZ2 = u(717), hipY = u(895);
  const southMidY = roofSurfaceY(hipZ2); // z7.17 处主南坡标高
  group.add(roofPanel([
    [left, eaveY, ROOF_SOUTH], [u(162), eaveY, ROOF_SOUTH],
    [u(162), ridgeY, ridgeZ], [left, ridgeY, ridgeZ],
  ], roofMaterial));
  group.add(roofPanel([
    [u(792), eaveY, ROOF_SOUTH], [right, eaveY, ROOF_SOUTH],
    [right, ridgeY, ridgeZ], [u(792), ridgeY, ridgeZ],
  ], roofMaterial));
  // 南坡中段过渡：x1.62~7.92、z7.17~9.22，以 x4.77 斜梁为脊（8.95→9.85），两侧落至主南坡。
  group.add(roofPanel([[u(162), southMidY, hipZ2], [hipX, hipY, hipZ2], [hipX, ridgeY, ridgeZ]], roofMaterial));
  group.add(roofPanel([[u(162), southMidY, hipZ2], [hipX, ridgeY, ridgeZ], [u(162), ridgeY, ridgeZ]], roofMaterial));
  group.add(roofPanel([[hipX, hipY, hipZ2], [u(792), southMidY, hipZ2], [u(792), ridgeY, ridgeZ]], roofMaterial));
  group.add(roofPanel([[hipX, hipY, hipZ2], [u(792), ridgeY, ridgeZ], [hipX, ridgeY, ridgeZ]], roofMaterial));
  // x4.77 四坡屋面：覆盖 x1.62~7.92、z0.12~7.17；屋脊为水平梁 x4.77（z3.27~7.17，顶 8.95），
  // 四坡水至檐口（z0.12 / z4.02 @ 7.35），再经 x4.77 斜梁过渡到主屋脊（9.85）。
  group.add(roofPanel([[u(162), eaveY, u(12)], [u(792), eaveY, u(12)], [hipX, hipY, hipZ1]], roofMaterial));
  group.add(roofPanel([[u(162), eaveY, u(12)], [u(162), eaveY, ROOF_SOUTH], [hipX, hipY, hipZ2], [hipX, hipY, hipZ1]], roofMaterial));
  group.add(roofPanel([[u(792), eaveY, u(12)], [hipX, hipY, hipZ1], [hipX, hipY, hipZ2], [u(792), eaveY, ROOF_SOUTH]], roofMaterial));
  group.add(roofPanel([[u(162), eaveY, ROOF_SOUTH], [u(792), eaveY, ROOF_SOUTH], [hipX, hipY, hipZ2]], roofMaterial));
  // 补齐南坡缺口：四坡屋面北缘（斜谷线）与主南坡、过渡段之间各留下一块三角形空隙，
  // 以「主南坡檐口点—四坡脊点—过渡段下缘点」三点封闭，三边分别与山墙线、斜谷线、过渡段下缘重合。
  group.add(roofPanel([[u(162), eaveY, ROOF_SOUTH], [hipX, hipY, hipZ2], [u(162), southMidY, hipZ2]], roofMaterial));
  group.add(roofPanel([[u(792), eaveY, ROOF_SOUTH], [u(792), southMidY, hipZ2], [hipX, hipY, hipZ2]], roofMaterial));
  const notchTop = roofSurfaceY(notchZ);
  // 主北坡屋脊带：抬升天沟西端（x0.78）以西不再向北铺瓦，故从 x0.78 起，西侧由抬升段截断片收口。
  group.add(roofPanel([
    [u(78), notchTop, notchZ], [right, notchTop, notchZ],
    [right, ridgeY, ridgeZ], [u(78), ridgeY, ridgeZ],
  ], roofMaterial));
  // 北坡主瓦面（天井以西段）：x5.22 以东才延伸至原北檐口 z14.44；
  // x5.22 以西已由抬升屋面与补段覆盖，不得再向抬升天沟挡水墙以北挑出瓦面。
  group.add(roofPanel([
    [u(522), eaveY, ROOF_NORTH], [notchX1, eaveY, ROOF_NORTH],
    [notchX1, notchTop, notchZ], [u(522), notchTop, notchZ],
  ], roofMaterial));
  group.add(roofPanel([
    [notchX2, eaveY, ROOF_NORTH], [right, eaveY, ROOF_NORTH],
    [right, notchTop, notchZ], [notchX2, notchTop, notchZ],
  ], roofMaterial));
  // 北坡西段（x<5.22）局部抬高：屋面沿 x4.77 以西下至抬升天沟/斜梁顶（挡水墙顶 8.015）。
  const liftedY = ROOF_EAVE + u(66.5);
  // 抬升天沟西段挡水墙沟侧面在 z13.12（墙厚 120、中心 z13.06），屋顶北缘不得越出墙外进入天沟。
  // 抬升段西端 x0.78 以西的屋面整体截断至 z9.82，不再形成悬挑屋角。
  const gutterWallFaceZ = u(1312);
  const liftCutZ = u(982);
  const liftRidgeZ = (x) => ridgeZ + (u(932) - ridgeZ) * (x - left) / (u(522) - left);
  const liftNorthZ = (x) => (x < u(438) ? u(1312) : u(1322));
  const liftYAt = (x, z) => ridgeY + (liftedY - ridgeY) * (z - liftRidgeZ(x)) / (liftNorthZ(x) - liftRidgeZ(x));
  // 西端截断片：x−0.72~0.78，仅保留到 z9.82。
  group.add(roofPanel([
    [left, ridgeY, ridgeZ], [u(78), ridgeY, liftRidgeZ(u(78))],
    [u(78), liftYAt(u(78), liftCutZ), liftCutZ], [left, liftYAt(left, liftCutZ), liftCutZ],
  ], roofMaterial));
  // 天沟覆盖段：x0.78~4.38，北缘压回挡水墙沟侧面 z13.12。
  group.add(roofPanel([
    [u(78), ridgeY, liftRidgeZ(u(78))], [u(438), ridgeY, liftRidgeZ(u(438))],
    [u(438), liftedY, gutterWallFaceZ], [u(78), liftedY, gutterWallFaceZ],
  ], roofMaterial));
  // 东端衔接段：x4.38~5.22，北缘保持 z13.22 与补段相接。
  group.add(roofPanel([
    [u(438), ridgeY, liftRidgeZ(u(438))], [u(522), ridgeY, u(932)],
    [u(522), liftedY, u(1322)], [u(438), liftedY, u(1322)],
  ], roofMaterial));
  // 补段：沿轴线④北段墙（z13.22~14.32，顶 8.015→7.35）下坡至主檐口，避免该墙顶穿出主北坡。
  // 西界取抬升天沟东端 x4.38，不压到天沟；东界 x5.22 与主北坡西端相接。
  group.add(roofPanel([
    [u(438), ROOF_EAVE + u(66.5), u(1322)], [u(522), ROOF_EAVE + u(66.5), u(1322)],
    [u(522), u(735), u(1432)], [u(438), u(735), u(1432)],
  ], roofMaterial));

  // 前部披屋关于 x=4650 对称，屋脊按 PDF 从 8.550 升至 8.798。
  group.add(roofPanel([
    [w.x1, eaveY, w.south], [w.x2, eaveY, w.south], [w.ridgeX, w.ridgeY1, w.ridgeZ1],
  ], roofMaterial));
  group.add(roofPanel([
    [w.x1, eaveY, w.south], [w.ridgeX, w.ridgeY1, w.ridgeZ1],
    [w.ridgeX, w.ridgeY2, w.ridgeZ2], [w.x1, eaveY, w.north],
  ], roofMaterial));
  group.add(roofPanel([
    [w.x2, eaveY, w.south], [w.x2, eaveY, w.north],
    [w.ridgeX, w.ridgeY2, w.ridgeZ2], [w.ridgeX, w.ridgeY1, w.ridgeZ1],
  ], roofMaterial));

  // 天沟截面：底板顶面与檐口楼板同高（y7.050，板底向下 80），挡水墙自楼板起砌至 7.350，沟深 300；dy 为整段竖向抬升。
  const gutterX = (x1, x2, outerZ, rearZ, target = group, rear = true, dy = 0) => {
    const concrete = materials.gutterConcrete;
    const direction = Math.sign(rearZ - outerZ);
    const outerWallZ = outerZ - direction * u(5);
    const rearWallZ = rearZ + direction * u(6);
    target.add(box(x2 - x1, u(8), Math.abs(rearZ - outerZ), concrete,
      (x1 + x2) / 2, EAVE - u(4) + dy, Z((outerZ + rearZ) / 2)));
    const frontBottom = EAVE;
    target.add(box(x2 - x1, ROOF_EAVE - frontBottom, u(10), concrete,
      (x1 + x2) / 2, (ROOF_EAVE + frontBottom) / 2 + dy, Z(outerWallZ)));
    const capZs = [outerWallZ];
    if (rear) {
      target.add(box(x2 - x1, ROOF_EAVE - EAVE, u(12), concrete,
        (x1 + x2) / 2, (ROOF_EAVE + EAVE) / 2 + dy, Z(rearWallZ)));
      capZs.push(rearWallZ);
    }
    for (const z of capZs) {
      target.add(box(x2 - x1, u(4), u(14), concrete,
        (x1 + x2) / 2, ROOF_EAVE + u(2) + dy, Z(z)));
    }
  };
  const gutterZ = (outerX, rearX, z1, z2, target = group) => {
    const concrete = materials.gutterConcrete;
    const direction = Math.sign(rearX - outerX);
    const outerWallX = outerX - direction * u(5);
    const rearWallX = rearX + direction * u(6);
    target.add(box(Math.abs(rearX - outerX), u(8), z2 - z1, concrete,
      (outerX + rearX) / 2, EAVE - u(4), Z((z1 + z2) / 2)));
    target.add(box(u(10), ROOF_EAVE - EAVE, z2 - z1, concrete,
      outerWallX, (ROOF_EAVE + EAVE) / 2, Z((z1 + z2) / 2)));
    target.add(box(u(12), ROOF_EAVE - EAVE, z2 - z1, concrete,
      rearWallX, (ROOF_EAVE + EAVE) / 2, Z((z1 + z2) / 2)));
    for (const x of [outerWallX, rearWallX]) {
      target.add(box(u(14), u(4), z2 - z1, concrete,
        x, ROOF_EAVE + u(2), Z((z1 + z2) / 2)));
    }
  };
  // 7 段天沟各建独立子组并注册拾取标签（名称唯一），详情面板可逐段点选。
  const gutterSpecs = [
    { name: '阁楼 · 天沟 · 南主天沟西段', desc: '主屋面南檐天沟西段（x−0.72~1.62），轴线②~⑥ 之间无天沟。', fn: (g) => gutterX(left, u(162), ROOF_SOUTH_OUTER, ROOF_SOUTH, g) },
    { name: '阁楼 · 天沟 · 南主天沟东段西截', desc: '主屋面南檐天沟东段 x7.92~13.12，北挡水墙南移 0.40m 回至 C 线 z4.02；轴线②~⑥ 之间无天沟。', fn: (g) => gutterX(u(792), u(1312), ROOF_SOUTH_OUTER, u(396), g) },
    { name: '阁楼 · 天沟 · 南主天沟东段东截', desc: '主屋面南檐天沟东段 x13.12~18.52，南挡水墙自檐口南移 0.70m 至 z2.87，北挡水墙 z4.02。', fn: (g) => gutterX(u(1312), right, u(292), u(396), g) },
    { name: '阁楼 · 天沟 · 北天沟西段（抬升南移段）', desc: '北檐天沟 x0.78~4.38，整段抬升 0.665m（挡水墙顶 8.015），z13.12~13.52（已整体北移 0.12m）。', fn: (g) => gutterX(u(78), u(438), u(1352), u(1312), g, true, u(66.5)) },
    { name: '阁楼 · 天沟 · 北天沟西段（原段位）', desc: '北檐天沟 x4.38~10.41 原位段，z14.44~14.84（已整体北移 0.12m）；中段 x10.41~12.29 为露天天井开口。', fn: (g) => gutterX(u(438), notchX1, u(1484), u(1444), g) },
    { name: '阁楼 · 天沟 · 北天沟东段', desc: '主屋面北檐东段天沟 x12.29~18.52，z14.44~14.84（已整体北移 0.12m）；中段 x10.41~12.29 为露天天井开口。', fn: (g) => gutterX(notchX2, right, u(1484), u(1444), g) },
    { name: '阁楼 · 天沟 · 披屋南天沟', desc: '前部披屋南檐天沟（x1.38~7.92，z≈−0.20），接檐口出挑。', fn: (g) => gutterX(w.x1, w.x2, w.south - ROOF_GUTTER_WIDTH, w.south, g) },
    { name: '阁楼 · 天沟 · 披屋西天沟', desc: '披屋西侧南北向天沟，东挡水墙位于 x1.62（原 x1.44，整体东移 180mm），收披屋西坡落水。', fn: (g) => gutterZ(u(116), u(156), w.south, w.north, g) },
    { name: '阁楼 · 天沟 · 披屋东天沟', desc: '披屋东侧南北向天沟（x≈8.01，z−0.12~3.78），收披屋东坡落水。', fn: (g) => gutterZ(w.x2 + ROOF_GUTTER_WIDTH, w.x2, w.south, w.north, g) },
  ];
  for (const spec of gutterSpecs) {
    const gutterGroup = new THREE.Group();
    gutterGroup.name = spec.name;
    spec.fn(gutterGroup);
    group.add(registerBuildingPiece(gutterGroup, {
      name: spec.name, room: '阁楼屋面', floor: '阁楼',
      material: '现浇混凝土天沟 / 挡水墙压顶',
      desc: spec.desc,
    }));
  }

  // 光伏阵列：南主天沟东段东截（x13.12~18.52，沟内净宽 z2.92~3.96）沟内并列 4 块，
  // 板面与阁楼楼板（7.050）成 30°、正面朝南（南低北高），支架落于沟底。
  // 名称含「天沟」→ 与天沟同入 Gutters 图层，不随屋面整体抬高 100mm。
  const pvFrameMat = new THREE.MeshStandardMaterial({ color: 0x9aa2a8, roughness: 0.36, metalness: 0.72 });
  const pvFaceMat = new THREE.MeshPhysicalMaterial({
    color: 0x162b40, roughness: 0.14, metalness: 0.42, clearcoat: 0.85, clearcoatRoughness: 0.08,
  });
  const pvTilt = THREE.MathUtils.degToRad(30);
  const pvW = u(120); // 单块板宽（沿天沟长度方向）
  const pvL = u(90); // 单块板斜长，水平投影 0.78、竖向升 0.45
  const pvMidZ = u(340); // 板面中心平面 z（板面占 3.01~3.79）
  const pvMidY = u(734.5); // 板面中心标高，低端板底 7.10、高端板顶 7.59
  const pvY = (planZ) => pvMidY + (planZ - pvMidZ) * Math.tan(pvTilt);
  for (let i = 0; i < 4; i += 1) {
    const xc = u(1387) + i * u(130);
    const g = new THREE.Group();
    // 组件本体与受光面在未旋转子组内叠放，整体绕 x 轴转 30°（南端低、北端高）。
    const module = new THREE.Group();
    module.add(box(pvW, u(3), pvL, pvFrameMat, 0, 0, 0));
    module.add(box(pvW - u(6), u(1.5), pvL - u(6), pvFaceMat, 0, u(2.2), 0));
    module.rotation.x = pvTilt;
    g.add(module);
    // 前后立柱：南端近零高（贴沟底），北端撑至板底，落点均在天沟净宽内。
    for (const lz of [u(306), u(374)]) {
      const localX = 0;
      g.add(beamBetween(
        [localX, EAVE - pvMidY, pvMidZ - lz],
        [localX, pvY(lz) - u(1.5) - pvMidY, pvMidZ - lz],
        u(8), materials.dark,
      ));
    }
    g.position.set(xc, pvMidY, Z(pvMidZ));
    group.add(registerBuildingPiece(g, {
      name: `阁楼 · 光伏板 · 南主天沟东段东截（${i + 1}）`, room: '阁楼屋面', floor: '阁楼',
      material: '单晶硅光伏组件 / 铝合金边框 / 深色钢支架',
      desc: `南主天沟东段东截沟内并列光伏板（第 ${i + 1} 块，x${(xc).toFixed(2)}）：4 块沿沟长并列，板面与阁楼楼板成 30°、正面朝南（南低北高），支架落于沟底 7.050，板面占 z3.01~3.79。`,
    }));
  }

  // 天井维持露天，仅以两侧三角山面封住坡屋顶切口。
  // 山面底边必须止于实际瓦面北檐 ROOF_NORTH；ROOF_NORTH_OUTER 属于天沟外沿，
  // 误用外沿会让白色三角墙额外越过屋面边界 400mm。
  for (const x of [notchX1, notchX2]) {
    group.add(roofPanel([
      [x, eaveY, notchZ], [x, eaveY, ROOF_NORTH], [x, notchTop, notchZ],
    ], materials.wall));
  }

  // 主楼顺水条（博风板）：高端 9.85；低端精确落在对应段天沟内挡水墙顶，不越过墙，多余部分去掉。
  const rafterHighY = RIDGE;
  const rafterLowY = ROOF_EAVE;
  // 各低端落点 = 对应段天沟内挡水墙（墙厚 120，中心在檐线内侧 60）
  const southWestWallZ = ROOF_SOUTH + u(6); // 南主天沟西段内墙 z4.08
  const southEastWallZ = u(396) + u(6); // 南主天沟东段内墙 z4.02
  const northEastWallZ = u(1444) - u(6); // 北天沟东段内墙 z14.38
  // 屋面博风板 / 屋脊各自独立打标，名称唯一。
  const tagRoof = (piece, name, material, desc) => registerBuildingPiece(piece, {
    name, room: '阁楼屋面', floor: '阁楼', material, desc,
  });
  group.add(tagRoof(beamBetween([left, rafterLowY, Z(southWestWallZ)], [left, rafterHighY, Z(ridgeZ)], u(16), materials.dark, u(12)),
    '阁楼 · 博风板 · 南坡西博风板（x−0.72）', '深色木博风板', '南坡西端博风板：低端落南主天沟西段内墙顶 7.350（z4.08），高端屋脊 9.850。'));
  group.add(tagRoof(beamBetween([right, rafterLowY, Z(southEastWallZ)], [right, rafterHighY, Z(ridgeZ)], u(16), materials.dark, u(12)),
    '阁楼 · 博风板 · 南坡东博风板（x18.52）', '深色木博风板', '南坡东端博风板：低端落南主天沟东段内墙顶 7.350（z4.02），高端屋脊 9.850。'));
  group.add(tagRoof(beamBetween([left, rafterHighY, Z(ridgeZ)], [left, liftYAt(left, liftCutZ), Z(liftCutZ)], u(16), materials.dark, u(12)),
    '阁楼 · 博风板 · 北坡西博风板（x−0.72，截断段）', '深色木博风板', '北坡西端博风板：低端随屋面截断线落 z9.82（标高 9.568），高端屋脊 9.850。'));
  group.add(tagRoof(beamBetween([right, rafterHighY, Z(ridgeZ)], [right, rafterLowY, Z(northEastWallZ)], u(16), materials.dark, u(12)),
    '阁楼 · 博风板 · 北坡东博风板（x18.52）', '深色木博风板', '北坡东端博风板：低端落北天沟东段内墙顶 7.350（z14.38），高端屋脊 9.850。'));
  const wingBargeSpecs = [
    { ax: w.x1, az: w.south, bx: w.ridgeX, bz: w.ridgeZ1, by: w.ridgeY1, name: '阁楼 · 博风板 · 披屋西南博风板', desc: '披屋西南博风板：檐口（x1.38，z−0.12）→ 屋脊端（x4.65，z3.15）。' },
    { ax: w.x2, az: w.south, bx: w.ridgeX, bz: w.ridgeZ1, by: w.ridgeY1, name: '阁楼 · 博风板 · 披屋东南博风板', desc: '披屋东南博风板：檐口（x7.92，z−0.12）→ 屋脊端（x4.65，z3.15）。' },
    { ax: w.x1, az: w.north, bx: w.ridgeX, bz: w.ridgeZ2, by: w.ridgeY2, name: '阁楼 · 博风板 · 披屋西北博风板', desc: '披屋西北博风板：檐口（x1.38，z3.78）→ 屋脊端（x4.65，z7.05）。' },
    { ax: w.x2, az: w.north, bx: w.ridgeX, bz: w.ridgeZ2, by: w.ridgeY2, name: '阁楼 · 博风板 · 披屋东北博风板', desc: '披屋东北博风板：檐口（x7.92，z3.78）→ 屋脊端（x4.65，z7.05）。' },
  ];
  for (const s of wingBargeSpecs) {
    group.add(tagRoof(beamBetween([s.ax, eaveY, Z(s.az)], [s.bx, s.by, Z(s.bz)], u(16), materials.dark, u(12)),
      s.name, '深色木博风板', s.desc));
  }
  group.add(tagRoof(beamBetween([left, ridgeY + u(5), Z(ridgeZ)], [right, ridgeY + u(5), Z(ridgeZ)], u(16), materials.roofEdge),
    '阁楼 · 屋脊 · 主屋脊', '金属屋脊压顶', '主屋顶屋脊梁：x−0.72~18.52，z9.22，标高约 10.000。'));
  group.add(tagRoof(beamBetween(
    [w.ridgeX, w.ridgeY1 + u(1.5), Z(w.ridgeZ1)], [w.ridgeX, w.ridgeY2 + u(1.5), Z(w.ridgeZ2)],
    u(10), materials.roofEdge, u(6),
  ), '阁楼 · 屋脊 · 披屋屋脊', '金属屋脊压顶 100×60mm',
  '披屋屋脊压顶：沿屋面脊线设置，中心高出屋面15mm，截面100×60mm；与四坡水平屋脊留10mm横向净距。'));

  // x4.77 四坡屋脊压顶：beamBetween 传入标高为梁中心，梁顶比板面高 60mm，加压顶盖住穿透。
  group.add(tagRoof(beamBetween(
    [hipX, hipY + u(1.5), Z(hipZ1)], [hipX, hipY + u(1.5), Z(hipZ2)],
    u(12), materials.roofEdge, u(6),
  ), '阁楼 · 屋脊 · 四坡屋脊（水平段）', '金属屋脊压顶 120×60mm',
  '四坡水平屋脊压顶：x4.77，z3.27~7.17；中心高出屋面15mm，截面120×60mm；与披屋屋脊相邻但不重叠。'));
  group.add(tagRoof(beamBetween(
    [hipX, hipY + u(1.5), Z(hipZ2)], [hipX, ridgeY + u(1.5), Z(ridgeZ)],
    u(12), materials.roofEdge, u(6),
  ), '阁楼 · 屋脊 · 四坡屋脊（斜段）', '金属屋脊压顶 120×60mm',
  '四坡斜屋脊压顶：x4.77，z7.17~9.22；与水平段采用同一120×60mm截面，连续接至主屋脊。'));
  // 四坡斜脊压顶：盖住 4 根对角斜梁（梁顶穿出板面 60mm）。
  const hipRidgeSpecs = [
    { ax: hipX, az: hipZ2, ay: hipY, bx: u(792), bz: ROOF_SOUTH, by: eaveY, name: '阁楼 · 屋脊 · 四坡东南斜脊' },
    { ax: hipX, az: hipZ2, ay: hipY, bx: u(162), bz: ROOF_SOUTH, by: eaveY, name: '阁楼 · 屋脊 · 四坡西南斜脊' },
    { ax: hipX, az: hipZ1, ay: hipY, bx: u(792), bz: u(12), by: eaveY, name: '阁楼 · 屋脊 · 四坡东北斜脊' },
    { ax: hipX, az: hipZ1, ay: hipY, bx: u(162), bz: u(12), by: eaveY, name: '阁楼 · 屋脊 · 四坡西北斜脊' },
  ];
  for (const s of hipRidgeSpecs) {
    group.add(tagRoof(beamBetween(
      [s.ax, s.ay + u(8), Z(s.az)], [s.bx, s.by + u(8), Z(s.bz)],
      u(14), materials.roofEdge, u(10),
    ), s.name, '金属屋脊压顶', `四坡斜脊压顶（${s.name}）：盖住对角斜梁穿透。`));
  }

  // 瓦垄：南坡缓、北坡陡，各自坡长等距分布；四坡、过渡、抬高、补段标高取对应坡面真实高度。
  const battenH = (x1, x2, z, y) => group.add(
    beamBetween([x1, y, Z(z)], [x2, y, Z(z)], u(2.2), materials.roofEdge, u(3.5)));
  const battenS = (x1, y1, x2, y2, z) => group.add(
    beamBetween([x1, y1, Z(z)], [x2, y2, Z(z)], u(2.2), materials.roofEdge, u(3.5)));
  // 四坡北坡（三角形 z4.02~7.17）高度仅随 z；x 截线随 z 向脊 x4.77 收缩。
  const hipNorthH = (z) => eaveY + (hipY - eaveY) * (z - ROOF_SOUTH) / (hipZ2 - ROOF_SOUTH);
  const hipNorthX = (z) => {
    const tt = (z - ROOF_SOUTH) / (hipZ2 - ROOF_SOUTH);
    return [u(162) + (hipX - u(162)) * tt, u(792) - (u(792) - hipX) * tt];
  };
  // 四坡南坡（三角形 z0.12~3.27）
  const hipSouthH = (z) => eaveY + (hipY - eaveY) * (z - u(12)) / (hipZ1 - u(12));
  const hipSouthX = (z) => {
    const tt = (z - u(12)) / (hipZ1 - u(12));
    return [u(162) + (hipX - u(162)) * tt, u(792) - (u(792) - hipX) * tt];
  };
  // 过渡段脊线高度（x4.77，z7.17→9.22：8.95→9.85）
  const ridgeHipH = (z) => hipY + (ridgeY - hipY) * (z - hipZ2) / (ridgeZ - hipZ2);
  // 北坡抬高段 quad 左右两端 z 相差 100（左 13.12 / 右 13.22），需按两端真实标高斜放瓦垄。
  const raiseYL = (z) => ridgeY + (ROOF_EAVE + u(66.5) - ridgeY) * (z - ridgeZ) / (u(1312) - ridgeZ);
  const raiseYR = (z) => ridgeY + (ROOF_EAVE + u(66.5) - ridgeY) * (z - ridgeZ) / (u(1322) - ridgeZ);
  // 补段（z13.22→8.015 至 z14.32→7.35）两端 z 相同，标高仅随 z。
  const patchH = (z) => (ROOF_EAVE + u(66.5)) + (u(735) - (ROOF_EAVE + u(66.5))) * (z - u(1322)) / (u(1432) - u(1322));

  // 南坡瓦垄：西段 left~1.62、东段 7.92~right 取主南坡；中段 1.62~7.92 取四坡北坡/过渡标高。
  for (let i = 1; i < 27; i += 1) {
    const t = i / 27;
    const zS = ridgeZ + (ROOF_SOUTH - ridgeZ) * t;
    const yS = roofSurfaceY(zS) + u(3.5);
    battenH(left, u(162), zS, yS);
    battenH(u(792), right, zS, yS);
    if (zS < hipZ2) {
      const [xL, xR] = hipNorthX(zS);
      battenH(xL, xR, zS, hipNorthH(zS) + u(3.5));
    } else if (zS > hipZ2) {
      const yEdge = roofSurfaceY(zS) + u(3.5);
      const yHip = ridgeHipH(zS) + u(3.5);
      battenS(u(162), yEdge, hipX, yHip, zS);
      battenS(hipX, yHip, u(792), yEdge, zS);
    }
  }
  // 四坡南坡瓦垄（z0.12~3.27）
  for (let i = 1; i < 9; i += 1) {
    const z = u(12) + (hipZ1 - u(12)) * i / 9;
    const [xL, xR] = hipSouthX(z);
    battenH(xL, xR, z, hipSouthH(z) + u(3.5));
  }
  // 北坡瓦垄：x<5.22 抬高段/补段取对应标高，其余取主北坡（天井处断开）。
  for (let i = 1; i < 27; i += 1) {
    const t = i / 27;
    const zN = ridgeZ + (ROOF_NORTH - ridgeZ) * t;
    const yN = roofSurfaceY(zN) + u(3.5);
    if (zN <= u(1322)) {
      // 抬升段西端 x0.78 以西的屋面已截断至 z9.82，瓦垄不得留在截断区悬空。
      const xStart = zN > liftCutZ ? u(78) : left;
      const yStart = raiseYL(zN) + (raiseYR(zN) - raiseYL(zN)) * (xStart - left) / (u(522) - left);
      battenS(xStart, yStart + u(3.5), u(522), raiseYR(zN) + u(3.5), zN);
    } else if (zN <= u(1432)) {
      battenH(u(438), u(522), zN, patchH(zN) + u(3.5));
    }
    // x5.22 以西为抬升段/补段，主北坡瓦垄只能从 x5.22 起，避免瓦垄越过挡水墙悬空。
    const mainL = u(522);
    if (zN < notchZ) {
      battenH(mainL, right, zN, yN);
    } else {
      battenH(mainL, notchX1, zN, yN);
      battenH(notchX2, right, zN, yN);
    }
  }
}

function createAttic(group, materials) {
  const roofClearance = u(2);
  const atticCounts = new Map();
  const mainRoofY = (z) => roofSurfaceY(Math.max(ROOF_SOUTH, Math.min(ROOF_NORTH, z)));
  const wingRoofY = (x, z) => {
    if (z > WING_ROOF.north) return mainRoofY(z);
    const roofX = x + (x < WING_ROOF.ridgeX ? -u(10) : u(10));
    return wingRoofSurfaceY(roofX, Math.max(WING_ROOF.south, z));
  };

  // 按真实双坡轮廓放样墙体；跨屋脊时显式加入脊点，不再以四边形代替人字山墙。
  const profileWallZ = (x, z1, z2, heightAt, openings = [], right = true) => {
    const samples = [z1, z2];
    for (let z = z1 + u(20); z < z2; z += u(20)) samples.push(z);
    for (const z of [ROOF_RIDGE_Z, WING_ROOF.ridgeZ1]) {
      if (z > z1 && z < z2) samples.push(z);
    }
    samples.sort((a, b) => a - b);
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(z2 - z1, 0);
    for (let i = samples.length - 1; i >= 0; i -= 1) {
      const z = samples[i];
      shape.lineTo(z - z1, Math.max(u(4), heightAt(z) - EAVE - roofClearance));
    }
    shape.closePath();

    const actualOpeningHeight = (opening) => {
      const bottom = opening.bottom || 0;
      const leftZ = opening.z - opening.width / 2;
      const rightZ = opening.z + opening.width / 2;
      const available = Math.min(heightAt(leftZ), heightAt(rightZ)) - EAVE - roofClearance;
      return Math.min(opening.height, available - bottom);
    };
    // 洞口必须完整落在墙段内，且左右上角均低于斜屋面；不可用最小高度兜底制造越界小洞。
    const validOpenings = openings.filter((opening) => {
      const leftZ = opening.z - opening.width / 2;
      const rightZ = opening.z + opening.width / 2;
      const bottom = opening.bottom || 0;
      const height = actualOpeningHeight(opening);
      const valid = Number.isFinite(leftZ) && Number.isFinite(rightZ)
        && Number.isFinite(bottom) && Number.isFinite(opening.height)
        && opening.width > 0 && opening.height > 0
        && leftZ >= z1 - 1e-6 && rightZ <= z2 + 1e-6
        && height >= u(10);
      if (!valid) console.warn('[house] Skip attic opening outside wall/roof profile:', opening);
      return valid;
    });
    for (const opening of validOpenings) {
      const left = opening.z - opening.width / 2 - z1;
      const rightEdge = opening.z + opening.width / 2 - z1;
      const bottom = opening.bottom || 0;
      const top = bottom + actualOpeningHeight(opening);
      const hole = new THREE.Path();
      hole.moveTo(left, bottom);
      hole.lineTo(left, top);
      hole.lineTo(rightEdge, top);
      hole.lineTo(rightEdge, bottom);
      hole.closePath();
      shape.holes.push(hole);
    }
    const wall = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, {
      depth: u(20), bevelEnabled: false,
    }), materials.wall);
    wall.rotation.y = Math.PI / 2;
    wall.position.set(x - u(10), EAVE, Z(z1));
    wall.castShadow = true;
    wall.receiveShadow = true;
    group.add(wall);
    registerBuildingPiece(wall, {
      category: 'wall',
      name: '阁楼 · 墙 · x' + x.toFixed(2) + ' · z' + z1.toFixed(2) + '~' + z2.toFixed(2),
      room: '阁楼墙体',
      floor: '阁楼',
      material: '现浇混凝土墙',
      desc: '阁楼斜顶墙体，x=' + x.toFixed(2) + 'm，z=' + z1.toFixed(2) + '~' + z2.toFixed(2) + 'm，按屋面坡度收头。',
    });

    for (const opening of validOpenings) {
      const height = actualOpeningHeight(opening);
      let feature;
      if (opening.kind === 'opening') continue;
      else if (opening.kind === 'vent') feature = createLouver(materials, opening.width, height);
      else if (opening.kind === 'door') feature = createInteriorDoor(materials, opening.width, height);
      else if (opening.kind === 'glassdoor') feature = createGlassDoor(materials, opening.width, height);
      else if (opening.kind === 'securitydoor') feature = createSecurityDoor(materials, opening.width, height);
      else feature = createWindow(materials, { ...opening, height });
      // 山墙厚 200mm；门窗模型内部的窗框中心已偏置 +60mm。
      // 将窗框外缘控制在墙面外约 10mm，避免沿墙外偏移 125mm 造成视角轮廓穿墙。
      const profileFeatureOffset = Math.min(0.0125, u(20) / 2 - 0.1075);
      feature.position.set(
        x + (right ? profileFeatureOffset : -profileFeatureOffset),
        EAVE + (opening.bottom || 0) + height / 2,
        Z(opening.z),
      );
      feature.rotation.y = right ? Math.PI / 2 : -Math.PI / 2;
      group.add(feature);
      registerFacadeOpening(feature, {
        ...opening, width: opening.width, height, code: opening.code,
      }, { floor: '阁楼', room: '阁楼山墙' }, atticCounts);
    }
  };

  // 南侧披屋及其两侧墙按披屋面收口；北侧墙顶收至连续坡屋面檐口下。
  // A 线(z0.12) 至 C 线(z4.02) 之间主楼墙体已按图纸全部去掉：
  // 披屋两道侧山墙、A 线矮墙、东侧 z2.92 墙段及 z2.92~3.13 东外墙段均不建。
  facadeX(materials, group, u(162), u(522), u(1312), EAVE, u(32), [], true, materials.wall, u(20));
  // H 线(z14.32) 东西向两段墙已去掉
  // 东外墙北端矮墙(z13.00~14.32) 已并入东山墙北段（z9.22~14.42 线性墙顶）。

  // 阁楼墙顶必须跟随整体抬高后的屋面（ROOF_LIFT=100mm）。
  // profileWallZ 会再扣 roofClearance；这里预补 20mm，并留 10mm 藏缝，
  // 使墙顶最终位于抬高后瓦面下方 10mm，避免出现可见透光缝。
  const gableTop = (zA, yA, zB, yB) => (z) => yA + (yB - yA) * (z - zA) / (zB - zA);
  const roofWallTop = (nominalY) => nominalY + ROOF_LIFT + roofClearance - u(1);
  const gableZA = u(922), gableYA = roofWallTop(RIDGE);
  const gableZB = u(1442), gableYB = roofWallTop(u(735));

  // 东西山墙具有完整的人字形轮廓，BY1509 百叶直接落在对应洞口内。
  // 西山墙 z4.02~9.22 线性墙顶：南端 7.350→北端 9.850（含 z680 百叶）。
  // 东山墙分两段，均为线性墙顶：南坡 z4.02~9.22（南端 7.350→北端 9.850，z0.313~4.02 多余段已去掉，含 z810 百叶）；北坡 z9.22~14.42（南端 9.850→北端 7.350，含 z1060 百叶）。两段在 z9.22 处顶高一致，连续无台阶。
  profileWallZ(u(12), u(402), u(922), gableTop(u(402), roofWallTop(u(735)), u(922), roofWallTop(RIDGE)), [
    { z: u(787), width: u(150), height: u(90), bottom: u(60), kind: 'vent', room: '西山墙', code: 'BY1' },
  ], false);
  profileWallZ(u(162), u(922), u(1312), gableTop(u(922), roofWallTop(RIDGE), u(1312), roofWallTop(ROOF_EAVE + u(66.5))), [
    { z: u(1057), width: u(150), height: u(90), bottom: u(60), kind: 'vent', room: '轴线②山墙', code: 'BY2' },
  ], false);
  profileWallZ(u(1792), u(402), u(922), gableTop(u(402), roofWallTop(u(735)), u(922), roofWallTop(RIDGE)), [
    { z: u(787), width: u(150), height: u(90), bottom: u(60), kind: 'vent', room: '东山墙南坡', code: 'BY3' },
  ], true);
  profileWallZ(u(1792), gableZA, gableZB, gableTop(gableZA, gableYA, gableZB, gableYB), [
    { z: u(1060), width: u(150), height: u(90), bottom: u(60), kind: 'vent', room: '东山墙北坡', code: 'BY4' },
  ], true);

  // 楼梯间、天井及东侧房间隔墙均按同一屋面板底标高收头。
  // 轴线③隔墙：已东移 1.9m 至 x7.12；南北贯通 z9.22~14.42。
  profileWallZ(u(712), gableZA, gableZB, gableTop(gableZA, gableYA, gableZB, gableYB));
  // 轴线⑥隔墙：南北贯通 z9.22~14.42，按完整实体隔墙建模，不设置额外窗洞。
  profileWallZ(u(982), gableZA, gableZB, gableTop(gableZA, gableYA, gableZB, gableYB));
  // 轴线⑦隔墙：南北贯通 z9.22~14.42（原 z7.24~9.22 延伸段及北段矮墙已删，与③⑥统一）。
  profileWallZ(u(1312), gableZA, gableZB, gableTop(gableZA, gableYA, gableZB, gableYB));
  // 轴线④隔墙：z13.12~14.32（G~H 线）段，线性墙顶南端 8.015→北端 7.350。
  profileWallZ(u(522), u(1312), u(1432), gableTop(u(1312), roofWallTop(ROOF_EAVE + u(66.5)), u(1432), roofWallTop(u(735))));

  const fWallHeight = mainRoofY(u(922)) + ROOF_LIFT - EAVE - u(16); // F线整排墙顶低于抬高后的瓦面160mm，避免阁楼墙露出屋面
  facadeX(materials, group, u(12), u(162), u(922), EAVE,
    fWallHeight, [], true, materials.wall, u(20));
  facadeX(materials, group, u(162), u(522), u(922), EAVE, fWallHeight, [
    { x: u(462), width: u(120), height: u(187), bottom: 0, kind: 'opening' },
  ], true, materials.wall, u(20));
  facadeX(materials, group, u(522), u(982), u(922), EAVE, fWallHeight, [
    { x: u(767), width: u(90), height: u(220), bottom: 0, kind: 'door' },
  ], true, materials.wall, u(20));
  facadeX(materials, group, u(982), u(1312), u(922), EAVE, fWallHeight, [
    { x: u(1147), width: u(180), height: u(120), bottom: u(75), kind: 'vent', room: 'F线屋脊墙', code: 'BY5' },
  ], true, materials.wall, u(20));
  facadeX(materials, group, u(1312), u(1792), u(922), EAVE, fWallHeight, [
    { x: u(1552), width: u(120), height: u(187), bottom: 0, kind: 'opening' },
  ], true, materials.wall, u(20));
  // C 线楼梯间南墙西端与南主天沟东段西截对齐，仅保留 x7.92~13.12；墙高按原计算值减半。
  const cWallHeight = (mainRoofY(u(442)) + ROOF_LIFT - EAVE - u(1)) * 0.5;
  facadeX(materials, group, u(792), u(1312), u(442), EAVE,
    cWallHeight, [], false, materials.wall, u(20));

  // 阁楼墙体真实几何已在 facadeX、profileWallZ 中直接登记，无需透明代理拾取盒。
}

function createApron(group, materials) {
  // 散水：沿建筑西、北、东三侧外轮廓做 600 宽 × 450 高（−0.450~±0.000）基座带，前坪一侧不设。
  const W = 0.6;
  const H = 0.45;
  const add = (x1, x2, z1, z2) => group.add(box(x2 - x1, H, z2 - z1, materials.plinth,
    (x1 + x2) / 2, -H / 2, Z((z1 + z2) / 2)));
  // 西侧（含 x120 凹进段）
  add(1.02, 1.62, 0, 4.02);
  add(-0.48, 0.12, 4.02, 9.22);
  add(1.02, 1.62, 9.22, 13.12);
  // 北侧（含西翼退台处的南北向短带）
  add(1.62, 5.22, 13.12, 13.72);
  add(4.62, 5.22, 13.12, 14.32);
  add(5.22, 9.82, 14.32, 14.92);
  add(13.12, 18.04, 14.32, 14.92);
  // 东侧
  add(18.04, 18.64, 2.92, 14.44);
}

export function createHouse() {
  const root = new THREE.Group();
  root.name = 'PDFVilla';
  root.position.set(-PLAN_WIDTH / 2, 0, -PLAN_DEPTH / 2);
  const materials = createMaterials();
  const exterior1 = new THREE.Group();
  const exterior2 = new THREE.Group();
  const roof = new THREE.Group();
  const atticShell = new THREE.Group();
  exterior1.name = 'ExteriorFloor1';
  exterior2.name = 'ExteriorFloor2';
  roof.name = 'IntegratedRoof';
  atticShell.name = 'AtticShell';

  // 墙顶收进上层楼板厚度 20mm；楼板顶面与本层墙顶同标高会大面积 z-fighting。
  const wallCap = u(2);
  buildWalls(exterior1, materials, WALLS_F1, 0, FLOOR_2 - wallCap, true);
  buildWalls(exterior1, materials, WALLS_INT_F1, 0, FLOOR_2 - wallCap, false);
  createPlinth(exterior1, materials);
  createApron(exterior1, materials);
  buildWalls(exterior2, materials, WALLS_F2, FLOOR_2, EAVE - FLOOR_2 - wallCap, true);
  buildWalls(exterior2, materials, WALLS_INT_F2, FLOOR_2, EAVE - FLOOR_2 - wallCap, false);
  createBalcony(exterior2, materials);
  createEastCantileverSlab(exterior1, materials);
  createWestBathCantileverSlab(exterior1, materials);
  createHallWestCantileverSlab(exterior1, materials);
  createIntegratedRoof(roof, materials);
  createAttic(atticShell, materials);
  // 天沟抽成独立图层：阁楼视图隐藏整片屋面时，仅保留檐口天沟（挡水墙）参与呈现。
  const gutters = new THREE.Group();
  gutters.name = 'Gutters';
  for (const child of [...roof.children]) {
    if (child.userData.tag && String(child.userData.tag.name).includes('天沟')) {
      roof.remove(child);
      gutters.add(child);
    }
  }
  // 整个屋顶（瓦面、博风板、屋脊压顶、瓦垄、披屋面）统一抬高 100mm；天沟保持原位不动。
  roof.position.y += ROOF_LIFT;
  const interiors = createInteriors(materials);
  root.add(exterior1, exterior2, atticShell, roof, gutters, interiors.floor1, interiors.floor2, interiors.attic);
  const { lighting, ...interiorLayers } = interiors;
  root.userData.layers = { exterior1, exterior2, atticShell, roof, gutters, ...interiorLayers };
  root.userData.lighting = lighting;
  root.traverse((object) => {
    if (object.isMesh) {
      object.castShadow = !object.userData.tagbox && !object.userData.noShadow && !object.material.transparent;
      object.receiveShadow = true;
    }
  });
  return root;
}
