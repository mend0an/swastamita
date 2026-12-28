// Merangkai semuanya, mengatur mutu otomatis, dan membuka window.__swastamita untuk alat ukur MCP.
import * as THREE from 'three';
import { Atmosphere, PRESETS } from './atmosphere.js';
import { Pipeline } from './pipeline.js';
import { PlanarMirror } from './mirror.js';
import { Rain } from './rain.js';
import { createSurfaceUniforms } from './surface.js';
import { noiseTexture } from './textures.js';
import { installSoftShadow } from './softshadow.js';
import { CUTOUTS } from './cutout.js';
import { LightBake } from './lightbake.js';
export const QUALITY = {
  rendah: { scale: .7, samples: 0, shadow: 1024, off: ['ao', 'shafts', 'mirror', 'contact', 'ssr', 'softShadows', 'parallax', 'dof'], rain: 3000 },
  sedang: { scale: .85, samples: 2, shadow: 2048, off: ['ao', 'ssr', 'softShadows', 'dof'], rain: 6000, mirror: .35 },
  tinggi: { scale: 1, samples: 4, shadow: 2048, off: [], rain: 9000, mirror: .5 },
  ultra: { scale: 1.5, samples: 4, shadow: 4096, off: [], rain: 9000, mirror: .75 },
};
export class Stage {
  constructor(canvas, { fov = 62, near = .15, far = 2600, quality = 'tinggi', preset = 'pagi', auto = false, dof = false } = {}) {
    this.dof = dof; this.sprites = [];
    const r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); r.toneMapping = THREE.NoToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; const soft = installSoftShadow(); r.info.autoReset = true;
    this.scene = new THREE.Scene(); this.camera = new THREE.PerspectiveCamera(fov, 1, near, far); this.noise = noiseTexture(); this.mirror = new PlanarMirror(); this.uniforms = createSurfaceUniforms(this.noise, this.mirror);
    this.atmosphere = new Atmosphere(r, this.scene, { noise: this.noise }); this.pipeline = new Pipeline(r, this.atmosphere); this.pipeline.surface = this.uniforms; this.rain = new Rain(); this.scene.add(this.rain); this.mirror.hide.push(this.rain); this.time = 0; this.dyn = 1; this.auto = auto; this.views = {}; this.hooks = [];
    const P = this.pipeline.on, S = this, flag = (get, set) => ({ get, set }); this.effects = Object.fromEntries(Object.keys(P).map(k => [k, flag(() => P[k], v => { P[k] = v; })]));
    Object.assign(this.effects, { mirror: flag(() => S.mirror.enabled, v => { S.mirror.enabled = v; }), shadows: flag(() => S.atmosphere.sun.castShadow, v => { S.atmosphere.sun.castShadow = v; S.atmosphere.sun.shadow.needsUpdate = true; }), wet: flag(() => !S.dry, v => { S.dry = !v; S.applyWeather(); }), rain: flag(() => !S.noRain, v => { S.noRain = !v; S.applyWeather(); }), softShadows: flag(() => S.atmosphere.soft, v => S.atmosphere.setSoft(v && soft)), subsurface: flag(() => S.uniforms.uSubOn.value > 0, v => { S.uniforms.uSubOn.value = v ? 1 : 0; }), rim: flag(() => S.uniforms.uRimOn.value > 0, v => { S.uniforms.uRimOn.value = v ? 1 : 0; }), lamps: flag(() => S.uniforms.uLampOn.value > 0, v => { S.uniforms.uLampOn.value = v ? 1 : 0; }), parallax: flag(() => S.uniforms.uParOn.value > 0, v => { S.uniforms.uParOn.value = v ? 1 : 0; }), projection: flag(() => S.uniforms.uPjOn.value > 0, v => { S.uniforms.uPjOn.value = v ? 1 : 0; }),
      bake: flag(() => S.uniforms.uBakeOn.value > 0, v => { if (S.lightBake) { S.lightBake.off = !v; S.uniforms.uBakeOn.value = v && S.lightBake.ready ? 1 : 0; } }), sprites: flag(() => !S.noSprites, v => { S.noSprites = !v; for (const s of S.sprites) s.visible = v; }), cutout: flag(() => !S.hardCut, v => { S.hardCut = !v; for (const m of CUTOUTS) if (m.alphaToCoverage !== v) { m.alphaToCoverage = v; m.needsUpdate = true; } }) });
    this.setQuality(quality); this.setPreset(preset);
    window.__swastamita = { version: 1, ready: false, renderer: r, scene: this.scene, camera: this.camera, effects: this.effects, views: this.views, presets: Object.keys(PRESETS), setPreset: n => this.setPreset(n), setQuality: n => { this.auto = false; this.setQuality(n); }, setView: n => this.setView(n), get quality() { return S.quality; }, get preset() { return S.preset; }, get stats() { return S.pipeline.stats; }, render: () => S.render(0) };
    addEventListener('resize', () => this.resize());
  }
  /** Sprite ikut suasana, waktu, dan tombol efek `sprites`. */
  addSprites(s) { this.sprites.push(s); s.light(this.atmosphere.state); s.visible = !this.noSprites; this.scene.add(s); this.mirror.hide.push(s); return s; }
  /** Memanggang cahaya langit dan pantulan matahari. Panggil setelah scene lengkap dan renderer.compileAsync selesai. */
  bakeLight(o) { this.lightBake = new LightBake(this, { ...o, hide: [this.rain, this.atmosphere.dome, ...this.sprites, ...(o.hide ?? [])] }); this.lightBake.bake(); return this.lightBake; }
  applyWeather() { const p = this.atmosphere.state, u = this.uniforms; u.uWet.value = this.dry ? 0 : p.wet; u.uRain.value = this.noRain ? 0 : p.rain; u.uNight.value = p.night; u.uRimSky.value.set(...p.horizon).addScaledVector(new THREE.Vector3(...p.glow), .3).multiplyScalar(p.env); }
  setPreset(n) { const p = typeof n === 'string' ? PRESETS[n] : n; if (!p) throw Error(`Preset tidak dikenal: ${n}`); this.preset = typeof n === 'string' ? n : 'khusus'; this.atmosphere.set(p); this.applyWeather(); this.pipeline.lost(); for (const s of this.sprites) s.light(p); this.onpreset?.(p); this.lightBake?.sun(); }
  setQuality(n) { const q = QUALITY[n]; if (!q) throw Error(`Mutu tidak dikenal: ${n}`); this.quality = n; this.q = q; for (const k of ['ao', 'shafts', 'mirror', 'contact', 'ssr', 'softShadows']) this.effects[k].set(!q.off.includes(k)); this.effects.parallax.set(!q.off.includes('parallax')); this.effects.dof.set(this.dof && !q.off.includes('dof')); this.pipeline.samples = q.samples; this.mirror.scale = q.mirror ?? .35; this.rain.geometry.instanceCount = Math.min(q.rain, this.rain.max); const s = this.atmosphere.sun.shadow; if (s.mapSize.x !== q.shadow) { s.mapSize.set(q.shadow, q.shadow); s.map?.dispose(); s.map = null; } this.atmosphere.last.x = 1e9; this.dyn = 1; this.resize(); this.onquality?.(n); }
  setView(n) { const v = this.views[n]; if (!v) throw Error(`Sudut tidak dikenal: ${n}`); this.camera.position.set(...v.from); this.camera.lookAt(...v.to); this.camera.updateMatrixWorld(); this.onview?.(n, v); }
  resize() { const w = innerWidth, h = innerHeight, k = Math.min(devicePixelRatio, 1.5) * Math.min(this.q.scale, this.q.scale > 1 ? this.q.scale / Math.min(devicePixelRatio, 1.5) : 1) * this.dyn; this.renderer.setPixelRatio(k); this.renderer.setSize(w, h, false); this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); this.pipeline.resize(w * k, h * k); this.mirror.resize(w * k, h * k); this.uniforms.uMirror.value = this.mirror.rt.texture; }
  /** Menurunkan resolusi dulu, lalu tingkat mutu, bila bingkai terlalu lama. */
  adapt(dt) {
    if (!this.auto || dt > .25) return; this.acc = (this.acc ?? 0) + dt; this.n = (this.n ?? 0) + 1; if (this.acc < 1.6) return; const ms = this.acc / this.n * 1000; this.acc = this.n = 0; const L = Object.keys(QUALITY), i = L.indexOf(this.quality);
    if (ms > 25) { if (this.dyn > .72) { this.dyn -= .14; this.resize(); } else if (i) this.setQuality(L[i - 1]); this.good = -4; } else if (ms < 18) { this.good = (this.good ?? 0) + 1; if (this.good > 3 && this.dyn < 1) { this.dyn = Math.min(1, this.dyn + .14); this.good = 0; this.resize(); } }
  }
  render(dt) { this.time += dt; this.adapt(dt); this.camera.updateMatrixWorld(); this.uniforms.uTime.value = this.time; for (const h of this.hooks) h(dt, this.time); this.atmosphere.update(this.camera, this.time); this.rain.update(this.camera, this.time, this.uniforms.uRain.value); for (const s of this.sprites) s.update(this.time); this.lightBake?.step(); const mir = this.mirror.enabled && (this.uniforms.uWet.value > .1 || !!this.mirror.always?.(this.camera)); this.uniforms.uMirrorOn.value = mir ? 1 : 0; const c = this.atmosphere.sun.shadow.camera; this.uniforms.uShadowSpan.value = c.far - c.near; if (mir) { const on = this.uniforms.uSsrOn; const was = on.value; on.value = 0; this.mirror.render(this.renderer, this.scene, this.camera); on.value = was; } this.pipeline.render(this.scene, this.camera, this.time); }
  start(step) { window.__swastamita.ready = true; let l = performance.now(); const f = t => { this.raf = requestAnimationFrame(f); const dt = Math.min(.1, (t - l) / 1000); l = t; step?.(dt); this.render(dt); }; this.raf = requestAnimationFrame(f); }
}
