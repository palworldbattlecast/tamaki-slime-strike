// MOUNTS (Wave mode only): Palomino / Barn Horse / Reindeer. Quadruped "purebind" rigs with Running + Walking only.
// The rider is posed on the saddle every frame (hips pinned to the back, legs bent around the barrel).
import * as THREE from 'three';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';

export const MOUNTS = [
  { id: 'palomino', name: 'PALOMINO', file: 'models/mount_palomino.glb', bone: /^spine_03$/, back: 1.15, yaw: 0, hp: 110, speed: 1.6, dr: 0.10, price: 1500, c: '#e3a95c', sub: 'Fast and nimble, but fragile' },
  { id: 'barn', name: 'BARN HORSE', file: 'models/mount_barn.glb', bone: /^spine2$/, back: 1.15, yaw: 0, hp: 260, speed: 1.22, dr: 0.35, price: 2000, c: '#6b3a22', sub: 'A dark bay tank that shrugs off hits' },
  { id: 'reindeer', name: 'REINDEER', file: 'models/mount_reindeer.glb', bone: /^spine_0[34]$/, back: 1.26, yaw: -52 * Math.PI / 180, hp: 180, speed: 1.45, dr: 0.22, price: 2500, c: '#a07a58', sub: 'Balanced, with a little extra speed' },
];
export const MOUNT_BY_ID = Object.fromEntries(MOUNTS.map((m) => [m.id, m]));
export const MOUNT_SCALE = 1.3;
const SEAT_PAD = 0.4;
const STAT_MAX = { hp: 260, speed: 1.6, dr: 0.35 };

export function createMounts(D) {
  const { scene, loadP, getPlayer, getCurChar, blob } = D;
  // p31: mounts are bought in the wave shop for coins, for this run only
  const data = { owned: [], equipped: 'none' };
  // save migration: refund diamonds for mounts bought in the old diamond shop, once
  const refund = (() => {
    let raw = null; try { raw = localStorage.getItem('tamakiMounts'); } catch (e) { return 0; }
    if (raw == null) return 0;
    let d = null; try { d = JSON.parse(raw); } catch (e) {}
    let n = 0;
    if (d && typeof d === 'object' && !d.refunded && Array.isArray(d.owned)) for (const id of new Set(d.owned)) if (MOUNT_BY_ID[id]) n += MOUNT_BY_ID[id].price;
    try { localStorage.setItem('tamakiMounts', JSON.stringify({ refunded: true, refund: n })); } catch (e) {}
    return n;
  })();
  const cache = {}, loading = {};
  // keep the hoof/root bones in place (the clips are authored in place, this just guards against drift)
  function stripDrift(clip) {
    for (const t of clip.tracks) {
      if (!/\.position$/.test(t.name) || !/^(root|hips)\./.test(t.name)) continue;
      const v = t.values, x0 = v[0], z0 = v[2];
      for (let i = 0; i < v.length; i += 3) { v[i] = x0; v[i + 2] = z0; }
    }
  }
  function prep(def, gltf) {
    const root = new THREE.Group(), inner = new THREE.Group();
    const model = gltf.scene; inner.add(model); root.add(inner);
    inner.rotation.y = def.yaw; inner.scale.setScalar(MOUNT_SCALE);
    let bone = null; model.traverse((o) => { if (o.isMesh) { o.frustumCulled = false; o.castShadow = false; } if (o.isBone && !bone && def.bone.test(o.name)) bone = o; });
    const mixer = new THREE.AnimationMixer(model), act = {};
    for (const c of gltf.animations) { stripDrift(c); act[c.name] = mixer.clipAction(c); }
    if (act.Walking) { act.Walking.play(); mixer.update(0); }
    // the rigs sit with their origin near the hips: lift so the hooves stand on the ground
    root.updateMatrixWorld(true); let minY = Infinity; const w = new THREE.Vector3();
    model.traverse((o) => { if (o.isBone && /Toe|Foot/.test(o.name)) { o.getWorldPosition(w); minY = Math.min(minY, w.y); } });
    if (Number.isFinite(minY)) inner.position.y = -minY - 0.03;
    root.updateMatrixWorld(true);
    return { def, root, inner, model, mixer, act, bone, cur: act.Walking || null, gltf };
  }
  function load(id) {
    const def = MOUNT_BY_ID[id]; if (!def) return Promise.resolve(null);
    if (cache[id]) return Promise.resolve(cache[id]);
    if (!loading[id]) loading[id] = loadP(def.file).then((g) => (cache[id] = prep(def, g))).catch((e) => { console.warn('mount', id, e); loading[id] = null; return null; });
    return loading[id];
  }
  // ---- thumbnails for the shop / character select (one short-lived renderer) ----
  const thumbs = {};
  async function renderThumbs(ids) {
    const need = ids.filter((id) => !thumbs[id]); if (!need.length) return thumbs;
    const ms = (await Promise.all(need.map(load))).filter(Boolean); if (!ms.length) return thumbs;
    const W = 220, H = 140, r = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true, powerPreference: 'low-power' });
    r.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); r.setSize(W, H); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.15; r.setClearColor(0x000000, 0);
    const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight(0xfff6ee, 0x3a3060, 2.4)); const k = new THREE.DirectionalLight(0xfff2e0, 2.4); k.position.set(2, 3, 3); sc.add(k);
    const cam = new THREE.PerspectiveCamera(30, W / H, 0.05, 50), box = new THREE.Box3(), c = new THREE.Vector3(), s = new THREE.Vector3();
    for (const m of ms) {
      const g = SkeletonUtils.clone(m.root); g.rotation.y = -Math.PI / 2 + 0.5; sc.add(g);
      const mx = new THREE.AnimationMixer(g.children[0].children[0]); const cl = m.act.Walking && m.act.Walking.getClip(); if (cl) { const a = mx.clipAction(cl); a.play(); a.time = cl.duration * 0.3; mx.update(0); }
      g.updateMatrixWorld(true); box.setFromObject(g, true); box.getCenter(c); box.getSize(s);
      const d = Math.max(s.x, s.z, s.y * 1.4) * 1.55; cam.position.set(c.x + d * 0.35, c.y + d * 0.28, c.z + d); cam.lookAt(c.x, c.y - s.y * 0.05, c.z);
      r.render(sc, cam); thumbs[m.def.id] = r.domElement.toDataURL('image/png'); sc.remove(g);
    }
    r.dispose(); try { r.forceContextLoss(); } catch (e) {}
    return thumbs;
  }
  // ---- run state ----
  const S = { mounted: false, hp: 0, down: false, yaw: 0, m: null, speed: 0, shadow: null, baseX: 0, baseY: 0, baseZ: 0, lastCh: null };
  const maxHp = () => (MOUNT_BY_ID[data.equipped] || { hp: 0 }).hp;
  function equipped() { return data.equipped !== 'none' ? MOUNT_BY_ID[data.equipped] : null; }
  function resetRun() { if (S.mounted) dismount(true); S.down = false; S.hp = maxHp(); }
  function newWave() { S.down = false; S.hp = maxHp(); }
  function equip(id) {
    if (id !== 'none' && !MOUNT_BY_ID[id]) return;
    if (S.mounted) dismount(true);
    data.equipped = id; S.hp = maxHp(); S.down = false;
    if (id !== 'none') load(id);
  }
  // wave-shop purchase: equips it for this run (replacing any other mount)
  function buy(id) { if (!MOUNT_BY_ID[id]) return; equip(id); }
  async function mount() {
    const def = equipped(); if (!def || S.mounted || S.down) return false;
    const m = await load(def.id); if (!m || S.mounted || data.equipped !== def.id) return false;
    const P = getPlayer(); S.m = m; S.mounted = true; S.yaw = P.rotation.y; S.speed = 0;
    m.root.position.copy(P.position); m.root.rotation.y = S.yaw; scene.add(m.root);
    if (!S.shadow && blob) S.shadow = blob(2.6); if (S.shadow) S.shadow.visible = true;
    const ch = getCurChar(); if (ch) { S.baseX = ch.model.position.x; S.baseY = ch.model.position.y; S.baseZ = ch.model.position.z; S.lastCh = ch; }
    if (S.hp <= 0) S.hp = maxHp();
    return true;
  }
  function dismount(silent) {
    if (!S.mounted) return;
    S.mounted = false;
    if (S.m) scene.remove(S.m.root);
    if (S.shadow) S.shadow.visible = false;
    const ch = S.lastCh; if (ch) { ch.model.position.set(S.baseX, S.baseY, S.baseZ); }
    S.m = null; S.lastCh = null;
  }
  // damage taken while mounted lands on the mount (after its damage reduction). Returns damage left for the rider.
  function absorb(amt) {
    if (!S.mounted || amt <= 0) return amt;
    const def = equipped(); S.hp -= amt * (1 - def.dr);
    if (S.hp <= 0) { S.hp = 0; S.down = true; dismount(); return -1; } // -1: thrown off
    return 0;
  }
  // ---- per frame: follow the player, face the travel direction, drive Running/Walking from velocity ----
  const _v = new THREE.Vector3(), _h = new THREE.Vector3(), _s = new THREE.Vector3();
  function update(dt, moveVx, moveVz) {
    if (!S.mounted || !S.m) return;
    const P = getPlayer(), m = S.m;
    const v = Math.hypot(moveVx, moveVz);
    S.speed += (v - S.speed) * Math.min(1, dt * 8);
    if (v > 0.3) { const want = Math.atan2(moveVx, moveVz); let d = ((want - S.yaw + Math.PI) % (Math.PI * 2)) - Math.PI; if (d < -Math.PI) d += Math.PI * 2; S.yaw += d * Math.min(1, dt * 9); }
    m.root.position.copy(P.position); m.root.rotation.y = S.yaw;
    const run = S.speed > 3.4, want = run ? m.act.Running : m.act.Walking;
    if (want && m.cur !== want) { want.reset().setEffectiveWeight(1).fadeIn(0.2).play(); if (m.cur) m.cur.fadeOut(0.2); m.cur = want; }
    if (want) want.timeScale = run ? Math.max(0.7, Math.min(1.4, S.speed / 7.5)) : Math.max(0.1, Math.min(1.3, S.speed / 2.6));
    m.mixer.update(dt);
    if (S.shadow) { S.shadow.position.set(P.position.x, P.position.y + 0.02, P.position.z); S.shadow.scale.set(1.5, 1, 2.6); S.shadow.rotation.y = S.yaw; }
  }
  // ---- rider seat: called after the rider's own mixer update ----
  const legRx = { L: [/LeftUpLeg$/, /LeftLeg$/, /LeftFoot$/], R: [/RightUpLeg$/, /RightLeg$/, /RightFoot$/] };
  function riderBones(ch) {
    if (ch._mtB) return ch._mtB; const b = {};
    ch.model.traverse((o) => { if (!o.isBone) return; if (/Hips$/.test(o.name)) b.hips = o; for (const s of ['L', 'R']) legRx[s].forEach((rx, i) => { if (rx.test(o.name)) b[s + i] = o; }); });
    return (ch._mtB = b);
  }
  const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), q3 = new THREE.Quaternion(), dir = new THREE.Vector3();
  function aimBone(bone, child, d) {
    if (!bone || !child) return;
    bone.getWorldPosition(v1); child.getWorldPosition(v2); v2.sub(v1).normalize();
    q1.setFromUnitVectors(v2, d); bone.getWorldQuaternion(q2); q1.multiply(q2);
    bone.parent.getWorldQuaternion(q3).invert(); q3.multiply(q1); bone.quaternion.copy(q3); bone.updateMatrixWorld(true);
  }
  function seat() {
    if (!S.mounted || !S.m) return;
    const ch = getCurChar(), P = getPlayer(); if (!ch) return;
    if (ch !== S.lastCh) { if (S.lastCh) S.lastCh.model.position.set(S.baseX, S.baseY, S.baseZ); S.lastCh = ch; S.baseX = ch.model.position.x; S.baseY = ch.model.position.y; S.baseZ = ch.model.position.z; }
    const B = riderBones(ch), m = S.m; if (!B.hips) return;
    m.root.updateMatrixWorld(true);
    if (m.bone) m.bone.getWorldPosition(_s); else _s.copy(m.root.position);
    if (!m.bone) _s.y = m.root.position.y + m.def.back; else _s.y += SEAT_PAD;
    ch.model.position.set(S.baseX, S.baseY, S.baseZ);
    P.updateMatrixWorld(true); B.hips.getWorldPosition(_h);
    _v.subVectors(_s, _h); // world delta -> player local (player only rotates about Y)
    const c = Math.cos(-P.rotation.y), sn = Math.sin(-P.rotation.y);
    ch.model.position.x += _v.x * c + _v.z * sn; ch.model.position.z += -_v.x * sn + _v.z * c; ch.model.position.y += _v.y;
    ch.model.updateMatrixWorld(true);
    // legs: thighs forward-down and out around the barrel, shins hanging down, in the mount's frame
    const fx = Math.sin(S.yaw), fz = Math.cos(S.yaw), rx = -fz, rz = fx; // right vector of the mount
    for (const s of ['L', 'R']) {
      const up = B[s + '0'], lo = B[s + '1'], ft = B[s + '2']; if (!up || !lo) continue;
      up.getWorldPosition(v1); const side = Math.sign((v1.x - _s.x) * rx + (v1.z - _s.z) * rz) || (s === 'L' ? 1 : -1);
      aimBone(up, lo, dir.set(fx * 0.55 + rx * side * 0.62, -0.55, fz * 0.55 + rz * side * 0.62).normalize());
      if (ft) aimBone(lo, ft, dir.set(fx * 0.12 + rx * side * 0.18, -1, fz * 0.12 + rz * side * 0.18).normalize());
    }
  }
  return {
    MOUNTS, data, refund, thumbs, renderThumbs, load, equip, buy, equipped,
    mounted: () => S.mounted, down: () => S.down, hp: () => S.hp, maxHp,
    speedMult: () => (S.mounted ? equipped().speed : 1),
    mount, dismount, absorb, update, seat, resetRun, newWave,
    statPct: (def, k) => Math.round(100 * def[k] / STAT_MAX[k]),
  };
}
