// Kontrol jelajah (jalan, lari, terbang, sentuh, tur) dan antarmuka yang dipakai semua contoh.
import * as THREE from 'three';
const $ = s => document.querySelector(s), MATA = 1.7, { clamp } = THREE.MathUtils, V = (...a) => new THREE.Vector3(...a);
const GAYA = `#stik{position:fixed;width:112px;height:112px;margin:-56px;border-radius:50%;border:2px solid rgba(244,238,225,.55);background:rgba(20,15,12,.25);pointer-events:none}#stik i{position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px;border-radius:50%;background:rgba(244,238,225,.8)}
#bidik{position:fixed;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:rgba(255,255,255,.75);box-shadow:0 0 4px rgba(0,0,0,.7);pointer-events:none;display:none}.bidik #bidik{display:block}
#udara{position:fixed;right:14px;bottom:150px;display:none;gap:8px}#udara button{min-width:56px;min-height:48px;background:var(--panel)}.sentuh #udara{display:grid}`;
export const tandaiSuasana = stage => document.querySelectorAll('[data-suasana]').forEach(b => b.setAttribute('aria-pressed', b.dataset.suasana === stage.preset));
/**
 * Memasang kontrol dan tombol, lalu mengembalikan fungsi langkah untuk stage.start().
 * col: Colliders. isi(x, z): benar bila titik itu berada di dalam bangunan.
 */
export function pasangJelajah(stage, places, col, { batas = 470, tinggi = 220, tanpa = [], awal = 'sedang', isi = () => false, efek = {} } = {}) {
  const { camera } = stage, el = $('#scene'), names = Object.keys(places), tenang = matchMedia('(prefers-reduced-motion:reduce)').matches;
  document.head.append(Object.assign(document.createElement('style'), { textContent: GAYA })); $('#ui').insertAdjacentHTML('beforeend', '<div id="stik" hidden><i></i></div><div id="bidik"></div><div id="udara"><button id="naik" hidden>Naik</button><button id="turun" hidden>Turun</button><button id="terbang" aria-pressed="false">Terbang</button></div>');
  if (matchMedia('(pointer:coarse)').matches) document.body.classList.add('sentuh');
  const keys = new Set(), stik = { x: 0, y: 0 }, vel = V(), aim = { yaw: 0, pitch: 0 }; let yaw = 0, pitch = 0, fly = false, turun = false, tur = null, lintas = null, goyang = 0, udara = 0;
  const hadap = () => { const e = new THREE.Euler().setFromQuaternion(camera.quaternion, 'YXZ'); aim.yaw = yaw = e.y; aim.pitch = pitch = e.x; };
  const setFly = v => { fly = v; for (const n of ['#naik', '#turun']) $(n).hidden = !v; $('#terbang').setAttribute('aria-pressed', v); };
  /** Titik kosong terdekat, supaya pendaratan tidak berakhir di dalam bangunan. */
  const mendarat = () => { const p = camera.position; for (let r = 0; r < 160; r += 2) for (let i = 0, n = r ? 16 : 1; i < n; i++) { const x = p.x + Math.cos(i / n * 6.283) * r, z = p.z + Math.sin(i / n * 6.283) * r; if (!isi(x, z)) { p.x = x; p.z = z; col.push(p, .5); return; } } };
  const gantiFly = () => { stop(); if (fly) { mendarat(); turun = true; } else turun = false; setFly(!fly); if (fly) vel.y = 7; };
  stage.onview = (n, v) => { setFly(!!v.terbang); turun = false; vel.set(0, 0, 0); hadap(); $('#nama').textContent = v.nama; $('#teks').textContent = v.teks; $('#info').hidden = false; document.querySelectorAll('[data-tempat]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tempat === n)); };
  /** Terbang melengkung ke tempat tujuan, jadi arah dan jaraknya terasa. */
  const ke = n => { const p0 = camera.position.clone(), q0 = camera.quaternion.clone(); stage.setView(n); if (tenang) return; const p1 = camera.position.clone(), q1 = camera.quaternion.clone(), d = p0.distanceTo(p1); if (d < .5) return; lintas = { t: 0, lama: clamp(1 + d / 260, 1.2, 2.8), p0, q0, p1, q1, naik: Math.max(0, Math.min(90, d * .28) - Math.max(p0.y, p1.y) * .5) }; camera.position.copy(p0); camera.quaternion.copy(q0); };
  const stop = () => { if (lintas) { camera.position.copy(lintas.p1); camera.quaternion.copy(lintas.q1); lintas = null; hadap(); } if (tur) { tur = null; $('#tur').setAttribute('aria-pressed', false); hadap(); } };
  const putar = (dx, dy, k) => { aim.yaw += dx * k; aim.pitch = clamp(aim.pitch + dy * k, -1.4, 1.4); }, terkunci = () => document.pointerLockElement === el;
  addEventListener('keydown', e => {
    if (e.target.matches('select') || e.ctrlKey || e.metaKey || e.altKey) return; const gerak = /^(Key[WASDQEC]|Arrow|Space)/.test(e.code); if (gerak) { if (e.code === 'Space' && e.target.matches('button,input,summary,a')) return; e.preventDefault(); stop(); }
    keys.add(e.code); if (e.repeat) return; if (e.code === 'KeyH') document.body.classList.toggle('bersih'); if (e.code === 'KeyF') gantiFly(); const i = /^Digit([1-9])$/.exec(e.code)?.[1]; if (i && names[i - 1]) { stop(); ke(names[i - 1]); }
  });
  addEventListener('keyup', e => keys.delete(e.code)); addEventListener('blur', () => keys.clear());
  const pt = new Map(), stikEl = $('#stik'), gambarStik = p => { stikEl.hidden = !p; if (!p) return; stikEl.style.left = p.x0 + 'px'; stikEl.style.top = p.y0 + 'px'; stikEl.firstChild.style.transform = `translate(${stik.x * 40}px,${stik.y * 40}px)`; };
  el.addEventListener('pointerdown', e => { if (terkunci()) return; el.setPointerCapture(e.pointerId); const p = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: performance.now(), jalan: e.pointerType !== 'mouse' && e.clientX < innerWidth * .42 && ![...pt.values()].some(q => q.jalan) }; pt.set(e.pointerId, p); stop(); if (p.jalan) gambarStik(p); });
  el.addEventListener('pointermove', e => { const p = pt.get(e.pointerId); if (!p || terkunci()) return; if (p.jalan) { let x = (e.clientX - p.x0) / 50, y = (e.clientY - p.y0) / 50; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } stik.x = x; stik.y = y; gambarStik(p); } else if (e.pointerType === 'mouse') putar(p.x - e.clientX, p.y - e.clientY, .0034); /* pandangan mengikuti mouse, sama seperti saat terkunci */ else putar(e.clientX - p.x, e.clientY - p.y, .0052); p.x = e.clientX; p.y = e.clientY; });
  for (const n of ['pointerup', 'pointercancel']) el.addEventListener(n, e => { const p = pt.get(e.pointerId); if (p?.jalan) { stik.x = stik.y = 0; gambarStik(); } pt.delete(e.pointerId); if (n === 'pointerup' && p && e.pointerType === 'mouse' && e.button === 0 && performance.now() - p.t < 260 && Math.hypot(e.clientX - p.x0, e.clientY - p.y0) < 5) el.requestPointerLock?.()?.catch?.(() => {}); });
  document.addEventListener('mousemove', e => { if (terkunci() && Math.abs(e.movementX) < 400) { if (tur || lintas) stop(); putar(-e.movementX, -e.movementY, .0021); } }); document.addEventListener('pointerlockchange', () => { document.body.classList.toggle('bidik', terkunci()); pt.clear(); });
  let fov = camera.fov; const fov0 = fov; el.addEventListener('wheel', e => { e.preventDefault(); fov = clamp(fov + Math.sign(e.deltaY) * 4, 22, fov0 + 8); }, { passive: false });
  const K = (...c) => c.some(k => keys.has(k)) ? 1 : 0, UP = V(0, 1, 0);
  const step = dt => {
    if (Math.abs(camera.fov - fov) > .05) { camera.fov += (fov - camera.fov) * (1 - Math.exp(-dt * 12)); camera.updateProjectionMatrix(); }
    if (lintas) { const L = lintas; L.t = Math.min(1, L.t + dt / L.lama); const k = L.t * L.t * (3 - 2 * L.t); camera.position.lerpVectors(L.p0, L.p1, k); camera.position.y += Math.sin(Math.PI * k) * L.naik; camera.quaternion.slerpQuaternions(L.q0, L.q1, k); if (L.t === 1) { lintas = null; hadap(); } return; }
    if (tur) { tur.t += dt; const v = places[names[tur.i]], k = Math.min(1, tur.t / 9), a = V(...v.from), b = V(...v.to), d = b.clone().sub(a).setY(0).normalize(), e = k * k * (3 - 2 * k); camera.position.copy(a).addScaledVector(d, e * 5).addScaledVector(V(-d.z, 0, d.x), Math.sin(e * 1.2) * 1.2); camera.lookAt(b); if (tur.t > 9) { tur.i = (tur.i + 1) % names.length; tur.t = 0; ke(names[tur.i]); } return; }
    aim.yaw += (K('KeyQ', 'ArrowLeft') - K('KeyE', 'ArrowRight')) * dt * 1.9; const halus = 1 - Math.exp(-dt * 24); yaw += (aim.yaw - yaw) * halus; pitch += (aim.pitch - pitch) * halus; camera.rotation.set(pitch, yaw, 0, 'YXZ');
    const p = camera.position, dorong = Math.hypot(stik.x, stik.y), lari = K('ShiftLeft', 'ShiftRight') || dorong > .97, sp = fly ? clamp(p.y * .55, 9, 60) * (lari ? 2.4 : 1) : lari ? 10 : 4.4, w = V(K('KeyD') - K('KeyA') + stik.x, 0, K('KeyS', 'ArrowDown') - K('KeyW', 'ArrowUp') + stik.y); if (w.lengthSq() > 1) w.normalize();
    fly ? w.applyQuaternion(camera.quaternion) : w.applyAxisAngle(UP, yaw); if (fly) w.y += K('Space') - K('KeyC') + udara; w.multiplyScalar(sp); const vy = vel.y; vel.lerp(w, 1 - Math.exp(-dt * (w.lengthSq() ? 8 : 11))); if (!fly) vel.y = vy;
    const jarak = Math.hypot(vel.x, vel.z) * dt, n = Math.max(1, Math.ceil(jarak / .2)); for (let i = 0; i < n; i++) { p.x += vel.x * dt / n; p.z += vel.z * dt / n; if (!fly) col.push(p); } // langkah kecil supaya tidak menembus dinding saat FPS rendah
    const R = Math.hypot(p.x, p.z); if (R > batas) { p.x *= batas / R; p.z *= batas / R; }
    if (fly) p.y = clamp(p.y + vel.y * dt, MATA, tinggi); else if (turun) { p.y += (MATA - p.y) * (1 - Math.exp(-dt * 5)); if (p.y < MATA + .02) turun = false; } else { goyang += jarak * 1.9; vel.y = 0; p.y = MATA + (tenang ? 0 : Math.sin(goyang * 2) * .014 * Math.min(1, jarak / dt / 4)); }
  };
  // ---------- antarmuka ----------
  for (const [i, n] of names.entries()) { const b = document.createElement('button'); b.textContent = places[n].nama; b.dataset.tempat = n; if (i < 9) b.title = `Tombol ${i + 1}`; b.onclick = () => { stop(); ke(n); }; $('#tempat').append(b); }
  const tirai = f => { $('#tirai').classList.add('gelap'); setTimeout(() => { f(); $('#tirai').classList.remove('gelap'); }, 260); }; document.querySelectorAll('[data-suasana]').forEach(b => { b.onclick = () => tirai(() => stage.setPreset(b.dataset.suasana)); });
  const FX = Object.entries({ shadows: 'Bayangan', softShadows: 'Bayangan lembut', contact: 'Bayangan kontak', ao: 'Ambient occlusion', mirror: 'Refleksi', ssr: 'Refleksi layar (SSR)', subsurface: 'Cahaya tembus', rim: 'Cahaya tepi', wet: 'Permukaan basah', lamps: 'Cahaya lampu', fog: 'Kabut', shafts: 'Berkas cahaya', bloom: 'Bloom', tonemap: 'Tone mapping ACES', grading: 'Color grading', ...efek }).filter(([k]) => !tanpa.includes(k)), sync = () => document.querySelectorAll('[data-efek]').forEach(i => { i.checked = stage.effects[i.dataset.efek].get(); });
  for (const [k, t] of FX) { const l = document.createElement('label'), i = document.createElement('input'); i.type = 'checkbox'; i.dataset.efek = k; i.onchange = () => stage.effects[k].set(i.checked); l.append(i, t); $('#efek').append(l); } sync();
  const lama = stage.onquality; stage.onquality = n => { lama?.(n); $('#mutu').value = stage.auto ? 'auto' : n; sync(); }; $('#mutu').value = stage.auto ? 'auto' : stage.quality; $('#mutu').onchange = e => { stage.auto = e.target.value === 'auto'; stage.setQuality(stage.auto ? awal : e.target.value); e.target.blur(); };
  $('#tur').onclick = () => { if (tur) return stop(); stop(); tur = { i: 0, t: 0 }; ke(names[0]); $('#tur').setAttribute('aria-pressed', true); }; $('#sembunyi').onclick = () => document.body.classList.add('bersih'); $('#tampil').onclick = () => document.body.classList.remove('bersih');
  $('#terbang').onclick = gantiFly; for (const [n, v] of [['#naik', 1], ['#turun', -1]]) { $(n).onpointerdown = () => { udara = v; }; for (const x of ['onpointerup', 'onpointercancel', 'onpointerleave']) $(n)[x] = () => { udara = 0; }; }
  return step;
}
