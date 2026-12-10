// 施工图量取结果（单位：1 计数 = 10 mm，全部为整数）
// 数据来源：pdf/t20V2.pdf 矢量线，比例 1:100（1 m = 28.365 pt）
// 平面换算：x = (x_pt − 342.5)/28.365，z = (611.7 − y_pt)/28.365
//
// 墙记录：dir='x' 表示墙沿 X 方向（z=at）；dir='z' 表示沿 Z 方向（x=at）
// 洞口：from/to 为沿墙方向坐标，sill/head 为相对本层地面的高度
import { u } from './dimensions.js';

// ── 轴网（mm→计数） ──
export const AXIS = {
  x: { 1: 12, 2: 162, 3: 372, 4: 522, 5: 712, 6: 982, 7: 1312, 8: 1792 },
  z: { A: 12, C: 402, E: 592, F: 922, G: 1312, H: 1432 },
  west: 0, east: 1804, south: 0, north: 1444,
};

// ── 标高（计数） ──
export const LEVELS = {
  grade: -u(45), // −450
  courtyard: -u(15), // −150
  f1: 0,
  f2: u(375), // +3750
  terrace2: u(365), // +3650，露台
  eave: u(705),
  ridge: u(995),
};

// ── 一层外墙（240） ──
export const WALLS_F1 = [
  { id: 'E1', dir: 'x', at: u(12), from: u(162), to: u(800), t: u(24), openings: [
    { code: 'C2127', from: u(237), to: u(447), sill: u(45), head: u(315) }, // 卧室14.69 南窗：窗台下移到距室内地面 450
    { code: 'C1227', from: u(597), to: u(717), sill: u(45), head: u(315), room: '堂屋' }, // 麻将桌以南 南墙窗
  ] },
  { id: 'E2', dir: 'x', at: u(442), from: u(522), to: u(1312), t: u(24), openings: [
    { code: 'C1527', from: u(572), to: u(722), sill: u(45), head: u(315), room: '门厅' }, // 门厅 南窗（西）：窗台下移到距高坪 450
    { code: 'FDM1833', from: u(827), to: u(1007), sill: 0, head: u(330), kind: 'insulated' }, // 堂屋大门：保温防盗门
    { code: 'C1527', from: u(1107), to: u(1257), sill: u(45), head: u(315) }, // 堂屋 南窗（东）：窗台下移到距高坪 450
  ] },
  { id: 'E3', dir: 'x', at: u(292), from: u(1312), to: u(1804), t: u(24), openings: [
    { code: 'C3027', from: u(1402), to: u(1702), sill: u(45), head: u(315) }, // 客厅 南窗
  ] },
  { id: 'E4', dir: 'z', at: u(12), from: u(402), to: u(922), t: u(24), openings: [
    { code: 'C0921', from: u(447), to: u(537), sill: u(105), head: u(315) }, // 西南卫生间 西窗（整体降低 150mm）
    { code: 'C2127', from: u(652), to: u(862), sill: u(45), head: u(315) }, // 西南卫生间 西窗（原落地玻璃门改为窗）
  ] },
  { id: 'E5a', dir: 'z', at: u(162), from: u(0), to: u(402), t: u(24), openings: [] },
  { id: 'E5b', dir: 'z', at: u(162), from: u(922), to: u(1312), t: u(24), openings: [] },
  { id: 'E6', dir: 'z', at: u(1792), from: u(292), to: u(1444), t: u(24), openings: [
    { code: 'C1821', from: u(1107), to: u(1287), sill: u(105), head: u(315) }, // 厨房 东墙（整体抬高 150mm）
  ] },
  { id: 'E7a', dir: 'x', at: u(1432), from: u(522), to: u(982), t: u(24), openings: [
    { code: 'C0921', from: u(572), to: u(662), sill: u(105), head: u(315) }, // 北卫生间（整体降低 150mm）
    // 楼梯间通高 C1518：一层墙只开洞（带 kind:'opening'），完整窗框由 F2-N2 渲染，窗台绝对 y=2650mm。
    // 与二层 C1518 下半窗连续对洞；一层墙顶止于 3.73（预留 20mm 楼板收口），故洞口上沿取墙顶。
    { code: 'C1518', from: u(772), to: u(922), sill: u(265), head: u(373), kind: 'opening', room: '楼梯间' },
  ] },
  { id: 'E7b', dir: 'x', at: u(1432), from: u(1312), to: u(1804), t: u(24), openings: [] }, // 厨房北墙（烟道）
  { id: 'E8', dir: 'x', at: u(1312), from: u(162), to: u(522), t: u(24), openings: [
    { code: 'C2127', from: u(237), to: u(447), sill: u(45), head: u(315) }, // 卧室12.30 北窗（整体降低 450mm）
  ] },
  { id: 'E9', dir: 'z', at: u(800), from: u(0), to: u(280), t: u(24), openings: [], exteriorSide: 'positiveX' }, // 门厅东侧边界，外侧朝 +X；z2800~4420 为开口
  { id: 'E9b', dir: 'z', at: u(1312), from: u(292), to: u(442), t: u(24), openings: [] }, // 门廊东侧墙
  { id: 'E10b', dir: 'z', at: u(1312), from: u(922), to: u(1432), t: u(24), openings: [
    // 厨房西墙（天井侧）：南段改为 900×2200 防盗保温门（单扇钢制整板门）
    { code: 'M0922', from: u(954), to: u(1044), sill: 0, head: u(220), kind: 'securitydoor' },
    { code: 'C1821', from: u(1107), to: u(1287), sill: u(105), head: u(315) }, // 厨房西（天井）整体抬高 150mm
  ] },
  // 堂屋北墙临露天天井：按要求归入外墙（与 E10a 内外分类互换）；方位名由 WALL_ORIENTS 房间相对判定为北墙
  // 堂屋北墙朝露天天井一侧为室外：显式指定室外朝向天井（平面北/世界 -Z）
  { id: 'I7b', dir: 'x', at: u(922), from: u(982), to: u(1312), t: u(12), exteriorSide: 'negativeZ', openings: [
    // 图纸为 C1821 窗（多道平行线），不设门
    { code: 'C1821', from: u(1057), to: u(1237), sill: u(105), head: u(315) },  // 整体抬高 150mm
  ] },
  // 西北卧室南墙（z9220，t=120）：北面粉尺段临室外缺口、属建筑外围护，归入外墙表；
  // 室外面朝北（世界 -Z，平面北室外侧），显式 exteriorSide 修正装修朝向，命名随外墙格式。
  { id: 'I4', dir: 'x', at: u(922), from: u(12), to: u(522), t: u(12), exteriorSide: 'negativeZ', openings: [
    { code: 'M0922', from: u(410), to: u(500), sill: 0, head: u(220) }, // 西北卧室门（走廊侧）
  ] },
];

// ── 一层内墙（120） ──
export const WALLS_INT_F1 = [
  // x=3720 墙实测 240 厚（墙皮 3600/3840）：卫生间经 M0822 先进盥洗区，再由北侧 M0922 进走廊
  { id: 'I1', dir: 'z', at: u(372), from: u(402), to: u(922), t: u(24), openings: [
    { code: 'M0822', from: u(424), to: u(504), sill: 0, head: u(220) }, // 卫生间门（通盥洗区）
    { code: 'M0922', from: u(614), to: u(704), sill: 0, head: u(220) }, // 走廊门
  ] },
  // 按一层平面图，z4020 墙 x1800~2700 段为实墙，不设门洞。
  { id: 'I2', dir: 'x', at: u(402), from: u(12), to: u(372), t: u(12), openings: [] },
  { id: 'I3', dir: 'x', at: u(592), from: u(12), to: u(522), t: u(12), openings: [
    { code: 'M0922', from: u(410), to: u(500), sill: 0, head: u(220) },
  ] },
  // 南端止于 E1（室外一层 · 南墙 · 门厅）内墙面 z24，避免内墙端部嵌入外墙墙体。
  { id: 'I5', dir: 'z', at: u(522), from: u(24), to: u(1444), t: u(12), openings: [
    { code: '洞口', from: u(790), to: u(910), sill: 0, head: u(220), kind: 'opening' }, // 堂屋—楼梯间 1200 通洞（无门框门板）
    // 按一层平面图，x5220 墙 z3200~4200 段为实墙，不设门洞。
  ] },
  { id: 'I7a', dir: 'x', at: u(922), from: u(522), to: u(982), t: u(12), openings: [
    // 堂屋—楼梯前过厅 1200 洞口：实测图纸 z922 墙仅 x6540~9820 段为实墙
    { code: '洞口', from: u(534), to: u(654), sill: 0, head: u(220) },
    // x6540~9820 段为实墙（红框处无门洞），楼梯间改由 x7120 墙上的门进入
  ] },
  // 天井西墙（储藏室东墙）：按要求归入内墙（与 I7b 内外分类互换）；室外朝向天井（+X）
  // 内墙表默认不带「室外」前缀，此处显式指定与 F2-CW 一致的室外命名（东墙·天井为建筑整体方位惯例）
  { id: 'E10a', dir: 'z', at: u(982), from: u(922), to: u(1432), t: u(24), customName: '室外一层 · 东墙 · 天井', exteriorSide: 'positiveX', openings: [
    { code: 'C1515', from: u(994), to: u(1144), sill: u(90), head: u(240) }, // 天井西
  ] },
  { id: 'I7c', dir: 'x', at: u(922), from: u(1312), to: u(1804), t: u(12), openings: [
    // 厨房南墙 1800 洞口改为玻璃门（原木门）
    { code: 'M1822', from: u(1372), to: u(1552), sill: 0, head: u(220), kind: 'glassdoor' },
  ] },
  { id: 'I8a', dir: 'z', at: u(712), from: u(922), to: u(1432), t: u(12), openings: [
    // 楼梯前过厅—楼梯间 1180 通洞：南端自楼梯间南墙（z9220，120 厚）内表面 z9280 起
    { code: '洞口', from: u(928), to: u(1046), sill: 0, head: u(220), kind: 'opening' },
  ] },
  // x8450 处为两跑之间的梯井与扶手，不做实墙；梯下储藏室由楼梯间进入。
  // 盥洗区南墙（原 z11000 隔墙）按用户要求整道撤除，盥洗区向南开放。
  // 北卫生间南墙：按图纸补回隔墙，并向南移 700（z13120 → z12420），120 厚；门洞在墙东段
  { id: 'I8c', dir: 'x', at: u(1242), from: u(522), to: u(712), t: u(12), openings: [
    { code: 'M0822', from: u(615), to: u(695), sill: 0, head: u(220) },
  ] },
];

// ── 二层外墙（240，逐墙实测 page-3 矢量线；原点 X0=342.5pt、Y0=617.4pt） ──
// 西翼平面呈凹字形：西墙在 x=120（仅 z4020~9220 一段），南北两段退至 x=1620。
export const WALLS_F2 = [
  // 西翼南墙 z=120（x1620~7920）：C2124 西南卧室南窗、C1218 衣帽间9.99 南窗
  { id: 'F2-S', dir: 'x', at: u(12), from: u(162), to: u(792), t: u(24), openings: [
    { code: 'C2124', from: u(237), to: u(447), sill: u(30), head: u(270) }, // 西南卧室12.80 南窗：整体降低 300mm
    { code: 'C1218', from: u(597), to: u(717), sill: u(30), head: u(270) }, // 衣帽间9.99 南窗：整体降低 300mm
  ] },
  // 西墙 x=120（仅 z4020~9220）：C0918 西卫生间、C2124 衣帽间14.87
  { id: 'F2-W1', dir: 'z', at: u(12), from: u(402), to: u(922), t: u(24), openings: [
    { code: 'C0918', from: u(447), to: u(537), sill: u(90), head: u(270) },  // 西卫生间 整体降低 300mm
    { code: 'C2124', from: u(652), to: u(862), sill: u(30), head: u(270) },  // 衣帽间西窗 整体降低 300mm
  ] },
  // 西翼南北两段外墙 x=1620（平面凹进 1500）
  { id: 'F2-W2a', dir: 'z', at: u(162), from: u(0), to: u(402), t: u(24), openings: [] },
  { id: 'F2-W2b', dir: 'z', at: u(162), from: u(922), to: u(1312), t: u(24), openings: [] },
  // 西北卧室14.69 北墙 z=13120：C2124
  { id: 'F2-N1', dir: 'x', at: u(1312), from: u(162), to: u(522), t: u(24), openings: [
    { code: 'C2124', from: u(237), to: u(447), sill: u(30), head: u(270) },  // 整体降低 300mm
  ] },
  // 北墙 z=14320 中段（北卫生间 + 楼梯间）：C0918、C1518
  { id: 'F2-N2', dir: 'x', at: u(1432), from: u(522), to: u(982), t: u(24), openings: [
    { code: 'C0918', from: u(572), to: u(662), sill: u(90), head: u(270) },
    { code: 'C1518', from: u(772), to: u(922), sill: -u(110), head: u(130), room: '楼梯间' },
  ] },
  // 北墙 z=14320 东段（洗衣及晾衣区）：实体（女儿墙顶带 0406 屋面排气道，属屋顶构造）
  { id: 'F2-N3', dir: 'x', at: u(1432), from: u(1312), to: u(1804), t: u(24), openings: [] },
  // 东墙 x=17920：随客厅向南延伸至 z2920，与一楼客厅东墙对齐。
  // C1818 洗衣及晾衣区东窗（z11070~12870，净高 1800，整体抬高 300）
  { id: 'F2-E', dir: 'z', at: u(1792), from: u(292), to: u(1432), t: u(24), openings: [
    { code: 'C1818', from: u(1107), to: u(1287), sill: u(90), head: u(270) },
  ] },
  // 客厅南墙向南外延 1500 至 z2920，与一楼南墙对齐；墙南为 3.650 阳台。
  { id: 'F2-SE', dir: 'x', at: u(292), from: u(1312), to: u(1804), t: u(24), openings: [
    { code: 'C3024', from: u(1402), to: u(1702), sill: u(30), head: u(270) },  // 整体降低 300mm
  ] },
  // 外延段西侧外墙落在原有门廊东侧墙上，隔开客厅与西侧露台。
  { id: 'F2-SW', dir: 'z', at: u(1312), from: u(292), to: u(442), t: u(24), openings: [] },
  // 家庭厅南墙 z=4420（x5220~13120）：M3027 推拉门通主露台（露台 3.650：x7920~13120、z1720~4420）
  { id: 'F2-T', dir: 'x', at: u(442), from: u(522), to: u(1312), t: u(24), openings: [
    { code: 'M3027', from: u(902), to: u(1202), sill: 0, head: u(270), kind: 'slider' },
  ] },
  // 衣帽间9.99 东墙 x=7920（z0~4420，兼作主露台西缘，西立面随 x=7920 收齐）
  { id: 'F2-TW', dir: 'z', at: u(792), from: u(0), to: u(442), t: u(24), openings: [], exteriorSide: 'positiveX' }, // 衣帽间东侧边界，外侧朝 +X
  // 露天天井西墙 x=9820（z9220~14320，楼梯间与室外天井之间）：室外朝向天井（+X），装修/门窗朝天井侧
  { id: 'F2-CW', dir: 'z', at: u(982), from: u(922), to: u(1432), t: u(24), exteriorSide: 'positiveX', openings: [] },
  // 露天天井东墙 x=13120（z9220~14320，洗衣及晾衣区与室外天井之间）
  { id: 'F2-CE', dir: 'z', at: u(1312), from: u(922), to: u(1432), t: u(24), openings: [
    // 西墙上与东墙 C1818 相同位置（z1107~1287）、相同尺寸的窗
    { code: 'C1818', from: u(1107), to: u(1287), sill: u(90), head: u(270) },
  ] },
  // 露天天井南墙 z=9220（x9820~13120，家庭厅北墙）：C1818 朝天井；室外朝向天井（平面北/世界 -Z）
  { id: 'F2-C', dir: 'x', at: u(922), from: u(982), to: u(1312), t: u(24), exteriorSide: 'negativeZ', openings: [
    { code: 'C1818', from: u(1057), to: u(1237), sill: u(90), head: u(270) },  // 整体抬高 300mm
  ] },
  // 北卫生间南墙 z=9220（x5220~7120，隔家庭厅）
  { id: 'F2-BS', dir: 'x', at: u(922), from: u(522), to: u(712), t: u(24), openings: [] },
  // 客厅北墙 z=9220（x13120~18040，隔洗衣及晾衣区）：M0922 洗衣房门（x13120~14020）
  { id: 'F2-LN', dir: 'x', at: u(922), from: u(1312), to: u(1804), t: u(24), openings: [
    { code: 'M0922', from: u(1312), to: u(1402), sill: 0, head: u(220) },
  ] },
];

// ── 二层内墙（逐墙实测 page-3 矢量线） ──
// 降板房间：西卫生间（x120~2640 / z4020~5920）、北卫生间（x5220~7120 / z9220~14320），均降板 400。
export const WALLS_INT_F2 = [
  // ④轴墙 x=5220（240，通长 z0~14440）：
  // DK1222 衣帽间9.99 衣柜口、M0922 西南卧室门、M0922 盥洗区门、M0922 衣帽间14.87 门、M0822 北卫生间门
  { id: 'J4', dir: 'z', at: u(522), from: u(0), to: u(1444), t: u(24), openings: [
    // 两处纯门洞同名「窗」，按所连房间标注 room 区分
    { code: '洞口', from: u(247), to: u(367), sill: 0, head: u(220), kind: 'opening', room: '西南卧室' }, // 西南卧室—衣帽间9.99 北门（1200 纯门洞）
    { code: 'M0922', from: u(430), to: u(556), sill: 0, head: u(220), kind: 'opening' }, // 盥洗区—家庭厅（纯门洞，无门框门板）
    // 原 z6300~7200 衣帽间14.87—家庭厅门按用户要求南移，改为实墙（南侧门已改为 z4300~5560）
    { code: '洞口', from: u(960), to: u(1040), sill: 0, head: u(220), kind: 'opening', room: '西北卧室' }, // 西北卧室—北卫生间（纯门洞）
  ] },
  // 西卫生间南墙 z=4020（240，x120~3840；x3840 以东与西南卧室相通，图纸无墙）
  { id: 'J1', dir: 'x', at: u(402), from: u(12), to: u(384), t: u(24), openings: [] },
  // 西卫生间东侧隔断按用户要求由 10mm 通高玻璃墙改为普通墙（120），
  // 北端设常用卫生间门 M0822（内表面齐 J1 内表面 z4140、北端距 J3 内表面 40）。
  { id: 'J1b', dir: 'z', at: u(264), from: u(414), to: u(580), t: u(12), openings: [
    { code: 'M0822', from: u(496), to: u(576), sill: 0, head: u(220) },
  ] },
  // 盥洗台东侧挡墙：240 厚，西面与台面东缘齐平（x3600~3840，东面与南墙东端齐），
  // 自南墙北面 z4140 向北延伸 400 至 z4540
  { id: 'J2b', dir: 'z', at: u(372), from: u(414), to: u(454), t: u(24), openings: [] },
  // 盥洗凹位北侧墙（240）：北面与西端挡墙北端 z4540 齐平（即 z4300~4540），
  // 自 x3840 向东接 J4 内表面 x5100，门洞 900 偏东布置（x4100~5000）；
  // 该门洞（衣帽间 M0922 以南）按用户要求加木质门框门板。
  { id: 'J2c', dir: 'x', at: u(442), from: u(384), to: u(510), t: u(24), openings: [
    { code: 'M0922', from: u(410), to: u(500), sill: 0, head: u(220), kind: 'door' },
  ] },
  // 西卫生间 / 盥洗区北墙 z=5920（240，x120~5220）：仅保留 M0922 通衣帽间14.87；
  // 卫生间门按用户要求取消，北墙恢复为实墙。
  { id: 'J3', dir: 'x', at: u(592), from: u(12), to: u(522), t: u(24), openings: [
    { code: 'M0922', from: u(412), to: u(502), sill: 0, head: u(220) },
  ] },
  // 衣帽间14.87 北墙 z=9220（240，x120~5220）：M0822 通西北卧室14.69（洞口 1200，东距 J4 内表面 100）
  { id: 'J5', dir: 'x', at: u(922), from: u(12), to: u(522), t: u(24), openings: [
    { code: '洞口', from: u(380), to: u(500), sill: 0, head: u(220), kind: 'opening' },
  ] },
  // 北卫生间东墙 x=7120（120，z9220~14320，隔楼梯间）
  { id: 'J6', dir: 'z', at: u(712), from: u(922), to: u(1432), t: u(12), openings: [] },
  // 楼梯间南缘 z=9220（x7120~9820）：全开敞洞口，由家庭厅直接进楼梯间（图纸无门，不设栏杆）
  { id: 'J8', dir: 'x', at: u(922), from: u(712), to: u(982), t: u(12), openings: [
    { code: '洞口', from: u(716), to: u(978), sill: 0, head: u(220), kind: 'opening' },
  ] },
];

// 天井（露天）：x9820~13120、z9220~14320，屋面开洞 x10410~12290
export const COURTYARD = { x1: u(982), x2: u(1312), z1: u(922), z2: u(1432) };
export const ROOF_OPENING = { x1: u(1041), x2: u(1229), z1: u(992), z2: u(1432) };

// 各道墙所属房间（门窗详情面板用）
export const WALL_ROOMS = {
  E1: '门厅', E2: '堂屋', E3: '客厅', E4: '西南卫生间', E5a: '西南卧室', E5b: '西北卧室',
  E6: '厨房', E7a: '北卫生间', E7b: '厨房', E8: '卧室', E9: '门厅', E9b: '门廊',
  E10a: '天井', E10b: '厨房',
  I1: '卫生间', I2: '卫生间', I3: '卧室', I4: '西北卧室', I5: '堂屋',
  I7a: '堂屋', I7b: '堂屋', I7c: '堂屋', I8a: '楼梯间', I8c: '北卫生间',
  'F2-S': '西南卧室', 'F2-W1': '西卫生间', 'F2-W2a': '西南卧室', 'F2-W2b': '西北卧室',
  'F2-N1': '西北卧室', 'F2-N2': '北卫生间', 'F2-N3': '洗衣区', 'F2-E': '洗衣区',
  'F2-SE': '客厅', 'F2-SW': '客厅', 'F2-T': '家庭厅', 'F2-TW': '衣帽间',
  'F2-CW': '天井', 'F2-CE': '洗衣区', 'F2-C': '家庭厅', 'F2-BS': '北卫生间',
  'F2-LN': '客厅',
  J4: '家庭厅', J1: '西卫生间', J1b: '西卫生间', J2b: '西卫生间', J2c: '盥洗区', J3: '衣帽间',
  J5: '衣帽间', J6: '北卫生间', J8: '家庭厅',
};

// 墙方位名：按「楼层 + 房间 + 走向」分组做房间相对判定——
// 同房间同走向有两道以上墙时，at 较大者为远侧（dir='x'→北墙 / dir='z'→东墙），
// 较小者为近侧（南墙/西墙）；仅一道墙时退回建筑整体阈值（z>922 为北、x>900 为东）。
// 解决同房间平行外墙按整体阈值得到相同方位、组件树被迫追加（2）的问题。
function computeWallOrients() {
  const groups = new Map();
  const floors = [
    ['一层', WALLS_F1], ['一层', WALLS_INT_F1],
    ['二层', WALLS_F2], ['二层', WALLS_INT_F2],
  ];
  for (const [floor, list] of floors) {
    for (const wall of list) {
      const key = `${floor}|${WALL_ROOMS[wall.id] || ''}|${wall.dir}`;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(wall);
    }
  }
  const orients = new Map();
  for (const list of groups.values()) {
    const mean = list.reduce((sum, w) => sum + w.at, 0) / list.length;
    for (const wall of list) {
      // 多墙组按房间相对位置判远/近侧；单墙组退回建筑整体阈值
      const isFar = list.length > 1
        ? wall.at > mean
        : (wall.dir === 'x' ? wall.at > u(922) : wall.at > u(900));
      orients.set(wall.id, wall.dir === 'x'
        ? (isFar ? '北墙' : '南墙')
        : (isFar ? '东墙' : '西墙'));
    }
  }
  return orients;
}
export const WALL_ORIENTS = computeWallOrients();
