import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// BoxGeometry 按精确尺寸共享：大量墙段、家具和装饰使用重复尺寸，
// 共享不可变几何体可减少 CPU 分配与 GPU Buffer 重复占用；Mesh 的变换仍各自独立。
const BOX_GEOMETRY_CACHE = new Map();
export function getBoxGeometry(width, height, depth) {
  const key = `${width}|${height}|${depth}`;
  let geometry = BOX_GEOMETRY_CACHE.get(key);
  if (!geometry) {
    geometry = new THREE.BoxGeometry(width, height, depth);
    BOX_GEOMETRY_CACHE.set(key, geometry);
  }
  return geometry;
}

// ---------------------------------------------------------------------------
// 通用几何体缓存：按构造参数键共享同参数的几何体实例。
// 家具场景中大量重复尺寸（桌腿圆柱、圆角板、旋钮球、滚边圆环）反复构造，
// RoundedBoxGeometry 等构造成本远高于 BoxGeometry，缓存可显著降低构建期 CPU
// 与显存占用。共享前提是使用方不得就地修改几何体（translate/scale/rotate 等）；
// 仅变换 Mesh 的 position/quaternion/scale 不受影响。
// ---------------------------------------------------------------------------
const GEOMETRY_CACHE = new Map();
function cachedGeometry(key, create) {
  let geometry = GEOMETRY_CACHE.get(key);
  if (!geometry) {
    geometry = create();
    GEOMETRY_CACHE.set(key, geometry);
  }
  return geometry;
}

export function getRoundedBoxGeometry(width, height, depth, radius, segments = 2) {
  return cachedGeometry(`rbox|${width}|${height}|${depth}|${radius}|${segments}`,
    () => new RoundedBoxGeometry(width, height, depth, segments, radius));
}

export function getCylinderGeometry(
  radiusTop, radiusBottom, height, radialSegments = 32, heightSegments = 1,
  openEnded = false, thetaStart = 0, thetaLength = Math.PI * 2,
) {
  const key = `cyl|${radiusTop}|${radiusBottom}|${height}|${radialSegments}`
    + `|${heightSegments}|${openEnded}|${thetaStart}|${thetaLength}`;
  return cachedGeometry(key, () => new THREE.CylinderGeometry(
    radiusTop, radiusBottom, height, radialSegments, heightSegments, openEnded, thetaStart, thetaLength,
  ));
}

export function getSphereGeometry(
  radius, widthSegments = 32, heightSegments = 16,
  phiStart = 0, phiLength = Math.PI * 2, thetaStart = 0, thetaLength = Math.PI,
) {
  const key = `sph|${radius}|${widthSegments}|${heightSegments}`
    + `|${phiStart}|${phiLength}|${thetaStart}|${thetaLength}`;
  return cachedGeometry(key, () => new THREE.SphereGeometry(
    radius, widthSegments, heightSegments, phiStart, phiLength, thetaStart, thetaLength,
  ));
}

export function getTorusGeometry(radius, tube, radialSegments = 12, tubularSegments = 48, arc = Math.PI * 2) {
  const key = `tor|${radius}|${tube}|${radialSegments}|${tubularSegments}|${arc}`;
  return cachedGeometry(key, () => new THREE.TorusGeometry(radius, tube, radialSegments, tubularSegments, arc));
}
