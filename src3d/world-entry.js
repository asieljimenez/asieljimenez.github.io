import { THREE } from './three-lib.js';
import { createCharacterActor } from './character3d.js';
const M = c => new THREE.MeshLambertMaterial({ color: c });
const bx = (p, w, h, d, x, y, z, c) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(c)); m.position.set(x, y, z); p.add(m); return m; };
/** Da luz propia a un material para que su color se vea más vivo, sin cambiar las luces de la escena. */
const vivo = (m, k) => { if (m.material?.emissive) m.material.emissive.copy(m.material.color).multiplyScalar(k); };
/** Asiel en 3D vóxel: traje negro, camisa blanca, corbata roja a rayas, cabello negro. */
function buildAsiel() {
  const r = new THREE.Group(), K = '#1c1c22', S = '#ffc58f', W = '#f4f4f4', R = '#c9353f', legs = [], arms = [];
  for (const s of [-1, 1]) { const l = new THREE.Group(); l.position.set(s * .32, 1.1, 0); bx(l, .55, 1.1, .6, 0, -.55, 0, K); bx(l, .6, .25, .85, 0, -1, .12, '#0c0c10'); r.add(l); legs.push(l); }
  bx(r, 1.3, 1.5, .8, 0, 1.85, 0, K); bx(r, .42, 1.3, .05, 0, 1.95, .43, W);
  bx(r, .2, .95, .06, 0, 1.8, .46, R); bx(r, .3, .24, .07, 0, 2.4, .46, R); bx(r, .2, .08, .08, 0, 1.75, .5, '#8e1f28'); bx(r, .2, .08, .08, 0, 2.0, .5, '#8e1f28');
  for (const s of [-1, 1]) { const a = new THREE.Group(); a.position.set(s * .85, 2.45, 0); bx(a, .4, 1.3, .45, 0, -.6, 0, K); bx(a, .42, .14, .47, 0, -1.2, 0, W); bx(a, .34, .3, .38, 0, -1.42, 0, S); r.add(a); arms.push(a); }
  const h = new THREE.Group(); h.position.set(0, 2.6, 0); r.add(h);
  bx(h, 1.3, 1.2, 1.2, 0, .6, 0, S); bx(h, 1.45, .4, 1.35, 0, 1.3, -.05, K); bx(h, 1.4, .8, .3, 0, .9, -.6, K);
  bx(h, .25, .55, 1.2, -.68, .95, -.05, K); bx(h, .25, .55, 1.2, .68, .95, -.05, K); bx(h, 1.1, .22, .2, 0, 1.05, .6, K);
  for (const s of [-1, 1]) bx(h, .14, .2, .06, s * .28, .62, .61, '#111');
  r.traverse(m => { if (m.material?.color.getHexString() === S.slice(1)) vivo(m, .32); });
  r.userData = { head: h, arms, legs }; return r;
}
/** Marte de bloques (fijo). Su punto más alto queda en y = 0, donde para el personaje. */
function buildMars(R) {
  const g = new THREE.Group(), N = 1400, up = new THREE.Vector3(0, 0, 1), n = new THREE.Vector3(), d = new THREE.Object3D(), col = new THREE.Color();
  g.position.y = -R; g.add(new THREE.Mesh(new THREE.SphereGeometry(R - .4, 40, 28), M('#a8432a')));
  const craters = [[-.55, .7, .45, .22], [.35, .6, .72, .17], [.05, .35, .94, .2], [-.8, .25, .55, .16], [.75, .45, .48, .2]].map(([x, y, z, r]) => [new THREE.Vector3(x, y, z).normalize(), r]);
  const tiles = new THREE.InstancedMesh(new THREE.BoxGeometry(.66, .66, .5), M('#ffffff'), N);
  for (let i = 0; i < N; i++) {
    const y = 1 - (i + .5) * 2 / N, r = Math.sqrt(1 - y * y), a = i * 2.399963;
    n.set(Math.cos(a) * r, y, Math.sin(a) * r);
    let color = ['#e0683a', '#d65d32', '#ea7744'][i % 3], depth = .25;
    for (const [c, size] of craters) { const q = n.angleTo(c) / size; if (q < .65) { color = '#9c3b26'; depth = .38; } else if (q < 1) color = '#f29560'; }
    d.position.copy(n).multiplyScalar(R - depth + (i % 3) * .012); d.quaternion.setFromUnitVectors(up, n); d.updateMatrix(); tiles.setMatrixAt(i, d.matrix); tiles.setColorAt(i, col.set(color));
  }
  g.add(tiles); return g;
}
function mount(canvas, o = {}) {
  const R = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true }); R.setPixelRatio(Math.min(devicePixelRatio, 2));
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, .1, 100);
  cam.position.set(0, o.cy || 10, o.cz || 21); cam.lookAt(0, o.ly || 1.6, 0);
  sc.add(new THREE.HemisphereLight(0xffffff, 0x88a0d0, 1.2)); const L = new THREE.DirectionalLight(0xffffff, 1.6); L.position.set(-6, 10, 8); sc.add(L);
  const st = new THREE.Group(); sc.add(st); const n = o.mars ? 0 : o.grid || 6;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) bx(st, 1.4, .5, 1.4, (i - (n - 1) / 2) * 1.4, -.25, (j - (n - 1) / 2) * 1.4, (i + j) % 2 ? '#5fd83a' : '#74e84e');
  if (n) bx(st, n * 1.4, .7, n * 1.4, 0, -.85, 0, '#7a5230');
  if (o.mars) st.add(buildMars(6.5));
  const acts = [], jumps = new Map(); let as = null, wave = 0, mx = 0, my = 0;
  (o.actors || []).forEach(a => createCharacterActor({ charId: a.c, skin: a.s, height: 3.2 }).then(ac => { ac.root.position.set(a.x, 0, a.z); ac.root.rotation.y = a.r || 0; ac.root.userData.name = a.c; if (a.c === 'perro') ac.root.traverse(m => vivo(m, .35)); st.add(ac.root); acts.push(ac); }));
  if (o.asiel) { as = buildAsiel(); as.scale.setScalar(1.05); as.userData.name = 'asiel'; as.position.set(o.asiel.x || 0, 0, o.asiel.z || 0); st.add(as); }
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; });
  const ray = new THREE.Raycaster();
  canvas.addEventListener('pointerdown', e => {
    const b = canvas.getBoundingClientRect(); ray.setFromCamera({ x: (e.clientX - b.left) / b.width * 2 - 1, y: -((e.clientY - b.top) / b.height * 2 - 1) }, cam);
    const roots = [...acts.map(a => a.root), ...(as ? [as] : [])], hit = ray.intersectObjects(roots, true)[0]; if (!hit) return;
    let p = hit.object; while (p && !roots.includes(p)) p = p.parent;
    if (p === as) wave = performance.now(); else jumps.set(p, performance.now());
    o.onPick && o.onPick(p.userData.name);
  });
  const rs = () => { const w = canvas.clientWidth, h = canvas.clientHeight; R.setSize(w, h, false); cam.aspect = w / h;
    if (o.mars) { const x = innerWidth <= 860 ? 0 : -1.4; cam.position.set(x, 4.15, 14.5); cam.lookAt(x, .7, 0); } // en escritorio queda cargado a la derecha
    cam.updateProjectionMatrix();
  };
  new ResizeObserver(rs).observe(canvas); rs();
  let vis = true, t = 0, last = performance.now(); new IntersectionObserver(e => vis = e[0].isIntersecting).observe(canvas);
  (function loop(now) {
    requestAnimationFrame(loop); if (!vis) { last = now; return; }
    const dt = Math.min((now - last) / 1000, .05); last = now; t += dt;
    st.rotation.y = o.mars ? -.6 : -.6 + mx * .3 + Math.sin(t * .4) * .08; // Marte se queda quieto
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
/** Nubes 3D de bloques que cruzan la sección de izquierda a derecha. */
function clouds(section) {
  const canvas = document.createElement('canvas'); canvas.className = 'nubes'; section.prepend(canvas);
  const R = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true }); R.setPixelRatio(Math.min(devicePixelRatio, 2));
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, 1, .1, 200); cam.position.z = 30;
  sc.add(new THREE.HemisphereLight(0xffffff, 0x7fa8e0, 2)); const L = new THREE.DirectionalLight(0xffffff, 1.4); L.position.set(-5, 10, 7); sc.add(L);
  const geo = new THREE.BoxGeometry(1, 1, 1), white = M('#ffffff');
  vivo({ material: white }, .4);
  // Cada bloque: x, y, z, ancho, alto, fondo
  const parts = [[0, 0, 0, 6, 1.3, 2.6], [-.7, 1.1, 0, 2.6, 1.3, 2.2], [1.4, .85, .2, 2.2, .9, 2], [-3.4, -.15, .2, 1.4, .9, 1.8], [3.4, -.1, -.1, 1.5, 1, 1.9]];
  // Posición horizontal y vertical (0 a 1), profundidad, tamaño y velocidad
  const list = [[.06, .84, 0, .8, 1.1], [.3, .5, -16, .9, .7], [.52, .79, -4, .65, .95], [.7, .2, -10, .8, .8], [.9, .66, 1, .9, 1.25], [.16, .16, -20, 1, .55]].map(([u, v, z, size, speed]) => {
    const g = new THREE.Group();
    parts.forEach(([x, y, pz, w, h, d], i) => { const m = new THREE.Mesh(geo, white); m.position.set(x, y, pz); m.scale.set(w, h, d); g.add(m); });
    g.scale.setScalar(size); g.rotation.set(.22, -.45, 0); g.position.z = z; sc.add(g);
    return { g, u, v, speed, size };
  });
  const rs = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  new ResizeObserver(rs).observe(canvas); rs();
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let vis = true, last = performance.now(); new IntersectionObserver(e => vis = e[0].isIntersecting).observe(canvas);
  (function loop(now) {
    requestAnimationFrame(loop);
    const dt = Math.max(0, Math.min((now - last) / 1000, .05)); last = now; if (!vis) return;
    const k = innerWidth <= 860 ? .5 : 1; // nubes más pequeñas en celular
    list.forEach(c => {
      c.g.scale.setScalar(c.size * k);
      const half = Math.tan(cam.fov * Math.PI / 360) * (cam.position.z - c.g.position.z), wide = half * cam.aspect + 5 * c.size * k;
      if (!still) c.u = (c.u + dt * c.speed / (wide * 2)) % 1;
      c.g.position.x = (c.u * 2 - 1) * wide; c.g.position.y = (c.v * 2 - 1) * half * .85;
    });
    R.render(sc, cam);
  })(last);
}
window.World3D = { mount, clouds };
