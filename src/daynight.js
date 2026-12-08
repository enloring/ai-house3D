import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';

const clamp01 = (value) => Math.min(1, Math.max(0, value));
const smoothstep = (edge0, edge1, value) => {
  const t = clamp01((value - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

export function formatTime(hours) {
  const wrapped = ((hours % 24) + 24) % 24;
  const h = Math.floor(wrapped);
  const m = Math.floor((wrapped - h) * 60);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function createStars() {
  const count = 900;
  const positions = new Float32Array(count * 3);
  let seed = 20261116;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < count; i += 1) {
    // 上半球随机分布，星点只出现在夜空，不参与光照与阴影。
    const theta = random() * Math.PI * 2;
    const phi = Math.acos(random() * 0.96);
    const radius = 118 + random() * 10;
    positions[i * 3] = Math.sin(phi) * Math.cos(theta) * radius;
    positions[i * 3 + 1] = Math.cos(phi) * radius + 2;
    positions[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * radius;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({
    color: 0xdfe9ff, size: 0.42, sizeAttenuation: true,
    transparent: true, opacity: 0, depthWrite: false, fog: false,
  });
  const stars = new THREE.Points(geometry, material);
  stars.visible = false;
  stars.frustumCulled = false;
  return stars;
}

/**
 * 24 小时昼夜系统：驱动太阳/月亮、Preetham 天空、环境反射、雾与曝光，
 * 并在太阳落到低角度时自动点亮室内灯、白天自动熄灭。
 */
export function createDayNightSystem({
  scene, renderer, sun, hemisphere, fill, lighting, onUpdate,
}) {
  const state = {
    hours: 10.5,
    auto: false,
    secondsPerDay: 120,
    dayFactor: 1,
    elevation: 1,
    lampLevel: 0,
    sunScale: 1,
  };

  const sunTarget = new THREE.Vector3(0, 1.6, 0);
  const sunDirection = new THREE.Vector3();
  const sky = new Sky();
  sky.scale.setScalar(180);
  sky.material.uniforms.sunPosition.value.set(0, 1, 0);
  scene.add(sky);

  const nightBackground = new THREE.Color(0x0a1324);
  const stars = createStars();
  scene.add(stars);

  const moon = new THREE.DirectionalLight(0x8fb2e6, 0);
  moon.position.set(-18, 26, -12);
  scene.add(moon);

  // 用程序化天空生成环境反射，保持材质高光与当前天色一致。
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environmentScene = new THREE.Scene();
  let environmentTarget = null;
  let lastEnvironmentHour = -100;
  let lastEnvironmentDay = false;

  const colorA = new THREE.Color();
  const colorB = new THREE.Color();
  const skyColorDay = new THREE.Color(0xdceeff);
  const skyColorDusk = new THREE.Color(0xffc294);
  const skyColorNight = new THREE.Color(0x27395c);
  const groundColorDay = new THREE.Color(0x67705b);
  const groundColorNight = new THREE.Color(0x161d28);
  const sunColorLow = new THREE.Color(0xffab61);
  const sunColorHigh = new THREE.Color(0xfff3df);
  const fogDay = new THREE.Color(0xc9d8d2);
  const fogDusk = new THREE.Color(0xd8a983);
  const fogNight = new THREE.Color(0x131c2e);
  const fillDay = new THREE.Color(0xc4dce8);
  const fillNight = new THREE.Color(0x9fb4d8);

  function updateEnvironment() {
    environmentScene.add(sky);
    const target = pmrem.fromScene(environmentScene, 0.02, 1, 400);
    scene.add(sky);
    if (environmentTarget) environmentTarget.dispose();
    environmentTarget = target;
    scene.environment = target.texture;
    lastEnvironmentHour = state.hours;
  }

  function applyLighting(dt) {
    const theta = ((state.hours - 6) / 24) * Math.PI * 2;
    const elevation = Math.sin(theta);
    const azimuth = Math.cos(theta);
    sunDirection.set(azimuth * 0.9, elevation, 0.45).normalize();
    state.elevation = elevation;
    const dayFactor = smoothstep(-0.06, 0.22, elevation);
    state.dayFactor = dayFactor;
    const warm = 1 - smoothstep(0.04, 0.52, Math.max(elevation, 0));
    state.warm = warm;
    const nightFactor = 1 - dayFactor;

    // 太阳绕建筑东升西落，阴影相机始终对准住宅中心。
    sun.position.copy(sunDirection).multiplyScalar(46).add(sunTarget);
    sun.target.position.copy(sunTarget);
    sun.target.updateMatrixWorld();
    sun.intensity = dayFactor * 3.2 * state.sunScale;
    sun.color.copy(colorA.copy(sunColorLow).lerp(sunColorHigh, smoothstep(0.02, 0.55, elevation)));

    moon.intensity = nightFactor * 0.5;
    moon.position.copy(sunDirection).multiplyScalar(-38);
    moon.position.y = Math.max(18, -sunDirection.y * 38);

    // 天空：白天 Preetham 大气散射，黄昏靠 Mie 前向散射出橙色霞光，夜晚切换为深色天幕与星点。
    const skyUniforms = sky.material.uniforms;
    skyUniforms.sunPosition.value.copy(sunDirection);
    skyUniforms.turbidity.value = 4.5;
    skyUniforms.rayleigh.value = 1.5 + warm * 1.2;
    skyUniforms.mieCoefficient.value = 0.004 + warm * 0.035;
    skyUniforms.mieDirectionalG.value = 0.8 + warm * 0.16;
    sky.visible = dayFactor > 0.015;
    scene.background = sky.visible ? null : nightBackground;
    stars.visible = nightFactor > 0.05;
    stars.material.opacity = nightFactor * 0.85;

    // 环境反射随时间低频更新，避免频繁重建 PMREM 造成主线程与 GPU 峰值卡顿；
    // 跨越昼夜边界时强制重建一次，让夜间环境贴图变为夜空（反射自然变暗）。
    // 反射强度改由每材质 envMapIntensity 分区控制，不再写全局 environmentIntensity。
    const dayNow = dayFactor > 0.02;
    if (dayNow !== lastEnvironmentDay
      || (dayNow && Math.abs(state.hours - lastEnvironmentHour) > 0.25)) {
      updateEnvironment();
      lastEnvironmentDay = dayNow;
    }

    hemisphere.color.copy(colorA.copy(skyColorNight).lerp(skyColorDay, dayFactor).lerp(skyColorDusk, warm * dayFactor * 0.55));
    hemisphere.groundColor.copy(colorB.copy(groundColorNight).lerp(groundColorDay, dayFactor));
    hemisphere.intensity = 0.19 + dayFactor * 0.66;
    fill.intensity = 0.12 + dayFactor * 0.4;
    fill.color.copy(colorA.copy(fillDay).lerp(fillNight, nightFactor));

    if (scene.fog) {
      scene.fog.color.copy(colorA.copy(fogNight).lerp(fogDay, dayFactor).lerp(fogDusk, warm * dayFactor * 0.65));
    }
    // ACES 下提高曝光基准（白天 1.5 / 夜间 1.15），配合 GTAO 保持暗部层次；
    // 日出/日落低角度时刻按 warm 因子回调至 ~1.2，避免高曝光冲淡霞光暖调。
    renderer.toneMappingExposure = (1.15 + dayFactor * 0.35) * (1 - warm * 0.2 * dayFactor);

    // 太阳低角度（傍晚/夜间）自动开灯，白天自动关灯，过渡平滑。
    const lampTarget = elevation < 0.14 ? 1 : 0;
    state.lampLevel += (lampTarget - state.lampLevel) * (1 - Math.exp(-dt * 1.6));
    if (lighting) {
      lighting.material.emissiveIntensity = 0.12 + state.lampLevel * 2.6;
      for (const lamp of lighting.lamps) {
        lamp.intensity = state.lampLevel * lamp.userData.maxIntensity;
      }
    }

    if (onUpdate) onUpdate(state);
  }

  return {
    state,
    update(dt) {
      if (state.auto) {
        state.hours = (state.hours + (dt * 24) / state.secondsPerDay) % 24;
      }
      applyLighting(dt);
    },
    setTime(hours) {
      state.hours = ((hours % 24) + 24) % 24;
      applyLighting(0);
    },
    setAuto(enabled) {
      state.auto = enabled;
    },
    setSpeed(secondsPerDay) {
      state.secondsPerDay = secondsPerDay;
    },
  };
}
