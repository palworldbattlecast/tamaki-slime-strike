// PETS: small procedural flying ball (round body, eyes, flapping wings). No model files; geometry shared, one tiny group per equipped pet.
import * as THREE from 'three';

export const PETS = [
  { id: 'none', name: 'NO PET', price: 0 },
  { id: 'pink', name: 'PINK', price: 300, c: '#ff7ac8', w: '#ffd1ec' },
  { id: 'black', name: 'BLACK', price: 500, c: '#2a2533', w: '#7d6aa8' },
  { id: 'white', name: 'WHITE', price: 500, c: '#ffffff', w: '#d9ecff' },
  { id: 'red', name: 'RED', price: 500, c: '#ff3b4f', w: '#ffb3bb' },
  { id: 'blue', name: 'BLUE', price: 500, c: '#3f7bff', w: '#b9d0ff' },
];
export const PET_BY_ID = Object.fromEntries(PETS.map((p) => [p.id, p]));

export function loadPets() {
  let d = {};
  try { d = JSON.parse(localStorage.getItem('tamakiPets') || '{}') || {}; } catch (e) { d = {}; }
  const owned = Array.isArray(d.owned) ? d.owned.filter((id) => PET_BY_ID[id]) : [];
  if (!owned.includes('none')) owned.push('none');
  return { owned, equipped: PET_BY_ID[d.equipped] && owned.includes(d.equipped) ? d.equipped : 'none' };
}
export function savePets(d) { try { localStorage.setItem('tamakiPets', JSON.stringify(d)); } catch (e) {} }

const bodyGeo = new THREE.SphereGeometry(0.22, 16, 12);
const eyeGeo = new THREE.SphereGeometry(0.068, 10, 8), pupGeo = new THREE.SphereGeometry(0.04, 8, 6), glintGeo = new THREE.SphereGeometry(0.014, 6, 4);
const wingGeo = new THREE.SphereGeometry(0.16, 10, 8).scale(1, 0.32, 0.6);
const eyeMat = new THREE.MeshBasicMaterial({ color: 0xffffff }), pupMat = new THREE.MeshBasicMaterial({ color: 0x120a1c });
const cheekGeo = new THREE.CircleGeometry(0.03, 8), cheekMat = new THREE.MeshBasicMaterial({ color: 0xff8fb0, transparent: true, opacity: 0.8 });
const matCache = {};
function mats(p) {
  return matCache[p.id] || (matCache[p.id] = {
    body: new THREE.MeshLambertMaterial({ color: p.c, emissive: new THREE.Color(p.c).multiplyScalar(0.28) }),
    wing: new THREE.MeshLambertMaterial({ color: p.w, emissive: new THREE.Color(p.w).multiplyScalar(0.3), side: THREE.DoubleSide, transparent: true, opacity: 0.92 }),
  });
}
export function createPetMesh(id) {
  const p = PET_BY_ID[id], m = mats(p), g = new THREE.Group(), body = new THREE.Mesh(bodyGeo, m.body);
  g.add(body);
  for (const s of [-1, 1]) {
    const e = new THREE.Mesh(eyeGeo, eyeMat); e.position.set(s * 0.085, 0.045, 0.17); g.add(e);
    const pu = new THREE.Mesh(pupGeo, pupMat); pu.position.set(s * 0.085, 0.04, 0.215); g.add(pu);
    const gl = new THREE.Mesh(glintGeo, eyeMat); gl.position.set(s * 0.085 + 0.012, 0.06, 0.25); g.add(gl);
    const ck = new THREE.Mesh(cheekGeo, cheekMat); ck.position.set(s * 0.15, -0.04, 0.155); ck.lookAt(s * 0.3, -0.04, 0.6); g.add(ck);
    const piv = new THREE.Group(); piv.position.set(s * 0.19, 0.07, -0.02);
    const w = new THREE.Mesh(wingGeo, m.wing); w.position.x = s * 0.15; piv.add(w); g.add(piv);
    g.userData[s < 0 ? 'wl' : 'wr'] = piv;
  }
  g.userData.body = body; g.scale.setScalar(1.3);
  return g;
}
export function flapPet(g, t) {
  const f = Math.sin(t * 24) * 0.7 + 0.35;
  g.userData.wl.rotation.z = -f; g.userData.wr.rotation.z = f;
  const sq = 1 + Math.sin(t * 24) * 0.03; g.userData.body.scale.set(1 / sq, sq, 1 / sq);
}
export function drawPetPreview(g, p, t, w, h) {
  g.clearRect(0, 0, w, h);
  if (!p.c) { g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = '700 26px sans-serif'; g.textAlign = 'center'; g.fillText('⊘', w / 2, h / 2 + 9); return; }
  g.fillStyle = 'rgba(20,10,40,.45)'; g.fillRect(0, 0, w, h);
  const cx = w / 2, cy = h / 2 + Math.sin(t * 3) * 3, f = Math.sin(t * 12) * 0.6 + 0.3, R = 20;
  g.fillStyle = p.w;
  for (const s of [-1, 1]) { g.save(); g.translate(cx + s * R * 0.85, cy - 2); g.rotate(-s * f); g.beginPath(); g.ellipse(s * 15, 0, 17, 8, 0, 0, 7); g.fill(); g.restore(); }
  g.fillStyle = p.c; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,.28)'; g.beginPath(); g.arc(cx - 7, cy - 8, 5, 0, 7); g.fill();
  for (const s of [-1, 1]) { g.fillStyle = '#fff'; g.beginPath(); g.arc(cx + s * 7.5, cy + 1, 5.4, 0, 7); g.fill(); g.fillStyle = '#120a1c'; g.beginPath(); g.arc(cx + s * 7.5, cy + 2, 3.2, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(cx + s * 7.5 + 1.2, cy + 0.8, 1.1, 0, 7); g.fill(); }
}
