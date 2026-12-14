// CIRCUS amusement park (Wave map): Big Top, Midway (Big Willy's), Water Park, Rides.
// Procedural geometry merged per material, instancing for repeats, emissive (basic) bulbs instead of real lights.
// Raised ground uses the map's walkable surfaces (decks, stairs, ramps) so walkers step up and slimes follow.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { buildRides } from './rides.js';

export const LANE = { inner: 35.3, outer: 40.3, mid: 37.8 };          // clear outer ring for the Part B coaster
export const STATION = { x: 13, z: 37.8, hx: 7, hz: 2.3 };            // coaster loading bay (south side)

const matCache = {};
function lam(color, o = {}) { const k = 'L' + color + JSON.stringify(o, (key, v) => (v && v.isTexture ? v.uuid : v)); return matCache[k] || (matCache[k] = new THREE.MeshLambertMaterial(Object.assign({ color }, o))); }
function basic(color, o = {}) { const k = 'B' + color + JSON.stringify(o, (key, v) => (v && v.isTexture ? v.uuid : v)); return matCache[k] || (matCache[k] = new THREE.MeshBasicMaterial(Object.assign({ color, toneMapped: false }, o))); }
function cv(w, h, draw, rep) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
  return t;
}
function rnd(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function noiseTex(base, spots, seed, rep, n = 900, size = 128) {
  const r = rnd(seed);
  return cv(size, size, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { g.fillStyle = spots[(r() * spots.length) | 0]; const s = 1 + r() * 3; g.fillRect(r() * w, r() * h, s, s); } }, rep);
}
function stripes(c1, c2, n, rep, horiz = false) {
  return cv(256, 256, (g, w, h) => { for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? c2 : c1; if (horiz) g.fillRect(0, i * h / n, w, h / n + 1); else g.fillRect(i * w / n, 0, w / n + 1, h); } }, rep);
}
function textTex(lines, o = {}) {
  const W = o.w || 512, H = o.h || 128;
  return cv(W, H, (g) => {
    g.fillStyle = o.bg || '#c8102e'; g.fillRect(0, 0, W, H);
    if (o.border !== false) { g.strokeStyle = o.border || '#ffd21f'; g.lineWidth = H * 0.07; g.strokeRect(g.lineWidth / 2, g.lineWidth / 2, W - g.lineWidth, H - g.lineWidth); }
    const L = Array.isArray(lines) ? lines : [lines];
    L.forEach((ln, i) => {
      const size = (o.size || 0.56) * H / L.length * (i === 0 ? 1 : (o.sub || 0.7));
      g.font = `900 ${size}px "Arial Black", Impact, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
      const y = H * (i + 0.5) / L.length + (o.dy || 0) * H;
      g.lineWidth = size * 0.16; g.strokeStyle = o.stroke || '#5a0010'; g.strokeText(ln, W / 2, y);
      g.fillStyle = i === 0 ? (o.fg || '#ffe14a') : (o.fg2 || '#ffffff'); g.fillText(ln, W / 2, y);
    });
    if (o.after) o.after(g, W, H);
  });
}

export function buildCircus(root, api) {
  const { addObstacle, addRound, addSurface, addClimb } = api;
  const st = new THREE.Group(); root.add(st);   // static, merged per material at the end
  const dyn = new THREE.Group(); root.add(dyn); // animated / faded
  const tickers = [], bulbs = [], flags = [], wire = [], faders = [];
  const M = (geo, mat, x, y, z, ry = 0, parent = st) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.y = ry; parent.add(m); return m; };
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const cyl = (rt, rb, h, n = 12, open = false, t0, tl) => new THREE.CylinderGeometry(rt, rb, h, n, 1, open, t0, tl);
  const flat = (w, d) => { const g = new THREE.PlaneGeometry(w, d); g.rotateX(-Math.PI / 2); return g; };
  const _up = new THREE.Vector3(0, 1, 0);
  function rod(a, b, r, mat, parent = st, n = 6) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), len = d.length();
    const m = new THREE.Mesh(cyl(r, r, len, n), mat); m.position.copy(A).addScaledVector(d, 0.5);
    m.quaternion.setFromUnitVectors(_up, d.normalize()); parent.add(m); return m;
  }
  const fadeMat = (color, o = {}) => new THREE.MeshLambertMaterial(Object.assign({ color, transparent: true, opacity: 1 }, o));
  function fader(x, z, r, mats, min = 0.3, topY = 99) { faders.push({ x, z, r, mats, min, op: 1, topY }); }
  const BULB = [0xffe9a0, 0xff5a6e, 0x7fe3ff, 0xb6ff7a, 0xffb347];
  const FLAG = [0xe8243c, 0xffffff, 0xffc61a, 0x2f7fe0, 0x2fbf71, 0xff6fb5];
  function string(a, b, sag, kind, every) {
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], len = Math.hypot(dx, dz, dy);
    const P = (t) => [a[0] + dx * t, a[1] + dy * t - sag * 4 * t * (1 - t), a[2] + dz * t];
    const n = Math.max(4, Math.ceil(len / 0.6));
    for (let i = 0; i < n; i++) { const p = P(i / n), q = P((i + 1) / n); wire.push(p[0], p[1], p[2], q[0], q[1], q[2]); }
    const sp = every || (kind === 'flag' ? 0.62 : 0.8), k = Math.max(1, Math.floor(len / sp)), ry = Math.atan2(-dz, dx);
    for (let i = 1; i < k; i++) { const p = P(i / k); if (kind === 'flag') flags.push([p[0], p[1], p[2], ry, FLAG[(i + flags.length) % FLAG.length]]); else bulbs.push([p[0], p[1] - 0.06, p[2], BULB[(i + bulbs.length) % BULB.length]]); }
  }
  const poleMat = lam(0xf4f1ea), goldMat = lam(0xffc93c), darkMat = lam(0x2b2230), redMat = lam(0xd61f33), whiteMat = lam(0xf6f3ee), yellowMat = lam(0xffc61a);
  function pole(x, z, h = 4.6) { M(cyl(0.09, 0.11, h, 6), poleMat, x, h / 2, z); M(new THREE.SphereGeometry(0.17, 8, 6), goldMat, x, h + 0.08, z); addRound(x, z, 0.2, h); return [x, h - 0.1, z]; }

  // ---------- textures / materials ----------
  const grass = noiseTex('#4c7a36', ['#3f6a2c', '#5a8a41', '#46733a'], 3, [60, 60]);
  const sawdust = noiseTex('#c9a26b', ['#b8915c', '#d8b37b', '#a98450'], 5, [12, 12]);
  const asphalt = noiseTex('#5a5566', ['#4f4a5c', '#666072', '#544f61'], 7, [12, 12]);
  const paver = cv(128, 128, (g, w, h) => { g.fillStyle = '#7c3b35'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 16) for (let x = ((y / 16) % 2) * 16; x < w; x += 32) { g.fillStyle = ['#a8574c', '#9b4d44', '#b0645a'][(x + y) % 3]; g.fillRect(x + 1, y + 1, 30, 14); } }, [16, 16]);
  const tiles = cv(128, 128, (g, w, h) => { g.fillStyle = '#d9f3f6'; g.fillRect(0, 0, w, h); g.strokeStyle = '#a9d8e0'; g.lineWidth = 3; for (let i = 0; i <= w; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } }, [16, 16]);
  const stone = cv(128, 128, (g, w, h) => { g.fillStyle = '#e4d8c4'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c8b99f'; g.lineWidth = 2; for (let i = 0; i <= w; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } }, [1, 18]);
  const gravel = noiseTex('#6e665c', ['#5e574e', '#7e766a', '#8a8174'], 9, [4, 40]);
  const planks = cv(128, 128, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = ['#a8743f', '#9a6936', '#b27d47'][i % 3]; g.fillRect(0, i * 16, w, 15); g.fillStyle = '#6b4523'; g.fillRect(0, i * 16 + 15, w, 1); } }, [2, 6]);
  const crateTex = cv(128, 128, (g, w, h) => { g.fillStyle = '#b07a3e'; g.fillRect(0, 0, w, h); g.strokeStyle = '#6b4320'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10); g.beginPath(); g.moveTo(8, 8); g.lineTo(w - 8, h - 8); g.moveTo(w - 8, 8); g.lineTo(8, h - 8); g.stroke(); });
  const tentStripe = stripes('#d81e34', '#fbf6ef', 2, [1, 1]);
  const awning = (a, b) => stripes(a, b, 8, [1, 1]);

  // ---------- ground ----------
  M(flat(320, 320), lam(0xffffff, { map: grass }), 0, -0.03, 0);
  const gnd = (map, x, z, w, d, y = 0.004) => M(flat(w, d), lam(0xffffff, { map, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }), x, y, z);
  const Q = 35.3, A = 3.5, q = (Q - A) / 2 + A, qs = Q - A;
  gnd(sawdust, -q, -q, qs, qs); gnd(asphalt, q, -q, qs, qs); gnd(paver, -q, q, qs, qs); gnd(tiles, q, q, qs, qs);
  { const t1 = stone.clone(); t1.needsUpdate = true; t1.repeat.set(1, 18); gnd(t1, 0, 0, A * 2, Q * 2, 0.008);
    const t2 = stone.clone(); t2.needsUpdate = true; t2.repeat.set(18, 1); gnd(t2, 0, 0, Q * 2, A * 2, 0.009);
    const t3 = stone.clone(); t3.needsUpdate = true; t3.repeat.set(4, 4); const pl = M(new THREE.CircleGeometry(8, 40), lam(0xffffff, { map: t3, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -3 }), 0, 0.012, 0); pl.rotation.x = -Math.PI / 2; }
  // coaster ring lane (kept clear) + painted track guide
  { const w = 40.5 - Q, mid = (40.5 + Q) / 2;
    for (const [x, z, sw, sd] of [[0, -mid, 81, w], [0, mid, 81, w], [-mid, 0, w, 81 - 2 * w], [mid, 0, w, 81 - 2 * w]]) { const t = gravel.clone(); t.needsUpdate = true; t.repeat.set(sw / 2, sd / 2); gnd(t, x, z, sw, sd, 0.006); }
    const dash = lam(0xfff3c4);
    for (let s = -LANE.mid + 2; s < LANE.mid - 1; s += 2.2) for (const [x, z, rot] of [[s, -LANE.mid, 0], [s, LANE.mid, 0], [-LANE.mid, s, 1], [LANE.mid, s, 1]]) M(flat(rot ? 0.22 : 1.1, rot ? 1.1 : 0.22), dash, x, 0.02, z);
    // low striped curb marking the lane edge (visual only, walkable)
    const curbM = lam(0xffffff, { map: stripes('#e8243c', '#ffffff', 16, [6, 1]) });
    for (const [x, z, w2, d2] of [[0, -Q, 70.6, 0.25], [0, Q, 70.6, 0.25], [-Q, 0, 0.25, 70.6], [Q, 0, 0.25, 70.6]]) M(box(w2, 0.14, d2), curbM, x, 0.07, z);
  }
  // perimeter fence (instanced posts + merged rails), City fence line
  { const H = api.HALF, pts = [];
    for (let s = -H; s <= H + 0.01; s += 2.25) pts.push([s, -H], [s, H], [-H, s], [H, s]);
    const pm = new THREE.InstancedMesh(cyl(0.09, 0.09, 1.4, 6), lam(0xffffff), pts.length), mx = new THREE.Matrix4(), col = new THREE.Color();
    pts.forEach(([x, z], i) => { mx.makeTranslation(x, 0.7, z); pm.setMatrixAt(i, mx); pm.setColorAt(i, col.set(i % 2 ? 0xe8243c : 0xffffff)); });
    dyn.add(pm);
    for (const y of [0.55, 1.2]) for (const [x, z, w2, d2] of [[0, -H, 2 * H, 0.08], [0, H, 2 * H, 0.08], [-H, 0, 0.08, 2 * H], [H, 0, 0.08, 2 * H]]) M(box(w2, 0.1, d2), redMat, x, y, z);
  }

  // ================= 1. BIG TOP (NW) =================
  const TC = { x: -19, z: -19 }, TR = 12, WH = 3.4;
  const tentWall = fadeMat(0xffffff, { map: (() => { const t = stripes('#d81e34', '#fbf6ef', 2, [1, 1]); return t; })(), side: THREE.DoubleSide });
  const tentRoof = fadeMat(0xffffff, { map: stripes('#d81e34', '#fbf6ef', 32, [1, 1]), side: THREE.DoubleSide });
  const tentTrim = fadeMat(0xffc61a, { side: THREE.DoubleSide });
  { const gapS = 0, gapE = Math.PI / 2, gw = 0.2; // south (+z) and east (+x) entrances
    const arcs = [[gapS + gw, gapE - gapS - 2 * gw], [gapE + gw, Math.PI * 2 - (gapE - gapS) - 2 * gw]];
    for (const [t0, tl] of arcs) {
      const g = cyl(TR, TR, WH, Math.max(8, Math.round(tl * 10)), true, t0, tl);
      const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * tl * TR / 1.6);
      M(g, tentWall, TC.x, WH / 2, TC.z, 0, dyn);
    }
    const roof = new THREE.ConeGeometry(TR + 0.8, 7.2, 64, 1, true); M(roof, tentRoof, TC.x, WH + 3.6 - 0.05, TC.z, 0, dyn);
    M(cyl(TR + 0.82, TR + 0.82, 0.55, 64, true), tentTrim, TC.x, WH - 0.05, TC.z, 0, dyn);
    fader(TC.x, TC.z, TR + 0.6, [tentWall, tentRoof, tentTrim], 0.16);
    // king pole + top flag
    M(cyl(0.22, 0.3, 11.4, 8), poleMat, TC.x, 5.7, TC.z); addRound(TC.x, TC.z, 0.45, 12);
    M(cyl(0.05, 0.05, 1.6, 4), poleMat, TC.x, 11.3, TC.z);
    { const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 1.3, -0.35, 0, 0, -0.7, 0], 3)); fg.setAttribute('normal', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1], 3)); fg.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1], 2));
      const fl = M(fg, lam(0xffc61a, { side: THREE.DoubleSide }), TC.x + 0.05, 12.05, TC.z, 0, dyn); tickers.push((dt, t) => { fl.rotation.y = Math.sin(t * 1.3) * 0.5; }); }
    // wall colliders: 10 degree chords, skipping the two doorways
    for (let k = 0; k < 36; k++) {
      const a = (k + 0.5) * Math.PI / 18;
      const inGap = (Math.abs(a - gapS) < gw + 0.05) || (Math.abs(a - Math.PI * 2) < gw + 0.05) || Math.abs(a - gapE) < gw + 0.05;
      if (inGap) continue;
      addObstacle(TC.x + Math.sin(a) * (TR + 0.05), TC.z + Math.cos(a) * (TR + 0.05), TR * Math.sin(Math.PI / 36) + 0.12, 0.28, a, 4.2);
    }
    // bulbs around the wall top
    for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2; if (Math.abs(a - gapE) < gw || a < gw || a > Math.PI * 2 - gw) continue; bulbs.push([TC.x + Math.sin(a) * (TR + 0.86), WH - 0.32, TC.z + Math.cos(a) * (TR + 0.86), BULB[i % 5]]); }
    // entrance arches with BIG TOP signs (east faces +x, south faces +z)
    const sign = basic(0xffffff, { map: textTex(['BIG TOP', 'CIRCUS'], { w: 512, h: 160 }) });
    for (const [a, ry] of [[gapE, Math.PI / 2], [gapS, 0]]) {
      const ex = TC.x + Math.sin(a) * (TR + 0.4), ez = TC.z + Math.cos(a) * (TR + 0.4), tx = Math.cos(a), tz = -Math.sin(a);
      for (const s of [-1, 1]) M(cyl(0.14, 0.14, WH + 0.9, 8), goldMat, ex + tx * s * 2.5, (WH + 0.9) / 2, ez + tz * s * 2.5);
      M(new THREE.PlaneGeometry(4.2, 1.3), sign, ex + Math.sin(a) * 0.05, WH + 0.6, ez + Math.cos(a) * 0.05, ry);
    }
    // interior: sawdust floor, red ring, drums
    const fl = M(new THREE.CircleGeometry(TR - 0.1, 48), lam(0xb88a52, { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }), TC.x, 0.014, TC.z); fl.rotation.x = -Math.PI / 2;
    const rg = M(new THREE.CircleGeometry(5.4, 40), lam(0xb3162c, { polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -5 }), TC.x, 0.018, TC.z); rg.rotation.x = -Math.PI / 2;
    const ringCurb = new THREE.TorusGeometry(5.5, 0.16, 6, 56); ringCurb.rotateX(Math.PI / 2); M(ringCurb, lam(0xffffff, { map: stripes('#ffc61a', '#d81e34', 24, [4, 1]) }), TC.x, 0.16, TC.z);
    const drumM = lam(0xffffff, { map: stripes('#2f7fe0', '#ffc61a', 12, [1, 1]) });
    for (let i = 0; i < 3; i++) { const a = 0.6 + i * 2.1, x = TC.x + Math.sin(a) * 3, z = TC.z + Math.cos(a) * 3; M(cyl(0.55, 0.6, 0.75, 14), drumM, x, 0.375, z); M(cyl(0.58, 0.58, 0.06, 14), redMat, x, 0.77, z); addRound(x, z, 0.6, 0.8); }
    // bleachers: stepped tiers on the north and west, walkable (each tier 0.45 up)
    const benchM = lam(0xffffff, { map: planks }), riserM = lam(0xc0182c);
    const g1 = addClimb([{ x: TC.x - 3, z: -25.4 }, { x: TC.x + 3, z: -25.4 }, { x: TC.x, z: -25.4 }]);
    const g2 = addClimb([{ x: -25.4, z: TC.z - 3 }, { x: -25.4, z: TC.z + 3 }, { x: -25.4, z: TC.z }]);
    for (let i = 0; i < 4; i++) {
      const h = 0.45 * (i + 1), d = 0.8;
      const zN = -25 - d * (i + 0.5); addSurface(TC.x, zN, 5, d / 2, 0, h, null, { grp: g1 });
      M(box(10, h, d), riserM, TC.x, h / 2, zN); M(box(10.02, 0.07, d + 0.02), benchM, TC.x, h + 0.03, zN);
      const xW = -25 - d * (i + 0.5); addSurface(xW, TC.z, d / 2, 5, 0, h, null, { grp: g2 });
      M(box(d, h, 10), riserM, xW, h / 2, TC.z); M(box(d + 0.02, 0.07, 10.02), benchM, xW, h + 0.03, TC.z);
    }
    // back rails so nobody walks off the top row
    M(box(10, 0.08, 0.08), poleMat, TC.x, 2.8, -28.25); M(box(0.08, 0.08, 10), poleMat, -28.25, 2.8, TC.z);
    for (let k = -5; k <= 5; k += 2.5) { M(cyl(0.04, 0.04, 1.0, 5), poleMat, TC.x + k, 2.3, -28.25); M(cyl(0.04, 0.04, 1.0, 5), poleMat, -28.25, 2.3, TC.z + k); }
    addObstacle(TC.x, -28.3, 5, 0.12, 0, 3); addObstacle(-28.3, TC.z, 0.12, 5, 0, 3);
  }
  // stacked crates outside the tent: a crate staircase to a 2 m lookout
  { const cm = lam(0xffffff, { map: crateTex });
    const g = addClimb([{ x: -8, z: -27.0 }]);
    const steps = [[-8, -27.4, 0.7, 0.7, 0.5], [-8, -28.8, 0.7, 0.7, 1.0], [-8, -30.2, 0.7, 0.7, 1.5], [-8, -32.0, 1.4, 1.1, 2.0]];
    steps.forEach(([x, z, hx, hz, h], i) => {
      const nx = steps[i + 1]; addSurface(x, z, hx, hz, 0, h, null, { grp: g, next: nx ? { x: nx[0], z: nx[1] + 0.2 } : null });
      for (let y = 0; y < h - 0.01; y += 0.5) for (let cx = -hx + 0.7; cx < hx; cx += 1.4) for (let cz = -hz + 0.55; cz < hz; cz += 1.1) M(box(Math.min(1.4, hx * 2) - 0.04, 0.48, Math.min(1.1, hz * 2) - 0.04), cm, x + cx, y + 0.25, z + cz);
    });
    // loose barrels for cover
    const bm = lam(0x7a4a2a);
    for (const [x, z] of [[-5.6, -27.8], [-5.2, -29.2], [-11.6, -31.6]]) { M(cyl(0.45, 0.45, 1.0, 12), bm, x, 0.5, z); addRound(x, z, 0.47, 1.0); }
  }

  // ================= 2. MIDWAY (SW): booths, carousel, BIG WILLY'S =================
  { // game booths facing the carousel
    const names = [['RING TOSS', '#2f7fe0'], ['DUCK POND', '#2fbf71'], ['BALLOON POP', '#ff6fb5'], ['HOOP SHOT', '#ff8a1f']];
    const prizeM = [lam(0xff6fb5), lam(0x7fd6ff), lam(0xffd23b), lam(0x9b6bff)];
    names.forEach(([nm, c], i) => {
      const x = -24.5 + i * 4.5, z = 9.5;
      const body = lam(new THREE.Color(c).getHex());
      M(box(3.6, 2.4, 0.2), body, x, 1.2, z - 1.1); // back wall
      for (const s of [-1, 1]) M(box(0.2, 2.4, 2.4), whiteMat, x + s * 1.7, 1.2, z);
      M(box(3.6, 1.0, 0.45), redMat, x, 0.5, z + 1.0); // counter
      const aw = M(box(3.9, 0.1, 1.5), lam(0xffffff, { map: awning(c, '#ffffff') }), x, 2.55, z + 0.9); aw.rotation.x = 0.28;
      M(box(3.6, 0.1, 2.4), body, x, 2.42, z - 0.1);
      M(new THREE.PlaneGeometry(3.4, 0.85), basic(0xffffff, { map: textTex(nm, { w: 512, h: 128, bg: c, stroke: '#1a1030' }) }), x, 3.0, z + 0.25);
      for (let k = 0; k < 6; k++) M(new THREE.SphereGeometry(0.2, 8, 6), prizeM[(k + i) % 4], x - 1.25 + k * 0.5, 1.6 + (k % 2) * 0.45, z - 0.9);
      addObstacle(x, z, 1.85, 1.25, 0, 3.2);
      for (let k = 0; k <= 6; k++) bulbs.push([x - 1.9 + k * 0.633, 2.27, z + 1.62, BULB[k % 5]]);
    });
  }
  { // carousel
    const CX = -17, CZ = 21, R = 5;
    M(cyl(R, R + 0.15, 0.5, 40), lam(0xffffff, { map: stripes('#d81e34', '#ffc61a', 28, [1, 1]) }), CX, 0.25, CZ);
    addRound(CX, CZ, R + 0.2, 5);
    const car = new THREE.Group(); car.position.set(CX, 0, CZ); dyn.add(car);
    const parts = [];
    const add = (g, x, y, z) => { g.translate(x, y, z); parts.push(g); };
    add(cyl(R - 0.15, R - 0.15, 0.12, 40), 0, 0.56, 0);
    const deck = new THREE.Mesh(mergeGeometries(parts), lam(0xf3e6c8)); car.add(deck);
    const col = new THREE.Mesh(cyl(0.9, 0.9, 4.0, 16), lam(0xffffff, { map: stripes('#ffc61a', '#ff6fb5', 12, [1, 1]) })); col.position.y = 2.6; car.add(col);
    const canopy = new THREE.Mesh(new THREE.ConeGeometry(R + 0.5, 1.9, 40, 1, true), lam(0xffffff, { map: stripes('#d81e34', '#fbf6ef', 24, [1, 1]), side: THREE.DoubleSide })); canopy.position.y = 5.5; car.add(canopy);
    const val = new THREE.Mesh(cyl(R + 0.5, R + 0.5, 0.55, 40, true), lam(0xffc61a, { side: THREE.DoubleSide })); val.position.y = 4.35; car.add(val);
    const topper = new THREE.Mesh(new THREE.SphereGeometry(0.35, 10, 8), goldMat); topper.position.y = 6.6; car.add(topper);
    const poles = [];
    const NH = 10, HR = 3.4;
    for (let i = 0; i < NH; i++) { const a = i / NH * Math.PI * 2, g = cyl(0.05, 0.05, 3.8, 6); g.translate(Math.sin(a) * HR, 2.5, Math.cos(a) * HR); poles.push(g); }
    car.add(new THREE.Mesh(mergeGeometries(poles), goldMat));
    // horses: one merged shape, instanced
    const hp = [];
    const hb = new THREE.CapsuleGeometry(0.22, 0.6, 3, 8); hb.rotateZ(Math.PI / 2); hp.push(hb);
    const nk = box(0.18, 0.45, 0.2); nk.rotateZ(-0.5); nk.translate(0.42, 0.22, 0); hp.push(nk);
    const hd = box(0.4, 0.2, 0.2); hd.translate(0.62, 0.42, 0); hp.push(hd);
    for (const [lx, lz] of [[0.3, 0.1], [0.3, -0.1], [-0.3, 0.1], [-0.3, -0.1]]) { const l = box(0.08, 0.5, 0.08); l.translate(lx, -0.38, lz); hp.push(l); }
    const sd = box(0.3, 0.08, 0.34); sd.translate(0, 0.24, 0); hp.push(sd);
    const horses = new THREE.InstancedMesh(mergeGeometries(hp), lam(0xffffff), NH);
    const hcol = [0xffffff, 0xf2d7a0, 0xd9a4ff, 0x9fd9ff, 0xffb3c7], c = new THREE.Color();
    for (let i = 0; i < NH; i++) horses.setColorAt(i, c.set(hcol[i % hcol.length]));
    car.add(horses);
    const hbulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.09, 6, 4), basic(0xffffff), 30), mx = new THREE.Matrix4();
    for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2; mx.makeTranslation(Math.sin(a) * (R + 0.52), 4.1, Math.cos(a) * (R + 0.52)); hbulbs.setMatrixAt(i, mx); hbulbs.setColorAt(i, c.set(BULB[i % 5])); }
    car.add(hbulbs);
    const q2 = new THREE.Quaternion(), p2 = new THREE.Vector3(), s1 = new THREE.Vector3(1, 1, 1), e2 = new THREE.Euler();
    tickers.push((dt, t) => {
      car.rotation.y = t * 0.35;
      for (let i = 0; i < NH; i++) { const a = i / NH * Math.PI * 2; p2.set(Math.sin(a) * HR, 1.75 + Math.sin(t * 2.4 + i * 1.7) * 0.28, Math.cos(a) * HR); q2.setFromEuler(e2.set(0, a + Math.PI, 0)); mx.compose(p2, q2, s1); horses.setMatrixAt(i, mx); }
      horses.instanceMatrix.needsUpdate = true;
    });
  }
  { // BIG WILLY'S hot dog stand with the Big Willy mascot on the roof
    const SX = -6.5, SZ = 29;
    const mm = (c, o) => fadeMat(c, o);
    const mStand = mm(0xffc61a), mRed = mm(0xd61f33), mBun = mm(0xd99a55), mDog = mm(0xc9533a), mMust = mm(0xffd21f), mKet = mm(0xe0201b), mWhite = mm(0xffffff), mBlack = mm(0x1a1214), mDark = mm(0x3a1a1a);
    const mAwn = mm(0xffffff, { map: awning('#d61f33', '#ffc61a') });
    const signTex = textTex(["BIG WILLY'S", 'HOT DOGS'], { w: 1024, h: 256, bg: '#d61f33', fg: '#ffe14a', border: '#ffd21f', sub: 0.55,
      after: (g, W, H) => { g.strokeStyle = '#ffd21f'; g.lineWidth = 10; g.beginPath(); for (let x = 60; x <= W - 60; x += 8) g.lineTo(x, H * 0.62 + Math.sin(x * 0.05) * 7); g.stroke(); } });
    const mSign = new THREE.MeshBasicMaterial({ map: signTex, transparent: true, toneMapped: false });
    const mPlaque = new THREE.MeshBasicMaterial({ map: textTex('BIG WILLY', { w: 512, h: 128, bg: '#ffc61a', fg: '#d61f33', stroke: '#ffffff', border: '#d61f33' }), transparent: true, toneMapped: false });
    const S = new THREE.Group(); S.position.set(SX, 0, SZ); st.add(S);
    const add = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = S) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); parent.add(m); return m; };
    add(box(5, 2.6, 3), mStand, 0, 1.3, 0);
    add(box(5.06, 0.35, 3.06), mRed, 0, 0.18, 0);
    add(box(5.1, 0.22, 3.1), mRed, 0, 2.71, 0);
    add(box(3.8, 1.0, 0.06), mDark, 0, 1.55, 1.52);
    add(box(4.4, 0.12, 0.7), mRed, 0, 1.0, 1.75);
    add(box(5.2, 0.1, 1.4), mAwn, 0, 2.32, 2.0, 0.3);
    add(new THREE.PlaneGeometry(4.9, 1.22), mSign, 0, 3.46, 1.56);
    add(box(5.0, 1.3, 0.08), mRed, 0, 3.46, 1.5);
    for (const s of [-1, 1]) add(new THREE.PlaneGeometry(2.6, 0.65), mPlaque, s * 2.52, 1.9, 0, 0, s * Math.PI / 2);
    for (let k = 0; k <= 12; k++) { bulbs.push([SX - 2.45 + k * 0.408, 4.16, SZ + 1.6, 0xffe9a0]); }
    for (let k = 1; k < 3; k++) for (const s of [-1, 1]) bulbs.push([SX + s * 2.5, 2.8 + k * 0.45, SZ + 1.6, 0xff5a6e]);
    // giant condiment bottles at the front corners (mustard + ketchup accents)
    for (const [s, mat] of [[-1, mMust], [1, mKet]]) { add(cyl(0.42, 0.42, 1.9, 14), mat, s * 2.95, 0.95, 1.2); add(new THREE.ConeGeometry(0.42, 0.55, 14), mat, s * 2.95, 2.17, 1.2); add(cyl(0.07, 0.07, 0.35, 6), mat, s * 2.95, 2.6, 1.2); }
    // Big Willy (stands on the roof, ~5 m tall)
    const W = new THREE.Group(); W.position.set(0, 2.82, -0.25); S.add(W);
    for (const s of [-1, 1]) { add(cyl(0.17, 0.17, 0.75, 8), mWhite, s * 0.36, 0.38, 0, 0, 0, 0, W); add(box(0.42, 0.24, 0.65), mRed, s * 0.36, 0.12, 0.12, 0, 0, 0, W); }
    add(new THREE.CapsuleGeometry(0.64, 2.9, 6, 16), mDog, 0, 2.25, 0.05, 0, 0, 0, W);
    for (const s of [-1, 1]) { const b = add(new THREE.CapsuleGeometry(0.72, 2.5, 6, 14), mBun, s * 0.62, 2.0, -0.18, 0, 0, 0, W); b.scale.set(0.62, 1, 0.82); }
    const zig = (x0, ph, r, mat) => { const pts = []; for (let i = 0; i <= 14; i++) { const y = 0.95 + i * 0.2, x = x0 + (i % 2 ? 0.34 : -0.34) * ph, zz = Math.sqrt(Math.max(0, 0.66 * 0.66 - x * x)) + 0.03; pts.push(new THREE.Vector3(x, y, zz + 0.05)); } add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, r, 6), mat, 0, 0, 0.04, 0, 0, 0, W); };
    zig(0, 1, 0.075, mMust); zig(0, -1, 0.06, mKet);
    for (const s of [-1, 1]) { add(new THREE.SphereGeometry(0.17, 12, 10), mWhite, s * 0.22, 3.62, 0.56, 0, 0, 0, W); add(new THREE.SphereGeometry(0.085, 10, 8), mBlack, s * 0.22, 3.62, 0.71, 0, 0, 0, W); add(box(0.24, 0.05, 0.05), mBlack, s * 0.23, 3.86, 0.62, 0, 0, s * -0.2, W); }
    add(new THREE.TorusGeometry(0.24, 0.045, 6, 14, Math.PI), mDark, 0, 3.3, 0.62, 0, 0, Math.PI, W);
    add(cyl(0.5, 0.52, 0.34, 16), mRed, 0, 4.3, 0.05, 0, 0, 0, W); add(cyl(0.53, 0.53, 0.08, 16), mWhite, 0, 4.18, 0.05, 0, 0, 0, W);
    // arms: left one on the hip, right one waving (animated)
    { add(cyl(0.09, 0.09, 1.0, 6), mWhite, -1.02, 2.05, 0.1, 0, 0, -0.6, W); add(new THREE.SphereGeometry(0.2, 10, 8), mWhite, -1.3, 1.62, 0.12, 0, 0, 0, W); }
    const arm = new THREE.Group(); arm.position.set(SX + 0.98, 2.82 + 2.55, SZ - 0.15); dyn.add(arm);
    { const a = new THREE.Mesh(cyl(0.09, 0.09, 1.1, 6), mWhite); a.position.set(0.3, 0.45, 0); a.rotation.z = -0.55; arm.add(a); const h = new THREE.Mesh(new THREE.SphereGeometry(0.21, 10, 8), mWhite); h.position.set(0.6, 0.95, 0); arm.add(h); }
    tickers.push((dt, t) => { arm.rotation.z = Math.sin(t * 3.2) * 0.45 - 0.1; });
    addObstacle(SX, SZ, 2.55, 1.6, 0, 8);
    addRound(SX - 2.95, SZ + 1.2, 0.45, 2.6); addRound(SX + 2.95, SZ + 1.2, 0.45, 2.6);
    fader(SX, SZ - 0.2, 3.4, [mStand, mRed, mBun, mDog, mMust, mKet, mWhite, mBlack, mDark, mAwn, mSign, mPlaque], 0.3);
  }
  { // raised boardwalk along the west edge: stairs (north) and ramp (south) up to a 2.2 m deck
    const g = addClimb([{ x: -30.5, z: 1.9 }, { x: -30.5, z: 31.7 }]);
    const deckM = lam(0xffffff, { map: planks }), sideM = lam(0x6b4523), railM = lam(0xf6f3ee);
    const DX = -30.5, DZ = 16, DH = 2.2;
    addSurface(DX, DZ, 2.5, 10, 0, DH, null, { grp: g });
    M(box(5, DH - 0.06, 20), sideM, DX, (DH - 0.06) / 2, DZ); M(box(5.04, 0.08, 20.04), deckM, DX, DH - 0.03, DZ);
    stairs(DX, 3.8, 1.2, 2.2, 0, 0, DH, { grp: g, next: { x: DX, z: 6.8 }, mat: deckM, side: sideM });
    stairs(DX, 29, 1.2, 3, Math.PI, 0, DH, { grp: g, next: { x: DX, z: 25.2 }, mat: deckM, side: sideM, ramp: true });
    for (const s of [-1, 1]) { // railings + lights along the deck
      const x = DX + s * 2.45;
      for (let z = 6.2; z <= 25.8; z += 2.45) M(cyl(0.05, 0.05, 1.0, 5), railM, x, DH + 0.5, z);
      M(box(0.08, 0.08, 19.6), railM, x, DH + 1.0, DZ);
      for (let z = 6.6; z < 25.6; z += 1.0) bulbs.push([x, DH + 1.08, z, BULB[Math.round(z) % 5]]);
    }
    M(box(5, 0.08, 0.08), railM, DX, DH + 1.0, 25.95);
    for (const s of [-1, 1]) addObstacle(DX + s * 2.45, DZ, 0.08, 10, 0, DH + 1.1);
  }

  // ================= 3. WATER PARK (SE) =================
  const waterTex = cv(128, 128, (g, w, h) => { g.fillStyle = '#2fb3e6'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 2; for (let i = 0; i < 18; i++) { g.beginPath(); const y = (i * 37) % h, x = (i * 53) % w; g.moveTo(x, y); g.bezierCurveTo(x + 10, y - 6, x + 20, y + 6, x + 30, y); g.stroke(); } }, [4, 4]);
  const water = new THREE.MeshPhongMaterial({ color: 0xffffff, map: waterTex, shininess: 90, specular: 0xffffff, transparent: true, opacity: 0.92 });
  tickers.push((dt, t) => { waterTex.offset.set(t * 0.03, Math.sin(t * 0.4) * 0.05); });
  { const coping = lam(0xf4f8fb);
    // main pool (slide splashdown)
    const PX = 14, PZ = 27, PW = 12, PD = 10;
    M(flat(PW, PD), water, PX, 0.12, PZ, 0, dyn);
    for (const [x, z, w, d] of [[PX, PZ - PD / 2 - 0.25, PW + 1, 0.5], [PX, PZ + PD / 2 + 0.25, PW + 1, 0.5], [PX - PW / 2 - 0.25, PZ, 0.5, PD], [PX + PW / 2 + 0.25, PZ, 0.5, PD]]) M(box(w, 0.28, d), coping, x, 0.14, z);
    const lane = lam(0x1a6fb0); for (let i = 1; i < 4; i++) M(flat(0.12, PD - 0.4), lane, PX - PW / 2 + i * PW / 4, 0.13, PZ, 0, dyn);
    addObstacle(PX, PZ, PW / 2 + 0.3, PD / 2 + 0.3, 0, 0.3);
    for (const x of [PX - 3, PX + 3]) for (const s of [-0.3, 0.3]) M(new THREE.TorusGeometry(0.3, 0.04, 6, 10, Math.PI), poleMat, x + s, 0.5, PZ - PD / 2 - 0.2, Math.PI / 2);
    // kiddie pool
    const kp = M(new THREE.CircleGeometry(3.0, 32), water, 11, 0.12, 11, 0, dyn); kp.rotation.x = -Math.PI / 2;
    const kt = new THREE.TorusGeometry(3.15, 0.2, 6, 40); kt.rotateX(Math.PI / 2); M(kt, coping, 11, 0.15, 11);
    addRound(11, 11, 3.3, 0.3);
    // umbrellas
    for (const [x, z, c] of [[7, 20, '#ff6fb5'], [21.5, 21, '#2f7fe0'], [7, 33, '#ffc61a'], [17, 8, '#2fbf71']]) {
      M(cyl(0.05, 0.05, 2.4, 5), poleMat, x, 1.2, z); const u = M(new THREE.ConeGeometry(1.4, 0.6, 12, 1, true), lam(0xffffff, { map: stripes(c, '#ffffff', 12, [1, 1]), side: THREE.DoubleSide }), x, 2.5, z); u.userData.k = 1;
      addRound(x, z, 0.15, 2.4);
    }
    // splash pads with water jets (instanced, animated)
    const padTex = cv(128, 128, (g, w, h) => { const cols = ['#ffd23b', '#ff6fb5', '#7fe3ff', '#b6ff7a', '#ffffff']; for (let i = 5; i > 0; i--) { g.fillStyle = cols[i % 5]; g.beginPath(); g.arc(64, 64, i * 12.6, 0, 7); g.fill(); } });
    const jets = [];
    for (const [x, z, r] of [[19, 8.5, 2.6], [19.5, 16.5, 2.3]]) {
      const p = M(new THREE.CircleGeometry(r, 32), lam(0xffffff, { map: padTex, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 }), x, 0.02, z); p.rotation.x = -Math.PI / 2;
      for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, rr = i === 0 ? 0 : r * 0.62; jets.push([x + Math.sin(a) * rr * (i ? 1 : 0), z + Math.cos(a) * rr * (i ? 1 : 0)]); }
    }
    const jg = cyl(0.05, 0.11, 1, 6); jg.translate(0, 0.5, 0);
    const jm = new THREE.InstancedMesh(jg, new THREE.MeshBasicMaterial({ color: 0xbfefff, transparent: true, opacity: 0.7, toneMapped: false }), jets.length); jm.frustumCulled = false; dyn.add(jm);
    const jx = new THREE.Matrix4();
    tickers.push((dt, t) => { jets.forEach(([x, z], i) => { const h = 0.3 + 1.9 * Math.max(0, Math.sin(t * 2.2 + i * 0.9)); jx.makeScale(1, h, 1); jx.setPosition(x, 0, z); jm.setMatrixAt(i, jx); }); jm.instanceMatrix.needsUpdate = true; });
  }
  let slideCurve = null;
  { // slide tower: 4x4 core with a 6 m deck, switchback stairs wrapping it (4 flights + landings)
    const tCore = fadeMat(0xffffff, { map: stripes('#2fb3e6', '#ffffff', 6, [1, 1], true) }), tStep = fadeMat(0xffc61a), tSide = fadeMat(0x1f7fb5), tRail = fadeMat(0xffffff), tDeck = fadeMat(0x8ed8f0);
    const CX = 28, CZ = 14, H = 6;
    const g = addClimb([{ x: 26.35, z: 17.1 }]);
    addSurface(CX, CZ, 2, 2, 0, H, null, { grp: g });
    M(box(4, H - 0.06, 4), tCore, CX, (H - 0.06) / 2, CZ); M(box(4.1, 0.1, 4.1), tDeck, CX, H - 0.02, CZ);
    const fl = { mat: tStep, side: tSide, grp: g }, B = 1.1; // stair band half-width (2.2 m wide)
    stairs(28, 16 + B, B, 2, Math.PI / 2, 0, 1.5, Object.assign({ next: { x: 30 + B, z: 16 + B } }, fl));
    landing(30 + B, 16 + B, 1.5, { x: 30 + B, z: 12 - B });
    stairs(30 + B, 14, B, 2, Math.PI, 1.5, 3.0, Object.assign({ next: { x: 30 + B, z: 12 - B } }, fl));
    landing(30 + B, 12 - B, 3.0, { x: 26 - B, z: 12 - B });
    stairs(28, 12 - B, B, 2, -Math.PI / 2, 3.0, 4.5, Object.assign({ next: { x: 26 - B, z: 12 - B } }, fl));
    landing(26 - B, 12 - B, 4.5, { x: 26 - B, z: 15.6 });
    stairs(26 - B, 14, B, 2, 0, 4.5, H, Object.assign({ next: { x: 26 - B, z: 15.5 } }, fl));
    function landing(x, z, h, next) { addSurface(x, z, B, B, 0, h, null, { grp: g, next }); M(box(2 * B, h - 0.05, 2 * B), tSide, x, (h - 0.05) / 2, z); M(box(2 * B + 0.02, 0.08, 2 * B + 0.02), tStep, x, h - 0.02, z); }
    // deck rails (north/south/east; the slide exits east) + slide start arch
    for (const [x, z, w, d] of [[CX, CZ - 2, 4, 0.08], [CX, CZ + 2, 4, 0.08]]) { M(box(w, 0.08, d), tRail, x, H + 1.0, z); for (let k = -2; k <= 2; k += 1) M(cyl(0.05, 0.05, 1.0, 5), tRail, x + k * 0.95, H + 0.5, z); }
    for (let k = 0; k < 10; k++) bulbs.push([CX - 2 + k * 0.44, H + 1.07, CZ + 2, BULB[k % 5]]);
    // solid outer rails around the stair band (open only at the SW entrance), deck rails north/south
    const oR = (x, z, hx, hz, top) => { addObstacle(x, z, hx, hz, 0, top); M(box(hx * 2, 0.08, hz * 2), tRail, x, top - 0.05, z); };
    oR(29.1, 16 + 2 * B + 0.06, 3.1, 0.06, 2.6); oR(30 + 2 * B + 0.06, 14, 0.06, 2 + 2 * B, 4.1); oR(28, 12 - 2 * B - 0.06, 2 + 2 * B, 0.06, 5.6); oR(26 - 2 * B - 0.06, 13.0, 0.06, 1 + 2 * B, 7.1); oR(26 - B, 16.0, B, 0.06, 7.1);
    addObstacle(CX, CZ - 2.02, 2.0, 0.05, 0, H + 1.1, H); addObstacle(CX, CZ + 2.02, 2.0, 0.05, 0, H + 1.1, H);
    const arch = new THREE.TorusGeometry(0.95, 0.1, 6, 16, Math.PI); arch.rotateY(Math.PI / 2); M(arch, tStep, CX + 1.8, H + 0.05, CZ - 0.8);
    M(new THREE.PlaneGeometry(2.6, 0.7), new THREE.MeshBasicMaterial({ map: textTex('SPLASH TOWER', { w: 512, h: 128, bg: '#1f7fb5', fg: '#ffe14a', stroke: '#0a2a40', border: '#ffffff' }), toneMapped: false, transparent: true }), CX, H + 1.6, CZ - 1.95);
    fader(CX + 0.6, CZ, 4.8, [tCore, tStep, tSide, tRail, tDeck], 0.3, 2.8);
    // the slide tube (ride comes in Part B); supports where it is low enough to matter
    slideCurve = new THREE.CatmullRomCurve3([[29.8, 6.15, 13.2], [32.6, 5.6, 12.9], [33.7, 4.6, 16.5], [33.2, 3.8, 21], [30.2, 3.0, 25], [25.5, 2.0, 26.8], [21.6, 0.95, 27.1], [18.6, 0.35, 27.1]].map((p) => new THREE.Vector3(...p)));
    // open half-pipe (Part B: rideable, so the rider stays visible from the top-down camera)
    const tube = (() => { const n = 140, seg = 10, R = 0.6, a0 = Math.PI - 0.45, a1 = 2 * Math.PI + 0.45, pos = [], nor = [], uv = [], idx = [], Y = new THREE.Vector3(0, 1, 0);
      for (let i = 0; i <= n; i++) { const u = i / n, c = slideCurve.getPointAt(u), t = slideCurve.getTangentAt(u), sd = new THREE.Vector3().crossVectors(Y, t).normalize(), up = new THREE.Vector3().crossVectors(t, sd).normalize();
        for (let j = 0; j <= seg; j++) { const an = a0 + (a1 - a0) * j / seg, nx = sd.x * Math.cos(an) + up.x * Math.sin(an), ny = sd.y * Math.cos(an) + up.y * Math.sin(an), nz = sd.z * Math.cos(an) + up.z * Math.sin(an);
          pos.push(c.x + nx * R, c.y + ny * R, c.z + nz * R); nor.push(-nx, -ny, -nz); uv.push(j / seg, u * 8); } }
      for (let i = 0; i < n; i++) for (let j = 0; j < seg; j++) { const a = i * (seg + 1) + j, b = a + seg + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g; })();
    M(tube, lam(0xffc61a, { side: THREE.DoubleSide }), 0, 0, 0);
    const supM = lam(0xf4f8fb);
    for (const u of [0.18, 0.34, 0.5, 0.64, 0.77]) { const p = slideCurve.getPointAt(u); M(cyl(0.12, 0.12, p.y - 0.4, 6), supM, p.x, (p.y - 0.4) / 2, p.z); addRound(p.x, p.z, 0.2, p.y); }
    addObstacle(22.6, 27.1, 2.6, 0.75, 0, 1.6); // low run-out over the pool deck
  }

  // ================= 4. RIDES (NE): Ferris wheel, drop tower, tea cups, ride-operator tower =================
  { // Ferris wheel facing the camera
    const FX = 22, FZ = -27, HY = 10, R = 8.5;
    const legM = lam(0xf4f1ea);
    for (const s of [-1, 1]) for (const zz of [-1.4, 1.4]) rod([FX + s * 4.6, 0, FZ + zz], [FX, HY, FZ + zz * 0.55], 0.16, legM);
    M(box(2.6, 1.6, 1.8), redMat, FX, 0.8, FZ); M(new THREE.PlaneGeometry(2.4, 0.6), basic(0xffffff, { map: textTex('FERRIS WHEEL', { w: 512, h: 128 }) }), FX, 1.3, FZ + 0.91);
    for (const s of [-1, 1]) addObstacle(FX + s * 4.6, FZ, 0.45, 1.7, 0, 10);
    addObstacle(FX, FZ, 1.4, 1.0, 0, 1.7);
    const wheel = new THREE.Group(); wheel.position.set(FX, HY, FZ); dyn.add(wheel);
    const wp = [];
    for (const zz of [-0.7, 0.7]) { const t = new THREE.TorusGeometry(R, 0.11, 6, 64); t.translate(0, 0, zz); wp.push(t); const t2 = new THREE.TorusGeometry(R * 0.55, 0.07, 6, 40); t2.translate(0, 0, zz); wp.push(t2); }
    const NG = 12;
    for (let i = 0; i < NG; i++) { const a = i / NG * Math.PI * 2; for (const zz of [-0.7, 0.7]) { const sp = cyl(0.05, 0.05, R, 4); sp.translate(0, R / 2, 0); sp.rotateZ(a); sp.translate(0, 0, zz); wp.push(sp); }
      const cr = cyl(0.06, 0.06, 1.5, 4); cr.rotateX(Math.PI / 2); cr.translate(Math.sin(-a) * R, Math.cos(a) * R, 0); wp.push(cr); }
    const hub = cyl(0.6, 0.6, 1.8, 12); hub.rotateX(Math.PI / 2); wp.push(hub);
    wheel.add(new THREE.Mesh(mergeGeometries(wp), lam(0xffffff)));
    const wb = new THREE.InstancedMesh(new THREE.SphereGeometry(0.1, 6, 4), basic(0xffffff), 64), mx = new THREE.Matrix4(), c = new THREE.Color();
    for (let i = 0; i < 64; i++) { const a = i / 64 * Math.PI * 2; mx.makeTranslation(Math.cos(a) * R, Math.sin(a) * R, 0.82); wb.setMatrixAt(i, mx); wb.setColorAt(i, c.set(BULB[i % 5])); }
    wheel.add(wb);
    const gp = []; const cab = box(1.2, 0.8, 1.0); cab.translate(0, -1.25, 0); gp.push(cab); const rf = new THREE.ConeGeometry(0.85, 0.45, 4); rf.rotateY(Math.PI / 4); rf.translate(0, -0.55, 0); gp.push(rf); const hg = cyl(0.04, 0.04, 0.6, 4); hg.translate(0, -0.3, 0); gp.push(hg);
    const gond = new THREE.InstancedMesh(mergeGeometries(gp), lam(0xffffff), NG); gond.frustumCulled = false;
    const gcol = [0xe8243c, 0xffc61a, 0x2f7fe0, 0x2fbf71, 0xff6fb5, 0xff8a1f];
    for (let i = 0; i < NG; i++) gond.setColorAt(i, c.set(gcol[i % gcol.length]));
    dyn.add(gond);
    tickers.push((dt, t) => {
      const r0 = t * 0.12; wheel.rotation.z = r0;
      for (let i = 0; i < NG; i++) { const a = r0 + i / NG * Math.PI * 2 + Math.PI / 2; mx.makeTranslation(FX + Math.cos(a) * R, HY + Math.sin(a) * R, FZ); gond.setMatrixAt(i, mx); }
      gond.instanceMatrix.needsUpdate = true;
    });
  }
  { // drop tower
    const DX = 29.5, DZ = -11, TH = 20;
    M(box(1.4, TH, 1.4), lam(0xffffff, { map: stripes('#2f7fe0', '#ffffff', 10, [1, 1], true) }), DX, TH / 2, DZ);
    M(new THREE.ConeGeometry(1.2, 1.4, 4), redMat, DX, TH + 0.7, DZ, Math.PI / 4);
    M(cyl(2.2, 2.4, 0.4, 20), lam(0x3a3446), DX, 0.2, DZ);
    const strips = [];
    for (const [ox, oz, ry] of [[0, 0.71, 0], [0, -0.71, 0], [0.71, 0, Math.PI / 2], [-0.71, 0, Math.PI / 2]]) strips.push(M(box(0.14, TH - 1, 0.02), basic(0xff4fd8), DX + ox, TH / 2, DZ + oz, ry, dyn));
    const stripMat = strips[0].material, hc = new THREE.Color();
    addObstacle(DX, DZ, 2.3, 2.3, 0, TH + 1);
    const cg = []; const rr = cyl(1.75, 1.75, 0.6, 16, true); rr.translate(0, 0.3, 0); cg.push(rr);
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, s = box(0.55, 0.7, 0.5); s.rotateY(a); s.translate(Math.sin(a) * 1.55, 0.35, Math.cos(a) * 1.55); cg.push(s); }
    const carr = new THREE.Mesh(mergeGeometries(cg), lam(0xffc61a, { side: THREE.DoubleSide })); carr.position.set(DX, 1, DZ); dyn.add(carr);
    tickers.push((dt, t) => {
      const T = t % 11; let y;
      if (T < 6) y = 1 + (T / 6) * 16.5; else if (T < 7.5) y = 17.5; else if (T < 8.4) { const u = (T - 7.5) / 0.9; y = 17.5 - 16.5 * u * u; } else y = 1;
      carr.position.y = y; stripMat.color.copy(hc.setHSL((t * 0.12) % 1, 1, 0.6));
    });
  }
  { // tea cups (fenced turntable)
    const TX = 14, TZ = -11, R = 5;
    M(cyl(R + 0.3, R + 0.3, 0.22, 40), lam(0xffffff, { map: stripes('#ff9ad5', '#ffffff', 32, [1, 1]) }), TX, 0.11, TZ);
    const tt = new THREE.Group(); tt.position.set(TX, 0.22, TZ); dyn.add(tt);
    tt.add(new THREE.Mesh(cyl(R - 0.2, R - 0.2, 0.1, 40), lam(0xb99cff)));
    const cp = [];
    const cup = cyl(0.95, 0.65, 0.85, 18, true); cup.translate(0, 0.6, 0); cp.push(cup);
    const bot = new THREE.CircleGeometry(0.66, 18); bot.rotateX(-Math.PI / 2); bot.translate(0, 0.2, 0); cp.push(bot);
    const sau = cyl(1.15, 1.0, 0.12, 18); sau.translate(0, 0.12, 0); cp.push(sau);
    const han = new THREE.TorusGeometry(0.28, 0.07, 6, 10); han.translate(1.0, 0.6, 0); cp.push(han);
    const cupGeo = mergeGeometries(cp.map((g) => (g.index ? g.toNonIndexed() : g)));
    const cups = [];
    [0xff8fc8, 0x8fd8ff, 0xffe17a, 0xa6f28f, 0xd2a6ff].forEach((col, i) => { const a = i / 5 * Math.PI * 2; const m = new THREE.Mesh(cupGeo, lam(col, { side: THREE.DoubleSide })); m.position.set(Math.sin(a) * 3.0, 0, Math.cos(a) * 3.0); tt.add(m); cups.push(m); });
    const hubm = new THREE.Mesh(cyl(0.7, 0.9, 1.2, 16), lam(0xffffff, { map: stripes('#ff6fb5', '#ffffff', 10, [1, 1]) })); hubm.position.y = 0.6; tt.add(hubm);
    tickers.push((dt, t) => { tt.rotation.y = t * 0.5; cups.forEach((m, i) => { m.rotation.y = -t * (1.6 + i * 0.25); }); });
    const fm = lam(0xffffff);
    const N = 28; for (let k = 0; k < N; k++) { const a = (k + 0.5) / N * Math.PI * 2, x = TX + Math.sin(a) * (R + 0.5), z = TZ + Math.cos(a) * (R + 0.5); M(cyl(0.05, 0.05, 1.0, 5), fm, x, 0.5, z); addObstacle(x, z, (R + 0.5) * Math.sin(Math.PI / N) + 0.08, 0.12, a, 1.0); }
    const rail = new THREE.TorusGeometry(R + 0.5, 0.05, 4, 56); rail.rotateX(Math.PI / 2); M(rail, fm, TX, 1.0, TZ);
    M(new THREE.PlaneGeometry(2.6, 0.65), basic(0xffffff, { map: textTex('TEA CUPS', { w: 512, h: 128, bg: '#ff6fb5', stroke: '#5a0035' }) }), TX, 1.9, TZ + R + 0.62);
    M(cyl(0.05, 0.05, 1.9, 5), fm, TX - 1.2, 0.95, TZ + R + 0.55); M(cyl(0.05, 0.05, 1.9, 5), fm, TX + 1.2, 0.95, TZ + R + 0.55);
  }
  { // ride-operator tower: ramp-stairs up to a 3.6 m deck with the control console
    const g = addClimb([{ x: 8, z: -16.8 }]);
    const baseM = lam(0x2f5fb0), deckM = lam(0xffffff, { map: planks }), railM = lam(0xffc61a);
    const OX = 8, OZ = -24, OH = 3.6;
    addSurface(OX, OZ, 1.6, 1.6, 0, OH, null, { grp: g });
    M(box(3.2, OH - 0.06, 3.2), baseM, OX, (OH - 0.06) / 2, OZ); M(box(3.26, 0.08, 3.26), deckM, OX, OH - 0.02, OZ);
    stairs(OX, -19.4, 0.75, 3, Math.PI, 0, OH, { grp: g, next: { x: OX, z: -23.2 }, mat: deckM, side: baseM });
    M(box(2.4, 1.0, 0.5), lam(0x2b2230), OX, OH + 0.5, OZ - 1.3); addObstacle(OX, OZ - 1.3, 1.2, 0.25, 0, OH + 1.1);
    for (let k = 0; k < 5; k++) M(new THREE.SphereGeometry(0.07, 6, 4), basic([0xff3b3b, 0x3bff6a, 0xffd23b][k % 3]), OX - 0.8 + k * 0.4, OH + 1.03, OZ - 1.2);
    M(new THREE.PlaneGeometry(2.6, 0.7), basic(0xffffff, { map: textTex('RIDE OPS', { w: 512, h: 128, bg: '#2f5fb0', stroke: '#0a1a40', border: '#ffc61a' }) }), OX, OH + 1.7, OZ - 1.56);
    M(box(2.6, 0.75, 0.06), baseM, OX, OH + 1.7, OZ - 1.6);
    for (const s of [-1, 1]) addObstacle(OX + s * 1.6, OZ, 0.08, 1.6, 0, OH + 1.1);
    for (const [x, z, w, d] of [[OX - 1.6, OZ, 0.06, 3.2], [OX + 1.6, OZ, 0.06, 3.2]]) { M(box(w, 0.06, d), railM, x, OH + 1.0, z); for (const k of [-1.5, 0, 1.5]) M(cyl(0.04, 0.04, 1.0, 5), railM, x, OH + 0.5, z + k); }
    for (let k = 0; k < 8; k++) { bulbs.push([OX - 1.6, OH + 1.07, OZ - 1.5 + k * 0.43, BULB[k % 5]]); bulbs.push([OX + 1.6, OH + 1.07, OZ - 1.5 + k * 0.43, BULB[(k + 2) % 5]]); }
  }

  // ================= coaster loading bay (Part B) =================
  { const B = STATION;
    const padTex = cv(256, 64, (g, w, h) => { g.fillStyle = '#3a3446'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffc61a'; for (let x = -h; x < w; x += 24) { g.beginPath(); g.moveTo(x, h); g.lineTo(x + 12, h); g.lineTo(x + 12 + h, 0); g.lineTo(x + h, 0); g.fill(); } g.fillStyle = '#3a3446'; g.fillRect(8, 8, w - 16, h - 16); });
    M(flat(B.hx * 2, B.hz * 2), lam(0xffffff, { map: padTex, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 }), B.x, 0.03, B.z);
    const roofM = fadeMat(0xffffff, { map: textTex(['LOADING BAY', 'ROLLER COASTER'], { w: 1024, h: 256, bg: '#d81e34', sub: 0.5 }), side: THREE.DoubleSide });
    const rf = M(new THREE.PlaneGeometry(B.hx * 2 + 0.6, B.hz * 2 + 0.4), roofM, B.x, 4.2, B.z, 0, dyn); rf.rotation.x = -Math.PI / 2;
    const postM = fadeMat(0xf6f3ee);
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const x = B.x + sx * (B.hx - 0.3), z = B.z + sz * (B.hz - 0.15); M(cyl(0.12, 0.12, 4.2, 8), postM, x, 2.1, z, 0, dyn); addRound(x, z, 0.18, 4.2); }
    for (let k = 0; k <= 16; k++) bulbs.push([B.x - B.hx + k * (B.hx * 2 / 16), 4.12, B.z - B.hz - 0.2, BULB[k % 5]]);
    fader(B.x, B.z, B.hx, [roofM, postM], 0.22);
  }

  // ================= dressing: snack carts, benches, trees (cover + life) =================
  { const carts = [[-9, -6.5, 'POPCORN', '#ffc61a', '#d61f33'], [9, -6.5, 'COTTON CANDY', '#ff9ad5', '#ffffff'], [-7, 5.5, 'LEMONADE', '#ffe14a', '#2fbf71'], [7, 5.5, 'SNO-CONES', '#7fe3ff', '#2f7fe0']];
    for (const [x, z, nm, c1, c2] of carts) {
      const body = lam(new THREE.Color(c1).getHex());
      M(box(1.9, 0.9, 1.0), body, x, 0.75, z); M(box(1.96, 0.08, 1.06), whiteMat, x, 1.22, z);
      for (const s of [-1, 1]) { const w = M(cyl(0.28, 0.28, 0.1, 12), darkMat, x + s * 0.6, 0.28, z + 0.52); w.rotation.x = Math.PI / 2; }
      for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) M(cyl(0.035, 0.035, 0.95, 4), poleMat, x + sx * 0.85, 1.7, z + sz * 0.42);
      M(box(2.2, 0.12, 1.3), lam(0xffffff, { map: awning(c1, c2) }), x, 2.2, z);
      M(new THREE.PlaneGeometry(1.8, 0.42), basic(0xffffff, { map: textTex(nm, { w: 512, h: 128, bg: c2 === '#ffffff' ? '#ff6fb5' : c2, stroke: '#1a1030' }) }), x, 1.55, z + 0.52);
      addObstacle(x, z, 1.0, 0.62, 0, 2.3);
    }
    const bench = lam(0x9a6936), iron = lam(0x2b2230);
    for (const [x, z] of [[14, 4.7], [23, 4.7], [-14, -4.7], [-23, -4.7], [14, -4.7], [23, -4.7], [-23, 4.7], [-16, 4.7]]) {
      M(box(1.8, 0.08, 0.5), bench, x, 0.46, z); M(box(1.8, 0.4, 0.06), bench, x, 0.72, z + Math.sign(z) * 0.24);
      for (const s of [-1, 1]) M(box(0.06, 0.46, 0.5), iron, x + s * 0.8, 0.23, z);
      addObstacle(x, z, 0.92, 0.3, 0, 0.9);
    }
    const trees = [[-33, -6], [-33, -33], [5, -33], [33, -33], [33, -20], [33.5, 30], [-20, 33], [-26, 33], [-33, 33.5], [5.5, 14]];
    const tr = new THREE.InstancedMesh(cyl(0.18, 0.24, 2.0, 6), lam(0x6b4523), trees.length), cr = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1.5, 0), lam(0x3f8a3a, { flatShading: true }), trees.length);
    const mx = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), sc = new THREE.Vector3();
    trees.forEach(([x, z], i) => { mx.makeTranslation(x, 1.0, z); tr.setMatrixAt(i, mx); const k = 0.9 + (i % 3) * 0.15; mx.compose(p.set(x, 2.9 * k, z), q.setFromEuler(e.set(0, i, 0)), sc.set(k, k * 1.1, k)); cr.setMatrixAt(i, mx); addRound(x, z, 0.4, 4); });
    dyn.add(tr, cr);
  }

  // ================= string lights + bunting over the avenues =================
  { const poleTops = {};
    const P = (x, z) => { const k = x + ',' + z; return poleTops[k] || (poleTops[k] = pole(x, z)); };
    for (const s of [-1, 1]) for (const d of [11, 19, 27]) {
      // across the N-S avenue and across the E-W avenue
      const a1 = P(-4.1, s * d), b1 = P(4.1, s * d); string(a1, b1, 0.7, d === 19 ? 'flag' : 'bulb');
      const a2 = P(s * d, -4.1), b2 = P(s * d, 4.1); string(a2, b2, 0.7, d === 19 ? 'flag' : 'bulb');
    }
    for (const s of [-1, 1]) for (const e of [-1, 1]) for (const [d0, d1] of [[11, 19], [19, 27]]) {
      string(P(e * 4.1, s * d0), P(e * 4.1, s * d1), 0.55, 'flag');
      string(P(s * d0, e * 4.1), P(s * d1, e * 4.1), 0.55, 'flag');
    }
    // plaza: four poles and a criss-cross of lights over the spawn
    const pp = [[6, 6], [-6, 6], [-6, -6], [6, -6]].map(([x, z]) => P(x, z));
    for (let i = 0; i < 4; i++) string(pp[i], pp[(i + 1) % 4], 0.6, i % 2 ? 'flag' : 'bulb');
    string(pp[0], pp[2], 1.0, 'bulb'); string(pp[1], pp[3], 1.0, 'bulb');
    for (let i = 0; i < 4; i++) string(pp[i], P(Math.sign(pp[i][0]) * 4.1, Math.sign(pp[i][2]) * 11), 0.5, 'bulb');
  }

  // ---------- bulbs (3 instanced twinkle groups), bunting (instanced), wires ----------
  { const bulbGeo = new THREE.SphereGeometry(0.085, 6, 4), mtx = new THREE.Matrix4(), col = new THREE.Color();
    const groups = [[], [], []]; bulbs.forEach((b, i) => groups[i % 3].push(b));
    const mats = [];
    groups.forEach((list, gi) => { if (!list.length) return; const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }); const im = new THREE.InstancedMesh(bulbGeo, mat, list.length);
      list.forEach(([x, y, z, c], i) => { mtx.makeTranslation(x, y, z); im.setMatrixAt(i, mtx); im.setColorAt(i, col.set(c)); }); im.frustumCulled = false; dyn.add(im); mats.push([mat, gi]); });
    tickers.push((dt, t) => { for (const [m, gi] of mats) m.color.setScalar(0.62 + 0.38 * Math.max(0, Math.sin(t * 2.0 + gi * 2.1))); });
    if (flags.length) {
      const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.Float32BufferAttribute([-0.2, 0, 0, 0.2, 0, 0, 0, -0.42, 0], 3)); fg.setAttribute('normal', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1], 3));
      const fm = new THREE.InstancedMesh(fg, new THREE.MeshLambertMaterial({ color: 0xffffff, side: THREE.DoubleSide }), flags.length), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), s1 = new THREE.Vector3(1, 1, 1);
      flags.forEach(([x, y, z, ry, c], i) => { q.setFromEuler(e.set(0, ry, 0)); mtx.compose(p.set(x, y, z), q, s1); fm.setMatrixAt(i, mtx); fm.setColorAt(i, col.set(c)); });
      fm.frustumCulled = false; dyn.add(fm);
    }
    const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute(wire, 3));
    const wl = new THREE.LineSegments(wg, new THREE.LineBasicMaterial({ color: 0x2a2230 })); wl.frustumCulled = false; dyn.add(wl);
  }

  // stairs/ramp helper: walkable ramp surface + stepped visual. rot like rotation.y; rises from y0 (local -z) to y1 (local +z)
  function stairs(cx, cz, hx, hz, rot, y0, y1, o) {
    addSurface(cx, cz, hx, hz, rot, y0, y1, { grp: o.grp, next: o.next });
    const G = new THREE.Group(); G.position.set(cx, 0, cz); G.rotation.y = rot; st.add(G);
    const n = Math.max(2, Math.ceil(Math.abs(y1 - y0) / 0.3)), d = (2 * hz) / n;
    for (let i = 0; i < n; i++) {
      const top = y0 + (y1 - y0) * (i + 0.75) / n, z = -hz + d * (i + 0.5);
      const s = new THREE.Mesh(box(2 * hx, top, d), o.side || o.mat); s.position.set(0, top / 2, z); G.add(s);
      const tr = new THREE.Mesh(box(2 * hx + 0.02, 0.06, d + 0.02), o.mat); tr.position.set(0, top, z); G.add(tr);
    }
    const len = Math.hypot(2 * hz, y1 - y0), ang = -Math.atan2(y1 - y0, 2 * hz);
    for (const sx of [-1, 1]) { const r = new THREE.Mesh(box(0.07, 0.07, len), poleMat); r.position.set(sx * (hx - 0.04), (y0 + y1) / 2 + 1.0, 0); r.rotation.x = ang; G.add(r);
      for (const k of [-1, 1]) { const p = new THREE.Mesh(cyl(0.04, 0.04, 1.0, 5), poleMat); p.position.set(sx * (hx - 0.04), (k < 0 ? y0 : y1) + 0.5 + (k < 0 ? 0.15 : -0.15) * Math.sign(y1 - y0), k * (hz - 0.15)); G.add(p); } }
    return G;
  }

  // ---------- Part B rides: roller coaster on the outer ring + rideable water slide ----------
  const rides = buildRides(root, { STATION, LANE, slideCurve, addObstacle });

  // ---------- merge static geometry per material ----------
  root.updateMatrixWorld(true);
  const buckets = new Map(), kill = [];
  st.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh) return;
    let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    for (const n of Object.keys(g.attributes)) if (n !== 'position' && n !== 'normal' && n !== 'uv') g.deleteAttribute(n);
    if (!g.attributes.uv || !g.attributes.normal) return;
    g.applyMatrix4(o.matrixWorld);
    const key = o.material.uuid;
    if (!buckets.has(key)) buckets.set(key, { mat: o.material, list: [] });
    buckets.get(key).list.push(g); kill.push(o);
  });
  for (const o of kill) o.parent && o.parent.remove(o);
  for (const { mat, list } of buckets.values()) { const merged = mergeGeometries(list, false); if (!merged) continue; const m = new THREE.Mesh(merged, mat); m.matrixAutoUpdate = false; st.add(m); }

  // ---------- occlusion fade: anything between the camera and the player turns see-through ----------
  tickers.push((dt, t, cam) => {
    if (!cam) return;
    const py = cam.position.y - 9.6, cx = cam.position.x, cz = cam.position.z, px = cx, pz = cz - 6.2, vx = px - cx, vz = pz - cz, L2 = vx * vx + vz * vz || 1;
    for (const f of faders) {
      let u = ((f.x - cx) * vx + (f.z - cz) * vz) / L2; u = Math.max(0, Math.min(1, u));
      const d = Math.hypot(cx + vx * u - f.x, cz + vz * u - f.z);
      const want = d < f.r && py < f.topY ? f.min : 1;
      if (Math.abs(want - f.op) < 0.003) continue;
      f.op += (want - f.op) * Math.min(1, dt * 7);
      for (const m of f.mats) { m.opacity = f.op; m.depthWrite = f.op > 0.9; }
    }
  });

  let calls = 0; root.traverse((o) => { if (o.isMesh || o.isLine) calls++; });
  return {
    tick(dt, t, cam) { for (const f of tickers) f(dt, t, cam); },
    env: { sky: 0x6a7fd0, fogNear: 80, fogFar: 210, hemiSky: 0xfff1de, hemiGround: 0x7d6e8e, hemi: 2.05, sun: 1.75, sunColor: 0xffe0b8, exposure: 1.12 },
    stats: { bulbs: bulbs.length, flags: flags.length, merged: buckets.size, drawables: calls },
    slideCurve, station: STATION, lane: LANE, rides,
  };
}
