// STAGE: a little late-night club. Light-up floor tiles, moving spotlights, haze, DJ booth + speakers,
// all guardians on the floor (dance -> walk -> talk in groups -> swap), slow orbit camera with drag, mini music player.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

const PAL = [0x8a2be2, 0xff2050, 0x2a5cff, 0xff2bd6, 0x20e8ff]; // purple, red, blue, magenta, cyan
const COLS = 9, ROWS = 7, TILE = 1.0;
const FX = (COLS * TILE) / 2 - 0.6, FZ = (ROWS * TILE) / 2 - 0.6; // walkable half-extents
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const wrapAng = (d) => { d = ((d + Math.PI) % (Math.PI * 2)); if (d < 0) d += Math.PI * 2; return d - Math.PI; };

export function createStage(D) {
  const { scene, camera, renderer, charCache, CHAR_DEFS, playAction, AU, $, hemi, sun, mapRoot } = D;
  const S = { active: false };
  const root = new THREE.Group(); root.visible = false; scene.add(root);
  let built = false, T = 0, uiT = 0, tileT = 0;
  let tiles, bars, beams = [], pools = [], haze = [], woofers = [], discs = [], screenMat, lights = [];
  const folk = []; // dancers
  let saved = null;
  let dragYaw = 0, dragEl = 0, zoom = 1, dragging = null;

  function glowTex() {
    const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  function beamTex() { // apex bright -> base faint (cone uv.v: apex=1)
    const c = document.createElement('canvas'); c.width = 4; c.height = 64; const g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, 64);
    gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.6, '#555555'); gr.addColorStop(1, '#101010');
    g.fillStyle = gr; g.fillRect(0, 0, 4, 64);
    return new THREE.CanvasTexture(c);
  }
  function signTex() {
    const c = document.createElement('canvas'); c.width = 512; c.height = 128; const g = c.getContext('2d');
    g.fillStyle = '#0a0618'; g.fillRect(0, 0, 512, 128);
    g.font = '900 76px "Arial Black", Impact, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.shadowColor = '#ff2bd6'; g.shadowBlur = 26; g.fillStyle = '#ffd6f8'; g.fillText('SLIME CLUB', 256, 68);
    g.shadowColor = '#20e8ff'; g.shadowBlur = 14; g.strokeStyle = '#20e8ff'; g.lineWidth = 3; g.strokeRect(10, 10, 492, 108);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 2; return t;
  }

  function build() {
    built = true;
    const gTex = glowTex(), bTex = beamTex();
    const dark = (c, extra) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.7, metalness: 0.2 }, extra || {}));
    // ---- floors ----
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshBasicMaterial({ color: 0x07040f }));
    ground.rotation.x = -Math.PI / 2; ground.position.y = -0.02; root.add(ground);
    const base = new THREE.Mesh(new THREE.PlaneGeometry(COLS * TILE + 0.5, ROWS * TILE + 0.5), new THREE.MeshBasicMaterial({ color: 0x120a22 }));
    base.rotation.x = -Math.PI / 2; base.position.y = -0.005; root.add(base);
    const tg = new THREE.PlaneGeometry(TILE * 0.92, TILE * 0.92); tg.rotateX(-Math.PI / 2);
    tiles = new THREE.InstancedMesh(tg, new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), COLS * ROWS);
    const m4 = new THREE.Matrix4(), col = new THREE.Color(0x120a22);
    for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) {
      m4.makeTranslation((i - (COLS - 1) / 2) * TILE, 0.004, (j - (ROWS - 1) / 2) * TILE);
      tiles.setMatrixAt(j * COLS + i, m4); tiles.setColorAt(j * COLS + i, col);
    }
    root.add(tiles);
    // ---- back wall + equalizer bars ----
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(26, 9), new THREE.MeshBasicMaterial({ color: 0x0b0716 }));
    wall.position.set(0, 4.5, -6.4); root.add(wall);
    const NB = 21;
    bars = new THREE.InstancedMesh(new THREE.BoxGeometry(0.34, 1, 0.12), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), NB);
    for (let i = 0; i < NB; i++) { m4.makeTranslation((i - (NB - 1) / 2) * 0.62, 0.5, -6.3); bars.setMatrixAt(i, m4); bars.setColorAt(i, col); }
    bars.userData.n = NB; root.add(bars);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 1.15), new THREE.MeshBasicMaterial({ map: signTex(), toneMapped: false }));
    sign.position.set(0, 3.9, -6.2); root.add(sign);
    // ---- DJ booth ----
    const booth = new THREE.Group(); booth.position.set(0, 0, -4.7); root.add(booth);
    const tbl = new THREE.Mesh(new THREE.BoxGeometry(3.0, 1.05, 0.95), dark(0x1b1230)); tbl.position.y = 0.525; booth.add(tbl);
    const top = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.08, 1.05), dark(0x2a1d4a, { metalness: 0.5 })); top.position.y = 1.07; booth.add(top);
    screenMat = new THREE.MeshBasicMaterial({ color: 0xff2bd6, toneMapped: false });
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 0.7), screenMat); scr.position.set(0, 0.55, 0.482); booth.add(scr);
    for (const x of [-0.85, 0.85]) {
      const d = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.04, 20), new THREE.MeshStandardMaterial({ color: 0x15101f, roughness: 0.3, metalness: 0.6 }));
      d.position.set(x, 1.13, 0.05); booth.add(d); discs.push(d);
      const lab = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 12), new THREE.MeshBasicMaterial({ color: 0x20e8ff, toneMapped: false })); lab.position.set(x, 1.14, 0.05); booth.add(lab); d.userData.lab = lab;
    }
    const mix = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.07, 0.8), dark(0x0e0a18)); mix.position.set(0, 1.14, 0.05); booth.add(mix);
    buildP26(booth, dark);
    // ---- speakers ----
    for (const sx of [-3.9, 3.9]) {
      const sp = new THREE.Group(); sp.position.set(sx, 0, -4.3); sp.rotation.y = sx > 0 ? -0.25 : 0.25; root.add(sp);
      const cab = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.9, 0.8), dark(0x120d1e)); cab.position.y = 0.95; sp.add(cab);
      for (const [wy, r] of [[0.6, 0.3], [1.4, 0.22]]) {
        const wf = new THREE.Mesh(new THREE.CircleGeometry(r, 20), new THREE.MeshStandardMaterial({ color: 0x241a36, roughness: 0.5, emissive: 0x3a0f5a, emissiveIntensity: 0.6 }));
        wf.position.set(0, wy, 0.405); sp.add(wf); woofers.push(wf);
        const ring = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.035, 20), new THREE.MeshBasicMaterial({ color: 0x8a2be2, toneMapped: false })); ring.position.set(0, wy, 0.408); sp.add(ring);
      }
    }
    // ---- truss + moving spotlights ----
    const truss = new THREE.Mesh(new THREE.BoxGeometry(10, 0.14, 0.14), dark(0x0f0b18)); truss.position.set(0, 4.7, -2.6); root.add(truss);
    const LEN = 7.2;
    const bg = new THREE.ConeGeometry(0.85, LEN, 18, 1, true); bg.translate(0, -LEN / 2, 0); bg.rotateX(-Math.PI / 2);
    const poolGeo = new THREE.PlaneGeometry(1, 1); poolGeo.rotateX(-Math.PI / 2);
    for (let k = 0; k < 4; k++) {
      const ox = (k - 1.5) * 2.7;
      const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 0.3, 10), dark(0x1a1228)); lamp.position.set(ox, 4.55, -2.6); root.add(lamp);
      const bm = new THREE.MeshBasicMaterial({ color: PAL[k], transparent: true, opacity: 0.21, alphaMap: bTex, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
      const beam = new THREE.Mesh(bg, bm); beam.position.set(ox, 4.5, -2.6); beam.frustumCulled = false; beam.userData = { ph: k * 1.7, ox }; root.add(beam); beams.push(beam);
      const pm = new THREE.MeshBasicMaterial({ color: PAL[k], map: gTex, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
      const pool = new THREE.Mesh(poolGeo, pm); pool.scale.setScalar(2.1); pool.position.y = 0.012; root.add(pool); pools.push(pool);
    }
    // ---- haze ----
    for (let i = 0; i < 8; i++) {
      const sm = new THREE.SpriteMaterial({ map: gTex, color: pick([0x6a2bd8, 0x2a5cff, 0xff2bd6, 0x20a8ff]), transparent: true, opacity: rnd(0.05, 0.09), depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
      const sp = new THREE.Sprite(sm); const s = rnd(7, 11); sp.scale.set(s, s * 0.5, 1);
      sp.position.set(rnd(-5, 5), rnd(0.7, 2.6), rnd(-4, 3)); sp.userData = { sx: rnd(-0.12, 0.12), ph: Math.random() * 6, s }; root.add(sp); haze.push(sp);
    }
    // ---- colored point lights (kept to two for phones) ----
    for (const c of [0xff2bd6, 0x20c8ff]) { const l = new THREE.PointLight(c, 22, 11, 2); l.position.set(0, 2.4, 0); root.add(l); lights.push(l); }
    // ---- blob shadows ----
    const sc = document.createElement('canvas'); sc.width = sc.height = 64; const sg = sc.getContext('2d');
    const gr = sg.createRadialGradient(32, 32, 2, 32, 32, 30); gr.addColorStop(0, 'rgba(0,0,0,.7)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); sg.fillStyle = gr; sg.fillRect(0, 0, 64, 64);
    S.shadowTex = new THREE.CanvasTexture(sc);
    S.shadowGeo = new THREE.PlaneGeometry(1.1, 1.1); S.shadowGeo.rotateX(-Math.PI / 2);
  }

  // ================= p26: DJ slime, performance stage, rotating singer =================
  const PLAT = { x: -3.0, z: -3.0, w: 2.3, d: 1.7, h: 0.42 }; // raised performance stage (back-right, clear of the speakers)
  const SING_POS = { x: -3.0, z: -3.05 };
  let dj = null, djSlime = null, djArm = null, djLoad = false, platLights = [], singBeam = null, singPool = null, micHead = null;
  const sing = { f: null, state: 'idle', t: 0, queue: [], last: -1, song: null, swap: null, flash: 0 };
  const gTexP = () => glowTex();
  function buildP26(booth, dark) {
    // laptop on the mixer side of the booth (screen faces the DJ, behind the booth)
    const lap = new THREE.Group(); lap.position.set(0.0, 1.18, -0.28); booth.add(lap);
    const lb = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.025, 0.34), dark(0x9aa0aa, { metalness: 0.6, roughness: 0.35 })); lap.add(lb);
    const ls = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.32, 0.02), dark(0x8a909a, { metalness: 0.6, roughness: 0.35 })); ls.position.set(0, 0.16, -0.17); ls.rotation.x = -0.25; lap.add(ls);
    const lscr = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.27), new THREE.MeshBasicMaterial({ color: 0x66e0ff, toneMapped: false })); lscr.position.set(0, 0.16, -0.156); lscr.rotation.x = -0.25; lap.add(lscr);
    lap.rotation.y = Math.PI; // face the DJ behind the booth
    // emissive booth lights: LED strip along the front edge + two small lamps
    const strip = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.05, 0.03), new THREE.MeshBasicMaterial({ color: 0x20e8ff, toneMapped: false })); strip.position.set(0, 1.0, 0.49); booth.add(strip); platLights.push(strip);
    for (const x of [-1.42, 1.42]) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff2bd6, toneMapped: false })); l.position.set(x, 1.16, -0.4); booth.add(l); platLights.push(l); }
    // ---- raised performance stage with mic stand ----
    const plat = new THREE.Group(); plat.position.set(PLAT.x, 0, PLAT.z); root.add(plat);
    const pb = new THREE.Mesh(new THREE.BoxGeometry(PLAT.w, PLAT.h, PLAT.d), dark(0x2c1f4e, { metalness: 0.35 })); pb.position.y = PLAT.h / 2; plat.add(pb);
    const pt = new THREE.Mesh(new THREE.BoxGeometry(PLAT.w + 0.06, 0.04, PLAT.d + 0.06), dark(0x46357a, { metalness: 0.5, roughness: 0.4 })); pt.position.y = PLAT.h + 0.02; plat.add(pt);
    const edge = new THREE.Mesh(new THREE.BoxGeometry(PLAT.w + 0.08, 0.05, 0.04), new THREE.MeshBasicMaterial({ color: 0xff2bd6, toneMapped: false })); edge.position.set(0, PLAT.h - 0.02, PLAT.d / 2 + 0.03); plat.add(edge); platLights.push(edge);
    const edge2 = edge.clone(); edge2.material = new THREE.MeshBasicMaterial({ color: 0x20e8ff, toneMapped: false }); edge2.rotation.y = Math.PI / 2; edge2.scale.x = PLAT.d / (PLAT.w + 0.08); edge2.position.set(-PLAT.w / 2 - 0.03, PLAT.h - 0.02, 0); plat.add(edge2); platLights.push(edge2);
    // steps on the side facing the dance floor
    for (let i = 0; i < 2; i++) { const st = new THREE.Mesh(new THREE.BoxGeometry(0.34, PLAT.h * (i + 1) / 3, 0.6), dark(0x2c1f4e)); st.position.set(-Math.sign(PLAT.x) * (PLAT.w / 2 + (i === 0 ? 0.51 : 0.17)), PLAT.h * (i + 1) / 6, 0.3); plat.add(st); }
    // mic stand
    const mic = new THREE.Group(); mic.position.set(0.28, PLAT.h + 0.04, 0.42); plat.add(mic);
    const mb = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 0.03, 16), dark(0x0c0a12, { metalness: 0.7 })); mb.position.y = 0.015; mic.add(mb);
    const mp = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 1.25, 8), new THREE.MeshStandardMaterial({ color: 0x9a9aa8, metalness: 0.8, roughness: 0.3 })); mp.position.y = 0.64; mic.add(mp);
    const mh = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), new THREE.MeshStandardMaterial({ color: 0xb0b0c0, metalness: 0.6, roughness: 0.45 })); mh.position.set(0, 1.3, 0.03); mic.add(mh); micHead = mh;
    const mring = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.012, 6, 14), new THREE.MeshBasicMaterial({ color: 0xff2bd6, toneMapped: false })); mring.position.set(0, 1.25, 0.02); mring.rotation.x = Math.PI / 2; mic.add(mring); platLights.push(mring);
    // singer spotlight: additive cone + floor pool (no real light)
    const gT = gTexP(), LEN = 5.2;
    const bg = new THREE.ConeGeometry(1.05, LEN, 18, 1, true); bg.translate(0, -LEN / 2, 0);
    singBeam = new THREE.Mesh(bg, new THREE.MeshBasicMaterial({ color: 0xfff1c0, transparent: true, opacity: 0.0, alphaMap: beamTex(), blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
    singBeam.position.set(PLAT.x, PLAT.h + LEN, PLAT.z); singBeam.frustumCulled = false; root.add(singBeam);
    const pg = new THREE.PlaneGeometry(1, 1); pg.rotateX(-Math.PI / 2);
    singPool = new THREE.Mesh(pg, new THREE.MeshBasicMaterial({ color: 0xfff1c0, map: gT, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    singPool.scale.setScalar(2.2); singPool.position.set(PLAT.x, PLAT.h + 0.05, PLAT.z); root.add(singPool);
    loadDJ();
  }
  function loadDJ() {
    if (djLoad) return; djLoad = true;
    const L = new GLTFLoader(); L.setMeshoptDecoder(MeshoptDecoder);
    L.load('models/enemy.glb', (g) => {
      const m = g.scene; const bb = new THREE.Box3().setFromObject(m), sz = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3());
      const k = 0.95 / Math.max(sz.y, 0.01);
      const w = new THREE.Group(); m.position.set(-c.x, -bb.min.y, -c.z); w.add(m); w.scale.setScalar(k);
      dj = new THREE.Group(); dj.add(w); djSlime = w;
      // headphones: band + two ear cups
      const hp = new THREE.MeshStandardMaterial({ color: 0x18141f, roughness: 0.4, metalness: 0.4 });
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.045, 6, 20, Math.PI), hp); band.position.y = 0.62; dj.add(band);
      for (const sx of [-1, 1]) { const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.1, 14), hp); cup.rotation.z = Math.PI / 2; cup.position.set(sx * 0.5, 0.6, 0); dj.add(cup);
        const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.11, 14), new THREE.MeshBasicMaterial({ color: 0x20e8ff, toneMapped: false })); pad.rotation.z = Math.PI / 2; pad.position.set(sx * 0.52, 0.6, 0); dj.add(pad); platLights.push(pad); }
      // little arm + hand for scratching
      djArm = new THREE.Group(); djArm.position.set(-0.36, 0.42, 0.3);
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.34, 3, 8), new THREE.MeshStandardMaterial({ color: 0x3f8cff, roughness: 0.5 })); arm.rotation.x = Math.PI / 2.3; arm.position.set(-0.05, -0.05, 0.18); djArm.add(arm);
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), new THREE.MeshStandardMaterial({ color: 0x3f8cff, roughness: 0.5 })); hand.position.set(-0.08, -0.12, 0.38); djArm.add(hand);
      dj.add(djArm);
      dj.position.set(0, 0.62, -5.6);
      const riser = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.62, 0.8), new THREE.MeshStandardMaterial({ color: 0x1b1230, roughness: 0.7 })); riser.position.set(0, 0.31, -5.6); root.add(riser); dj.rotation.y = 0; // behind the booth, facing the crowd/camera
      root.add(dj);
    }, undefined, () => { djLoad = false; });
  }
  function tickDJ(pulse) {
    for (let i = 0; i < platLights.length; i++) { const l = platLights[i]; if (l.material.color) { /* keep own hue */ } }
    if (!dj) return;
    const beat = T * 2.0, b = 0.5 + 0.5 * Math.cos(beat * Math.PI * 2);
    djSlime.position.y = 0.07 * b * b; djSlime.scale.y = 1 - 0.06 * (1 - b * b); djSlime.scale.x = djSlime.scale.z = 1 + 0.04 * (1 - b * b);
    dj.rotation.z = Math.sin(T * 1.3) * 0.05;
    // scratching: quick back-and-forth on the left deck, hand follows
    const scr = Math.sin(T * 9.0) * (0.5 + 0.5 * Math.sin(T * 0.7));
    if (discs[0]) discs[0].rotation.y = scr * 0.9;
    if (djArm) { djArm.rotation.x = scr * 0.35; djArm.position.z = 0.3 + scr * 0.06; }
  }
  // ---- singer rotation: shuffled bag of all cast, persisted so it continues across visits ----
  function loadBag() {
    try { const d = JSON.parse(localStorage.getItem('tamakiStageSingers') || 'null'); if (d && Array.isArray(d.queue)) { sing.queue = d.queue; sing.last = d.last || null; } } catch (e) {}
  }
  function saveBag() { try { localStorage.setItem('tamakiStageSingers', JSON.stringify({ queue: sing.queue, last: sing.last })); } catch (e) {} }
  function nextSinger() {
    const ids = folk.map((f) => f.id);
    sing.queue = sing.queue.filter((id) => ids.includes(id));
    if (!sing.queue.length) { sing.queue = shuffle(ids); if (sing.queue.length > 1 && sing.queue[0] === sing.last) sing.queue.push(sing.queue.shift()); }
    const id = sing.queue.shift(); sing.last = id; saveBag();
    return folk.find((f) => f.id === id);
  }
  function boneOf(f, re) { let b = null; f.ch.model.traverse((o) => { if (!b && o.isBone && re.test(o.name)) b = o; }); return b; }
  function setSinger(f, teleport) {
    if (sing.f && sing.f !== f) releaseSinger(sing.f);
    sing.f = f; if (!f) return;
    f.singing = true; f.group = null;
    if (teleport) { f.g.position.set(SING_POS.x, PLAT.h + 0.04, SING_POS.z); sing.state = 'perform'; sing.flash = 1; }
    else { sing.state = 'arrive'; }
    f.tx = SING_POS.x; f.tz = SING_POS.z; f.mode = 'sing';
    setClip(f, 'Idle_9', 0.3);
    paintVocals();
  }
  function releaseSinger(f) {
    f.singing = false; f.g.position.y = 0;
    f.mode = 'walk'; f.act = phaseType === 'dance' ? 'dance' : 'talk';
    const sp = spotsDance(); f.tx = sp[0][0]; f.tz = Math.max(sp[0][1], -1.2);
    if (f.act === 'talk') { startPhase(phaseType); }
  }
  function tickSinger(dt, camPos) {
    // detect song changes (song ended -> next, or the player skipped)
    const info = AU.menuInfo();
    const key = info.index + '|' + info.title;
    if (sing.song == null) { sing.song = key; if (!sing.f) setSinger(nextSinger(), true); }
    else if (key !== sing.song) { sing.song = key; setSinger(nextSinger(), Math.random() < 0.5); }
    const f = sing.f;
    const on = !!f;
    singBeam.material.opacity += ((on ? 0.36 : 0) - singBeam.material.opacity) * Math.min(1, dt * 3);
    singPool.material.opacity += ((on ? 0.6 : 0) - singPool.material.opacity) * Math.min(1, dt * 3);
    if (!f) return;
    const o = f.g.position;
    if (sing.state === 'arrive') {
      // walk to the steps, then up onto the stage
      const dx = SING_POS.x - o.x, dz = SING_POS.z - o.z, d = Math.hypot(dx, dz);
      if (d < 0.08) { sing.state = 'perform'; o.x = SING_POS.x; o.z = SING_POS.z; setClip(f, 'Idle_9', 0.3); }
      else {
        const sp = Math.min(d, 1.6 * dt); o.x += (dx / d) * sp; o.z += (dz / d) * sp;
        const a = Math.atan2(dx, dz); f.g.rotation.y += wrapAng(a - f.g.rotation.y) * Math.min(1, dt * 9);
        if (f.slot.loco !== f.ch.actions.Walking) setClip(f, 'Walking', 0.2);
      }
      // step up as it gets close to the platform
      const onPlat = Math.abs(o.x - PLAT.x) < PLAT.w / 2 + 0.05 && Math.abs(o.z - PLAT.z) < PLAT.d / 2 + 0.05;
      o.y += ((onPlat ? PLAT.h + 0.04 : 0) - o.y) * Math.min(1, dt * 6);
    } else {
      o.x = SING_POS.x; o.z = SING_POS.z; o.y = PLAT.h + 0.04;
      // face the camera
      const a = Math.atan2(camPos.x - o.x, camPos.z - o.z);
      f.g.rotation.y += wrapAng(a - f.g.rotation.y) * Math.min(1, dt * 4);
    }
    f.sh.position.set(o.x, o.y + 0.02, o.z);
  }
  // mic-hold arm pose, applied after the mixer update
  const _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _p = new THREE.Vector3();
  function aimBone(bone, child, target) {
    bone.parent.updateWorldMatrix(true, false);
    const bp = bone.getWorldPosition(new THREE.Vector3()), cp = child.getWorldPosition(new THREE.Vector3());
    const cur = cp.sub(bp).normalize(), want = target.clone().sub(bp).normalize();
    const dq = new THREE.Quaternion().setFromUnitVectors(cur, want);
    const pw = bone.parent.getWorldQuaternion(new THREE.Quaternion());
    const bw = bone.getWorldQuaternion(new THREE.Quaternion());
    const nw = dq.multiply(bw);
    bone.quaternion.copy(pw.invert().multiply(nw));
    bone.updateWorldMatrix(false, true);
  }
  function poseSinger() {
    const f = sing.f; if (!f || sing.state !== 'perform') return;
    if (!f.bones) f.bones = { ua: boneOf(f, /RightArm$/), fa: boneOf(f, /RightForeArm$/), ha: boneOf(f, /RightHand$/) };
    const { ua, fa, ha } = f.bones; if (!ua || !fa || !ha) return;
    const micW = new THREE.Vector3(PLAT.x + 0.28, PLAT.h + 0.04 + 1.27, PLAT.z + 0.42 + 0.05);
    // gentle sway
    micW.y += Math.sin(T * 2.0) * 0.015;
    aimBone(ua, fa, micW);
    aimBone(fa, ha, micW);
  }
  function paintVocals() {
    const el = $('spvocals'); if (!el) return;
    const nm = sing.f ? (CHAR_DEFS[sing.f.id] && CHAR_DEFS[sing.f.id].name) || sing.f.id.toUpperCase() : '';
    const txt = nm ? 'VOCALS: ' + nm : '';
    if (el.textContent !== txt) el.textContent = txt;
  }

  // ---------- floor / lights animation ----------
  const tc = new THREE.Color();
  const hash = (a, b, c) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return s - Math.floor(s); };
  function animateTiles(t) {
    const pat = Math.floor(t / 10) % 4, beat = t * 2.0;
    const p = 0.5 + 0.5 * Math.cos(beat * Math.PI * 2), pulse = p * p;
    for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) {
      let ci;
      if (pat === 0) ci = Math.floor((i + j) * 0.6 - t * 1.3);
      else if (pat === 1) ci = Math.floor(Math.hypot(i - 4, j - 3) * 0.9 - t * 1.5);
      else if (pat === 2) ci = ((i + j + Math.floor(t * 0.5)) % 2) * 2 + Math.floor(t / 4);
      else ci = Math.floor(i * 0.8 + Math.sin(j * 0.9 + t * 0.6) * 1.6 + t * 1.1);
      ci = ((ci % 5) + 5) % 5;
      let br = 0.14 + 0.36 * pulse;
      if (hash(i, j, Math.floor(t * 2.5)) > 0.94) br += 0.25;
      br = Math.min(0.85, br);
      tc.setHex(PAL[ci]).multiplyScalar(br);
      tiles.setColorAt(j * COLS + i, tc);
    }
    tiles.instanceColor.needsUpdate = true;
    // equalizer wall
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), pos = new THREE.Vector3(), sc = new THREE.Vector3(), n = bars.userData.n;
    for (let i = 0; i < n; i++) {
      const h = 0.5 + 1.7 * Math.abs(Math.sin(t * 2.1 + i * 0.7) * Math.cos(t * 1.3 + i * 0.35)) * (0.55 + 0.45 * pulse);
      pos.set((i - (n - 1) / 2) * 0.62, h / 2, -6.3); sc.set(1, h, 1);
      m.compose(pos, q, sc); bars.setMatrixAt(i, m);
      tc.setHex(PAL[(i + Math.floor(t * 0.4)) % 5]).multiplyScalar(0.7);
      bars.setColorAt(i, tc);
    }
    bars.instanceMatrix.needsUpdate = true; bars.instanceColor.needsUpdate = true;
    screenMat.color.setHex(PAL[Math.floor(t * 0.5) % 5]).multiplyScalar(0.55 + 0.4 * pulse);
    return pulse;
  }

  // ---------- dancers ----------
  const DANCE_SLOTS = [[-3, -1.8], [0, -2.1], [3, -1.8], [-1.6, 0], [1.6, 0.1], [-3.1, 1.8], [3.0, 1.9], [0, 2.1], [-1.5, 1.9], [1.5, -0.4], [0, 0.1], [-1.5, -2.0], [1.5, -2.0], [-3.2, 0], [3.2, 0.1]];
  const ANCHORS = [[-2.8, -0.9], [0, -1.5], [2.8, -0.9], [-2.8, 1.5], [0, 1.6], [2.8, 1.5]];
  let phaseIdx = 0, phaseT = 0, phaseDur = 14, phaseType = 'dance';
  const PHASES = ['dance', 'talk', 'talk', 'dance', 'talk', 'talk'];
  let groups = [];

  function spotsDance() {
    const slots = shuffle(DANCE_SLOTS).slice(0, folk.length);
    return slots.map(([x, z]) => [x + rnd(-0.35, 0.35), z + rnd(-0.3, 0.3)]);
  }
  function makeGroups() {
    // random partition of all guardians into 3 groups, never the same pairs as last time (shuffle is enough over a cycle)
    const ids = shuffle(folk.filter((f) => !f.singing).map((f) => f.id));
    const nF = ids.length, base = Math.floor(nF / 3); // 3 groups: 7 -> 2/2/3, 10 -> 3/3/4
    const sizes = shuffle([base, base, nF - 2 * base]);
    const anch = shuffle(ANCHORS);
    let a = 0; const out = []; // keep 3 anchors that are far enough apart
    const chosen = [];
    for (const an of anch) { if (chosen.every((c) => Math.hypot(c[0] - an[0], c[1] - an[1]) > 2.6)) chosen.push(an); if (chosen.length === 3) break; }
    while (chosen.length < 3) chosen.push(anch[chosen.length]);
    sizes.forEach((sz, gi) => {
      const members = ids.slice(a, a + sz); a += sz;
      out.push({ cx: chosen[gi][0], cz: chosen[gi][1], members, speaker: 0, st: rnd(1.8, 3.2), rot: rnd(0, 6.28) });
    });
    return out;
  }
  function startPhase(type) {
    phaseType = type; phaseT = 0; phaseDur = type === 'dance' ? rnd(14, 19) : rnd(11, 15);
    if (type === 'dance') {
      const dancers = folk.filter((f) => !f.singing);
      const sp = spotsDance();
      dancers.forEach((f, i) => { f.tx = sp[i][0]; f.tz = sp[i][1]; f.mode = 'walk'; f.act = 'dance'; f.group = null; });
    } else {
      groups = makeGroups();
      for (const g of groups) {
        const n = g.members.length, rad = n <= 2 ? 0.58 : n === 3 ? 0.74 : 0.92;
        g.members.forEach((id, k) => {
          const f = folk.find((q) => q.id === id), a = g.rot + (k / n) * Math.PI * 2;
          f.tx = g.cx + Math.cos(a) * rad; f.tz = g.cz + Math.sin(a) * rad; f.mode = 'walk'; f.act = 'talk'; f.group = g;
        });
      }
    }
  }
  function setClip(f, name, fade) { playAction(f.ch, name, fade == null ? 0.25 : fade, false, f.slot); }
  function tickFolk(dt, camPos) {
    phaseT += dt;
    if (phaseT > phaseDur) { phaseIdx = (phaseIdx + 1) % PHASES.length; startPhase(PHASES[phaseIdx]); }
    for (const f of folk) {
      if (f.singing) continue; // p26: the singer is driven by tickSinger
      const o = f.g.position; let faceX = null, faceZ = null;
      if (f.mode === 'walk') {
        const dx = f.tx - o.x, dz = f.tz - o.z, d = Math.hypot(dx, dz);
        if (d < 0.09) {
          f.mode = 'act';
          if (f.act === 'dance') { setClip(f, CHAR_DEFS[f.id].dance, 0.3); const a = f.slot.loco; if (a) a.time = rnd(0, a.getClip().duration); } else setClip(f, 'Idle_9', 0.3);
        } else {
          const sp = Math.min(d, 1.45 * dt); o.x += (dx / d) * sp; o.z += (dz / d) * sp;
          faceX = o.x + dx; faceZ = o.z + dz;
          if (f.slot.loco !== f.ch.actions.Walking) setClip(f, 'Walking', 0.2);
        }
      }
      if (f.mode === 'act') {
        if (f.act === 'dance') { faceX = camPos.x + Math.sin(f.off) * 4; faceZ = camPos.z + Math.cos(f.off) * 4; }
        else if (f.group) {
          const g = f.group, n = g.members.length;
          const spk = folk.find((q) => q.id === g.members[g.speaker % n]);
          const tgt = spk && spk !== f ? spk : folk.find((q) => q.id === g.members[(g.speaker + 1) % n]);
          if (tgt) { faceX = tgt.g.position.x; faceZ = tgt.g.position.z; }
        }
      }
      if (faceX != null) {
        const a = Math.atan2(faceX - o.x, faceZ - o.z);
        f.g.rotation.y += wrapAng(a - f.g.rotation.y) * Math.min(1, dt * (f.mode === 'walk' ? 9 : 5));
      }
      f.sh.position.set(o.x, 0.02, o.z);
    }
    for (const g of groups) { g.st -= dt; if (g.st <= 0) { g.speaker = (g.speaker + 1) % g.members.length; g.st = rnd(2.0, 3.6); } }
    // soft separation so nobody overlaps
    for (let i = 0; i < folk.length; i++) for (let j = i + 1; j < folk.length; j++) {
      if (folk[i].singing || folk[j].singing) continue;
      const a = folk[i].g.position, b = folk[j].g.position, dx = a.x - b.x, dz = a.z - b.z, d = Math.hypot(dx, dz);
      if (d > 0.001 && d < 0.62) { const p = (0.62 - d) * 0.5, nx = dx / d, nz = dz / d; a.x += nx * p * 0.5; a.z += nz * p * 0.5; b.x -= nx * p * 0.5; b.z -= nz * p * 0.5; }
    }
  }

  // ---------- camera ----------
  const tgt = new THREE.Vector3(0, 1.25, 0.2);
  function placeCamera(dt) {
    const aspect = innerWidth / Math.max(1, innerHeight);
    const rad = 9.2 * Math.max(1, 1.7 / aspect) * zoom;
    const yaw = Math.sin(T * 0.11) * 0.85 + dragYaw, el = 0.3 + dragEl;
    camera.position.set(tgt.x + Math.sin(yaw) * Math.cos(el) * rad, tgt.y + Math.sin(el) * rad, tgt.z + Math.cos(yaw) * Math.cos(el) * rad);
    camera.lookAt(tgt);
  }

  // ---------- UI ----------
  function fmt(s) { s = Math.max(0, s | 0); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  function paintPlayer() {
    const i = AU.menuInfo();
    const t = $('sptitle'); if (t && t.textContent !== i.title) t.textContent = i.title;
    const pl = $('spplay'); if (pl) pl.textContent = i.playing ? '❚❚' : '▶';
    const eq = $('spteq'); if (eq) eq.classList.toggle('on', i.playing);
    const tm = $('sptime'); if (tm) tm.textContent = fmt(i.time) + (i.dur ? ' / ' + fmt(i.dur) : '');
    const bar = $('spbar'); if (bar) bar.style.width = (i.dur ? Math.min(100, (i.time / i.dur) * 100) : 0) + '%';
    const num = $('spnum'); if (num) num.textContent = (i.index + 1) + '/' + i.total;
  }
  function wireUI() {
    if (S.wired) return; S.wired = true;
    const bind = (id, fn) => { const b = $(id); if (b) b.addEventListener('click', (e) => { e.stopPropagation(); fn(); AU.uiTap(); setTimeout(paintPlayer, 60); }); };
    bind('spprev', () => AU.menuPrev());
    bind('spnext', () => AU.menuNext());
    bind('spplay', () => AU.menuToggle());
    const cv = renderer.domElement;
    cv.addEventListener('pointerdown', (e) => { if (!S.active) return; dragging = { id: e.pointerId, x: e.clientX, y: e.clientY }; try { cv.setPointerCapture(e.pointerId); } catch (er) {} });
    cv.addEventListener('pointermove', (e) => {
      if (!S.active || !dragging || e.pointerId !== dragging.id) return;
      dragYaw -= (e.clientX - dragging.x) * 0.006; dragEl = Math.max(-0.2, Math.min(0.85, dragEl + (e.clientY - dragging.y) * 0.004));
      dragging.x = e.clientX; dragging.y = e.clientY;
    });
    const up = (e) => { if (dragging && e.pointerId === dragging.id) dragging = null; };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    cv.addEventListener('wheel', (e) => { if (!S.active) return; e.preventDefault(); zoom = Math.max(0.55, Math.min(1.35, zoom * (1 + e.deltaY * 0.001))); }, { passive: false });
  }

  S.enter = function () {
    if (S.active) return;
    if (!built) build();
    wireUI();
    S.active = true; root.visible = true; mapRoot.visible = false;
    const pl = D.getPlayer(); if (pl) { pl.visible = false; if (pl.userData.shadow) pl.userData.shadow.visible = false; }
    saved = { sunPos: sun.position.clone() };
    scene.background.set(0x07040f); scene.fog.color.set(0x07040f); scene.fog.near = 14; scene.fog.far = 48;
    hemi.color.set(0x8a6bff); hemi.groundColor.set(0x1a0a3a); hemi.intensity = 1.0;
    sun.color.set(0x7a8cff); sun.intensity = 0.55; sun.position.set(-3, 8, 6);
    renderer.toneMappingExposure = 1.05;
    if (D.hideWeapon) D.hideWeapon();
    folk.length = 0;
    for (const id of Object.keys(CHAR_DEFS)) {
      const ch = charCache[id]; if (!ch) continue;
      if (ch.model.parent) ch.model.parent.remove(ch.model);
      ch.mixer.stopAllAction();
      const g = new THREE.Group(); g.add(ch.model); root.add(g);
      const sh = new THREE.Mesh(S.shadowGeo, new THREE.MeshBasicMaterial({ map: S.shadowTex, transparent: true, depthWrite: false })); root.add(sh);
      folk.push({ id, ch, g, sh, slot: { loco: null }, tx: 0, tz: 0, mode: 'act', act: 'dance', group: null, off: rnd(-0.7, 0.7) });
    }
    T = 0; phaseIdx = 0; groups = [];
    for (const f of folk) f.singing = false;
    sing.f = null; sing.song = null; sing.state = 'idle'; loadBag();
    const sp = spotsDance();
    folk.forEach((f, i) => {
      f.g.position.set(sp[i][0], 0, sp[i][1]); f.tx = sp[i][0]; f.tz = sp[i][1]; f.g.rotation.y = rnd(-1, 1);
      setClip(f, CHAR_DEFS[f.id].dance, 0.01); const a = f.slot.loco; if (a) a.time = rnd(0, a.getClip().duration);
    });
    phaseType = 'dance'; phaseT = 0; phaseDur = rnd(14, 18);
    dragYaw = 0; dragEl = 0; zoom = 1; uiT = 0;
    if (AU.menuStageList) AU.menuStageList(true);
    AU.menuToggle(true);
    paintPlayer();
  };
  S.exit = function () {
    if (!S.active) return;
    S.active = false; root.visible = false; mapRoot.visible = true; dragging = null;
    for (const f of folk) { f.ch.mixer.stopAllAction(); f.g.remove(f.ch.model); root.remove(f.g); root.remove(f.sh); f.sh.material.dispose(); }
    folk.length = 0; groups = []; sing.f = null;
    const pl = D.getPlayer(); if (pl) { pl.visible = true; if (pl.userData.shadow) pl.userData.shadow.visible = true; }
    if (saved) sun.position.copy(saved.sunPos);
    D.applyMapEnv();
    D.setCharacter(D.getState().char, true);
    if (AU.menuStageList) AU.menuStageList(false);
    AU.menuToggle(true);
  };
  S.skip = function (type) { phaseIdx = Math.max(0, PHASES.indexOf(type)); startPhase(type); };
  S.update = function (dt) {
    T += dt;
    placeCamera(dt);
    tickFolk(dt, camera.position);
    tickSinger(dt, camera.position);
    for (const f of folk) f.ch.mixer.update(dt);
    poseSinger();
    tickDJ();
    tileT += dt;
    let pulse = 0.5 + 0.5 * Math.cos(T * 2 * Math.PI * 2); pulse *= pulse;
    if (tileT > 1 / 30) { tileT = 0; pulse = animateTiles(T); }
    // beams + pools (slow, smooth sweeps)
    for (let k = 0; k < beams.length; k++) {
      const b = beams[k], u = b.userData;
      const tx = Math.sin(T * 0.45 + u.ph) * 3.2 + (k - 1.5) * 0.4, tz = Math.cos(T * 0.31 + u.ph * 1.3) * 2.3;
      b.lookAt(tx, 0, tz);
      const c = PAL[(k + Math.floor(T / 5)) % 5];
      b.material.color.setHex(c); pools[k].material.color.setHex(c);
      pools[k].position.set(tx, 0.012, tz);
    }
    for (let k = 0; k < lights.length; k++) {
      const l = lights[k], a = T * (0.5 + k * 0.23) + k * 3;
      l.position.set(Math.cos(a) * 2.8, 2.3, Math.sin(a * 1.2) * 2.0);
      l.color.setHex(PAL[(k * 2 + Math.floor(T / 4)) % 5]);
      l.intensity = 16 + 10 * pulse;
    }
    for (const h of haze) { const u = h.userData; h.position.x += u.sx * dt; if (h.position.x > 7) h.position.x = -7; if (h.position.x < -7) h.position.x = 7; h.material.opacity = 0.05 + 0.025 * Math.sin(T * 0.3 + u.ph); }
    for (let i = 0; i < woofers.length; i++) { const s = 1 + 0.07 * pulse * (i % 2 ? 0.6 : 1); woofers[i].scale.setScalar(s); woofers[i].material.emissiveIntensity = 0.4 + 0.9 * pulse; }
    discs.forEach((d, i) => { if (i !== 0 || !dj) d.rotation.y += dt * 2.6; });
    uiT -= dt; if (uiT <= 0) { uiT = 0.25; paintPlayer(); }
  };
  return S;
}
