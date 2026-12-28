// Animasi rangka (skeletal animation) untuk kerumunan: klip dipanggang ke tekstur, lalu tiap sosok dihitung GPU dalam satu draw call.
import * as THREE from 'three';
/** def: { nama: [induk | null, x, y, z] } posisi istirahat dalam ruang model. */
export function makeRig(def) {
  const bones = [], at = {}, rest = {}; for (const [name, [parent, x, y, z]] of Object.entries(def)) { const b = new THREE.Bone(), p = parent ? rest[parent] : [0, 0, 0]; b.name = name; rest[name] = [x, y, z]; b.position.set(x - p[0], y - p[1], z - p[2]); if (parent) at[parent].add(b); at[name] = b; bones.push(b); }
  const root = new THREE.Group(); for (const b of bones) if (!b.parent) root.add(b); root.updateMatrixWorld(true); return { root, bones, at, index: Object.fromEntries(bones.map((b, i) => [b.name, i])), skeleton: new THREE.Skeleton(bones) };
}
/** Bobot kulit: weight(x, y, z, i) => [[indeks tulang, bobot], ...], paling banyak empat dan berjumlah 1. */
export function skinGeometry(g, weight) {
  const P = g.attributes.position, I = new Uint16Array(P.count * 4), W = new Float32Array(P.count * 4); for (let i = 0; i < P.count; i++) weight(P.getX(i), P.getY(i), P.getZ(i), i).slice(0, 4).forEach(([b, w], k) => { I[i * 4 + k] = b; W[i * 4 + k] = w; });
  g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(I, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(W, 4)); return g;
}
/** Memanggang AnimationClip mana pun. rig: { root, skeleton } dari makeRig, atau { root: gltf.scene, skeleton: mesh.skeleton } dari glTF. */
export function bakeClips({ root, skeleton }, clips, { fps = 30, bind = new THREE.Matrix4() } = {}) {
  const n = skeleton.bones.length, info = {}, rows = [], M = new THREE.Matrix4(), mixer = new THREE.AnimationMixer(root), inv = bind.clone().invert();
  for (const clip of clips) { const frames = Math.max(2, Math.round(clip.duration * fps)), a = mixer.clipAction(clip).play(); info[clip.name] = { start: rows.length, frames, duration: clip.duration };
    for (let f = 0; f <= frames; f++) { a.time = clip.duration * (f % frames) / frames; mixer.update(0); root.updateMatrixWorld(true); const row = []; skeleton.bones.forEach((b, i) => { M.copy(inv).multiply(b.matrixWorld).multiply(skeleton.boneInverses[i]).multiply(bind); const e = M.elements; row.push(e[0], e[4], e[8], e[12], e[1], e[5], e[9], e[13], e[2], e[6], e[10], e[14]); }); rows.push(row); } // baris terakhir sama dengan yang pertama supaya putaran mulus
    a.stop(); }
  const d = new Uint16Array(n * 12 * rows.length); rows.forEach((r, y) => r.forEach((v, x) => { d[y * n * 12 + x] = THREE.DataUtils.toHalfFloat(v); }));
  const texture = new THREE.DataTexture(d, n * 3, rows.length, THREE.RGBAFormat, THREE.HalfFloatType); texture.minFilter = texture.magFilter = THREE.LinearFilter; texture.needsUpdate = true; return { texture, clips: info };
}
/** swSkin(awal, jumlah bingkai, fase 0..1): matriks kulit. Filter linear tekstur menghaluskan antarbingkai tanpa pembacaan tambahan. n = pengaruh tulang per titik (1 sampai 4), penentu utama biaya. */
export const skinGLSL = (n = 4) => `uniform sampler2D uBones;attribute vec4 skinIndex,skinWeight;
mat4 swSkin(float start,float frames,float ph){vec2 s=1./vec2(textureSize(uBones,0));float y=(start+fract(ph)*frames+.5)*s.y,x;vec4 a=vec4(0.),b=a,c=a;${Array.from({ length: n }, (_, i) => `x=skinIndex[${i}]*3.+.5;a+=skinWeight[${i}]*textureLod(uBones,vec2(x*s.x,y),0.);b+=skinWeight[${i}]*textureLod(uBones,vec2((x+1.)*s.x,y),0.);c+=skinWeight[${i}]*textureLod(uBones,vec2((x+2.)*s.x,y),0.);`).join('')}return mat4(a.x,b.x,c.x,0.,a.y,b.y,c.y,0.,a.z,b.z,c.z,0.,a.w,b.w,c.w,1.);}`;
const sisip = (m, bake, uTime, key) => { const dasar = m.onBeforeCompile, k0 = m.customProgramCacheKey?.bind(m); m.onBeforeCompile = (s, r) => { dasar?.call(m, s, r); s.uniforms.uBones = { value: bake.texture }; s.uniforms.uSkinT = uTime; s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${skinGLSL()}\nattribute vec4 aAnim;uniform float uSkinT;`).replace('void main() {', 'void main() {\nmat4 swM=swSkin(aAnim.x,aAnim.y,aAnim.z+aAnim.w*uSkinT);').replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal=mat3(swM)*objectNormal;').replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed=(swM*vec4(transformed,1.)).xyz;'); }; m.customProgramCacheKey = () => `${k0 ? k0() : ''}|rangka-${key}`; return m; };
/** Kerumunan berangka. items: [{ x, y, z, ry, s, clip, phase, speed, color }], speed = pengali kecepatan klip. */
export class SkinnedCrowd extends THREE.InstancedMesh {
  constructor(geometry, material, bake, items) {
    const g = geometry.clone(), t = { value: 0 }, first = Object.keys(bake.clips)[0], A = new Float32Array(items.length * 4); items.forEach((o, i) => { const c = bake.clips[o.clip ?? first]; if (!c) throw Error(`Klip tidak dikenal: ${o.clip}`); A.set([c.start, c.frames, o.phase ?? 0, (o.speed ?? 1) / c.duration], i * 4); }); g.setAttribute('aAnim', new THREE.InstancedBufferAttribute(A, 4));
    super(g, sisip(material, bake, t, 'warna'), items.length); const O = new THREE.Object3D(), C = new THREE.Color(); items.forEach((o, i) => { O.position.set(o.x, o.y ?? 0, o.z); O.rotation.y = o.ry ?? 0; O.scale.setScalar(o.s ?? 1); O.updateMatrix(); this.setMatrixAt(i, O.matrix); if (o.color !== undefined) this.setColorAt(i, C.set(o.color)); });
    this.time = t; this.customDepthMaterial = sisip(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), bake, t, 'dalam'); this.castShadow = this.receiveShadow = true; this.computeBoundingSphere(); this.boundingSphere.radius *= 1.2;
  }
  update(time) { this.time.value = time; }
}
/** Rangka manusia 1,7 m menghadap +Z. hemL/hemR menggerakkan ujung gamis atau rok. Tungkai bawah menempel di pinggul, bukan di paha, supaya telapak bisa dikunci ke tanah. */
export const humanRig = () => makeRig({ hips: [null, 0, .9, 0], chest: ['hips', 0, 1.2, 0], head: ['chest', 0, 1.52, 0], armL: ['chest', -.183, 1.36, 0], foreL: ['armL', -.21, 1.12, 0], armR: ['chest', .183, 1.36, 0], foreR: ['armR', .21, 1.12, 0], thighL: ['hips', -.09, .9, 0], shinL: ['hips', -.09, .49, 0], footL: ['hips', -.09, .08, 0], thighR: ['hips', .09, .9, 0], shinR: ['hips', .09, .49, 0], footR: ['hips', .09, .08, 0], hemL: ['hips', -.09, .9, 0], hemR: ['hips', .09, .9, 0] });
const ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
/** Bobot untuk humanRig. limb: 0 badan, 1/2 kaki kiri/kanan, 3/4 lengan kiri/kanan, 5/6 telapak kaki kiri/kanan. */
export function humanWeights(rig, limb, x, y) {
  const I = rig.index, S = limb % 2 ? 'L' : 'R', dua = (a, b, k) => k <= 0 ? [[I[a], 1]] : k >= 1 ? [[I[b], 1]] : [[I[a], 1 - k], [I[b], k]];
  if (limb > 4) return [[I['foot' + S], 1]]; if (limb > 2) return dua('fore' + S, 'arm' + S, ss(1.05, 1.19, y)); if (limb) return dua('shin' + S, 'thigh' + S, ss(.43, .55, y));
  if (y > 1.5) return dua('chest', 'head', ss(1.5, 1.56, y)); if (y >= .9) return dua('hips', 'chest', ss(1, 1.25, y)); const r = Math.min(1, (.9 - y) / .8) ** 2 * .8, k = ss(-.13, .13, x); return [[I.hips, 1 - r], [I.hemL, r * (1 - k)], [I.hemR, r * k]];
}
/** Satu kaki pada fase u: [maju, angkat, tunduk telapak]. 60% waktu menapak dan bergerak mundur secepat badan maju, jadi tidak meluncur. */
const langkah = (u, A) => { u -= Math.floor(u); const s = ss(.6, 1, u), t = ss(.4, .6, u); return [u < .6 ? A - 2 * A * u / .6 : -A + 2 * A * s, .075 * t * (1 - ss(.65, .95, u)) + .05 * Math.sin(Math.PI * Math.min(1, Math.max(0, (u - .6) / .4))), .62 * t * (1 - ss(.62, .88, u)) - .2 * (ss(.85, 1, u) + 1 - ss(0, .1, u))]; };
/** Klip jalan untuk humanRig. stride: jarak satu siklus (meter); putar pada kecepatan badan / stride. */
export function walkClip(rig, { name = 'walk', stride = 1.4, duration = 1, keys = 24 } = {}) {
  const T = [], tr = {}, q = new THREE.Quaternion(), X = new THREE.Vector3(1, 0, 0), put = (b, p, v) => (tr[`${b}.${p}`] ??= []).push(...v), rot = (b, a) => put(b, 'quaternion', q.setFromAxisAngle(X, a).toArray()), A = stride * .3;
  for (let i = 0; i <= keys; i++) { const u = i / keys, turun = -.02 * (1 + Math.cos(u * Math.PI * 4)); T.push(u * duration); put('hips', 'position', [0, .9 + turun, 0]); rot('head', .02 * Math.sin(u * Math.PI * 4)); put('chest', 'quaternion', q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), .07 * Math.sin(u * Math.PI * 2 + 1.2)).toArray());
    for (const [S, x, k] of [['L', -.09, langkah(u, A)], ['R', .09, langkah(u + .5, A)]]) {
      const vz = k[0], vy = .08 + k[1] - .9 - turun, D = Math.hypot(vz, vy), M = Math.max(1, D / .819), l = .41 * M, h = Math.sqrt(Math.max(l * l - D * D / 4, 0)), kz = vz / 2 - vy / D * h, ky = vy / 2 + vz / D * h; // lutut dari dua ruas sama panjang; M meregangkan sedikit saat langkah terpanjang
      rot('thigh' + S, Math.atan2(-kz, -ky)); put('thigh' + S, 'scale', [1, M, 1]); put('shin' + S, 'position', [x, ky, kz]); rot('shin' + S, Math.atan2(kz - vz, ky - vy)); put('shin' + S, 'scale', [1, M, 1]); put('foot' + S, 'position', [x, vy, vz]); rot('foot' + S, k[2]); put('hem' + S, 'position', [x, 0, k[0]]);
      rot('arm' + S, k[0] * 1.15); rot('fore' + S, -(.32 + Math.max(0, -k[0]) * 1.1)); } }
  return new THREE.AnimationClip(name, duration, Object.entries(tr).map(([n, v]) => new (n.endsWith('quaternion') ? THREE.QuaternionKeyframeTrack : THREE.VectorKeyframeTrack)(n, T, v)));
}
/** Klip berdiri: berat badan bergeser pelan dan dada bernapas. */
export function idleClip(rig, { name = 'idle', duration = 6, keys = 24 } = {}) {
  const T = [], tr = {}, q = new THREE.Quaternion(), e = new THREE.Euler(), put = (b, x, y, z) => (tr[b] ??= []).push(...q.setFromEuler(e.set(x, y, z)).toArray()); for (let i = 0; i <= keys; i++) { const a = i / keys * Math.PI * 2; T.push(i / keys * duration); put('chest', .012 * Math.sin(a * 2), .03 * Math.sin(a), .014 * Math.sin(a)); put('head', .03 * Math.sin(a * 2 + 1), .16 * Math.sin(a + .6), 0); for (const S of ['L', 'R']) { put('arm' + S, .03 * Math.sin(a + 1), 0, 0); put('fore' + S, -.2, 0, 0); } }
  return new THREE.AnimationClip(name, duration, Object.entries(tr).map(([b, v]) => new THREE.QuaternionKeyframeTrack(`${b}.quaternion`, T, v)));
}
