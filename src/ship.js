// p34: SPACESHIP map (Wave / Arena / Spectate). Procedural, merged per material (vertex-coloured props share one material),
// emissive strips instead of real lights, instanced blinking console lights, tiny textures. Raised ground uses the map's
// walkable surfaces (stairs / ramps / catwalks) exactly like Circus.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const matCache = {};
const keyOf = (o) => JSON.stringify(o, (k, v) => (v && v.isTexture ? v.uuid : v));
function lam(color, o = {}) { const k = 'L' + color + keyOf(o); return matCache[k] || (matCache[k] = new THREE.MeshLambertMaterial(Object.assign({ color }, o))); }
function basic(color, o = {}) { const k = 'B' + color + keyOf(o); return matCache[k] || (matCache[k] = new THREE.MeshBasicMaterial(Object.assign({ color, toneMapped: false }, o))); }
function tex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
function rnd(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function noisy(base, spots, seed, n = 500, size = 128) {
  const r = rnd(seed); return tex(size, size, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { g.fillStyle = spots[(r() * spots.length) | 0]; const s = 1 + r() * 2.5; g.fillRect(r() * w, r() * h, s, s); } });
}
function plate(base, line, rivet) {
  return tex(128, 128, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); g.strokeStyle = line; g.lineWidth = 3; g.strokeRect(1, 1, w - 2, h - 2); g.beginPath(); g.moveTo(64, 0); g.lineTo(64, 128); g.moveTo(0, 64); g.lineTo(128, 64); g.lineWidth = 1.5; g.stroke();
    g.fillStyle = rivet; for (const [x, y] of [[8, 8], [120, 8], [8, 120], [120, 120], [72, 8], [72, 120], [8, 72], [120, 72]]) g.fillRect(x - 1.5, y - 1.5, 3, 3); });
}
const SEC = { lobby: 0x4de8ff, mess: 0xffa23a, quarters: 0xb06bff, bridge: 0x4d8dff, engine: 0xff5a3a, cargo: 0xffd23a, obs: 0x5affc0, hall: 0xcfeaff };
const H = 38.25, A = 15.9, L = 11.3, DOOR = 3.6, WT = 0.5, WH = 2.2;

export function buildShip(root, api) {
  const { addObstacle, addRound, addSurface, addClimb, obstacles } = api;
  const st = new THREE.Group(), dyn = new THREE.Group(); root.add(st, dyn);
  const tickers = [], blinkers = [], faders = [], VC = [], EM = [], signs = [], spinners = [];
  const col = new THREE.Color(), _e = new THREE.Euler(), _q = new THREE.Quaternion(), _m = new THREE.Matrix4(), _p = new THREE.Vector3(), _s = new THREE.Vector3(1, 1, 1);
  const M = (geo, mat, x, y, z, ry = 0, parent = st) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.y = ry; parent.add(m); return m; };
  function P(list, geo, color, x, y, z, ry = 0, rx = 0, rz = 0) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    for (const n of Object.keys(g.attributes)) if (n !== 'position' && n !== 'normal') g.deleteAttribute(n);
    _q.setFromEuler(_e.set(rx, ry, rz, 'YXZ')); g.applyMatrix4(_m.compose(_p.set(x, y, z), _q, _s));
    const n = g.attributes.position.count, c = new Float32Array(n * 3); col.set(color); for (let i = 0; i < n; i++) { c[i * 3] = col.r; c[i * 3 + 1] = col.g; c[i * 3 + 2] = col.b; }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3)); list.push(g);
  }
  const bx = (x, y0, z, w, h, d, c, ry = 0, list = VC) => P(list, new THREE.BoxGeometry(w, h, d), c, x, y0 + h / 2, z, ry);
  const ex = (x, y0, z, w, h, d, c, ry = 0) => bx(x, y0, z, w, h, d, c, ry, EM);
  const DR = []; // p36: door headers, dimmed separately so they no longer glare
  const dx = (x, y0, z, w, h, d, c) => bx(x, y0, z, w, h, d, c, 0, DR);
  const cyl = (x, y0, z, r, h, c, n = 12, rt = r, list = VC) => P(list, new THREE.CylinderGeometry(rt, r, h, n), c, x, y0 + h / 2, z);
  const ball = (x, y, z, r, c, list = VC) => P(list, new THREE.SphereGeometry(r, 10, 8), c, x, y, z);
  const OB = (x, z, w, d, top, ry = 0) => addObstacle(x, z, w / 2, d / 2, ry, top);
  const prop = (x, z, w, d, h, c, ry = 0, y0 = 0) => { bx(x, y0, z, w, h, d, c, ry); OB(x, z, w, d, y0 + h, ry); };
  const blink = (x, y, z, c, f = 1.5) => blinkers.push([x, y, z, c, f, Math.random() * 6.28]);
  const flatT = (w, d, ts) => { const g = new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / ts, uv.getY(i) * d / ts); return g; };
  const boxT = (w, h, d, ts) => { const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv, dm = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]]; for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) { const k = f * 4 + i; uv.setXY(k, uv.getX(k) * dm[f][0] / ts, uv.getY(k) * dm[f][1] / ts); } return g; };
  const fadeMat = (map, color = 0xffffff) => new THREE.MeshLambertMaterial({ color, map, transparent: true, opacity: 1 });
  const fader = (x, z, r, mats, min = 0.28, topY = 99) => faders.push({ x, z, r, mats, min, op: 1, topY });

  // ---------- textures / materials ----------
  const T = {
    wall: plate('#b4bdcf', '#7f8aa2', '#5c667c'), hall: plate('#59627a', '#3d4560', '#8d97b0'),
    lobby: plate('#cdd6e6', '#aab5ca', '#8791a8'), mess: tex(64, 64, (g) => { g.fillStyle = '#dde2ea'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#8e98aa'; g.fillRect(0, 0, 32, 32); g.fillRect(32, 32, 32, 32); }),
    quarters: noisy('#3b4170', ['#343a66', '#444b7e', '#3a3f6c'], 3), bridge: tex(128, 128, (g, w, h) => { g.fillStyle = '#1b2236'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(80,200,255,.35)'; g.lineWidth = 2; g.strokeRect(1, 1, w - 2, h - 2); g.beginPath(); g.moveTo(64, 0); g.lineTo(64, 128); g.moveTo(0, 64); g.lineTo(128, 64); g.lineWidth = 1; g.stroke(); }),
    engine: tex(128, 128, (g, w, h) => { g.fillStyle = '#2a2e3a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#444b5c'; g.lineWidth = 2; for (let i = -128; i < 256; i += 16) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 128, 128); g.stroke(); g.beginPath(); g.moveTo(i + 128, 0); g.lineTo(i, 128); g.stroke(); } }),
    cargo: noisy('#6d7381', ['#626877', '#7a8190', '#585e6c'], 5), obs: plate('#4a5a72', '#33425a', '#7e8da6'),
    grate: tex(64, 64, (g) => { g.fillStyle = '#20242e'; g.fillRect(0, 0, 64, 64); g.strokeStyle = '#6a7388'; g.lineWidth = 3; for (let i = 0; i <= 64; i += 8) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 64); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(64, i); g.stroke(); } }),
    crate: tex(128, 128, (g, w, h) => { g.fillStyle = '#6c7d96'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2f394d'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10); g.lineWidth = 6; g.beginPath(); g.moveTo(8, 8); g.lineTo(w - 8, h - 8); g.moveTo(w - 8, 8); g.lineTo(8, h - 8); g.stroke(); g.fillStyle = '#ffc933'; g.fillRect(0, 54, w, 20); g.fillStyle = '#222'; for (let i = 0; i < w; i += 24) g.fillRect(i, 54, 10, 20); }),
    cont: tex(64, 64, (g) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#c9ccd4'; for (let i = 0; i < 64; i += 8) g.fillRect(i, 0, 4, 64); }),
  };
  const floorMat = (m) => lam(0xffffff, { map: T[m], polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 });
  const wallMat = lam(0xffffff, { map: T.wall }), vcMat = lam(0xffffff, { vertexColors: true }), emMat = basic(0xffffff, { vertexColors: true });
  const crateMat = lam(0xffffff, { map: T.crate }), contMat = lam(0xffffff, { map: T.cont, vertexColors: true });
  const baseMat = fadeMat(T.wall, 0x8a95aa), gratMat = fadeMat(T.grate), mezMat = fadeMat(T.wall, 0xaab4c8), mezTop = fadeMat(T.lobby);
  const cont = []; // container boxes (textured + vertex coloured)
  const baseMat2 = fadeMat(T.wall, 0x8a95aa), gratMat2 = fadeMat(T.grate); // cargo-bay copies so each fader owns its materials

  // ---------- ground plate (hallways), room floors, void ----------
  M(flatT(2 * H, 2 * H, 4), lam(0xffffff, { map: T.hall }), 0, 0.002, 0);
  const flo = (x0, z0, x1, z1, m, ts = 4) => M(flatT(x1 - x0, z1 - z0, ts), floorMat(m), (x0 + x1) / 2, 0.006, (z0 + z1) / 2);
  const IN = H - 0.25; // interior hull face
  flo(-IN, -IN, -A, -A, 'quarters', 4); flo(-L, -IN, L, -A, 'bridge', 4); flo(A, -IN, IN, -A, 'engine', 4);
  flo(-IN, -L, -A, L, 'mess', 2); flo(-L, -L, L, L, 'lobby', 4); flo(A, -L, IN, L, 'obs', 4); flo(-IN, A, IN, IN, 'cargo', 6);
  // void: star plane + planet beneath the hull
  const stars = tex(256, 256, (g, w, h) => { g.fillStyle = '#02030a'; g.fillRect(0, 0, w, h); const r = rnd(11); for (let i = 0; i < 90; i++) { const a = 0.35 + r() * 0.65; g.fillStyle = `rgba(255,255,255,${a})`; const s = r() < 0.12 ? 2.2 : 1.2; g.fillRect(r() * w, r() * h, s, s); } });
  M(flatT(700, 700, 700 / 24).clone(), basic(0xffffff, { map: stars, fog: false }), 0, -9, 0);
  { const g = new THREE.BufferGeometry(), n = 420, pos = new Float32Array(n * 3), r = rnd(21);
    for (let i = 0; i < n; i++) { pos[i * 3] = (r() - 0.5) * 360; pos[i * 3 + 1] = -8.5 + r() * 3.5; pos[i * 3 + 2] = (r() - 0.5) * 360; }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const pt = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xcfe3ff, size: 2.3, sizeAttenuation: false, fog: false, toneMapped: false })); pt.frustumCulled = false; dyn.add(pt); }
  const planetTex = tex(256, 128, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2b6bd6'); gr.addColorStop(0.5, '#1b8fb8'); gr.addColorStop(1, '#2750a8'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const r = rnd(9);
    for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '70,170,90' : '190,160,110'},${0.55 + r() * 0.3})`; g.beginPath(); g.ellipse(r() * w, 12 + r() * (h - 24), 10 + r() * 28, 5 + r() * 12, r() * 3, 0, 6.3); g.fill(); }
    for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(255,255,255,${0.15 + r() * 0.3})`; g.beginPath(); g.ellipse(r() * w, r() * h, 16 + r() * 34, 2 + r() * 5, r() * 0.6, 0, 6.3); g.fill(); } });
  planetTex.wrapS = THREE.RepeatWrapping;
  const planet = new THREE.Mesh(new THREE.SphereGeometry(34, 32, 24), new THREE.MeshLambertMaterial({ map: planetTex })); planet.position.set(-4, -32, -74); dyn.add(planet); spinners.push([planet, 0.012]);
  const atmo = new THREE.Mesh(new THREE.SphereGeometry(35.6, 32, 24), new THREE.MeshBasicMaterial({ color: 0x66bbff, transparent: true, opacity: 0.22, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); atmo.position.copy(planet.position); dyn.add(atmo);

  // ---------- walls, doors, hull windows ----------
  function wall(axis, fixed, a0, a1, gaps, c) {
    const cuts = [a0]; for (const g of gaps) cuts.push(g - DOOR / 2, g + DOOR / 2); cuts.push(a1);
    for (let i = 0; i < cuts.length; i += 2) {
      const s = cuts[i], e = cuts[i + 1], len = e - s; if (len < 0.05) continue; const m = (s + e) / 2, X = axis === 'x';
      const w = X ? len : WT, d = X ? WT : len, x = X ? m : fixed, z = X ? fixed : m;
      M(boxT(w, WH, d, 4), wallMat, x, WH / 2, z); OB(x, z, w, d, WH);
      ex(x, WH, z, X ? len : 0.16, 0.06, X ? 0.16 : len, c); ex(x, 0.3, z, w + (X ? 0 : 0.05), 0.07, d + (X ? 0.05 : 0), c);
    }
    for (const g of gaps) {
      const X = axis === 'x', x = X ? g : fixed, z = X ? fixed : g, o = DOOR / 2 + 0.2;
      for (const sgn of [-1, 1]) bx(X ? g + sgn * o : fixed, 0, X ? fixed : g + sgn * o, X ? 0.4 : 0.8, WH + 0.3, X ? 0.8 : 0.4, 0x2c3342);
      dx(x, WH + 0.25, z, X ? DOOR + 0.8 : 0.7, 0.1, X ? 0.7 : DOOR + 0.8, c); ex(x, 0.0, z, X ? DOOR : 0.14, 0.03, X ? 0.14 : DOOR, 0xe8f6ff);
      for (const sgn of [-1, 1]) blink(X ? g + sgn * (DOOR / 2 - 0.3) : fixed + sgn * 0.45, WH + 0.12, X ? fixed + sgn * 0.45 : g + sgn * (DOOR / 2 - 0.3), sgn > 0 ? 0x44ff88 : 0xffb030, 0.5);
    }
  }
  // interior walls (centre lines) + doors on the node lines
  wall('z', -A, -IN, -A, [-27.2], SEC.quarters); wall('z', -A, -L, L, [0], SEC.mess); wall('z', -L, -IN, -A, [-27.2], SEC.bridge); wall('z', -L, -L, L, [0], SEC.lobby);
  wall('z', L, -IN, -A, [-27.2], SEC.bridge); wall('z', L, -L, L, [0], SEC.lobby); wall('z', A, -IN, -A, [-27.2], SEC.engine); wall('z', A, -L, L, [0], SEC.obs);
  for (const [z, c] of [[-A, SEC.quarters], [-L, SEC.mess], [L, SEC.mess]]) { wall('x', z, -IN, -A, [-27.2], c); wall('x', z, -L, L, [0], z === -A ? SEC.bridge : SEC.lobby); wall('x', z, A, IN, [27.2], z === -A ? SEC.engine : SEC.obs); }
  wall('x', A, -IN, IN, [-27.2, 0, 27.2], SEC.cargo);
  // hull: sill wall + window mullions (the camera looks out onto the star field)
  for (const [X, f] of [[true, -H], [true, H], [false, -H], [false, H]]) {
    const len = 2 * H + WT, x = X ? 0 : f, z = X ? f : 0;
    M(boxT(X ? len : WT, 0.9, X ? WT : len, 4), wallMat, x, 0.45, z); OB(x, z, X ? len : WT, X ? WT : len, 3);
    ex(x, 0.9, z, X ? len : 0.16, 0.07, X ? 0.16 : len, 0x7fc8ff);
    for (let s = -H; s <= H + 0.1; s += 6.375) bx(X ? s : f, 0, X ? f : s, 0.4, 2.5, 0.6, 0x2c3342);
  }
  // door on the hull for cargo (south bay door)
  for (const sx of [-6.5, 6.5]) { bx(sx, 0, H - 0.4, 1.0, 3.2, 0.9, 0x39415a); }
  ex(0, 3.2, H - 0.4, 13, 0.2, 0.9, 0xffb020);
  for (let i = -6; i <= 6; i += 1.2) ex(i, 0.0, H - 1.6, 0.6, 0.03, 0.5, i % 2 ? 0xffd23a : 0x222222);

  // hallway light dashes down the centre of every corridor
  { const c = SEC.hall; for (let s = -36; s <= 36; s += 2.2) { ex(s, 0.0, -13.6, 0.7, 0.03, 0.1, c); ex(s, 0.0, 13.6, 0.7, 0.03, 0.1, c); }
    for (let s = -36; s <= 14; s += 2.2) { ex(-13.6, 0.0, s, 0.1, 0.03, 0.7, c); ex(13.6, 0.0, s, 0.1, 0.03, 0.7, c); } }

  // ---------- helpers: walkable platforms + stairs ----------
  function platform(cx, cz, hx, hz, h, grp, fm, ft, c) {
    addSurface(cx, cz, hx, hz, 0, h, null, { grp });
    M(boxT(2 * hx, h - 0.06, 2 * hz, 3), fm, cx, (h - 0.06) / 2, cz); M(boxT(2 * hx + 0.02, 0.08, 2 * hz + 0.02, 1.5), ft, cx, h - 0.02, cz);
    ex(cx, h + 0.02, cz - hz, 2 * hx, 0.06, 0.1, c); ex(cx, h + 0.02, cz + hz, 2 * hx, 0.06, 0.1, c); ex(cx - hx, h + 0.02, cz, 0.1, 0.06, 2 * hz, c); ex(cx + hx, h + 0.02, cz, 0.1, 0.06, 2 * hz, c);
  }
  function stairs(cx, cz, hx, hz, rot, y0, y1, o) {
    addSurface(cx, cz, hx, hz, rot, y0, y1, { grp: o.grp, next: o.next });
    const cs = Math.cos(rot), sn = Math.sin(rot), n = Math.max(2, Math.ceil(Math.abs(y1 - y0) / 0.3)), d = (2 * hz) / n;
    for (let i = 0; i < n; i++) {
      const top = y0 + (y1 - y0) * (i + 0.75) / n, lz = -hz + d * (i + 0.5), wx = cx + lz * sn, wz = cz + lz * cs;
      bx(wx, 0, wz, 2 * hx, top, d, 0x4a5368, rot); bx(wx, top, wz, 2 * hx + 0.02, 0.05, d + 0.02, i % 2 ? 0x9aa6bd : 0x7e8aa3, rot);
    }
    for (const side of [-1, 1]) { const lx = side * (hx + 0.02); for (let i = 0; i < n; i += 2) { const lz = -hz + d * (i + 0.5), top = y0 + (y1 - y0) * (i + 0.75) / n; ex(cx + lx * cs + lz * sn, top + 0.02, cz - lx * sn + lz * cs, 0.05, 0.05, 0.05, o.c || 0x7fe8ff); } }
  }
  const holo = (text, sub, c, x, y, z) => {
    const css = '#' + new THREE.Color(c).getHexString();
    const t = tex(512, 160, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(8,16,36,.55)'; g.fillRect(6, 6, w - 12, h - 12); g.strokeStyle = css; g.lineWidth = 5; g.strokeRect(6, 6, w - 12, h - 12);
      g.fillStyle = css; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = css; g.shadowBlur = 16; g.font = '900 64px "Arial Black", Impact, sans-serif'; g.fillText(text, w / 2, 70); g.shadowBlur = 0; g.font = '700 26px Arial, sans-serif'; g.globalAlpha = 0.85; g.fillText(sub, w / 2, 126);
      g.globalAlpha = 0.18; g.fillStyle = '#fff'; for (let y = 8; y < h - 8; y += 5) g.fillRect(10, y, w - 20, 1.5); });
    t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 1.75), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, opacity: 0.95 }));
    m.position.set(x, y, z); m.rotation.x = -0.7; dyn.add(m); signs.push([m, y, Math.random() * 6]);
  };
  const glowTex = tex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.35, 'rgba(255,255,255,.35)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  glowTex.wrapS = glowTex.wrapT = THREE.ClampToEdgeWrapping;
  const pulses = [];
  const glowFlat = (x, z, r, c, o = 0.5) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2 * r, 2 * r).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: glowTex, color: c, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); m.position.set(x, 0.03, z); dyn.add(m); pulses.push([m.material, o, Math.random() * 6]); return m; };
  const holoMat = (c, o = 0.5, wire = false) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, wireframe: wire, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const faceN = 0.5;

  // =============== LOBBY / ATRIUM (centre) ===============
  { const c = SEC.lobby;
    const GZ = 3.6; // globe sits south of the centre: Wave starts the player at (0,0)
    cyl(0, 0, GZ, 1.7, 0.5, 0x59627a, 24); cyl(0, 0.5, GZ, 1.3, 0.12, 0x2c3342, 24); ex(0, 0.62, GZ, 2.6, 0.04, 2.6, c); addRound(0, GZ, 1.8, 1.1);
    const g1 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.85, 1), holoMat(c, 0.55, true)); g1.position.set(0, 1.9, GZ); dyn.add(g1); spinners.push([g1, 0.6]);
    const rg = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.04, 6, 32), holoMat(0xffffff, 0.7)); rg.position.set(0, 1.9, GZ); rg.rotation.x = 1.2; dyn.add(rg); spinners.push([rg, -0.9, 'z']);
    for (const r of [3.3, 6.9]) M(new THREE.RingGeometry(r, r + 0.12, 64).rotateX(-Math.PI / 2), basic(c, { side: THREE.DoubleSide }), 0, 0.012, 0);
    glowFlat(0, GZ, 4.4, c, 0.35);
    // reception desk + screens
    prop(0, 8.3, 7.0, 1.0, 1.05, 0xe9eef7); ex(0, 1.05, 8.3, 7.0, 0.05, 1.0, c); bx(0, 1.1, 8.0, 2.2, 0.55, 0.06, 0x14203a, 0, VC); ex(0, 1.2, 7.96, 1.9, 0.35, 0.02, 0x3fe0ff);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { prop(sx * 8.5, sz * 3.4, 0.7, 3.0, 0.5, 0x4a5368); ex(sx * 8.5, 0.5, sz * 3.4, 0.5, 0.04, 2.8, 0x8fa3c8); }
    for (const sx of [-1, 1]) { cyl(sx * 9.3, 0, 9.3, 0.8, 0.55, 0x59627a, 14); ball(sx * 9.3, 1.1, 9.3, 0.7, 0x2fa65a); ball(sx * 9.3 + 0.3, 1.5, 9.4, 0.45, 0x3ec27a); addRound(sx * 9.3, 9.3, 0.8, 1.4); }
    // mezzanine over the north wall with two stair flights (climbable like Circus)
    const g = addClimb([{ x: -5, z: -2.8 }, { x: 5, z: -2.8 }]);
    for (const sx of [-1, 1]) platform(sx * 4.35, -9.425, 2.15, 1.575, 2.4, g, mezMat, mezTop, c); // p36: 4.4 m gap in line with the north door
    fader(0, -9.4, 7.5, [mezMat, mezTop], 0.3, 2.0);
    stairs(-5, -5.6, 1.2, 2.25, Math.PI, 0, 2.4, { grp: g, next: { x: -5, z: -8.6 }, c }); stairs(5, -5.6, 1.2, 2.25, Math.PI, 0, 2.4, { grp: g, next: { x: 5, z: -8.6 }, c });
    for (const sx of [-4.6, 4.6]) { prop(sx, -10.4, 1.4, 0.7, 0.75, 0x3a4260, 0, 2.4); obstacles[obstacles.length - 1].bottom = 2.4; // p36: standing on the mezzanine only
      ex(sx, 3.15, -10.4, 1.2, 0.05, 0.5, 0x4de8ff); blink(sx, 3.25, -10.2, 0xff5a5a, 1.1); }
    holo('ATRIUM', 'LOBBY / MAIN DECK', c, 0, 3.2, 10.0);
  }
  // =============== MESS HALL (west) ===============
  { const c = SEC.mess, cx = -26.95;
    prop(-36.4, 0, 1.3, 16, 1.05, 0x8d97aa); ex(-36.4, 1.05, 0, 1.1, 0.05, 15.6, 0xffe2b0);
    for (let i = 0; i < 8; i++) { const z = -7 + i * 2, fc = [0xe85a3a, 0xf2c14a, 0x7acb55, 0xd9a066][i % 4]; bx(-36.4, 1.1, z, 0.8, 0.12, 1.5, 0x59627a); bx(-36.4, 1.2, z, 0.62, 0.1, 1.3, fc); }
    M(new THREE.PlaneGeometry(15.6, 0.7), basic(0xaee8ff, { transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }), -35.85, 1.45, 0, Math.PI / 2);
    const trays = [];
    for (const tz of [-5.1, 5.1]) for (const tx of [-32.0, -22.4]) {
      prop(tx, tz, 6.0, 1.2, 0.92, 0xd8dde8); ex(tx, 0.92, tz, 6.0, 0.03, 0.06, c);
      for (const b of [-1, 1]) { bx(tx, 0, tz + b * 1.1, 5.8, 0.45, 0.4, 0x4a6aa8); OB(tx, tz + b * 1.1, 5.8, 0.4, 0.45);
        for (let k = 0; k < 4; k++) { if (Math.random() < 0.2) continue; const x = tx - 2.4 + k * 1.6 + Math.random() * 0.2, z = tz + b * 0.28; bx(x, 0.93, z, 0.62, 0.04, 0.42, 0x39415a); bx(x - 0.12, 0.97, z, 0.2, 0.05, 0.2, [0xe85a3a, 0xf2c14a, 0x7acb55, 0xd9a066, 0xc46bff][(k + (b > 0 ? 2 : 0)) % 5]); bx(x + 0.16, 0.97, z, 0.16, 0.12, 0.16, 0xffffff); } }
    }
    for (const vx of [-19.4, -17.8]) { prop(vx, -10.3, 1.2, 0.9, 2.0, 0x2e3a66); ex(vx, 0.9, -9.82, 0.9, 1.0, 0.02, [0xff7ad0, 0x6affc0][vx > -19 ? 1 : 0]); blink(vx, 1.95, -9.8, 0xffe14a, 0.8); }
    for (const sx of [-1, 1]) { cyl(-18.6, 0, sx * 9.5, 0.5, 0.45, 0x59627a, 12); ball(-18.6, 0.95, sx * 9.5, 0.55, 0x3ec27a); addRound(-18.6, sx * 9.5, 0.55, 1.2); }
    bx(-16.5, 1.6, -4.5, 0.05, 0.7, 2.4, 0x14203a); ex(-16.7, 1.65, -4.5, 0.02, 0.55, 2.2, 0xffa23a); // wall menu board
    holo('MESS HALL', 'GALLEY & DINING', c, cx, 3.0, -10.2);
  }
  // =============== PILOTS' QUARTERS (north-west) ===============
  { const c = SEC.quarters, blankets = [0x3a7be0, 0x3ec27a, 0xe85a8a, 0xffa23a, 0x8f5be0];
    const bunk = (x, z, ry, i) => { const w = 1.1, d = 2.3; OB(x, z, ry ? d : w, ry ? w : d, 1.6, 0); const cs = ry ? 1 : 0; for (const [px, pz] of [[-0.5, -1.1], [0.5, -1.1], [-0.5, 1.1], [0.5, 1.1]]) bx(x + px, 0, z + pz, 0.08, 1.7, 0.08, 0x59627a); bx(x, 0.0, z, 1.0, 0.4, 2.2, 0x39415a);
      for (const lv of [0.55, 1.15]) { const bw = ry ? 2.1 : 0.95, bd = ry ? 0.95 : 2.1; bx(x, lv, z, bw, 0.12, bd, 0xe9eef7); bx(x + (ry ? 0.2 : 0), lv + 0.12, z + (ry ? 0 : 0.2), ry ? 1.5 : 0.9, 0.1, ry ? 0.9 : 1.5, blankets[(i + (lv > 1 ? 2 : 0)) % 5]); bx(x - (ry ? 0.85 : 0), lv + 0.12, z - (ry ? 0 : 0.85), ry ? 0.3 : 0.8, 0.1, ry ? 0.8 : 0.3, 0xf4f4ff); }
      ex(x, 1.6, z, ry ? 2.3 : 0.06, 0.04, ry ? 0.06 : 2.3, c); };
    for (let i = 0; i < 4; i++) bunk(-37.0, -35.6 + i * 3.2, 0, i);
    for (let i = 0; i < 3; i++) bunk(-31.0, -35.6 + i * 3.2, 0, i + 1);
    prop(-26.5, -36.9, 17, 0.6, 2.0, 0x4b5875); // lockers along the north wall
    for (let i = 0; i < 16; i++) { const x = -34.5 + i * 1.05; bx(x, 0.1, -36.57, 0.9, 1.8, 0.04, [0x6a7fb0, 0x8a96b0, 0xb06bff, 0x4d8dff][i % 4]); ex(x, 1.7, -36.54, 0.5, 0.05, 0.02, 0x9ad8ff); if (i % 3 === 0) blink(x, 1.95, -36.5, 0x44ff88, 0.7); }
    prop(-19.2, -24.5, 1.4, 2.6, 0.78, 0x7a6a56); bx(-19.2, 0.78, -23.9, 0.3, 0.45, 0.3, 0x2c3342); ex(-19.2, 1.2, -23.9, 0.2, 0.1, 0.2, 0xffe9a0); bx(-19.2, 0.78, -25.4, 0.25, 0.2, 0.25, 0xffffff); // desk + lamp + mug
    P(VC, new THREE.PlaneGeometry(6, 4).rotateX(-Math.PI / 2), 0x6b3f9e, -24.5, 0.012, -24.5); prop(-24.5, -24.5, 1.8, 1.2, 0.45, 0x7a6a56); // rug + coffee table
    const clutter = [0xff6a6a, 0xffd23a, 0x6affc0, 0x4d8dff, 0xffffff, 0xb06bff], r = rnd(33);
    for (let i = 0; i < 30; i++) { const x = -36.3 + r() * 19.6, z = -35.0 + r() * 16.5; if (Math.abs(x + 27.2) < 1.8 && z > -20) continue; if (x > -33 && x < -29.5 && z < -29) continue; if (x < -35.4) continue; bx(x, 0.012, z, 0.1 + r() * 0.18, 0.06 + r() * 0.1, 0.1 + r() * 0.18, clutter[(r() * 6) | 0], r() * 3); }
    for (let i = 0; i < 5; i++) { ball(-34.2 + i * 0.5, 0.18, -29.1, 0.17, [0xfafafa, 0xffa23a, 0xffffff, 0x9ad8ff, 0xff6a6a][i]); }
    for (const i of [0, 1, 2]) bx(-33 + i * 3.3, 0.9, -16.45, 0.9, 1.0, 0.04, [0xff7ad0, 0x6affc0, 0x9ad8ff][i]); // wall posters
    holo("PILOTS' QUARTERS", 'BUNKS · LOCKERS · REST', c, -27.0, 3.0, -36.2);
  }
  // =============== BRIDGE (north centre) ===============
  { const c = SEC.bridge;
    const desk = (x, z, ry) => { bx(x, 0, z, 3.4, 0.9, 1.0, 0x2c3652, ry); OB(x, z, 3.4, 1.0, 0.95, ry); const cs = Math.cos(ry), sn = Math.sin(ry);
      P(EM, new THREE.BoxGeometry(3.0, 0.05, 0.75), 0x3fa8ff, x - 0.0 * cs + 0.28 * sn, 1.0, z + 0.28 * cs, ry, -0.45); 
      for (let k = 0; k < 6; k++) blink(x + (k - 2.5) * 0.5 * cs - 0.35 * sn, 0.95, z - (k - 2.5) * 0.5 * sn - 0.35 * cs, [0x44ff88, 0xff5a5a, 0xffd23a, 0x4de8ff][k % 4], 1 + (k % 3) * 0.7); };
    for (const [x, z, ry] of [[-8.6, -35.4, 0.5], [-4.4, -36.2, 0.2], [0, -36.5, 0], [4.4, -36.2, -0.2], [8.6, -35.4, -0.5]]) desk(x, z, ry);
    for (const sx of [-1, 1]) for (const z of [-32, -21.5]) { prop(sx * 10.3, z, 0.8, 4.2, 0.95, 0x2c3652); ex(sx * 10.3, 0.96, z, 0.5, 0.04, 3.6, 0x3fa8ff); for (let k = 0; k < 4; k++) blink(sx * 10.3, 1.0, z - 1.5 + k, [0x44ff88, 0xff5a5a, 0xffd23a][k % 3], 1.2 + k * 0.3); }
    addSurface(0, -22.5, 4.2, 2.3, 0, 0.45, null, {}); bx(0, 0, -22.5, 8.4, 0.42, 4.6, 0x39415a); bx(0, 0.42, -22.5, 8.44, 0.05, 4.64, 0x59627a); ex(0, 0.46, -20.2, 8.4, 0.04, 0.06, c);
    bx(0, 0.47, -23.2, 1.0, 0.5, 1.0, 0x1b2a55); bx(0, 0.95, -23.65, 1.0, 1.1, 0.2, 0x1b2a55); for (const s of [-1, 1]) bx(s * 0.6, 0.47, -23.2, 0.18, 0.6, 0.8, 0x39415a); OB(0, -23.3, 1.4, 1.0, 1.4);
    cyl(0, 0, -29.5, 1.2, 0.9, 0x2c3652, 18); ex(0, 0.9, -29.5, 2.2, 0.04, 2.2, c); addRound(0, -29.5, 1.2, 0.95);
    const hd = new THREE.Mesh(new THREE.CircleGeometry(1.0, 24).rotateX(-Math.PI / 2), holoMat(c, 0.35)); hd.position.set(0, 1.4, -29.5); dyn.add(hd);
    const hi = new THREE.Mesh(new THREE.IcosahedronGeometry(0.6, 0), holoMat(0x9ad8ff, 0.7, true)); hi.position.set(0, 1.55, -29.5); dyn.add(hi); spinners.push([hi, 0.9]);
    glowFlat(0, -29.5, 2.8, c, 0.3);
    holo('BRIDGE', 'FLIGHT CONTROL', c, 5.8, 3.0, -17.0);
  }
  // =============== ENGINE ROOM (north-east) ===============
  const reactor = { core: null, rings: [] };
  { const c = SEC.engine, RX = 27, RZ = -27;
    cyl(RX, 0, RZ, 2.5, 0.7, 0x39415a, 24); cyl(RX, 0.7, RZ, 2.1, 0.1, 0x59627a, 24); ex(RX, 0.82, RZ, 3.9, 0.03, 3.9, 0xffb020); addRound(RX, RZ, 2.5, 5);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(RX + sx * 1.7, 0.8, RZ + sz * 1.7, 0.14, 4.0, 0x6a7388, 8);
    reactor.core = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 4.0, 20), new THREE.MeshBasicMaterial({ color: 0xff7a2a, toneMapped: false })); reactor.core.position.set(RX, 2.8, RZ); dyn.add(reactor.core);
    const gl = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 4.2, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0xffb070, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })); gl.position.set(RX, 2.8, RZ); dyn.add(gl);
    for (const y of [1.6, 2.8, 4.0]) { const rg = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.07, 6, 32), basic(0xffd27a)); rg.rotation.x = Math.PI / 2; rg.position.set(RX, y, RZ); dyn.add(rg); reactor.rings.push(rg); }
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xff8a3a, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); sprite.position.set(RX, 3.0, RZ); sprite.scale.set(9, 9, 1); dyn.add(sprite); reactor.glow = sprite;
    glowFlat(RX, RZ, 6.5, 0xff7a2a, 0.45);
    // catwalk ring (2.4 m) around the reactor pit: climb the west or east flight
    const g = addClimb([{ x: 16.7, z: -31.8 }, { x: 37.2, z: -22.0 }]), Y = 2.4;
    platform(27, -31.5, 3.0, 1.5, Y, g, baseMat, gratMat, c); platform(22.5, -27, 1.5, 6.0, Y, g, baseMat, gratMat, c); platform(31.5, -27, 1.5, 6.0, Y, g, baseMat, gratMat, c);
    platform(24.75, -22.5, 0.75, 1.5, Y, g, baseMat, gratMat, c); platform(29.25, -22.5, 0.75, 1.5, Y, g, baseMat, gratMat, c);
    for (const s of [[27, -33.0, 7.0, 0.06], [21, -27, 0.06, 12.0], [33, -27, 0.06, 12.0]]) { OB(s[0], s[1], s[2] || 0.12, s[3], Y + 1.0); }
    fader(27, -27, 9.5, [baseMat, gratMat], 0.3, 2.0);
    stairs(19, -31.8, 1.1, 2.0, Math.PI / 2, 0, Y, { grp: g, next: { x: 22.2, z: -31.0 }, c }); stairs(35, -22.0, 1.1, 2.0, -Math.PI / 2, 0, Y, { grp: g, next: { x: 31.8, z: -23.0 }, c });
    // pipes + tanks + panels
    for (const [x, z, w, d] of [[27, -19.3, 20, 0.8], [16.55, -33.0, 0.8, 8.4]]) { prop(x, z, w, d, 1.1, 0x4a5368); } // p36: clear of the engine doors
    for (const y of [1.3, 1.65, 2.0]) { P(VC, new THREE.CylinderGeometry(0.11, 0.11, 20, 8), [0xff8a2a, 0x7fc8ff, 0xc8d2e6][((y * 10) | 0) % 3], 27, y, -19.3, 0, 0, Math.PI / 2); }
    for (const xo of [-0.25, 0, 0.25]) { P(VC, new THREE.CylinderGeometry(0.11, 0.11, 8.4, 8), [0xff8a2a, 0x7fc8ff, 0xc8d2e6][xo === 0 ? 1 : xo < 0 ? 0 : 2], 16.55 + xo, 1.65, -33.0, 0, Math.PI / 2, 0); }
    for (const x of [19, 23, 27, 31, 35]) { cyl(x, 1.1, -19.3, 0.1, 1.0, 0x6a7388, 6); blink(x, 1.35, -19.75, 0x44ff88, 0.9); P(EM, new THREE.TorusGeometry(0.22, 0.04, 6, 14), 0xff5a3a, x, 1.9, -19.8, 0, 0, 0); }
    for (const [x, z] of [[35.4, -35.6], [31.6, -36.2]]) { cyl(x, 0, z, 1.0, 3.2, 0x59627a, 16); ex(x, 0.6, z, 0.4, 2.4, 2.02, 0x6affc0); cyl(x, 3.2, z, 0.9, 0.2, 0x39415a, 16); addRound(x, z, 1.0, 3.2); }
    for (const x of [18.6, 21.2]) { prop(x, -36.7, 1.8, 0.8, 1.7, 0x2c3652); ex(x, 0.9, -36.28, 1.4, 0.7, 0.03, 0x3fa8ff); for (let k = 0; k < 4; k++) blink(x - 0.6 + k * 0.4, 1.55, -36.27, [0xff5a5a, 0x44ff88, 0xffd23a][k % 3], 1 + k * 0.4); }
    holo('ENGINE ROOM', 'REACTOR CORE · DECK 3', c, 27, 3.4, -36.8);
  }
  // =============== CARGO BAY (south) ===============
  { const c = SEC.cargo, ctr = [0xd25a3a, 0x3a7be0, 0x3ec27a, 0xe0b030, 0x8f5be0];
    const crates = (x, z, nx, nz, lv, ry = 0) => { for (let l = 0; l < lv; l++) for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) { const m = new THREE.Mesh(new THREE.BoxGeometry(1.16, 1.16, 1.16), crateMat); m.position.set(x + (i - (nx - 1) / 2) * 1.2, 0.6 + l * 1.2, z + (k - (nz - 1) / 2) * 1.2); m.rotation.y = (l * 0.07); st.add(m); } OB(x, z, nx * 1.2, nz * 1.2, lv * 1.2); };
    for (const [x, z, nx, nz, lv] of [[-19, 17.5, 2, 1, 2], [-9.5, 17.5, 1, 1, 3], [9, 17.5, 2, 1, 2], [18.5, 17.5, 1, 1, 1], [33, 17.5, 2, 1, 3], [-35, 18, 1, 2, 2], [-14, 25.5, 2, 2, 2], [-4.5, 29.5, 2, 1, 1], [13, 24.5, 1, 2, 3], [34, 26, 2, 2, 2], [-34, 27, 2, 2, 2], [-8, 24, 1, 1, 1]]) crates(x, z, nx, nz, lv);
    const container = (x, z, ry, lv, ci) => { const m = new THREE.BoxGeometry(6, 2.4, 2.4); P(cont, m, ctr[ci % 5], x, 1.2 + lv * 2.4, z, ry); if (lv === 0) OB(x, z, ry ? 2.4 : 6, ry ? 6 : 2.4, 2.4); ex(x, 2.4 + lv * 2.4, z, ry ? 0.1 : 5.6, 0.04, ry ? 5.6 : 0.1, 0xe8f6ff); };
    container(-8.5, 35.4, 0, 0, 0); container(-8.5, 35.4, 0, 1, 1); container(7.5, 35.3, 0, 0, 2); container(0.0, 31.4, Math.PI / 2, 0, 3); container(31.8, 33.2, 0, 0, 4); container(-34, 35.4, Math.PI / 2, 0, 1);
    for (const [x, z, r] of [[8, 28.5, 0.5], [-31, 24, -0.4]]) { // forklifts
      const cs = Math.cos(r), sn = Math.sin(r), at = (lx, lz) => [x + lx * cs + lz * sn, z - lx * sn + lz * cs];
      bx(x, 0.25, z, 1.6, 0.7, 2.2, 0xffc933, r); for (const [wx, wz] of [[-0.8, -0.7], [0.8, -0.7], [-0.8, 0.8], [0.8, 0.8]]) { const [ax, az] = at(wx, wz); P(VC, new THREE.CylinderGeometry(0.3, 0.3, 0.3, 10), 0x1a1d26, ax, 0.3, az, r, 0, Math.PI / 2); }
      for (const sx of [-0.7, 0.7]) { const [ax, az] = at(sx, -0.1); bx(ax, 0.95, az, 0.08, 1.2, 0.08, 0x2c3342, r); }
      const [rx, rz] = at(0, -0.1); bx(rx, 2.1, rz, 1.7, 0.08, 1.3, 0x2c3342, r); const [mx, mz] = at(0, 1.25); for (const sx of [-0.45, 0.45]) { const [fx, fz] = at(sx, 1.25); bx(fx, 0.2, fz, 0.1, 2.4, 0.12, 0x59627a, r); } const [f1x, f1z] = at(-0.4, 1.9), [f2x, f2z] = at(0.4, 1.9);
      bx(f1x, 0.15, f1z, 0.12, 0.08, 1.4, 0x59627a, r); bx(f2x, 0.15, f2z, 0.12, 0.08, 1.4, 0x59627a, r); ex(mx, 2.55, mz, 0.2, 0.08, 0.2, 0xff9a3a, r); blink(x, 2.2, z, 0xff9a3a, 2.2);
      OB(x, z, 1.9, 2.8, 1.2, r);
    }
    for (const [x, z] of [[-12.3, 35.4], [-12.9, 34.5], [-12.0, 34.4], [11.5, 34.6], [12.3, 35.4]]) { cyl(x, 0, z, 0.38, 0.95, 0x3a7be0, 10); cyl(x, 0.95, z, 0.39, 0.06, 0xffc933, 10); OB(x, z, 0.8, 0.8, 0.95); }
    // loading ramp -> 1.8 m platform, and a 2.4 m container-top lookout with its own flight
    const g2 = addClimb([{ x: -24, z: 26.8 }]), g3 = addClimb([{ x: 22, z: 27.8 }]);
    platform(-24, 35.625, 10, 2.125, 1.8, g2, baseMat2, gratMat2, c); stairs(-24, 30.4, 2.0, 3.1, 0, 0, 1.8, { grp: g2, next: null, c });
    platform(22, 35.475, 6, 2.275, 2.4, g3, baseMat2, gratMat2, c); stairs(22, 30.7, 1.3, 2.5, 0, 0, 2.4, { grp: g3, next: null, c }); fader(-24, 34, 11, [baseMat2, gratMat2], 0.3, 1.6);
    crates(-29, 35.8, 2, 1, 1); crates(-18.6, 35.6, 1, 1, 2); crates(26, 36.0, 1, 1, 1);
    for (let s = -34; s <= 34; s += 4) { ex(s, 0.0, 19.8, 1.6, 0.03, 0.18, c); ex(s, 0.0, 33.0, 1.6, 0.03, 0.18, 0x222222); }
    ex(0, 0.0, 28.2, 0.2, 0.03, 18, 0xffd23a);
    for (const sx of [-6.5, 6.5]) { const bc = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.4, 10), new THREE.MeshBasicMaterial({ color: 0xffb020, toneMapped: false })); bc.position.set(sx, 3.45, H - 0.4); dyn.add(bc); spinners.push([bc, 3.2]); }
    holo('CARGO BAY', 'LOADING · FREIGHT · FUEL', c, 0, 3.2, 17.1);
  }
  // =============== OBSERVATION LOUNGE (east) ===============
  { const c = SEC.obs;
    for (const z of [-6.2, 6.2]) { prop(35.0, z, 1.0, 5.0, 0.5, 0x4a6aa8); bx(36.0, 0.5, z, 0.3, 0.7, 5.0, 0x4a6aa8); ex(35.0, 0.5, z, 0.9, 0.04, 4.8, 0x8fe8ff); }
    for (const [x, z] of [[23.5, -6.5], [23.5, 6.5], [30.0, -7.2], [30.0, 7.2]]) { cyl(x, 0, z, 0.8, 0.8, 0xe9eef7, 16); ex(x, 0.8, z, 1.4, 0.03, 1.4, c); addRound(x, z, 0.8, 0.8); for (const a of [0, 2.1, 4.2]) cyl(x + Math.cos(a) * 1.3, 0, z + Math.sin(a) * 1.3, 0.28, 0.45, [0xff7ad0, 0xffd23a, 0x6affc0][(a / 2.1) | 0], 8); }
    cyl(27, 0, 0, 1.5, 0.8, 0x39415a, 20); ex(27, 0.8, 0, 2.6, 0.03, 2.6, c); addRound(27, 0, 1.5, 0.9);
    const sm = new THREE.Mesh(new THREE.IcosahedronGeometry(0.75, 1), holoMat(c, 0.6, true)); sm.position.set(27, 1.9, 0); dyn.add(sm); spinners.push([sm, 0.5]);
    const sr = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.035, 6, 28), holoMat(0xffffff, 0.7)); sr.position.set(27, 1.9, 0); sr.rotation.x = 1.0; dyn.add(sr); spinners.push([sr, 0.8, 'z']);
    for (let k = 0; k < 7; k++) { const a = k * 0.9, rr = 0.5 + (k % 3) * 0.28; ball(27 + Math.cos(a) * rr, 1.5 + (k % 4) * 0.2, Math.sin(a) * rr, 0.06, 0xffffff, EM); }
    glowFlat(27, 0, 3.4, c, 0.3);
    prop(20.4, -10.3, 6.0, 0.9, 1.0, 0x59627a); ex(20.4, 1.0, -10.3, 6.0, 0.04, 0.9, 0xffe2b0); // p36: moved aside so the north door leads straight in for (const sx of [-1, 1]) { cyl(18.4, 0, sx * 9.6, 0.5, 0.45, 0x59627a, 12); ball(18.4, 0.95, sx * 9.6, 0.55, 0x3ec27a); addRound(18.4, sx * 9.6, 0.55, 1.2); }
    holo('OBSERVATION', 'STAR LOUNGE', c, 27.0, 3.0, -10.4);
  }

  // ---------- merge vertex-coloured props + emissive strips + containers ----------
  const flush = (list, mat) => { if (!list.length) return; const mg = mergeGeometries(list, false); if (!mg) return; const m = new THREE.Mesh(mg, mat); m.matrixAutoUpdate = false; st.add(m); list.length = 0; };
  for (const g of cont) { const uvg = g; if (!uvg.attributes.uv) { const n = uvg.attributes.position.count, uv = new Float32Array(n * 2); for (let i = 0; i < n; i++) { uv[i * 2] = uvg.attributes.position.getX(i) * 0.5 + uvg.attributes.position.getZ(i) * 0.5; uv[i * 2 + 1] = uvg.attributes.position.getY(i) * 0.3; } uvg.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); } }
  flush(cont, contMat);
  // merge textured meshes per material
  root.updateMatrixWorld(true);
  const buckets = new Map(), kill = [];
  st.traverse((o) => { if (!o.isMesh) return; if (o.material === vcMat || o.material === emMat || o.material === contMat) return;
    let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    for (const n of Object.keys(g.attributes)) if (n !== 'position' && n !== 'normal' && n !== 'uv') g.deleteAttribute(n);
    g.applyMatrix4(o.matrixWorld); const key = o.material.uuid; if (!buckets.has(key)) buckets.set(key, { mat: o.material, list: [] }); buckets.get(key).list.push(g); kill.push(o); });
  for (const o of kill) o.parent && o.parent.remove(o);
  for (const { mat, list } of buckets.values()) { const mg = mergeGeometries(list, false); if (!mg) continue; const m = new THREE.Mesh(mg, mat); m.matrixAutoUpdate = false; st.add(m); }
  flush(VC, vcMat); flush(EM, emMat);
  { const gm = basic(0x5c5c5c, { vertexColors: true }); flush(DR, gm); }

  // ---------- blinking console / door lights (one instanced mesh) ----------
  const bl = new THREE.InstancedMesh(new THREE.BoxGeometry(0.13, 0.08, 0.13), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), blinkers.length);
  blinkers.forEach(([x, y, z, c], i) => { _m.makeTranslation(x, y, z); bl.setMatrixAt(i, _m); bl.setColorAt(i, col.set(c)); }); bl.frustumCulled = false; dyn.add(bl);
  const baseCols = blinkers.map((b) => new THREE.Color(b[3]));
  let blT = 0;
  tickers.push((dt, t) => { blT += dt; if (blT < 0.1) return; blT = 0;
    blinkers.forEach((b, i) => { const k = Math.sin(t * b[4] * 2.4 + b[5]) > 0.1 ? 1 : 0.12; col.copy(baseCols[i]).multiplyScalar(k); bl.setColorAt(i, col); }); bl.instanceColor.needsUpdate = true; });

  // ---------- floating dust + reactor sparks (two Points, shader animated) ----------
  function motes(n, region, cfg) {
    const g = new THREE.BufferGeometry(), pos = new Float32Array(n * 3), a = new Float32Array(n * 3), r = rnd(cfg.seed);
    for (let i = 0; i < n; i++) { pos[i * 3] = region[0] + r() * (region[2] - region[0]); pos[i * 3 + 1] = region[4] + r() * (region[5] - region[4]); pos[i * 3 + 2] = region[1] + r() * (region[3] - region[1]); a[i * 3] = 0.15 + r() * 0.4; a[i * 3 + 1] = 0.3 + r() * 0.9; a[i * 3 + 2] = r(); }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aS', new THREE.BufferAttribute(a, 3));
    const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: { value: 0 }, uC: { value: new THREE.Color(cfg.color) }, uH: { value: cfg.h }, uSpark: { value: cfg.spark ? 1 : 0 } },
      vertexShader: `attribute vec3 aS; uniform float uT; uniform float uH; uniform float uSpark; varying float vA;
        void main(){ vec3 p = position; float k = fract(uT * aS.x * (uSpark > 0.5 ? 0.9 : 0.12) + aS.z);
          if (uSpark > 0.5) { p.y += k * uH; p.x += (aS.y - 0.7) * k * 2.2; p.z += (aS.x - 0.35) * k * 3.0; vA = (1.0 - k) * (0.6 + 0.4 * sin(uT * 20.0 + aS.z * 40.0)); }
          else { p.y = 0.25 + mod(p.y + uT * aS.x * 0.3, uH); p.x += sin(uT * aS.y * 0.5 + aS.z * 6.28) * 0.7; p.z += cos(uT * aS.y * 0.4 + aS.z * 5.0) * 0.7; vA = 0.25 + 0.4 * aS.z; }
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = clamp(${cfg.size.toFixed(1)} / -mv.z, 1.5, 6.0); }`,
      fragmentShader: `uniform vec3 uC; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(uC, smoothstep(0.5, 0.05, d) * vA); }` });
    const pt = new THREE.Points(g, mat); pt.frustumCulled = false; dyn.add(pt); tickers.push((dt, t) => { mat.uniforms.uT.value = t; });
  }
  motes(260, [-37, -37, 37, 37, 0.2, 3.2], { seed: 5, color: 0xbfe0ff, size: 40, h: 3.2 });
  motes(90, [24, -30, 30, -24, 0.9, 1.0], { seed: 8, color: 0xffa040, size: 50, h: 4.0, spark: true });

  // ---------- wandering cleaning drones + a little robot ----------
  function makeBot(kind) {
    const L = [];
    if (kind === 'drone') { P(L, new THREE.CylinderGeometry(0.4, 0.4, 0.14, 16), 0xdfe6f2, 0, 0, 0); P(L, new THREE.SphereGeometry(0.24, 10, 6, 0, 6.3, 0, 1.57), 0x4d8dff, 0, 0.07, 0); P(L, new THREE.CylinderGeometry(0.43, 0.43, 0.05, 16), 0x2c3342, 0, -0.08, 0); P(L, new THREE.BoxGeometry(0.2, 0.06, 0.06), 0x44ffcc, 0, 0.0, 0.4); }
    else { P(L, new THREE.BoxGeometry(0.55, 0.7, 0.4), 0xffa23a, 0, 0.85, 0); P(L, new THREE.BoxGeometry(0.42, 0.32, 0.36), 0xc8d2e6, 0, 1.4, 0); P(L, new THREE.BoxGeometry(0.1, 0.1, 0.05), 0xffee66, -0.1, 1.42, 0.19); P(L, new THREE.BoxGeometry(0.1, 0.1, 0.05), 0xffee66, 0.1, 1.42, 0.19);
      P(L, new THREE.BoxGeometry(0.14, 0.5, 0.14), 0x39415a, -0.15, 0.25, 0); P(L, new THREE.BoxGeometry(0.14, 0.5, 0.14), 0x39415a, 0.15, 0.25, 0); P(L, new THREE.BoxGeometry(0.1, 0.5, 0.12), 0xc8d2e6, -0.34, 0.9, 0); P(L, new THREE.BoxGeometry(0.1, 0.5, 0.12), 0xc8d2e6, 0.34, 0.9, 0); P(L, new THREE.CylinderGeometry(0.02, 0.02, 0.3, 4), 0x39415a, 0, 1.7, 0); P(L, new THREE.SphereGeometry(0.06, 6, 5), 0xff4444, 0, 1.88, 0); }
    const m = new THREE.Mesh(mergeGeometries(L, false), vcMat); dyn.add(m); return m;
  }
  const walkers = [];
  function patrol(kind, path, speed, y) { const m = makeBot(kind); m.position.set(path[0][0], y, path[0][1]); walkers.push({ m, path, i: 1, speed, y, kind, ph: Math.random() * 6 }); }
  patrol('drone', [[-6.8, -3.4], [6.8, -3.4], [6.8, 6.4], [-6.8, 6.4]], 1.0, 0.5); patrol('drone', [[-33, -2.5], [-19, -2.5], [-19, 2.5], [-33, 2.5]], 0.9, 0.5);
  patrol('drone', [[-34, 21.5], [34, 21.5]], 1.3, 0.5); patrol('drone', [[19, -3.0], [36, -3.0], [36, 3.0], [19, 3.0]], 0.8, 0.5); patrol('drone', [[-34, -21.5], [-18, -21.5], [-18, -19], [-34, -19]], 0.9, 0.5);
  patrol('robot', [[-34, 13.6], [34, 13.6]], 1.5, 0);
  tickers.push((dt, t) => { for (const w of walkers) { const [tx, tz] = w.path[w.i], dx = tx - w.m.position.x, dz = tz - w.m.position.z, d = Math.hypot(dx, dz);
      if (d < 0.25) { w.i = (w.i + 1) % w.path.length; continue; } const sp = Math.min(w.speed * dt, d); w.m.position.x += dx / d * sp; w.m.position.z += dz / d * sp;
      const ry = Math.atan2(dx, dz); let da = ry - w.m.rotation.y; da = Math.atan2(Math.sin(da), Math.cos(da)); w.m.rotation.y += da * Math.min(1, dt * 6);
      w.m.position.y = w.y + (w.kind === 'drone' ? Math.sin(t * 3 + w.ph) * 0.05 : Math.abs(Math.sin(t * 7 + w.ph)) * 0.06); w.m.rotation.z = w.kind === 'robot' ? Math.sin(t * 7 + w.ph) * 0.05 : 0; } });

  // ---------- animation: reactor pulse, holo spin/bob, glow pulses, camera occlusion fade ----------
  tickers.push((dt, t) => {
    const p = 0.5 + 0.5 * Math.sin(t * 2.2); reactor.core.material.color.setHSL(0.06 + 0.02 * p, 1, 0.5 + 0.12 * p); reactor.core.scale.set(1 + 0.06 * p, 1, 1 + 0.06 * p); reactor.glow.material.opacity = 0.55 + 0.35 * p; reactor.glow.scale.setScalar(8 + 1.6 * p);
    reactor.rings.forEach((r, i) => { r.rotation.z += dt * (i % 2 ? -1.6 : 1.6); r.position.y = 1.6 + i * 1.2 + Math.sin(t * 1.5 + i) * 0.12; });
    for (const [m, sp, ax] of spinners) { if (ax === 'z') m.rotation.z += dt * sp; else m.rotation.y += dt * sp; }
    for (const [m, y0, ph] of signs) { m.position.y = y0 + Math.sin(t * 1.4 + ph) * 0.08; m.material.opacity = 0.88 + 0.1 * Math.sin(t * 3 + ph); }
    for (const [mat, o, ph] of pulses) mat.opacity = o * (0.8 + 0.2 * Math.sin(t * 1.8 + ph));
  });
  tickers.push((dt, t, cam) => {
    if (!cam) return; const py = cam.position.y - 9.6, cx = cam.position.x, cz = cam.position.z, px = cx, pz = cz - 6.2, vx = px - cx, vz = pz - cz, L2 = vx * vx + vz * vz || 1;
    for (const f of faders) { let u = ((f.x - cx) * vx + (f.z - cz) * vz) / L2; u = Math.max(0, Math.min(1, u)); const d = Math.hypot(cx + vx * u - f.x, cz + vz * u - f.z), want = d < f.r && py < f.topY ? f.min : 1;
      if (Math.abs(want - f.op) < 0.003) continue; f.op += (want - f.op) * Math.min(1, dt * 7); for (const m of f.mats) { m.opacity = f.op; m.depthWrite = f.op > 0.9; } }
  });

  let calls = 0; root.traverse((o) => { if (o.isMesh || o.isLine || o.isPoints || o.isSprite) calls++; });
  return {
    tick(dt, t, cam) { for (const f of tickers) f(dt, t, cam); },
    env: { sky: 0x04060f, fogNear: 95, fogFar: 280, hemiSky: 0xd6e4ff, hemiGround: 0x4a5478, hemi: 2.0, sun: 1.25, sunColor: 0xdfe9ff, exposure: 1.08 },
    spawn: { x: 0, z: 6.8 },
    stats: { drawables: calls, blinkers: blinkers.length, signs: signs.length, drones: walkers.length, merged: buckets.size },
  };
}
