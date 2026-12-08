// TRAILS: cosmetic ribbon + sparkle trails that follow the player. One ribbon mesh + one Points object (pooled), no per-frame allocation.
import * as THREE from 'three';

export const TRAILS = [
  { id: 'none', name: 'NO TRAIL', price: 0, kind: 'none', css: 'linear-gradient(135deg,#444,#222)' },
  { id: 'white', name: 'WHITE', price: 0, kind: 'std', c: '#ffffff', css: 'radial-gradient(circle at 35% 30%,#fff,#c8d0dc)' },
  { id: 'red', name: 'RED', price: 100, kind: 'std', c: '#ff3b4f', css: 'radial-gradient(circle at 35% 30%,#ff9aa5,#e0122c)' },
  { id: 'blue', name: 'BLUE', price: 100, kind: 'std', c: '#3f7bff', css: 'radial-gradient(circle at 35% 30%,#9ec0ff,#1d4fd8)' },
  { id: 'green', name: 'GREEN', price: 100, kind: 'std', c: '#3ddc5a', css: 'radial-gradient(circle at 35% 30%,#a6f5b4,#14a032)' },
  { id: 'purple', name: 'PURPLE', price: 150, kind: 'std', c: '#a35bff', css: 'radial-gradient(circle at 35% 30%,#d4b0ff,#6d22d6)' },
  { id: 'pink', name: 'PINK', price: 150, kind: 'std', c: '#ff6fc4', css: 'radial-gradient(circle at 35% 30%,#ffc0e6,#e0309a)' },
  { id: 'orange', name: 'ORANGE', price: 120, kind: 'std', c: '#ff9a2e', css: 'radial-gradient(circle at 35% 30%,#ffd09a,#e06c00)' },
  { id: 'yellow', name: 'YELLOW', price: 120, kind: 'std', c: '#ffe14a', css: 'radial-gradient(circle at 35% 30%,#fff6b0,#e6b800)' },
  { id: 'cyan', name: 'CYAN', price: 150, kind: 'std', c: '#3de8ff', css: 'radial-gradient(circle at 35% 30%,#b4f6ff,#00a9c8)' },
  { id: 'black', name: 'BLACK', price: 200, kind: 'std', c: '#0b0912', rim: '#7a64c8', css: 'radial-gradient(circle at 35% 30%,#4a4260,#050408)' },
  { id: 'glitter', name: 'GLITTER', price: 1000, kind: 'glitter', premium: 1, css: 'conic-gradient(#ffb3de,#ffe7a8,#b8ffd9,#a8d8ff,#d9b8ff,#ffb3de)' },
  { id: 'peppermint', name: 'PEPPERMINT', price: 1200, kind: 'mint', premium: 1, css: 'repeating-linear-gradient(45deg,#e8213a 0 5px,#fff 5px 10px)' },
  { id: 'lights', name: 'XMAS LIGHTS', price: 1500, kind: 'lights', premium: 1, css: 'conic-gradient(#ff3b3b,#ffd23a,#3dff6a,#3aa8ff,#ff3bd0,#ff3b3b)' },
];
export const TRAIL_BY_ID = Object.fromEntries(TRAILS.map((t) => [t.id, t]));
const BULB = ['#ff3b3b', '#ffd23a', '#3dff6a', '#3aa8ff', '#ff4bd8'];

export function loadTrails() {
  let d = {};
  try { d = JSON.parse(localStorage.getItem('tamakiTrails') || '{}') || {}; } catch (e) { d = {}; }
  const owned = Array.isArray(d.owned) ? d.owned.filter((id) => TRAIL_BY_ID[id]) : [];
  for (const id of ['none', 'white']) if (!owned.includes(id)) owned.push(id);
  const eq = TRAIL_BY_ID[d.equipped] && owned.includes(d.equipped) ? d.equipped : 'white';
  return { owned, equipped: eq };
}
export function saveTrails(d) { try { localStorage.setItem('tamakiTrails', JSON.stringify(d)); } catch (e) {} }

const col = new THREE.Color();
const hex = (s, out) => { col.set(s); out[0] = col.r; out[1] = col.g; out[2] = col.b; return out; };
function hsl(h, s, l, out) { col.setHSL(((h % 1) + 1) % 1, s, l); out[0] = col.r; out[1] = col.g; out[2] = col.b; return out; }
// colours given as sRGB hex but written raw to the framebuffer (ShaderMaterial, no conversion): use the sRGB values directly
function raw(s, out) { const n = parseInt(s.slice(1), 16); out[0] = ((n >> 16) & 255) / 255; out[1] = ((n >> 8) & 255) / 255; out[2] = (n & 255) / 255; return out; }

const N = 26, LIFE = 0.8, GAP = 0.17, NP = 48;
const RV = `attribute vec4 aCol; varying vec4 vC; void main(){ vC=aCol; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`;
const RF = `varying vec4 vC; void main(){ gl_FragColor=vC; }`;
const PV = `attribute vec3 aCol; attribute vec3 aP; uniform float uPx; uniform float uT; varying vec3 vC; varying float vA;
void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); float tw=0.62+0.38*sin(uT*9.+aP.z*6.28); vC=aCol; vA=aP.y*tw; gl_PointSize=max(2.,aP.x*(0.7+0.3*tw)*uPx/max(0.5,-mv.z)); gl_Position=projectionMatrix*mv; }`;
const PF = `precision mediump float; varying vec3 vC; varying float vA; uniform float uStar;
void main(){ vec2 p=gl_PointCoord*2.-1.; float d=length(p); float core=exp(-d*d*5.);
 float star=(max(0.,1.-abs(p.x)*6.)*max(0.,1.-abs(p.y))+max(0.,1.-abs(p.y)*6.)*max(0.,1.-abs(p.x)))*uStar;
 float a=(core*(1.-0.4*uStar)+star*0.9)*vA; if(a<0.02) discard; gl_FragColor=vec4(mix(vC,vec3(1.),core*0.5*uStar+core*0.15),a); }`;

export function createTrailSystem(scene, camera, renderer) {
  const px = new Float32Array(N), py = new Float32Array(N), pz = new Float32Array(N), age = new Float32Array(N), ser = new Float32Array(N);
  let count = 0, serial = 0, headAge = 0, def = TRAILS[1], T = 0, lastX = 0, lastZ = 0, have = false;
  // ribbon
  const rg = new THREE.BufferGeometry();
  const rpos = new Float32Array(N * 3 * 3), rcol = new Float32Array(N * 3 * 4);
  rg.setAttribute('position', new THREE.BufferAttribute(rpos, 3).setUsage(THREE.DynamicDrawUsage));
  rg.setAttribute('aCol', new THREE.BufferAttribute(rcol, 4).setUsage(THREE.DynamicDrawUsage));
  const idx = []; for (let i = 0; i < N - 1; i++) { const a = i * 3, b = (i + 1) * 3; idx.push(a, a + 1, b, a + 1, b + 1, b, a + 1, a + 2, b + 1, a + 2, b + 2, b + 1); }
  rg.setIndex(idx);
  const ribbon = new THREE.Mesh(rg, new THREE.ShaderMaterial({ vertexShader: RV, fragmentShader: RF, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
  ribbon.frustumCulled = false; ribbon.visible = false; ribbon.renderOrder = 4; scene.add(ribbon);
  // pooled sparkle points
  const sg = new THREE.BufferGeometry();
  const spos = new Float32Array(NP * 3), scol = new Float32Array(NP * 3), sp = new Float32Array(NP * 3);
  sg.setAttribute('position', new THREE.BufferAttribute(spos, 3).setUsage(THREE.DynamicDrawUsage));
  sg.setAttribute('aCol', new THREE.BufferAttribute(scol, 3).setUsage(THREE.DynamicDrawUsage));
  sg.setAttribute('aP', new THREE.BufferAttribute(sp, 3).setUsage(THREE.DynamicDrawUsage));
  const smat = new THREE.ShaderMaterial({ vertexShader: PV, fragmentShader: PF, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uPx: { value: 600 }, uT: { value: 0 }, uStar: { value: 1 } } });
  const pts = new THREE.Points(sg, smat); pts.frustumCulled = false; pts.visible = false; pts.renderOrder = 5; scene.add(pts);
  // glitter particle pool
  const gx = new Float32Array(NP), gy = new Float32Array(NP), gz = new Float32Array(NP), gl = new Float32Array(NP), gm = new Float32Array(NP), gh = new Float32Array(NP), gs = new Float32Array(NP);
  let gn = 0, emit = 0;
  const tmp = [0, 0, 0], tmp2 = [0, 0, 0];

  function reset() { count = 0; have = false; headAge = 0; gn = 0; }
  function setTrail(id) { def = TRAIL_BY_ID[id] || TRAILS[1]; reset(); ribbon.visible = pts.visible = false; smat.uniforms.uStar.value = def.kind === 'lights' ? 0 : 1; }

  function tick(dt, x, y, z, on) {
    T += dt;
    if (!on || def.kind === 'none') { if (count || gn) reset(); ribbon.visible = pts.visible = false; have = false; return; }
    y += 0.34;
    if (have && Math.hypot(x - lastX, z - lastZ) > 4) reset();
    const moved = have ? Math.hypot(x - lastX, z - lastZ) : 0;
    lastX = x; lastZ = z; have = true;
    for (let i = 1; i < count; i++) age[i] += dt;
    while (count > 1 && age[count - 1] > LIFE) count--;
    if (moved > 0.015) headAge = 0; else headAge += dt;
    if (!count) { count = 1; ser[0] = serial++; }
    px[0] = x; py[0] = y; pz[0] = z; age[0] = headAge;
    const dx = count >= 2 ? x - px[1] : 0, dz = count >= 2 ? z - pz[1] : 0;
    if (count === 1 ? moved > 0.015 : dx * dx + dz * dz > GAP * GAP) { // freeze the head as a sample and start a new live head
      px.copyWithin(1, 0, N - 1); py.copyWithin(1, 0, N - 1); pz.copyWithin(1, 0, N - 1); age.copyWithin(1, 0, N - 1); ser.copyWithin(1, 0, N - 1);
      count = Math.min(N, count + 1); ser[0] = serial++; age[0] = headAge;
    }
    const k = def.kind;
    // ---- ribbon
    const showRibbon = count >= 2 && headAge < LIFE;
    ribbon.visible = showRibbon;
    if (showRibbon) {
      const cx = camera.position.x, cy = camera.position.y, cz = camera.position.z;
      let tx = 0, ty = 0, tz = 0;
      for (let i = 0; i < count; i++) {
        const a = Math.min(1, age[i] / LIFE), fade = 1 - a;
        const i0 = Math.max(0, i - 1), i1 = Math.min(count - 1, i + 1);
        tx = px[i0] - px[i1]; ty = py[i0] - py[i1]; tz = pz[i0] - pz[i1];
        const vx = cx - px[i], vy = cy - py[i], vz = cz - pz[i];
        let sx = ty * vz - tz * vy, sy = tz * vx - tx * vz, sz = tx * vy - ty * vx;
        const sl = Math.hypot(sx, sy, sz) || 1; sx /= sl; sy /= sl; sz /= sl;
        let w = 0.17 * (0.2 + 0.8 * Math.pow(fade, 0.7)), alpha = 0.92 * Math.pow(fade, 1.1);
        let e = tmp, c = tmp2;
        if (k === 'std') { raw(def.rim || def.c, e); if (def.rim) raw(def.c, c); else { c[0] = e[0] + (1 - e[0]) * 0.55; c[1] = e[1] + (1 - e[1]) * 0.55; c[2] = e[2] + (1 - e[2]) * 0.55; } }
        else if (k === 'mint') { const st = Math.floor(ser[i] / 2) % 2; if (st) { raw('#ffffff', e); raw('#ffe9ee', c); } else { raw('#e8213a', e); raw('#ff6b7d', c); } w *= 0.45 + 0.9 * Math.abs(Math.cos(ser[i] * 0.55 + T * 2)); w *= 1.15; }
        else if (k === 'glitter') { hsl(ser[i] * 0.03 + T * 0.25, 0.85, 0.82, e); c[0] = e[0]; c[1] = e[1]; c[2] = e[2]; alpha *= 0.4; w *= 0.8; }
        else { raw('#1c6a34', e); raw('#2e8a4a', c); w = 0.06; alpha *= 0.95; }
        const o = i * 3;
        rpos[(o) * 3] = px[i] + sx * w; rpos[o * 3 + 1] = py[i] + sy * w; rpos[o * 3 + 2] = pz[i] + sz * w;
        rpos[(o + 1) * 3] = px[i]; rpos[(o + 1) * 3 + 1] = py[i]; rpos[(o + 1) * 3 + 2] = pz[i];
        rpos[(o + 2) * 3] = px[i] - sx * w; rpos[(o + 2) * 3 + 1] = py[i] - sy * w; rpos[(o + 2) * 3 + 2] = pz[i] - sz * w;
        const ea = alpha * (k === 'std' ? 0.75 : 1);
        rcol.set([e[0], e[1], e[2], ea, c[0], c[1], c[2], alpha, e[0], e[1], e[2], ea], o * 4);
      }
      rg.attributes.position.needsUpdate = true; rg.attributes.aCol.needsUpdate = true;
      rg.setDrawRange(0, (count - 1) * 12);
    }
    // ---- sparkles / bulbs
    let n = 0;
    if (k === 'glitter') {
      emit += dt * (headAge < 0.1 ? 46 : 0);
      while (emit >= 1) { emit -= 1; const j = gn < NP ? gn++ : (Math.random() * NP) | 0; gx[j] = x + (Math.random() - 0.5) * 0.7; gy[j] = y + (Math.random() - 0.4) * 0.8; gz[j] = z + (Math.random() - 0.5) * 0.7; gm[j] = gl[j] = 0.55 + Math.random() * 0.5; gh[j] = Math.random(); gs[j] = 0.26 + Math.random() * 0.3; }
      for (let j = 0; j < gn; j++) {
        gl[j] -= dt; if (gl[j] <= 0) { gn--; gx[j] = gx[gn]; gy[j] = gy[gn]; gz[j] = gz[gn]; gl[j] = gl[gn]; gm[j] = gm[gn]; gh[j] = gh[gn]; gs[j] = gs[gn]; j--; continue; }
        gy[j] += dt * 0.25;
        hsl(gh[j] + T * 0.1, 0.9, 0.8, tmp); const f = gl[j] / gm[j];
        spos[n * 3] = gx[j]; spos[n * 3 + 1] = gy[j]; spos[n * 3 + 2] = gz[j]; scol.set(tmp, n * 3);
        sp[n * 3] = gs[j] * (0.5 + 0.5 * f); sp[n * 3 + 1] = Math.min(1, f * 1.8); sp[n * 3 + 2] = gh[j]; n++;
      }
    } else if (k === 'lights') {
      for (let i = 0; i < count; i++) {
        if (((ser[i] | 0) % 2) !== 0) continue;
        const f = 1 - Math.min(1, age[i] / LIFE); if (f <= 0.02) continue;
        raw(BULB[((ser[i] / 2) | 0) % 5], tmp);
        spos[n * 3] = px[i]; spos[n * 3 + 1] = py[i] - 0.06; spos[n * 3 + 2] = pz[i]; scol.set(tmp, n * 3);
        sp[n * 3] = 0.62; sp[n * 3 + 1] = Math.min(1, f * 1.6); sp[n * 3 + 2] = ser[i] * 0.37; n++;
      }
    }
    pts.visible = n > 0;
    if (n) {
      sg.attributes.position.needsUpdate = sg.attributes.aCol.needsUpdate = sg.attributes.aP.needsUpdate = true; sg.setDrawRange(0, n);
      smat.uniforms.uT.value = T; smat.uniforms.uPx.value = renderer.domElement.height / (2 * Math.tan(camera.fov * Math.PI / 360));
    }
  }
  return { setTrail, tick, reset, get id() { return def.id; } };
}

// ---- small 2D previews for the Shop (same look, drawn on a canvas)
export function drawTrailPreview(g, d, t, w, h) {
  g.clearRect(0, 0, w, h);
  g.fillStyle = 'rgba(10,6,24,.55)'; g.fillRect(0, 0, w, h);
  if (d.kind === 'none') { g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 3; g.beginPath(); g.arc(w / 2, h / 2, h * 0.22, 0, 6.3); g.moveTo(w / 2 - h * 0.16, h / 2 + h * 0.16); g.lineTo(w / 2 + h * 0.16, h / 2 - h * 0.16); g.stroke(); return; }
  const cyc = 2.6, pos = (tt) => { const u = (((tt % cyc) + cyc) % cyc) / cyc; return [w * (0.1 + 0.8 * u), h * (0.5 + 0.2 * Math.sin(u * 6.28 * 1.5))]; };
  const S = 22, span = 0.7;
  const hsl2 = (hh, s, l) => `hsl(${((hh % 1) * 360).toFixed(0)},${s}%,${l}%)`;
  const head = pos(t);
  if (d.kind === 'glitter') {
    for (let k = 0; k < 22; k++) {
      const a = ((t * 1.1 + k / 22) % 1), p = pos(t - a * span), r = k * 7.13;
      const x = p[0] + Math.sin(r) * 7, y = p[1] + Math.cos(r * 1.7) * 9 - a * 4, tw = 0.5 + 0.5 * Math.sin(t * 9 + k * 2), s = (1 - a) * (3 + 2 * tw);
      g.globalAlpha = (1 - a) * (0.5 + 0.5 * tw); g.strokeStyle = g.fillStyle = hsl2(k * 0.13 + t * 0.1, 90, 82); g.lineWidth = 1.4;
      g.beginPath(); g.moveTo(x - s * 1.6, y); g.lineTo(x + s * 1.6, y); g.moveTo(x, y - s * 1.6); g.lineTo(x, y + s * 1.6); g.stroke();
      g.beginPath(); g.arc(x, y, s * 0.5, 0, 6.3); g.fill();
    }
    g.globalAlpha = 1;
  } else {
    for (let i = S - 1; i >= 0; i--) {
      const a0 = i / S, a1 = (i + 1) / S, p0 = pos(t - a0 * span), p1 = pos(t - a1 * span), f = 1 - a0;
      g.beginPath(); g.moveTo(p0[0], p0[1]); g.lineTo(p1[0], p1[1]);
      g.lineCap = 'round';
      if (d.kind === 'std') { g.globalAlpha = 0.9 * f; g.strokeStyle = d.rim || d.c; g.lineWidth = 7 * (0.3 + 0.7 * f); g.stroke(); g.globalAlpha = 0.9 * f; g.strokeStyle = d.rim ? d.c : 'rgba(255,255,255,.55)'; g.lineWidth = 3 * (0.3 + 0.7 * f); g.beginPath(); g.moveTo(p0[0], p0[1]); g.lineTo(p1[0], p1[1]); g.stroke(); }
      else if (d.kind === 'mint') { const st = Math.floor(i / 2) % 2; g.globalAlpha = 0.95 * f; g.strokeStyle = st ? '#ffffff' : '#e8213a'; g.lineWidth = 9 * (0.45 + 0.9 * Math.abs(Math.cos(i * 0.55 + t * 2))) * (0.35 + 0.65 * f) / 1.6; g.stroke(); }
      else { g.globalAlpha = 0.85 * f; g.strokeStyle = '#2e8a4a'; g.lineWidth = 1.6; g.stroke(); }
    }
    if (d.kind === 'lights') {
      for (let i = 1; i < S; i += 3) {
        const a = i / S, p = pos(t - a * span), tw = 0.55 + 0.45 * Math.sin(t * 9 + i * 1.7), c = BULB[(i / 3 | 0) % 5];
        g.globalAlpha = (1 - a) * 0.35 * tw; g.fillStyle = c; g.beginPath(); g.arc(p[0], p[1], 7, 0, 6.3); g.fill();
        g.globalAlpha = (1 - a) * (0.6 + 0.4 * tw); g.beginPath(); g.arc(p[0], p[1], 3.2, 0, 6.3); g.fill();
        g.fillStyle = '#fff'; g.globalAlpha = (1 - a) * 0.8 * tw; g.beginPath(); g.arc(p[0] - 0.8, p[1] - 0.8, 1, 0, 6.3); g.fill();
      }
    }
    g.globalAlpha = 1;
  }
  // the little slime dot
  g.fillStyle = '#6fd0ff'; g.beginPath(); g.arc(head[0], head[1], 5, 0, 6.3); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(head[0] - 1.5, head[1] - 1.5, 1.6, 0, 6.3); g.fill();
}
