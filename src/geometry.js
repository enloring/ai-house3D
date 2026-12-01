import * as THREE from 'three';

// BoxGeometry 按精确尺寸共享：大量墙段、家具和装饰使用重复尺寸，
// 共享不可变几何体可减少 CPU 分配与 GPU Buffer 重复占用；Mesh 的变换仍各自独立。
const GEOMETRY_CACHE = new Map();

export function getSharedGeometry(key, factory) {
  let geometry = GEOMETRY_CACHE.get(key);
  if (!geometry) {
    geometry = factory();
    GEOMETRY_CACHE.set(key, geometry);
  }
  return geometry;
}

export function getBoxGeometry(width, height, depth) {
  const key = `box:${width}|${height}|${depth}`;
  return getSharedGeometry(key, () => new THREE.BoxGeometry(width, height, depth));
}

export function getGeometryCacheStats() {
  return { geometries: GEOMETRY_CACHE.size };
}

