// Animasi sprite (flipbook): burung, asap, api, atau percikan dari satu atlas. Bingkai, arah hadap, dan lintasan dihitung GPU.
import * as THREE from 'three';
import { cutoutTexture } from './cutout.js';
/** Atlas dari fungsi gambar. draw(ctx, i, size) menggambar bingkai i pada kotak size x size. */
export function flipbook(draw, { frames = 8, cols = 4, size = 128, alphaTest = .5 } = {}) {
  const rows = Math.ceil(frames / cols), c = document.createElement('canvas'); c.width = cols * size; c.height = rows * size; const g = c.getContext('2d', { willReadFrequently: true }); for (let i = 0; i < frames; i++) { g.save(); g.beginPath(); g.rect(i % cols * size, (i / cols | 0) * size, size, size); g.clip(); g.translate(i % cols * size, (i / cols | 0) * size); draw(g, i, size); g.restore(); }
  return { texture: cutoutTexture(c, { alphaTest }), frames, cols, rows, alphaTest };
}
/**
 * items: [{ x, y, z, s, fps, phase, radius, speed, bob }]. radius > 0: berkeliling (x, z) sejauh radius dengan speed m/s, gambar dibalik mengikuti arah terbang.
 * blend: 'cutout' (tepi tegas, masuk kedalaman), 'alpha' (asap), 'add' (api). Atlas sendiri: { texture, frames, cols, rows }.
 */
export class Sprites extends THREE.Mesh {
  constructor(book, items, { blend = 'cutout', upright = false, lit = true } = {}) {
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-.5, -.5, 0, .5, -.5, 0, .5, .5, 0, -.5, .5, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const F = f => new THREE.InstancedBufferAttribute(new Float32Array(items.flatMap(f)), 4);
    g.setAttribute('iP', F(o => [o.x, o.y ?? 0, o.z, o.s ?? 1])); g.setAttribute('iA', F(o => [o.fps ?? 12, o.phase ?? 0, o.radius ?? 0, o.speed ?? 0])); g.setAttribute('iB', F(o => [o.bob ?? 0, 0, 0, 0])); g.instanceCount = items.length;
    const u = { uT: { value: book.texture }, uTime: { value: 0 }, uGrid: { value: new THREE.Vector3(book.cols, book.rows, book.frames) }, uLight: { value: new THREE.Vector3(1, 1, 1) }, uCut: { value: blend === 'cutout' ? book.alphaTest ?? .5 : 0 } };
    super(g, new THREE.ShaderMaterial({ uniforms: u, side: THREE.DoubleSide, transparent: blend !== 'cutout', depthWrite: blend === 'cutout', blending: blend === 'add' ? THREE.AdditiveBlending : THREE.NormalBlending, vertexShader: `attribute vec4 iP,iA,iB;uniform float uTime;uniform vec3 uGrid;varying vec2 vU;varying float vF;
void main(){vec3 c=iP.xyz,rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=${upright ? 'vec3(0.,1.,0.)' : 'vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1])'};float balik=1.;if(iA.z>0.){float a=iA.y*6.2832+uTime*iA.w/iA.z,r=iA.z*(1.+.18*sin(a*2.+iA.y*40.));c.xz+=vec2(cos(a),sin(a))*r;balik=dot(vec3(-sin(a),0.,cos(a))*iA.w,rt)<0.?-1.:1.;}c.y+=iB.x*sin(uTime*.9+iA.y*50.);
float f=mod(uTime*iA.x+iA.y*uGrid.z*7.,uGrid.z);vF=fract(f);f=floor(f);vec2 q=(position.xy*.97+.5);if(balik<0.)q.x=1.-q.x;vU=(vec2(mod(f,uGrid.x),uGrid.y-1.-floor(f/uGrid.x))+q)/uGrid.xy;gl_Position=projectionMatrix*viewMatrix*vec4(c+(rt*position.x+up*position.y)*iP.w,1.);}`,
      fragmentShader: 'uniform sampler2D uT;uniform vec3 uLight;uniform float uCut;varying vec2 vU;void main(){vec4 t=texture2D(uT,vU);if(t.a<max(uCut,.004))discard;gl_FragColor=vec4(t.rgb*uLight,uCut>0.?1.:t.a);}' }));
    this.u = u; this.lit = lit; this.frustumCulled = false; if (blend !== 'cutout') this.renderOrder = 7;
  }
  /** Cahaya rata-rata dari suasana, supaya sprite tidak menyala di malam hari. */
  light(p) { if (this.lit) this.u.uLight.value.set(...p.horizon).add(new THREE.Vector3(...p.zenith)).multiplyScalar(.5 * p.env).addScaledVector(new THREE.Vector3(...p.sunColor), p.sunPower * .16); }
  update(t) { this.u.uTime.value = t; }
}
