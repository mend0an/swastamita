// Hujan di GPU: garis air dalam kotak yang mengikuti kamera, tanpa hitungan CPU per tetes.
import * as THREE from 'three';
export class Rain extends THREE.Mesh {
  constructor(count = 9000) {
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    const s = new Float32Array(count * 4); for (let i = 0; i < s.length; i++) s[i] = Math.random(); g.setAttribute('aS', new THREE.InstancedBufferAttribute(s, 4)); g.instanceCount = count;
    const u = { uTime: { value: 0 }, uAmt: { value: 0 }, uCol: { value: new THREE.Color(.6, .66, .74) }, uCam: { value: new THREE.Vector3() }, uWind: { value: new THREE.Vector2(1.6, .7) } };
    super(g, new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: `attribute vec4 aS;uniform float uTime;uniform vec3 uCam;uniform vec2 uWind;varying vec2 vP;varying float vA;
void main(){vec3 B=vec3(34.,20.,34.);float sp=10.5+aS.w*4.;vec3 v=vec3(uWind.x,-sp,uWind.y),p=aS.xyz*B+v*uTime;p=mod(p-uCam,B)-B*.5+uCam;vec3 ax=normalize(v),to=normalize(cameraPosition-p),rt=normalize(cross(ax,to));float dist=distance(p,cameraPosition);
p+=ax*(position.y-.5)*(.42+aS.w*.3)+rt*position.x*(.0035+dist*.00042);vP=position.xy;vA=smoothstep(.6,2.2,dist)*smoothstep(17.,9.,dist)*step(0.,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`, fragmentShader: 'uniform vec3 uCol;uniform float uAmt;varying vec2 vP;varying float vA;void main(){gl_FragColor=vec4(uCol,uAmt*vA*.34*(1.-abs(vP.x))*smoothstep(0.,.3,vP.y)*smoothstep(1.,.6,vP.y));}' }));
    this.u = u; this.max = count; this.frustumCulled = false; this.renderOrder = 8;
  }
  update(cam, t, amount) { this.visible = amount > .01; this.u.uTime.value = t; this.u.uAmt.value = amount; this.u.uCam.value.copy(cam.position); }
}
