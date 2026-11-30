import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import * as AU from './audio.js';
import { FILES as MAP_FILES, loadMap, constrain, spawnEnemyPos, spawnAroundPlayer, steerSeek, segmentHit, blockedBetween } from './map.js';

const Q = new URLSearchParams(location.search);
const $ = (id) => document.getElementById(id);
const WEAPON_FLIP = !Q.has('noflip');

const CHAR_DEFS = {
  tamaki: { name: 'TAMAKI', file: 'models/tamaki.glb', dance: 'All_Night_Dance' },
  ruby: { name: 'RUBY', file: 'models/ruby.glb', dance: 'FunnyDancing_01' },
  gold: { name: 'GUARDIAN', file: 'models/gold.glb', dance: 'Hip_Hop_Dance' },
  commander: { name: 'COMMANDER', file: 'models/commander.glb', dance: 'Breakdance_1990' },
  dizze: { name: 'DIZZE', file: 'models/dizze.glb', dance: 'Pop_Dance_LSA2' },
  loftie: { name: 'LOFTIE', file: 'models/loftie.glb', dance: 'Hip_Hop_Dance_2' },
  wuki: { name: 'WUKI', file: 'models/wuki.glb', dance: 'Bass_Beats' },
};
const CHAR_COLOR = { tamaki: '#3ddc84', ruby: '#ff3b5c', gold: '#ffc83d', commander: '#5b8db8', dizze: '#ff6fb5', loftie: '#3ee6c4', wuki: '#ffe03d' };
const MAX_SLOTS = 4;
const SND = { m9: 'pistol', glock: 'pistol', deagle: 'magnum', python: 'magnum', mp5: 'smg', type100: 'smg', ak47: 'ar', sig552: 'ar', aug: 'ar', high_power_ar: 'ar', rifle: 'plasma', mossberg: 'shotgun', spas: 'shotgun', aa12: 'shotgun', tac_sniper: 'sniper', barrett: 'sniper', rpg7: 'launcher', javelin: 'launcher', m202: 'launcher' };
const CHAR_ALIAS = { beats: 'wuki', pop: 'dizze', break: 'commander', hiphop: 'loftie' };
function resolveChar(id) { id = CHAR_ALIAS[id] || id; return CHAR_DEFS[id] ? id : 'tamaki'; }
const WEAPON_DEFS = {
  m9: { name: 'BERETTA', file: 'models/m9.glb', dmg: 1, rate: 0.2, pellets: 1, spread: 0.025, mag: 15, reload: 0.8, recoil: 0.15, range: 8.5, splash: 0, infinite: true, price: 0, ammoPrice: 0, ammoPack: 0, length: 0.34, startReserve: Infinity },
  deagle: { name: 'DEAGLE', file: 'models/deagle.glb', dmg: 3, rate: 0.45, pellets: 1, spread: 0.015, mag: 7, reload: 1.1, recoil: 0.5, range: 10, splash: 0, infinite: false, price: 40, ammoPrice: 20, ammoPack: 21, length: 0.36, startReserve: 21 },
  rifle: { name: 'PULSE RIFLE', file: 'models/weapon.glb', dmg: 2, rate: 0.11, pellets: 1, spread: 0.03, mag: 36, reload: 1.2, recoil: 0.15, range: 10, splash: 0, infinite: false, price: 80, ammoPrice: 25, ammoPack: 60, length: 0.78, startReserve: 90 },
  ak47: { name: 'AK-47', file: 'models/ak47.glb', dmg: 2, rate: 0.1, pellets: 1, spread: 0.05, mag: 30, reload: 1.3, recoil: 0.3, range: 10, splash: 0, infinite: false, price: 120, ammoPrice: 30, ammoPack: 60, length: 0.82, startReserve: 90 },
  spas: { name: 'SPAS-12', file: 'models/spas.glb', dmg: 1, rate: 0.6, pellets: 6, spread: 0.14, mag: 8, reload: 1.5, recoil: 0.6, range: 7, splash: 0, infinite: false, price: 180, ammoPrice: 40, ammoPack: 16, length: 0.72, startReserve: 24 },
  aa12: { name: 'AA-12', file: 'models/aa12.glb', dmg: 1, rate: 0.2, pellets: 5, spread: 0.17, mag: 20, reload: 1.8, recoil: 0.4, range: 7, splash: 0, infinite: false, price: 280, ammoPrice: 50, ammoPack: 20, length: 0.72, startReserve: 40 },
  glock: { name: 'GLOCK', file: 'models/glock.glb', dmg: 1, rate: 0.16, pellets: 1, spread: 0.03, mag: 17, reload: 0.75, recoil: 0.18, range: 8, splash: 0, infinite: false, price: 25, ammoPrice: 15, ammoPack: 51, length: 0.32, startReserve: 51 },
  python: { name: 'PYTHON', file: 'models/python.glb', dmg: 4, rate: 0.6, pellets: 1, spread: 0.012, mag: 6, reload: 1.4, recoil: 0.55, range: 10, splash: 0, infinite: false, price: 70, ammoPrice: 25, ammoPack: 18, length: 0.38, startReserve: 24 },
  mp5: { name: 'MP5', file: 'models/mp5.glb', dmg: 1, rate: 0.075, pellets: 1, spread: 0.045, mag: 30, reload: 1.0, recoil: 0.12, range: 8.5, splash: 0, infinite: false, price: 100, ammoPrice: 25, ammoPack: 90, length: 0.62, startReserve: 90 },
  sig552: { name: 'SIG 552', file: 'models/sig552.glb', dmg: 2, rate: 0.09, pellets: 1, spread: 0.035, mag: 30, reload: 1.2, recoil: 0.2, range: 10, splash: 0, infinite: false, price: 140, ammoPrice: 30, ammoPack: 60, length: 0.80, startReserve: 90 },
  aug: { name: 'AUG', file: 'models/aug.glb', dmg: 2, rate: 0.1, pellets: 1, spread: 0.03, mag: 30, reload: 1.15, recoil: 0.18, range: 10.5, splash: 0, infinite: false, price: 160, ammoPrice: 30, ammoPack: 60, length: 0.80, startReserve: 90 },
  high_power_ar: { name: 'HIGH POWER AR', file: 'models/halo_ar.glb', dmg: 3, rate: 0.13, pellets: 1, spread: 0.03, mag: 30, reload: 1.4, recoil: 0.28, range: 11, splash: 0, infinite: false, price: 200, ammoPrice: 35, ammoPack: 60, length: 0.80, startReserve: 90 },
  mossberg: { name: 'MOSSBERG', file: 'models/mossberg.glb', dmg: 1, rate: 0.9, pellets: 7, spread: 0.16, mag: 6, reload: 1.6, recoil: 0.7, range: 7, splash: 0, infinite: false, price: 150, ammoPrice: 35, ammoPack: 16, length: 0.70, startReserve: 24 },
  tac_sniper: { name: 'TAC SNIPER', file: 'models/tac_sniper.glb', dmg: 6, rate: 1.0, pellets: 1, spread: 0.002, mag: 5, reload: 1.8, recoil: 0.8, range: 14, splash: 0, infinite: false, price: 320, ammoPrice: 50, ammoPack: 10, length: 1.05, startReserve: 15 },
  barrett: { name: 'BARRETT .50', file: 'models/barrett.glb', dmg: 9, rate: 1.4, pellets: 1, spread: 0.003, mag: 8, reload: 2.2, recoil: 1.0, range: 15, splash: 0, infinite: false, price: 380, ammoPrice: 60, ammoPack: 8, length: 1.15, startReserve: 16 },
  rpg7: { name: 'RPG-7', file: 'models/rpg7.glb', dmg: 8, rate: 1.6, pellets: 1, spread: 0.02, mag: 1, reload: 1.8, recoil: 0.6, range: 12, splash: 2.2, infinite: false, price: 360, ammoPrice: 70, ammoPack: 3, length: 0.95, startReserve: 4 },
  javelin: { name: 'JAVELIN', file: 'models/javelin.glb', dmg: 10, rate: 2.2, pellets: 1, spread: 0.06, mag: 1, reload: 2.0, recoil: 0.6, range: 14, splash: 2.6, infinite: false, price: 400, ammoPrice: 80, ammoPack: 3, length: 1.10, startReserve: 4 },
  m202: { name: 'M202', file: 'models/m202.glb', dmg: 4, rate: 0.4, pellets: 1, spread: 0.03, mag: 4, reload: 2.6, recoil: 0.5, range: 11, splash: 1.8, infinite: false, price: 450, ammoPrice: 90, ammoPack: 4, length: 0.90, startReserve: 8 },
  type100: { name: 'TYPE 100', file: 'models/type100.glb', dmg: 1, rate: 0.08, pellets: 1, spread: 0.04, mag: 30, reload: 1.05, recoil: 0.14, range: 9, splash: 0, infinite: false, price: 110, ammoPrice: 25, ammoPack: 90, length: 0.68, startReserve: 90 },
};
const WPN_ORDER = ['m9', 'deagle', 'rifle', 'ak47', 'spas', 'aa12', 'glock', 'python', 'mp5', 'type100', 'sig552', 'aug', 'high_power_ar', 'mossberg', 'tac_sniper', 'barrett', 'rpg7', 'javelin', 'm202'];
// per-gun upgrades: [name, effect]
const UPGRADES = {
  m9: [['LASER SIGHT', { laser: 1 }], ['EXTENDED MAG', { mag: 35 }], ['HOLLOW POINT', { dmg: 2 }]],
  glock: [['SWITCH', { rate: 0.45 }], ['EXTENDED MAG', { mag: 50 }], ['QUICK MAG', { reload: 0.55 }]],
  python: [['EXT CYLINDER', { mag: 12 }], ['DOUBLE-SHOT MOD', { rate: 0.55 }], ['EXPLOSIVE ROUNDS', { splashSet: 1.6 }]],
  deagle: [['HOLLOW POINT', { dmg: 2 }], ['LASER SIGHT', { laser: 1 }], ['EXTENDO MAG', { mag: 14 }]],
  mp5: [['EXTENDO', { mag: 55 }], ['SILENCER', { rate: 0.8 }], ['DOUBLE DAMAGE', { dmg: 2 }]],
  type100: [['EXTENDED MAG', { mag: 60 }], ['FAST MAG', { reload: 0.55 }], ['LASER SIGHT', { laser: 1 }]],
  sig552: [['EXTENDO', { mag: 45 }], ['FOREGRIP', { spread: 0.5, recoil: 0.5 }], ['DOUBLE DAMAGE', { dmg: 2 }]],
  aug: [['EXTENDO', { mag: 50 }], ['LASER SIGHT', { laser: 1, spread: 0.7 }], ['FOREGRIP', { spread: 0.6, recoil: 0.5 }]],
  high_power_ar: [['MAG EXTENSION', { mag: 60 }], ['GRENADE LAUNCHER', { gl: 1 }], ['DOUBLE DAMAGE', { dmg: 2 }]],
  rifle: [['LASER SIGHT', { laser: 1 }], ['EXTENDO', { mag: 72 }], ['SWITCH', { rate: 0.6 }]],
  ak47: [['EXTENDO', { mag: 50 }], ['QUICK MAG', { reload: 0.6 }], ['FOREGRIP', { recoil: 0.4, spread: 0.75 }]],
  mossberg: [['QUICK RELOAD', { reload: 0.55 }], ['LASER SIGHT', { laser: 1 }], ['SLUGS', { dmg: 2 }]],
  spas: [['FOREGRIP', { recoil: 0.4, spread: 0.75 }], ['EXTENDED TUBE', { mag: 16 }], ['INCENDIARY', { burn: 1 }]],
  aa12: [['40 ROUND MAG', { mag: 40 }], ['QUICK RELOAD', { reload: 0.55 }], ['LASER SIGHT', { laser: 1 }]],
  tac_sniper: [['EXTENDED MAG', { mag: 8 }], ['DOUBLE DAMAGE', { dmg: 2 }], ['HQ SCOPE', { range: 1.4 }]],
  barrett: [['EXTENDED MAG', { mag: 16 }], ['FIRE RATE UP', { rate: 0.65 }], ['HQ SCOPE', { range: 1.4 }]],
  javelin: [['FASTER LOCK-ON', { rate: 0.6, reload: 0.7 }], ['BIGGER EXPLOSION', { splash: 1.6 }], ['TWIN MISSILES', { pellets: 2 }]],
  rpg7: [['STRONGER MISSILE', { dmg: 1.8 }], ['FASTER RELOAD', { reload: 0.55 }], ['LASER SIGHT', { laser: 1 }]],
  m202: [['8-ROCKET VOLLEY', { mag: 8 }], ['BIGGER EXPLOSION', { splash: 1.6 }], ['SWITCH MODULE', { rate: 0.6 }]],
};
// steeper per-tier upgrade prices (tier I < II < III, each much pricier)
const upgPrice = (id, i) => Math.max([60, 140, 300][i], Math.round((WEAPON_DEFS[id].price || 80) * [0.8, 1.8, 3.6][i] / 5) * 5);
const AMMO_CLASS = { m9: 'pistol', glock: 'pistol', deagle: 'pistol', python: 'pistol', mp5: 'smg', type100: 'smg', ak47: 'rifle', sig552: 'rifle', aug: 'rifle', rifle: 'rifle', high_power_ar: 'rifle', mossberg: 'shotgun', spas: 'shotgun', aa12: 'shotgun', tac_sniper: 'sniper', barrett: 'sniper', rpg7: 'explosive', javelin: 'explosive', m202: 'explosive' };
const CLASS_INFO = {
  pistol: { name: 'PISTOL', tag: 'PST', color: '#ffd24a' },
  smg: { name: 'SMG', tag: 'SMG', color: '#4fb8ff' },
  rifle: { name: 'RIFLE', tag: 'AR', color: '#ff8a2a' },
  shotgun: { name: 'SHOTGUN', tag: 'SG', color: '#ff3b5c' },
  sniper: { name: 'SNIPER', tag: 'SNP', color: '#b06bff' },
  explosive: { name: 'EXPLOSIVE', tag: 'EXP', color: '#6f8f2a' },
};
const BOOSTS = {
  spd: { name: 'MOVE SPEED', base: 50, max: 5, desc: (t) => '+' + t * 8 + '% move speed' },
  dmg: { name: 'ATTACK DAMAGE', base: 80, max: 5, desc: (t) => '+' + t * 15 + '% damage on every gun' },
  red: { name: 'DAMAGE REDUCTION', base: 70, max: 5, desc: (t) => '-' + t * 6 + '% damage taken' },
  coin: { name: 'COIN DROP', base: 60, max: 5, desc: (t) => '+' + t * 20 + '% coins from slimes' },
  hp: { name: 'MAX HEALTH', base: 60, max: 5, desc: (t) => '+' + t * 25 + ' max HP' },
};
const boostPrice = (k, t) => Math.round(BOOSTS[k].base * Math.pow(1.9, t) / 5) * 5;
const bt = (k) => (state.boost && state.boost[k]) || 0;
const dmgMult = () => 1 + 0.15 * bt('dmg');
const coinMult = () => 1 + 0.2 * bt('coin');
// shield: one linear progression, each purchase upgrades to the next step
const SHIELD_STEPS = [
  { name: 'BASIC SHIELD I', kind: 'Basic', max: 50, price: 70, color: 0x4aa8ff, css: '#4aa8ff' },
  { name: 'BASIC SHIELD II', kind: 'Basic', max: 80, price: 130, color: 0x4aa8ff, css: '#4aa8ff' },
  { name: 'KNOCKBACK SHIELD I', kind: 'Knockback', max: 100, price: 220, color: 0xff3344, css: '#ff3344', push: { every: 3, r: 2.8, f: 7, dmg: 0 } },
  { name: 'KNOCKBACK SHIELD II', kind: 'Knockback', max: 120, price: 340, color: 0xff3344, css: '#ff3344', push: { every: 1.8, r: 3.4, f: 10, dmg: 1 } },
  { name: 'FLAME AURA SHIELD I', kind: 'Flame Aura', max: 140, price: 500, color: 0xffa020, css: '#ffa020', push: { every: 1.8, r: 3.4, f: 10, dmg: 1 }, burn: { r: 3.0, dps: 2 } },
  { name: 'FLAME AURA SHIELD II', kind: 'Flame Aura', max: 170, price: 720, color: 0xffa020, css: '#ffa020', push: { every: 1.4, r: 3.8, f: 12, dmg: 2 }, burn: { r: 3.8, dps: 4 } },
];
const SKINS = {
  none: { name: 'DEFAULT', price: 0, css: 'linear-gradient(135deg,#777,#333)' },
  camo: { name: 'CAMO GREEN', price: 150, css: 'repeating-linear-gradient(45deg,#4d6b2e 0 6px,#2f4419 6px 11px,#7a8f4a 11px 15px)' },
  neon: { name: 'NEON PINK', price: 200, css: 'linear-gradient(135deg,#ff9ae6,#ff1aa8)' },
  chrome: { name: 'CHROME', price: 250, css: 'linear-gradient(135deg,#fff,#9aa6b2 50%,#eef3f8)' },
  gold: { name: 'GOLD', price: 300, css: 'linear-gradient(135deg,#fff2a8,#ffc83d 45%,#a8741a)' },
  galaxy: { name: 'GALAXY', price: 400, css: 'radial-gradient(circle at 30% 30%,#ff8af0,#6a2bd8 40%,#0b0628 80%)' },
};
const LS = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
};
const skinData = LS.get('tamakiSkins', { owned: ['none'], eq: {} });
if (!skinData.owned.includes('none')) skinData.owned.push('none');
const wKills = LS.get('tamakiWKills', {});
const ACH = [
  ['first_blood', 'FIRST BLOOD', 'Slay your first slime'],
  ['kills100', 'SLIME HUNTER', 'Slay 100 slimes (lifetime)'],
  ['kills1000', 'SLIME SLAYER', 'Slay 1,000 slimes (lifetime)'],
  ['wave5', 'WARMED UP', 'Reach wave 5'],
  ['wave10', 'SURVIVOR', 'Reach wave 10'],
  ['wave15', 'VETERAN', 'Reach wave 15'],
  ['wave20', 'LEGEND', 'Reach wave 20'],
  ['first_gun', 'NEW TOY', 'Buy a gun in the shop'],
  ['arsenal', 'FULL ARSENAL', 'Carry 4 guns at once'],
  ['maxed', 'FULLY LOADED', 'Buy all 3 upgrades on one gun'],
  ['shield1', 'BUBBLE UP', 'Buy a Basic Shield'],
  ['knock', 'BACK OFF!', 'Unlock the Knockback Shield'],
  ['flame', 'TOO HOT TO TOUCH', 'Max out the Flame Aura Shield'],
  ['boost', 'POWERED UP', 'Buy a player boost'],
  ['skin', 'DRIP', 'Buy a gun skin'],
  ['supply', 'RESUPPLY', 'Pick up an ammo box'],
  ['medic', 'MEDIC!', 'Pick up a health drop'],
  ['rich', 'MONEY BAGS', 'Hold 1,000 coins at once'],
  ['sniper', 'SHARPSHOOTER', '50 sniper kills (lifetime)'],
  ['boom', 'KABOOM', '50 launcher kills (lifetime)'],
];
const achData = LS.get('tamakiAch', {});
const toastQ = [];
function toast(html) {
  toastQ.push(html);
  if (toastQ.length === 1) showToast();
}
function showToast() {
  const el = $('toast'); if (!el || !toastQ.length) return;
  el.innerHTML = toastQ[0]; el.classList.add('on');
  setTimeout(() => { el.classList.remove('on'); setTimeout(() => { toastQ.shift(); showToast(); }, 350); }, 2300);
}
function ach(id) {
  if (achData[id]) return;
  const a = ACH.find((x) => x[0] === id); if (!a) return;
  achData[id] = new Date().toISOString(); LS.set('tamakiAch', achData);
  toast('🏆 <b>ACHIEVEMENT</b><br>' + a[1]); try { AU.chime(); } catch (e) {}
}
function classKills(cls) { let n = 0; for (const k in wKills) if (AMMO_CLASS[k] === cls) n += wKills[k]; return n; }
// effective stats with upgrades applied
function ws(id) {
  const d = WEAPON_DEFS[id], o = Object.assign({}, d, { laser: 0, gl: 0, burn: 0 });
  const owned = (state.upg && state.upg[id]) || [];
  (UPGRADES[id] || []).forEach(([, fx], i) => {
    if (!owned[i]) return;
    for (const k in fx) {
      const v = fx[k];
      if (k === 'mag' || k === 'pellets') o[k] = v;
      else if (k === 'splashSet') o.splash = v;
      else if (k === 'laser') { o.laser = 1; o.range *= 1.25; o.spread *= 0.8; }
      else if (k === 'gl' || k === 'burn') o[k] = 1;
      else o[k] *= v;
    }
  });
  return o;
}
const SLIME_FILES = {
  blue: 'models/enemy.glb',
  green: 'models/green_slime.glb',
  red: 'models/red_slime.glb',
  pink: 'models/slime_pink.glb',
  yellow: 'models/slime_yellow.glb',
  purple: 'models/slime_purple.glb',
  white: 'models/slime_white.glb',
};
// face: yaw added to atan2(dx,dz). 0 = model face is +Z (toward a camera at +Z when rot=0).
const SLIME = {
  blue:   { h: 1.25, hp: (w) => 2 + Math.floor(w * 0.7), spd: 1.7, spdW: 0.15, gold: [3, 5], score: 10, shadow: 1.3, sc: 0.9, atk: 8, color: 0x4fb8ff, face: 0 },
  green:  { h: 1.25, hp: (w) => 3 + Math.floor(w * 0.6), spd: 1.7, spdW: 0.15, gold: [5, 8], score: 14, shadow: 1.3, sc: 0.9, atk: 0, color: 0x66ff88, face: 0 },
  red:    { h: 1.40, hp: (w) => 5 + Math.floor(w * 1.1), spd: 2.6, spdW: 0.22, gold: [8, 12], score: 20, shadow: 1.6, sc: 1.05, atk: 12, color: 0xff4466, face: 0 },
  pink:   { h: 1.30, hp: (w) => 3 + Math.floor(w * 0.75), spd: 1.5, spdW: 0.12, gold: [8, 12], score: 18, shadow: 1.35, sc: 0.95, atk: 0, color: 0xff6ab5, face: 0 },
  yellow: { h: 1.20, hp: (w) => 4 + Math.floor(w * 0.85), spd: 2.4, spdW: 0.16, gold: [10, 15], score: 22, shadow: 1.9, sc: 1.05, atk: 0, color: 0xffe14a, fly: 3.25, face: 0 },
  purple: { h: 1.85, hp: (w) => 14 + Math.floor(w * 2.2), spd: 0.85, spdW: 0.06, gold: [16, 22], score: 32, shadow: 2.3, sc: 1.5, atk: 16, color: 0x9a4dff, tank: true, face: 0 },
  white:  { h: 1.30, hp: (w) => 3 + Math.floor(w * 0.7), spd: 1.35, spdW: 0.11, gold: [6, 10], score: 16, shadow: 1.35, sc: 0.95, atk: 0, color: 0xf2f0ea, face: 0 },
};
const SLIME_IDS = Object.keys(SLIME_FILES);
const ALIVE_CAP = 28;
const RANGED = { green: 1, pink: 1, white: 1 };

const canvas = $('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

const scene = new THREE.Scene();
const SKY = 0x8ab6e0;
scene.background = new THREE.Color(SKY);
scene.fog = new THREE.Fog(SKY, 80, 320);
const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 420);
scene.add(new THREE.HemisphereLight(0xffffff, 0x6b7d5a, 2.2));
const sun = new THREE.DirectionalLight(0xffffff, 2.2);
sun.position.set(6, 12, 8);
scene.add(sun);

function groundTex() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#4a4e54'; g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#45494f'; g.fillRect(0, 0, 128, 128); g.fillRect(128, 128, 128, 128);
  g.strokeStyle = 'rgba(0,0,0,.22)'; g.lineWidth = 2; g.strokeRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(28, 28);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshLambertMaterial({ map: groundTex() }));
ground.rotation.x = -Math.PI / 2; ground.position.y = -0.04; ground.visible = false; scene.add(ground);
// circular ring removed — map.js now uses a rectangular fence bound
const shadowTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 2, 32, 32, 30); gr.addColorStop(0, 'rgba(0,0,0,.45)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
})();
const shadowGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false });
function blob(size) { const m = new THREE.Mesh(shadowGeo, shadowMat); m.scale.set(size, 1, size); m.position.y = 0.02; scene.add(m); return m; }

const manager = new THREE.LoadingManager();
const loader = new GLTFLoader(manager).setMeshoptDecoder(MeshoptDecoder);
const progress = {};
const loadP = (u) => new Promise((res, rej) => loader.load(u, res, (e) => {
  progress[u] = e.total ? e.loaded / e.total : 0;
  const v = Object.values(progress);
  const pct = Math.round((v.reduce((a, b) => a + b, 0) / Math.max(1, Object.keys(CHAR_DEFS).length + Object.keys(WEAPON_DEFS).length + SLIME_IDS.length + MAP_FILES.length)) * 100);
  $('loading').textContent = pct + '%'; if (state.phase === 'loading') $('tload').textContent = 'Loading ' + pct + '%';
}, rej));

const state = {
  phase: 'loading', score: 0, wave: 0, hp: 100, maxHp: 100,
  best: +(localStorage.getItem('tamakiBest') || 0),
  shots: 0, kills: 0, coins: 0, char: resolveChar(Q.get('char') || 'tamaki'),
  slots: ['m9'], equipped: 'm9', ammo: {}, upg: {}, shopT: 0, pending: null, shield: 0, shieldMax: 0, hitT: 99, emoting: false,
  boost: {}, shStep: -1, waveBonus: 0,
  charmT: 0, charmFrom: null, charmImmune: 0, sleepT: 0, statusImmune: 0,
};
function resetAmmo() {
  state.ammo = {};
  for (const id of WPN_ORDER) {
    const d = WEAPON_DEFS[id];
    state.ammo[id] = { mag: d.mag, reserve: d.infinite ? Infinity : 0 };
  }
  state.ammo.m9.reserve = Infinity;
}
resetAmmo();
window.__game = state;

const charCache = {}; // id -> {gltf, model, mixer, actions, hand, ready}
const weaponMeshes = {};
const slimeProto = {};
const slimeSize = {};
let player, weaponHold, curChar = null, curLoco = null;
const enemies = [], bullets = [], eBullets = [], coins = [], sparks = [], drops = [];

function stripRoot(clip) {
  for (const t of clip.tracks) if (/Hips\.position$/.test(t.name)) {
    for (let i = 0; i < t.values.length; i += 3) { t.values[i] = t.values[0]; t.values[i + 2] = t.values[2]; }
  }
  return clip;
}
function prepareChar(id, gltf) {
  const model = gltf.scene;
  let hand = null;
  model.traverse((o) => { if (o.isMesh) o.frustumCulled = false; if (o.isBone && /RightHand$/.test(o.name)) hand = o; });
  const mixer = new THREE.AnimationMixer(model);
  const actions = {};
  for (const c of gltf.animations) {
    stripRoot(c);
    const a = mixer.clipAction(c);
    actions[c.name] = a;
  }
  // measure height in idle
  const idle = actions.Idle_9;
  if (idle) { idle.play(); mixer.update(0); model.updateMatrixWorld(true); }
  const box = new THREE.Box3().setFromObject(model, true);
  const h = box.max.y - box.min.y || 1.7;
  const s = 1.7 / h;
  model.scale.multiplyScalar(s);
  model.position.y -= box.min.y * s;
  if (idle) idle.stop();
  mixer.stopAllAction();
  return { gltf, model, mixer, actions, hand };
}
function danceName(id) { return CHAR_DEFS[id].dance; }
function playAction(ch, name, fade = 0.18, once = false) {
  const a = ch.actions[name] || ch.actions.Idle_9;
  if (!a) return;
  if (curLoco === a && ch === curChar) return;
  a.reset().setEffectiveWeight(1).fadeIn(fade);
  if (once) { a.setLoop(THREE.LoopOnce, 1); a.clampWhenFinished = true; }
  else { a.setLoop(THREE.LoopRepeat); a.clampWhenFinished = false; }
  a.play();
  if (curLoco && curLoco !== a) curLoco.fadeOut(fade);
  curLoco = a;
}
function setCharacter(id, dancing) {
  id = resolveChar(id);
  if (!charCache[id]) id = 'tamaki';
  state.char = id;
  if (curChar && curChar !== charCache[id]) {
    player.remove(curChar.model);
    curChar.mixer.stopAllAction();
  }
  curChar = charCache[id];
  if (!curChar.model.parent) player.add(curChar.model);
  curLoco = null;
  curChar.mixer.stopAllAction();
  if (dancing) playAction(curChar, danceName(id), 0.01);
  else playAction(curChar, 'Idle_9', 0.01);
  $('hplbl').textContent = CHAR_DEFS[id].name;
  $('badge').textContent = CHAR_DEFS[id].name[0];
  document.documentElement.style.setProperty('--cc', CHAR_COLOR[id] || '#3ddc84');
  document.querySelectorAll('#chars button').forEach((b) => b.classList.toggle('on', b.dataset.char === id));
}
const origMats = new WeakMap();
const envTex = (() => {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128; const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 128);
  gr.addColorStop(0, '#d8ecff'); gr.addColorStop(0.45, '#ffffff'); gr.addColorStop(0.5, '#8aa0b8'); gr.addColorStop(0.55, '#3a3028'); gr.addColorStop(1, '#151210');
  g.fillStyle = gr; g.fillRect(0, 0, 256, 128);
  g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(40, 20, 30, 18); g.fillRect(170, 30, 40, 12);
  const t = new THREE.CanvasTexture(c); t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace; return t;
})();
function patTex(draw) { const c = document.createElement('canvas'); c.width = c.height = 128; draw(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
const SKIN_MATS = {};
function skinMat(k) {
  if (SKIN_MATS[k]) return SKIN_MATS[k];
  const m = new THREE.MeshStandardMaterial({ envMap: envTex, side: THREE.DoubleSide });
  if (k === 'gold') { m.color.set(0xffc83d); m.metalness = 1; m.roughness = 0.25; m.emissive.set(0x3a2500); }
  else if (k === 'chrome') { m.color.set(0xf4f8fc); m.metalness = 1; m.roughness = 0.1; m.emissive.set(0x1a1d22); }
  else if (k === 'neon') { m.color.set(0xff4fd8); m.metalness = 0.2; m.roughness = 0.35; m.emissive.set(0xff1aa8); m.emissiveIntensity = 0.55; }
  else if (k === 'camo') {
    m.map = patTex((g) => { g.fillStyle = '#4d6b2e'; g.fillRect(0, 0, 128, 128); const cs = ['#2f4419', '#7a8f4a', '#3b2f1c'];
      for (let i = 0; i < 40; i++) { g.fillStyle = cs[i % 3]; g.beginPath(); g.ellipse(Math.random() * 128, Math.random() * 128, 6 + Math.random() * 14, 4 + Math.random() * 8, Math.random() * 3, 0, 7); g.fill(); } });
    m.roughness = 0.9; m.metalness = 0;
  } else if (k === 'galaxy') {
    const t = patTex((g) => { const gr = g.createLinearGradient(0, 0, 128, 128); gr.addColorStop(0, '#1a0640'); gr.addColorStop(0.5, '#6a2bd8'); gr.addColorStop(1, '#ff4fd8'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 90; i++) { g.fillStyle = 'rgba(255,255,255,' + (0.4 + Math.random() * 0.6) + ')'; g.fillRect(Math.random() * 128, Math.random() * 128, 1.5, 1.5); } });
    m.map = t; m.emissiveMap = t; m.emissive.set(0xffffff); m.emissiveIntensity = 0.45; m.metalness = 0.3; m.roughness = 0.3;
  }
  return (SKIN_MATS[k] = m);
}
const SKIN_KILLS = { none: 0, camo: 25, neon: 75, chrome: 150, gold: 300, galaxy: 600 };
const skinUnlocked = (id, k) => k === 'none' || skinData.owned.includes(k) || (wKills[id] || 0) >= SKIN_KILLS[k];
const skinOf = (id) => (skinData.eq[id] && SKINS[skinData.eq[id]] && skinUnlocked(id, skinData.eq[id]) ? skinData.eq[id] : 'none');
function applySkin(id) {
  const g = weaponMeshes[id]; if (!g) return;
  const k = skinOf(id);
  g.traverse((o) => {
    if (!o.isMesh) return;
    if (!origMats.has(o)) origMats.set(o, o.material);
    o.material = k === 'none' ? origMats.get(o) : skinMat(k);
  });
}
function makeWeapon(id, gltf) {
  const d = WEAPON_DEFS[id];
  const g = new THREE.Group();
  const wm = gltf.scene;
  const wb = new THREE.Box3().setFromObject(wm);
  const wsize = wb.getSize(new THREE.Vector3());
  const wc = wb.getCenter(new THREE.Vector3());
  wm.position.sub(wc);
  const wrap = new THREE.Group(); wrap.add(wm);
  wrap.scale.setScalar(d.length / Math.max(wsize.x, 0.01));
  wrap.rotation.y = WEAPON_FLIP ? Math.PI / 2 : -Math.PI / 2;
  wrap.position.set(0, -0.02, 0.16);
  g.add(wrap);
  g.userData.muzzle = new THREE.Vector3(0, 0.03, 0.16 + d.length * 0.52);
  g.visible = false;
  scene.add(g);
  return g;
}

async function init() {
  const charIds = Object.keys(CHAR_DEFS);
  const wpnIds = WPN_ORDER;
  const slimeIds = SLIME_IDS;
  const [cRes, wRes, sRes] = await Promise.all([
    Promise.all(charIds.map((id) => loadP(CHAR_DEFS[id].file))),
    Promise.all(wpnIds.map((id) => loadP(WEAPON_DEFS[id].file))),
    Promise.all(slimeIds.map((id) => loadP(SLIME_FILES[id]))),
  ]);
  player = new THREE.Group(); scene.add(player);
  player.userData.shadow = blob(1.2);
  charIds.forEach((id, i) => { charCache[id] = prepareChar(id, cRes[i]); });
  wpnIds.forEach((id, i) => { weaponMeshes[id] = makeWeapon(id, wRes[i]); applySkin(id); });
  slimeIds.forEach((id, i) => {
    const proto = sRes[i].scene;
    const eb = new THREE.Box3().setFromObject(proto);
    const es = eb.getSize(new THREE.Vector3());
    const target = SLIME[id].h;
    const escale = target / Math.max(es.y, 0.01);
    proto.scale.setScalar(escale);
    proto.position.y = -eb.min.y * escale;
    proto.traverse((o) => {
      if (!o.isMesh || !o.material) return;
      o.material.emissive = new THREE.Color(0);
      o.material.side = THREE.DoubleSide;
      o.castShadow = o.receiveShadow = false;
      o.frustumCulled = false;
    });
    slimeProto[id] = proto;
    slimeSize[id] = { h: target, r: Math.max(es.x, es.z) * escale * 0.5 };
  });
  await loadMap(loadP, scene);
  setCharacter(state.char, true);
  weaponHold = weaponMeshes[state.equipped];
  renderThumbs();
  state.phase = 'ready';
  $('startbtn').disabled = false; $('startbtn').textContent = 'START'; $('loading').textContent = '';
  $('tload').textContent = 'Ready!';
  if (Q.has('autostart')) startGame();
}
const thumbs = {};
let thumbR = null;
function renderThumbs(only) {
  if (!thumbR) {
    const r = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true, powerPreference: 'low-power' });
    r.setSize(192, 96); r.setPixelRatio(1);
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.setClearColor(0x3a4554, 1);
    const sc = new THREE.Scene();
    sc.add(new THREE.AmbientLight(0xffffff, 2.2));
    const dl = new THREE.DirectionalLight(0xffffff, 2); dl.position.set(2, 3, 3); sc.add(dl);
    thumbR = { r, sc, cam: new THREE.PerspectiveCamera(40, 2, 0.01, 20) };
  }
  const { r, sc, cam } = thumbR;
  const box = new THREE.Box3(), size = new THREE.Vector3(), ctr = new THREE.Vector3();
  for (const id of (only ? [only] : WPN_ORDER)) {
    const g = weaponMeshes[id].clone(true);
    g.visible = true; g.position.set(0, 0, 0); g.rotation.set(0.2, 0.95, 0.15);
    sc.add(g); g.updateMatrixWorld(true);
    box.setFromObject(g); box.getSize(size); box.getCenter(ctr);
    const m = Math.max(size.x, size.y, size.z, 0.2);
    cam.position.set(ctr.x + m * 0.42, ctr.y + m * 0.22, ctr.z + m * 0.78);
    cam.lookAt(ctr);
    r.render(sc, cam);
    thumbs[id] = r.domElement.toDataURL('image/png');
    sc.remove(g);
  }
}
const bubble = new THREE.Mesh(
  new THREE.SphereGeometry(0.95, 16, 12),
  new THREE.MeshBasicMaterial({ color: 0x66ccff, transparent: true, opacity: 0.2, depthWrite: false })
);
bubble.visible = false; scene.add(bubble);

// effects
const bulletGeo = new THREE.SphereGeometry(0.11, 8, 6);
const bulletMat = new THREE.MeshBasicMaterial({ color: 0xfff27a });
const gBulletMat = new THREE.MeshBasicMaterial({ color: 0xd4ff5a });
const spitGlowMat = new THREE.MeshBasicMaterial({ color: 0x55ff1f, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false });
const spitTrailMat = new THREE.MeshBasicMaterial({ color: 0x7dff3a, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false });
const spitRingGeo = new THREE.RingGeometry(0.28, 0.42, 20).rotateX(-Math.PI / 2);
const spitRingMat = new THREE.MeshBasicMaterial({ color: 0x66ff22, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false });
const spitTgtGeo = new THREE.RingGeometry(0.45, 0.62, 24).rotateX(-Math.PI / 2);
function spawnSpit(origin, dir, target) {
  const pb = new THREE.Mesh(bulletGeo, gBulletMat); pb.position.copy(origin); pb.scale.setScalar(2.2);
  const glow = new THREE.Mesh(bulletGeo, spitGlowMat); glow.scale.setScalar(1.9); pb.add(glow);
  scene.add(pb);
  const trail = [0.75, 0.55, 0.38].map((k) => { const t = new THREE.Mesh(bulletGeo, spitTrailMat); t.scale.setScalar(2.2 * k); t.position.copy(origin); scene.add(t); return t; });
  const ring = new THREE.Mesh(spitRingGeo, spitRingMat); ring.position.set(origin.x, 0.05, origin.z); scene.add(ring);
  const tgt = new THREE.Mesh(spitTgtGeo, new THREE.MeshBasicMaterial({ color: 0x9dff3a, transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false }));
  tgt.position.set(target.x, 0.06, target.z); scene.add(tgt);
  eBullets.push({ mesh: pb, v: dir.multiplyScalar(4.4), life: 4, spit: { trail, ring, tgt, hist: [], t: 0 } });
}
function killSpit(b, splat) {
  scene.remove(b.mesh);
  if (b.spit) { for (const t of b.spit.trail) scene.remove(t); scene.remove(b.spit.ring); scene.remove(b.spit.tgt); b.spit.tgt.material.dispose(); }
  if (b.kiss) { for (const t of b.kiss.trail) scene.remove(t); }
  if (b.puff) { for (const t of b.puff.trail) scene.remove(t); }
  if (b.smoke) { for (const t of b.smoke) scene.remove(t); }
  if (splat) burst(b.mesh.position, b.puff ? 0xd8d4ee : b.kiss ? 0xff6ab5 : 0x8cff3a, b.puff ? 10 : b.kiss ? 14 : 12, 3.2);
}

function makeHeartMesh(color = 0xff4fa3, s = 1) {
  const g = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ color, transparent: true, depthWrite: false, fog: false });
  const sph = new THREE.SphereGeometry(0.16, 8, 6);
  const a = new THREE.Mesh(sph, mat); a.position.set(-0.1, 0.1, 0);
  const b = new THREE.Mesh(sph, mat); b.position.set(0.1, 0.1, 0);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.28, 6), mat);
  tip.rotation.z = Math.PI; tip.position.set(0, -0.12, 0);
  g.add(a, b, tip); g.scale.setScalar(s);
  return g;
}
function spawnKiss(origin, dir, from) {
  const mesh = makeHeartMesh(0xff4fa3, 1.15);
  mesh.position.copy(origin); scene.add(mesh);
  const trailMat = new THREE.MeshBasicMaterial({ color: 0xff8ad4, transparent: true, opacity: 0.55, depthWrite: false, fog: false });
  const trail = [0.7, 0.5, 0.32].map((k) => { const t = makeHeartMesh(0xff8ad4, k); t.children.forEach((c) => { c.material = trailMat; }); t.position.copy(origin); scene.add(t); return t; });
  eBullets.push({ mesh, v: dir.multiplyScalar(5.2), life: 3.5, kiss: { trail, hist: [], t: 0, from } });
}

const puffMat = new THREE.MeshBasicMaterial({ color: 0xe8e4f8, transparent: true, opacity: 0.72, depthWrite: false, fog: false });
const puffTrailMat = new THREE.MeshBasicMaterial({ color: 0xc8c4e0, transparent: true, opacity: 0.4, depthWrite: false, fog: false });
const puffGeo = new THREE.SphereGeometry(0.28, 10, 8);
function makePuffCloud(s = 1, mat = puffMat) {
  const g = new THREE.Group();
  const spots = [[0, 0, 0, 1], [0.22, 0.12, 0.08, 0.7], [-0.2, 0.08, -0.1, 0.65], [0.05, 0.2, -0.16, 0.55], [-0.08, -0.1, 0.18, 0.5]];
  for (const [x, y, z, k] of spots) {
    const m = new THREE.Mesh(puffGeo, mat);
    m.position.set(x, y, z); m.scale.setScalar(k);
    g.add(m);
  }
  g.scale.setScalar(s);
  return g;
}
function spawnPuff(origin, dir) {
  const mesh = makePuffCloud(1.15);
  mesh.position.copy(origin); scene.add(mesh);
  const trail = [0.85, 0.62, 0.42].map((k) => { const t = makePuffCloud(k, puffTrailMat); t.position.copy(origin); scene.add(t); return t; });
  eBullets.push({ mesh, v: dir.multiplyScalar(2.55), life: 4.6, puff: { trail, hist: [], t: 0 } });
}

const blastFx = [];
const blastRingGeo = new THREE.RingGeometry(0.55, 1, 32).rotateX(-Math.PI / 2);
const blastSphereGeo = new THREE.SphereGeometry(1, 14, 10);
function bodyCenter(e, v) {
  return (v || tmpV2).copy(e.obj.position).setY(e.obj.position.y + e.obj.scale.y * e.h * 0.5);
}
function blast(pos, radius, dmg, wid, opts = {}) {
  if (!radius || radius <= 0) return 0;
  const col = opts.color || 0xffa040;
  AU.explosion(radius > 2.4 ? 1.35 : radius > 1.7 ? 1 : 0.7);
  burst(pos, col, 16 + Math.floor(radius * 3), 5 + radius);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false, fog: false });
  const sphMat = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.38, depthWrite: false, fog: false });
  const ring = new THREE.Mesh(blastRingGeo, ringMat); ring.position.set(pos.x, pos.y + 0.05, pos.z); ring.scale.setScalar(0.2); scene.add(ring);
  const sph = new THREE.Mesh(blastSphereGeo, sphMat); sph.position.copy(pos); sph.scale.setScalar(0.2); scene.add(sph);
  blastFx.push({ ring, sph, ringMat, sphMat, life: 0.62, max: 0.62, radius });
  let n = 0;
  for (const f of enemies) {
    if (f.dying) continue;
    bodyCenter(f, tmpV);
    const d = tmpV.distanceTo(pos);
    if (d > radius + f.r) continue;
    if (blockedBetween(pos.x, pos.z, f.obj.position.x, f.obj.position.z, Math.max(0.9, pos.y))) continue;
    const t = 1 - Math.min(1, d / (radius + f.r));
    const fall = 0.35 + 0.65 * t * t;
    if (!f.tank) {
      const nx = f.obj.position.x - pos.x, nz = f.obj.position.z - pos.z, nd = Math.hypot(nx, nz) || 1;
      f.kv = { x: (nx / nd) * 4 * fall, z: (nz / nd) * 4 * fall };
    }
    damageEnemy(f, dmg * fall, wid);
    n++;
  }
  return n;
}
function tickBlastFx(dt) {
  for (let i = blastFx.length - 1; i >= 0; i--) {
    const f = blastFx[i]; f.life -= dt;
    const u = 1 - Math.max(0, f.life) / f.max;
    const s = f.radius * (0.2 + 0.8 * u);
    f.ring.scale.setScalar(Math.max(0.05, s));
    f.sph.scale.setScalar(Math.max(0.05, s));
    f.ringMat.opacity = 0.9 * (1 - u);
    f.sphMat.opacity = 0.38 * (1 - u) * (1 - u);
    if (f.life <= 0) { scene.remove(f.ring); scene.remove(f.sph); f.ringMat.dispose(); f.sphMat.dispose(); blastFx.splice(i, 1); }
  }
}
function puffSmoke(pos, list) {
  const m = new THREE.Mesh(bulletGeo, new THREE.MeshBasicMaterial({ color: 0xc8c2b8, transparent: true, opacity: 0.55, depthWrite: false, fog: false }));
  m.position.copy(pos); m.position.x += (Math.random() - 0.5) * 0.16; m.position.z += (Math.random() - 0.5) * 0.16;
  m.scale.setScalar(1.05 + Math.random() * 0.7); scene.add(m);
  list.push(m);
  if (list.length > 28) { const old = list.shift(); scene.remove(old); if (old.material && old.material !== rocketMat) old.material.dispose?.(); }
}

const charmHearts = [];
(function makeCharmHearts() {
  for (let i = 0; i < 5; i++) {
    const h = makeHeartMesh(0xff4fa3, 0.7);
    h.visible = false; scene.add(h); charmHearts.push(h);
  }
})();
function makeZed() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 64;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 64, 64);
  g.font = '900 48px system-ui, sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = '#c9d8ff'; g.strokeStyle = '#2a3358'; g.lineWidth = 5;
  g.strokeText('Z', 32, 34); g.fillText('Z', 32, 34);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.32), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, fog: false }));
  m.visible = false; scene.add(m);
  return m;
}
const sleepZs = [makeZed(), makeZed(), makeZed()];
function statusActive() { return state.charmT > 0 || state.sleepT > 0; }
function canApplyStatus() { return !statusActive() && (state.statusImmune || 0) <= 0 && (state.charmImmune || 0) <= 0; }
function setSleepFx(on) {
  const el = $('sleeptint');
  if (el) el.classList.toggle('on', !!on);
  sleepZs.forEach((z) => { z.visible = !!on; });
}
function clearStatuses(silent) {
  const had = statusActive();
  state.charmT = 0; state.charmFrom = null;
  state.sleepT = 0;
  setSleepFx(false);
  if (had && !silent) {
    state.statusImmune = 1.15;
    state.charmImmune = 1.15;
  }
}
function setCharm(from, dur = 2) {
  if (!canApplyStatus()) return false;
  state.charmT = dur; state.charmFrom = from; state.charmImmune = 0; state.statusImmune = 0;
  return true;
}
function setSleep(dur) {
  if (!canApplyStatus()) return false;
  state.sleepT = dur != null ? dur : 2 + Math.random() * 0.5;
  setSleepFx(true);
  return true;
}
function clearCharm() { if (state.charmT > 0) clearStatuses(); }
function clearSleep() { if (state.sleepT > 0) clearStatuses(); }

function dropCargo(e) {
  if (!e.carrying) return;
  e.carrying = false;
  if (e.cargo) { if (e.cargo.parent) e.cargo.parent.remove(e.cargo); e.cargo = null; }
  spawnEnemy('blue', { x: e.obj.position.x + (Math.random() - 0.5) * 0.4, z: e.obj.position.z + (Math.random() - 0.5) * 0.4, y: e.obj.position.y - 0.35, falling: true });
}
const plasmaMat = new THREE.MeshBasicMaterial({ color: 0x39ff14 });
const rocketMat = new THREE.MeshBasicMaterial({ color: 0xff8a2a });
const nadeMat = new THREE.MeshBasicMaterial({ color: 0x55603a });
const laserGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, 0, 1)]);
const laser = new THREE.Line(laserGeo, new THREE.LineBasicMaterial({ color: 0xff2020, transparent: true, opacity: 0.85 }));
laser.frustumCulled = false; laser.visible = false; scene.add(laser);
const flash = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0.9 }));
flash.visible = false; scene.add(flash);
const flashLight = new THREE.PointLight(0xffc060, 0, 4); scene.add(flashLight);
const sparkGeo = new THREE.SphereGeometry(0.07, 5, 4);
function burst(pos, color, n = 10, speed = 4) {
  const m = new THREE.MeshBasicMaterial({ color, transparent: true });
  for (let i = 0; i < n; i++) {
    const s = new THREE.Mesh(sparkGeo, m); s.position.copy(pos);
    s.userData.v = new THREE.Vector3((Math.random() - 0.5) * 2, Math.random() * 1.5 + 0.3, (Math.random() - 0.5) * 2).multiplyScalar(speed);
    s.userData.life = 0.45 + Math.random() * 0.25; scene.add(s); sparks.push(s);
  }
}
const coinGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.05, 12);
const coinMat = new THREE.MeshLambertMaterial({ color: 0xffd24a, emissive: 0x664400 });
function spawnCoins(pos, total) {
  const n = Math.min(total, 10), per = Math.floor(total / n); let extra = total - per * n;
  for (let i = 0; i < n; i++) {
    const val = per + (extra-- > 0 ? 1 : 0);
    const m = new THREE.Mesh(coinGeo, coinMat);
    m.rotation.x = Math.PI / 2;
    m.position.copy(pos);
    m.position.x += (Math.random() - 0.5) * 0.5;
    m.position.z += (Math.random() - 0.5) * 0.5;
    m.position.y = 0.35;
    const ang = Math.random() * Math.PI * 2;
    scene.add(m);
    if (val > 1) m.scale.setScalar(Math.min(1.8, 1 + (val - 1) * 0.12));
    coins.push({ mesh: m, v: new THREE.Vector3(Math.cos(ang) * 2, 3.5, Math.sin(ang) * 2), life: 12, magnet: false, val });
  }
}

// ---------- drops: typed ammo boxes + rare health box ----------
const dropGeo = new THREE.BoxGeometry(0.5, 0.36, 0.36);
const dropMats = {};
function labelTex(bg, fg, text, heart) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 96; const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, 128, 96);
  g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 8; g.strokeRect(4, 4, 120, 88);
  if (heart) {
    g.fillStyle = '#e01b2f'; g.beginPath(); g.moveTo(64, 80); g.bezierCurveTo(10, 46, 26, 8, 64, 30); g.bezierCurveTo(102, 8, 118, 46, 64, 80); g.fill();
  } else {
    g.fillStyle = fg; g.font = '900 38px Arial Black, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 64, 50);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function dropMat(kind) {
  if (dropMats[kind]) return dropMats[kind];
  const t = kind === 'health' ? labelTex('#ffffff', '#e01b2f', '', true) : labelTex(CLASS_INFO[kind].color, kind === 'explosive' || kind === 'sniper' ? '#fff' : '#1a1a1a', CLASS_INFO[kind].tag);
  return (dropMats[kind] = new THREE.MeshLambertMaterial({ map: t, emissive: 0x222222 }));
}
const dropGlowGeo = new THREE.RingGeometry(0.35, 0.5, 20).rotateX(-Math.PI / 2);
function spawnDrop(pos, kind) {
  const m = new THREE.Mesh(dropGeo, dropMat(kind));
  m.position.set(pos.x, 0.45, pos.z); scene.add(m);
  const glow = new THREE.Mesh(dropGlowGeo, new THREE.MeshBasicMaterial({ color: kind === 'health' ? 0xff3355 : new THREE.Color(CLASS_INFO[kind].color), transparent: true, opacity: 0.8, depthWrite: false }));
  glow.position.set(pos.x, 0.04, pos.z); scene.add(glow);
  drops.push({ mesh: m, glow, kind, life: 22, t: Math.random() * 6 });
}
function maybeDrop(pos) {
  if (Math.random() < 0.04) { spawnDrop(pos, 'health'); return; }
  if (Math.random() < 0.16) {
    const carried = [...new Set(state.slots.filter((id) => !WEAPON_DEFS[id].infinite).map((id) => AMMO_CLASS[id]))];
    const all = Object.keys(CLASS_INFO);
    const cls = carried.length && Math.random() < 0.75 ? carried[Math.floor(Math.random() * carried.length)] : all[Math.floor(Math.random() * all.length)];
    spawnDrop(pos, cls);
  }
}
function pickupDrop(d) {
  if (d.kind === 'health') {
    if (state.hp >= state.maxHp) return false;
    state.hp = Math.min(state.maxHp, state.hp + 35);
    toast('<span style="color:#ff4d6d">❤</span> +35 HP'); ach('medic');
  } else {
    const guns = state.slots.filter((id) => AMMO_CLASS[id] === d.kind && !WEAPON_DEFS[id].infinite);
    if (!guns.length) return false;
    for (const id of guns) state.ammo[id].reserve += WEAPON_DEFS[id].ammoPack; // only adds, never lowers
    toast(`<span style="color:${CLASS_INFO[d.kind].color}">■</span> ${CLASS_INFO[d.kind].name} AMMO +`); ach('supply');
  }
  AU.chime(); updateHud(); return true;
}
function clearDrops() { for (const d of drops) { scene.remove(d.mesh); scene.remove(d.glow); } drops.length = 0; }
window.__drop = (kind) => { const a = Math.random() * 6.28; spawnDrop({ x: player.position.x + Math.cos(a) * 2.2, z: player.position.z + Math.sin(a) * 2.2 }, kind); };

// shield aura visuals
const auraRing = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.05, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6, depthWrite: false }));
auraRing.visible = false; scene.add(auraRing);
const pulseRing = new THREE.Mesh(new THREE.RingGeometry(0.85, 1, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false }));
pulseRing.visible = false; scene.add(pulseRing);
let pushT = 0, pulseT = 0, auraTickT = 0;

const marker = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.7, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xff3366, transparent: true, opacity: 0.85, depthWrite: false }));
marker.visible = false; scene.add(marker);

// input
const input = { mx: 0, my: 0, fire: false, auto: true, stickId: null, sx: 0, sy: 0 };
const stick = $('stick'), knob = $('knob');
canvas.addEventListener('pointerdown', (e) => {
  if (state.phase !== 'play') return;
  if (e.clientX < window.innerWidth * 0.55 && input.stickId === null) {
    input.stickId = e.pointerId; input.sx = e.clientX; input.sy = e.clientY;
    stick.style.left = e.clientX + 'px'; stick.style.top = e.clientY + 'px'; stick.style.display = 'block';
    knob.style.transform = ''; $('stickhint').classList.add('hidden');
  }
});
window.addEventListener('pointermove', (e) => {
  if (e.pointerId !== input.stickId) return;
  let dx = e.clientX - input.sx, dy = e.clientY - input.sy; const d = Math.hypot(dx, dy), R = 50;
  if (d > R) { dx *= R / d; dy *= R / d; }
  input.mx = dx / R; input.my = dy / R;
  knob.style.transform = `translate(${dx}px,${dy}px)`;
});
const endStick = (e) => { if (e.pointerId !== input.stickId) return; input.stickId = null; input.mx = input.my = 0; stick.style.display = 'none'; };
window.addEventListener('pointerup', endStick); window.addEventListener('pointercancel', endStick);
const fireBtn = $('fire');
fireBtn.addEventListener('pointerdown', (e) => { e.preventDefault(); input.fire = true; fireBtn.classList.add('on'); });
const fireUp = () => { input.fire = false; fireBtn.classList.remove('on'); };
fireBtn.addEventListener('pointerup', fireUp); fireBtn.addEventListener('pointercancel', fireUp); fireBtn.addEventListener('pointerleave', fireUp);
$('auto').addEventListener('pointerdown', (e) => { e.preventDefault(); input.auto = !input.auto; $('auto').classList.toggle('on', input.auto); });
$('reload').addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); requestReload(); });

const keys = {};
window.addEventListener('keydown', (e) => {
  keys[e.code] = true;
  if (e.code === 'Space') input.fire = true;
  if (e.code === 'KeyP') togglePause();
  if (e.code === 'KeyE' || e.code === 'KeyQ') swapWeapon();
  if (e.code === 'Tab') { e.preventDefault(); if (!e.repeat && state.phase === 'play' && !wheel.open) openWheel(null); }
  if (e.code === 'KeyG') doEmote();
  if (e.code === 'KeyR' && !e.repeat) requestReload();
});

window.addEventListener('keyup', (e) => { keys[e.code] = false; if (e.code === 'Space') input.fire = false; if (e.code === 'Tab' && wheel.open) { e.preventDefault(); closeWheel(true); } });
document.addEventListener('gesturestart', (e) => e.preventDefault());
document.addEventListener('touchmove', (e) => {
  if (state.phase === 'shop' || (e.target && e.target.closest && e.target.closest('#shop, .menuscreen input, .panel, .scrolly'))) return;
  e.preventDefault();
}, { passive: false });
document.addEventListener('dblclick', (e) => e.preventDefault());

function playControls(on) {
  ['hud', 'fire', 'auto', 'swap', 'reload', 'emote', 'stickhint', 'pause', 'ammo'].forEach((id) => $(id).classList.toggle('hidden', !on));
  if (!on) { stick.style.display = 'none'; input.stickId = null; input.mx = input.my = 0; input.fire = false; }
}

function startGame() {
  for (const e of enemies) { scene.remove(e.obj); if (e.shadow) scene.remove(e.shadow); } enemies.length = 0;
  for (const b of bullets) scene.remove(b.mesh); bullets.length = 0;
  for (const b of eBullets) killSpit(b); eBullets.length = 0;
  for (const c of coins) scene.remove(c.mesh); coins.length = 0;
  clearDrops();
  state.boost = {}; state.shStep = -1; state.maxHp = 100;
  state.score = 0; state.wave = 0; state.hp = state.maxHp; state.shots = 0; state.kills = 0;
  state.coins = Q.has('coins') ? +Q.get('coins') : 0;
  state.upg = {}; state.slots = ['m9']; state.equipped = 'm9'; state.pending = null; state.shield = 0; state.shieldMax = 0; state.hitT = 99; state.emoting = false;
  clearStatuses(true); state.charmImmune = 0; state.statusImmune = 0;
  resetAmmo();
  player.position.set(0, 0, 0); player.rotation.y = 0;
  setCharacter(state.char, false);
  equipWeapon('m9');
  ['start', 'over', 'paused', 'shop'].forEach((id) => $(id).classList.add('hidden'));
  showScreen(null); closeWheel(false);
  localStorage.setItem('tamakiGames', +(localStorage.getItem('tamakiGames') || 0) + 1);
  AU.pauseMusic(false); AU.setMusic('battle');
  playControls(true);
  updateHud();
  state.phase = 'play';
  nextWave();
}

$('startbtn').addEventListener('click', startGame);
$('restart').addEventListener('click', startGame);
$('prest').addEventListener('click', startGame);
$('resume').addEventListener('click', () => { if (state.phase === 'pause') resumePlay(); });
$('pause').addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); togglePause(); });

$('emote').addEventListener('pointerdown', (e) => { e.preventDefault(); doEmote(); });
$('skip').addEventListener('click', closeShop);
document.querySelectorAll('#shoptabs button').forEach((b) => {
  b.addEventListener('click', () => { shopTab = b.dataset.tab; confirmId = null; AU.uiTap(); renderShop(true); });
});
document.querySelectorAll('#chars button').forEach((b) => {
  b.addEventListener('click', () => { if (state.phase === 'ready' || state.phase === 'loading') setCharacter(b.dataset.char, true); });
});

function togglePause() {
  if (state.phase === 'play') {
    state.phase = 'pause';
    input.fire = false;
    stick.style.display = 'none'; input.stickId = null; input.mx = input.my = 0;
    $('paused').classList.remove('hidden'); closeWheel(false);
    AU.pauseMusic(true); syncAudioButtons();
  } else if (state.phase === 'pause') resumePlay();
}
function resumePlay() {
  $('paused').classList.add('hidden'); AU.pauseMusic(false);
  state.phase = 'play';
}

function equipWeapon(id) {
  for (const k of WPN_ORDER) if (weaponMeshes[k]) weaponMeshes[k].visible = false;
  state.equipped = id; reloadT = 0;
  weaponHold = weaponMeshes[id];
  if (weaponHold) weaponHold.visible = state.phase !== 'ready' && state.phase !== 'dead';
  updateHud();
}
function swapWeapon() {
  if (state.phase !== 'play' && state.phase !== 'shop') return;
  if (state.slots.length < 2) return;
  const i = state.slots.indexOf(state.equipped);
  AU.reloadClick(false);
  equipWeapon(state.slots[(i + 1) % state.slots.length]);
}
function doEmote() {
  if (state.phase !== 'play') return;
  state.emoting = true;
  $('emote').classList.add('on');
  if (curChar) playAction(curChar, danceName(state.char), 0.12);
}
function ensureBeretta() {
  const dry = state.slots.every((id) => {
    const a = state.ammo[id], d = WEAPON_DEFS[id];
    return a.mag <= 0 && (a.reserve <= 0) && !d.infinite;
  });
  if (!dry) return;
  if (!state.slots.includes('m9')) {
    if (state.slots.length < MAX_SLOTS) state.slots.push('m9');
    else state.slots[state.slots.indexOf(state.equipped)] = 'm9';
  }
  const d = WEAPON_DEFS.m9;
  state.ammo.m9.mag = d.mag; state.ammo.m9.reserve = Infinity;
  equipWeapon('m9');
}
function hurt(amt) {
  if (state.phase !== 'play') return;
  state.hitT = 0;
  amt *= 1 - 0.06 * bt('red');
  if (state.shield > 0) {
    const ab = Math.min(state.shield, amt);
    state.shield -= ab; amt -= ab;
  }
  if (amt > 0) state.hp -= amt;
  const hb = $('hpbar'); hb.classList.remove('hit'); void hb.offsetWidth; hb.classList.add('hit');
  updateHud();
  $('flash').style.opacity = 1; setTimeout(() => ($('flash').style.opacity = 0), 120);
  if (state.hp <= 0) gameOver();
}
function giveWeapon(id) {
  const d = WEAPON_DEFS[id];
  if (state.slots.includes(id)) return true;
  if (state.slots.length < MAX_SLOTS) {
    state.slots.push(id);
    state.ammo[id].mag = Math.max(state.ammo[id].mag, ws(id).mag);
    state.ammo[id].reserve = d.infinite ? Infinity : Math.max(state.ammo[id].reserve, d.startReserve);
    equipWeapon(id);
    return true;
  }
  // replace equipped
  const old = state.equipped;
  const idx = state.slots.indexOf(old);
  state.ammo[old].mag = 0; state.ammo[old].reserve = 0;
  state.slots[idx] = id;
  state.ammo[id].mag = Math.max(state.ammo[id].mag, ws(id).mag);
  state.ammo[id].reserve = d.infinite ? Infinity : Math.max(state.ammo[id].reserve, d.startReserve);
  equipWeapon(id);
  return true;
}

function wavePlan(w) {
  if (Q.has('fast')) return { blue: 2, green: 0, red: 0, pink: 0, yellow: 0, purple: 0, white: 0 };
  const total = Math.min(60, 12 + w * 5); // w1=17, w5=37, w9=57, w10=60
  const counts = { blue: 0, green: 0, red: 0, pink: 0, yellow: 0, purple: 0, white: 0 };
  if (w >= 2) counts.green = Math.min(1 + Math.floor((w - 2) * 0.7), Math.floor(total * 0.24));
  if (w >= 3) counts.pink = Math.min(1 + Math.floor((w - 3) * 0.5), 3);
  if (w >= 4) counts.white = Math.min(1 + Math.floor((w - 4) * 0.5), 3);
  if (w >= 4) counts.red = Math.min(1 + Math.floor((w - 4) * 0.7), Math.floor(total * 0.2));
  if (w >= 5) counts.yellow = Math.min(1 + Math.floor((w - 5) * 0.4), 2);
  if (w >= 6) counts.purple = Math.min(1 + Math.floor((w - 6) * 0.35), 2);
  const used = counts.green + counts.red + counts.pink + counts.yellow + counts.purple + counts.white;
  counts.blue = Math.max(0, total - used);
  return counts;
}
let spawnQueue = [];
let spawnTimer = 0;
function nextWave() {
  state.wave++;
  const plan = wavePlan(state.wave);
  for (const w of [5, 10, 15, 20]) if (state.wave >= w) ach('wave' + w);
  spawnQueue = [];
  for (const k of SLIME_IDS) for (let i = 0; i < (plan[k] || 0); i++) spawnQueue.push(k);
  for (let i = spawnQueue.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [spawnQueue[i], spawnQueue[j]] = [spawnQueue[j], spawnQueue[i]]; }
  spawnTimer = 0.8;
  const b = $('wavebanner'); b.textContent = 'WAVE ' + state.wave; b.style.opacity = 1; setTimeout(() => (b.style.opacity = 0), 1400);
  updateHud();
}
function spawnEnemy(kind, at) {
  const def = SLIME[kind] || SLIME.blue;
  const proto = slimeProto[kind] || slimeProto.blue;
  const obj = new THREE.Group();
  const m = proto.clone(true);
  m.traverse((o) => { if (o.isMesh && o.material) o.material = o.material.clone(); });
  obj.add(m);
  const p = at || spawnAroundPlayer(player.position.x, player.position.z, 14, 26, 0.65);
  const fly = def.fly || 0;
  obj.position.set(p.x, at && at.y != null ? at.y : fly, p.z);
  const sc = def.sc + Math.random() * 0.2 + Math.min(state.wave * 0.025, 0.25);
  obj.scale.setScalar(sc);
  scene.add(obj);
  const baseHp = def.hp(state.wave);
  const speed = def.spd + Math.random() * 0.4 + state.wave * def.spdW;
  const e = {
    obj, model: m, kind, hp: baseHp, maxHp: baseHp, speed, tank: !!def.tank, fly,
    phase: Math.random() * 6, hitT: 0, r: slimeSize[kind].r * sc, h: slimeSize[kind].h,
    shadow: blob(def.shadow * sc), dying: 0, atkCd: 0.5 + Math.random(),
    falling: !!(at && at.falling), vy: at && at.falling ? 0 : 0,
    yaw: null, rush: 0,
  };
  if (kind === 'yellow') {
    const cargo = slimeProto.blue.clone(true);
    cargo.scale.setScalar(0.55);
    cargo.position.set(0, -0.28, 0);
    cargo.traverse((o) => { if (o.isMesh && o.material) { o.material = o.material.clone(); o.frustumCulled = false; } });
    obj.add(cargo);
    e.carrying = true; e.cargo = cargo; e.dropIn = 1.6 + Math.random() * 1.2;
  }
  enemies.push(e);
  return e;
}

function damageEnemy(e, dmg, wid) {
  if (e.dying) return;
  if (wid) e.lastBy = wid;
  e.hp -= dmg; e.hitT = 0.12;
  if (e.hp > 0) AU.splat();
  if (e.hp <= 0) {
    AU.pop();
    const p = tmpV2.copy(e.obj.position).setY(e.obj.scale.y * e.h * 0.5);
    e.dying = 0.35;
    if (e.kind === 'yellow' && e.carrying) dropCargo(e);
    if (state.charmFrom === e) clearCharm();
    const def = SLIME[e.kind] || SLIME.blue;
    state.score += def.score * state.wave; state.kills++;
    const base = def.gold[0] + Math.floor(Math.random() * (def.gold[1] - def.gold[0] + 1));
    const drop = Math.max(1, Math.round(base * (1 + (state.wave - 1) * 0.2) * coinMult()));
    spawnCoins(p, drop); maybeDrop(p);
    const by = e.lastBy;
    if (by && WEAPON_DEFS[by]) { wKills[by] = (wKills[by] || 0) + 1; LS.set('tamakiWKills', wKills); }
    ach('first_blood');
    const life = +(localStorage.getItem('tamakiKills') || 0) + state.kills;
    if (life >= 100) ach('kills100'); if (life >= 1000) ach('kills1000');
    if (by && AMMO_CLASS[by] === 'sniper' && classKills('sniper') >= 50) ach('sniper');
    if (by && AMMO_CLASS[by] === 'explosive' && classKills('explosive') >= 50) ach('boom');
    burst(p, (SLIME[e.kind] || SLIME.blue).color, 16, 5); updateHud();
  }
}
const hudPrev = {};
function setPop(id, v) {
  if (hudPrev[id] === v) return;
  const first = hudPrev[id] === undefined; hudPrev[id] = v;
  const el = $(id); el.textContent = v;
  if (!first) { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
}
function updateHud() {
  setPop('score', state.score); setPop('wave', state.wave); setPop('coin', state.coins);
  const hpPct = Math.max(0, (state.hp / state.maxHp) * 100);
  $('hpfill').style.width = hpPct + '%'; $('hpghost').style.width = hpPct + '%';
  $('hptext').textContent = Math.max(0, Math.ceil(state.hp));
  $('hpbar').classList.toggle('low', hpPct <= 30);
  const shOn = state.shieldMax > 0;
  $('shbar').classList.toggle('hidden', !shOn);
  $('shfill').style.width = shOn ? Math.max(0, (state.shield / state.shieldMax) * 100) + '%' : '0';
  const d = WEAPON_DEFS[state.equipped], a = state.ammo[state.equipped], w = ws(state.equipped);
  $('ammoname').textContent = d.name;
  const res = a.reserve === Infinity ? '∞' : a.reserve;
  const key = (reloadT > 0 ? 'R' : a.mag) + '/' + res;
  if (hudPrev.ammo !== key) {
    hudPrev.ammo = key;
    $('ammocount').innerHTML = reloadT > 0 ? '<b style="font-size:22px">RELOAD</b>' : '<b>' + a.mag + '</b><i> / ' + res + '</i>';
  }
  $('ammo').classList.toggle('reloading', reloadT > 0);
  $('ammocount').classList.toggle('low', reloadT <= 0 && a.mag <= Math.max(1, Math.floor(w.mag * 0.25)));
  $('ammocount').classList.toggle('empty', a.mag <= 0 && a.reserve <= 0 && !d.infinite);
  const rb = $('reload');
  if (rb) {
    const busy = reloadT > 0;
    const noReserve = !d.infinite && a.reserve <= 0;
    rb.classList.toggle('on', busy);
    rb.classList.toggle('disabled', !busy && (a.mag >= w.mag || noReserve));
  }
}


function gameOver() {
  clearStatuses(true);
  state.phase = 'dead';
  if (weaponHold) weaponHold.visible = false;
  playAction(curChar, 'Dead', 0.1, true);
  playControls(false);
  input.fire = false;
  for (const e of enemies) {
    const dx = e.obj.position.x - player.position.x, dz = e.obj.position.z - player.position.z, d = Math.hypot(dx, dz) || 1;
    e.obj.position.x += (dx / d) * 2.5; e.obj.position.z += (dz / d) * 2.5;
  }
  if (state.score > state.best) { state.best = state.score; localStorage.setItem('tamakiBest', state.best); }
  localStorage.setItem('tamakiKills', +(localStorage.getItem('tamakiKills') || 0) + state.kills);
  AU.setMusic('none');
  setTimeout(() => {
    $('fscore').textContent = state.score; $('fwave').textContent = state.wave; $('best').textContent = 'Best: ' + state.best + ' · Coins: ' + state.coins;
    $('over').classList.remove('hidden');
  }, 1800);
}

// shop
let confirmId = null;
let shopTab = 'pistols';
let shopSel = null; // gun shown in the side panel (gun tabs)
let skinGun = null;  // gun being dressed in the SKINS tab
const SHOP_TABS = {
  pistols: ['m9', 'glock', 'deagle', 'python'],
  smgs: ['mp5', 'type100'],
  rifles: ['ak47', 'sig552', 'aug', 'rifle', 'high_power_ar'],
  shotguns: ['mossberg', 'spas', 'aa12'],
  snipers: ['tac_sniper', 'barrett'],
  launchers: ['rpg7', 'javelin', 'm202'],
  player: [], shields: [],
};
const GUN_TABS = ['pistols', 'smgs', 'rifles', 'shotguns', 'snipers', 'launchers'];
function openShop() {
  state.phase = 'shop';
  state.shopT = Q.has('fast') ? 8 : 30;
  confirmId = null;
  shopTab = 'pistols'; shopSel = null;
  const bonus = Math.round((10 + state.wave * 8) * coinMult());
  state.coins += bonus; state.waveBonus = bonus;
  if (state.coins >= 1000) ach('rich');
  playControls(false);
  $('pause').classList.add('hidden');
  input.fire = false;
  renderShop(true); AU.setBattleDuck(true);
  $('shop').classList.remove('hidden');
  updateHud();
}
function closeShop() {
  $('shop').classList.add('hidden');
  confirmId = null; AU.setBattleDuck(false);
  playControls(true);
  state.phase = 'play';
  nextWave();
}
const fmt = (v) => (Math.round(v * 100) / 100).toString();
function gunStatsHtml(id, cmp) {
  // cmp: optional stats object to show arrows against (next upgrade preview)
  const d = ws(id), mult = dmgMult();
  const row = (lab, v, nv, better) => `<div class="st"><span>${lab}</span><b>${v}${nv !== undefined && nv !== v ? ` <i class="${better ? 'up' : ''}">→ ${nv}</i>` : ''}</b></div>`;
  const dmgS = (x) => fmt(x.dmg * mult) + (x.pellets > 1 ? '×' + x.pellets : '');
  return row('DAMAGE', dmgS(d), cmp && dmgS(cmp), true) +
    row('FIRE RATE', fmt(1 / d.rate) + '/s', cmp && fmt(1 / cmp.rate) + '/s', true) +
    row('MAG', d.mag, cmp && cmp.mag, true) +
    row('RELOAD', fmt(d.reload) + 's', cmp && fmt(cmp.reload) + 's', true) +
    row('RANGE', fmt(d.range), cmp && fmt(cmp.range), true) +
    (d.splash || (cmp && cmp.splash) ? row('BLAST', fmt(d.splash), cmp && fmt(cmp.splash), true) : '') +
    (d.laser || d.gl || d.burn ? `<div class="st"><span>MODS</span><b>${[d.laser && 'LASER', d.gl && 'GRENADE', d.burn && 'FIRE'].filter(Boolean).join(' · ')}</b></div>` : '');
}
// stats as they would be with upgrade i also owned (preview only, no state change)
function wsWith(id, i) {
  const saved = state.upg[id];
  const tmp = (saved || []).slice(); tmp[i] = 1;
  state.upg[id] = tmp;
  const o = ws(id);
  if (saved === undefined) delete state.upg[id]; else state.upg[id] = saved;
  return o;
}
function renderShop(resetScroll) {
  $('shopcoin').textContent = state.coins;
  document.querySelectorAll('#shoptabs button').forEach((b) => b.classList.toggle('on', b.dataset.tab === shopTab));
  const row = $('shoprow'), side = $('shopside');
  const keep = resetScroll ? 0 : row.scrollTop;
  row.innerHTML = '';
  const isGun = GUN_TABS.includes(shopTab);
  row.classList.toggle('guns', isGun);
  $('shopmsg').textContent = (state.waveBonus ? 'Wave ' + state.wave + ' clear bonus +' + state.waveBonus + ' 🪙 · ' : '') +
    (state.slots.length >= MAX_SLOTS ? 'Four guns max · a 5th replaces your equipped ' + WEAPON_DEFS[state.equipped].name : 'Carrying ' + state.slots.length + ' / ' + MAX_SLOTS + ' guns');
  if (isGun) renderGunTab(row);
  else if (shopTab === 'player') renderPlayerTab(row);
  else if (shopTab === 'shields') renderShieldTab(row);
  renderSide(side);
  row.scrollTop = keep;
}
function renderGunTab(row) {
  const ids = SHOP_TABS[shopTab];
  if (!ids.includes(shopSel)) shopSel = ids.find((id) => state.slots.includes(id)) || ids[0];
  for (const id of ids) {
    const d = ws(id), base = WEAPON_DEFS[id];
    const owned = state.slots.includes(id);
    const a = state.ammo[id];
    const nUp = ((state.upg[id] || []).filter(Boolean)).length;
    const card = document.createElement('div');
    card.className = 'gcard' + (owned ? ' owned' : '');
    card.dataset.gun = id;
    const stats = d.pellets > 1 ? `${fmt(d.dmg * dmgMult())}×${d.pellets} dmg · ${(1 / d.rate).toFixed(1)}/s · mag ${d.mag}` : `${fmt(d.dmg * dmgMult())} dmg · ${(1 / d.rate).toFixed(1)}/s · mag ${d.mag}`;
    let btn;
    if (!owned) {
      const full = state.slots.length >= MAX_SLOTS;
      const lab = confirmId === id ? 'TAP AGAIN: REPLACE ' + WEAPON_DEFS[state.equipped].name : (base.price === 0 ? 'TAKE' : 'BUY  ' + base.price) + (full ? ' ⇄ ' + WEAPON_DEFS[state.equipped].name : '');
      btn = `<button class="gbtn buy" data-buy="${id}" ${base.price > state.coins ? 'disabled' : ''}>${lab}</button>`;
    } else if (!base.infinite) btn = `<button class="gbtn ammo" data-ammo="${id}" ${state.coins < base.ammoPrice ? 'disabled' : ''}>AMMO +${base.ammoPack} · ${base.ammoPrice}</button>`;
    else btn = `<button class="gbtn" disabled>OWNED · ∞ AMMO</button>`;
    card.innerHTML =
      `<div class="gtop">` +
        `<div class="gimg">${thumbs[id] ? `<img alt="" src="${thumbs[id]}">` : ''}</div>` +
        `<div class="ginfo"><div class="gname">${base.name}${owned ? ' <span class="gown">OWNED</span>' : ''}</div>` +
        `<div class="gline">${stats}</div>` +
        `<div class="gline">${owned ? 'Ammo ' + a.mag + ' / ' + (a.reserve === Infinity ? '∞' : a.reserve) : base.infinite ? 'Infinite reserve' : 'Not owned'}</div>` +
        btn + `</div>` +
      `</div>` +
      `<div class="gups"><div class="guphd">UPGRADES <span>${nUp}/3</span></div>${upgradeRows(id)}</div>`;
    row.appendChild(card);
  }
  row.querySelectorAll('[data-upg]').forEach((b) => b.addEventListener('click', () => shopUpgrade(b.dataset.upg, +b.dataset.tier)));
  row.querySelectorAll('[data-buy]').forEach((b) => b.addEventListener('click', () => { shopSel = b.dataset.buy; shopBuy(b.dataset.buy); }));
  row.querySelectorAll('[data-ammo]').forEach((b) => b.addEventListener('click', () => { shopSel = b.dataset.ammo; shopAmmo(b.dataset.ammo); }));
}
function upgradeRows(id) {
  const owned = state.slots.includes(id), got = state.upg[id] || [];
  return (UPGRADES[id] || []).map(([nm], i) => {
    const has = !!got[i], prevOk = i === 0 || !!got[i - 1], pr = upgPrice(id, i);
    let btn, cls = '';
    if (has) { btn = `<button class="gub done" disabled>✓ OWNED</button>`; cls = 'has'; }
    else if (!owned) { btn = `<button class="gub lock" disabled>🔒 ${pr}</button>`; cls = 'locked'; }
    else if (!prevOk) { btn = `<button class="gub lock" disabled>🔒 TIER ${['I', 'II'][i - 1]}</button>`; cls = 'locked'; }
    else btn = `<button class="gub" data-upg="${id}" data-tier="${i}" ${state.coins < pr ? 'disabled' : ''}>BUY ${pr}</button>`;
    const a = ws(id), b = wsWith(id, i), ch = [];
    if (b.dmg !== a.dmg) ch.push('DMG ' + fmt(a.dmg * dmgMult()) + '→' + fmt(b.dmg * dmgMult()));
    if (b.rate !== a.rate) ch.push('RATE ' + fmt(1 / a.rate) + '→' + fmt(1 / b.rate) + '/s');
    if (b.mag !== a.mag) ch.push('MAG ' + a.mag + '→' + b.mag);
    if (b.reload !== a.reload) ch.push('RELOAD ' + fmt(a.reload) + '→' + fmt(b.reload) + 's');
    if (b.range !== a.range) ch.push('RANGE ' + fmt(a.range) + '→' + fmt(b.range));
    if (b.spread !== a.spread && !ch.length) ch.push('ACCURACY +');
    if (b.splash !== a.splash) ch.push('BLAST ' + fmt(a.splash) + '→' + fmt(b.splash));
    if (b.pellets !== a.pellets) ch.push('SHOTS ' + a.pellets + '→' + b.pellets);
    if (b.gl && !a.gl) ch.push('+GRENADE LAUNCHER'); if (b.burn && !a.burn) ch.push('+FIRE ROUNDS');
    const fx = has ? 'Active' : ch.join(' · ');
    return `<div class="gup ${cls}"><span class="gtier">${['I', 'II', 'III'][i]}</span><div class="gupt"><b>${nm}</b><small>${fx}</small></div>${btn}</div>`;
  }).join('');
}
function renderSide(side) { side.innerHTML = ''; side.classList.add('hidden'); }
function renderPlayerTab(row) {
  const hc = document.createElement('div'); hc.className = 'card wide';
  const canHp = state.hp < state.maxHp && state.coins >= 25;
  hc.innerHTML = `<b>❤ HEALTH</b><div class="meta">Restore +50 HP<br>Now ${Math.max(0, Math.ceil(state.hp))} / ${state.maxHp}</div><button class="util" data-hp="1" ${canHp ? '' : 'disabled'}>+50 HP  25</button>`;
  row.appendChild(hc);
  for (const k in BOOSTS) {
    const B = BOOSTS[k], t = bt(k), maxed = t >= B.max, pr = boostPrice(k, t);
    const c = document.createElement('div'); c.className = 'card wide' + (t ? ' owned' : '');
    c.innerHTML = `<b>${B.name}</b><div class="pips">${Array.from({ length: B.max }, (_, i) => `<i class="${i < t ? 'on' : ''}"></i>`).join('')}<span>TIER ${t}/${B.max}</span></div>` +
      `<div class="meta">Now: ${t ? B.desc(t) : 'none'}${maxed ? '' : '<br>Next: ' + B.desc(t + 1)}</div>` +
      `<button class="boost" data-boost="${k}" ${maxed || state.coins < pr ? 'disabled' : ''}>${maxed ? 'MAXED' : 'TIER ' + (t + 1) + '  ' + pr}</button>`;
    row.appendChild(c);
  }
  row.querySelectorAll('[data-hp]').forEach((b) => b.addEventListener('click', shopHealth));
  row.querySelectorAll('[data-boost]').forEach((b) => b.addEventListener('click', () => shopBoost(b.dataset.boost)));
}
function renderShieldTab(row) {
  SHIELD_STEPS.forEach((st, i) => {
    const has = state.shStep >= i, next = state.shStep + 1 === i;
    const c = document.createElement('div'); c.className = 'card wide shcard' + (has ? ' owned' : '') + (!has && !next ? ' locked' : '');
    c.style.setProperty('--shc', st.css);
    const fx = st.burn ? 'Absorbs ' + st.max + ' dmg · pushes slimes back · burns slimes near you' : st.push ? 'Absorbs ' + st.max + ' dmg · auto-pushes nearby slimes back' + (st.push.dmg ? ' harder & more often' : '') : 'Absorbs ' + st.max + ' damage · recharges after 4s';
    c.innerHTML = `<b><span class="dot"></span>${st.name}</b><div class="meta">STEP ${i + 1} / ${SHIELD_STEPS.length}<br>${fx}</div>` +
      `<button class="util" data-shstep="${i}" ${!next || state.coins < st.price ? 'disabled' : ''}>${has ? (state.shStep === i ? '✓ ACTIVE' : '✓ DONE') : next ? 'UPGRADE  ' + st.price : '🔒 LOCKED'}</button>`;
    row.appendChild(c);
  });
  const rp = 20 + state.wave * 2;
  const rc = document.createElement('div'); rc.className = 'card wide';
  rc.innerHTML = `<b>SHIELD REFILL</b><div class="meta">${state.shieldMax ? Math.ceil(state.shield) + ' / ' + state.shieldMax : 'Buy a shield first'}</div><button class="util" data-sh="refill" ${state.shieldMax && state.shield < state.shieldMax && state.coins >= rp ? '' : 'disabled'}>REFILL  ${rp}</button>`;
  row.appendChild(rc);
  row.querySelectorAll('[data-shstep]').forEach((b) => b.addEventListener('click', () => shopShield(+b.dataset.shstep)));
  row.querySelectorAll('[data-sh]').forEach((b) => b.addEventListener('click', () => shopShield('refill')));
}
function equipSkin(id, k) {
  if (!WEAPON_DEFS[id] || !SKINS[k] || !skinUnlocked(id, k)) return;
  skinData.eq[id] = k; LS.set('tamakiSkins', skinData);
  applySkin(id); renderThumbs(id);
}
function shopBoost(k) {
  const t = bt(k), pr = boostPrice(k, t);
  if (!BOOSTS[k] || t >= BOOSTS[k].max || state.coins < pr) return;
  state.coins -= pr; state.boost[k] = t + 1; AU.chime(); ach('boost');
  if (k === 'hp') { state.maxHp += 25; state.hp += 25; }
  renderShop(); updateHud();
}
function shopHealth() {
  if (state.coins < 25 || state.hp >= state.maxHp) return;
  state.coins -= 25;
  state.hp = Math.min(state.maxHp, state.hp + 50); AU.chime();
  renderShop(); updateHud();
}
function shopShield(kind) {
  if (kind === 'refill') {
    const rp = 20 + state.wave * 2;
    if (!state.shieldMax || state.shield >= state.shieldMax || state.coins < rp) return;
    state.coins -= rp; state.shield = state.shieldMax;
  } else {
    const i = +kind, st = SHIELD_STEPS[i];
    if (!st || i !== state.shStep + 1 || state.coins < st.price) return;
    state.coins -= st.price; state.shStep = i; state.shieldMax = st.max; state.shield = st.max;
    ach('shield1'); if (st.push) ach('knock'); if (i === SHIELD_STEPS.length - 1) ach('flame');
  }
  AU.chime();
  renderShop(); updateHud();
}
function shopBuy(id) {
  const d = WEAPON_DEFS[id];
  if (state.slots.includes(id) || state.coins < d.price) return;
  if (state.slots.length >= MAX_SLOTS) {
    if (confirmId !== id) { confirmId = id; renderShop(); return; }
  }
  state.coins -= d.price;
  confirmId = null;
  giveWeapon(id); AU.chime();
  if (d.price > 0) ach('first_gun'); if (state.slots.length >= 4) ach('arsenal');
  renderShop(); updateHud();
}
function shopAmmo(id) {
  const d = WEAPON_DEFS[id];
  if (!state.slots.includes(id) || d.infinite || state.coins < d.ammoPrice) return;
  state.coins -= d.ammoPrice;
  state.ammo[id].reserve += d.ammoPack; AU.chime();
  renderShop(); updateHud();
}
function shopUpgrade(id, i) {
  if (!UPGRADES[id] || !UPGRADES[id][i] || !state.slots.includes(id)) return;
  // each gun owns its own array; never shared between guns
  const u = state.upg[id] ? state.upg[id].slice() : [];
  if (u[i] || (i > 0 && !u[i - 1]) || state.coins < upgPrice(id, i)) return;
  state.coins -= upgPrice(id, i); u[i] = 1; state.upg[id] = u; AU.chime();
  if (u.filter(Boolean).length >= 3) ach('maxed');
  shopSel = id;
  renderShop(); updateHud();
}
window.__shopUpgrade = shopUpgrade;
window.__shopBuy = shopBuy;
window.__shopAmmo = shopAmmo;
window.__shopHealth = shopHealth;
window.__shopShield = shopShield;
window.__shopBoost = shopBoost;
window.__equipSkin = equipSkin;
window.__ach = achData;
window.__wKills = wKills;
window.__setShopTab = (t) => { shopTab = t; confirmId = null; renderShop(true); };
window.__openShop = openShop;
window.__swap = swapWeapon;
window.__emote = doEmote;
window.__pause = togglePause;

// loop
const tmpV = new THREE.Vector3(), tmpV2 = new THREE.Vector3(), handPos = new THREE.Vector3(), handQ = new THREE.Quaternion(), tmpS = new THREE.Vector3();
const camOffset = new THREE.Vector3(0, 9.6, 6.2);
const camTarget = new THREE.Vector3();
const aimEuler = new THREE.Euler();
const handOffP = new THREE.Vector3(0, 0.02, -0.05);
let bloom = 0, glT = 0;
let fireCd = 0, flashT = 0, target = null, faceAngle = 0, reloadT = 0, reloadMax = 1;
function startReload(t) { reloadT = t; reloadMax = t; AU.reloadClick(false); }
function canManualReload() {
  if (state.phase !== 'play' || state.sleepT > 0) return false;
  if (reloadT > 0) return false;
  const w = ws(state.equipped), a = state.ammo[state.equipped], d = WEAPON_DEFS[state.equipped];
  if (a.mag >= w.mag) return false;
  if (!d.infinite && a.reserve <= 0) return false;
  return true;
}
function requestReload() {
  if (!canManualReload()) return false;
  startReload(ws(state.equipped).reload);
  updateHud();
  return true;
}


function angLerp(a, b, t) { let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI; if (d < -Math.PI) d += Math.PI * 2; return a + d * t; }

function update(dt) {
  const playing = state.phase === 'play';

  if (state.phase === 'shop') {
    state.shopT -= dt;
    $('shoptimer').textContent = Math.max(0, Math.ceil(state.shopT));
    if (state.shopT <= 0) closeShop();
  }

  let mx = input.mx, my = input.my;
  if (keys.KeyA || keys.ArrowLeft) mx -= 1; if (keys.KeyD || keys.ArrowRight) mx += 1;
  if (keys.KeyW || keys.ArrowUp) my -= 1; if (keys.KeyS || keys.ArrowDown) my += 1;
  const mag = Math.min(1, Math.hypot(mx, my));
  let moving = false;
  const asleep = playing && state.sleepT > 0;
  if (playing && state.sleepT > 0) {
    state.sleepT -= dt;
    if (state.sleepT <= 0) clearSleep();
  } else if (playing && state.charmT > 0) {
    state.charmT -= dt;
    const src = state.charmFrom;
    if (!src || src.dying) { clearCharm(); }
    else {
      const cx = src.obj.position.x - player.position.x, cz = src.obj.position.z - player.position.z;
      const cd = Math.hypot(cx, cz) || 1;
      const pull = 3.3;
      let vx = (cx / cd) * pull, vz = (cz / cd) * pull;
      if (mag > 0.12) {
        const n = Math.hypot(mx, my);
        vx += (mx / n) * mag * 1.3; vz += (my / n) * mag * 1.3;
      }
      player.position.x += vx * dt; player.position.z += vz * dt;
      constrain(player, 0.45);
      faceAngle = Math.atan2(cx, cz); moving = true;
    }
    if (state.charmT <= 0) clearCharm();
  } else if (playing && mag > 0.12) {
    const n = Math.hypot(mx, my); const vx = (mx / n) * mag, vz = (my / n) * mag;
    const speed = (mag > 0.6 ? 5.2 : 2.4) * (1 + 0.08 * bt('spd'));
    player.position.x += vx * speed * dt; player.position.z += vz * speed * dt;
    constrain(player, 0.45);
    faceAngle = Math.atan2(vx, vz); moving = true;
  }
  if (playing) {
    state.charmImmune = Math.max(0, (state.charmImmune || 0) - dt);
    state.statusImmune = Math.max(0, (state.statusImmune || 0) - dt);
  }
  const chOn = state.charmT > 0;
  charmHearts.forEach((h, i) => {
    h.visible = chOn;
    if (!chOn) return;
    const a = performance.now() / 1000 * 2.6 + i * 1.26;
    h.position.set(player.position.x + Math.cos(a) * 0.45, 1.55 + Math.sin(a * 1.7 + i) * 0.22, player.position.z + Math.sin(a) * 0.45);
    h.rotation.y += dt * 4;
  });
  const zzOn = state.sleepT > 0;
  sleepZs.forEach((z, i) => {
    z.visible = zzOn;
    if (!zzOn) return;
    const a = performance.now() / 1000 * 1.6 + i * 0.9;
    z.position.set(player.position.x + 0.15 + i * 0.18, 1.85 + i * 0.22 + Math.sin(a) * 0.08, player.position.z + 0.1);
    z.lookAt(camera.position);
    z.material.opacity = 0.55 + 0.45 * Math.abs(Math.sin(a * 2));
  });

  const wdef = ws(state.equipped);
  target = null; let best = wdef.range * wdef.range;
  if (playing) for (const e of enemies) {
    if (e.dying) continue;
    const dx = e.obj.position.x - player.position.x, dz = e.obj.position.z - player.position.z;
    const d2 = dx * dx + dz * dz;
    const aimY = e.obj.position.y + e.obj.scale.y * e.h * 0.5;
    if (d2 < best && !blockedBetween(player.position.x, player.position.z, e.obj.position.x, e.obj.position.z, Math.max(0.9, aimY * 0.7))) { best = d2; target = e; }
  }
  const wammo = state.ammo[state.equipped];
  const canShoot = playing && !asleep && reloadT <= 0 && (wammo.mag > 0 || wdef.infinite);
  const shooting = playing && canShoot && (input.fire || (input.auto && target));
  if (shooting && target) faceAngle = Math.atan2(target.obj.position.x - player.position.x, target.obj.position.z - player.position.z);
  if (state.phase !== 'dead') player.rotation.y = angLerp(player.rotation.y, faceAngle, Math.min(1, dt * 14));

  if (playing) {
    if (shooting || moving) { state.emoting = false; $('emote').classList.remove('on'); }
    if (state.emoting) playAction(curChar, danceName(state.char));
    else if (shooting) playAction(curChar, 'Run_and_Shoot');
    else playAction(curChar, moving ? (mag > 0.6 ? 'Running' : 'Walking') : 'Idle_9');
  }

  if (state.phase !== 'pause' && curChar) curChar.mixer.update(dt);
  if (player.userData.shadow) player.userData.shadow.position.set(player.position.x, 0.02, player.position.z);
  if (playing && state.shieldMax > 0) {
    state.hitT += dt;
    if (state.hitT >= 4 && state.shield < state.shieldMax) {
      state.shield = Math.min(state.shieldMax, state.shield + 28 * dt);
      updateHud();
    }
  }
  const step = SHIELD_STEPS[state.shStep];
  const auraOn = !!step && state.phase !== 'ready' && state.phase !== 'dead';
  auraRing.visible = auraOn && !!(step.push || step.burn);
  if (auraOn) {
    bubble.material.color.setHex(step.color);
    if (auraRing.visible) {
      const R = (step.burn || step.push).r;
      auraRing.material.color.setHex(step.color);
      auraRing.position.set(player.position.x, 0.05, player.position.z);
      auraRing.scale.setScalar(R * (1 + Math.sin(performance.now() / 180) * 0.03));
      auraRing.material.opacity = step.burn ? 0.45 + Math.sin(performance.now() / 90) * 0.2 : 0.45;
    }
  }
  if (playing && step && step.push) {
    pushT -= dt;
    if (pushT <= 0 && enemies.some((e) => !e.dying && Math.hypot(e.obj.position.x - player.position.x, e.obj.position.z - player.position.z) < step.push.r + e.r)) {
      pushT = step.push.every; pulseT = 0.45;
      for (const e of enemies) {
        if (e.dying) continue;
        const ex = e.obj.position.x - player.position.x, ez = e.obj.position.z - player.position.z, ed = Math.hypot(ex, ez) || 0.01;
        if (ed < step.push.r + e.r) {
          e.kv = { x: (ex / ed) * step.push.f, z: (ez / ed) * step.push.f };
          if (step.push.dmg) damageEnemy(e, step.push.dmg + state.wave * 0.1, null);
        }
      }
      AU.explosion(0.4);
    }
  }
  if (pulseT > 0 && step) {
    pulseT -= dt; const k = 1 - Math.max(0, pulseT) / 0.45;
    pulseRing.visible = true; pulseRing.material.color.setHex(step.color);
    pulseRing.position.set(player.position.x, 0.07, player.position.z);
    pulseRing.scale.setScalar(0.5 + k * step.push.r * 1.1); pulseRing.material.opacity = 0.9 * (1 - k);
  } else pulseRing.visible = false;
  if (playing && step && step.burn) {
    auraTickT -= dt;
    if (auraTickT <= 0) {
      auraTickT = 0.5;
      for (const e of enemies) {
        if (e.dying) continue;
        const ed = Math.hypot(e.obj.position.x - player.position.x, e.obj.position.z - player.position.z);
        if (ed < step.burn.r + e.r) {
          burst(tmpV.copy(e.obj.position).setY(0.5), 0xffa020, 3, 2);
          damageEnemy(e, (step.burn.dps + state.wave * 0.2) * 0.5, null);
        }
      }
    }
  }
  // drops
  if (state.phase !== 'pause') for (let i = drops.length - 1; i >= 0; i--) {
    const d = drops[i]; d.t += dt; d.life -= dt;
    d.mesh.rotation.y += dt * 1.6; d.mesh.position.y = 0.45 + Math.sin(d.t * 3) * 0.1;
    d.glow.material.opacity = d.life < 4 ? (Math.sin(d.t * 18) > 0 ? 0.8 : 0.1) : 0.8;
    const dd = Math.hypot(player.position.x - d.mesh.position.x, player.position.z - d.mesh.position.z);
    if (playing && dd < 0.9 && pickupDrop(d)) { scene.remove(d.mesh); scene.remove(d.glow); drops.splice(i, 1); continue; }
    if (d.life <= 0) { scene.remove(d.mesh); scene.remove(d.glow); drops.splice(i, 1); }
  }
  if (bubble) {
    const on = state.shield > 0 && state.phase !== 'ready' && state.phase !== 'dead';
    bubble.visible = on;
    if (on) {
      bubble.position.copy(player.position); bubble.position.y = 0.9;
      bubble.scale.setScalar(1.05 + Math.sin(performance.now() / 250) * 0.05);
      bubble.material.opacity = 0.15 + 0.1 * (state.shield / Math.max(1, state.shieldMax));
    }
  }

  // weapon follow
  if (curChar && weaponHold && curChar.hand) {
    player.updateMatrixWorld(true);
    curChar.hand.matrixWorld.decompose(handPos, handQ, tmpS);
    const yaw = player.rotation.y + (shooting ? 0 : 0.15);
    const pitch = shooting ? 0 : 0.35;
    aimEuler.set(pitch, yaw, 0, 'YXZ');
    weaponHold.quaternion.setFromEuler(aimEuler);
    weaponHold.position.copy(handPos).add(handOffP.clone().applyQuaternion(weaponHold.quaternion));
    weaponHold.visible = state.phase !== 'ready' && state.phase !== 'dead';
  }

  if (reloadT > 0) {
    reloadT -= dt;
    if (reloadT <= 0) {
      const need = Math.max(0, wdef.mag - wammo.mag);
      if (wdef.infinite) wammo.mag = Math.max(wammo.mag, wdef.mag);
      else { const take = Math.min(need, wammo.reserve); wammo.mag += take; wammo.reserve -= take; }
      AU.reloadClick(true);
      updateHud();
    } else {
      const fg = $('ringfg'); if (fg) fg.style.strokeDashoffset = (88 * Math.max(0, reloadT / reloadMax)).toFixed(1);
    }
  }

  fireCd -= dt;
  if (shooting && fireCd <= 0 && wammo.mag > 0) {
    fireCd = wdef.rate;
    wammo.mag--;
    AU.shot(SND[state.equipped], state.equipped === 'mp5' && state.upg.mp5 && state.upg.mp5[1]);
    if (!wdef.infinite && wammo.mag <= 0 && wammo.reserve > 0) startReload(wdef.reload);
    else if (wdef.infinite && wammo.mag <= 0) startReload(wdef.reload);
    updateHud();
    const muzzle = weaponHold.userData.muzzle.clone().applyMatrix4(weaponHold.matrixWorld);
    let baseDir;
    if (target) baseDir = bodyCenter(target, tmpV).sub(muzzle).normalize().clone();
    else baseDir = new THREE.Vector3(Math.sin(player.rotation.y), 0, Math.cos(player.rotation.y));
    const right = new THREE.Vector3().crossVectors(baseDir, new THREE.Vector3(0, 1, 0)).normalize();
    const up = new THREE.Vector3().crossVectors(right, baseDir).normalize();
    for (let i = 0; i < wdef.pellets; i++) {
      const dir = baseDir.clone();
      const sp = wdef.spread * (1 + bloom);
      if (wdef.pellets > 1 || sp) {
        dir.addScaledVector(right, (Math.random() - 0.5) * 2 * sp);
        dir.addScaledVector(up, (Math.random() - 0.5) * 2 * sp * 0.5);
        dir.normalize();
      }
      const isJav = state.equipped === 'javelin';
      const isR = !isJav && (AMMO_CLASS[state.equipped] === 'explosive' || wdef.splash >= 1.7);
      const pl = state.equipped === 'rifle';
      const b = new THREE.Mesh(isJav ? new THREE.CapsuleGeometry(0.07, 0.38, 3, 6) : bulletGeo, isJav || isR ? rocketMat : pl ? plasmaMat : bulletMat);
      b.position.copy(muzzle); scene.add(b);
      if (isJav) b.scale.set(1, 1, 1); else if (isR) b.scale.set(1.6, 1.6, 1.6); else if (pl) b.scale.setScalar(1.35);
      const dmg = wdef.dmg * dmgMult(), splash = wdef.splash, wid = state.equipped;
      if (isJav) {
        const lock = target ? bodyCenter(target, new THREE.Vector3()).setY(0.15) : muzzle.clone().addScaledVector(new THREE.Vector3(Math.sin(player.rotation.y), 0, Math.cos(player.rotation.y)), Math.min(10, wdef.range));
        lock.y = 0.15;
        const p0 = muzzle.clone();
        const p3 = lock;
        const p1 = p0.clone().add(new THREE.Vector3(0, 11, 0)).addScaledVector(new THREE.Vector3(p3.x - p0.x, 0, p3.z - p0.z).normalize(), 1.2);
        const p2 = p3.clone().add(new THREE.Vector3(0, 9, 0));
        const dist = p0.distanceTo(p3);
        bullets.push({ mesh: b, kind: 'javelin', t: 0, dur: Math.min(1.55, Math.max(0.95, 0.85 + dist * 0.035)), p0, p1, p2, p3, lockE: target, dmg, splash, wid, smoke: [], smokeT: 0, life: 2.2 });
      } else {
        const spd = isR ? 22 : 32;
        bullets.push({ mesh: b, v: dir.multiplyScalar(spd), life: (wdef.range * 1.15) / spd, dmg, splash, burn: wdef.burn, wid, kind: isR ? 'rocket' : 'bullet', smoke: isR ? [] : null, smokeT: 0 });
      }
    }
    bloom = Math.min(2, bloom + wdef.recoil);
    flash.position.copy(muzzle); flash.visible = true; flash.scale.setScalar(0.8 + Math.random() * 0.6); flashT = 0.05;
    flashLight.position.copy(muzzle); flashLight.intensity = 6;
    state.shots++;
    ensureBeretta();
  } else if (playing && (input.fire || (input.auto && target)) && wammo.mag <= 0 && wammo.reserve > 0 && reloadT <= 0) {
    startReload(wdef.reload); updateHud();
  } else if (playing && input.fire && wammo.mag <= 0 && reloadT <= 0 && !wdef.infinite && wammo.reserve <= 0) { AU.emptyClick(); ensureBeretta(); }
  else if (playing) ensureBeretta();
  flashT -= dt; if (flashT <= 0) { flash.visible = false; flashLight.intensity = 0; }
  bloom = Math.max(0, bloom - dt * 2.5);
  // grenade launcher: every 3s while firing
  glT -= dt;
  if (wdef.gl && shooting && glT <= 0 && weaponHold) {
    glT = 3; AU.shot('launcher');
    const m0 = weaponHold.userData.muzzle.clone().applyMatrix4(weaponHold.matrixWorld);
    const gd = target ? bodyCenter(target, tmpV).sub(m0).normalize().clone() : new THREE.Vector3(Math.sin(player.rotation.y), 0, Math.cos(player.rotation.y));
    gd.y = Math.max(0.35, gd.y + 0.45);
    gd.normalize();
    const g = new THREE.Mesh(bulletGeo, nadeMat); g.scale.setScalar(1.9); g.position.copy(m0); scene.add(g);
    bullets.push({ mesh: g, v: gd.multiplyScalar(16), life: 1.8, dmg: (6 + state.wave * 0.5) * dmgMult(), splash: 2.4, wid: state.equipped, kind: 'nade', grav: 18 });
  }
  // laser sight
  const lzOn = !!(wdef.laser && weaponHold && weaponHold.visible && (state.phase === 'play' || state.phase === 'shop'));
  laser.visible = lzOn;
  if (lzOn) {
    const m0 = weaponHold.userData.muzzle.clone().applyMatrix4(weaponHold.matrixWorld);
    laser.position.copy(m0);
    const end = target ? bodyCenter(target, tmpV) : tmpV.set(m0.x + Math.sin(player.rotation.y) * wdef.range, m0.y, m0.z + Math.cos(player.rotation.y) * wdef.range);
    const wall = segmentHit(m0.x, m0.z, end.x, end.z, Math.max(m0.y, end.y));
    if (wall) end.set(wall.x, m0.y, wall.z);
    laser.lookAt(end); laser.scale.set(1, 1, Math.max(0.1, m0.distanceTo(end)));
  }

  if (state.phase !== 'pause') {
    for (let i = bullets.length - 1; i >= 0; i--) {
      const b = bullets[i]; b.life -= dt;
      const ox = b.mesh.position.x, oz = b.mesh.position.z, oy = b.mesh.position.y;
      if (b.kind === 'javelin') {
        b.t += dt / b.dur;
        const u = Math.min(1, b.t);
        if (b.lockE && !b.lockE.dying) { b.p3.set(b.lockE.obj.position.x, 0.15, b.lockE.obj.position.z); b.p2.set(b.p3.x, 9, b.p3.z); }
        const it = 1 - u;
        const px = b.p0.x * it * it * it + 3 * b.p1.x * it * it * u + 3 * b.p2.x * it * u * u + b.p3.x * u * u * u;
        const py = b.p0.y * it * it * it + 3 * b.p1.y * it * it * u + 3 * b.p2.y * it * u * u + b.p3.y * u * u * u;
        const pz = b.p0.z * it * it * it + 3 * b.p1.z * it * it * u + 3 * b.p2.z * it * u * u + b.p3.z * u * u * u;
        b.mesh.position.set(px, py, pz);
        const t2 = Math.min(1, u + 0.02), it2 = 1 - t2;
        b.mesh.lookAt(
          b.p0.x * it2 * it2 * it2 + 3 * b.p1.x * it2 * it2 * t2 + 3 * b.p2.x * it2 * t2 * t2 + b.p3.x * t2 * t2 * t2,
          b.p0.y * it2 * it2 * it2 + 3 * b.p1.y * it2 * it2 * t2 + 3 * b.p2.y * it2 * t2 * t2 + b.p3.y * t2 * t2 * t2,
          b.p0.z * it2 * it2 * it2 + 3 * b.p1.z * it2 * it2 * t2 + 3 * b.p2.z * it2 * t2 * t2 + b.p3.z * t2 * t2 * t2
        );
        b.smokeT = (b.smokeT || 0) - dt;
        if (b.smokeT <= 0) { b.smokeT = 0.03; puffSmoke(b.mesh.position, b.smoke); }
        if (u >= 1) {
          blast(b.mesh.position, b.splash, b.dmg, b.wid, { color: 0xff7a20 });
          if (b.smoke) b.smoke.forEach((s) => scene.remove(s));
          scene.remove(b.mesh); bullets.splice(i, 1); continue;
        }
      } else {
        if (b.grav) b.v.y -= b.grav * dt;
        b.mesh.position.addScaledVector(b.v, dt);
        if (b.kind === 'rocket' || b.kind === 'nade') {
          b.smokeT = (b.smokeT || 0) - dt;
          if (b.kind === 'rocket' && b.smoke && b.smokeT <= 0) { b.smokeT = 0.04; puffSmoke(b.mesh.position, b.smoke); }
        }
      }
      let hit = false;
      const wall = (b.kind === 'javelin' && b.mesh.position.y > 3) ? null : segmentHit(ox, oz, b.mesh.position.x, b.mesh.position.z, b.mesh.position.y);
      for (const e of enemies) {
        if (e.dying) continue;
        bodyCenter(e, tmpV2);
        if (b.mesh.position.distanceToSquared(tmpV2) < (e.r + 0.22) ** 2) {
          if (wall && Math.hypot(wall.x - ox, wall.z - oz) < Math.hypot(tmpV2.x - ox, tmpV2.z - oz) - e.r) break;
          hit = true;
          if (!e.tank) { tmpV.subVectors(e.obj.position, player.position).setY(0).normalize(); e.obj.position.addScaledVector(tmpV, 0.2); }
          if (b.burn) { e.burn = 3; e.burnBy = b.wid; }
          if (b.splash) blast(b.mesh.position, b.splash, b.dmg, b.wid);
          else { burst(b.mesh.position, 0x7fd8ff, 5, 3); damageEnemy(e, b.dmg, b.wid); }
          break;
        }
      }
      if (!hit && wall) {
        hit = true;
        b.mesh.position.set(wall.x, b.mesh.position.y, wall.z);
        if (b.splash) blast(b.mesh.position, b.splash, b.dmg, b.wid, { color: 0xffcc66 });
        else burst(b.mesh.position, 0xffcc66, 6, 3);
      }
      if (!hit && b.kind === 'nade' && b.mesh.position.y <= 0.12) {
        hit = true; b.mesh.position.y = 0.12;
        blast(b.mesh.position, b.splash, b.dmg, b.wid);
      }
      if (!hit && b.life <= 0 && b.splash) { hit = true; blast(b.mesh.position, b.splash, b.dmg, b.wid); }
      if (hit || b.life <= 0) {
        if (b.smoke) b.smoke.forEach((s) => scene.remove(s));
        scene.remove(b.mesh); bullets.splice(i, 1);
      }
    }

    for (let i = eBullets.length - 1; i >= 0; i--) {
      const b = eBullets[i]; b.life -= dt; b.mesh.position.addScaledVector(b.v, dt);
      if (b.spit) {
        const sp = b.spit; sp.t += dt;
        sp.hist.unshift(b.mesh.position.clone()); if (sp.hist.length > 9) sp.hist.length = 9;
        sp.trail.forEach((t, k) => { const h = sp.hist[Math.min(sp.hist.length - 1, (k + 1) * 2)]; if (h) t.position.copy(h); });
        b.mesh.scale.setScalar(2.2 * (1 + Math.sin(sp.t * 22) * 0.1));
        sp.ring.position.set(b.mesh.position.x, 0.05, b.mesh.position.z);
        sp.tgt.material.opacity = Math.min(0.85, sp.t * 2) * (0.6 + 0.4 * Math.abs(Math.sin(sp.t * 10)));
      }
      if (b.kiss) {
        const k = b.kiss; k.t += dt;
        k.hist.unshift(b.mesh.position.clone()); if (k.hist.length > 9) k.hist.length = 9;
        k.trail.forEach((tr, i) => { const h = k.hist[Math.min(k.hist.length - 1, (i + 1) * 2)]; if (h) tr.position.copy(h); });
        b.mesh.rotation.z = Math.sin(k.t * 8) * 0.35;
        b.mesh.rotation.y += dt * 6;
      }
      if (b.puff) {
        const pf = b.puff; pf.t += dt;
        b.mesh.position.y += Math.sin(pf.t * 3) * dt * 0.25;
        const pulse = 1 + Math.sin(pf.t * 5) * 0.12;
        b.mesh.scale.setScalar(pulse);
        b.mesh.rotation.y += dt * 1.4;
        pf.hist.unshift(b.mesh.position.clone()); if (pf.hist.length > 10) pf.hist.length = 10;
        pf.trail.forEach((tr, i) => { const h = pf.hist[Math.min(pf.hist.length - 1, (i + 1) * 2)]; if (h) { tr.position.copy(h); tr.scale.setScalar(0.85 - i * 0.18); } });
      }
      const wallY = b.mesh.position.y;
      const wall = (b.puff && wallY > 0.85) ? null : segmentHit(b.mesh.position.x - b.v.x * dt, b.mesh.position.z - b.v.z * dt, b.mesh.position.x, b.mesh.position.z, wallY);
      if (wall) {
        b.mesh.position.set(wall.x, b.mesh.position.y, wall.z);
        killSpit(b, true); eBullets.splice(i, 1);
        continue;
      }
      const dx = b.mesh.position.x - player.position.x, dz = b.mesh.position.z - player.position.z, dy = b.mesh.position.y - 0.9;
      const hitR = b.puff ? 1.15 : b.kiss ? 1.05 : 0.7;
      if (playing && dx * dx + dz * dz + dy * dy < hitR * hitR) {
        if (b.kiss) { setCharm(b.kiss.from, 2); killSpit(b, true); }
        else if (b.puff) {
          hurt(8 + state.wave * 0.4);
          if (Math.random() < 0.3) setSleep();
          killSpit(b, true);
        }
        else { hurt(10); killSpit(b, true); }
        eBullets.splice(i, 1);
        continue;
      }
      if (b.life <= 0 || b.mesh.position.y < 0) { killSpit(b, b.mesh.position.y < 0); eBullets.splice(i, 1); }
    }
  }

  if (playing) {
    if (spawnQueue.length) {
      spawnTimer -= dt;
      if (spawnTimer <= 0) {
        if (enemies.filter((e) => !e.dying).length >= ALIVE_CAP) spawnTimer = 0.35;
        else {
          let kind = spawnQueue.pop();
          const live = (k) => enemies.filter((e) => e.kind === k && !e.dying).length;
          if (kind === 'yellow' && live('yellow') >= 2) kind = 'blue';
          if (kind === 'purple' && live('purple') >= 2) spawnQueue.unshift('purple'), kind = 'blue';
          if (kind === 'white' && live('white') >= 3) kind = 'blue';
          spawnEnemy(kind);
          spawnTimer = Math.max(0.18, 0.52 - state.wave * 0.025);
        }
      }
    }
    else if (enemies.length === 0) {
      for (const c of coins) c.magnet = true;
      if (coins.length === 0) openShop();
    }
  }

  const t = performance.now() / 1000;
  if (state.phase !== 'pause') for (let i = enemies.length - 1; i >= 0; i--) {
    const e = enemies[i], o = e.obj;
    if (e.dying) {
      e.dying -= dt; const k = Math.max(0, e.dying / 0.35);
      o.scale.multiplyScalar(0.9); o.scale.y = Math.max(0.001, o.scale.x * k);
      if (e.dying <= 0) { scene.remove(o); scene.remove(e.shadow); enemies.splice(i, 1); }
      continue;
    }
    if (e.burn > 0 && state.phase === 'play') {
      e.burn -= dt; e.burnT = (e.burnT || 0) - dt;
      if (e.burnT <= 0) { e.burnT = 0.5; burst(tmpV.copy(o.position).setY(0.5), 0xff6a00, 4, 2); damageEnemy(e, (0.6 + state.wave * 0.1) * dmgMult(), e.burnBy); if (e.dying) continue; }
    }
    const dx = player.position.x - o.position.x, dz = player.position.z - o.position.z, dist = Math.hypot(dx, dz) || 0.001;
    e.phase += dt * e.speed * (e.fly ? 4.4 : 3.2);
    const hop = Math.abs(Math.sin(e.phase));
    const ps = slimeProto[e.kind].scale;
    if (e.falling) {
      e.vy = (e.vy || 0) - 18 * dt;
      o.position.y += e.vy * dt;
      if (o.position.y <= 0) { o.position.y = 0; e.falling = false; e.vy = 0; e.fly = 0; }
    } else if (e.fly) {
      o.position.y = e.fly + Math.sin(e.phase) * 0.28;
      e.model.position.y = slimeProto[e.kind].position.y;
      e.model.scale.set(ps.x * (1 + hop * 0.05), ps.y, ps.z * (1 + hop * 0.05));
    } else {
      e.model.position.y = slimeProto[e.kind].position.y + hop * (e.tank ? 0.16 : 0.42);
      e.model.scale.set(ps.x * (1 + (1 - hop) * 0.16), ps.y * (0.84 + hop * 0.22), ps.z * (1 + (1 - hop) * 0.16));
    }
    let move = 0;
    if (playing && !e.falling) {
      if (e.kind === 'green' || e.kind === 'white') {
        const ideal = e.kind === 'white' ? 7.4 : 8.2;
        if (dist > ideal + 1.0) move = e.speed * (0.4 + hop * 0.8);
        else if (dist < ideal - 1.2) move = -e.speed * 0.9;
        else move = 0;
        const strafe = 0.32;
        const sx = -dz / dist * e.speed * strafe * dt, sz = dx / dist * e.speed * strafe * dt;
        if (!segmentHit(o.position.x, o.position.z, o.position.x + sx, o.position.z + sz, 0.9)) {
          o.position.x += sx; o.position.z += sz;
        }
        e.atkCd -= dt;
        if (e.atkCd <= 0 && dist < (e.kind === 'white' ? 13 : 14)) {
          if (blockedBetween(o.position.x, o.position.z, player.position.x, player.position.z, 1.0)) e.atkCd = 0.4;
          else if (e.kind === 'white') {
            e.atkCd = 2.4 + Math.random() * 0.7;
            const origin = o.position.clone(); origin.y = e.h * o.scale.y * 0.75;
            const dir = new THREE.Vector3(player.position.x - o.position.x, 1.0 - origin.y, player.position.z - o.position.z).normalize();
            spawnPuff(origin, dir);
          } else {
            e.atkCd = 1.7 + Math.random() * 0.5;
            const origin = o.position.clone(); origin.y = e.h * o.scale.y * 0.7;
            const dir = new THREE.Vector3(player.position.x - o.position.x, 0.9 - origin.y, player.position.z - o.position.z).normalize();
            spawnSpit(origin, dir, player.position);
          }
        }
      } else if (e.kind === 'pink') {
        const ideal = 5.8;
        if (dist > ideal + 1.0) move = e.speed * (0.4 + hop * 0.8);
        else if (dist < ideal - 1.0) move = -e.speed * 0.8;
        else move = 0;
        const sx = -dz / dist * e.speed * 0.3 * dt, sz = dx / dist * e.speed * 0.3 * dt;
        if (!segmentHit(o.position.x, o.position.z, o.position.x + sx, o.position.z + sz, 0.9)) {
          o.position.x += sx; o.position.z += sz;
        }
        e.atkCd -= dt;
        if (e.atkCd <= 0 && dist < 12 && canApplyStatus()) {
          if (blockedBetween(o.position.x, o.position.z, player.position.x, player.position.z, 1.0)) e.atkCd = 0.35;
          else {
            e.atkCd = 4.2 + Math.random() * 0.8;
            const origin = o.position.clone(); origin.y = e.h * o.scale.y * 0.7;
            const dir = new THREE.Vector3(player.position.x - o.position.x, 1.1 - origin.y, player.position.z - o.position.z).normalize();
            spawnKiss(origin, dir, e);
          }
        }
      } else if (e.kind === 'yellow') {
        const ideal = 4.0;
        if (dist > ideal) move = e.speed * 0.85;
        else move = e.speed * 0.15;
        e.dropIn = (e.dropIn || 0) - dt;
        if (e.carrying && (e.dropIn <= 0 || dist < 4.0)) dropCargo(e);
      } else {
        if (dist > e.r + 0.35) move = e.speed * (0.4 + hop * (e.tank ? 0.35 : 0.9));
      }
      const seek = e.fly ? { x: dx / dist, z: dz / dist } : steerSeek(o.position.x, o.position.z, player.position.x, player.position.z, 2.6);
      if (dist > 22) e.rush = 1.55;
      else if (dist < 16) e.rush = 0;
      const spdMul = e.rush || 1;
      o.position.x += seek.x * move * spdMul * dt;
      o.position.z += seek.z * move * spdMul * dt;
    }
    if (e.kv && !e.tank) {
      o.position.x += e.kv.x * dt; o.position.z += e.kv.z * dt;
      const k = Math.exp(-6 * dt); e.kv.x *= k; e.kv.z *= k;
      if (Math.abs(e.kv.x) + Math.abs(e.kv.z) < 0.05) e.kv = null;
    } else if (e.kv && e.tank) e.kv = null;
    constrain(o, e.r);
    const faceOff = (SLIME[e.kind] && SLIME[e.kind].face) || 0;
    const wantYaw = Math.atan2(dx, dz) + faceOff;
    e.yaw = e.yaw == null ? wantYaw : angLerp(e.yaw, wantYaw, Math.min(1, dt * 8));
    o.rotation.y = e.yaw;
    for (const f of enemies) {
      if (f === e || f.dying) continue;
      if (e.fly && !f.fly) continue;
      if (!e.fly && f.fly) continue;
      const sx = o.position.x - f.obj.position.x, sz = o.position.z - f.obj.position.z, sd = Math.hypot(sx, sz), min = e.r + f.r + 0.28;
      if (sd > 0.001 && sd < min) { o.position.x += (sx / sd) * (min - sd) * 0.65; o.position.z += (sz / sd) * (min - sd) * 0.65; }
    }
    constrain(o, e.r);
    if (playing && !e.fly && !e.falling && !e.dying) {
      const remain = enemies.filter((x) => !x.dying).length + spawnQueue.length;
      if (remain <= 4 && dist > 24) {
        const np = spawnAroundPlayer(player.position.x, player.position.z, 14, 20, e.r);
        burst(tmpV.copy(o.position).setY(0.4), 0xc9d8ff, 8, 3);
        o.position.x = np.x; o.position.z = np.z;
        burst(tmpV.copy(o.position).setY(0.4), 0xc9d8ff, 8, 3);
      }
    }
    e.shadow.position.set(o.position.x, 0.02, o.position.z);
    const sh = (SLIME[e.kind] || SLIME.blue).shadow * o.scale.x * (e.fly ? 1.15 : (1 - hop * 0.3));
    e.shadow.scale.setScalar(sh * (e.fly ? Math.max(0.55, 1.15 - o.position.y * 0.05) : 1));
    if (!RANGED[e.kind]) e.atkCd -= dt;
    if (playing && !e.fly && !e.falling && !RANGED[e.kind] && dist < e.r + 0.55 && e.atkCd <= 0) {
      e.atkCd = e.tank ? 1.05 : 0.8;
      hurt(((SLIME[e.kind] && SLIME[e.kind].atk) || 8) + state.wave);
      if (!e.tank) { player.position.x -= (dx / dist) * 0.6; player.position.z -= (dz / dist) * 0.6; }
      else { player.position.x -= (dx / dist) * 0.25; player.position.z -= (dz / dist) * 0.25; }
      constrain(player, 0.45);
    }
    e.hitT -= dt; const fl = e.hitT > 0 ? 1 : 0;
    e.model.traverse((m) => { if (m.isMesh) m.material.emissive.setRGB(fl, fl, fl); });
  }

  // coins
  if (state.phase !== 'pause') for (let i = coins.length - 1; i >= 0; i--) {
    const c = coins[i];
    c.life -= dt;
    c.mesh.rotation.z += dt * 4;
    if (c.v.y || c.mesh.position.y > 0.28) {
      c.v.y -= 12 * dt;
      c.mesh.position.addScaledVector(c.v, dt);
      if (c.mesh.position.y < 0.28) { c.mesh.position.y = 0.28; c.v.set(0, 0, 0); }
    }
    const dx = player.position.x - c.mesh.position.x, dz = player.position.z - c.mesh.position.z, dist = Math.hypot(dx, dz);
    if (playing && dist < 2.6) c.magnet = true;
    if (c.magnet) {
      const spd = 10;
      c.mesh.position.x += (dx / Math.max(dist, 0.05)) * spd * dt;
      c.mesh.position.z += (dz / Math.max(dist, 0.05)) * spd * dt;
      c.mesh.position.y += (0.7 - c.mesh.position.y) * 8 * dt;
    }
    if (playing && dist < 0.7) {
      state.coins += c.val || 1; if (state.coins >= 1000) ach('rich'); scene.remove(c.mesh); coins.splice(i, 1); updateHud(); AU.chime('coin');
    } else if (c.life <= 0) { scene.remove(c.mesh); coins.splice(i, 1); }
  }

  marker.visible = !!target && playing;
  if (target) { marker.position.set(target.obj.position.x, 0.04, target.obj.position.z); marker.scale.setScalar(target.obj.scale.x * (1 + Math.sin(t * 8) * 0.06)); }

  if (state.phase !== 'pause') tickBlastFx(dt);
  for (let i = sparks.length - 1; i >= 0; i--) {
    if (state.phase === 'pause') break;
    const s = sparks[i]; s.userData.life -= dt; s.userData.v.y -= 9 * dt; s.position.addScaledVector(s.userData.v, dt);
    if (s.userData.life <= 0 || s.position.y < 0) { scene.remove(s); sparks.splice(i, 1); }
  }

  if (state.phase === 'ready') {
    camera.position.set(-1.0, 1.45, 4.2); camera.lookAt(-1.35, 0.95, 0);
    if (weaponHold) weaponHold.visible = false;
  } else if (Q.has('cam')) {
    const [cx, cy, cz, ly] = Q.get('cam').split(',').map(Number);
    camera.position.set(player.position.x + cx, cy, player.position.z + cz); camera.lookAt(player.position.x, Number.isFinite(ly) ? ly : 1.1, player.position.z);
  } else {
    camTarget.lerp(tmpV.copy(player.position), Math.min(1, dt * 6));
    camera.position.copy(camTarget).add(camOffset);
    camera.lookAt(camTarget.x, 0.5, camTarget.z - 0.3);
  }
}


// ---------- menus ----------
const SCREENS = { title: 'title', menu: 'menu', start: 'start', stats: 'stats-screen', armory: 'armory-screen', achievements: 'achievements-screen', settings: 'settings-screen' };
let curScreen = 'title';
function showScreen(name) {
  for (const k in SCREENS) $(SCREENS[k]).classList.toggle('hidden', k !== name);
  curScreen = name;
  if (name) AU.setMusic('menu');
  if (name === 'stats') renderStats();
  if (name === 'armory') renderArmory();
  if (name === 'achievements') renderAch();
  if (name === 'settings') syncAudioButtons();
}
// ---------- stats page + 3D gun viewer ----------
const viewer = { r: null, sc: null, cam: null, obj: null, id: 'm9', rotY: 0.6, rotX: 0.15, drag: null, vel: 0.4 };
function renderStats() {
  const tot = Object.values(wKills).reduce((a, b) => a + b, 0);
  $('statsum').innerHTML = [['BEST SCORE', +(localStorage.getItem('tamakiBest') || 0)], ['GAMES', +(localStorage.getItem('tamakiGames') || 0)], ['SLIMES SLAIN', +(localStorage.getItem('tamakiKills') || 0)], ['GUN KILLS', tot], ['ACHIEVEMENTS', ACH.filter((x) => achData[x[0]]).length + '/' + ACH.length]]
    .map(([l, v]) => `<div><small>${l}</small><b>${v}</b></div>`).join('');
  const list = $('statlist'); list.innerHTML = '';
  const maxK = Math.max(1, ...WPN_ORDER.map((id) => wKills[id] || 0));
  for (const id of WPN_ORDER.slice().sort((x, y) => (wKills[y] || 0) - (wKills[x] || 0))) {
    const el = document.createElement('div'); el.className = 'srowgun';
    el.innerHTML = (thumbs[id] ? `<img alt="" src="${thumbs[id]}">` : '') + `<span><b>${WEAPON_DEFS[id].name}</b><i style="width:${((wKills[id] || 0) / maxK) * 100}%"></i></span><em>${wKills[id] || 0}</em>`;
    list.appendChild(el);
  }
}
function renderArmory() {
  const grid = $('armgrid'); grid.innerHTML = '';
  for (const id of WPN_ORDER) {
    const k = wKills[id] || 0, nUn = Object.keys(SKINS).filter((s2) => skinUnlocked(id, s2)).length;
    const el = document.createElement('button'); el.className = 'armgun' + (id === viewer.id ? ' on' : '');
    el.innerHTML = (thumbs[id] ? `<img alt="" src="${thumbs[id]}">` : '<div class="noimg"></div>') + `<b>${WEAPON_DEFS[id].name}</b><span class="slain">☠ ${k} slain</span><span class="sk">${nUn}/${Object.keys(SKINS).length} skins</span>`;
    el.addEventListener('click', () => { viewer.id = id; viewer.preview = null; AU.uiTap(); renderArmory(); });
    grid.appendChild(el);
  }
  const id = viewer.id, kills = wKills[id] || 0;
  const show = viewer.preview && SKINS[viewer.preview] ? viewer.preview : skinOf(id);
  setViewerGun(id, show);
  $('vhint').textContent = skinUnlocked(id, show) ? '◀ drag to spin ▶' : '🔒 PREVIEW: ' + SKINS[show].name + ' · drag to spin';
  $('vname').innerHTML = `${WEAPON_DEFS[id].name} <small>☠ ${kills} slain</small>`;
  $('vinfo').innerHTML = `<div class="st"><span>CLASS</span><b style="color:${CLASS_INFO[AMMO_CLASS[id]].color}">${CLASS_INFO[AMMO_CLASS[id]].name}</b></div><div class="st"><span>EQUIPPED</span><b>${SKINS[skinOf(id)].name}</b></div>`;
  $('vskins').innerHTML = Object.keys(SKINS).map((k) => {
    const S = SKINS[k], un = skinUnlocked(id, k), eq = skinOf(id) === k, req = SKIN_KILLS[k];
    const pct = Math.min(100, (kills / Math.max(1, req)) * 100);
    const right = eq ? '<button class="skb eq" disabled>✓ EQUIPPED</button>' : un ? `<button class="skb" data-skeq="${k}">EQUIP</button>` : `<span class="skreq">🔒 ${kills}/${req}</span>`;
    return `<div class="skrow ${un ? '' : 'locked'} ${show === k ? 'view' : ''}" data-skview="${k}"><i class="sw" style="background:${S.css}"></i><div class="skt"><b>${S.name}</b>${un ? '<small>' + (req ? 'Unlocked' : 'Base finish') + '</small>' : `<small>Slay ${req} slimes with this gun</small><div class="skbar"><i style="width:${pct}%"></i></div>`}</div>${right}</div>`;
  }).join('');
  $('vskins').querySelectorAll('[data-skview]').forEach((r) => r.addEventListener('click', (e) => {
    if (e.target.closest('[data-skeq]')) return;
    viewer.preview = r.dataset.skview; AU.uiTap(); renderArmory();
  }));
  $('vskins').querySelectorAll('[data-skeq]').forEach((b2) => b2.addEventListener('click', () => { equipSkin(id, b2.dataset.skeq); viewer.preview = null; AU.chime(); renderArmory(); }));
}
function setViewerGun(id, skin) {
  const cv = $('viewer');
  if (!viewer.r) {
    viewer.r = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, powerPreference: 'low-power' });
    viewer.r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); viewer.r.outputColorSpace = THREE.SRGBColorSpace;
    viewer.r.toneMapping = THREE.ACESFilmicToneMapping;
    viewer.sc = new THREE.Scene();
    viewer.sc.add(new THREE.HemisphereLight(0xffffff, 0x554466, 2.4));
    const dl = new THREE.DirectionalLight(0xffffff, 2.2); dl.position.set(2, 3, 4); viewer.sc.add(dl);
    viewer.cam = new THREE.PerspectiveCamera(35, 1, 0.01, 50);
    cv.addEventListener('pointerdown', (e) => { e.preventDefault(); viewer.drag = { x: e.clientX, y: e.clientY, id: e.pointerId }; viewer.vel = 0; try { cv.setPointerCapture(e.pointerId); } catch (er) {} });
    cv.addEventListener('pointermove', (e) => {
      if (!viewer.drag || e.pointerId !== viewer.drag.id) return;
      const dx = e.clientX - viewer.drag.x, dy = e.clientY - viewer.drag.y; viewer.drag.x = e.clientX; viewer.drag.y = e.clientY;
      viewer.rotY += dx * 0.012; viewer.rotX = Math.max(-0.9, Math.min(0.9, viewer.rotX + dy * 0.01)); viewer.vel = dx * 0.6;
    });
    const up = () => { viewer.drag = null; };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    cv.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
  }
  if (viewer.obj) viewer.sc.remove(viewer.obj);
  const src = weaponMeshes[id]; if (!src) return;
  const g = src.clone(true); g.visible = true;
  const sk = skin || skinOf(id);
  { const srcMeshes = []; src.traverse((o) => { if (o.isMesh) srcMeshes.push(o); }); let n = 0;
    g.traverse((o) => { if (o.isMesh) { const sm = srcMeshes[n++]; const om = (sm && origMats.get(sm)) || o.material; o.material = sk === 'none' ? om : skinMat(sk); } }); } g.position.set(0, 0, 0); g.rotation.set(0, 0, 0); g.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(g), ctr = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3());
  const pivot = new THREE.Group(); g.position.sub(ctr); pivot.add(g);
  const m = Math.max(size.x, size.y, size.z, 0.2);
  viewer.cam.position.set(0, m * 0.15, m * 1.9); viewer.cam.lookAt(0, 0, 0);
  viewer.sc.add(pivot); viewer.obj = pivot; viewer.id = id;
}
function renderViewer(dt) {
  if (curScreen !== 'armory' || !viewer.r || !viewer.obj) return;
  const cv = $('viewer'), w = cv.clientWidth, h = cv.clientHeight;
  if (!w || !h) return;
  if (cv.width !== Math.round(w * viewer.r.getPixelRatio()) || cv.height !== Math.round(h * viewer.r.getPixelRatio())) { viewer.r.setSize(w, h, false); viewer.cam.aspect = w / h; viewer.cam.updateProjectionMatrix(); }
  if (!viewer.drag) { viewer.rotY += dt * (0.5 + viewer.vel); viewer.vel *= Math.exp(-dt * 2); }
  viewer.obj.rotation.set(viewer.rotX, viewer.rotY, 0);
  viewer.r.render(viewer.sc, viewer.cam);
}
function renderAch() {
  const got = ACH.filter((a) => achData[a[0]]).length;
  $('achcount').textContent = got + ' / ' + ACH.length + ' unlocked';
  $('achlist').innerHTML = ACH.map(([id, nm, desc]) => {
    const d = achData[id];
    return `<div class="ach ${d ? 'got' : ''}"><div class="ico">${d ? '🏆' : '🔒'}</div><div><b>${nm}</b><span>${desc}</span>${d ? `<em>Earned ${new Date(d).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</em>` : '<em class="no">Not earned yet</em>'}</div></div>`;
  }).join('');
}
window.__viewer = viewer;
function goMenu() {
  for (const e of enemies) { scene.remove(e.obj); if (e.shadow) scene.remove(e.shadow); } enemies.length = 0;
  for (const b of bullets) scene.remove(b.mesh); bullets.length = 0;
  for (const b of eBullets) killSpit(b); eBullets.length = 0;
  for (const c of coins) scene.remove(c.mesh); coins.length = 0;
  clearDrops(); auraRing.visible = false; pulseRing.visible = false;
  if (state.phase === 'play' || state.phase === 'pause' || state.phase === 'shop') localStorage.setItem('tamakiKills', +(localStorage.getItem('tamakiKills') || 0) + state.kills);
  state.kills = 0;
  spawnQueue = []; closeWheel(false);
  ['over', 'paused', 'shop'].forEach((id) => $(id).classList.add('hidden'));
  playControls(false); laser.visible = false; marker.visible = false;
  state.phase = 'ready'; state.shield = 0; state.shStep = -1; bubble.visible = false;
  player.position.set(0, 0, 0); player.rotation.y = 0; faceAngle = 0;
  setCharacter(state.char, true);
  if (weaponHold) weaponHold.visible = false;
  AU.pauseMusic(false);
  showScreen('menu');
}
function syncAudioButtons() {
  const st = AU.settings;
  $('pmus').textContent = 'MUSIC: ' + (st.musicOn ? 'ON' : 'OFF'); $('psfx').textContent = 'SFX: ' + (st.sfxOn ? 'ON' : 'OFF');
  $('tmus').textContent = st.musicOn ? 'ON' : 'OFF'; $('tsfx').textContent = st.sfxOn ? 'ON' : 'OFF';
  $('volmusic').value = Math.round(st.music * 100); $('volsfx').value = Math.round(st.sfx * 100);
}
$('enterbtn').addEventListener('click', (e) => { e.stopPropagation(); AU.unlock(); AU.uiTap(); showScreen('menu'); });
$('title').addEventListener('click', () => { AU.unlock(); AU.uiTap(); showScreen('menu'); });
document.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => { AU.unlock(); AU.uiTap(); showScreen(b.dataset.go); }));
document.querySelectorAll('[data-back]').forEach((b) => b.addEventListener('click', () => { AU.uiTap(); showScreen(b.dataset.back); }));
$('overmenu').addEventListener('click', goMenu);
$('pmenu').addEventListener('click', goMenu);
$('pmus').addEventListener('click', () => { AU.toggle('musicOn'); syncAudioButtons(); });
$('psfx').addEventListener('click', () => { AU.toggle('sfxOn'); syncAudioButtons(); });
$('tmus').addEventListener('click', () => { AU.toggle('musicOn'); syncAudioButtons(); });
$('tsfx').addEventListener('click', () => { AU.toggle('sfxOn'); syncAudioButtons(); AU.uiTap(); });
$('volmusic').addEventListener('input', (e) => AU.setVolume('music', e.target.value / 100));
$('volsfx').addEventListener('input', (e) => AU.setVolume('sfx', e.target.value / 100));
$('volsfx').addEventListener('change', () => AU.shot('pistol'));
['startbtn', 'restart', 'prest'].forEach((id) => $(id).addEventListener('pointerdown', () => AU.unlock()));
(function titleFx() {
  const fx = $('fx'), glyphs = ['💖', '✨', '💛', '💚', '♥', '✦', '★', '💗', '♥', '✦'], cols = ['#ff6fb5', '#fff27a', '#5dff9b', '#ffffff'];
  for (let i = 0; i < 26; i++) {
    const sp = document.createElement('span'); sp.textContent = glyphs[i % glyphs.length];
    sp.style.left = (Math.random() * 100) + '%'; sp.style.fontSize = (14 + Math.random() * 22) + 'px';
    sp.style.color = cols[i % cols.length];
    const dur = 6 + Math.random() * 7; sp.style.animationDuration = dur + 's'; sp.style.animationDelay = (-Math.random() * dur) + 's';
    fx.appendChild(sp);
  }
})();
AU.initAudio('audio/');
syncAudioButtons();
if (Q.has('autostart')) showScreen(null); else showScreen('title');

// ---------- weapon wheel ----------
const wheel = { open: false, sel: -1, origin: null, pid: null, timer: null, down: null };
const WANG = [-90, 0, 90, 180];
function renderWheel() {
  const ring = $('wring'); ring.querySelectorAll('.wslot').forEach((n) => n.remove());
  const R = ring.clientWidth * 0.36, C = ring.clientWidth / 2;
  for (let i = 0; i < MAX_SLOTS; i++) {
    const id = state.slots[i], el = document.createElement('div');
    el.className = 'wslot' + (id ? '' : ' empty') + (id === state.equipped ? ' cur' : '') + (i === wheel.sel ? ' sel' : '');
    el.dataset.slot = i;
    const a = (WANG[i] * Math.PI) / 180;
    el.style.left = (C + Math.cos(a) * R) + 'px'; el.style.top = (C + Math.sin(a) * R) + 'px';
    if (id) {
      const am = state.ammo[id], res = am.reserve === Infinity ? '∞' : am.reserve;
      el.innerHTML = (thumbs[id] ? `<img alt="" src="${thumbs[id]}">` : '') + `<b>${WEAPON_DEFS[id].name}</b><span>${am.mag} / ${res}</span>`;
    } else el.innerHTML = '<b>EMPTY</b><span>—</span>';
    el.addEventListener('pointerup', (e) => { if (!state.slots[i]) return; e.stopPropagation(); wheel.sel = i; closeWheel(true); });
    ring.appendChild(el);
  }
  $('wcenter').textContent = state.slots[wheel.sel] ? WEAPON_DEFS[state.slots[wheel.sel]].name : 'WEAPONS';
}
function openWheel(origin) {
  if (state.phase !== 'play' || wheel.open) return;
  wheel.open = true; wheel.origin = origin; wheel.sel = state.slots.indexOf(state.equipped);
  $('wheel').classList.remove('hidden');
  renderWheel();
}
function wheelPoint(x, y) {
  if (!wheel.open) return;
  let sel = -1;
  const el = document.elementFromPoint(x, y), slot = el && el.closest && el.closest('.wslot');
  if (slot) sel = +slot.dataset.slot;
  else {
    const o = wheel.origin || { x: innerWidth / 2, y: innerHeight / 2 };
    const dx = x - o.x, dy = y - o.y;
    if (Math.hypot(dx, dy) > 24) sel = (((Math.round(Math.atan2(dy, dx) * 180 / Math.PI / 90) + 1) % 4) + 4) % 4;
  }
  if (sel >= 0 && state.slots[sel] && sel !== wheel.sel) { wheel.sel = sel; AU.uiTap(); renderWheel(); }
}
function closeWheel(apply) {
  if (!wheel.open) return;
  wheel.open = false; $('wheel').classList.add('hidden');
  const id = state.slots[wheel.sel];
  if (apply && id && id !== state.equipped) { equipWeapon(id); AU.reloadClick(false); }
}
const swapEl = $('swap');
swapEl.addEventListener('pointerdown', (e) => {
  e.preventDefault(); e.stopPropagation();
  try { swapEl.setPointerCapture(e.pointerId); } catch (er) {}
  wheel.down = { id: e.pointerId, x: e.clientX, y: e.clientY };
  clearTimeout(wheel.timer);
  wheel.timer = setTimeout(() => { if (wheel.down) openWheel({ x: wheel.down.x, y: wheel.down.y }); }, 300);
});
swapEl.addEventListener('pointermove', (e) => { if (wheel.down && e.pointerId === wheel.down.id) wheelPoint(e.clientX, e.clientY); });
const swapUp = (e) => {
  if (!wheel.down || e.pointerId !== wheel.down.id) return;
  clearTimeout(wheel.timer); wheel.down = null;
  if (wheel.open) closeWheel(true); else if (e.type === 'pointerup') swapWeapon();
};
swapEl.addEventListener('pointerup', swapUp); swapEl.addEventListener('pointercancel', swapUp);
window.addEventListener('mousemove', (e) => { if (wheel.open && !wheel.down) wheelPoint(e.clientX, e.clientY); });
$('wheel').addEventListener('pointerup', (e) => { if (wheel.open && !wheel.down && e.pointerType === 'mouse') closeWheel(true); });
window.__wheel = { open: (o) => openWheel(o || null), close: closeWheel, state: wheel };
window.__audio = AU;

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h;
  camera.fov = w > h ? 42 : 60; camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize); window.addEventListener('orientationchange', () => setTimeout(resize, 200));
resize();

let last = performance.now();
function frame(now) {
  let dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (wheel.open && state.phase === 'play') dt *= 0.12;
  if (player) update(dt);
  if (curScreen === 'armory') renderViewer(dt);
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
init().catch((err) => { console.error(err); $('loading').textContent = 'Failed to load: ' + err.message; });
