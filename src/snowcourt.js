// p33: SNOW COURT for Slime Ball — winter scenery + pooled, fading footprint decals. Built lazily on first use.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const FP_N = 150, FP_LIFE = 7.0, FP_STRIDE = 0.9;

export function createSnowCourt(root, H) {
  const { canvasTex, CX, CZ } = H;
  const g = new THREE.Group(); root.add(g);
  let seed = 7; const rr = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const tmpM = new THREE.Matrix4(), tmpQ = new THREE.Quaternion(), tmpE = new THREE.Euler(), tmpS = new THREE.Vector3(1, 1, 1), tmpP = new THREE.Vector3();
  const place = (geo, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => {
    const c = geo.clone(); tmpQ.setFromEuler(tmpE.set(rx, ry, rz)); tmpM.compose(tmpP.set(x, y, z), tmpQ, tmpS.set(sx, sy, sz)); c.applyMatrix4(tmpM); return c;
  };
  const lam = (c, o = {}) => new THREE.MeshLambertMaterial({ color: c, ...o });
  const snowTex = (base, rep, sparkle) => canvasTex(256, 256, (c) => {
    c.fillStyle = base; c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 2600; i++) { const s = Math.random() * 2.4 + 0.6, l = Math.random(); c.fillStyle = l < 0.5 ? `rgba(150,175,215,${0.05 + Math.random() * 0.12})` : `rgba(255,255,255,${0.12 + Math.random() * 0.3})`; c.fillRect(Math.random() * 256, Math.random() * 256, s, s); }
    if (sparkle) for (let i = 0; i < 50; i++) { c.fillStyle = 'rgba(255,255,255,.95)'; c.fillRect(Math.random() * 256, Math.random() * 256, 1.5, 1.5); }
  }, rep);
  const glowTex = canvasTex(64, 64, (c) => { const gr = c.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,214,130,.95)'); gr.addColorStop(1, 'rgba(255,170,60,0)'); c.fillStyle = gr; c.fillRect(0, 0, 64, 64); });
  const sprite = (x, y, z, s) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); sp.scale.set(s, s, 1); sp.position.set(x, y, z); g.add(sp); return sp; };

  // ---- sky (soft winter dusk) + ground ----
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.); gl_Position = p.xyww; }',
    fragmentShader: `varying vec3 vD; void main(){ float h = vD.y; vec3 c;
      vec3 c0 = vec3(0.93,0.84,0.90), c1 = vec3(0.74,0.80,0.93), c2 = vec3(0.36,0.47,0.74), c3 = vec3(0.17,0.22,0.46);
      if (h < 0.) c = mix(c0, vec3(0.80,0.85,0.95), clamp(-h*4.,0.,1.));
      else if (h < 0.12) c = mix(c0, c1, h/0.12); else if (h < 0.4) c = mix(c1, c2, (h-0.12)/0.28); else c = mix(c2, c3, clamp((h-0.4)/0.5,0.,1.));
      gl_FragColor = vec4(c,1.); }`,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(300, 24, 12), skyMat); sky.renderOrder = -10; sky.frustumCulled = false; g.add(sky);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(260, 260).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: snowTex('#eef4fb', [44, 44], true) })); ground.position.y = -0.03; g.add(ground);
  const court = new THREE.Mesh(new THREE.PlaneGeometry(2 * CX + 1.2, 2 * CZ + 1.2).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: snowTex('#e2ecf8', [7, 4], true) })); court.position.y = -0.01; g.add(court);

  // ---- fence around the edges (low, so cameras can see over it) ----
  const FX = 14.5, FZ = 9.5;
  const post = new THREE.BoxGeometry(0.14, 1.0, 0.14), cap = new THREE.BoxGeometry(0.22, 0.08, 0.22), rail = new THREE.BoxGeometry(1, 0.08, 0.06);
  const woodG = [], capG = [];
  const run = (x0, z0, x1, z1) => {
    const L = Math.hypot(x1 - x0, z1 - z0), n = Math.round(L / 1.9), ang = -Math.atan2(z1 - z0, x1 - x0);
    for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n; woodG.push(place(post, x, 0.5, z)); capG.push(place(cap, x, 1.04, z)); }
    for (const y of [0.35, 0.78]) { woodG.push(place(rail, (x0 + x1) / 2, y, (z0 + z1) / 2, 0, ang, 0, L, 1, 1)); }
  };
  run(-FX, -FZ, FX, -FZ); run(-FX, FZ, FX, FZ); run(FX, -FZ, FX, FZ); run(-FX, -FZ, -FX, FZ);
  g.add(new THREE.Mesh(mergeGeometries(woodG), lam(0x7a5232)));
  g.add(new THREE.Mesh(mergeGeometries(capG), lam(0xf4f8ff)));

  // ---- snowbanks along the fence + scattered mounds ----
  const bankG = [], sph = new THREE.SphereGeometry(1, 8, 6);
  const bank = (x, z, r, sy = 0.38) => bankG.push(place(sph, x, 0.05, z, 0, rr() * 3, 0, r * 1.5, r * sy, r));
  for (let x = -FX - 1; x <= FX + 1; x += 3.2) { bank(x, -FZ - 1.4, 1.1 + rr() * 0.8); bank(x + 1, FZ + 1.4, 1.1 + rr() * 0.8); }
  for (let z = -FZ; z <= FZ; z += 3.4) { bank(FX + 1.5, z, 1.2 + rr() * 0.7); }
  for (let i = 0; i < 8; i++) bank(-FX - 2 - rr() * 3, (rr() - 0.5) * 22, 1 + rr() * 1.1);
  g.add(new THREE.Mesh(mergeGeometries(bankG), lam(0xf2f7ff)));

  // ---- pine trees (merged: green tiers + white snow caps + trunks) ----
  const greenG = [], whiteG = [], trunkG = [];
  const cone = new THREE.ConeGeometry(1, 1, 7), trunk = new THREE.CylinderGeometry(0.14, 0.2, 1, 6);
  const pine = (x, z, s) => {
    trunkG.push(place(trunk, x, 0.5 * s, z, 0, 0, 0, s, s, s));
    for (let i = 0; i < 3; i++) {
      const r = (1.7 - i * 0.42) * s, h = (2.3 - i * 0.2) * s, y = (0.9 + i * 1.15) * s + h / 2;
      greenG.push(place(cone, x, y, z, 0, rr() * 6, 0, r, h, r));
      whiteG.push(place(cone, x, y + h * 0.16, z, 0, 0, 0, r * 0.8, h * 0.62, r * 0.8));
    }
  };
  const pines = [];
  for (let i = 0; i < 90 && pines.length < 30; i++) {
    const x = -14 + rr() * 56, z = (rr() - 0.5) * 56;
    if (Math.abs(z) < FZ + 3 && x < FX + 5) continue;       // keep the court surroundings clear
    if (x > 20 && x < 36 && z > -13 && z < -2) continue;     // cabin lot
    if (z > FZ - 1 && Math.abs(x) < 13) continue;           // keep the player + spectator camera corridor clear
    if (pines.some((p) => Math.hypot(p[0] - x, p[1] - z) < 3.4)) continue;
    pines.push([x, z]); pine(x, z, 0.85 + rr() * 0.8);
  }
  g.add(new THREE.Mesh(mergeGeometries(greenG), lam(0x1f5a3a)));
  g.add(new THREE.Mesh(mergeGeometries(whiteG), lam(0xf4f8ff)));
  g.add(new THREE.Mesh(mergeGeometries(trunkG), lam(0x4a3322)));

  // ---- cabin ----
  const logTex = canvasTex(128, 64, (c) => { c.fillStyle = '#8a5a36'; c.fillRect(0, 0, 128, 64); for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#7a4d2c' : '#946239'; c.fillRect(0, i * 8, 128, 7); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, i * 8 + 7, 128, 1); } }, [2, 1]);
  const cabin = new THREE.Group(); cabin.position.set(27, 0, -7.5); cabin.rotation.y = -Math.PI / 2; g.add(cabin);
  const add = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); cabin.add(m); return m; };
  add(new THREE.BoxGeometry(7, 3, 5), new THREE.MeshLambertMaterial({ map: logTex }), 0, 1.5, 0);
  const roofMat = lam(0x5b3a2a), snowRoof = lam(0xf6faff);
  for (const s of [-1, 1]) {
    add(new THREE.BoxGeometry(8.2, 0.22, 3.3), roofMat, 0, 3.55, s * 1.4, s * 0.55, 0, 0);
    add(new THREE.BoxGeometry(8.3, 0.2, 3.35), snowRoof, 0, 3.7, s * 1.4, s * 0.55, 0, 0);
  }
  add(new THREE.BoxGeometry(0.8, 1.9, 0.8), lam(0x8b8f99), 2.2, 4.0, -0.6); add(new THREE.BoxGeometry(0.95, 0.18, 0.95), snowRoof, 2.2, 5.0, -0.6);
  add(new THREE.BoxGeometry(1.0, 2.0, 0.12), lam(0x4a2c18), -1.3, 1.0, 2.53);
  const winMat = new THREE.MeshBasicMaterial({ color: 0xffd27a });
  add(new THREE.BoxGeometry(1.2, 1.0, 0.1), winMat, 1.6, 1.7, 2.52); add(new THREE.BoxGeometry(1.0, 0.9, 0.1), winMat, -3.52, 1.7, 0.4, 0, Math.PI / 2, 0);
  add(new THREE.BoxGeometry(1.4, 0.08, 0.14), lam(0x4a2c18), 1.6, 1.12, 2.58); add(new THREE.BoxGeometry(0.06, 1.0, 0.12), lam(0x4a2c18), 1.6, 1.7, 2.58);
  add(new THREE.BoxGeometry(7.4, 0.25, 0.4), snowRoof, 0, 3.0, 2.7); // snow ledge
  const glows = [sprite(24.1, 1.7, -5.9, 3.2), sprite(24.1, 1.3, -8.8, 3.0)];

  // ---- snowmen (merged by colour) ----
  const sbody = [], sdark = [], sorange = [], sred = [];
  const ball = new THREE.SphereGeometry(1, 10, 8), coal = new THREE.SphereGeometry(0.06, 5, 4), carrot = new THREE.ConeGeometry(0.07, 0.4, 6), scarf = new THREE.TorusGeometry(0.34, 0.08, 6, 12).rotateX(Math.PI / 2), hat = new THREE.CylinderGeometry(0.22, 0.22, 0.4, 10), brim = new THREE.CylinderGeometry(0.36, 0.36, 0.05, 12);
  const snowman = (x, z, s, ry) => {
    const R = (gx, gy, gz) => { const c = Math.cos(ry), sn = Math.sin(ry); return [x + (gx * c + gz * sn) * s, gy * s, z + (-gx * sn + gz * c) * s]; };
    const sc = (geo, arr, px, py, pz, r, sx = 1, sy = 1, sz = 1, rz = 0) => { const p = R(px, py, pz); arr.push(place(geo, p[0], p[1], p[2], 0, ry, rz, r * sx * s, r * sy * s, r * sz * s)); };
    sc(ball, sbody, 0, 0.62, 0, 0.7); sc(ball, sbody, 0, 1.55, 0, 0.5); sc(ball, sbody, 0, 2.2, 0, 0.36);
    sc(coal, sdark, -0.33, 2.27, 0.13, 1); sc(coal, sdark, -0.33, 2.27, -0.13, 1);
    for (let i = 0; i < 3; i++) sc(coal, sdark, -0.47, 1.72 - i * 0.22, 0, 1);
    sc(carrot, sorange, -0.47, 2.2, 0, 1, 1, 1, 1, Math.PI / 2);
    sc(scarf, sred, 0, 1.88, 0, 1, 1, 1, 1, 0); sdark.push(place(hat, ...R(0, 2.62, 0), 0, ry, 0, s, s, s)); sdark.push(place(brim, ...R(0, 2.42, 0), 0, ry, 0, s, s, s));
  };
  snowman(14.2, 7.6, 1.15, 0.2); snowman(-11.8, -8.1, 0.85, -0.35); snowman(17, -5, 0.95, 0.5);
  g.add(new THREE.Mesh(mergeGeometries(sbody), lam(0xf8fbff))); g.add(new THREE.Mesh(mergeGeometries(sdark), lam(0x222230)));
  g.add(new THREE.Mesh(mergeGeometries(sorange), lam(0xff8a2a))); g.add(new THREE.Mesh(mergeGeometries(sred), lam(0xd83a4a)));

  // ---- lamp posts + string lights (twinkle) ----
  const polesG = [], posts = [];
  for (const [x, z] of [[FX, -FZ], [FX, -3.2], [FX, 3.2], [FX, FZ], [-4.8, -FZ], [4.8, -FZ], [-FX, -FZ], [-4.8, FZ], [4.8, FZ], [-FX, FZ]]) { posts.push([x, z]); polesG.push(place(new THREE.BoxGeometry(0.1, 2.6, 0.1), x, 1.3, z)); }
  g.add(new THREE.Mesh(mergeGeometries(polesG), lam(0x3a3040)));
  // far side then both long sides: link neighbours that sit on the same fence run
  const links = [[0, 1], [1, 2], [2, 3], [0, 4], [4, 5], [5, 6], [3, 7], [7, 8], [8, 9]];
  const wire = [], bulbPos = []; const SAG = 0.32, PER = 6;
  for (const [a, b] of links) {
    const A = posts[a], B = posts[b]; let prev = null;
    for (let i = 0; i <= PER; i++) {
      const t = i / PER, x = A[0] + (B[0] - A[0]) * t, z = A[1] + (B[1] - A[1]) * t, y = 2.55 - Math.sin(t * Math.PI) * SAG, p = new THREE.Vector3(x, y, z);
      if (prev) wire.push(prev, p); prev = p; if (i > 0 && i < PER) bulbPos.push(p.clone());
    }
  }
  g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(wire), new THREE.LineBasicMaterial({ color: 0x1c1822 })));
  const bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.1, 6, 5), new THREE.MeshBasicMaterial({ color: 0xffffff }), bulbPos.length);
  const PAL = [0xff4a5a, 0xffd24a, 0x58e08a, 0x58c8ff, 0xff7ac8], col = new THREE.Color(), cols = bulbPos.map((_, i) => PAL[i % PAL.length]);
  bulbPos.forEach((p, i) => { tmpM.makeTranslation(p.x, p.y, p.z); bulbs.setMatrixAt(i, tmpM); bulbs.setColorAt(i, col.set(cols[i])); });
  bulbs.frustumCulled = false; g.add(bulbs);
  for (const p of [posts[0], posts[3], posts[6], posts[9], posts[2], posts[5]]) glows.push(sprite(p[0], 2.7, p[1], 1.3));

  // ---- light falling snow (one Points draw call) ----
  const NS = 320, sp = new Float32Array(NS * 3), sa = new Float32Array(NS * 2);
  for (let i = 0; i < NS; i++) { sp[i * 3] = -30 + Math.random() * 72; sp[i * 3 + 1] = Math.random() * 16; sp[i * 3 + 2] = -26 + Math.random() * 52; sa[i * 2] = 0.8 + Math.random() * 0.9; sa[i * 2 + 1] = 0.5 + Math.random() * 0.7; }
  const sgeo = new THREE.BufferGeometry(); sgeo.setAttribute('position', new THREE.BufferAttribute(sp, 3)); sgeo.setAttribute('aS', new THREE.BufferAttribute(sa, 2));
  const flake = { uT: { value: 0 } };
  const snow = new THREE.Points(sgeo, new THREE.ShaderMaterial({
    uniforms: flake, transparent: true, depthWrite: false, fog: false,
    vertexShader: `uniform float uT; attribute vec2 aS; void main(){ vec3 p = position; p.y = mod(p.y - uT*aS.x, 16.); p.x += sin(uT*0.6 + aS.x*6.)*0.8; p.z += cos(uT*0.5 + aS.x*4.)*0.6;
      vec4 mv = modelViewMatrix*vec4(p,1.); gl_PointSize = clamp(aS.y*230./-mv.z, 1.6, 6.); gl_Position = projectionMatrix*mv; }`,
    fragmentShader: 'void main(){ float d = length(gl_PointCoord-0.5); if (d > 0.5) discard; gl_FragColor = vec4(1.,1.,1., smoothstep(0.5,0.1,d)*0.85); }',
  }));
  snow.frustumCulled = false; g.add(snow);

  // ---- footprints: one InstancedMesh pool (150), per-instance fade, ~7 s lifetime ----
  const fpTex = canvasTex(32, 64, (c) => {
    c.clearRect(0, 0, 32, 64); c.fillStyle = 'rgba(255,255,255,1)';
    c.beginPath(); c.ellipse(16, 20, 9, 16, 0, 0, Math.PI * 2); c.fill(); c.beginPath(); c.ellipse(16, 51, 7, 8, 0, 0, Math.PI * 2); c.fill();
  });
  const fgeo = new THREE.PlaneGeometry(0.2, 0.36).rotateX(-Math.PI / 2);
  const aA = new THREE.InstancedBufferAttribute(new Float32Array(FP_N), 1); fgeo.setAttribute('aA', aA);
  const fp = new THREE.InstancedMesh(fgeo, new THREE.ShaderMaterial({
    uniforms: { uMap: { value: fpTex } }, transparent: true, depthWrite: false, fog: false,
    vertexShader: 'attribute float aA; varying vec2 vUv; varying float vA; void main(){ vUv = uv; vA = aA; gl_Position = projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }',
    fragmentShader: 'uniform sampler2D uMap; varying vec2 vUv; varying float vA; void main(){ float a = texture2D(uMap, vUv).a * vA * 0.62; if (a < 0.01) discard; gl_FragColor = vec4(0.40,0.50,0.70, a); }',
  }), FP_N);
  fp.frustumCulled = false; fp.renderOrder = 2; g.add(fp);
  const ages = new Float32Array(FP_N).fill(FP_LIFE); let fi = 0, dirty = false;
  tmpM.makeScale(0, 0, 0); for (let i = 0; i < FP_N; i++) fp.setMatrixAt(i, tmpM);
  const _e = new THREE.Euler(), _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3(1, 1, 1), _m = new THREE.Matrix4();
  function stamp(x, z, hx, hz, side) {
    const l = Math.hypot(hx, hz) || 1; hx /= l; hz /= l;
    const px = x + -hz * 0.12 * side, pz = z + hx * 0.12 * side;
    _q.setFromEuler(_e.set(0, Math.atan2(-hx, -hz), 0)); _m.compose(_p.set(px, 0.022, pz), _q, _s);
    fp.setMatrixAt(fi, _m); fp.instanceMatrix.needsUpdate = true; ages[fi] = 0; fi = (fi + 1) % FP_N; dirty = true;
  }
  function clearPrints() { ages.fill(FP_LIFE); for (let i = 0; i < FP_N; i++) aA.array[i] = 0; aA.needsUpdate = true; dirty = false; }
  clearPrints();
  // per-character stepping: a print every FP_STRIDE metres of ground travel, alternating feet
  function step(c, dt) {
    const o = c.obj.position; const s = c._fp || (c._fp = { x: o.x, z: o.z, d: 0, side: 1 });
    if (dt <= 0) { s.x = o.x; s.z = o.z; return; }
    const dx = o.x - s.x, dz = o.z - s.z, m = Math.hypot(dx, dz); s.x = o.x; s.z = o.z;
    if (m > 3) return; // teleport (serve reset)
    if (c.y > 0.08) return;
    s.d += m;
    if (s.d >= FP_STRIDE && m > 0.001) { s.d = 0; s.side = -s.side; stamp(o.x, o.z, dx, dz, s.side); }
  }
  function tick(dt, t) {
    flake.uT.value = t;
    if (dirty) {
      let live = false;
      for (let i = 0; i < FP_N; i++) {
        if (ages[i] >= FP_LIFE) { aA.array[i] = 0; continue; }
        ages[i] += dt; live = true; const k = Math.max(0, 1 - ages[i] / FP_LIFE); aA.array[i] = Math.min(1, k * 2.2) * (0.35 + 0.65 * k);
      }
      aA.needsUpdate = true; dirty = live;
    }
    // twinkle string lights + warm glow
    const ph = Math.floor(t * 2.2);
    if (ph !== tick._ph) { tick._ph = ph; bulbPos.forEach((_, i) => { const on = ((i * 7 + ph * 3) % 5) !== 0; bulbs.setColorAt(i, col.set(cols[i]).multiplyScalar(on ? 1 : 0.35)); }); bulbs.instanceColor.needsUpdate = true; }
    glows.forEach((s2, i) => { s2.material.opacity = 0.7 + Math.sin(t * 2 + i) * 0.12; });
  }
  return { group: g, step, tick, clearPrints, sky: skyMat, stats: { pines: pines.length, bulbs: bulbPos.length, cap: FP_N, life: FP_LIFE } };
}
