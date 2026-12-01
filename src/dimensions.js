// 统一尺寸系统：施工图最小标注单位为 10mm（1cm）。
// 全楼以「1 单位 = 10mm」作为计数单位（相当于设计图上的 1 像素），
// 所有平面、标高、墙厚尺寸都写成整数计数，再由 u() 统一换算为米。
export const UNIT_MM = 10;
export const UNIT = UNIT_MM / 1000;
export const u = (count) => count * UNIT;

// —— 总控制尺寸（计数，取自 PDF 标注 18040 × 14440） ——
export const PLAN_WIDTH = u(1804); // 18040
export const PLAN_DEPTH = u(1444); // 14440
export const FLOOR_2 = u(375);
export const EAVE = u(705);
export const RIDGE = u(1005); // 主屋脊提高 200mm，为阁楼 F 线墙段提供瓦面覆盖余量

// —— 主屋顶：南檐 C 线 4020、北檐落北天沟内挡水墙 14440、屋脊 F 线 9220（不对称双坡）——
// 屋面瓦面落到山墙/斜梁顶：南檐 7.350 → 屋脊 9.850 → 北檐 7.350；天沟挡水墙顶同 ROOF_EAVE=7.350。
export const ROOF_LEFT = u(-72);
export const ROOF_RIGHT = u(1852);
export const ROOF_GUTTER_WIDTH = u(40);
export const ROOF_SOUTH = u(402);
export const ROOF_NORTH = u(1444);
export const ROOF_SOUTH_OUTER = ROOF_SOUTH - ROOF_GUTTER_WIDTH;
export const ROOF_NORTH_OUTER = ROOF_NORTH + ROOF_GUTTER_WIDTH;
export const ROOF_RIDGE_Z = u(922);
export const ROOF_EAVE = u(735);
// 屋面（瓦面）檐口落点标高 7.350，与山墙/斜梁顶齐平；落水落入 300mm 深天沟（沟底 7.050）。
export const ROOF_SURF_EAVE = ROOF_EAVE;
// 屋面整体相对天沟挡水墙顶抬高 100mm：瓦口从挡水墙顶脱开，避免共面闪烁并留出可见瓦口。
export const ROOF_LIFT = u(10);
export const roofSurfaceY = (planZ) => (
  planZ <= ROOF_RIDGE_Z
    ? ROOF_SURF_EAVE + (RIDGE - ROOF_SURF_EAVE) * (planZ - ROOF_SOUTH) / (ROOF_RIDGE_Z - ROOF_SOUTH)
    : ROOF_SURF_EAVE + (RIDGE - ROOF_SURF_EAVE) * (ROOF_NORTH - planZ) / (ROOF_NORTH - ROOF_RIDGE_Z)
);

// —— 墙厚 ——
export const WALL_T = u(24); // 外墙 240
export const PARTITION_T = u(12); // 内墙 120

// —— 横向轴网 ①..⑧（x，自西外墙面 / 单位：计数） ——
// 尺寸链：120｜1500｜2100｜1500｜1900｜2700｜3300｜4800｜120 = 18040
export const X = {
  west: u(0),
  1: u(12),
  2: u(162),
  3: u(372),
  4: u(522),
  5: u(712),
  6: u(982),
  7: u(1312),
  8: u(1792),
  east: u(1804),
};

// —— 纵向轴网 A..H（planZ，自南外墙面 / 单位：计数） ——
// 尺寸链：120｜3900｜1900｜3300｜3900｜1200｜120 = 14440
export const ZA = {
  south: u(0),
  A: u(12),
  C: u(402),
  E: u(592),
  F: u(922),
  G: u(1312),
  H: u(1432),
  north: u(1444),
};

// 平面坐标 → 世界 z（南端 z=0 对应世界 +PLAN_DEPTH）
export const Z = (planZ) => PLAN_DEPTH - planZ;
