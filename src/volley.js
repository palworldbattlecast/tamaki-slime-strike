// SLIME BALL: 2v2 beach volleyball. The blue slime is the ball.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { createSnowCourt } from './snowcourt.js';
import { BALL_BY_ID, loadBalls } from './balls.js';

// Slime Ball uses the same rank tiers/badges as Arena (LITTLE SLIME / SLIME / SUPER SLIME / SLIME SLAYER),
// but keeps its own SR (start 1000) so Arena and Slime Ball progress separately.
const VOLLEY_LS = 'tamakiVolley', SR_BASE = 1000;
let KIT = { tiers: [{ id: 'little', name: 'LITTLE SLIME', min: 0, emblem: 'bronze' }], srTier: (sr) => KIT.tiers[0], emblemHtml: () => '' };
export function setRankKit(k) { KIT = k; }
const EMB_COLOR = { bronze: '#f0b080', silver: '#dfe6f2', plat: '#c9b0ff', gold: '#ffd24a' };

export function loadVolleyRec() {
  let r = {};
  try { r = JSON.parse(localStorage.getItem(VOLLEY_LS) || '{}') || {}; } catch (e) { r = {}; }
  if (r.sr == null) { // migrate the old Puddle..Slime King RP (0..1800) onto the Arena SR scale
    r.sr = SR_BASE + Math.round(Math.max(0, r.rp | 0) * 0.4);
    r.peak = SR_BASE + Math.round(Math.max(0, r.peak | 0) * 0.4);
    const out = { w: r.w | 0, l: r.l | 0, sr: r.sr, peak: r.peak };
    localStorage.setItem(VOLLEY_LS, JSON.stringify(out));
    return out;
  }
  return { w: r.w | 0, l: r.l | 0, sr: Math.max(0, +r.sr || SR_BASE), peak: +r.peak || SR_BASE };
}
export function saveVolleyRec(r) { localStorage.setItem(VOLLEY_LS, JSON.stringify(r)); }

export function volleyRankAt(sr) {
  sr = Math.max(0, Math.round(sr));
  const tier = KIT.srTier(sr);
  let next = null;
  for (const t of KIT.tiers) if (t.min > sr && (next == null || t.min < next)) next = t.min;
  return { tier, name: tier.name, sr, next, color: EMB_COLOR[tier.emblem] || '#fff' };
}
export function volleySkill(sr) { return Math.max(0, Math.min(1, ((sr || SR_BASE) - SR_BASE) / 800)); }
// p8: AI players get their own Slime Ball SR, rolled near the player's SR (±150), and a skill value from it.
export const AI_SR_SPREAD = 150;
// Per-AI skill on the existing 0..1 curve, extended below 0 (down to -0.5) so bots rated under 1000 are a bit
// weaker than today's baseline instead of all identical. Same SR as the player = same skill as before.
export function aiSkillFromSr(sr) { return Math.max(-0.5, Math.min(1, ((sr == null ? SR_BASE : sr) - SR_BASE) / 800)); }
// p24: AI players keep their own persistent Slime Ball SR (per character), so it rises on wins and falls on losses across matches.
const BOT_LS = 'tamakiVolleyBots';
function loadBotSrMap() { try { return JSON.parse(localStorage.getItem(BOT_LS) || '{}') || {}; } catch (e) { return {}; } }
export function getBotSr(id, around) {
  const d = loadBotSrMap();
  if (d[id] == null || !isFinite(+d[id])) { d[id] = rollAiSr(around != null ? around : SR_BASE); try { localStorage.setItem(BOT_LS, JSON.stringify(d)); } catch (e) {} }
  return Math.max(0, Math.round(+d[id]));
}
export function setBotSr(id, sr) { const d = loadBotSrMap(); d[id] = Math.max(0, Math.round(sr)); try { localStorage.setItem(BOT_LS, JSON.stringify(d)); } catch (e) {} }
// SR change for one side of a finished match (same formula the player uses): winners gain, losers lose.
export function volleyDelta(won, a, b, mySr, oppAvg) {
  const margin = Math.abs(a - b), close = Math.min(a, b) >= 9;
  let d = won ? (14 + Math.min(10, Math.round(margin * 1.4)) + (close ? 4 : 0)) : -(close ? 5 : Math.min(a, b) >= 6 ? 8 : 10);
  if (oppAvg != null && isFinite(oppAvg) && mySr != null) {
    const adj = Math.max(-3, Math.min(3, Math.round((oppAvg - mySr) / 50)));
    d = won ? Math.max(14, Math.min(28, d + adj)) : Math.max(-10, Math.min(-5, d + adj));
  }
  return d;
}
export function rollAiSr(playerSr) { return Math.max(0, Math.round((playerSr || SR_BASE) + (Math.random() * 2 - 1) * AI_SR_SPREAD)); }
export function aiRankBadge(sr, cls) { const r = volleyRankAt(sr); return `${KIT.emblemHtml(r.sr, cls)}<span class="vsr" style="color:${r.color}">${r.sr}</span>`; }

export function applyVolleyResult(won, a, b, oppAvg) {
  const rec = loadVolleyRec();
  const before = volleyRankAt(rec.sr);
  const margin = Math.abs(a - b), close = Math.min(a, b) >= 9;
  let d = won ? (14 + Math.min(10, Math.round(margin * 1.4)) + (close ? 4 : 0)) : -(close ? 5 : Math.min(a, b) >= 6 ? 8 : 10);
  // p8: opponents rated above you pay a bit more on a win / cost less on a loss (and vice versa), clamped to the
  // existing +14..+28 and -10..-5 ranges.
  if (oppAvg != null && isFinite(oppAvg)) {
    const adj = Math.max(-3, Math.min(3, Math.round((oppAvg - before.sr) / 50)));
    d = won ? Math.max(14, Math.min(28, d + adj)) : Math.max(-10, Math.min(-5, d + adj));
  }
  rec.sr = Math.max(0, rec.sr + d);
  if (won) rec.w++; else rec.l++;
  if (rec.sr > (rec.peak || 0)) rec.peak = rec.sr;
  saveVolleyRec(rec);
  const after = volleyRankAt(rec.sr);
  return { rec, before, after, delta: after.sr - before.sr, promo: after.name === before.name ? 0 : (after.sr >= before.sr ? 1 : -1) };
}
export function paintVolleyRank() {
  const r = volleyRankAt(loadVolleyRec().sr);
  const btn = document.getElementById('vrankbtn');
  if (btn) { btn.innerHTML = KIT.emblemHtml(r.sr) + ' ' + r.name; btn.style.color = r.color; }
}

export function createVolley(D) {
  const { scene, camera, renderer, charCache, CHAR_DEFS, input, keys, playAction, $, AU, state, hemi, sun, mapRoot } = D;
  const G = 9.0, NET_TOP = 2.35, BR = 0.36, CX = 8, CZ = 4, WIN = 11, NZ = 4.9;
  const root = new THREE.Group(); root.visible = false; scene.add(root);
  const V = { active: false };
  let built = false, tSim = 0;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), q3 = new THREE.Quaternion();
  const SUN_DIR = new THREE.Vector3(1, 0.05, 0.1).normalize();

  // ---------- textures ----------
  function canvasTex(w, h, draw, rep) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
    return t;
  }
  function sandTex(base, rep, ripples) {
    return canvasTex(256, 256, (g) => {
      g.fillStyle = base; g.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 5200; i++) {
        const s = Math.random() * 1.8 + 0.5, l = Math.random();
        g.fillStyle = l < 0.45 ? `rgba(130,80,40,${0.08 + Math.random() * 0.16})` : l < 0.9 ? `rgba(255,240,215,${0.1 + Math.random() * 0.22})` : `rgba(90,60,40,${0.2 + Math.random() * 0.2})`;
        g.fillRect(Math.random() * 256, Math.random() * 256, s, s);
      }
      if (ripples) {
        g.lineWidth = 3;
        for (let i = 0; i < 12; i++) {
          const y0 = (i / 12) * 256 + Math.random() * 8;
          g.strokeStyle = 'rgba(150,95,55,0.10)'; g.beginPath();
          for (let x = 0; x <= 256; x += 8) g.lineTo(x, y0 + Math.sin((x / 256) * Math.PI * 4 + i) * 5);
          g.stroke();
          g.strokeStyle = 'rgba(255,240,220,0.10)'; g.beginPath();
          for (let x = 0; x <= 256; x += 8) g.lineTo(x, y0 + 3 + Math.sin((x / 256) * Math.PI * 4 + i) * 5);
          g.stroke();
        }
      }
    }, rep);
  }

  function setFace() {}

  // ---------- build the beach ----------
  let skyMat, waterMat, ballG, body, ballShadow, marker, puff, torches = [], lineMat; const beachObjs = [];
  function build() {
    built = true;
    // sky dome (gradient + low sun)
    skyMat = new THREE.ShaderMaterial({
      uniforms: { uSun: { value: SUN_DIR } }, side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.); gl_Position = p.xyww; }',
      fragmentShader: `uniform vec3 uSun; varying vec3 vD;
      void main(){ float h = vD.y; vec3 c;
        vec3 c0=vec3(1.0,0.74,0.38), c1=vec3(1.0,0.47,0.40), c2=vec3(0.88,0.34,0.60), c3=vec3(0.47,0.25,0.63), c4=vec3(0.13,0.09,0.32);
        if(h<0.) c = mix(c0*0.85, vec3(0.32,0.18,0.38), clamp(-h*5.,0.,1.));
        else if(h<0.05) c = mix(c0,c1,h/0.05);
        else if(h<0.2) c = mix(c1,c2,(h-0.05)/0.15);
        else if(h<0.46) c = mix(c2,c3,(h-0.2)/0.26);
        else c = mix(c3,c4,clamp((h-0.46)/0.5,0.,1.));
        float s = max(dot(vD,uSun),0.);
        c += vec3(1.0,0.55,0.25)*pow(s,5.)*0.5 + vec3(1.0,0.8,0.45)*pow(s,160.)*0.8;
        float band = smoothstep(0.03,0.07,h)*(1.-smoothstep(0.12,0.24,h));
        float cl = smoothstep(0.55,1.0, sin(atan(vD.z,vD.x)*9.+h*30.)*0.5+0.5 + sin(atan(vD.z,vD.x)*23.)*0.25);
        c = mix(c, vec3(1.0,0.62,0.66), band*cl*0.35);
        c = mix(c, vec3(1.0,0.86,0.5), smoothstep(0.9982,0.9986,s)); c = mix(c, vec3(1.0,0.95,0.75), smoothstep(0.9990,0.9994,s));
        gl_FragColor = vec4(c,1.); }`,
    });
    const sky = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 16), skyMat); sky.renderOrder = -10; sky.frustumCulled = false; root.add(sky);

    // water with sun glitter
    waterMat = new THREE.ShaderMaterial({
      uniforms: { uT: { value: 0 } }, fog: false,
      vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }',
      fragmentShader: `uniform float uT; varying vec3 vW;
      void main(){ float d = clamp((vW.x-30.)/250.,0.,1.);
        vec3 c = mix(vec3(0.25,0.14,0.36), vec3(1.0,0.58,0.45), pow(d,0.55));
        float sz = vW.z - 0.1*vW.x;
        float streak = exp(-abs(sz)/(2.5+d*28.));
        float w = 0.5+0.5*sin(vW.x*1.1+uT*2.2)*sin(vW.z*1.7-uT*1.5+vW.x*0.3);
        c += vec3(1.0,0.72,0.38)*streak*(0.25+0.75*w)*(0.35+0.9*d);
        c += 0.05*sin(vW.x*1.6+uT*1.3+sin(vW.z*0.4))*(1.-d);
        gl_FragColor = vec4(c,1.); }`,
    });
    const water = new THREE.Mesh(new THREE.PlaneGeometry(300, 700).rotateX(-Math.PI / 2), waterMat);
    water.position.set(180, -0.05, 0); root.add(water);
    const foam = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 700).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffe2d0, transparent: true, opacity: 0.55, depthWrite: false }));
    foam.position.set(30.4, -0.02, 0); root.add(foam);

    // beach + court sand
    const beach = new THREE.Mesh(new THREE.PlaneGeometry(130, 160).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: sandTex('#e2b083', [34, 42], true) }));
    beach.position.set(-34, -0.03, 0); root.add(beach);
    const court = new THREE.Mesh(new THREE.PlaneGeometry(2 * CX + 1.2, 2 * CZ + 1.2).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: sandTex('#f0cc9c', [7, 4], false) }));
    court.position.y = -0.01; root.add(court);
    beachObjs.push(...root.children); // p33: everything so far is the beach scenery (sky, water, sand)
    lineMat = new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0x777777 });
    const lines = [];
    const strip = (w, d, x, z) => { const g = new THREE.BoxGeometry(w, 0.02, d); g.translate(x, 0.005, z); lines.push(g); };
    strip(2 * CX + 0.1, 0.1, 0, CZ); strip(2 * CX + 0.1, 0.1, 0, -CZ); strip(0.1, 2 * CZ, CX, 0); strip(0.1, 2 * CZ, -CX, 0);
    strip(0.06, 2 * CZ, 3, 0); strip(0.06, 2 * CZ, -3, 0);
    root.add(new THREE.Mesh(mergeGeometries(lines), lineMat));

    // net
    const postMat = new THREE.MeshLambertMaterial({ color: 0x2a62c8 }), padMat = new THREE.MeshLambertMaterial({ color: 0xf4f1ea });
    for (const s of [-1, 1]) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.75, 10), postMat); p.position.set(0, 1.375, s * NZ); root.add(p);
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.5, 12), padMat); pad.position.set(0, 0.75, s * NZ); root.add(pad);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), postMat); cap.position.set(0, 2.78, s * NZ); root.add(cap);
    }
    const meshTex = canvasTex(32, 32, (g) => { g.clearRect(0, 0, 32, 32); g.strokeStyle = 'rgba(20,18,30,1)'; g.lineWidth = 3; g.strokeRect(0, 0, 32, 32); }, [64, 7]);
    const netMesh = new THREE.Mesh(new THREE.PlaneGeometry(2 * NZ - 0.2, 1.0), new THREE.MeshBasicMaterial({ map: meshTex, transparent: true, alphaTest: 0.25, side: THREE.DoubleSide, depthWrite: false }));
    netMesh.rotation.y = Math.PI / 2; netMesh.position.set(0, NET_TOP - 0.55, 0); root.add(netMesh);
    const bandMat = new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0x888888 });
    const top = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.1, 2 * NZ), bandMat); top.position.set(0, NET_TOP - 0.05, 0); root.add(top);
    const bot = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.05, 2 * NZ), bandMat); bot.position.set(0, NET_TOP - 1.05, 0); root.add(bot);
    for (const s of [-1, 1]) {
      const side = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.0, 0.06), bandMat); side.position.set(0, NET_TOP - 0.55, s * CZ); root.add(side);
      const antTex = canvasTex(4, 32, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#e8243c'; g.fillRect(0, i * 4, 4, 4); } });
      const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.8, 6), new THREE.MeshBasicMaterial({ map: antTex })); ant.position.set(0, NET_TOP + 0.3, s * CZ); root.add(ant);
    }

    const mB = root.children.length;
    // palms (silhouettes) + island
    const palmGeos = [];
    function palm(x, z, h, lean, rot) {
      const pts = []; for (let i = 0; i <= 6; i++) { const t = i / 6; pts.push(new THREE.Vector3(x + Math.sin(rot) * lean * t * t, h * t, z + Math.cos(rot) * lean * t * t)); }
      palmGeos.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 10, 0.2, 5).toNonIndexed());
      const tip = pts[6];
      for (let i = 0; i < 8; i++) {
        const g = new THREE.PlaneGeometry(3.4, 0.75, 8, 1); const pa = g.attributes.position;
        for (let k = 0; k < pa.count; k++) { const px = pa.getX(k) + 1.7; const w = Math.sin((px / 3.4) * Math.PI); pa.setY(k, pa.getY(k) * (0.25 + w)); pa.setZ(k, -Math.pow(px / 3.4, 2) * 1.4); pa.setX(k, px); }
        g.rotateX(-Math.PI / 2 + 0.25); g.rotateY((i / 8) * Math.PI * 2 + rnd(-0.2, 0.2)); g.translate(tip.x, tip.y, tip.z);
        palmGeos.push(g.toNonIndexed());
      }
    }
    [[26, -12, 9, 2.2, 2.4], [24, -16, 7.5, 1.6, 3.6], [27, 13, 10, 2.6, 0.6], [22, 18, 8, 1.8, -0.4], [31, 26, 9, 2, 1], [32, -26, 10, 2.4, 2],
      [4, -15, 8.5, 2.2, 3.1], [-2, -16, 7, 1.5, 2.6], [5, 15.5, 9, 2.4, 0.2], [-3, 17, 7.5, 1.6, -0.5], [14, -19, 8, 2, 3], [14, 20, 8.5, 2, 0]].forEach((p) => palm(...p));
    const silMat = new THREE.MeshBasicMaterial({ color: 0x2c1636, side: THREE.DoubleSide });
    root.add(new THREE.Mesh(mergeGeometries(palmGeos), silMat));
    const isl = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x5a2c5c, fog: false }));
    isl.scale.set(30, 7, 12); isl.position.set(240, -0.5, -70); root.add(isl);
    const isl2 = isl.clone(); isl2.scale.set(18, 4, 8); isl2.position.set(230, -0.5, 40); root.add(isl2);

    // beach umbrella + cooler near the camera side, tiki torches at the corners
    const umb = new THREE.Group();
    const stripes = canvasTex(256, 8, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#fff6e8' : '#ff4f7a'; g.fillRect(i * 32, 0, 32, 8); } });
    const canopy = new THREE.Mesh(new THREE.ConeGeometry(2.0, 0.8, 16, 1, true), new THREE.MeshLambertMaterial({ map: stripes, side: THREE.DoubleSide }));
    canopy.position.y = 2.6; umb.add(canopy);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.8, 6), new THREE.MeshLambertMaterial({ color: 0xffffff })); pole.position.y = 1.4; umb.add(pole);
    umb.position.set(-7, 0, 7.6); umb.rotation.z = 0.12; root.add(umb);
    const towel = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 2.0).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: canvasTex(16, 64, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = ['#3ad0ff', '#fff', '#ffcf3a', '#fff'][i % 4]; g.fillRect(0, i * 8, 16, 8); } }) }));
    towel.position.set(-8.4, 0.01, 6.8); towel.rotation.y = 0.4; root.add(towel);
    const cooler = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.5, 0.45), new THREE.MeshLambertMaterial({ color: 0x2fa4ff })); cooler.position.set(-5.6, 0.25, 6.6); root.add(cooler);
    const lid = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.1, 0.5), new THREE.MeshLambertMaterial({ color: 0xffffff })); lid.position.set(-5.6, 0.55, 6.6); root.add(lid);
    const flameMat = new THREE.MeshBasicMaterial({ color: 0xffa23a });
    const glowTex = canvasTex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,190,90,.9)'); gr.addColorStop(1, 'rgba(255,120,40,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
    for (const [x, z] of [[-10.5, -6], [-10.5, 6], [10.5, -6], [10.5, 6], [0, -6.5], [0, 6.5]]) {
      const pole2 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 2, 6), new THREE.MeshLambertMaterial({ color: 0x6b4426 })); pole2.position.set(x, 1, z); root.add(pole2);
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.1, 0.3, 8), new THREE.MeshLambertMaterial({ color: 0x3a2414 })); cup.position.set(x, 2.1, z); root.add(cup);
      const fl = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.5, 8), flameMat); fl.position.set(x, 2.45, z); root.add(fl);
      const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); gl.scale.set(1.6, 1.6, 1); gl.position.set(x, 2.45, z); root.add(gl);
      torches.push({ fl, gl, ph: Math.random() * 6 });
    }

    beachObjs.push(...root.children.slice(mB)); // palms, island, umbrella, towel, cooler, tiki torches
    // ball: official in-game blue slime model, scaled to volleyball size and centered on the hitbox
    ballG = new THREE.Group(); root.add(ballG);
    body = new THREE.Group(); ballG.add(body);
    const proto = D.slimeProto && D.slimeProto.blue;
    if (proto) {
      const slime = proto.clone(true);
      slime.traverse((o) => { if (o.isMesh && o.material) o.material = ballTintMat(o.material); });
      body.add(slime);
      slime.updateMatrixWorld(true);
      const bb = new THREE.Box3().setFromObject(slime), sz = bb.getSize(new THREE.Vector3()), ctr = bb.getCenter(new THREE.Vector3());
      slime.position.x -= ctr.x; slime.position.y -= ctr.y; slime.position.z -= ctr.z;
      const s = (2 * BR) / Math.max(sz.x, sz.y, sz.z, 0.01);
      body.scale.setScalar(s);
      // body.scale is also used for squash, so bake the fit into the slime itself
      slime.scale.multiplyScalar(s);
      body.scale.setScalar(1);
    } else {
      body.add(new THREE.Mesh(new THREE.SphereGeometry(BR, 20, 14), new THREE.MeshStandardMaterial({ color: 0x3f8dff, roughness: 0.3 })));
    }
    const shTex = canvasTex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(40,10,40,.55)'); gr.addColorStop(1, 'rgba(40,10,40,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
    ballShadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false })); root.add(ballShadow);
    marker = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.56, 28).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x5dff9a, transparent: true, opacity: 0.85, depthWrite: false })); root.add(marker);
    puff = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.7, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xfff0d8, transparent: true, opacity: 0, depthWrite: false })); root.add(puff);
    V.shadowTex = shTex;
  }

  // ---------- p33: courts (BEACH is the default; SNOW is a winter variant) ----------
  const COURT_LS = 'tamakiVbCourt';
  V.getCourt = () => { try { return localStorage.getItem(COURT_LS) === 'snow' ? 'snow' : 'beach'; } catch (e) { return 'beach'; } };
  V.setCourt = (id) => { try { localStorage.setItem(COURT_LS, id === 'snow' ? 'snow' : 'beach'); } catch (e) {} };
  // ---------- p33: equipped Slime Ball color (shared uniforms; default blue leaves the original look untouched) ----------
  const ballU = { uTint: { value: new THREE.Color(0xffffff) }, uOn: { value: 0 } };
  let ballRainbow = false;
  function ballTintMat(mat) {
    const m = mat.clone();
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uTint = ballU.uTint; sh.uniforms.uOn = ballU.uOn;
      sh.fragmentShader = 'uniform vec3 uTint;\nuniform float uOn;\n' + sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
      if (uOn > 0.5) { vec3 c0 = diffuseColor.rgb; float mx = max(c0.r, max(c0.g, c0.b)), mn = min(c0.r, min(c0.g, c0.b)); float sat = (mx - mn) / max(mx, 0.001); float lum = dot(c0, vec3(0.299, 0.587, 0.114));
        float keep = 1.0 - smoothstep(0.12, 0.34, sat);
        diffuseColor.rgb = mix(uTint * (0.4 + 1.25 * lum), c0, keep); }`);
    };
    m.customProgramCacheKey = () => 'vbBallTint';
    return m;
  }
  function applyBall() {
    const id = V.spec ? 'blue' : loadBalls().equipped, b = BALL_BY_ID[id] || BALL_BY_ID.blue;
    ballRainbow = !!b.rainbow;
    if (b.color == null) ballU.uOn.value = 0; else { ballU.uOn.value = 1; ballU.uTint.value.set(b.color); }
  }
  let snow = null, snowOn = false;
  function applyCourt() {
    const c = V.getCourt(); snowOn = c === 'snow';
    beachObjs.forEach((o) => { o.visible = !snowOn; });
    if (snowOn && !snow) snow = createSnowCourt(root, { canvasTex, CX, CZ });
    if (snow) { snow.group.visible = snowOn; snow.clearPrints(); }
    if (snowOn) {
      lineMat.color.set(0x35507a); lineMat.emissive.set(0x1b2a48);
      scene.background.set(0xc4d3ea); scene.fog.color.set(0xcad8ec); scene.fog.near = 38; scene.fog.far = 130;
      hemi.color.set(0xe6efff); hemi.groundColor.set(0xa8b6d8); hemi.intensity = 2.3;
      sun.color.set(0xfff0dc); sun.intensity = 1.5; sun.position.set(-22, 22, 8);
      renderer.toneMappingExposure = 1.05;
    } else { lineMat.color.set(0xffffff); lineMat.emissive.set(0x777777); }
  }

  // ---------- characters ----------
  const BONES = ['RightArm', 'RightForeArm', 'RightHand', 'LeftArm', 'LeftForeArm', 'LeftHand'];
  function findBones(ch) {
    if (ch.vbBones) return ch.vbBones;
    const b = {}; ch.model.traverse((o) => { if (!o.isBone) return; for (const n of BONES) if (new RegExp(n + '$').test(o.name) && !(n === 'RightArm' && /ForeArm$/.test(o.name)) && !(n === 'LeftArm' && /ForeArm$/.test(o.name))) b[n] = o; });
    return (ch.vbBones = b);
  }
  function aimBone(bone, child, dir, w) {
    if (!bone || !child || w <= 0.001) return;
    bone.getWorldPosition(v1); child.getWorldPosition(v2);
    v2.sub(v1).normalize();
    q1.setFromUnitVectors(v2, dir);
    bone.getWorldQuaternion(q2); q1.multiply(q2);
    bone.parent.getWorldQuaternion(q3).invert(); q3.multiply(q1);
    bone.quaternion.slerp(q3, w);
    bone.updateMatrixWorld(true);
  }
  const dTmp = new THREE.Vector3();
  function poseArm(c, side, dirArm, dirFore, w) {
    const b = c.bones, A = b[side + 'Arm'], F = b[side + 'ForeArm'], H = b[side + 'Hand'];
    dTmp.set(...dirArm).normalize().applyQuaternion(c.obj.quaternion); aimBone(A, F, dTmp.clone(), w);
    dTmp.set(...dirFore).normalize().applyQuaternion(c.obj.quaternion); aimBone(F, H, dTmp.clone(), w);
  }
  function applyPose(c) {
    const a = c.anim; if (!a) return;
    a.t += c.dtAnim;
    const k = a.t / a.dur;
    if (k >= 1) { c.anim = null; return; }
    c.obj.updateMatrixWorld(true);
    const env = Math.min(1, k / 0.15, (1 - k) / 0.25);
    if (a.type === 'bump') { poseArm(c, 'Right', [-0.15, -0.6, 1], [0.05, -0.55, 1], env); poseArm(c, 'Left', [0.15, -0.6, 1], [-0.05, -0.55, 1], env); }
    else if (a.type === 'set') { poseArm(c, 'Right', [-0.35, 1, 0.4], [-0.1, 1, 0.55], env); poseArm(c, 'Left', [0.35, 1, 0.4], [0.1, 1, 0.55], env); }
    else if (a.type === 'spike' || a.type === 'serve') {
      const back = k < 0.28;
      poseArm(c, 'Right', back ? [-0.35, 0.8, -0.6] : [-0.15, 0.1, 1], back ? [-0.2, 1, -0.3] : [-0.1, -0.3, 1], env);
      poseArm(c, 'Left', [0.35, 0.9, 0.6], [0.2, 0.8, 0.8], env * 0.8);
    } else if (a.type === 'cheer') {
      const wv = Math.sin(a.t * 10) * 0.25;
      poseArm(c, 'Right', [-0.55 + wv, 1, 0.15], [-0.3, 1, 0.1], env); poseArm(c, 'Left', [0.55 - wv, 1, 0.15], [0.3, 1, 0.1], env);
    }
  }
  const anim = (c, type, dur) => { c.anim = { type, t: 0, dur }; };

  let P = null; // player entity
  const team = [[], []];
  let all = [];
  function makeEnt(ch, obj, isPlayer, t, name) {
    const c = { ch, obj, isPlayer, team: t, name, y: 0, vy: 0, anim: null, cd: 0, loco: null, mode: 'defend', tx: obj.position.x, tz: obj.position.z, react: 0, err: { x: 0, z: 0 }, whiff: false, bones: findBones(ch), dtAnim: 0, speed: isPlayer ? 5.7 : t === 0 ? 4.55 + 0.35 * (V.skill || 0) : 4.25 + 0.95 * (V.skill || 0) };
    if (!isPlayer) {
      const sh = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: V.shadowTex, transparent: true, depthWrite: false }));
      root.add(sh); c.shadow = sh;
    }
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.62, 28).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: t === 0 ? (isPlayer ? 0x5dff9a : 0x7ad8ff) : 0xff6a6a, transparent: true, opacity: isPlayer ? 0.9 : 0.55, depthWrite: false }));
    ring.position.y = 0.02; root.add(ring); c.ring = ring;
    return c;
  }

  // ---------- match state ----------
  const B = { p: new THREE.Vector3(), v: new THREE.Vector3(), live: false, touches: [0, 0], lastTeam: null, last: null, lock: 0, squash: 0, faceT: 0, netHit: false, spike: false };
  const M = { score: [0, 0], serving: 0, sIdx: [0, 0], phase: 'serve', t: 0, server: null, served: false, aimZ: 0, over: false };
  let matchSt = { points: 0, assists: 0, spikes: 0, aces: 0, char: 'anko' }, rally = [];
  let hitBuf = 0, jumpBuf = 0;
  const sgn = (t) => (t === 0 ? -1 : 1);

  function msg(text, cls = '', dur = 1.4) {
    const el = $('vmsg'); el.textContent = text; el.className = cls; void el.offsetWidth; el.classList.add('show');
    clearTimeout(msg.tm); if (dur) msg.tm = setTimeout(() => el.classList.remove('show'), dur * 1000);
  }
  function hud() {
    $('vsa').textContent = M.score[0]; $('vsb').textContent = M.score[1];
    $('vta').classList.toggle('srv', M.serving === 0); $('vtb').classList.toggle('srv', M.serving === 1);
    const mp = M.score.some((s, i) => s >= WIN - 1 && s > M.score[1 - i]);
    $('vmid').textContent = mp ? 'MATCH POINT' : `FIRST TO ${WIN}`;
  }

  function predict(yh = 1.0) {
    const vy = B.v.y, d = vy * vy + 2 * G * (B.p.y - yh);
    const t = d > 0 ? (vy + Math.sqrt(d)) / G : 0;
    return { x: B.p.x + B.v.x * t, z: B.p.z + B.v.z * t, t };
  }
  function clearsNet(x0, y0, vx, vy) {
    if (Math.sign(x0) === 0 || vx === 0 || Math.sign(-x0 / vx) < 0) return true;
    const tc = -x0 / vx; if (tc < 0) return true;
    return y0 + vy * tc - 0.5 * G * tc * tc > NET_TOP + BR + 0.12;
  }
  function launch(tx, tz, apex, ty = 0.9) {
    for (let i = 0; i < 6; i++) {
      const vy = Math.sqrt(2 * G * Math.max(0.3, apex - B.p.y));
      const T = vy / G + Math.sqrt(2 * Math.max(0.05, apex - ty) / G);
      const vx = (tx - B.p.x) / T, vz = (tz - B.p.z) / T;
      if (clearsNet(B.p.x, B.p.y, vx, vy) || Math.sign(tx) === Math.sign(B.p.x) || i === 5) { B.v.set(vx, vy, vz); return; }
      apex += 0.6;
    }
  }
  function drive(tx, tz, T, ty = 0.4, check = true) {
    for (let i = 0; i < 8; i++) {
      const vx = (tx - B.p.x) / T, vz = (tz - B.p.z) / T, vy = (ty - B.p.y + 0.5 * G * T * T) / T;
      if (!check || clearsNet(B.p.x, B.p.y, vx, vy) || i === 7) { B.v.set(vx, vy, vz); return; }
      T *= 1.12;
    }
  }
  function partner(c) { return team[c.team].find((o) => o !== c); }

  function contact(c, kind) {
    B.touches[c.team]++; B.last = c; B.lastTeam = c.team; B.lock = 0.22; B.netHit = false; B.spike = kind === 'spike';
    rally.push({ who: c, kind, team: c.team });
    if (c.isPlayer && kind === 'spike' && matchSt) matchSt.spikes++;
    c.cd = 0.35; B.squash = 1; B.tumble = 0.4;
    setFace(kind === 'spike' ? 'wow' : 'hit', 0.3);
    if (kind === 'spike') { AU.splat(); anim(c, 'spike', 0.55); if (c.y < 0.05) c.vy = 6.2; msg(c.isPlayer ? 'SPIKE!' : 'SPIKE!', 'spike', 0.8); }
    else if (kind === 'set') { AU.pop(); anim(c, 'set', 0.5); }
    else { AU.pop(); anim(c, 'bump', 0.5); }
    assign();
  }
  function bestTarget(t) { // open spot on the opponent court (t = receiving team)
    let best = null, bd = -1;
    for (let i = 0; i < 3; i++) {
      const x = sgn(t) * rnd(2.2, 7.2), z = rnd(-3.4, 3.4);
      const d = Math.min(...team[t].map((o) => Math.hypot(o.obj.position.x - x, o.obj.position.z - z))) + Math.random() * 1.2;
      if (d > bd) { bd = d; best = { x, z }; }
    }
    return best;
  }
  function attack(c, spikeOK, aim) {
    const o = 1 - c.team;
    let tg = bestTarget(o);
    if (aim) tg = aim;
    if (c.bot) {
      const r = Math.random();
      const skA = c.skill != null ? c.skill : (V.skill || 0), miss = 0.07 * (1.25 - 0.6 * skA);
      if (r < miss) tg = Math.random() < 0.5 ? { x: tg.x, z: Math.sign(tg.z || 1) * (CZ + rnd(0.6, 1.6)) } : { x: sgn(o) * (CX + rnd(0.8, 2)), z: tg.z };
      else if (r < miss + 0.03 * (1.2 - 0.5 * skA) && spikeOK) { contact(c, 'spike'); drive(sgn(o) * 1.2, tg.z, 0.5, 1.6, false); return; }
    }
    if (spikeOK) { contact(c, 'spike'); drive(tg.x, tg.z, !c.bot ? 0.62 : rnd(0.82, 1.0)); }
    else { contact(c, 'set'); launch(tg.x, tg.z, rnd(3.6, 4.6)); }
  }
  function aiHit(c) {
    const t = B.touches[c.team], pt = partner(c), px = c.obj.position.x;
    const nearNet = Math.abs(px) < 3.6, high = B.p.y > 2.05;
    if (t >= 2 || (t >= 1 && (nearNet || !pt.bot))) { attack(c, nearNet && high); return; }
    if (t === 1 && Math.random() < 0.55 && nearNet && high) { attack(c, true); return; }
    // pass to partner: to the player directly, or to a setting spot at the net for an AI partner
    let tx, tz;
    if (!pt.bot) { tx = clamp(pt.obj.position.x + 0.3, -7.5, -0.9); tz = clamp(pt.obj.position.z, -3.5, 3.5); }
    else { tx = sgn(c.team) * 1.7; tz = clamp(pt.obj.position.z, -2.8, 2.8); }
    contact(c, t === 0 ? 'bump' : 'set');
    launch(tx, tz, rnd(3.8, 4.5), 1.3);
  }
  function playerHit() {
    const c = P, t = B.touches[0], px = c.obj.position.x;
    const nearNet = Math.abs(px) < 3.8, high = B.p.y > 2.0;
    const mx = input.mx + ((keys.KeyD || keys.ArrowRight) ? 1 : 0) - ((keys.KeyA || keys.ArrowLeft) ? 1 : 0);
    const my = input.my + ((keys.KeyS || keys.ArrowDown) ? 1 : 0) - ((keys.KeyW || keys.ArrowUp) ? 1 : 0);
    const aimZ = Math.abs(mx) > 0.25 ? clamp(mx, -1, 1) * 3.2 : null;
    const aim = aimZ != null ? { x: rnd(3, 6.5), z: aimZ } : null;
    if (nearNet && high) { attack(c, true, aim); return; }
    const mate = partner(c);
    if (t >= 2 || my < -0.45) { attack(c, false, aim); return; }
    contact(c, t === 0 ? 'bump' : 'set');
    launch(-1.5, clamp(mate.obj.position.z, -3, 3), rnd(4.0, 4.6), 1.3);
  }
  function reachOK(c, rh) {
    const dx = B.p.x - c.obj.position.x, dz = B.p.z - c.obj.position.z;
    const top = 2.3 + c.y + (!c.bot ? 0.6 : 0.35);
    const side = c.team === 0 ? B.p.x < 0.5 : B.p.x > -0.5;
    return side && Math.hypot(dx, dz) <= rh && B.p.y >= 0.2 && B.p.y <= top;
  }

  function assign() {
    const L = predict(1.0); const side = L.x < 0 ? 0 : 1;
    V.landing = L;
    for (const T of [0, 1]) for (const c of team[T]) {
      if (!c.bot) continue;
      const sk = c.skill != null ? c.skill : (V.skill || 0);
      c.react = rnd(0.28 - 0.18 * sk, 0.36 - 0.20 * sk);
      c.whiff = Math.random() < (T === 1 ? 0.085 * (1 - 0.7 * sk) : 0.05 * (1 - 0.5 * sk));
      const big = Math.random() < (T === 1 ? 0.13 * (1 - 0.65 * sk) : 0.08);
      const spread = big ? 2.6 - 1.4 * sk : 0.75 - 0.35 * sk;
      c.err.x = (Math.random() - 0.5) * spread; c.err.z = (Math.random() - 0.5) * spread;
      if (T !== side) { c.mode = 'defend'; continue; }
      const pt = partner(c), last = B.touches[T] > 0 ? B.last : null;
      const dMe = Math.hypot(c.obj.position.x - L.x, c.obj.position.z - L.z), dPt = Math.hypot(pt.obj.position.x - L.x, pt.obj.position.z - L.z);
      if (c === last) c.mode = 'support';
      else if (pt === last) c.mode = 'chase';
      else c.mode = (!pt.bot ? dMe < dPt + 0.8 : dMe <= dPt) ? 'chase' : 'support';
    }
  }

  // ---------- serve / points ----------
  function place(c, x, z) { c.obj.position.set(x, 0, z); c.tx = x; c.tz = z; c.y = 0; c.vy = 0; }
  function setupServe() {
    const s = M.serving, r = 1 - s, srv = team[s][M.sIdx[s]], mate = partner(srv);
    M.server = srv; M.phase = 'serve'; M.t = 0; M.served = false; B.live = false; B.touches = [0, 0]; B.last = null; B.lastTeam = s; B.netHit = false; B.spike = false;
    const lane = M.sIdx[s] ? 1.4 : -1.4;
    place(srv, sgn(s) * (CX + 0.9), !srv.bot ? lane : clamp(lane + rnd(-2.2, 2.2), -CZ + 0.4, CZ - 0.4)); place(mate, sgn(s) * 2.3, -lane * 0.8);
    place(team[r][0], sgn(r) * 5.2, -2.0); place(team[r][1], sgn(r) * 5.2, 2.0);
    for (const c of all) { c.mode = 'hold'; c.anim = null; c.obj.rotation.y = c.team === 0 ? Math.PI / 2 : -Math.PI / 2; }
    setFace('smug');
    hud();
    if (!srv.bot) msg('TAP HIT TO SERVE', 'serve', 0);
    else msg(`${srv.name} SERVES`, 'serve', 1.0);
  }
  function doServe() {
    const s = M.serving, srv = M.server, r = 1 - s;
    M.phase = 'rally'; M.served = true; B.live = true;
    $('vmsg').classList.remove('show');
    anim(srv, 'serve', 0.55); AU.pop(); B.squash = 1; setFace('hit', 0.3);
    let tz = !srv.bot ? (Math.abs(M.aimZ) > 0.25 ? M.aimZ * 3.2 : rnd(-3, 3)) : rnd(-3.3, 3.3);
    let tx = sgn(r) * rnd(3.5, 7.2), apex = rnd(4.4, 5.2);
    if (srv.bot && Math.random() < 0.06) { if (Math.random() < 0.5) tz = Math.sign(tz || 1) * (CZ + 1.2); else tx = sgn(r) * (CX + 1.5); }
    launch(tx, tz, apex);
    B.touches = [0, 0]; B.touches[s] = 1; B.last = srv; B.lastTeam = s; B.lock = 0.3;
    rally = [{ who: srv, kind: 'serve', team: s }];
    assign();
  }
  function noteVolleyPoint(winner) {
    if (!matchSt || winner !== 0) { rally = []; return; }
    matchSt.points++;
    const last = rally[rally.length - 1];
    const opp = rally.some((r) => r.team === 1);
    if (last && last.who && last.who.isPlayer && last.kind === 'serve' && !opp) matchSt.aces++;
    else if (last && last.who && last.team === 0 && !last.who.isPlayer && rally.some((r) => r.who && r.who.isPlayer && r.kind !== 'serve')) matchSt.assists++;
    rally = [];
  }
  function point(winner, why) {
    B.live = false; M.phase = 'point'; M.t = 0;
    M.score[winner]++;
    noteVolleyPoint(winner);
    setFace(why === 'out' ? 'smug' : 'dizzy', 9);
    if (winner !== M.serving) { M.serving = winner; M.sIdx[winner] = (M.sIdx[winner] + 1) % 2; }
    const you = winner === 0;
    msg((why === 'out' ? 'OUT! ' : why === 'net' ? 'NET! ' : '') + (you ? 'POINT!' : 'THEIR POINT'), you ? 'good' : 'bad', 1.5);
    if (you) AU.chime(); else AU.splat();
    for (const c of team[winner]) anim(c, 'cheer', 1.5);
    hud();
    const [a, b] = M.score;
    if ((a >= WIN || b >= WIN) && Math.abs(a - b) >= 2) { M.phase = 'won'; M.t = 0; M.winner = winner; }
  }
  function showWin() {
    const you = M.winner === 0;
    const spec = !!V.spec;
    const avg = (T) => team[T].length ? team[T].reduce((x, c) => x + (c.sr || 0), 0) / team[T].length : null;
    const oppAvg = avg(1), myAvg = avg(0);
    const srFrom = new Map(), srDelta = new Map();
    let res;
    if (spec) { // p24: spectate result is display-only for the player; only the bots' SR changes
      const rec = loadVolleyRec(); const r0 = volleyRankAt(rec.sr);
      res = { rec, before: r0, after: r0, delta: 0, promo: 0 };
    } else {
      res = applyVolleyResult(you, M.score[0], M.score[1], oppAvg);
      P.sr = res.after.sr;
    }
    // p24: every AI gains SR on a win and loses SR on a loss; saved per character so it persists
    for (const c of all) {
      if (!c.bot) continue;
      const won = c.team === M.winner;
      const from = c.sr || 1000;
      const d = volleyDelta(won, M.score[0], M.score[1], from, c.team === 0 ? oppAvg : myAvg);
      srFrom.set(c, from); c.sr = Math.max(0, from + d); srDelta.set(c, c.sr - from);
      if (c.cid) setBotSr(c.cid, c.sr);
    }
    if (!spec) srDelta.set(P, res.delta);
    for (const [c, el] of plates) if (c.isPlayer) { const r = volleyRankAt(c.sr); el.innerHTML = `<b>${c.name}</b>${KIT.emblemHtml(c.sr)}<span style="color:${r.color}">${r.sr}</span>`; }
    if (!spec) { try { if (D.recordVolleyMatch) D.recordVolleyMatch({ won: you, a: M.score[0], b: M.score[1], points: matchSt.points, assists: matchSt.assists, spikes: matchSt.spikes, aces: matchSt.aces, char: matchSt.char || state.char }); } catch (e) {} }
    const wName = (T) => 'TEAM ' + team[T][0].name;
    $('vwint').textContent = spec ? `${wName(M.winner)} WINS! 🏆` : you ? 'YOU WIN! 🏆' : 'DEFEAT';
    $('vwins').textContent = spec ? `${team[0][0].name} ${M.score[0]} – ${M.score[1]} ${team[1][0].name}  ·  SPECTATE · YOUR SR UNCHANGED` : `${M.score[0]} – ${M.score[1]}  ·  RECORD ${res.rec.w}W ${res.rec.l}L`;
    const sign = res.delta >= 0 ? '+' : '−';
    const rr = $('vrankres');
    if (rr) rr.innerHTML = spec ? `<b style="color:#9fe8ff">SPECTATE RESULT</b> · bots' SR updated` : `${KIT.emblemHtml(res.after.sr, 'lg')} <b style="color:${res.delta < 0 ? '#ff5a6a' : res.after.color}">${sign}${Math.abs(res.delta)} SR</b>  ·  ${res.after.name} · ${res.after.sr}` +
      (res.promo === 1 ? `<div class="vpromo up">PROMOTED TO ${res.after.name}!</div>` : res.promo === -1 ? `<div class="vpromo down">DEMOTED TO ${res.after.name}</div>` : '');
    const cell = (c) => { const r = volleyRankAt(c.sr), d = srDelta.get(c) || 0; return `<div class="vlp ${c.team === 0 ? 'ally' : 'foe'}${c.isPlayer && !spec ? ' me' : ''}"><b>${c.isPlayer && !spec ? 'YOU' : c.name}</b>${KIT.emblemHtml(c.sr)}<span style="color:${r.color}">${r.name} · SR ${r.sr}</span><em class="vld ${d < 0 ? 'neg' : 'pos'}">${d < 0 ? '−' : '+'}${Math.abs(d)}</em></div>`; };
    let lb = $('vlineup');
    if (!lb && rr) { lb = document.createElement('div'); lb.id = 'vlineup'; rr.after(lb); }
    if (lb) lb.innerHTML = `<div class="vlpcol"><small>${spec ? wName(0) : 'YOUR TEAM'}</small>${team[0].map(cell).join('')}</div><div class="vlpcol"><small>${spec ? wName(1) : 'OPPONENTS'}${!spec && oppAvg != null ? ' · AVG SR ' + Math.round(oppAvg) : ''}</small>${team[1].map(cell).join('')}</div>`;
    if (!spec) paintVolleyRank(); hud();
    // p10 victory stage: the two winners dance side by side, SR ticks up above each, then the results panel
    // p24: on a defeat the player's team is shown instead, with their SR counting DOWN in red
    const W = spec ? team[M.winner] : team[0]; // players see their own team: winners counting up, or losers counting down
    const items = W.map((c, i) => {
      const from = srFrom.has(c) ? srFrom.get(c) : c.isPlayer ? res.before.sr : c.sr, to = c.sr;
      c.obj.position.set(-6.2, 0, i ? 2.6 : -2.6); c.y = 0; c.vy = 0; c.obj.rotation.y = -Math.PI / 2; c.anim = null;
      const el = document.createElement('div'); el.className = 'vsrup' + (c.isPlayer && !spec ? ' me' : '') + (to < from ? ' lose' : '');
      return { c, from, to, el };
    });
    for (const c of all) { const win = W.includes(c); c.obj.visible = win; c.ring.visible = false; if (c.shadow) c.shadow.visible = win; }
    ballG.visible = false; ballShadow.visible = false; marker.visible = false;
    let box = $('vvic'); if (!box) { box = document.createElement('div'); box.id = 'vvic'; document.body.appendChild(box); }
    box.innerHTML = ''; for (const it of items) box.appendChild(it.el); box.classList.remove('hidden');
    V.vic = { t: 0, t0: performance.now(), items, shown: false };
    $('vwin').classList.add('vicmode');
    if (plateBox) plateBox.classList.add('hidden'); // p8: results has its own lineup
    for (const c of W) { const dn = CHAR_DEFS[c.cid] && CHAR_DEFS[c.cid].dance; if (dn) { if (!c.bot) playAction(c.ch, dn, 0.2); else playAction(c.ch, dn, 0.2, false, c); c.dancing = true; } }
    $('vhit').classList.add('hidden'); $('vjump').classList.add('hidden'); $('vhud').classList.add('hidden');
    if (spec) V.specHide();
    state.phase = 'over';
  }

  // ---------- per-frame ----------
  function moveEnt(c, dt) {
    let tx = c.tx, tz = c.tz;
    const s = sgn(c.team);
    if (c.bot && M.phase === 'rally') {
      const L = V.landing || predict();
      if (c.mode === 'chase') { const Lp = predict(1.0); tx = Lp.x + c.err.x - s * 0.35; tz = Lp.z + c.err.z; }
      else if (c.mode === 'support') { tx = s * 1.9; tz = clamp(-L.z * 0.35, -2.5, 2.5); }
      else {
        const pt = partner(c);
        if (!pt.bot) { const front = pt.obj.position.x > -4.5; tx = s * (front ? 6.0 : 2.6); tz = clamp(-pt.obj.position.z * 0.6, -3, 3); }
        else { const idx = team[c.team].indexOf(c); tx = s * (idx ? 6.0 : 2.8); tz = idx ? 1.8 : -1.8; }
      }
      if (c.react > 0) { c.react -= dt; tx = c.obj.position.x; tz = c.obj.position.z; }
    }
    tx = c.team === 0 ? clamp(tx, -11.5, -0.45) : clamp(tx, 0.45, 11.5); tz = clamp(tz, -6.5, 6.5);
    const dx = tx - c.obj.position.x, dz = tz - c.obj.position.z, d = Math.hypot(dx, dz);
    let moving = false;
    if (d > 0.08 && M.phase !== 'serve' && M.phase !== 'hold') {
      const sp = Math.min(d, c.speed * (c.mode === 'chase' ? 1 : 0.85) * dt);
      c.obj.position.x += (dx / d) * sp; c.obj.position.z += (dz / d) * sp; moving = d > 0.25;
    }
    return moving;
  }
  function faceTo(c, x, z, dt) {
    const a = Math.atan2(x - c.obj.position.x, z - c.obj.position.z);
    let d = ((a - c.obj.rotation.y + Math.PI) % (Math.PI * 2)) - Math.PI; if (d < -Math.PI) d += Math.PI * 2;
    c.obj.rotation.y += d * Math.min(1, dt * 10);
  }

  V.update = function (dt) {
    if (!V.active) return;
    const playing = state.phase === 'play';
    const sdt = playing ? dt : 0;
    tSim += sdt;
    waterMat.uniforms.uT.value = tSim;
    if (snowOn && snow) snow.tick(sdt, tSim);
    if (ballRainbow) ballU.uTint.value.setHSL((tSim * 0.35) % 1, 0.9, 0.55);
    for (const t of torches) { const f = 0.85 + Math.sin(tSim * 13 + t.ph) * 0.1 + Math.sin(tSim * 7.3 + t.ph) * 0.08; t.fl.scale.set(1, f, 1); t.gl.material.opacity = 0.65 + f * 0.25; }

    // player input
    let mx = input.mx, my = input.my;
    if (keys.KeyA || keys.ArrowLeft) mx -= 1; if (keys.KeyD || keys.ArrowRight) mx += 1;
    if (keys.KeyW || keys.ArrowUp) my -= 1; if (keys.KeyS || keys.ArrowDown) my += 1;
    const mag = Math.min(1, Math.hypot(mx, my));
    hitBuf = Math.max(0, hitBuf - sdt); jumpBuf = Math.max(0, jumpBuf - sdt);
    M.t += sdt;

    if (playing) {
      if (M.phase === 'serve') {
        if (!M.server.bot) { M.aimZ = clamp(mx, -1, 1); if (hitBuf > 0) { hitBuf = 0; doServe(); } }
        else if (M.t > 1.3) doServe();
      } else if (M.phase === 'point' && M.t > 1.9) setupServe();
      else if (M.phase === 'won' && M.t > 1.6) showWin();
    }

    // player movement (also free to step around while waiting to receive a serve)
    let pMoving = false;
    if (playing && !V.spec && M.phase === 'serve' && M.server.isPlayer && Math.abs(mx) > 0.12) {
      P.obj.position.x = -(CX + 0.9);
      P.obj.position.z = clamp(P.obj.position.z + mx * P.speed * sdt, -CZ + 0.35, CZ - 0.35);
      pMoving = true;
      faceTo(P, 2, P.obj.position.z, sdt);
    } else if (playing && (M.phase === 'rally' || (M.phase === 'serve' && !!M.server.bot)) && mag > 0.12) {
      const n = Math.hypot(mx, my) || 1;
      const vx = (-my / n) * mag * P.speed, vz = (mx / n) * mag * P.speed;
      P.obj.position.x = clamp(P.obj.position.x + vx * sdt, -11.5, -0.45);
      P.obj.position.z = clamp(P.obj.position.z + vz * sdt, -6.5, 6.5);
      pMoving = true;
      faceTo(P, P.obj.position.x + vx, P.obj.position.z + vz, sdt);
    }
    if (playing && jumpBuf > 0 && P.y <= 0.001 && M.phase === 'rally') { jumpBuf = 0; P.vy = 7.0; }

    // AI + jumps + anims
    for (const c of all) {
      let moving = !c.bot ? pMoving : (playing ? moveEnt(c, sdt) : false);
      if (c.vy !== 0 || c.y > 0) { c.vy -= 20 * sdt; c.y = Math.max(0, c.y + c.vy * sdt); if (c.y === 0) c.vy = 0; }
      c.obj.position.y = c.y;
      if (snowOn && snow) snow.step(c, sdt);
      c.cd = Math.max(0, c.cd - sdt);
      if (!(!c.bot && pMoving) && M.phase !== 'serve') faceTo(c, B.p.x, B.p.z, sdt);
      if (!c.dancing) {
        const name = moving ? 'Running' : 'Idle_9';
        if (!c.bot) playAction(c.ch, name); else playAction(c.ch, name, 0.18, false, c);
      }
      c.dtAnim = sdt;
      if (playing || state.phase === 'over') c.ch.mixer.update(state.phase === 'over' ? dt : sdt);
      applyPose(c);
      if (c.shadow) c.shadow.position.set(c.obj.position.x, 0.02, c.obj.position.z);
      c.ring.position.x = c.obj.position.x; c.ring.position.z = c.obj.position.z;
    }
    const psh = D.getPlayer().userData.shadow; if (psh) psh.visible = P.obj.visible; if (psh) psh.position.set(P.obj.position.x, 0.02, P.obj.position.z);

    // ball
    if (M.phase === 'serve') {
      const s = M.server, sx = s.obj.position.x - sgn(M.serving) * 0.5;
      B.p.set(sx, 1.25 + Math.abs(Math.sin(M.t * 3)) * 0.5, s.obj.position.z); B.v.set(0, 0, 0);
    } else if (B.live && playing) {
      B.lock = Math.max(0, B.lock - sdt);
      const px = B.p.x;
      B.v.y -= G * sdt; B.p.addScaledVector(B.v, sdt);
      // net
      if (Math.sign(px) !== Math.sign(B.p.x) && Math.abs(B.p.z) < NZ) {
        if (B.p.y < NET_TOP + BR * 0.5 && B.p.y > NET_TOP - 1.1) {
          B.p.x = Math.sign(px) * (BR + 0.03); B.v.x *= -0.3; B.v.z *= 0.6; B.v.y = Math.min(B.v.y, 0.5);
          B.netHit = true; B.squash = 0.8; setFace('hit', 0.4); AU.pop(); assign();
        } else { B.touches = [0, 0]; assign(); }
      } else if (Math.sign(px) !== Math.sign(B.p.x)) { B.touches = [0, 0]; assign(); }
      // simple block: a jumping front player at the net knocks a crossing ball back
      if (Math.abs(B.p.x) < 0.9 && B.v.y < 3 && B.lock <= 0) {
        for (const c of all) {
          if (c.y < 0.35 || c.team === B.lastTeam || Math.abs(c.obj.position.x) > 1.4) continue;
          if (Math.abs(c.obj.position.z - B.p.z) < 0.85 && B.p.y < 2.3 + c.y + 0.5 && B.p.y > NET_TOP - 0.1) {
            B.v.x = sgn(1 - c.team) * Math.abs(B.v.x) * 0.55 + sgn(1 - c.team) * 1.5; B.v.y = Math.abs(B.v.y) * 0.25 + 1.5;
            B.last = c; B.lastTeam = c.team; B.lock = 0.3; B.squash = 1; setFace('hit', 0.35); AU.pop(); msg('BLOCK!', 'spike', 0.8); anim(c, 'set', 0.4); assign();
            break;
          }
        }
      }
      // hits
      if (B.lock <= 0 && B.live) {
        if (hitBuf > 0 && P.cd <= 0 && reachOK(P, 1.75)) { hitBuf = 0; playerHit(); }
        else for (const c of all) {
          if (!c.bot || c.cd > 0 || B.lock > 0) continue;
          if (!(c.mode === 'chase' || (c.mode !== 'support' && B.p.y < 1.4)) || c.whiff) continue;
          if (B.touches[c.team] > 0 && B.last === c) continue;
          if (!reachOK(c, 1.25)) continue;
          const attackHigh = B.p.y > 2.1 && Math.abs(c.obj.position.x) < 3.6 && B.touches[c.team] >= 1;
          if ((B.v.y < 0 && B.p.y < 2.0) || attackHigh) { aiHit(c); break; }
        }
      }
      // ground
      if (B.p.y <= BR * 0.8) {
        B.p.y = BR * 0.8;
        const side = B.p.x < 0 ? 0 : 1;
        const inC = Math.abs(B.p.x) <= CX + 0.15 && Math.abs(B.p.z) <= CZ + 0.15;
        B.squash = 1.3; puff.position.set(B.p.x, 0.03, B.p.z); puff.scale.setScalar(0.4); puff.material.opacity = 0.9;
        if (inC) point(1 - side, B.netHit ? 'net' : 'in');
        else point(B.lastTeam === 0 ? 1 : 0, 'out');
      }
    }
    // ball visuals: official slime faces the camera, squishes on hits, tips and tumbles a little in flight
    ballG.position.copy(B.p);
    ballG.rotation.y = Math.atan2(camera.position.x - B.p.x, camera.position.z - B.p.z);
    B.squash = Math.max(0, B.squash - sdt * 4);
    const sq = Math.sin(B.squash * Math.PI) * 0.3 * Math.min(1, B.squash + 0.3);
    const wob = B.live ? Math.sin(tSim * 9) * 0.03 : 0;
    body.scale.set(1 + sq * 0.7 + wob, 1 - sq - wob, 1 + sq * 0.7 + wob);
    if (B.live) {
      B.tumble = (B.tumble || 0) * Math.max(0, 1 - sdt * 2.2);
      body.rotation.x = clamp(B.v.z * 0.04, -0.45, 0.45) + Math.sin(tSim * 7) * (B.tumble || 0);
      body.rotation.z = clamp(-B.v.x * 0.05, -0.5, 0.5);
    } else { B.tumble = 0; body.rotation.x = 0; body.rotation.z = 0; }
    ballShadow.position.set(B.p.x, 0.025, B.p.z); const hs = clamp(1.1 - B.p.y * 0.07, 0.45, 1.1); ballShadow.scale.set(hs, 1, hs);
    if (B.live && M.phase === 'rally') {
      const L = predict(BR);
      marker.visible = true; marker.position.set(L.x, 0.03, L.z);
      marker.material.color.set(L.x < 0 ? 0x5dff9a : 0xff7a5a);
      marker.scale.setScalar(1 + Math.sin(tSim * 10) * 0.1);
    } else marker.visible = false;
    if (puff.material.opacity > 0) { puff.material.opacity = Math.max(0, puff.material.opacity - sdt * 1.6); puff.scale.multiplyScalar(1 + sdt * 2.5); }

    // camera: behind our baseline, looking toward the sunset
    const fz = clamp(B.p.z * 0.3 + P.obj.position.z * 0.2, -2.2, 2.2);
    V.camZ = (V.camZ || 0) + (fz - (V.camZ || 0)) * Math.min(1, dt * 3);
    if (V.vic) {
      const vc = V.vic; vc.t = (performance.now() - vc.t0) / 1000;
      camera.position.set(-13.4, 1.7, 0); camera.lookAt(-6.2, 0.75, 0); camera.updateMatrixWorld();
      const w = window.innerWidth, h = window.innerHeight, k = Math.min(1, Math.max(0, (vc.t - 0.5) / 1.8)), e = 1 - Math.pow(1 - k, 3);
      for (const it of vc.items) {
        const v = Math.round(it.from + (it.to - it.from) * e), r = volleyRankAt(v);
        const dd = v - it.from, lose = it.to < it.from;
        it.el.innerHTML = `<b>${it.c.isPlayer && !V.spec ? 'YOU' : it.c.name}</b><span class="n" style="color:${r.color}">${KIT.emblemHtml(v)} ${v}</span><span class="d${lose ? ' neg' : ''}">${lose ? '−' : '+'}${Math.abs(it.to - it.from)}</span>`;
        _pv.set(it.c.obj.position.x, 2.0, it.c.obj.position.z).project(camera);
        it.el.style.transform = `translate(-50%,-100%) translate(${((_pv.x + 1) / 2 * w).toFixed(1)}px,${Math.max(58, (1 - _pv.y) / 2 * h).toFixed(1)}px)`;
      }
      if (!vc.shown && vc.t > 2.6) { vc.shown = true; $('vwin').classList.remove('hidden'); }
      return;
    }
    if (V.spec && V.specCam(dt)) return;
    camera.position.set(-17.5, 5.3, V.camZ);
    camera.lookAt(2.2, 1.25, V.camZ * 0.5);
    camera.updateMatrixWorld();
  };
  // p24: spectate camera - COURT (high side view), BALL cam, then one camera per AI player. ◀ ▶ / Q E cycle.
  V.specCam = function (dt) {
    const i = V.specIdx || 0;
    let pos, look;
    if (i === 0) { pos = [0.5, 9.5, 17.5]; look = [0, 1.0, 0]; }
    else if (i === 1) { pos = [B.p.x * 0.3 - 2, 7.5, 15]; look = [B.p.x, Math.max(1, B.p.y), B.p.z]; }
    else { const c = all[i - 2]; if (!c) { V.specIdx = 0; return false; } const sg = sgn(c.team); pos = [c.obj.position.x + sg * 4.2, 3.0 + (c.y || 0) * 0.5, c.obj.position.z + 1.2]; look = [B.p.x * 0.5 + c.obj.position.x * 0.2 - sg * 3, 1.4, B.p.z * 0.5]; }
    if (!V.specPos) V.specPos = new THREE.Vector3(...pos);
    V.specPos.lerp(new THREE.Vector3(...pos), i >= 2 ? Math.min(1, dt * 5) : Math.min(1, dt * 2.5));
    camera.position.copy(V.specPos); camera.lookAt(...look); camera.updateMatrixWorld();
    return true;
  };
  V.specCount = () => 2 + all.length;
  V.specCycle = function (dir) { if (!V.spec) return; const n = V.specCount(); V.specIdx = ((V.specIdx || 0) + dir + n) % n; V.specShow(); };
  V.specShow = function () {
    if (!V.spec) return;
    for (const id of ['specbar', 'specprev', 'specnext']) { const el = $(id); if (el) el.classList.remove('hidden'); }
    const el = $('speclbl'); if (!el) return;
    const i = V.specIdx || 0;
    let who = 'COURT VIEW';
    if (i === 1) who = 'BALL CAM';
    else if (i >= 2 && all[i - 2]) { const c = all[i - 2], r = volleyRankAt(c.sr); who = `${KIT.emblemHtml(c.sr)} ${c.name} · ${r.name} · SR ${r.sr}`; }
    el.innerHTML = `<small>SPECTATE SLIME BALL</small> · ${who}`;
  };
  V.specHide = function () { for (const id of ['specbar', 'specprev', 'specnext']) { const el = $(id); if (el) el.classList.add('hidden'); } V.specPos = null; };

  function hitPress() { if (V.spec) return; if (V.active && state.phase === 'play') { hitBuf = 0.32; $('vhit').classList.add('on'); setTimeout(() => $('vhit').classList.remove('on'), 120); } }
  function jumpPress() { if (V.spec) return; if (V.active && state.phase === 'play') jumpBuf = 0.2; }
  $('vhit').addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); hitPress(); });
  $('vjump').addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); jumpPress(); });
  window.addEventListener('keydown', (e) => {
    if (!V.active || e.repeat) return;
    if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); hitPress(); }
    if (e.code === 'KeyJ' || e.code === 'KeyK' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') jumpPress();
  });

  let saved = null, aiIds = [];
  // p8: floating nameplates (name + rank badge + SR) above each player, projected from 3D each frame
  let plateBox = null; const plates = new Map(); const _pv = new THREE.Vector3();
  function buildPlates() {
    if (!plateBox) { plateBox = document.createElement('div'); plateBox.id = 'vplates'; document.body.appendChild(plateBox); }
    plateBox.innerHTML = ''; plates.clear();
    for (const c of all) {
      const el = document.createElement('div');
      el.className = 'vplate ' + (c.team === 0 ? 'ally' : 'foe') + (c.isPlayer ? ' me' : '');
      const r = volleyRankAt(c.sr);
      el.innerHTML = `<b>${c.name}</b>${KIT.emblemHtml(c.sr)}<span style="color:${r.color}">${r.sr}</span>`;
      plateBox.appendChild(el); plates.set(c, el);
    }
    plateBox.classList.remove('hidden');
  }
  function updatePlates() {
    if (!plateBox || plateBox.classList.contains('hidden')) return;
    const w = window.innerWidth, h = window.innerHeight, list = [];
    for (const [c, el] of plates) {
      _pv.set(c.obj.position.x, 2.45 + (c.y || 0), c.obj.position.z).project(camera);
      const vis = _pv.z < 1 && V.active;
      el.style.display = vis ? '' : 'none';
      if (vis) list.push({ el, x: (_pv.x + 1) / 2 * w, y: (1 - _pv.y) / 2 * h, w: el.offsetWidth || 70, h: el.offsetHeight || 16 });
    }
    // keep the centre message ("TAP HIT TO SERVE", point calls) readable: push plates above it
    const msg = $('vmsg');
    if (msg && msg.classList.contains('show')) {
      const mr = msg.getBoundingClientRect();
      for (const p of list) if (p.x + p.w / 2 > mr.left - 4 && p.x - p.w / 2 < mr.right + 4 && p.y > mr.top - 4 && p.y - p.h < mr.bottom + 4) p.y = mr.top - 6;
    }
    // separate plates that overlap each other (stack the upper one higher)
    list.sort((a, b) => a.y - b.y);
    for (let i = 1; i < list.length; i++) for (let j = 0; j < i; j++) {
      const a = list[j], b = list[i];
      if (Math.abs(a.x - b.x) < (a.w + b.w) / 2 + 3 && b.y - b.h < a.y + 3 && b.y > a.y - a.h - 3) b.y = a.y - a.h - 4;
    }
    for (const p of list) p.el.style.transform = `translate(-50%,-100%) translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px)`;
  }
  // p8: pre-match lineup for the character-select screen (same AI ids + SR the match will use)
  V.previewLineup = function () {
    const psr = loadVolleyRec().sr;
    if (!(V.lineup && V.lineup.char === state.char && V.lineup.psr === psr)) {
      const ids = Object.keys(CHAR_DEFS).filter((id) => id !== state.char && charCache[id]);
      for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
      V.lineup = { char: state.char, psr, ai: ids.slice(0, 3).map((id) => ({ id, sr: getBotSr(id, psr) })) };
    }
    return V.lineup;
  };
  V.start = function () {
    V.spec = !!(state.spectate && state.mode === 'volley');
    if (V.spec && !V.specPrevChar) V.specPrevChar = state.char;
    if (!built) build();
    if (V.active && M.phase === 'won') V.lineup = null; // p8: rematch after a finished match rolls a new AI lineup
    if (V.active) V.stop(true);
    V.active = true; root.visible = true; mapRoot.visible = false; tSim = 0;
    saved = { sunPos: sun.position.clone() };
    scene.background.set(0xff9a70); scene.fog.color.set(0xf2907c); scene.fog.near = 45; scene.fog.far = 160;
    hemi.color.set(0xffd2b0); hemi.groundColor.set(0x8a5a7a); hemi.intensity = 2.0;
    sun.color.set(0xffb478); sun.intensity = 2.3; sun.position.set(30, 6, 4);
    renderer.toneMappingExposure = 1.12;
    applyCourt(); applyBall();
    D.setCharacter(state.char, false); D.hideWeapon();
    const pl = D.getPlayer();
    const ids = Object.keys(CHAR_DEFS).filter((id) => id !== state.char && charCache[id]);
    for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
    aiIds = V.lineup && V.lineup.char === state.char && V.lineup.psr === loadVolleyRec().sr && V.lineup.ai.length === 3 && V.lineup.ai.every((a) => ids.includes(a.id)) ? V.lineup.ai.map((a) => a.id) : ids.slice(0, 3);
    if (V.spec) { // p24: spectate = 4 AI characters, the player's own character included
      const pool = Object.keys(CHAR_DEFS).filter((id) => charCache[id]);
      for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
      V.specIds = pool.slice(0, 4);
      aiIds = V.specIds.slice(1);
    } else if (V.lineup) V.lineup.ai.forEach((a) => { a.sr = getBotSr(a.id, loadVolleyRec().sr); });
    // p8: each AI gets an SR near the player's Slime Ball SR (±150); the pre-match lineup is reused if it matches
    {
      const psr = loadVolleyRec().sr;
      const pre = V.lineup;
      if (!(pre && pre.char === state.char && pre.psr === psr && pre.ai.length === 3 && pre.ai.every((a, i) => a.id === aiIds[i]))) {
        V.lineup = { char: state.char, psr, ai: aiIds.map((id) => ({ id, sr: getBotSr(id, psr) })) };
      }
    }
    team[0].length = 0; team[1].length = 0;
    // spectate: swap the player rig to the first spectated character BEFORE building its entity, so the entity
    // drives the model that is actually on screen (it used to animate the hidden previous character -> T-pose)
    if (V.spec) { const sid = V.specIds[0]; if (sid !== state.char && charCache[sid]) { D.setCharacter(sid, false); D.hideWeapon(); } }
    P = makeEnt(D.getCurChar(), pl, true, 0, 'YOU'); P.cid = state.char; P.sr = loadVolleyRec().sr;
    if (V.spec) {
      const sid = V.specIds[0];
      P.cid = sid; P.name = CHAR_DEFS[sid].name; P.sr = getBotSr(sid, loadVolleyRec().sr); P.skill = aiSkillFromSr(P.sr);
      P.speed = 4.55 + 0.35 * P.skill;
    }
    P.bot = !!V.spec;
    matchSt = { points: 0, assists: 0, spikes: 0, aces: 0, char: state.char };
    rally = [];
    team[0].push(P);
    aiIds.forEach((id, i) => {
      const ch = charCache[id]; const g = new THREE.Group();
      if (ch.model.parent) ch.model.parent.remove(ch.model);
      g.add(ch.model); root.add(g); ch.mixer.stopAllAction();
      const c = makeEnt(ch, g, false, i === 0 ? 0 : 1, CHAR_DEFS[id].name); c.cid = id;
      c.bot = true;
      if (V.spec) { c.sr = getBotSr(id, loadVolleyRec().sr); } else c.sr = V.lineup.ai[i].sr; c.skill = aiSkillFromSr(c.sr);
      c.speed = c.team === 0 ? 4.55 + 0.35 * c.skill : 4.25 + 0.95 * c.skill;
      team[i === 0 ? 0 : 1].push(c);
    });
    V.skill = volleySkill(loadVolleyRec().sr);
    all = [...team[0], ...team[1]];
    // p10: clean HUD - only "TEAM <name>" + score. Enemy team is named after its highest-rated AI.
    const topFoe = team[1].reduce((a, c) => ((c.sr || 0) > (a.sr || 0) ? c : a), team[1][0]);
    $('vna').textContent = 'TEAM ' + (V.spec ? P.name : ((CHAR_DEFS[state.char] && CHAR_DEFS[state.char].name) || 'YOU'));
    $('vnb').textContent = 'TEAM ' + topFoe.name;
    if (plateBox) plateBox.classList.add('hidden');
    V.vic = null; P.obj.visible = true; ballG.visible = true; ballShadow.visible = true;
    M.score = [0, 0]; M.serving = 0; M.sIdx = [0, 0];
    ['vhud', 'vhit', 'vjump', 'pause'].forEach((id) => $(id).classList.remove('hidden'));
    if (V.spec) { ['vhit', 'vjump'].forEach((id) => $(id).classList.add('hidden')); V.specIdx = 0; V.specShow(); } else V.specHide();
    $('vwin').classList.add('hidden');
    setupServe();
    state.phase = 'play';
    AU.setMusic('battle');
  };
  V.stop = function (keepScene) {
    if (!V.active) return;
    V.active = false;
    for (const c of all) {
      if (!c.isPlayer) { c.obj.remove(c.ch.model); root.remove(c.obj); c.ch.mixer.stopAllAction(); c.loco = null; }
      root.remove(c.ring); if (c.shadow) root.remove(c.shadow);
      c.dancing = false;
    }
    all = []; team[0].length = 0; team[1].length = 0;
    ['vhud', 'vhit', 'vjump', 'vwin'].forEach((id) => $(id).classList.add('hidden'));
    if (plateBox) plateBox.classList.add('hidden');
    $('vmsg').classList.remove('show');
    { const ps = D.getPlayer().userData.shadow; if (ps) ps.visible = true; }
    const vv = $('vvic'); if (vv) vv.classList.add('hidden');
    V.vic = null; P && (P.obj.visible = true); ballG.visible = true; $('vwin').classList.remove('vicmode'); ballShadow.visible = true;
    if (V.spec && V.specPrevChar && V.specPrevChar !== state.char) { D.setCharacter(V.specPrevChar, false); D.hideWeapon(); }
    V.specPrevChar = null; V.specHide();
    if (keepScene) return;
    root.visible = false; mapRoot.visible = true;
    if (saved) sun.position.copy(saved.sunPos);
    D.applyMapEnv();
  };
  return V;
}
