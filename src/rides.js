// CIRCUS Part B: the roller coaster on the outer ring + the rideable water slide.
// Everything is precomputed tables (track frames, timing) so a frame costs a couple of lookups.
// Draw calls: rails+spine (1 merged mesh), ties + supports (instanced), car (4), sign (1), zone glow (1), splash (2, hidden when idle).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const BOARD = 6, RIDE = 36, UNLOAD = 2, EXPRESS = 16, CYCLE = BOARD + RIDE + UNLOAD + EXPRESS; // 60 s
const DS = 0.5;
const smooth = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
const fmt = (t) => { t = Math.max(0, Math.ceil(t)); return ((t / 60) | 0) + ':' + String(t % 60).padStart(2, '0'); };

export function buildRides(root, o) {
  const { STATION, LANE, slideCurve, addObstacle } = o;
  const G = new THREE.Group(); root.add(G);
  const a = LANE.mid, r = 7, c = a - r, bx = STATION.x;
  // ---------- 2D centre line: rounded square through the loading bay, leaving east ----------
  const pieces = [];
  const line = (x0, z0, x1, z1) => pieces.push({ len: Math.hypot(x1 - x0, z1 - z0), at: (u) => [x0 + (x1 - x0) * u, z0 + (z1 - z0) * u] });
  const arc = (cx, cz, f0) => pieces.push({ len: Math.PI * r / 2, at: (u) => { const f = f0 - u * Math.PI / 2; return [cx + r * Math.cos(f), cz + r * Math.sin(f)]; } });
  line(bx, a, c, a); arc(c, c, Math.PI / 2); line(a, c, a, -c); arc(c, -c, 0); line(c, -a, -c, -a); arc(-c, -c, -Math.PI / 2); line(-a, -c, -a, c); arc(-c, c, Math.PI); line(-c, a, bx, a);
  const L = pieces.reduce((s, p) => s + p.len, 0);
  const at2 = (s) => { s = ((s % L) + L) % L; for (const p of pieces) { if (s <= p.len) return p.at(s / p.len); s -= p.len; } return pieces[0].at(0); };
  // ---------- height profile: flat station, lift hill, rolling hills, gentle return ----------
  const K = [[0, 0.6], [8, 0.6], [34, 7.2], [50, 3.4], [68, 6.0], [86, 2.8], [104, 5.6], [124, 3.0], [145, 6.4], [166, 2.9], [186, 5.4], [206, 3.2], [226, 5.0], [246, 2.8], [264, 3.6], [L - 8, 0.6], [L, 0.6]];
  const hAt = (s) => { s = ((s % L) + L) % L; for (let i = 0; i < K.length - 1; i++) if (s <= K[i + 1][0]) { const u = (s - K[i][0]) / (K[i + 1][0] - K[i][0]); return K[i][1] + (K[i + 1][1] - K[i][1]) * (1 - Math.cos(Math.PI * u)) / 2; } return 0.6; };
  const N = Math.round(L / DS), ds = L / N;
  const P = [], Q = [], T = [], UP = [], SIDE = [];
  const h2 = []; for (let i = 0; i < N; i++) h2.push(at2(i * ds));
  // curvature vector (points to the inside of the turn), smoothed -> banking
  const Kv = []; for (let i = 0; i < N; i++) { const p0 = h2[(i - 1 + N) % N], p1 = h2[i], p2 = h2[(i + 1) % N]; const d0x = p1[0] - p0[0], d0z = p1[1] - p0[1], d1x = p2[0] - p1[0], d1z = p2[1] - p1[1]; const l0 = Math.hypot(d0x, d0z) || 1, l1 = Math.hypot(d1x, d1z) || 1; Kv.push([(d1x / l1 - d0x / l0) / ds, (d1z / l1 - d0z / l0) / ds]); }
  const W = 10, Ks = []; for (let i = 0; i < N; i++) { let x = 0, z = 0; for (let k = -W; k <= W; k++) { const q = Kv[(i + k + N) % N]; x += q[0]; z += q[1]; } Ks.push([x / (2 * W + 1), z / (2 * W + 1)]); }
  const m4 = new THREE.Matrix4();
  for (let i = 0; i < N; i++) P.push(new THREE.Vector3(h2[i][0], hAt(i * ds), h2[i][1]));
  for (let i = 0; i < N; i++) {
    const t = P[(i + 1) % N].clone().sub(P[(i - 1 + N) % N]).normalize();
    const kx = Ks[i][0], kz = Ks[i][1], km = Math.hypot(kx, kz), tb = Math.min(0.55, km * 3.4) / (km || 1);
    const up = new THREE.Vector3(kx * tb, 1, kz * tb); up.addScaledVector(t, -up.dot(t)).normalize();
    const side = new THREE.Vector3().crossVectors(up, t).normalize();
    T.push(t); UP.push(up); SIDE.push(side);
    Q.push(new THREE.Quaternion().setFromRotationMatrix(m4.makeBasis(side, up, t)));
  }
  // ---------- track mesh: 2 rails + spine as one merged geometry ----------
  function tube(off, offUp, rad, seg) {
    const pos = [], nor = [], idx = [];
    for (let i = 0; i <= N; i++) { const k = i % N, C = P[k].clone().addScaledVector(SIDE[k], off).addScaledVector(UP[k], offUp);
      for (let j = 0; j < seg; j++) { const an = j / seg * Math.PI * 2, n = SIDE[k].clone().multiplyScalar(Math.cos(an)).addScaledVector(UP[k], Math.sin(an)); pos.push(C.x + n.x * rad, C.y + n.y * rad, C.z + n.z * rad); nor.push(n.x, n.y, n.z); } }
    for (let i = 0; i < N; i++) for (let j = 0; j < seg; j++) { const a0 = i * seg + j, a1 = i * seg + (j + 1) % seg, b0 = a0 + seg, b1 = a1 + seg; idx.push(a0, b0, a1, a1, b0, b1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx); return g;
  }
  const railMat = new THREE.MeshLambertMaterial({ color: 0xe8243c });
  const track = new THREE.Mesh(mergeGeometries([tube(0.55, 0, 0.075, 6), tube(-0.55, 0, 0.075, 6), tube(0, -0.32, 0.15, 6)]), railMat); track.matrixAutoUpdate = false; G.add(track);
  { // ties (instanced, every 1 m) and supports (instanced, every 5 m off the ground)
    const step = Math.round(1 / ds), nT = Math.floor(N / step);
    const ties = new THREE.InstancedMesh(new THREE.BoxGeometry(1.32, 0.07, 0.2), new THREE.MeshLambertMaterial({ color: 0xf4f1ea }), nT);
    const p = new THREE.Vector3(), s1 = new THREE.Vector3(1, 1, 1);
    for (let k = 0; k < nT; k++) { const i = k * step; p.copy(P[i]).addScaledVector(UP[i], -0.1); m4.compose(p, Q[i], s1); ties.setMatrixAt(k, m4); }
    G.add(ties);
    const sp = []; const sStep = Math.round(5 / ds);
    for (let i = 0; i < N; i += sStep) if (P[i].y > 1.3) sp.push(i);
    const sup = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.11, 0.15, 1, 8), new THREE.MeshLambertMaterial({ color: 0xf6f3ee }), sp.length);
    const ft = new THREE.InstancedMesh(new THREE.BoxGeometry(0.6, 0.16, 0.6), new THREE.MeshLambertMaterial({ color: 0x8a8174 }), sp.length);
    const q0 = new THREE.Quaternion();
    sp.forEach((i, k) => { const top = P[i].y - 0.4; m4.compose(p.set(P[i].x, top / 2, P[i].z), q0, new THREE.Vector3(1, top, 1)); sup.setMatrixAt(k, m4); m4.makeTranslation(P[i].x, 0.08, P[i].z); ft.setMatrixAt(k, m4); addObstacle(P[i].x, P[i].z, 0.16, 0.16, 0, P[i].y - 0.4); });
    G.add(sup, ft);
  }
  // ---------- the car ----------
  const car = new THREE.Group(); G.add(car);
  { const box = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
    const tub = mergeGeometries([box(1.5, 0.12, 3.0, 0, 0.2, 0), box(0.1, 0.8, 3.0, -0.72, 0.6, 0), box(0.1, 0.8, 3.0, 0.72, 0.6, 0), box(1.5, 0.8, 0.1, 0, 0.6, -1.45), box(1.5, 0.3, 0.1, 0, 0.35, 1.45)]);
    car.add(new THREE.Mesh(tub, new THREE.MeshLambertMaterial({ color: 0xd61f33 })));
    const cowl = new THREE.CylinderGeometry(0.75, 0.75, 1.5, 12, 1, false, 0, Math.PI); cowl.rotateZ(Math.PI / 2); cowl.scale(1, 0.9, 0.7); cowl.translate(0, 0.42, 1.5);
    car.add(new THREE.Mesh(mergeGeometries([cowl, box(0.14, 0.08, 3.06, -0.72, 1.0, 0), box(0.14, 0.08, 3.06, 0.72, 1.0, 0), box(1.56, 0.08, 0.14, 0, 1.0, -1.45)].map((g) => (g.index ? g.toNonIndexed() : g))), new THREE.MeshLambertMaterial({ color: 0xffc61a })));
    car.add(new THREE.Mesh(mergeGeometries([box(1.3, 0.7, 0.14, 0, 0.6, -0.15), box(1.3, 0.7, 0.14, 0, 0.6, -1.3), box(1.3, 0.12, 0.08, 0, 0.92, 0.55)]), new THREE.MeshLambertMaterial({ color: 0x2b2230 })));
    const wheels = []; for (const z of [-1.0, 1.0]) for (const x of [-0.55, 0.55]) { const w = new THREE.CylinderGeometry(0.16, 0.16, 0.12, 10); w.rotateZ(Math.PI / 2); w.translate(x, -0.02, z); wheels.push(w); }
    wheels.push(box(1.1, 0.12, 2.4, 0, 0.08, 0));
    car.add(new THREE.Mesh(mergeGeometries(wheels.map((g) => (g.index ? g.toNonIndexed() : g))), new THREE.MeshLambertMaterial({ color: 0x3a3446 })));
  }
  // ---------- countdown board (always faces the fixed game camera) + boarding glow ----------
  const sc = document.createElement('canvas'); sc.width = 512; sc.height = 192;
  const sTex = new THREE.CanvasTexture(sc); sTex.colorSpace = THREE.SRGBColorSpace;
  const board = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 1.12), new THREE.MeshBasicMaterial({ map: sTex, toneMapped: false, transparent: true }));
  board.position.set(STATION.x - 4.6, 3.0, STATION.z - STATION.hz - 0.35); board.rotation.x = -Math.atan2(9.6, 6.2) * 0.9; G.add(board); // platform display beside the boarding gate
  { const pg = []; for (const sx of [-1, 1]) pg.push(new THREE.CylinderGeometry(0.06, 0.06, 2.6, 6).translate(STATION.x - 4.6 + sx * 1.25, 1.3, STATION.z - STATION.hz - 0.4)); G.add(new THREE.Mesh(mergeGeometries(pg), new THREE.MeshLambertMaterial({ color: 0xf6f3ee }))); }
  let signTxt = '';
  function drawSign(l1, l2, hot) {
    const g = sc.getContext('2d'), w = sc.width, h = sc.height;
    g.clearRect(0, 0, w, h);
    g.fillStyle = hot ? '#1d8a3c' : '#1a1030'; g.beginPath(); g.roundRect(6, 6, w - 12, h - 12, 26); g.fill();
    g.lineWidth = 10; g.strokeStyle = hot ? '#b6ff7a' : '#ffc61a'; g.stroke();
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '900 46px "Arial Black", Impact, sans-serif'; g.fillStyle = '#ffffff'; g.fillText(l1, w / 2, 56);
    g.font = '900 78px "Arial Black", Impact, sans-serif'; g.fillStyle = hot ? '#b6ff7a' : '#ffe14a'; g.fillText(l2, w / 2, 128);
    sTex.needsUpdate = true;
  }
  const zone = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.6).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xb6ff7a, transparent: true, opacity: 0.5, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending }));
  zone.position.set(STATION.x, 0.06, STATION.z); G.add(zone);
  // ---------- timing table: lift hill slow, valleys fast, easing in/out of the station ----------
  const vAt = (i) => { const s = i * ds, h = P[i].y, d = Math.min(s, L - s); let v = s > 8 && s < 34 ? 4.4 : 4.0 + 1.3 * (7.4 - h); v *= 0.28 + 0.72 * smooth(d / 11); return v; };
  const cumT = [0]; for (let i = 0; i < N; i++) cumT.push(cumT[i] + ds / ((vAt(i) + vAt((i + 1) % N)) / 2));
  const tScale = RIDE / cumT[N]; for (let i = 0; i <= N; i++) cumT[i] *= tScale;
  function sAtTime(t) { t = Math.max(0, Math.min(RIDE, t)); let lo = 0, hi = N; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (cumT[m] <= t) lo = m; else hi = m; } const f = (t - cumT[lo]) / ((cumT[hi] - cumT[lo]) || 1); return (lo + f) * ds; }
  const pose = { p: new THREE.Vector3(), q: new THREE.Quaternion(), t: new THREE.Vector3(), up: new THREE.Vector3() };
  function poseAt(s) { s = ((s % L) + L) % L; const fi = s / ds, i = Math.floor(fi) % N, j = (i + 1) % N, f = fi - Math.floor(fi);
    pose.p.lerpVectors(P[i], P[j], f); pose.q.slerpQuaternions(Q[i], Q[j], f); pose.t.lerpVectors(T[i], T[j], f).normalize(); pose.up.lerpVectors(UP[i], UP[j], f).normalize(); return pose; }
  function carS(cy) { if (cy < BOARD) return 0; if (cy < BOARD + RIDE) return sAtTime(cy - BOARD); if (cy < BOARD + RIDE + UNLOAD) return 0; return sAtTime((cy - BOARD - RIDE - UNLOAD) * RIDE / EXPRESS); }

  // ---------- water slide ride table (energy-based speed) ----------
  const SN = 240, sPts = [], sTan = [], sCum = [0];
  for (let i = 0; i <= SN; i++) { sPts.push(slideCurve.getPointAt(i / SN)); sTan.push(slideCurve.getTangentAt(i / SN)); }
  const y0 = sPts[0].y, sv = (i) => Math.sqrt(2.4 * 2.4 + 2 * 7.0 * Math.max(0, y0 - sPts[i].y));
  for (let i = 0; i < SN; i++) sCum.push(sCum[i] + sPts[i].distanceTo(sPts[i + 1]) / ((sv(i) + sv(i + 1)) / 2));
  const slideDur = sCum[SN];
  const ENTRY = { x: 29.55, z: 13.2 }, POOL_EXIT = { x: 20.95, z: 25.35 }, SWIM_TO = { x: 19.35, z: 25.8 };
  // splash: instanced droplets + a ripple ring, hidden when idle
  const ND = 44, drops = new THREE.InstancedMesh(new THREE.SphereGeometry(0.1, 6, 4), new THREE.MeshBasicMaterial({ color: 0xe6f8ff, transparent: true, opacity: 0.9, toneMapped: false }), ND);
  drops.frustumCulled = false; drops.visible = false; G.add(drops);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.75, 28).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8, depthWrite: false, toneMapped: false }));
  ring.visible = false; G.add(ring);
  const dv = []; let splashT = -1; const sx0 = new THREE.Vector3();
  function splash(x, z) {
    splashT = 0; sx0.set(x, 0.15, z); drops.visible = true; ring.visible = true; ring.position.set(x, 0.16, z);
    dv.length = 0; for (let i = 0; i < ND; i++) { const an = Math.random() * Math.PI * 2, sp = 1 + Math.random() * 2.6; dv.push([Math.cos(an) * sp, 3.5 + Math.random() * 3.5, Math.sin(an) * sp]); }
  }
  const _m = new THREE.Matrix4(), _p = new THREE.Vector3();
  function tickSplash(dt) {
    if (splashT < 0) return;
    splashT += dt; const t = splashT;
    if (t > 1.3) { splashT = -1; drops.visible = false; ring.visible = false; return; }
    for (let i = 0; i < ND; i++) { const v = dv[i]; _p.set(sx0.x + v[0] * t, Math.max(0.1, sx0.y + v[1] * t - 6 * t * t), sx0.z + v[2] * t); _m.makeTranslation(_p.x, _p.y, _p.z); drops.setMatrixAt(i, _m); }
    drops.instanceMatrix.needsUpdate = true; drops.material.opacity = 0.9 * (1 - t / 1.3);
    ring.scale.setScalar(1 + t * 4.5); ring.material.opacity = 0.8 * (1 - t / 1.3);
  }

  // ---------- state ----------
  let cyc = CYCLE - 25;           // first car rolls in 25 s after the map loads
  let rider = null, slideT = 0, heading = 0;
  const vel = new THREE.Vector3(), lastP = new THREE.Vector3(), seat = new THREE.Vector3();
  const zoneHit = (p) => Math.abs(p.x - STATION.x) < 2.3 && Math.abs(p.z - STATION.z) < 1.9 && p.y < 1.0;
  function dropBay(p) { p.position.set(STATION.x + (Math.random() - 0.5) * 3, 0, STATION.z - STATION.hz - 1.0); rider = null; vel.set(0, 0, 0); }
  function release(p, ground) { if (ground) p.position.y = 0; rider = null; vel.set(0, 0, 0); }
  function update(dt, p, ctx) {
    cyc = (cyc + dt) % CYCLE;
    const s = carS(cyc), ps = poseAt(s);
    car.position.copy(ps.p).addScaledVector(ps.up, 0.14); car.quaternion.copy(ps.q);
    // sign + boarding glow
    const open = cyc < BOARD;
    const txt = open ? 'BOARD NOW!|' + fmt(BOARD - cyc) : 'NEXT COASTER|' + fmt(CYCLE - cyc);
    if (txt !== signTxt) { signTxt = txt; const [l1, l2] = txt.split('|'); drawSign(l1, l2, open); }
    zone.visible = open && rider !== 'coaster'; if (zone.visible) zone.material.opacity = 0.3 + 0.25 * Math.abs(Math.sin(cyc * 5));
    tickSplash(dt);
    if (dt <= 0) return rider ? { kind: rider, heading } : null;
    lastP.copy(p.position);
    if (rider === 'coaster') {
      if (ctx.dead) { const ix = ps.p.x * 0.97, iz = ps.p.z * 0.97; p.position.set(ix, 0, iz); release(p, true); }
      else if (ctx.end || cyc >= BOARD + RIDE) dropBay(p);
      else { seat.copy(car.position).addScaledVector(ps.t, 0.45).addScaledVector(ps.up, -0.12); p.position.copy(seat); heading = Math.atan2(ps.t.x, ps.t.z); }
    } else if (rider === 'slide') {
      if (ctx.dead || ctx.end) release(p, false);
      else {
        slideT += dt;
        if (slideT < slideDur) {
          let lo = 0, hi = SN; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (sCum[m] <= slideT) lo = m; else hi = m; }
          const f = (slideT - sCum[lo]) / ((sCum[hi] - sCum[lo]) || 1);
          p.position.lerpVectors(sPts[lo], sPts[hi], f); p.position.y -= 0.52;
          heading = Math.atan2(sTan[lo].x, sTan[lo].z);
        } else {
          const e = sPts[SN], u = slideT - slideDur;
          if (u < dt + 1e-6) splash(e.x - 0.6, e.z);
          if (u < 1.0) { const k = smooth(u / 1.0); p.position.set(e.x - 0.6 + (SWIM_TO.x - e.x + 0.6) * k, -0.62, e.z + (SWIM_TO.z - e.z) * k); heading = Math.atan2(SWIM_TO.x - e.x, SWIM_TO.z - e.z); }
          else if (u < 1.4) { const k = (u - 1.0) / 0.4; p.position.set(SWIM_TO.x + (POOL_EXIT.x - SWIM_TO.x) * k, -0.62 + 0.62 * k + Math.sin(Math.PI * k) * 0.7, SWIM_TO.z + (POOL_EXIT.z - SWIM_TO.z) * k); }
          else { p.position.set(POOL_EXIT.x, 0, POOL_EXIT.z); release(p, true); }
        }
      }
    } else if (ctx.canBoard) {
      if (open && zoneHit(p.position)) { rider = 'coaster'; }
      else if (p.position.y > 5.4 && Math.abs(p.position.x - ENTRY.x) < 0.65 && Math.abs(p.position.z - ENTRY.z) < 1.0) { rider = 'slide'; slideT = 0; }
      if (rider === 'coaster') { seat.copy(car.position).addScaledVector(ps.t, 0.45).addScaledVector(ps.up, -0.12); p.position.copy(seat); heading = Math.atan2(ps.t.x, ps.t.z); }
    }
    if (rider) vel.copy(p.position).sub(lastP).divideScalar(dt); else vel.set(0, 0, 0);
    return rider ? { kind: rider, heading } : null;
  }
  function hud(p) {
    if (rider === 'coaster') return cyc < BOARD ? 'Departing in ' + fmt(BOARD - cyc) : 'Coaster ride · ' + fmt(BOARD + RIDE - cyc);
    if (rider) return null;
    if (Math.hypot(p.position.x - STATION.x, p.position.z - STATION.z) > 16) return null;
    return cyc < BOARD ? 'BOARD NOW! ' + fmt(BOARD - cyc) : 'Coaster in ' + fmt(CYCLE - cyc);
  }
  return {
    update, hud,
    active: () => !!rider, kind: () => rider, vel: () => vel,
    reset() { rider = null; vel.set(0, 0, 0); },
    stats: { trackLen: Math.round(L), samples: N, slideDur: +slideDur.toFixed(2) },
  };
}
