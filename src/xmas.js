// Christmas Dome map: procedural/primitive geometry, merged per material for iPhone.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const XC = { x: 0, z: -12 }; // dome centre (tree)
export const XR = 40;               // dome radius

const matCache = {};
function lam(color, o = {}) {
  const k = 'L' + color + JSON.stringify(o);
  return matCache[k] || (matCache[k] = new THREE.MeshLambertMaterial(Object.assign({ color }, o)));
}
function basic(color, o = {}) {
  const k = 'B' + color + JSON.stringify(o);
  return matCache[k] || (matCache[k] = new THREE.MeshBasicMaterial(Object.assign({ color }, o)));
}
function cv(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
function rnd(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

function snowTex() {
  const r = rnd(7);
  const t = cv(256, 256, (g, w, h) => {
    g.fillStyle = '#eef4fb'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { g.fillStyle = r() < 0.5 ? 'rgba(190,210,235,.35)' : 'rgba(255,255,255,.9)'; const s = 1 + r() * 3; g.fillRect(r() * w, r() * h, s, s); }
    for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(170,195,230,.18)'; g.beginPath(); g.ellipse(r() * w, r() * h, 8 + r() * 26, 4 + r() * 10, r() * 3, 0, 7); g.fill(); }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
function cobbleTex() {
  const r = rnd(11);
  const t = cv(256, 256, (g, w, h) => {
    g.fillStyle = '#5b5560'; g.fillRect(0, 0, w, h);
    const s = 32;
    for (let y = 0; y < h; y += s) for (let x = -(y / s % 2) * s / 2; x < w; x += s) {
      const v = 110 + r() * 50 | 0; g.fillStyle = `rgb(${v},${v - 8},${v + 6})`;
      g.beginPath(); g.roundRect(x + 2, y + 2, s - 4, s - 4, 7); g.fill();
      if (r() < 0.35) { g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.ellipse(x + s * r(), y + s * r(), 5 + r() * 6, 2 + r() * 3, 0, 0, 7); g.fill(); }
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
function stripeTex(a, b, n = 8, diag = false) {
  const t = cv(128, 128, (g, w, h) => {
    for (let i = 0; i < n * 2; i++) {
      g.fillStyle = i % 2 ? b : a;
      if (diag) { g.beginPath(); const x = i * w / n - w; g.moveTo(x, h); g.lineTo(x + w / n, h); g.lineTo(x + w / n + w, 0); g.lineTo(x + w, 0); g.fill(); }
      else g.fillRect(i * w / n, 0, w / n, h);
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
// facade: windows (glow mask returned separately), door, sign band
function facade({ wall, trim, rows, cols, sign, signBg, signFg, door = true, seed = 1, warm = '#ffd27a' }) {
  const W = 256, H = 256, r = rnd(seed);
  const top = sign ? 52 : 14, bottom = door ? 70 : 14;
  const lit = [];
  const map = cv(W, H, (g) => {
    g.fillStyle = wall; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(0,0,0,.08)'; for (let y = 0; y < H; y += 10) g.fillRect(0, y, W, 1);
    if (sign) {
      g.fillStyle = signBg; g.beginPath(); g.roundRect(10, 8, W - 20, 38, 9); g.fill();
      g.strokeStyle = '#fff'; g.lineWidth = 3; g.stroke();
      g.fillStyle = signFg; g.font = '900 25px Arial Black, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(sign, W / 2, 28);
    }
    const ah = H - top - bottom, cw = (W - 20) / cols, rh = ah / Math.max(1, rows);
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const wx = 10 + x * cw + cw * 0.18, wy = top + y * rh + rh * 0.16, ww = cw * 0.64, wh = rh * 0.62;
      g.fillStyle = trim; g.fillRect(wx - 4, wy - 4, ww + 8, wh + 8);
      const on = r() < 0.8; lit.push([wx, wy, ww, wh, on]);
      g.fillStyle = on ? warm : '#2b3550'; g.fillRect(wx, wy, ww, wh);
      g.fillStyle = trim; g.fillRect(wx + ww / 2 - 2, wy, 4, wh); g.fillRect(wx, wy + wh / 2 - 2, ww, 4);
      g.fillStyle = '#fff'; g.fillRect(wx - 5, wy + wh + 3, ww + 10, 5);
    }
    if (door) {
      g.fillStyle = trim; g.fillRect(W / 2 - 30, H - 66, 60, 66);
      g.fillStyle = '#7a2a2a'; g.fillRect(W / 2 - 24, H - 60, 48, 60);
      g.fillStyle = warm; g.fillRect(W / 2 - 16, H - 52, 32, 18);
      g.strokeStyle = '#2f7a3a'; g.lineWidth = 7; g.beginPath(); g.arc(W / 2, H - 24, 9, 0, 7); g.stroke();
      g.fillStyle = '#e02a3a'; g.fillRect(W / 2 - 4, H - 36, 8, 6);
    }
  });
  const emissiveMap = cv(W, H, (g) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
    for (const [wx, wy, ww, wh, on] of lit) if (on) { g.fillStyle = warm; g.fillRect(wx, wy, ww, wh); }
    if (sign) { g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(10, 8, W - 20, 38); }
    if (door) { g.fillStyle = warm; g.fillRect(W / 2 - 16, H - 52, 32, 18); }
  });
  return new THREE.MeshLambertMaterial({ map, emissive: 0xffffff, emissiveMap, emissiveIntensity: 0.85 });
}

export function buildXmas(root, api) {
  const { addObstacle, addRound } = api;
  const C = XC;
  const st = new THREE.Group(); root.add(st);     // static, merged at the end
  const dyn = new THREE.Group(); root.add(dyn);   // animated
  const bulbs = [];                               // [x,y,z,hex]
  const tickers = [];
  const W = (x, z) => [C.x + x, C.z + z];
  const M = (geo, mat, x, y, z, ry = 0, parent = st) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.y = ry; parent.add(m); return m; };
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);

  // ---- ground: snow inside, snow outside, cobble paths and plaza
  const snow = snowTex(); snow.repeat.set(10, 10);
  const snowOut = snowTex(); snowOut.repeat.set(26, 26);
  const g0 = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), lam(0xffffff, { map: snowOut })); g0.rotation.x = -Math.PI / 2; g0.position.set(C.x, -0.03, C.z); st.add(g0);
  const g1 = new THREE.Mesh(new THREE.CircleGeometry(XR + 0.4, 64), lam(0xffffff, { map: snow })); g1.rotation.x = -Math.PI / 2; g1.position.set(C.x, -0.01, C.z); st.add(g1);
  const cob = cobbleTex();
  const pathMat = (rx, ry) => { const t = cob.clone(); t.needsUpdate = true; t.repeat.set(rx, ry); return lam(0xffffff, { map: t, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }); };
  const pl = new THREE.Mesh(new THREE.CircleGeometry(8.5, 48), pathMat(5, 5)); pl.rotation.x = -Math.PI / 2; pl.position.set(C.x, 0.01, C.z); st.add(pl);
  for (const [ax, az] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const len = XR - 8;
    const p = new THREE.Mesh(new THREE.PlaneGeometry(ax ? len : 5, ax ? 5 : len), pathMat(ax ? len / 5 : 1, ax ? 1 : len / 5));
    p.rotation.x = -Math.PI / 2; p.position.set(C.x + ax * (8 + len / 2 - 0.5), 0.012, C.z + az * (8 + len / 2 - 0.5)); st.add(p);
  }

  // ---- dome
  const glass = new THREE.Mesh(new THREE.SphereGeometry(XR, 48, 18, 0, Math.PI * 2, 0, Math.PI / 2),
    new THREE.MeshPhongMaterial({ color: 0xd6f1ff, specular: 0xffffff, shininess: 140, transparent: true, opacity: 0.09, side: THREE.DoubleSide, depthWrite: false }));
  glass.position.set(C.x, 0, C.z); glass.renderOrder = 5; dyn.add(glass);
  const frame = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.SphereGeometry(XR + 0.05, 20, 7, 0, Math.PI * 2, 0, Math.PI / 2)),
    new THREE.LineBasicMaterial({ color: 0xcfeeff, transparent: true, opacity: 0.32, depthWrite: false }));
  frame.position.copy(glass.position); dyn.add(frame);
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(XR, XR, 2.6, 72, 1, true),
    new THREE.MeshPhongMaterial({ color: 0xbfe8ff, specular: 0xffffff, shininess: 100, transparent: true, opacity: 0.26, side: THREE.DoubleSide, depthWrite: false }));
  wall.position.set(C.x, 1.3, C.z); wall.renderOrder = 4; dyn.add(wall);
  const ringG = new THREE.TorusGeometry(XR, 0.32, 8, 96); ringG.rotateX(Math.PI / 2);
  M(ringG, lam(0xc8d2e0), C.x, 0.25, C.z); M(ringG.clone(), lam(0xc8d2e0), C.x, 2.6, C.z);
  for (let i = 0; i < 64; i++) { const a = (i / 64) * Math.PI * 2; bulbs.push([C.x + Math.cos(a) * (XR - 0.4), 2.62, C.z + Math.sin(a) * (XR - 0.4), [0xff3b3b, 0x3bff6a, 0xffd23b, 0x3bb4ff][i % 4]]); }

  // ---- outside pines (instanced)
  {
    const n = 110, r = rnd(3);
    const cone = new THREE.ConeGeometry(1.8, 5, 7), cap = new THREE.ConeGeometry(1.0, 2.2, 7);
    const a = new THREE.InstancedMesh(cone, lam(0x1f5a3a), n), b = new THREE.InstancedMesh(cap, lam(0xf4f8ff), n);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      const ang = r() * Math.PI * 2, rad = XR + 5 + r() * 32, sc = 0.8 + r() * 1.1;
      s.set(sc, sc, sc);
      p.set(C.x + Math.cos(ang) * rad, 2.5 * sc, C.z + Math.sin(ang) * rad); m.compose(p, q, s); a.setMatrixAt(i, m);
      p.y = 4.4 * sc; m.compose(p, q, s); b.setMatrixAt(i, m);
    }
    dyn.add(a, b);
  }

  // ---- grand tree
  {
    const layers = [[4.2, 1.0], [3.5, 3.4], [2.8, 5.7], [2.1, 7.9], [1.35, 9.9]];
    const green = lam(0x1d6b3a), green2 = lam(0x2a8a4a), snowM = lam(0xf6fbff);
    M(new THREE.CylinderGeometry(0.55, 0.75, 2.2, 10), lam(0x6b4226), C.x, 1.1, C.z);
    layers.forEach(([rad, y], i) => {
      M(new THREE.ConeGeometry(rad, 3.6, 18), i % 2 ? green2 : green, C.x, y + 1.8, C.z, i * 0.4);
      const lip = new THREE.TorusGeometry(rad * 0.82, 0.16, 5, 24); lip.rotateX(Math.PI / 2);
      M(lip, snowM, C.x, y + 0.75, C.z);
    });
    // garland spiral + lights
    const pts = [];
    const coneR = (y) => { let best = 0; for (const [rad, y0] of layers) { const t = (y - y0) / 3.6; if (t >= 0 && t <= 1) best = Math.max(best, rad * (1 - t)); } return best; };
    for (let i = 0; i <= 220; i++) {
      const t = i / 220, y = 1.6 + t * 11.2, a = t * Math.PI * 2 * 5.5, rr = coneR(y) * 0.92 + 0.18;
      pts.push(new THREE.Vector3(C.x + Math.cos(a) * rr, y, C.z + Math.sin(a) * rr));
      if (i % 2 === 0) bulbs.push([pts[i].x, y + 0.08, pts[i].z, [0xffe27a, 0xff5a5a, 0x7affc0, 0x7ac8ff, 0xff9af0][i % 5]]);
    }
    M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 260, 0.07, 5), basic(0xffcf4a), 0, 0, 0);
    // ornaments
    const r = rnd(9), orn = new THREE.InstancedMesh(new THREE.SphereGeometry(0.24, 10, 8), new THREE.MeshPhongMaterial({ color: 0xffffff, shininess: 90, specular: 0xffffff }), 70);
    const m = new THREE.Matrix4(), col = new THREE.Color();
    for (let i = 0; i < 70; i++) {
      const y = 1.6 + r() * 10.6, a = r() * Math.PI * 2, rr = coneR(y) * 0.95 + 0.05;
      m.makeTranslation(C.x + Math.cos(a) * rr, y, C.z + Math.sin(a) * rr); orn.setMatrixAt(i, m);
      orn.setColorAt(i, col.set([0xe0202e, 0xffc83d, 0x3a7bff, 0xd9e3ee, 0xc04ad8][i % 5]));
    }
    dyn.add(orn);
    // star
    const sh = new THREE.Shape();
    for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? 0.45 : 1.05; i ? sh.lineTo(Math.cos(a) * rr, -Math.sin(a) * rr) : sh.moveTo(Math.cos(a) * rr, -Math.sin(a) * rr); }
    const starG = new THREE.ExtrudeGeometry(sh, { depth: 0.3, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 1 }); starG.center();
    const star = M(starG, basic(0xffe066), C.x, 13.9, C.z, 0, dyn);
    const halo = M(new THREE.SphereGeometry(1.6, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffe9a0, transparent: true, opacity: 0.22, depthWrite: false, blending: THREE.AdditiveBlending }), C.x, 13.9, C.z, 0, dyn);
    tickers.push((dt, t) => { star.rotation.y = t * 0.8; halo.scale.setScalar(1 + Math.sin(t * 3) * 0.12); });
    // gifts
    const giftCols = [[0xe0202e, 0xffd23b], [0x2a8a4a, 0xff3b3b], [0x3a7bff, 0xffffff], [0xc04ad8, 0xffd23b], [0xffd23b, 0xe0202e], [0xffffff, 0xe0202e], [0x16a3a3, 0xffe066], [0xff7a2a, 0x2a8a4a]];
    giftCols.forEach(([a, b], i) => {
      const ang = (i / 8) * Math.PI * 2 + 0.3, rr = 3.5 + (i % 2) * 0.35, s = 0.7 + (i % 3) * 0.25;
      const x = C.x + Math.cos(ang) * rr, z = C.z + Math.sin(ang) * rr;
      M(box(s, s, s), lam(a), x, s / 2, z, ang);
      M(box(s + 0.04, s + 0.04, s * 0.18), lam(b), x, s / 2, z, ang);
      M(box(s * 0.18, s + 0.04, s + 0.04), lam(b), x, s / 2, z, ang);
    });
    addRound(C.x, C.z, 4.1, 14);
  }
  // candy canes around plaza
  const caneTex = stripeTex('#ffffff', '#e0202e', 6, true); caneTex.repeat.set(1, 4);
  const caneMat = lam(0xffffff, { map: caneTex });
  function cane(x, z, h = 2.4, ry = 0, s = 1) {
    M(new THREE.CylinderGeometry(0.13 * s, 0.13 * s, h, 10), caneMat, x, h / 2, z);
    const hook = new THREE.TorusGeometry(0.38 * s, 0.13 * s, 8, 14, Math.PI);
    M(hook, caneMat, x + Math.cos(ry) * 0.38 * s, h, z - Math.sin(ry) * 0.38 * s, ry);
    addRound(x, z, 0.25 * s, h);
  }
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + Math.PI / 8; cane(C.x + Math.cos(a) * 7.4, C.z + Math.sin(a) * 7.4, 2.2, a); }

  // ---- lamp posts along paths
  function lamp(x, z) {
    M(new THREE.CylinderGeometry(0.1, 0.14, 3.4, 8), lam(0x2b2f3a), x, 1.7, z);
    M(new THREE.SphereGeometry(0.3, 10, 8), basic(0xffe3a0), x, 3.5, z);
    M(new THREE.ConeGeometry(0.36, 0.3, 8), lam(0x2b2f3a), x, 3.85, z);
    const wr = new THREE.TorusGeometry(0.26, 0.09, 6, 12); M(wr, lam(0x2f7a3a), x, 2.6, z + 0.12);
    addRound(x, z, 0.18, 3.4);
  }
  for (const d of [13, 22, 31]) { for (const s of [-1, 1]) { lamp(...W(d * s, 3.1)); lamp(...W(3.1, d * s)); } }

  // ---- builders
  const roofPrism = (() => { const g = new THREE.CylinderGeometry(1, 1, 1, 3); g.rotateZ(Math.PI / 2); g.rotateX(-Math.PI / 2); return g; })();
  function lightsLine(x1, y1, z1, x2, y2, z2, cols, step = 0.5) {
    const n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1, z2 - z1) / step));
    for (let i = 0; i <= n; i++) { const t = i / n; bulbs.push([x1 + (x2 - x1) * t, y1 + (y2 - y1) * t - Math.sin(t * Math.PI * n) * 0.0, z1 + (z2 - z1) * t, cols[i % cols.length]]); }
  }
  // house: front faces +z
  function house(x, z, { w = 6, d = 5, wallC = 0xb5473a, trim = '#f4efe6', wallCss = '#b5473a', lights, seed = 1 }) {
    const h = 3.3;
    M(box(w, h, d), lam(wallC), x, h / 2, z);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(w, h), facade({ wall: wallCss, trim, rows: 1, cols: 2, door: true, seed })); f.position.set(x, h / 2, z + d / 2 + 0.01); st.add(f);
    const roof = M(roofPrism, lam(0xf6fbff), x, h + 1.1, z); roof.scale.set(w + 0.6, 2.2 / 1.5, (d + 0.8) / Math.sqrt(3));
    M(box(w + 0.7, 0.18, 0.25), lam(0x5a3a2a), x, h + 0.05, z + d / 2 + 0.35);
    M(box(0.7, 1.6, 0.7), lam(0x8a4a3a), x + w * 0.28, h + 1.5, z - d * 0.15);
    M(box(0.85, 0.2, 0.85), lam(0xf6fbff), x + w * 0.28, h + 2.35, z - d * 0.15);
    lightsLine(x - w / 2 - 0.2, h + 0.15, z + d / 2 + 0.42, x + w / 2 + 0.2, h + 0.15, z + d / 2 + 0.42, lights, 0.42);
    lightsLine(x - w / 2 - 0.2, h + 0.15, z + d / 2 + 0.42, x - w / 2 - 0.2, h + 2.3, z, lights, 0.45);
    lightsLine(x + w / 2 + 0.2, h + 0.15, z + d / 2 + 0.42, x + w / 2 + 0.2, h + 2.3, z, lights, 0.45);
    // snow piles
    M(new THREE.SphereGeometry(0.9, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), lam(0xf6fbff), x - w / 2 + 0.4, 0, z + d / 2 + 0.3).scale.set(1.2, 0.5, 0.8);
    addObstacle(x, z, w / 2, d / 2, 0, h + 2.2);
  }
  function shop(x, z, { w, d, h, wallC, wallCss, trim = '#f4efe6', sign, signBg, signFg = '#fff', rows = 1, cols = 3, awning = ['#e0202e', '#ffffff'], lights, seed = 2 }) {
    M(box(w, h, d), lam(wallC), x, h / 2, z);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(w, h), facade({ wall: wallCss, trim, rows, cols, sign, signBg, signFg, door: true, seed })); f.position.set(x, h / 2, z + d / 2 + 0.01); st.add(f);
    M(box(w + 0.4, 0.35, d + 0.4), lam(0xf6fbff), x, h + 0.15, z);
    M(box(w + 0.5, 0.2, 0.2), lam(0x3a2e2a), x, h - 0.02, z + d / 2 + 0.2);
    const at = stripeTex(awning[0], awning[1], 8); at.repeat.set(Math.max(1, w / 3), 1);
    const aw = M(box(Math.min(w - 0.6, 4.6), 0.1, 1.3), lam(0xffffff, { map: at }), x, 2.55, z + d / 2 + 0.6); aw.rotation.x = 0.35;
    if (lights) lightsLine(x - w / 2, h + 0.35, z + d / 2 + 0.25, x + w / 2, h + 0.35, z + d / 2 + 0.25, lights, 0.45);
    addObstacle(x, z, w / 2, d / 2, 0, h + 0.4);
  }
  function pine(x, z, s = 1) {
    M(new THREE.CylinderGeometry(0.18 * s, 0.25 * s, 0.9 * s, 7), lam(0x6b4226), x, 0.45 * s, z);
    M(new THREE.ConeGeometry(1.3 * s, 2.6 * s, 9), lam(0x1d6b3a), x, 1.9 * s, z);
    M(new THREE.ConeGeometry(0.9 * s, 1.8 * s, 9), lam(0x2a8a4a), x, 2.9 * s, z);
    M(new THREE.ConeGeometry(0.5 * s, 0.9 * s, 9), lam(0xf6fbff), x, 3.65 * s, z);
    addRound(x, z, 0.55 * s, 3.5 * s);
  }
  function snowman(x, z, ry = 0) {
    const w = lam(0xf8fbff), k = lam(0x202228);
    M(new THREE.SphereGeometry(0.9, 14, 10), w, x, 0.8, z);
    M(new THREE.SphereGeometry(0.65, 14, 10), w, x, 2.0, z);
    M(new THREE.SphereGeometry(0.45, 14, 10), w, x, 2.9, z);
    const sc = new THREE.TorusGeometry(0.42, 0.11, 6, 14); sc.rotateX(Math.PI / 2); M(sc, lam(0xe0202e), x, 2.5, z);
    M(new THREE.CylinderGeometry(0.33, 0.33, 0.5, 12), k, x, 3.5, z); M(new THREE.CylinderGeometry(0.5, 0.5, 0.06, 14), k, x, 3.27, z);
    const dx = Math.sin(ry), dz = Math.cos(ry);
    const nose = M(new THREE.ConeGeometry(0.08, 0.45, 8), lam(0xff8a2a), x + dx * 0.55, 2.9, z + dz * 0.55); nose.rotation.x = Math.PI / 2; nose.rotation.y = ry;
    for (const s of [-1, 1]) M(new THREE.SphereGeometry(0.06, 6, 5), k, x + dx * 0.4 + dz * s * 0.15, 3.0, z + dz * 0.4 - dx * s * 0.15);
    for (let i = 0; i < 3; i++) M(new THREE.SphereGeometry(0.06, 6, 5), k, x + dx * 0.64, 1.75 + i * 0.22, z + dz * 0.64);
    for (const s of [-1, 1]) { const a = M(new THREE.CylinderGeometry(0.04, 0.05, 1.2, 5), lam(0x5a3a22), x + dz * s * 0.9, 2.2, z - dx * s * 0.9); a.rotation.z = s * 1.0; a.rotation.y = ry; }
    addRound(x, z, 0.85, 3.6);
  }
  function bench(x, z, ry) {
    const b = new THREE.Group(); b.position.set(x, 0, z); b.rotation.y = ry; st.add(b);
    const wd = lam(0x8a5a32), ir = lam(0x2b2f3a);
    const a = new THREE.Mesh(box(2.2, 0.12, 0.6), wd); a.position.y = 0.5; b.add(a);
    const c = new THREE.Mesh(box(2.2, 0.5, 0.1), wd); c.position.set(0, 0.85, -0.28); b.add(c);
    for (const s of [-1, 1]) { const l = new THREE.Mesh(box(0.1, 0.5, 0.55), ir); l.position.set(s * 0.95, 0.25, 0); b.add(l); }
    const sn = new THREE.Mesh(box(2.1, 0.06, 0.5), lam(0xf6fbff)); sn.position.y = 0.59; b.add(sn);
    addObstacle(x, z, 1.1, 0.35, ry, 0.75);
  }

  // ===== PARK (NW): snow hill, snowmen, ice rink
  {
    const [hx, hz] = W(-20, -21);
    const hill = M(new THREE.SphereGeometry(1, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2), lam(0xffffff, { map: snow }), hx, 0, hz); hill.scale.set(6.6, 4.2, 6.6);
    const sled = M(box(1.4, 0.18, 0.6), lam(0xd02030), hx + 2.0, 3.5, hz + 1.4, 0.6); sled.rotation.z = -0.4;
    addRound(hx, hz, 5.2, 4.2);
    pine(...W(-10, -31), 1.1); pine(...W(-30, -14), 1.2); pine(...W(-33, -23), 0.9); pine(...W(-8, -22), 0.8); pine(...W(-27, -29), 1.0);
    snowman(...W(-11, -12), 0.6); snowman(...W(-16, -30), 0.2); snowman(...W(-30, -21), 1.2);
    // ice rink
    const [rx, rz] = W(-23, -7);
    const ice = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshPhongMaterial({ color: 0xcdeeff, emissive: 0x1d3d55, specular: 0xffffff, shininess: 120, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
    ice.rotation.x = -Math.PI / 2; ice.scale.set(6.4, 4.2, 1); ice.position.set(rx, 0.03, rz); st.add(ice);
    const segs = 22;
    for (let i = 0; i < segs; i++) {
      if (i === 5 || i === 16) continue; // two entrances
      const a0 = (i / segs) * Math.PI * 2, a1 = ((i + 1) / segs) * Math.PI * 2, am = (a0 + a1) / 2;
      const x0 = rx + Math.cos(a0) * 6.6, z0 = rz + Math.sin(a0) * 4.4, x1 = rx + Math.cos(a1) * 6.6, z1 = rz + Math.sin(a1) * 4.4;
      const len = Math.hypot(x1 - x0, z1 - z0), ry = Math.atan2(-(z1 - z0), x1 - x0);
      M(box(len + 0.05, 0.55, 0.16), lam(i % 2 ? 0xe0202e : 0xffffff), (x0 + x1) / 2, 0.28, (z0 + z1) / 2, ry);
      if (i % 2 === 0) bulbs.push([(x0 + x1) / 2, 0.62, (z0 + z1) / 2, [0x7ac8ff, 0xffffff][(i / 2) % 2]]);
      addObstacle((x0 + x1) / 2, (z0 + z1) / 2, len / 2, 0.1, ry, 0.55);
      void am;
    }
    bench(...W(-14, -3.8), Math.PI); bench(...W(-31, -3.6), Math.PI);
  }

  // ===== FOOD (NE): big building, ramen, hot cocoa, fire pit + benches
  {
    const [bx, bz] = W(16, -25);
    shop(bx, bz, { w: 12, d: 7, h: 10, wallC: 0x3c5a8a, wallCss: '#3c5a8a', trim: '#e8eef8', sign: 'SNOWFLAKE MALL', signBg: '#1a2a4a', signFg: '#9fe8ff', rows: 3, cols: 4, awning: ['#2a6ad0', '#ffffff'], lights: [0x9fe8ff, 0xffffff], seed: 5 });
    // rooftop sign + snowflake
    M(box(6, 1.5, 0.3), basic(0x9fe8ff), bx, 11.4, bz + 2);
    const flake = new THREE.Group(); flake.position.set(bx, 13.2, bz + 2);
    for (let i = 0; i < 3; i++) { const bar = new THREE.Mesh(box(2.4, 0.22, 0.12), basic(0xffffff)); bar.rotation.z = (i / 3) * Math.PI; flake.add(bar); }
    dyn.add(flake); tickers.push((dt, t) => { flake.rotation.z = t * 0.6; });
    const [rx, rz] = W(28, -11);
    shop(rx, rz, { w: 7, d: 5, h: 5, wallC: 0x8a1f2a, wallCss: '#8a1f2a', trim: '#ffcf6a', sign: 'RAMEN', signBg: '#e8c25a', signFg: '#8a1f2a', cols: 2, awning: ['#e0202e', '#fff3d0'], lights: [0xffcf6a, 0xff3b3b], seed: 7 });
    for (let i = 0; i < 4; i++) M(new THREE.SphereGeometry(0.28, 10, 8), basic(0xff4a3a), rx - 2.6 + i * 1.75, 3.6, rz + 3.2);
    const [cx, cz] = W(7, -31);
    shop(cx, cz, { w: 6.5, d: 5, h: 4.6, wallC: 0x6b4226, wallCss: '#7a4a2a', trim: '#fff3d0', sign: 'HOT COCOA', signBg: '#fff3d0', signFg: '#6b3a1a', cols: 2, awning: ['#7a4a2a', '#fff3d0'], lights: [0xffe27a, 0xff9a3a], seed: 9 });
    M(new THREE.CylinderGeometry(1.0, 0.85, 1.5, 16), lam(0xf4f0e8), cx, 5.6, cz);
    M(new THREE.CylinderGeometry(0.92, 0.92, 0.12, 16), lam(0x6b3a1a), cx, 6.32, cz);
    for (let i = 0; i < 4; i++) M(new THREE.SphereGeometry(0.26, 8, 6), lam(0xffffff), cx - 0.4 + (i % 2) * 0.7, 6.45, cz - 0.3 + (i >> 1) * 0.5);
    const hdl = new THREE.TorusGeometry(0.45, 0.12, 6, 12); M(hdl, lam(0xf4f0e8), cx + 1.05, 5.6, cz);
    // fire pit
    const [fx, fz] = W(16, -11);
    const ringS = new THREE.TorusGeometry(1.15, 0.32, 6, 14); ringS.rotateX(Math.PI / 2); M(ringS, lam(0x6d6a70), fx, 0.25, fz);
    for (let i = 0; i < 3; i++) { const l = M(box(1.6, 0.22, 0.22), lam(0x5a3a22), fx, 0.2, fz, (i / 3) * Math.PI); void l; }
    const glow = new THREE.Mesh(new THREE.CircleGeometry(3.2, 24), new THREE.MeshBasicMaterial({ color: 0xff8a3a, transparent: true, opacity: 0.28, depthWrite: false, blending: THREE.AdditiveBlending }));
    glow.rotation.x = -Math.PI / 2; glow.position.set(fx, 0.04, fz); dyn.add(glow);
    const flames = [[0xff5a10, 0.75, 1.6], [0xffa020, 0.5, 1.25], [0xffe14a, 0.28, 0.9]].map(([c, r, h]) => {
      const fl = new THREE.Mesh(new THREE.ConeGeometry(r, h, 10), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.9, depthWrite: false }));
      fl.position.set(fx, 0.3 + h / 2, fz); dyn.add(fl); return { fl, h };
    });
    tickers.push((dt, t) => {
      flames.forEach(({ fl, h }, i) => { const s = 1 + Math.sin(t * (9 + i * 3) + i) * 0.14; fl.scale.set(1, s, 1); fl.position.y = 0.3 + (h * s) / 2; fl.rotation.y = t * (1 + i); });
      glow.material.opacity = 0.24 + Math.sin(t * 11) * 0.05;
    });
    addRound(fx, fz, 1.35, 0.9);
    bench(fx, fz + 3.0, 0 + Math.PI); bench(fx, fz - 3.0, 0); bench(fx + 3.0, fz, -Math.PI / 2); bench(fx - 3.0, fz, Math.PI / 2);
    // string lights from mall to ramen
    lightsLine(bx + 6, 4.5, bz + 3.6, rx - 3.5, 4.3, rz - 2.6, [0xffe27a, 0xff5a5a, 0x7affc0], 0.6);
  }

  // ===== LIVING (SW): houses with varied lights + Santa inflatable
  {
    const multi = [0xff3b3b, 0x3bff6a, 0xffd23b, 0x3bb4ff, 0xff7af0];
    house(...W(-10, 14), { wallC: 0xb5473a, wallCss: '#b5473a', lights: [0xffe9b0], seed: 11 });
    house(...W(-21, 10), { wallC: 0xe8dcc0, wallCss: '#e8dcc0', trim: '#6b3a1a', lights: multi, seed: 12 });
    house(...W(-31, 13), { w: 5.5, wallC: 0x5a7a9a, wallCss: '#5a7a9a', lights: [0x7ac8ff, 0xffffff], seed: 13 });
    house(...W(-12, 26), { wallC: 0x4a7a4a, wallCss: '#4a7a4a', lights: [0xff3b3b, 0x3bff6a], seed: 14 });
    house(...W(-24, 23), { w: 5.8, wallC: 0x8a5aa8, wallCss: '#8a5aa8', lights: [0xff7af0, 0xb48aff], seed: 15 });
    // Santa inflatable
    const [sx, sz] = W(-19, 18.5);
    const red = lam(0xd81e2a), wh = lam(0xffffff), skin = lam(0xf2c7a0);
    const body = M(new THREE.SphereGeometry(1, 18, 14), red, sx, 1.65, sz); body.scale.set(1.45, 1.65, 1.3);
    const belt = new THREE.TorusGeometry(1.36, 0.16, 6, 22); belt.rotateX(Math.PI / 2); M(belt, lam(0x1a1a1a), sx, 1.55, sz);
    M(box(0.5, 0.42, 0.1), basic(0xffd23b), sx, 1.55, sz + 1.33);
    M(new THREE.SphereGeometry(0.72, 16, 12), skin, sx, 3.65, sz);
    const beard = M(new THREE.SphereGeometry(0.62, 14, 10), wh, sx, 3.35, sz + 0.32); beard.scale.set(1, 1.1, 0.7);
    M(new THREE.ConeGeometry(0.66, 1.2, 14), red, sx, 4.65, sz);
    const brim = new THREE.TorusGeometry(0.64, 0.15, 6, 16); brim.rotateX(Math.PI / 2); M(brim, wh, sx, 4.1, sz);
    M(new THREE.SphereGeometry(0.2, 8, 6), wh, sx, 5.3, sz);
    for (const s of [-1, 1]) { M(new THREE.SphereGeometry(0.08, 6, 5), lam(0x202228), sx + s * 0.24, 3.8, sz + 0.66); const arm = M(new THREE.CylinderGeometry(0.28, 0.3, 1.5, 10), red, sx + s * 1.55, 2.4, sz); arm.rotation.z = s * -0.7; M(new THREE.SphereGeometry(0.3, 8, 6), wh, sx + s * 2.0, 3.0, sz); }
    M(new THREE.CylinderGeometry(1.2, 1.4, 0.3, 16), lam(0x2a2a2a), sx, 0.15, sz);
    addRound(sx, sz, 1.4, 5.3);
    pine(...W(-34, 4), 0.9); pine(...W(-6, 31), 0.9);
  }

  // ===== MARKET + TOY SHOP (SE)
  {
    const canopyCols = [['#e0202e', '#ffffff'], ['#2a8a4a', '#ffffff'], ['#e0202e', '#2a8a4a'], ['#2a6ad0', '#ffffff'], ['#ffc83d', '#e0202e'], ['#c04ad8', '#ffffff']];
    const goods = [0xe0202e, 0xffd23b, 0x3a7bff, 0x2a8a4a, 0xffffff, 0xff7a2a];
    function stall(x, z, i) {
      const [a, b] = canopyCols[i % canopyCols.length];
      for (const [px, pz] of [[-1.4, -1.0], [1.4, -1.0], [-1.4, 1.0], [1.4, 1.0]]) M(box(0.12, 2.3, 0.12), lam(0x6b4226), x + px, 1.15, z + pz);
      M(box(3.0, 0.9, 0.9), lam(0x8a5a32), x, 0.45, z + 0.7);
      M(box(3.1, 0.08, 1.0), lam(0xf6fbff), x, 0.94, z + 0.7);
      const ct = stripeTex(a, b, 6); ct.repeat.set(1, 1);
      const can = M(roofPrism, lam(0xffffff, { map: ct }), x, 2.7, z); can.scale.set(3.4, 0.8 / 1.5, 2.6 / Math.sqrt(3));
      for (let k = 0; k < 5; k++) M(box(0.32, 0.32, 0.32), lam(goods[(k + i) % goods.length]), x - 1.1 + k * 0.55, 1.15, z + 0.75, k * 0.4);
      lightsLine(x - 1.6, 2.3, z + 1.25, x + 1.6, 2.3, z + 1.25, [0xffe27a, 0xff5a5a, 0x7affc0], 0.4);
      addObstacle(x, z, 1.55, 1.25, 0, 2.6);
    }
    [[8, 8.5], [14, 8.5], [20, 8.5], [26, 8.5], [8, 15.5], [14, 15.5]].forEach(([x, z], i) => stall(...W(x, z), i));
    // toy shop
    const [tx, tz] = W(24, 20);
    shop(tx, tz, { w: 9, d: 6, h: 6, wallC: 0x2a7a7a, wallCss: '#2a8a86', trim: '#ffe066', sign: 'TOY SHOP', signBg: '#ff5aa8', signFg: '#fff', rows: 1, cols: 3, awning: ['#ff5aa8', '#ffffff'], lights: [0xff3b3b, 0x3bff6a, 0xffd23b, 0x3bb4ff], seed: 17 });
    // giant gift on roof
    M(box(2.2, 2.2, 2.2), lam(0xe0202e), tx, 7.5, tz); M(box(2.26, 2.26, 0.4), lam(0xffd23b), tx, 7.5, tz); M(box(0.4, 2.26, 2.26), lam(0xffd23b), tx, 7.5, tz);
    const bow = new THREE.TorusGeometry(0.4, 0.14, 6, 12); M(bow, lam(0xffd23b), tx - 0.35, 8.8, tz, 0.6); M(bow.clone(), lam(0xffd23b), tx + 0.35, 8.8, tz, -0.6);
    // nutcrackers + canes at the door
    for (const s of [-1, 1]) {
      const nx = tx + s * 3.2, nz = tz + 3.9;
      M(new THREE.CylinderGeometry(0.42, 0.42, 1.3, 12), lam(0xd81e2a), nx, 1.45, nz);
      M(new THREE.CylinderGeometry(0.36, 0.36, 0.9, 12), lam(0x1a2a6a), nx, 0.45, nz);
      M(new THREE.SphereGeometry(0.36, 12, 10), lam(0xf2c7a0), nx, 2.4, nz);
      M(new THREE.CylinderGeometry(0.34, 0.34, 0.8, 12), lam(0x1a1a1a), nx, 3.0, nz);
      M(box(0.9, 0.12, 0.12), basic(0xffd23b), nx, 1.6, nz + 0.4);
      addRound(nx, nz, 0.5, 3.4);
      cane(tx + s * 5.3, tz + 3.6, 3.4, s > 0 ? Math.PI : 0, 1.5);
    }
    pine(...W(31, 14), 0.9); pine(...W(6, 25), 0.85);
  }

  // ---- bulbs: 3 instanced groups for twinkle
  const bulbGeo = new THREE.SphereGeometry(0.1, 6, 4);
  const groups = [0, 1, 2].map(() => []);
  bulbs.forEach((b, i) => groups[i % 3].push(b));
  const bulbMats = [];
  const mtx = new THREE.Matrix4(), col = new THREE.Color();
  groups.forEach((list, gi) => {
    if (!list.length) return;
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const im = new THREE.InstancedMesh(bulbGeo, mat, list.length);
    list.forEach(([x, y, z, c], i) => { mtx.makeTranslation(x, y, z); im.setMatrixAt(i, mtx); im.setColorAt(i, col.set(c)); });
    im.frustumCulled = false; dyn.add(im); bulbMats.push([mat, gi]);
  });
  tickers.push((dt, t) => { for (const [m, gi] of bulbMats) m.color.setScalar(0.55 + 0.45 * Math.max(0, Math.sin(t * 2.2 + gi * 2.1))); });

  // ---- falling snow (capped)
  const SN = 650, pos = new Float32Array(SN * 3), spd = new Float32Array(SN), r = rnd(21);
  for (let i = 0; i < SN; i++) { pos[i * 3] = (r() - 0.5) * 44; pos[i * 3 + 1] = r() * 18; pos[i * 3 + 2] = (r() - 0.5) * 44; spd[i] = 1.1 + r() * 1.4; }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const flakeTex = cv(32, 32, (g) => { const gr = g.createRadialGradient(16, 16, 0, 16, 16, 15); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.5, 'rgba(255,255,255,.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 32, 32); });
  const snowPts = new THREE.Points(sg, new THREE.PointsMaterial({ size: 0.26, map: flakeTex, transparent: true, depthWrite: false, opacity: 0.95, fog: false }));
  snowPts.frustumCulled = false; root.add(snowPts);
  let sx0 = 0, sz0 = 0;
  tickers.push((dt, t, cam) => {
    if (cam) { sx0 = cam.position.x; sz0 = cam.position.z - 6; }
    for (let i = 0; i < SN; i++) {
      const k = i * 3;
      pos[k + 1] -= spd[i] * dt;
      pos[k] += Math.sin(t * 0.9 + i) * 0.35 * dt;
      if (pos[k + 1] < 0) pos[k + 1] += 18;
      // wrap horizontally around the view
      let x = pos[k] - sx0, z = pos[k + 2] - sz0;
      if (x > 22) pos[k] -= 44; else if (x < -22) pos[k] += 44;
      if (z > 22) pos[k + 2] -= 44; else if (z < -22) pos[k + 2] += 44;
    }
    sg.attributes.position.needsUpdate = true;
  });

  // ---- merge static geometry per material
  root.updateMatrixWorld(true);
  const buckets = new Map(), kill = [];
  st.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh) return;
    const key = o.material.uuid + (o.geometry.index ? 'i' : 'n');
    let g = o.geometry.clone();
    for (const n of Object.keys(g.attributes)) if (n !== 'position' && n !== 'normal' && n !== 'uv') g.deleteAttribute(n);
    if (!g.attributes.uv) return;
    g.applyMatrix4(o.matrixWorld);
    if (!buckets.has(key)) buckets.set(key, { mat: o.material, list: [] });
    buckets.get(key).list.push(g); kill.push(o);
  });
  for (const o of kill) o.parent && o.parent.remove(o);
  for (const { mat, list } of buckets.values()) {
    const merged = mergeGeometries(list, false);
    if (!merged) continue;
    const m = new THREE.Mesh(merged, mat); m.matrixAutoUpdate = false; st.add(m);
  }

  return {
    tick(dt, t, cam) { for (const f of tickers) f(dt, t, cam); },
    stats: { bulbs: bulbs.length, merged: buckets.size },
  };
}
