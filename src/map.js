import * as THREE from 'three';
import { buildXmas, XC, XR } from './xmas.js';
import { buildCircus } from './circus.js';
import { buildShip } from './ship.js';

export const TILE = 9;
export const FILES = [
  'models/map_crossroads.glb',
  'models/map_plaza.glb',
  'models/map_grass.glb',
  'models/map_noodle.glb',
  'models/map_bench.glb',
  'models/map_fence.glb',
  'models/map_taxi.glb',
  'models/map_van.glb',
  'models/map_police.glb',
];

const I0 = -4, I1 = 4;
const SIDE = TILE * 0.26;
const ROAD = TILE - SIDE * 2;
const HALF = (I1 + 0.5) * TILE; // 40.5, outer edge of the fence / outer road
export const BOUNDS = { minX: -HALF + 0.15, maxX: HALF - 0.15, minZ: -HALF + 0.15, maxZ: HALF - 0.15 };
// Kept as half-extent so older main.js that imported ARENA does not break.
export const ARENA = HALF;

const obstacles = []; // { cx, cz, hx, hz, cos, sin, top }
// Walkable solids (Circus map): flat decks/steps and ramps. A surface blocks like a wall unless its height at the
// contact point is within STEP of the walker's feet, so ramps, stairs and low steps can be walked up.
// { cx, cz, hx, hz, cos, sin, y0, y1, ramp, top, grp, next }  ramp: height runs y0 (local -z) -> y1 (local +z)
const surfaces = [];
const solids = [];   // flat surfaces, also used for line-of-sight / bullets (ramps are open underneath for sight)
const climbs = [];   // { feet: [{x,z}], id }
export const STEP = 0.55;
function addSurface(cx, cz, hx, hz, rot, y0, y1, o = {}) {
  const s = { cx, cz, hx, hz, cos: Math.cos(rot), sin: Math.sin(rot), y0, y1: y1 == null ? y0 : y1, ramp: y1 != null && y1 !== y0, grp: o.grp ?? -1, next: o.next || null, idx: surfaces.length };
  s.top = Math.max(s.y0, s.y1);
  surfaces.push(s); if (!s.ramp) solids.push(s);
  return s;
}
function addClimb(feet) { climbs.push({ id: climbs.length, feet }); return climbs.length - 1; }
function surfH(s, lz) { return s.ramp ? s.y0 + (Math.max(-s.hz, Math.min(s.hz, lz)) + s.hz) / (2 * s.hz) * (s.y1 - s.y0) : s.y1; }
function surfAt(x, z, y, tol) {
  // highest surface under (x,z) whose top is reachable from height y (within STEP), or null
  let best = null, bh = -1;
  for (const s of surfaces) {
    const dx = x - s.cx, dz = z - s.cz;
    const lx = dx * s.cos - dz * s.sin, lz = dx * s.sin + dz * s.cos;
    if (lx < -s.hx || lx > s.hx || lz < -s.hz || lz > s.hz) continue;
    const h = surfH(s, lz);
    if (h <= y + (tol ?? STEP) && h > bh) { bh = h; best = s; }
  }
  return best ? { s: best, h: bh } : null;
}
export function groundAt(x, z, y = 0) { if (!surfaces.length) return 0; const r = surfAt(x, z, y); return r ? Math.max(0, r.h) : 0; }
/** Per-frame vertical settle for a walker: step up onto surfaces, fall off edges with gravity. */
export function settle(obj, dt) {
  if (!surfaces.length) { if (obj.userData._vy) obj.userData._vy = 0; return 0; }
  const p = obj.position, g = groundAt(p.x, p.z, p.y);
  if (p.y <= g + 0.001) { p.y = g; obj.userData._vy = 0; }
  else {
    const vy = (obj.userData._vy || 0) - 24 * dt; obj.userData._vy = vy;
    p.y += vy * dt; if (p.y < g) { p.y = g; obj.userData._vy = 0; }
  }
  return g;
}
export function hasSurfaces() { return surfaces.length > 0; }
/** Where a ground walker should head to reach a target standing on raised ground (or null = go straight). */
export function climbGoal(ex, ez, ey, tx, tz, ty) {
  if (!surfaces.length || ty < 0.6 || ey > ty - 0.3) return null;
  const tS = surfAt(tx, tz, ty, 0.3); if (!tS || tS.s.grp < 0) return null;
  const g = tS.s.grp;
  const eS = surfAt(ex, ez, ey, 0.3);
  if (eS && eS.s.grp === g) {
    const nx = eS.s.next;
    if (nx) { // follow the stair/ramp chain upward; near a waypoint, look one link ahead
      if (Math.hypot(nx.x - ex, nx.z - ez) > 1.1) return nx;
      const at = surfAt(nx.x, nx.z, ey + 0.6, 0.9);
      if (!at || at.s === eS.s) return null;
      return at.s.next || null;
    }
    return null;                      // same structure, stepped: walk straight at the target
  }
  const c = climbs[g]; if (!c) return null;
  let best = null, bd = 1e9;
  for (const f of c.feet) { const d = Math.hypot(f.x - ex, f.z - ez); if (d < bd) { bd = d; best = f; } }
  return best;
}
const circle = { on: false, x: 0, z: 0, r: 0 }; // round dome bound (Christmas map)
let mapTicker = null;
let mapRides = null; // Circus Part B: coaster + water slide controller (null on other maps)
export function rideStep(dt, p, ctx) { return mapRides ? mapRides.update(dt, p, ctx) : null; }
export function rideActive() { return !!(mapRides && mapRides.active()); }
export function rideHud(p) { return mapRides ? mapRides.hud(p) : null; }
export function rideVel() { return mapRides && mapRides.active() ? mapRides.vel() : null; }
export function rideReset() { if (mapRides) mapRides.reset(); }
let mapEnvDef = null;
let playerSpawnPt = { x: 0, z: 0 };
function addRound(x, z, r, top = 8) { addObstacle(x, z, r * 0.9, r * 0.9, 0, top); addObstacle(x, z, r * 0.9, r * 0.9, Math.PI / 4, top); }
const spawns = [];
const cars = [];
const _box = new THREE.Box3();
const _size = new THREE.Vector3();
const _down = new THREE.Vector3(0, -1, 0);
const _ray = new THREE.Raycaster();
_ray.far = 80;
const _m4 = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3();
const _eul = new THREE.Euler();

function addObstacle(cx, cz, hx, hz, rot = 0, top = 8, bottom) {
  obstacles.push({
    bottom: bottom ?? null,
    cx, cz,
    hx: Math.max(0.15, hx),
    hz: Math.max(0.15, hz),
    cos: Math.cos(rot),
    sin: Math.sin(rot),
    top,
  });
}

function fromBBox(obj, pad = 0.92, top) {
  // Half-extents in the object's local XZ (unrotated), then collide with rotation.y.
  // Using a world AABB plus rotation.y would double-apply 90° turns.
  const rotY = obj.rotation.y;
  obj.rotation.y = 0;
  obj.updateMatrixWorld(true);
  _box.setFromObject(obj);
  const hx = (_box.max.x - _box.min.x) * 0.5 * pad;
  const hz = (_box.max.z - _box.min.z) * 0.5 * pad;
  const topY = top ?? Math.max(0.6, _box.max.y);
  obj.rotation.y = rotY;
  obj.updateMatrixWorld(true);
  addObstacle(obj.position.x, obj.position.z, hx, hz, rotY, topY);
}

export function resolvePos(x, z, r, y = 0) {
  for (let n = 0; n < 4; n++) {
    let pushed = false;
    for (const s of surfaces) {
      const dx = x - s.cx, dz = z - s.cz;
      const lx =  dx * s.cos - dz * s.sin;
      const lz =  dx * s.sin + dz * s.cos;
      if (lx < -s.hx - r || lx > s.hx + r || lz < -s.hz - r || lz > s.hz + r) continue;
      const qx = Math.max(-s.hx, Math.min(s.hx, lx));
      const qz = Math.max(-s.hz, Math.min(s.hz, lz));
      if (surfH(s, qz) <= y + STEP) continue;
      const ex = lx - qx, ez = lz - qz, d = Math.hypot(ex, ez);
      let nx, nz, push;
      if (d < 1e-6) {
        const gapX = s.hx - Math.abs(lx), gapZ = s.hz - Math.abs(lz);
        if (gapX < gapZ) { nx = lx >= 0 ? 1 : -1; nz = 0; push = gapX + r; }
        else { nx = 0; nz = lz >= 0 ? 1 : -1; push = gapZ + r; }
      } else if (d < r) { nx = ex / d; nz = ez / d; push = r - d; }
      else continue;
      x += (nx * s.cos + nz * s.sin) * push;
      z += (-nx * s.sin + nz * s.cos) * push;
      pushed = true;
    }
    for (const o of obstacles) {
      if (o.bottom != null && y + 1.0 < o.bottom) continue; // raised rail: only for walkers up on that level
      const dx = x - o.cx, dz = z - o.cz;
      const lx =  dx * o.cos - dz * o.sin;
      const lz =  dx * o.sin + dz * o.cos;
      const qx = Math.max(-o.hx, Math.min(o.hx, lx));
      const qz = Math.max(-o.hz, Math.min(o.hz, lz));
      const ex = lx - qx, ez = lz - qz, d = Math.hypot(ex, ez);
      let nx, nz, push;
      if (d < 1e-6) {
        const gapX = o.hx - Math.abs(lx), gapZ = o.hz - Math.abs(lz);
        if (gapX < gapZ) { nx = lx >= 0 ? 1 : -1; nz = 0; push = gapX + r; }
        else { nx = 0; nz = lz >= 0 ? 1 : -1; push = gapZ + r; }
      } else if (d < r) {
        nx = ex / d; nz = ez / d; push = r - d;
      } else continue;
      x += (nx * o.cos + nz * o.sin) * push;
      z += (-nx * o.sin + nz * o.cos) * push;
      pushed = true;
    }
    if (!pushed) break;
  }
  if (circle.on) {
    const dx = x - circle.x, dz = z - circle.z, d = Math.hypot(dx, dz), lim = circle.r - r;
    if (d > lim) { x = circle.x + (dx / d) * lim; z = circle.z + (dz / d) * lim; }
  } else {
    x = Math.max(BOUNDS.minX + r, Math.min(BOUNDS.maxX - r, x));
    z = Math.max(BOUNDS.minZ + r, Math.min(BOUNDS.maxZ - r, z));
  }
  return { x, z };
}

export function constrain(obj, r) {
  const p = resolvePos(obj.position.x, obj.position.z, r, obj.position.y);
  obj.position.x = p.x; obj.position.z = p.z;
}

/** First hit of an XZ segment against map colliders. t in [0,1]. */
export function segmentHit(ax, az, bx, bz, y = 0.9, ySolid) {
  const dx = bx - ax, dz = bz - az;
  let bestT = 1.0001, hit = null;
  const ys = ySolid ?? y;
  for (const o of (solids.length ? obstacles.concat(solids) : obstacles)) {
    if ((o.y1 != null ? ys : y) > o.top + 0.05) continue;
    if (o.bottom != null && y < o.bottom - 0.1) continue;
    const lx = (ax - o.cx) * o.cos - (az - o.cz) * o.sin;
    const lz = (ax - o.cx) * o.sin + (az - o.cz) * o.cos;
    const dxl =  dx * o.cos - dz * o.sin;
    const dzl =  dx * o.sin + dz * o.cos;
    let tmin = 0, tmax = 1, hitAxis = 0, hitSign = 1;
    // X slabs
    if (Math.abs(dxl) < 1e-9) {
      if (lx < -o.hx || lx > o.hx) continue;
    } else {
      let t1 = (-o.hx - lx) / dxl, t2 = (o.hx - lx) / dxl, s1 = -1, s2 = 1;
      if (t1 > t2) { const t = t1; t1 = t2; t2 = t; s1 = 1; s2 = -1; }
      if (t1 > tmin) { tmin = t1; hitAxis = 0; hitSign = s1; }
      tmax = Math.min(tmax, t2);
      if (tmin > tmax) continue;
    }
    // Z slabs
    if (Math.abs(dzl) < 1e-9) {
      if (lz < -o.hz || lz > o.hz) continue;
    } else {
      let t1 = (-o.hz - lz) / dzl, t2 = (o.hz - lz) / dzl, s1 = -1, s2 = 1;
      if (t1 > t2) { const t = t1; t1 = t2; t2 = t; s1 = 1; s2 = -1; }
      if (t1 > tmin) { tmin = t1; hitAxis = 1; hitSign = s1; }
      tmax = Math.min(tmax, t2);
      if (tmin > tmax) continue;
    }
    if (tmin < bestT && tmin >= 0 && tmin <= 1) {
      bestT = tmin;
      const nlx = hitAxis === 0 ? hitSign : 0;
      const nlz = hitAxis === 1 ? hitSign : 0;
      hit = {
        t: tmin,
        x: ax + dx * tmin,
        z: az + dz * tmin,
        nx: nlx * o.cos + nlz * o.sin,
        nz: -nlx * o.sin + nlz * o.cos,
      };
    }
  }
  return hit;
}

export function blockedBetween(ax, az, bx, bz, y = 0.9) {
  const h = segmentHit(ax, az, bx, bz, y);
  return !!(h && h.t < 0.98);
}

export function spawnEnemyPos(px, pz, minDist = 11) {
  const ready = [];
  for (const s of spawns) {
    if (Math.hypot(s.x - px, s.z - pz) >= minDist) ready.push(s);
  }
  const pool = ready.length ? ready : (spawns.length ? spawns : null);
  if (pool) {
    const s = pool[(Math.random() * pool.length) | 0];
    return resolvePos(s.x + (Math.random() - 0.5) * 0.8, s.z + (Math.random() - 0.5) * 0.8, 0.6);
  }
  return resolvePos(px + 12, pz, 0.6);
}

/** Pick a valid ground point on a ring around the player (default 14–26). */
export function spawnAroundPlayer(px, pz, minR = 14, maxR = 26, r = 0.65) {
  let best = null, bestScore = -Infinity;
  for (let i = 0; i < 32; i++) {
    const ang = Math.random() * Math.PI * 2;
    const rad = minR + Math.random() * (maxR - minR);
    const x = px + Math.cos(ang) * rad, z = pz + Math.sin(ang) * rad;
    const p = resolvePos(x, z, r);
    const d = Math.hypot(p.x - px, p.z - pz);
    if (d < minR - 2.5 || d > maxR + 4) continue;
    if (Math.hypot(p.x - x, p.z - z) > 2.4) continue;
    const blocked = blockedBetween(px, pz, p.x, p.z, 1.0);
    const score = (blocked ? 0 : 6) + (d >= minR && d <= maxR ? 2 : 0) + Math.random();
    if (score > bestScore) { bestScore = score; best = p; }
  }
  return best || spawnEnemyPos(px, pz, minR);
}

/** Steering direction toward a target that slides around blockers instead of hugging them. */
export function steerSeek(x, z, tx, tz, look = 2.5, y0 = 0) {
  let dx = tx - x, dz = tz - z, d = Math.hypot(dx, dz) || 1;
  dx /= d; dz /= d;
  // raised-ground maps: don't steer around walls that lie beyond the target, and treat solids you can
  // walk onto (via a stair/ramp, up to ~1.6 m above) as open
  const ysol = surfaces.length ? y0 + 1.6 : undefined;
  if (surfaces.length) look = Math.min(look, d + 0.3);
  const hit = segmentHit(x, z, x + dx * look, z + dz * look, y0 + 0.9, ysol);
  if (!hit) return { x: dx, z: dz };
  const options = [];
  const wx = -hit.nz, wz = hit.nx;
  for (const sign of [1, -1]) {
    const sx = wx * sign, sz = wz * sign;
    if (!segmentHit(x, z, x + sx * look, z + sz * look, y0 + 0.9, ysol))
      options.push({ x: sx, z: sz, pref: dx * sx + dz * sz + 0.15 });
  }
  for (const ang of [0.6, -0.6, 1.15, -1.15, 1.7, -1.7]) {
    const c = Math.cos(ang), s = Math.sin(ang);
    const sx = dx * c - dz * s, sz = dx * s + dz * c;
    if (!segmentHit(x, z, x + sx * look, z + sz * look, y0 + 0.9, ysol))
      options.push({ x: sx, z: sz, pref: 1 - Math.abs(ang) * 0.28 });
  }
  options.sort((a, b) => b.pref - a.pref);
  if (options.length) return { x: options[0].x, z: options[0].z };
  return { x: hit.nx, z: hit.nz };
}

function sitBottom(obj) {
  obj.updateMatrixWorld(true);
  _box.setFromObject(obj);
  obj.position.y -= _box.min.y;
}

function sitSurface(obj, samples) {
  obj.updateMatrixWorld(true);
  _box.setFromObject(obj);
  const ys = [];
  const origin = new THREE.Vector3();
  for (const [ox, oz] of (samples || [[0, 0], [TILE * 0.12, 0], [-TILE * 0.12, 0], [0, TILE * 0.12], [0, -TILE * 0.12]])) {
    origin.set(obj.position.x + ox, _box.max.y + 4, obj.position.z + oz);
    _ray.set(origin, _down);
    const hits = _ray.intersectObject(obj, true);
    if (hits.length) ys.push(hits[0].point.y);
  }
  if (!ys.length) { sitBottom(obj); return; }
  ys.sort((a, b) => a - b);
  obj.position.y -= ys[(ys.length * 0.4) | 0];
}

function prepProto(gltf, { height, length, width } = {}) {
  const root = gltf.scene;
  root.updateMatrixWorld(true);
  _box.setFromObject(root);
  const c = _box.getCenter(new THREE.Vector3());
  root.position.sub(c);
  root.updateMatrixWorld(true);
  _box.setFromObject(root);
  _box.getSize(_size);
  let s = 1;
  if (height) s = height / Math.max(_size.y, 0.001);
  else if (length) s = length / Math.max(_size.x, _size.z, 0.001);
  else if (width) s = width / Math.max(_size.x, _size.z, 0.001);
  root.scale.multiplyScalar(s);
  root.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = o.receiveShadow = false;
    o.frustumCulled = true;
    if (o.material) {
      o.material.side = THREE.FrontSide;
      o.material.metalness = o.material.metalness ?? 0;
      o.material.roughness = Math.min(o.material.roughness ?? 1, 0.95);
    }
  });
  root.updateMatrixWorld(true);
  return root;
}

function cloneTint(proto, hex) {
  const o = proto.clone(true);
  if (hex && hex !== 0xffffff) {
    const c = new THREE.Color(hex);
    o.traverse((m) => {
      if (!m.isMesh || !m.material) return;
      m.material = m.material.clone();
      m.material.color.multiply(c);
    });
  }
  return o;
}

function canvasTex(draw, size = 256, rx = 1, rz = 1) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, rz);
  t.anisotropy = 2;
  t.needsUpdate = true;
  return t;
}

function isStreet(ix, iz) {
  return (ix % 2 === 0) || (iz % 2 === 0);
}
function isIntersection(ix, iz) {
  return (ix % 2 === 0) && (iz % 2 === 0);
}
function isPark(ix, iz) { return ix === -3 && iz === -3; }
function isPlaza(ix, iz) { return ix === 3 && iz === 3; }

function faceTowardStreet(ix, iz) {
  const dirs = [
    { dix: 1, diz: 0, rot: Math.PI / 2 },
    { dix: -1, diz: 0, rot: -Math.PI / 2 },
    { dix: 0, diz: 1, rot: 0 },
    { dix: 0, diz: -1, rot: Math.PI },
  ];
  let best = dirs[0], bestScore = -1e9;
  for (const d of dirs) {
    if (!isStreet(ix + d.dix, iz + d.diz)) continue;
    const nix = ix + d.dix, niz = iz + d.diz;
    const central = (nix === 0 || niz === 0) ? 8 : 0;
    const score = central - (Math.abs(ix) + Math.abs(iz)) * 0.1;
    if (score > bestScore) { bestScore = score; best = d; }
  }
  return best;
}

function makeStreetMats() {
  const asphalt = new THREE.MeshLambertMaterial({
    map: canvasTex((g, n) => {
      g.fillStyle = '#3a3d42'; g.fillRect(0, 0, n, n);
      for (let i = 0; i < 120; i++) {
        g.fillStyle = i % 2 ? '#34373c' : '#41454b';
        g.fillRect(Math.random() * n, Math.random() * n, 4 + Math.random() * 10, 2);
      }
    }, 128, 2, 4),
  });
  const walk = new THREE.MeshLambertMaterial({
    map: canvasTex((g, n) => {
      g.fillStyle = '#8a8680'; g.fillRect(0, 0, n, n);
      g.strokeStyle = '#7a766f'; g.lineWidth = 2;
      for (let i = 0; i < n; i += 32) {
        g.beginPath(); g.moveTo(i, 0); g.lineTo(i, n); g.stroke();
        g.beginPath(); g.moveTo(0, i); g.lineTo(n, i); g.stroke();
      }
    }, 128, 1, 4),
  });
  const curb = new THREE.MeshLambertMaterial({ color: 0x9a968e });
  const paint = new THREE.MeshBasicMaterial({ color: 0xd6b23a });
  const lot = new THREE.MeshLambertMaterial({
    map: canvasTex((g, n) => {
      g.fillStyle = '#4a433c'; g.fillRect(0, 0, n, n);
      g.strokeStyle = '#3e3832'; g.lineWidth = 2;
      for (let i = 0; i < n; i += 32) {
        g.beginPath(); g.moveTo(i, 0); g.lineTo(i, n); g.stroke();
        g.beginPath(); g.moveTo(0, i); g.lineTo(n, i); g.stroke();
      }
      for (let i = 0; i < 30; i++) {
        g.fillStyle = i % 2 ? '#524940' : '#433c36';
        g.fillRect(Math.random() * n, Math.random() * n, 6, 6);
      }
    }, 128, 2, 2),
  });
  const outside = new THREE.MeshLambertMaterial({
    map: canvasTex((g, n) => {
      g.fillStyle = '#3a522f'; g.fillRect(0, 0, n, n);
      const img = g.getImageData(0, 0, n, n), d = img.data;
      for (let i = 0; i < d.length; i += 4) {
        const nse = (Math.random() - 0.5) * 16;
        d[i] = Math.max(0, Math.min(255, 58 + nse));
        d[i + 1] = Math.max(0, Math.min(255, 82 + nse));
        d[i + 2] = Math.max(0, Math.min(255, 47 + nse));
      }
      g.putImageData(img, 0, 0);
    }, 64, 3, 3),
  });
  return { asphalt, walk, curb, paint, lot, outside };
}

function makeStreetTile(mats, alongZ) {
  const g = new THREE.Group();
  const y = 0.012;
  const road = new THREE.Mesh(new THREE.PlaneGeometry(ROAD, TILE), mats.asphalt);
  road.rotation.x = -Math.PI / 2; road.position.y = y; g.add(road);
  const swL = new THREE.Mesh(new THREE.PlaneGeometry(SIDE, TILE), mats.walk);
  swL.rotation.x = -Math.PI / 2; swL.position.set(-(ROAD + SIDE) / 2, y + 0.004, 0); g.add(swL);
  const swR = swL.clone(); swR.position.x *= -1; g.add(swR);
  const curbL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, TILE), mats.curb);
  curbL.position.set(-ROAD / 2, 0.06, 0); g.add(curbL);
  const curbR = curbL.clone(); curbR.position.x *= -1; g.add(curbR);
  const dash = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 1.1), mats.paint);
  dash.rotation.x = -Math.PI / 2; dash.position.y = y + 0.008;
  for (let z = -TILE / 2 + 1.1; z < TILE / 2 - 0.6; z += 2.2) {
    const d = dash.clone(); d.position.z = z; g.add(d);
  }
  if (!alongZ) g.rotation.y = Math.PI / 2;
  return g;
}

function drawBrick(g, n, pal) {
  g.fillStyle = pal.mortar; g.fillRect(0, 0, n, n);
  const bh = 10, bw = 22;
  for (let y = 0, row = 0; y < n; y += bh, row++) {
    const off = (row % 2) * (bw / 2);
    for (let x = -bw; x < n; x += bw) {
      const j = (Math.sin(x * 12.3 + y * 7.1) * 0.5 + 0.5);
      g.fillStyle = j > 0.66 ? pal.brickA : j > 0.33 ? pal.brickB : pal.brickC;
      g.fillRect(x + off + 1, y + 1, bw - 2, bh - 2);
    }
  }
}

function drawFacade(pal, stories) {
  return canvasTex((g, n) => {
    drawBrick(g, n, pal);
    const floors = stories;
    const winW = 28, winH = 36;
    const gapX = 18, top = 28;
    const floorH = (n - top - 16) / floors;
    for (let f = 0; f < floors; f++) {
      const y = top + f * floorH + 10;
      for (let x = 16; x < n - 16; x += winW + gapX) {
        g.fillStyle = '#2a2420';
        g.fillRect(x - 2, y - 2, winW + 4, winH + 4);
        const lit = ((x + f * 17) % 5) !== 0;
        g.fillStyle = lit ? pal.window : '#1a1814';
        g.fillRect(x, y, winW, winH);
        if (lit) {
          g.fillStyle = 'rgba(255,220,140,.35)';
          g.fillRect(x, y, winW, 8);
        }
        g.strokeStyle = '#3a332c'; g.lineWidth = 2;
        g.beginPath(); g.moveTo(x + winW / 2, y); g.lineTo(x + winW / 2, y + winH); g.stroke();
        g.beginPath(); g.moveTo(x, y + winH / 2); g.lineTo(x + winW, y + winH / 2); g.stroke();
      }
    }
    // shopfront band
    g.fillStyle = pal.base; g.fillRect(0, n - 54, n, 54);
    g.fillStyle = pal.window;
    for (let x = 12; x < n - 12; x += 50) g.fillRect(x, n - 46, 40, 32);
    g.fillStyle = '#2a2420';
    g.fillRect(n / 2 - 14, n - 50, 28, 46);
  }, 256, 1, 1);
}

function makeProcBuilding(variant, width) {
  const palettes = [
    { brickA: '#8a3a32', brickB: '#7a322c', brickC: '#9a4a40', mortar: '#6a4a42', window: '#ffc878', base: '#5a2c28', awning: '#2f6b55', neon: 0xffc83d },
    { brickA: '#6a3030', brickB: '#5a2828', brickC: '#7a3c3c', mortar: '#4a3030', window: '#ffd59a', base: '#3a2020', awning: '#1e5a62', neon: 0x3ee6c4 },
    { brickA: '#a07952', brickB: '#8c6844', brickC: '#b08960', mortar: '#6e5840', window: '#ffe0a0', base: '#5a4430', awning: '#8a2a28', neon: 0xff6a4a },
    { brickA: '#6a5a52', brickB: '#5a4c46', brickC: '#7a6a62', mortar: '#4a403c', window: '#e8d8a8', base: '#3a3430', awning: '#2f6b55', neon: 0xff4fd8 },
    { brickA: '#8a5a4a', brickB: '#7a4c40', brickC: '#9a6a58', mortar: '#5a4038', window: '#ffcc88', base: '#4a3028', awning: '#3a3a4a', neon: 0xffe08a },
  ];
  const pal = palettes[variant % palettes.length];
  const stories = 2 + (variant % 2);
  const w = width ?? (6.4 + (variant % 3) * 0.3);
  const d = width ? 8.2 : 8.2;
  const h = 5.6 + stories * 1.15;
  const g = new THREE.Group();
  const mat = new THREE.MeshLambertMaterial({ map: drawFacade(pal, stories) });
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  body.position.y = h / 2; g.add(body);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 0.15, 0.18, d + 0.15), new THREE.MeshLambertMaterial({ color: 0x4a4540 }));
  roof.position.y = h + 0.05; g.add(roof);
  if (variant % 2 === 0) {
    const ac = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.55, 0.7), new THREE.MeshLambertMaterial({ color: 0x8a8e92 }));
    ac.position.set(w * 0.2, h + 0.4, -d * 0.15); g.add(ac);
  }
  const awn = new THREE.Mesh(new THREE.BoxGeometry(w * 0.92, 0.12, 0.85), new THREE.MeshLambertMaterial({ color: pal.awning }));
  awn.position.set(0, 2.35, d / 2 + 0.3); g.add(awn);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(w * 0.92, 0.04, 0.86), new THREE.MeshLambertMaterial({ color: 0xf2e6d0 }));
  stripe.position.set(0, 2.28, d / 2 + 0.3); g.add(stripe);
  // hanging sign
  const pole = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.9, 0.06), new THREE.MeshLambertMaterial({ color: 0x2a2420 }));
  pole.position.set(-w * 0.35, 3.1, d / 2 + 0.15); g.add(pole);
  const sign = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.85, 0.5), new THREE.MeshLambertMaterial({ color: pal.neon, emissive: pal.neon, emissiveIntensity: 0.35 }));
  sign.position.set(-w * 0.35, 2.7, d / 2 + 0.42); g.add(sign);
  // lanterns
  const lanternMat = new THREE.MeshLambertMaterial({ color: 0xc42a22, emissive: 0x5a1008, emissiveIntensity: 0.4 });
  for (const side of [1, -1]) {
    for (const lx of [-w * 0.28, w * 0.28]) {
      const lan = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), lanternMat);
      lan.position.set(lx, 2.05, side * (d / 2 + 0.28)); g.add(lan);
    }
  }
  const backAwn = awn.clone(); backAwn.position.z *= -1; g.add(backAwn);
  const backStripe = stripe.clone(); backStripe.position.z *= -1; g.add(backStripe);
  g.userData.depth = d;
  g.userData.width = w;
  g.userData.height = h;
  g.traverse((o) => { if (o.isMesh) { o.castShadow = o.receiveShadow = false; o.frustumCulled = true; } });
  return g;
}

function place(scene, obj, x, z, rot, opts = {}) {
  obj.position.x = x; obj.position.z = z; obj.rotation.y = rot;
  scene.add(obj);
  if (opts.surface) sitSurface(obj);
  else sitBottom(obj);
  if (opts.collide) fromBBox(obj, opts.collidePad ?? 0.9, opts.top);
  return obj;
}

async function loadCityMap(loadFn, scene) {
  Object.assign(BOUNDS, { minX: -HALF + 0.15, maxX: HALF - 0.15, minZ: -HALF + 0.15, maxZ: HALF - 0.15 });
  mapEnvDef = null; playerSpawnPt = { x: 0, z: 0 };
  obstacles.length = 0;
  spawns.length = 0;
  cars.length = 0;
  let results;
  try {
    results = await Promise.all(FILES.map((f) => loadFn(f)));
  } catch (err) {
    console.warn('map load failed', err);
    return false;
  }
  const by = {};
  FILES.forEach((f, i) => { by[f.split('/').pop().replace('.glb', '')] = results[i]; });

  const cross = prepProto(by.map_crossroads, { width: TILE });
  const plaza = prepProto(by.map_plaza, { width: TILE * 1.015 });
  const grass = prepProto(by.map_grass, { width: TILE * 1.015 });
  const noodle = prepProto(by.map_noodle, { height: 7.1 });
  const bench = prepProto(by.map_bench, { length: 1.85 });
  const fence = prepProto(by.map_fence, { height: 1.25 });
  const taxi = prepProto(by.map_taxi, { length: 4.4 });
  const van = prepProto(by.map_van, { length: 5.2 });
  const police = prepProto(by.map_police, { length: 4.5 });
  noodle.updateMatrixWorld(true); _box.setFromObject(noodle); _box.getSize(_size);
  const noodleDepth = _size.z, noodleWidth = _size.x;

  const mats = makeStreetMats();
  const T = TILE;

  // Far exterior — grass, never the grey default floor
  const outside = new THREE.Mesh(new THREE.PlaneGeometry(220, 220), mats.outside);
  outside.rotation.x = -Math.PI / 2; outside.position.y = -0.03; scene.add(outside);

  const noodleTints = [0xffffff, 0xffd4b4, 0xffe08a, 0xffc0c8, 0xe8f0ff, 0xffe8d0];
  let noodleI = 0, procI = 0;

  for (let iz = I0; iz <= I1; iz++) {
    for (let ix = I0; ix <= I1; ix++) {
      const x = ix * T, z = iz * T;
      if (isIntersection(ix, iz)) {
        place(scene, cross.clone(true), x, z, 0, { surface: true });
        continue;
      }
      if (isStreet(ix, iz)) {
        const alongZ = (ix === I0 || ix === 0 || ix === I1);
        const seg = makeStreetTile(mats, alongZ);
        seg.position.set(x, 0, z);
        scene.add(seg);
        continue;
      }
      if (isPark(ix, iz)) {
        place(scene, grass.clone(true), x, z, 0, { surface: true });
        continue;
      }
      if (isPlaza(ix, iz)) {
        place(scene, plaza.clone(true), x, z, 0, { surface: true });
        continue;
      }
      // Building lot: stone pad + a shop facing the nearest street
      const pad = new THREE.Mesh(new THREE.PlaneGeometry(T * 1.01, T * 1.01), mats.lot);
      pad.rotation.x = -Math.PI / 2; pad.position.set(x, 0.01, z); scene.add(pad);

      const face = faceTowardStreet(ix, iz);
      const ax = -face.diz, az = face.dix; // along the frontage
      const useNoodle = ((ix * 3 + iz * 5 + 11) % 5 === 0) && noodleI < 10;
      function putShop(obj, depth, along = 0) {
        const inset = T / 2 - depth / 2 - 0.12;
        const px = x + face.dix * inset + ax * along;
        const pz = z + face.diz * inset + az * along;
        place(scene, obj, px, pz, face.rot, { collide: true, collidePad: 1.02, top: 9 });
      }
      function fillRear(frontDepth, halfW) {
        const remain = T - frontDepth - 0.35;
        if (remain < 1.2) return;
        const h = 6.2;
        const bw = Math.min(T * 0.9, halfW * 2 + 0.4);
        const g = new THREE.Group();
        const body = new THREE.Mesh(new THREE.BoxGeometry(bw, h, remain), new THREE.MeshLambertMaterial({ color: 0x7a4a42 }));
        body.position.y = h / 2; g.add(body);
        const roof = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.12, 0.16, remain + 0.12), new THREE.MeshLambertMaterial({ color: 0x4a4540 }));
        roof.position.y = h + 0.05; g.add(roof);
        const inset = T / 2 - remain / 2 - 0.08;
        place(scene, g, x - face.dix * inset, z - face.diz * inset, face.rot, { collide: true, collidePad: 1.0, top: 9 });
      }
      if (useNoodle) {
        const obj = cloneTint(noodle, noodleTints[noodleI++ % noodleTints.length]);
        putShop(obj, noodleDepth, 0);
        if (noodleWidth < T * 0.72) {
          const mate = makeProcBuilding(procI++, 3.6);
          const along = (noodleWidth / 2 + mate.userData.width / 2 + 0.18);
          if (along + mate.userData.width / 2 < T / 2 - 0.12) putShop(mate, mate.userData.depth, along);
        }
        fillRear(noodleDepth, Math.max(noodleWidth, 4) * 0.5);
      } else {
        const left = makeProcBuilding(procI++, 4.15);
        const right = makeProcBuilding(procI++, 4.15);
        const gap = 0.08;
        const along = left.userData.width / 2 + gap / 2;
        putShop(left, left.userData.depth, -along);
        putShop(right, right.userData.depth, along);
      }
    }
  }

  // Park benches in the SW park block
  const pkx = -3 * T, pkz = -3 * T;
  place(scene, bench.clone(true), pkx - 2.2, pkz + 1.4, Math.PI * 0.08, { collide: true, collidePad: 0.85, top: 0.7 });
  place(scene, bench.clone(true), pkx + 2.0, pkz + 1.8, -Math.PI * 0.5, { collide: true, collidePad: 0.85, top: 0.7 });
  place(scene, bench.clone(true), pkx - 1.8, pkz - 2.4, Math.PI * 0.5, { collide: true, collidePad: 0.85, top: 0.7 });
  place(scene, bench.clone(true), pkx + 2.2, pkz - 2.0, 0, { collide: true, collidePad: 0.85, top: 0.7 });

  // Perimeter fence just outside the ring road (movement bound)
  sitBottom(fence);
  fence.updateMatrixWorld(true);
  _box.setFromObject(fence);
  const fLen = Math.max(_box.max.x - _box.min.x, _box.max.z - _box.min.z, 0.8);
  const fMesh = (() => {
    let m = null;
    fence.traverse((o) => { if (o.isMesh && !m) m = o; });
    return m;
  })();
  const sides = [
    { x1: -HALF, z1: -HALF, x2: HALF, z2: -HALF },
    { x1: HALF, z1: -HALF, x2: HALF, z2: HALF },
    { x1: HALF, z1: HALF, x2: -HALF, z2: HALF },
    { x1: -HALF, z1: HALF, x2: -HALF, z2: -HALF },
  ];
  const placements = [];
  for (const s of sides) {
    const dx = s.x2 - s.x1, dz = s.z2 - s.z1;
    const len = Math.hypot(dx, dz);
    const rotY = Math.atan2(-dz, dx);
    const n = Math.max(1, Math.round(len / Math.max(0.6, fLen * 0.92)));
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      placements.push({ x: s.x1 + dx * t, z: s.z1 + dz * t, rot: rotY });
    }
  }
  // Solid wall colliders along each side so gaps between posts never leak
  addObstacle(0, -HALF, HALF + 0.2, 0.22, 0, 1.35);
  addObstacle(0,  HALF, HALF + 0.2, 0.22, 0, 1.35);
  addObstacle( HALF, 0, 0.22, HALF + 0.2, 0, 1.35);
  addObstacle(-HALF, 0, 0.22, HALF + 0.2, 0, 1.35);
  if (fMesh) {
    const inst = new THREE.InstancedMesh(fMesh.geometry, fMesh.material, placements.length);
    inst.frustumCulled = false;
    inst.castShadow = inst.receiveShadow = false;
    const fy = fence.position.y;
    for (let i = 0; i < placements.length; i++) {
      const pl = placements[i];
      fence.position.set(pl.x, fy, pl.z);
      fence.rotation.y = pl.rot;
      fence.updateMatrixWorld(true);
      inst.setMatrixAt(i, fMesh.matrixWorld);
    }
    inst.instanceMatrix.needsUpdate = true;
    scene.add(inst);
  } else {
    for (const pl of placements) {
      place(scene, fence.clone(true), pl.x, pl.z, pl.rot, { collide: true, collidePad: 0.7, top: 1.35 });
    }
  }

  // Parked cars on street sides, clear of intersections
  function parkCar(proto, x, z, rot, top) {
    const o = place(scene, proto.clone(true), x, z, rot, { collide: true, collidePad: 0.9, top });
    cars.push(o);
  }
  const lane = 1.15;
  // Mid-block curb lanes, clear of intersections and the spawn origin
  parkCar(taxi, 1 * T + 2.2, lane, Math.PI / 2, 1.7);
  parkCar(taxi, -2 * T - 2.0, -lane, -Math.PI / 2, 1.7);
  parkCar(van, -lane, 2 * T + 2.4, Math.PI, 2.2);
  parkCar(van, 3 * T - 2.0, 2 * T + lane, Math.PI / 2, 2.2);
  parkCar(police, -1 * T - 2.2, -lane, -Math.PI / 2, 1.6);
  parkCar(police, lane, -2 * T - 2.2, 0, 1.6);
  parkCar(taxi, 2 * T + lane, 3 * T - 2.0, 0, 1.7);
  parkCar(police, -3 * T + 2.0, 1 * T - lane, -Math.PI / 2, 1.6);

  // Spawns at mid-block street openings inside the fence, not on the origin
  for (let ix = I0; ix <= I1; ix++) {
    for (let iz = I0; iz <= I1; iz++) {
      if (!isStreet(ix, iz) || isIntersection(ix, iz)) continue;
      const sx = ix * T, sz = iz * T;
      if (Math.hypot(sx, sz) < 16) continue;
      const p = resolvePos(sx, sz, 0.7);
      if (Math.hypot(p.x - sx, p.z - sz) < 2.8) spawns.push(p);
    }
  }

  buildStreetNav();
  window.__map = { ARENA, TILE, BOUNDS, HALF, obstacles, spawns, cars, resolvePos, constrain, spawnEnemyPos, spawnAroundPlayer, steerSeek, segmentHit, blockedBetween, streetPads, navNodes, getNavNodes, nearestNav, navPath, snapToNav, buildStreetNav, currentMapId, MAPS };
  return true;
}

// Mid-street and intersection pads used by Arena pickups and spawns.
export function streetPads() {
  if (currentMapId !== 'city') return navNodes.map((n) => ({ x: n.x, z: n.z }));
  const out = [];
  for (let iz = I0; iz <= I1; iz++) {
    for (let ix = I0; ix <= I1; ix++) {
      if (!isStreet(ix, iz)) continue;
      const sx = ix * TILE, sz = iz * TILE;
      const r = resolvePos(sx, sz, 0.7);
      if (Math.hypot(r.x - sx, r.z - sz) < 2.8) out.push({ x: r.x, z: r.z });
    }
  }
  return out;
}

// Coarse street-network graph for arena (and later friend-mode) pathing.
const navNodes = [];
export function getNavNodes() { return navNodes; }
export function buildStreetNav() {
  navNodes.length = 0;
  const idxOf = Object.create(null);
  const key = (ix, iz) => ix + ',' + iz;
  for (let iz = I0; iz <= I1; iz++) {
    for (let ix = I0; ix <= I1; ix++) {
      if (!isStreet(ix, iz)) continue;
      const sx = ix * TILE, sz = iz * TILE;
      const r = resolvePos(sx, sz, 0.5);
      const x = Math.hypot(r.x - sx, r.z - sz) < 2.8 ? r.x : sx;
      const z = Math.hypot(r.x - sx, r.z - sz) < 2.8 ? r.z : sz;
      idxOf[key(ix, iz)] = navNodes.length;
      navNodes.push({ x, z, ix, iz, links: [] });
    }
  }
  for (const n of navNodes) {
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const j = idxOf[key(n.ix + dx, n.iz + dz)];
      if (j == null || n.links.includes(j)) continue;
      n.links.push(j);
      const o = navNodes[j];
      if (!o.links.includes(navNodes.indexOf(n))) {
        // indexOf each time is ok for ~65 nodes at build
      }
    }
  }
  // ensure undirected
  for (let i = 0; i < navNodes.length; i++) {
    for (const j of navNodes[i].links) {
      if (!navNodes[j].links.includes(i)) navNodes[j].links.push(i);
    }
  }
  return navNodes;
}
export function nearestNav(x, z) {
  let best = 0, bd = 1e9;
  for (let i = 0; i < navNodes.length; i++) {
    const d = (navNodes[i].x - x) * (navNodes[i].x - x) + (navNodes[i].z - z) * (navNodes[i].z - z);
    if (d < bd) { bd = d; best = i; }
  }
  return best;
}
export function snapToNav(x, z) {
  if (!navNodes.length) return { x, z };
  const n = navNodes[nearestNav(x, z)];
  return { x: n.x, z: n.z };
}
export function navPath(ax, az, bx, bz) {
  if (!navNodes.length) return [{ x: bx, z: bz }];
  const s = nearestNav(ax, az), g = nearestNav(bx, bz);
  if (s === g) return [{ x: navNodes[g].x, z: navNodes[g].z, i: g }];
  const N = navNodes.length;
  const open = [s];
  const came = new Int32Array(N).fill(-1);
  const gS = new Float32Array(N).fill(Infinity);
  const fS = new Float32Array(N).fill(Infinity);
  const inOpen = new Uint8Array(N);
  const heur = (i) => Math.hypot(navNodes[i].x - navNodes[g].x, navNodes[i].z - navNodes[g].z);
  gS[s] = 0; fS[s] = heur(s); inOpen[s] = 1;
  while (open.length) {
    let bi = 0;
    for (let i = 1; i < open.length; i++) if (fS[open[i]] < fS[open[bi]]) bi = i;
    const cur = open.splice(bi, 1)[0];
    inOpen[cur] = 0;
    if (cur === g) break;
    for (const nb of navNodes[cur].links) {
      const step = Math.hypot(navNodes[nb].x - navNodes[cur].x, navNodes[nb].z - navNodes[cur].z);
      const tg = gS[cur] + step;
      if (tg + 1e-6 < gS[nb]) {
        came[nb] = cur; gS[nb] = tg; fS[nb] = tg + heur(nb);
        if (!inOpen[nb]) { open.push(nb); inOpen[nb] = 1; }
      }
    }
  }
  if (came[g] === -1 && s !== g) return [{ x: navNodes[g].x, z: navNodes[g].z, i: g }];
  const path = [];
  let c = g, k = 0;
  while (c !== -1 && k++ < N + 2) { path.push({ x: navNodes[c].x, z: navNodes[c].z, i: c }); c = came[c]; }
  path.reverse();
  return path;
}

// Free-space grid graph (used by non-street maps): links only where a body-wide corridor is clear.
function buildGridNav(cx, cz, R, step) {
  navNodes.length = 0;
  const idx = Object.create(null), key = (i, j) => i + ',' + j;
  const n = Math.ceil(R / step);
  for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) {
    const x = cx + i * step, z = cz + j * step;
    if (Math.hypot(x - cx, z - cz) > R) continue;
    const p = resolvePos(x, z, 0.75);
    if (Math.hypot(p.x - x, p.z - z) > 0.05) continue;
    idx[key(i, j)] = navNodes.length;
    navNodes.push({ x, z, ix: i, iz: j, links: [] });
  }
  const clear = (a, b) => {
    const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz) || 1, ox = -dz / d * 0.5, oz = dx / d * 0.5;
    return !segmentHit(a.x, a.z, b.x, b.z, 0.3) && !segmentHit(a.x + ox, a.z + oz, b.x + ox, b.z + oz, 0.3) && !segmentHit(a.x - ox, a.z - oz, b.x - ox, b.z - oz, 0.3);
  };
  navNodes.forEach((a, ai) => {
    for (const [di, dj] of [[1, 0], [0, 1], [1, 1], [1, -1]]) {
      const bi = idx[key(a.ix + di, a.iz + dj)];
      if (bi == null) continue;
      if (clear(a, navNodes[bi])) { a.links.push(bi); navNodes[bi].links.push(ai); }
    }
  });
  // drop isolated islands: keep the largest connected component
  const comp = new Int32Array(navNodes.length).fill(-1); let best = -1, bestN = 0, c = 0;
  for (let s = 0; s < navNodes.length; s++) {
    if (comp[s] !== -1) continue;
    let cnt = 0; const st = [s]; comp[s] = c;
    while (st.length) { const u = st.pop(); cnt++; for (const v of navNodes[u].links) if (comp[v] === -1) { comp[v] = c; st.push(v); } }
    if (cnt > bestN) { bestN = cnt; best = c; } c++;
  }
  const keep = navNodes.map((_, i) => comp[i] === best), remap = new Int32Array(navNodes.length).fill(-1); let k = 0;
  navNodes.forEach((_, i) => { if (keep[i]) remap[i] = k++; });
  const out = navNodes.filter((_, i) => keep[i]).map((nd) => ({ ...nd, links: nd.links.map((l) => remap[l]).filter((l) => l >= 0) }));
  navNodes.length = 0; navNodes.push(...out);
  return navNodes;
}

async function loadXmasMap(loadFn, scene) {
  obstacles.length = 0; spawns.length = 0; cars.length = 0;
  circle.on = true; circle.x = XC.x; circle.z = XC.z; circle.r = XR - 0.7;
  Object.assign(BOUNDS, { minX: XC.x - XR, maxX: XC.x + XR, minZ: XC.z - XR, maxZ: XC.z + XR });
  const built = buildXmas(scene, { addObstacle, addRound });
  mapTicker = built.tick;
  mapEnvDef = { sky: 0x22325e, fogNear: 70, fogFar: 190, hemiSky: 0xdfe9ff, hemiGround: 0x8c9cc4, hemi: 1.95, sun: 1.55, sunColor: 0xfff0dc, exposure: 1.1 };
  playerSpawnPt = { x: XC.x, z: XC.z + 12 };
  buildGridNav(XC.x, XC.z, XR - 2.2, 3.4);
  for (const nd of navNodes) if (Math.hypot(nd.x - XC.x, nd.z - XC.z) > 15) spawns.push({ x: nd.x, z: nd.z });
  window.__map = { ARENA, TILE, BOUNDS, obstacles, spawns, cars, resolvePos, constrain, spawnEnemyPos, spawnAroundPlayer, steerSeek, segmentHit, blockedBetween, streetPads, navNodes, getNavNodes, nearestNav, navPath, snapToNav, currentMapId, MAPS, stats: built.stats };
  return true;
}

async function loadCircusMap(loadFn, scene) {
  obstacles.length = 0; spawns.length = 0; cars.length = 0;
  circle.on = false;
  Object.assign(BOUNDS, { minX: -HALF + 0.15, maxX: HALF - 0.15, minZ: -HALF + 0.15, maxZ: HALF - 0.15 });
  // same outer wall as the City fence line
  addObstacle(0, -HALF, HALF + 0.2, 0.22, 0, 1.35);
  addObstacle(0,  HALF, HALF + 0.2, 0.22, 0, 1.35);
  addObstacle( HALF, 0, 0.22, HALF + 0.2, 0, 1.35);
  addObstacle(-HALF, 0, 0.22, HALF + 0.2, 0, 1.35);
  const built = buildCircus(scene, { addObstacle, addRound, addSurface, addClimb, HALF });
  mapTicker = built.tick; mapRides = built.rides;
  mapEnvDef = built.env;
  playerSpawnPt = { x: 0, z: 0 };
  buildGridNav(0, 0, HALF * 1.45, 3.4);
  // spawns: open ground nodes away from the centre (City spawns stay >= 16 from the origin too)
  navNodes.forEach((nd, i) => { if (Math.hypot(nd.x, nd.z) > 16 && (nd.ix + nd.iz) % 2 === 0) spawns.push({ x: nd.x, z: nd.z }); });
  window.__map = { ARENA, TILE, BOUNDS, HALF, obstacles, surfaces, spawns, cars, resolvePos, constrain, spawnEnemyPos, spawnAroundPlayer, steerSeek, segmentHit, blockedBetween, streetPads, navNodes, getNavNodes, nearestNav, navPath, snapToNav, currentMapId, MAPS, groundAt, climbGoal, stats: built.stats };
  return true;
}

const SHIP_IN = 38.0;
async function loadShipMap(loadFn, scene) {
  obstacles.length = 0; spawns.length = 0; cars.length = 0;
  circle.on = false;
  Object.assign(BOUNDS, { minX: -HALF + 0.15, maxX: HALF - 0.15, minZ: -HALF + 0.15, maxZ: HALF - 0.15 });
  // p36: invisible hull boundary - the play area ends at the inner face of the hull (38.0), not at the outer fence (40.5)
  Object.assign(BOUNDS, { minX: -SHIP_IN, maxX: SHIP_IN, minZ: -SHIP_IN, maxZ: SHIP_IN });
  const built = buildShip(scene, { addObstacle, addRound, addSurface, addClimb, HALF, obstacles });
  mapTicker = built.tick;
  mapEnvDef = built.env;
  playerSpawnPt = { x: built.spawn.x, z: built.spawn.z };
  buildGridNav(0, 0, HALF * 1.45, 3.4);
  navNodes.forEach((nd) => { if (Math.hypot(nd.x - playerSpawnPt.x, nd.z - playerSpawnPt.z) > 14 && (nd.ix + nd.iz) % 2 === 0) spawns.push({ x: nd.x, z: nd.z }); });
  window.__map = { ARENA, TILE, BOUNDS, HALF, obstacles, surfaces, spawns, cars, resolvePos, constrain, spawnEnemyPos, spawnAroundPlayer, steerSeek, segmentHit, blockedBetween, streetPads, navNodes, getNavNodes, nearestNav, navPath, snapToNav, currentMapId, MAPS, stats: built.stats };
  return true;
}

// Map registry so later themes can register without rewriting callers.
export const MAPS = {
  city: { id: 'city', name: 'City', files: FILES, load: loadCityMap },
  xmas: { id: 'xmas', name: 'Christmas Dome', files: [], load: loadXmasMap },
  circus: { id: 'circus', name: 'Circus', files: [], load: loadCircusMap },
  ship: { id: 'ship', name: 'Spaceship', files: [], load: loadShipMap },
};
export let currentMapId = 'city';
export function mapEnv() { return mapEnvDef; }
export function playerSpawn() { return playerSpawnPt; }
export function tickMap(dt, t, cam) { if (mapTicker) mapTicker(dt, t, cam); }
export async function loadMap(loadFn, scene, id) {
  const def = MAPS[id] || MAPS.city;
  // reset shared state and clear the previous map's objects
  for (let i = scene.children.length - 1; i >= 0; i--) scene.remove(scene.children[i]);
  obstacles.length = 0; spawns.length = 0; cars.length = 0; navNodes.length = 0;
  surfaces.length = 0; solids.length = 0; climbs.length = 0;
  circle.on = false; mapTicker = null; mapRides = null;
  Object.assign(BOUNDS, { minX: -HALF + 0.15, maxX: HALF - 0.15, minZ: -HALF + 0.15, maxZ: HALF - 0.15 });
  currentMapId = def.id;
  return def.load(loadFn, scene);
}
