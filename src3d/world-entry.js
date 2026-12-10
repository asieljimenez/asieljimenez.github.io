import { THREE } from './three-lib.js';
import { createCharacterActor } from './character3d.js';
const M = c => new THREE.MeshLambertMaterial({ color: c });
const bx = (p, w, h, d, x, y, z, c) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(c)); m.position.set(x, y, z); p.add(m); return m; };
/** Asiel en 3D vóxel: traje negro, camisa blanca, corbata roja a rayas, cabello negro. */
function buildAsiel() {
  const r = new THREE.Group(), K = '#1c1c22', S = '#f3c9a0', W = '#f4f4f4', R = '#c9353f', legs = [], arms = [];
  for (const s of [-1, 1]) { const l = new THREE.Group(); l.position.set(s * .32, 1.1, 0); bx(l, .55, 1.1, .6, 0, -.55, 0, K); bx(l, .6, .25, .85, 0, -1, .12, '#0c0c10'); r.add(l); legs.push(l); }
  bx(r, 1.3, 1.5, .8, 0, 1.85, 0, K); bx(r, .42, 1.3, .05, 0, 1.95, .43, W);
  bx(r, .2, .95, .06, 0, 1.8, .46, R); bx(r, .3, .24, .07, 0, 2.4, .46, R); bx(r, .2, .08, .08, 0, 1.75, .5, '#8e1f28'); bx(r, .2, .08, .08, 0, 2.0, .5, '#8e1f28');
  for (const s of [-1, 1]) { const a = new THREE.Group(); a.position.set(s * .85, 2.45, 0); bx(a, .4, 1.3, .45, 0, -.6, 0, K); bx(a, .42, .14, .47, 0, -1.2, 0, W); bx(a, .34, .3, .38, 0, -1.42, 0, S); r.add(a); arms.push(a); }
  const h = new THREE.Group(); h.position.set(0, 2.6, 0); r.add(h);
  bx(h, 1.3, 1.2, 1.2, 0, .6, 0, S); bx(h, 1.45, .4, 1.35, 0, 1.3, -.05, K); bx(h, 1.4, .8, .3, 0, .9, -.6, K);
  bx(h, .25, .55, 1.2, -.68, .95, -.05, K); bx(h, .25, .55, 1.2, .68, .95, -.05, K); bx(h, 1.1, .22, .2, 0, 1.05, .6, K);
  for (const s of [-1, 1]) bx(h, .14, .2, .06, s * .28, .62, .61, '#111');
  r.userData = { head: h, arms, legs }; return r;
}
function mount(canvas, o = {}) {
  const R = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true }); R.setPixelRatio(Math.min(devicePixelRatio, 2));
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, .1, 100);
  cam.position.set(0, o.cy || 10, o.cz || 21); cam.lookAt(0, o.ly || 1.6, 0);
  sc.add(new THREE.HemisphereLight(0xffffff, 0x88a0d0, 1.2)); const L = new THREE.DirectionalLight(0xffffff, 1.6); L.position.set(-6, 10, 8); sc.add(L);
  const st = new THREE.Group(); sc.add(st); const n = o.grid || 6;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) bx(st, 1.4, .5, 1.4, (i - (n - 1) / 2) * 1.4, -.25, (j - (n - 1) / 2) * 1.4, (i + j) % 2 ? '#5fd83a' : '#74e84e');
  bx(st, n * 1.4, .7, n * 1.4, 0, -.85, 0, '#7a5230');
  const acts = [], jumps = new Map(); let as = null, wave = 0, mx = 0, my = 0;
  (o.actors || []).forEach(a => createCharacterActor({ charId: a.c, skin: a.s, height: 3.2 }).then(ac => { ac.root.position.set(a.x, 0, a.z); ac.root.rotation.y = a.r || 0; ac.root.userData.name = a.c; st.add(ac.root); acts.push(ac); }));
  if (o.asiel) { as = buildAsiel(); as.scale.setScalar(1.05); as.position.set(o.asiel.x || 0, 0, o.asiel.z || 0); as.userData.name = 'asiel'; st.add(as); }
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; });
  const ray = new THREE.Raycaster();
  canvas.addEventListener('pointerdown', e => {
    const b = canvas.getBoundingClientRect(); ray.setFromCamera({ x: (e.clientX - b.left) / b.width * 2 - 1, y: -((e.clientY - b.top) / b.height * 2 - 1) }, cam);
    const roots = [...acts.map(a => a.root), ...(as ? [as] : [])], hit = ray.intersectObjects(roots, true)[0]; if (!hit) return;
    let p = hit.object; while (p && !roots.includes(p)) p = p.parent;
    if (p === as) wave = performance.now(); else jumps.set(p, performance.now());
    o.onPick && o.onPick(p.userData.name);
  });
  const rs = () => { const w = canvas.clientWidth, h = canvas.clientHeight; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  new ResizeObserver(rs).observe(canvas); rs();
  let vis = true, t = 0, last = performance.now(); new IntersectionObserver(e => vis = e[0].isIntersecting).observe(canvas);
  (function loop(now) {
    requestAnimationFrame(loop); if (!vis) { last = now; return; }
    const dt = Math.min((now - last) / 1000, .05); last = now; t += dt;
    st.rotation.y = -.6 + mx * .3 + Math.sin(t * .4) * .08;
    acts.forEach((a, i) => { a.update(dt, t); let y = Math.abs(Math.sin(t * 2 + i)) * .07, j = jumps.get(a.root); if (j) { const k = (now - j) / 650; if (k >= 1) jumps.delete(a.root); else y += Math.sin(k * Math.PI) * 1.8; } a.root.position.y = y; });
    if (as) {
      const { head, arms, legs } = as.userData, w = now - wave < 1800;
      as.position.y = Math.abs(Math.sin(t * 2)) * .05; head.rotation.y += (mx * .7 - head.rotation.y) * .1; head.rotation.x += (my * .35 - head.rotation.x) * .1;
      arms[1].rotation.z = w ? 2.7 + Math.sin(t * 14) * .45 : Math.sin(t * 2) * .05; arms[0].rotation.z = Math.sin(t * 2) * -.05;
      legs[0].rotation.x = legs[1].rotation.x = 0;
    }
    R.render(sc, cam);
    if (o.follow && as) { const v = new THREE.Vector3(); as.userData.head.getWorldPosition(v); v.y += 1.1; v.project(cam); const W = canvas.clientWidth, x = (v.x + 1) / 2 * W, l = Math.min(Math.max(x, 135), W - 135); o.follow.style.left = l + 'px'; o.follow.style.top = ((1 - v.y) / 2 * canvas.clientHeight) + 'px'; o.follow.style.setProperty('--tx', (x - l) + 'px'); }
  })(last);
}
window.World3D = { mount };
