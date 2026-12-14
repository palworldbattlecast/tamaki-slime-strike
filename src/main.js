import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { createMounts, MOUNTS, MOUNT_BY_ID } from './mounts.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import * as AU from './audio.js';
import { TRAILS, TRAIL_BY_ID, loadTrails, saveTrails, createTrailSystem, drawTrailPreview } from './trails.js';
import { BALLS, BALL_BY_ID, loadBalls, saveBalls, ballImg } from './balls.js';
import { PETS, PET_BY_ID, loadPets, savePets, createPetMesh, flapPet, drawPetPreview } from './pets.js';
import { createVolley, paintVolleyRank, loadVolleyRec, volleyRankAt, setRankKit, getBotSr } from './volley.js';
import { createStage } from './stage.js';
import { FILES as MAP_FILES, loadMap, mapEnv, tickMap, MAPS, constrain, spawnEnemyPos, spawnAroundPlayer, steerSeek, segmentHit, blockedBetween, streetPads, getNavNodes, nearestNav, navPath, snapToNav, groundAt, settle, climbGoal, hasSurfaces, rideStep, rideActive, rideHud, rideVel, rideReset } from './map.js';

const Q = new URLSearchParams(location.search);
const $ = (id) => document.getElementById(id);
const WEAPON_FLIP = !Q.has('noflip');

const CHAR_DEFS = {
  commander: { name: 'COMMANDER', file: 'models/commander.glb', dance: 'Breakdance_1990', pad: 0.07 },
  dizze: { name: 'DIZZE', file: 'models/dizze.glb', dance: 'Pop_Dance_LSA2' },
  loftie: { name: 'LOFTIE', file: 'models/loftie.glb', dance: 'Hip_Hop_Dance_2' },
  mamushi: { name: 'MAMUSHI', file: 'models/mamushi.glb', dance: 'Arm_Circle_Shuffle' },
  anko: { name: 'ANKO', file: 'models/anko.glb', dance: 'Cherish_Pop_Dance' },
  rin: { name: 'RIN', file: 'models/rin.glb', dance: 'You_Groove' },
  zorg: { name: 'ZORG', file: 'models/zorg.glb', dance: 'Bass_Beats', scale: 1.12 },
  yumi: { name: 'YUMI', file: 'models/yumi.glb', dance: 'Bubble_Dance' },
  lordc: { name: 'LORD C', file: 'models/lordc.glb', dance: 'Hip_Hop_Dance_2' },
  sylvur: { name: 'SYLVUR', file: 'models/sylvur.glb', dance: 'Arm_Circle_Shuffle' },
  evelyn: { name: 'EVELYN', file: 'models/evelyn.glb', dance: 'Hip_Hop_Dance' },
};
const CHAR_COLOR = { commander: '#5b8db8', dizze: '#ff6fb5', loftie: '#3ee6c4', mamushi: '#ff2d3d', anko: '#a455ff', rin: '#aab4c4', zorg: '#a8744f', yumi: '#ff8fd0', lordc: '#e8503a', sylvur: '#dfe3f0', evelyn: '#3ddc84' };
const MAX_SLOTS = 4;
const SND = { m9: 'pistol', glock: 'pistol', deagle: 'magnum', python: 'magnum', mp5: 'smg', type100: 'smg', ak47: 'ar', sig552: 'ar', aug: 'ar', high_power_ar: 'ar', rifle: 'plasma', mossberg: 'shotgun', spas: 'shotgun', aa12: 'shotgun', tac_sniper: 'sniper', barrett: 'sniper', rpg7: 'launcher', javelin: 'launcher', m202: 'launcher', uzi: 'smg', draco: 'ar', rpd: 'lmg', mg42: 'lmg', glitter: 'glitter', laser_pistol: 'laser', laser_rifle: 'laserR', benelli: 'pistol', mark_v1: 'pistol', duley_boy: 'magnum', mp40: 'smg', scorpion: 'smg', p100: 'smg', m16: 'ar', phantom: 'ar', scar_s: 'ar', g6: 'ar', m80: 'shotgun', m10: 'shotgun', bulldog: 'shotgun', pulverizer: 'shotgun', s99: 'sniper', l87: 'sniper', spec_ops: 'sniper', a4: 'launcher', sound_blaster: 'sonic', scar_h: 'ar', m249: 'lmg', pkm: 'lmg' };
// p21: the cast is 10 Guardians; Anko is the main character. The old four ids resolve to Anko so saved data / links keep working.
const REMOVED_CHARS = ['tamaki', 'ruby', 'gold', 'wuki'];
const CHAR_ALIAS = { beats: 'anko', pop: 'dizze', break: 'commander', hiphop: 'loftie', tamaki: 'anko', ruby: 'anko', gold: 'anko', wuki: 'anko' };
function resolveChar(id) { id = CHAR_ALIAS[id] || id; return CHAR_DEFS[id] ? id : 'anko'; }
const WEAPON_DEFS = {
  m9: { name: 'BERETTA', file: 'models/m9.glb', dmg: 1, rate: 0.2, pellets: 1, spread: 0.025, mag: 15, reload: 0.8, recoil: 0.15, range: 8.5, splash: 0, infinite: false, price: 0, ammoPrice: 8, ammoPack: 45, length: 0.34, startReserve: 45 },
  deagle: { name: 'DEAGLE', file: 'models/deagle.glb', dmg: 3, rate: 0.45, pellets: 1, spread: 0.015, mag: 7, reload: 1.1, recoil: 0.5, range: 10, splash: 0, infinite: false, price: 60, ammoPrice: 20, ammoPack: 21, length: 0.36, startReserve: 21 },
  rifle: { name: 'PULSE RIFLE', file: 'models/weapon.glb', dmg: 2, rate: 0.11, pellets: 1, spread: 0.03, mag: 36, reload: 1.2, recoil: 0.15, range: 10, splash: 0, infinite: false, price: 120, ammoPrice: 25, ammoPack: 60, length: 0.78, startReserve: 90 },
  ak47: { name: 'AK-47', file: 'models/ak47.glb', dmg: 2, rate: 0.1, pellets: 1, spread: 0.05, mag: 30, reload: 1.3, recoil: 0.3, range: 10, splash: 0, infinite: false, price: 180, ammoPrice: 30, ammoPack: 60, length: 0.82, startReserve: 90 },
  spas: { name: 'SPAS-12', file: 'models/spas.glb', dmg: 1, rate: 0.6, pellets: 6, spread: 0.14, mag: 8, reload: 1.5, recoil: 0.6, range: 7, splash: 0, infinite: false, price: 270, ammoPrice: 40, ammoPack: 16, length: 0.72, startReserve: 24 },
  aa12: { name: 'AA-12', file: 'models/aa12.glb', dmg: 1, rate: 0.2, pellets: 5, spread: 0.17, mag: 20, reload: 1.8, recoil: 0.4, range: 7, splash: 0, infinite: false, price: 420, ammoPrice: 50, ammoPack: 20, length: 0.72, startReserve: 40 },
  glock: { name: 'GLOCK', file: 'models/glock.glb', dmg: 1, rate: 0.16, pellets: 1, spread: 0.03, mag: 17, reload: 0.75, recoil: 0.18, range: 8, splash: 0, infinite: false, price: 40, ammoPrice: 15, ammoPack: 51, length: 0.32, startReserve: 51 },
  python: { name: 'PYTHON', file: 'models/python.glb', dmg: 4, rate: 0.6, pellets: 1, spread: 0.012, mag: 6, reload: 1.4, recoil: 0.55, range: 10, splash: 0, infinite: false, price: 105, ammoPrice: 25, ammoPack: 18, length: 0.38, startReserve: 24 },
  mp5: { name: 'MP5', file: 'models/mp5.glb', dmg: 1, rate: 0.075, pellets: 1, spread: 0.045, mag: 30, reload: 1.0, recoil: 0.12, range: 8.5, splash: 0, infinite: false, price: 150, ammoPrice: 25, ammoPack: 90, length: 0.62, startReserve: 90 },
  sig552: { name: 'SIG 552', file: 'models/sig552.glb', dmg: 2, rate: 0.09, pellets: 1, spread: 0.035, mag: 30, reload: 1.2, recoil: 0.2, range: 10, splash: 0, infinite: false, price: 210, ammoPrice: 30, ammoPack: 60, length: 0.80, startReserve: 90 },
  aug: { name: 'AUG', file: 'models/aug.glb', dmg: 2, rate: 0.1, pellets: 1, spread: 0.03, mag: 30, reload: 1.15, recoil: 0.18, range: 10.5, splash: 0, infinite: false, price: 240, ammoPrice: 30, ammoPack: 60, length: 0.80, startReserve: 90 },
  high_power_ar: { name: 'HIGH POWER AR', file: 'models/halo_ar.glb', dmg: 3, rate: 0.13, pellets: 1, spread: 0.03, mag: 30, reload: 1.4, recoil: 0.28, range: 11, splash: 0, infinite: false, price: 300, ammoPrice: 35, ammoPack: 60, length: 0.80, startReserve: 90 },
  mossberg: { name: 'MOSSBERG', file: 'models/mossberg.glb', dmg: 1, rate: 0.9, pellets: 7, spread: 0.16, mag: 6, reload: 1.6, recoil: 0.7, range: 7, splash: 0, infinite: false, price: 225, ammoPrice: 35, ammoPack: 16, length: 0.70, startReserve: 24 },
  tac_sniper: { name: 'TAC SNIPER', file: 'models/tac_sniper.glb', dmg: 6, rate: 1.0, pellets: 1, spread: 0.002, mag: 5, reload: 1.8, recoil: 0.8, range: 14, splash: 0, infinite: false, price: 480, ammoPrice: 50, ammoPack: 10, length: 1.05, startReserve: 15 },
  barrett: { name: 'BARRETT .50', file: 'models/barrett.glb', dmg: 9, rate: 1.4, pellets: 1, spread: 0.003, mag: 8, reload: 2.2, recoil: 1.0, range: 15, splash: 0, infinite: false, price: 570, ammoPrice: 60, ammoPack: 8, length: 1.15, startReserve: 16 },
  rpg7: { name: 'RPG-7', file: 'models/rpg7.glb', dmg: 8, rate: 1.6, pellets: 1, spread: 0.02, mag: 1, reload: 1.8, recoil: 0.6, range: 12, splash: 2.2, infinite: false, price: 540, ammoPrice: 70, ammoPack: 3, length: 0.95, startReserve: 4 },
  javelin: { name: 'JAVELIN', file: 'models/javelin.glb', dmg: 10, rate: 2.2, pellets: 1, spread: 0.06, mag: 1, reload: 2.0, recoil: 0.6, range: 14, splash: 2.6, infinite: false, price: 600, ammoPrice: 80, ammoPack: 3, length: 1.10, startReserve: 4 },
  m202: { name: 'M202', file: 'models/m202.glb', dmg: 4, rate: 0.4, pellets: 1, spread: 0.03, mag: 4, reload: 2.6, recoil: 0.5, range: 11, splash: 1.8, infinite: false, price: 675, ammoPrice: 90, ammoPack: 4, length: 0.90, startReserve: 8 },
  type100: { name: 'TYPE 100', file: 'models/type100.glb', dmg: 1, rate: 0.08, pellets: 1, spread: 0.04, mag: 30, reload: 1.05, recoil: 0.14, range: 9, splash: 0, infinite: false, price: 165, ammoPrice: 25, ammoPack: 90, length: 0.68, startReserve: 90 },
  uzi: { name: 'UZI', file: 'models/uzi.glb', dmg: 1, rate: 0.055, pellets: 1, spread: 0.062, mag: 32, reload: 1.0, recoil: 0.1, range: 7.5, splash: 0, infinite: false, price: 140, ammoPrice: 22, ammoPack: 96, length: 0.46, startReserve: 96 },
  draco: { name: 'DRACO', file: 'models/draco.glb', dmg: 3, rate: 0.14, pellets: 1, spread: 0.045, mag: 30, reload: 1.35, recoil: 0.55, range: 9, splash: 0, infinite: false, price: 270, ammoPrice: 32, ammoPack: 60, length: 0.66, startReserve: 90 },
  rpd: { name: 'RPD', file: 'models/rpd.glb', dmg: 2, rate: 0.095, pellets: 1, spread: 0.05, mag: 75, reload: 3.0, recoil: 0.3, range: 10.5, splash: 0, infinite: false, price: 390, ammoPrice: 45, ammoPack: 75, length: 0.92, startReserve: 150, moveMult: 0.87 },
  mg42: { name: 'MG42', file: 'models/mg42.glb', dmg: 2, rate: 0.072, pellets: 1, spread: 0.06, mag: 100, reload: 3.5, recoil: 0.36, range: 11, splash: 0, infinite: false, price: 480, ammoPrice: 55, ammoPack: 100, length: 1.0, startReserve: 200, moveMult: 0.8 },
  glitter: { name: 'GLITTER GUN', file: 'models/glitter.glb', dmg: 2, rate: 0.13, pellets: 1, spread: 0.03, mag: 45, reload: 1.6, recoil: 0.07, range: 10.5, splash: 0, infinite: false, price: 360, ammoPrice: 40, ammoPack: 90, length: 0.66, startReserve: 90 },
  laser_pistol: { name: 'LASER PISTOL', file: 'models/laser_pistol.glb', dmg: 3, rate: 0.17, pellets: 1, spread: 0.022, mag: 12, reload: 1.1, recoil: 0.1, range: 10, splash: 0, infinite: false, price: 330, ammoPrice: 30, ammoPack: 36, length: 0.46, startReserve: 36 },
  benelli: { name: 'BENELLI', file: 'models/benelli.glb', dmg: 2, rate: 0.22, pellets: 1, spread: 0.02, mag: 13, reload: 0.8, recoil: 0.2, range: 9, splash: 0, infinite: false, price: 85, ammoPrice: 12, ammoPack: 39, length: 0.34, startReserve: 39 },
  mark_v1: { name: 'MARK V1', file: 'models/mark_v1.glb', dmg: 2, rate: 0.28, pellets: 1, spread: 0.018, mag: 10, reload: 0.9, recoil: 0.3, range: 9.5, splash: 0, infinite: false, price: 125, ammoPrice: 15, ammoPack: 30, length: 0.36, startReserve: 30 },
  duley_boy: { name: 'DULEY BOY', file: 'models/duley_boy.glb', dmg: 5, rate: 0.55, pellets: 1, spread: 0.014, mag: 8, reload: 1.2, recoil: 0.6, range: 10.5, splash: 0, infinite: false, price: 190, ammoPrice: 22, ammoPack: 24, length: 0.38, startReserve: 24 },
  mp40: { name: 'MP40', file: 'models/mp40.glb', dmg: 1.3, rate: 0.09, pellets: 1, spread: 0.035, mag: 32, reload: 1.1, recoil: 0.12, range: 9, splash: 0, infinite: false, price: 120, ammoPrice: 22, ammoPack: 96, length: 0.66, startReserve: 96 },
  scorpion: { name: 'SCORPION', file: 'models/scorpion.glb', dmg: 1, rate: 0.05, pellets: 1, spread: 0.06, mag: 20, reload: 0.9, recoil: 0.1, range: 7.5, splash: 0, infinite: false, price: 175, ammoPrice: 24, ammoPack: 100, length: 0.44, startReserve: 100 },
  p100: { name: 'P100', file: 'models/p100.glb', dmg: 1, rate: 0.06, pellets: 1, spread: 0.045, mag: 50, reload: 1.3, recoil: 0.1, range: 9, splash: 0, infinite: false, price: 230, ammoPrice: 30, ammoPack: 100, length: 0.58, startReserve: 100 },
  m16: { name: 'M16', file: 'models/m16.glb', dmg: 2, rate: 0.36, pellets: 1, spread: 0.025, mag: 30, reload: 1.25, recoil: 0.2, range: 11, splash: 0, infinite: false, price: 200, ammoPrice: 28, ammoPack: 60, length: 0.84, startReserve: 90, burst: 3, burstGap: 0.075 },
  phantom: { name: 'PHANTOM', file: 'models/phantom.glb', dmg: 2, rate: 0.085, pellets: 1, spread: 0.028, mag: 30, reload: 1.1, recoil: 0.18, range: 10.5, splash: 0, infinite: false, price: 260, ammoPrice: 30, ammoPack: 60, length: 0.74, startReserve: 90 },
  scar_s: { name: 'SCAR-S', file: 'models/scar_s.glb', dmg: 3, rate: 0.12, pellets: 1, spread: 0.03, mag: 25, reload: 1.3, recoil: 0.3, range: 11, splash: 0, infinite: false, price: 330, ammoPrice: 34, ammoPack: 50, length: 0.82, startReserve: 75 },
  g6: { name: 'G6', file: 'models/g6.glb', dmg: 3, rate: 0.42, pellets: 1, spread: 0.022, mag: 30, reload: 1.4, recoil: 0.22, range: 11.5, splash: 0, infinite: false, price: 360, ammoPrice: 35, ammoPack: 60, length: 0.82, startReserve: 90, burst: 3, burstGap: 0.07 },
  m80: { name: 'M80', file: 'models/m80.glb', dmg: 1, rate: 0.75, pellets: 6, spread: 0.15, mag: 7, reload: 1.5, recoil: 0.6, range: 7, splash: 0, infinite: false, price: 160, ammoPrice: 30, ammoPack: 14, length: 0.74, startReserve: 21, pump: 1 },
  m10: { name: 'M10', file: 'models/m10.glb', dmg: 1, rate: 0.85, pellets: 8, spread: 0.17, mag: 6, reload: 1.6, recoil: 0.65, range: 7, splash: 0, infinite: false, price: 250, ammoPrice: 36, ammoPack: 12, length: 0.76, startReserve: 18, pump: 1 },
  bulldog: { name: 'BULLDOG', file: 'models/bulldog.glb', dmg: 1.5, rate: 0.38, pellets: 6, spread: 0.15, mag: 8, reload: 1.6, recoil: 0.55, range: 7.5, splash: 0, infinite: false, price: 340, ammoPrice: 42, ammoPack: 16, length: 0.7, startReserve: 24 },
  pulverizer: { name: 'PULVERIZER', file: 'models/pulverizer.glb', dmg: 2, rate: 1.0, pellets: 9, spread: 0.16, mag: 5, reload: 2.0, recoil: 1.0, range: 8, splash: 0, infinite: false, price: 520, ammoPrice: 55, ammoPack: 10, length: 0.86, startReserve: 15, pump: 1 },
  s99: { name: 'S99', file: 'models/s99.glb', dmg: 6, rate: 1.05, pellets: 1, spread: 0.003, mag: 5, reload: 1.7, recoil: 0.75, range: 14, splash: 0, infinite: false, price: 390, ammoPrice: 45, ammoPack: 10, length: 1.1, startReserve: 15 },
  l87: { name: 'L87', file: 'models/l87.glb', dmg: 7, rate: 1.15, pellets: 1, spread: 0.002, mag: 5, reload: 1.9, recoil: 0.85, range: 14.5, splash: 0, infinite: false, price: 450, ammoPrice: 50, ammoPack: 10, length: 1.08, startReserve: 15 },
  spec_ops: { name: 'SPEC OPS', file: 'models/spec_ops.glb', dmg: 8, rate: 0.9, pellets: 1, spread: 0.002, mag: 7, reload: 2.0, recoil: 0.8, range: 15, splash: 0, infinite: false, price: 620, ammoPrice: 60, ammoPack: 14, length: 1.1, startReserve: 14 },
  a4: { name: 'A4 LAUNCHER', file: 'models/a4.glb', dmg: 9, rate: 1.8, pellets: 1, spread: 0.02, mag: 1, reload: 2.0, recoil: 0.6, range: 12.5, splash: 2.4, infinite: false, price: 500, ammoPrice: 75, ammoPack: 3, length: 0.95, startReserve: 4 },
  sound_blaster: { name: 'SOUND BLASTER', file: 'models/sound_blaster.glb', dmg: 2, rate: 0.45, pellets: 1, spread: 0.02, mag: 16, reload: 1.6, recoil: 0.25, range: 6.5, splash: 0, infinite: false, price: 450, ammoPrice: 40, ammoPack: 32, length: 0.78, startReserve: 32, sonic: 1 },
  scar_h: { name: 'SCAR-H', file: 'models/scar_h.glb', dmg: 4, rate: 0.17, pellets: 1, spread: 0.03, mag: 20, reload: 1.5, recoil: 0.45, range: 11.5, splash: 0, infinite: false, price: 450, ammoPrice: 42, ammoPack: 40, length: 0.84, startReserve: 60 },
  m249: { name: 'M249', file: 'models/m249.glb', dmg: 2, rate: 0.065, pellets: 1, spread: 0.06, mag: 150, reload: 4.0, recoil: 0.3, range: 10.5, splash: 0, infinite: false, price: 560, ammoPrice: 60, ammoPack: 150, length: 0.95, startReserve: 300, moveMult: 0.83 },
  pkm: { name: 'PKM', file: 'models/pkm.glb', dmg: 3, rate: 0.095, pellets: 1, spread: 0.055, mag: 100, reload: 3.8, recoil: 0.4, range: 11.5, splash: 0, infinite: false, price: 650, ammoPrice: 65, ammoPack: 100, length: 1.0, startReserve: 200, moveMult: 0.8 },
  laser_rifle: { name: 'LASER RIFLE', file: 'models/laser_rifle.glb', dmg: 8, rate: 0.5, pellets: 1, spread: 0.008, mag: 10, reload: 1.5, recoil: 0.45, range: 14, splash: 0, infinite: false, price: 600, ammoPrice: 55, ammoPack: 10, length: 0.98, startReserve: 20 },
};
const WPN_ORDER = ['m9', 'deagle', 'rifle', 'ak47', 'spas', 'aa12', 'glock', 'python', 'mp5', 'type100', 'sig552', 'aug', 'high_power_ar', 'mossberg', 'tac_sniper', 'barrett', 'rpg7', 'javelin', 'm202', 'uzi', 'draco', 'rpd', 'mg42', 'glitter', 'laser_pistol', 'laser_rifle', 'benelli', 'mark_v1', 'duley_boy', 'mp40', 'scorpion', 'p100', 'm16', 'phantom', 'scar_s', 'g6', 'm80', 'm10', 'bulldog', 'pulverizer', 's99', 'l87', 'spec_ops', 'a4', 'sound_blaster', 'scar_h', 'm249', 'pkm'];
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
  uzi: [['EXTENDO', { mag: 64 }], ['FAST MAG', { reload: 0.55 }], ['HOT BARREL', { rate: 0.8 }]],
  draco: [['EXTENDO', { mag: 50 }], ['FOREGRIP', { recoil: 0.5, spread: 0.75 }], ['DOUBLE DAMAGE', { dmg: 2 }]],
  rpd: [['BELT BOX', { mag: 120 }], ['QUICK DRUM', { reload: 0.65 }], ['FOREGRIP', { recoil: 0.5, spread: 0.7 }]],
  mg42: [['AMMO BELT', { mag: 150 }], ['BIPOD GRIP', { recoil: 0.5, spread: 0.7 }], ['DOUBLE DAMAGE', { dmg: 2 }]],
  glitter: [['PRISM CELL', { mag: 80 }], ['DISCO MODE', { rate: 0.7 }], ['SUPERNOVA', { dmg: 2 }]],
  laser_pistol: [['EXTENDED CELL', { mag: 20 }], ['QUICK CHARGE', { reload: 0.6 }], ['OVERCHARGE', { dmg: 1.6 }]],
  benelli: [['EXTENDED MAG', { mag: 20 }], ['QUICK MAG', { reload: 0.6 }], ['HOLLOW POINT', { dmg: 1.6 }]],
  mark_v1: [['LASER SIGHT', { laser: 1 }], ['MATCH TRIGGER', { rate: 0.7 }], ['EXTENDED MAG', { mag: 16 }]],
  duley_boy: [['HOLLOW POINT', { dmg: 1.6 }], ['EXTENDO MAG', { mag: 14 }], ['EXPLOSIVE ROUNDS', { splashSet: 1.4 }]],
  mp40: [['DOUBLE MAG', { mag: 64 }], ['FOREGRIP', { recoil: 0.5, spread: 0.7 }], ['DOUBLE DAMAGE', { dmg: 2 }]],
  scorpion: [['EXTENDO', { mag: 40 }], ['HOT BARREL', { rate: 0.8 }], ['QUICK MAG', { reload: 0.55 }]],
  p100: [['100 ROUND MAG', { mag: 100 }], ['FAST MAG', { reload: 0.6 }], ['LASER SIGHT', { laser: 1 }]],
  m16: [['LASER SIGHT', { laser: 1 }], ['EXTENDO', { mag: 45 }], ['HAIR TRIGGER', { rate: 0.7 }]],
  phantom: [['EXTENDO', { mag: 45 }], ['FOREGRIP', { spread: 0.6, recoil: 0.5 }], ['DOUBLE DAMAGE', { dmg: 2 }]],
  scar_s: [['EXTENDED MAG', { mag: 40 }], ['QUICK MAG', { reload: 0.6 }], ['HQ SCOPE', { range: 1.3, spread: 0.7 }]],
  g6: [['EXTENDO', { mag: 45 }], ['HAIR TRIGGER', { rate: 0.7 }], ['DOUBLE DAMAGE', { dmg: 2 }]],
  m80: [['QUICK RELOAD', { reload: 0.55 }], ['EXTENDED TUBE', { mag: 10 }], ['SLUGS', { dmg: 2 }]],
  m10: [['EXTENDED TUBE', { mag: 10 }], ['CHOKE', { spread: 0.7 }], ['INCENDIARY', { burn: 1 }]],
  bulldog: [['DRUM MAG', { mag: 16 }], ['FOREGRIP', { recoil: 0.4, spread: 0.75 }], ['QUICK RELOAD', { reload: 0.55 }]],
  pulverizer: [['EXTENDED TUBE', { mag: 8 }], ['FAST PUMP', { rate: 0.7 }], ['INCENDIARY', { burn: 1 }]],
  s99: [['STRAIGHT PULL', { rate: 0.65 }], ['EXTENDED MAG', { mag: 8 }], ['HQ SCOPE', { range: 1.4 }]],
  l87: [['EXTENDED MAG', { mag: 8 }], ['DOUBLE DAMAGE', { dmg: 2 }], ['HQ SCOPE', { range: 1.4 }]],
  spec_ops: [['PENETRATING ROUNDS', { pierce: 1 }], ['EXTENDED MAG', { mag: 10 }], ['FIRE RATE UP', { rate: 0.7 }]],
  a4: [['STRONGER MISSILE', { dmg: 1.8 }], ['BIGGER EXPLOSION', { splash: 1.5 }], ['FASTER RELOAD', { reload: 0.55 }]],
  sound_blaster: [['AMPLIFIER', { dmg: 1.8 }], ['BASS CELL', { mag: 28 }], ['WIDE WAVE', { range: 1.35 }]],
  scar_h: [['EXTENDED MAG', { mag: 30 }], ['FOREGRIP', { recoil: 0.5, spread: 0.7 }], ['DOUBLE DAMAGE', { dmg: 2 }]],
  m249: [['AMMO BOX', { mag: 220 }], ['BIPOD GRIP', { recoil: 0.5, spread: 0.7 }], ['FASTER FEED', { reload: 0.7 }]],
  pkm: [['AMMO BELT', { mag: 160 }], ['BIPOD GRIP', { recoil: 0.5, spread: 0.7 }], ['DOUBLE DAMAGE', { dmg: 2 }]],
  laser_rifle: [['PENETRATING ROUNDS', { pierce: 1 }], ['EXTENDED CELL', { mag: 16 }], ['QUICK COOLING', { reload: 0.6 }]],
  m202: [['8-ROCKET VOLLEY', { mag: 8 }], ['BIGGER EXPLOSION', { splash: 1.6 }], ['SWITCH MODULE', { rate: 0.6 }]],
};
// steeper per-tier upgrade prices (tier I < II < III, each much pricier)
const upgPrice = (id, i) => {
  const oldP = WEAPON_DEFS[id].price ? Math.round(WEAPON_DEFS[id].price / 1.5) : 0;
  const base = Math.max([60, 140, 300][i], Math.round((oldP || 80) * [0.8, 1.8, 3.6][i] / 5) * 5);
  return Math.round(base * [1.5, 1.8, 2.2][i] / 5) * 5;
};
const AMMO_CLASS = { m9: 'pistol', glock: 'pistol', deagle: 'pistol', python: 'pistol', mp5: 'smg', type100: 'smg', ak47: 'rifle', sig552: 'rifle', aug: 'rifle', rifle: 'rifle', high_power_ar: 'rifle', mossberg: 'shotgun', spas: 'shotgun', aa12: 'shotgun', tac_sniper: 'sniper', barrett: 'sniper', rpg7: 'explosive', javelin: 'explosive', m202: 'explosive', uzi: 'smg', draco: 'smg', rpd: 'lmg', mg42: 'lmg', glitter: 'exp', laser_pistol: 'exp', laser_rifle: 'exp', scar_h: 'rifle', m249: 'lmg', pkm: 'lmg', benelli: 'pistol', mark_v1: 'pistol', duley_boy: 'pistol', mp40: 'smg', scorpion: 'smg', p100: 'smg', m16: 'rifle', phantom: 'rifle', scar_s: 'rifle', g6: 'rifle', m80: 'shotgun', m10: 'shotgun', bulldog: 'shotgun', pulverizer: 'shotgun', s99: 'sniper', l87: 'sniper', spec_ops: 'sniper', a4: 'explosive', sound_blaster: 'exp' };
const CLASS_INFO = {
  pistol: { name: 'PISTOL', tag: 'PST', color: '#ffd24a' },
  smg: { name: 'SMG', tag: 'SMG', color: '#4fb8ff' },
  rifle: { name: 'RIFLE', tag: 'AR', color: '#ff8a2a' },
  shotgun: { name: 'SHOTGUN', tag: 'SG', color: '#ff3b5c' },
  sniper: { name: 'SNIPER', tag: 'SNP', color: '#b06bff' },
  explosive: { name: 'EXPLOSIVE', tag: 'EXP', color: '#6f8f2a' },
  lmg: { name: 'LMG', tag: 'LMG', color: '#e0c24a' },
  exp: { name: 'EXPERIMENTAL', tag: 'LAB', color: '#ff6bd6' },
};
const BOOSTS = {
  spd: { name: 'MOVE SPEED', base: 50, max: 5, desc: (t) => '+' + t * 8 + '% move speed' },
  dmg: { name: 'ATTACK DAMAGE', base: 80, max: 5, desc: (t) => '+' + t * 15 + '% damage on every gun' },
  red: { name: 'DAMAGE REDUCTION', base: 70, max: 5, desc: (t) => '-' + t * 6 + '% damage taken' },
  coin: { name: 'COIN DROP', base: 60, max: 5, desc: (t) => '+' + t * 20 + '% coins from slimes' },
  hp: { name: 'MAX HEALTH', base: 60, max: 5, desc: (t) => '+' + t * 25 + ' max HP' },
};
const boostPrice = (k, t) => Math.round(BOOSTS[k].base * Math.pow(1.9, t) * [1.5, 1.8, 2.2, 2.6, 3.0][t] / 5) * 5;
// ---------- XP / levels (wave mode; resets every run) ----------
const MAX_LEVEL = 12;
const XP_AT = [0, 15, 40, 75, 120, 175, 240, 315, 400, 495, 600, 715]; // cumulative XP to reach level n+1
const XP_VAL = { zgun: 5, reaper: 35, blue: 1, green: 1, red: 2, pink: 2, yellow: 2, purple: 4, white: 2, ink: 2 };
const GUN_LV = { m9: 1, glock: 1, rifle: 1, deagle: 2, mp5: 2, python: 3, ak47: 3, mossberg: 3, type100: 4, sig552: 5, spas: 5, aug: 6, tac_sniper: 7, high_power_ar: 8, rpg7: 8, aa12: 9, javelin: 10, barrett: 11, m202: 12, uzi: 3, draco: 6, rpd: 7, mg42: 10, glitter: 8, laser_pistol: 9, laser_rifle: 11, scar_h: 10, m249: 11, pkm: 12, benelli: 2, mark_v1: 4, duley_boy: 6, mp40: 2, scorpion: 4, p100: 5, m16: 4, phantom: 6, scar_s: 8, g6: 9, m80: 2, m10: 4, bulldog: 7, pulverizer: 10, s99: 6, l87: 7, spec_ops: 11, a4: 7, sound_blaster: 8 };
const gunLv = (id) => GUN_LV[id] || 1;
const upgLv = (id, i) => Math.min(MAX_LEVEL, Math.max([2, 5, 8][i], gunLv(id) + [0, 1, 2][i]));
const bt = (k) => (state.boost && state.boost[k]) || 0;
const dmgMult = () => (state.mode === 'arena' ? 1 : 1 + 0.15 * bt('dmg'));
const coinMult = () => 1 + 0.2 * bt('coin');
// shield: one linear progression, each purchase upgrades to the next step
const SHIELD_STEPS = [
  { name: 'BASIC SHIELD I', kind: 'Basic', max: 50, price: 105, color: 0x4aa8ff, css: '#4aa8ff' },
  { name: 'BASIC SHIELD II', kind: 'Basic', max: 80, price: 210, color: 0x4aa8ff, css: '#4aa8ff' },
  { name: 'KNOCKBACK SHIELD I', kind: 'Knockback', max: 100, price: 375, color: 0xff3344, css: '#ff3344', push: { every: 3, r: 2.8, f: 7, dmg: 0 } },
  { name: 'KNOCKBACK SHIELD II', kind: 'Knockback', max: 120, price: 610, color: 0xff3344, css: '#ff3344', push: { every: 1.8, r: 3.4, f: 10, dmg: 1 } },
  { name: 'FLAME AURA SHIELD I', kind: 'Flame Aura', max: 140, price: 1000, color: 0xffa020, css: '#ffa020', push: { every: 1.8, r: 3.4, f: 10, dmg: 1 }, burn: { r: 3.0, dps: 2 } },
  { name: 'FLAME AURA SHIELD II', kind: 'Flame Aura', max: 170, price: 1585, color: 0xffa020, css: '#ffa020', push: { every: 1.4, r: 3.8, f: 12, dmg: 2 }, burn: { r: 3.8, dps: 4 } },
  // p30: SPIKE SHIELD continues the line — more shield, keeps the aura, and every hit taken fires spikes at nearby slimes
  { name: 'SPIKE SHIELD', kind: 'Spike', max: 210, price: 2400, color: 0xc9d3df, css: '#c9d3df', push: { every: 1.4, r: 3.8, f: 12, dmg: 2 }, burn: { r: 3.8, dps: 4 }, spikes: { n: 12, r: 7.5, spd: 19, cd: 0.3 } },
];
// p30: run-only between-waves upgrades (coins)
const RUN_UPG = {
  mshield: { name: 'MOUNT SHIELD', tiers: [{ max: 60, price: 300 }, { max: 100, price: 650 }, { max: 150, price: 1200 }] },
  xp: { name: 'XP BOOST', tiers: [{ mult: 1.25, price: 150 }, { mult: 1.5, price: 350 }, { mult: 2, price: 800 }] },
  pet: { name: 'PET TRAINING', tiers: [{ range: 12, spd: 1.3, price: 120 }, { range: 15, spd: 1.6, price: 280 }, { range: 18, spd: 2.0, price: 600 }] },
};
const runT = (k) => (state.run && state.run[k]) || 0;
const xpOrbVal = () => (runT('xp') ? RUN_UPG.xp.tiers[runT('xp') - 1].mult : 1);
const petUpg = () => (runT('pet') ? RUN_UPG.pet.tiers[runT('pet') - 1] : null);
const mountShieldMax = () => (runT('mshield') ? RUN_UPG.mshield.tiers[runT('mshield') - 1].max : 0);
const SKINS = {
  none: { name: 'DEFAULT', css: 'linear-gradient(135deg,#777,#333)' },
  matteblack: { name: 'MATTE BLACK', css: 'linear-gradient(135deg,#3a3a3a,#0a0a0a)' },
  camo: { name: 'CAMO GREEN', css: 'repeating-linear-gradient(45deg,#4d6b2e 0 6px,#2f4419 6px 11px,#7a8f4a 11px 15px)' },
  woodland: { name: 'WOODLAND', css: 'repeating-linear-gradient(30deg,#2b3d14 0 8px,#5a4a28 8px 14px,#1a1a12 14px 18px)' },
  desert: { name: 'DESERT', css: 'repeating-linear-gradient(25deg,#e6c98a 0 8px,#c4a15a 8px 14px,#a9844a 14px 18px)' },
  urban: { name: 'URBAN', css: 'repeating-linear-gradient(40deg,#6a6e74 0 8px,#3d4148 8px 14px,#c5c8ce 14px 18px)' },
  tiger: { name: 'TIGER', css: 'repeating-linear-gradient(-32deg,#e08920 0 7px,#1a1208 7px 11px,#c45a12 11px 16px)' },
  digital: { name: 'DIGITAL', css: 'repeating-linear-gradient(90deg,#4d5c4a 0 6px,#2a3328 6px 12px,#8a9a7a 12px 18px)' },
  arctic: { name: 'ARCTIC', css: 'repeating-linear-gradient(20deg,#f4f7fb 0 8px,#c5d0dc 8px 14px,#9aafc0 14px 18px)' },
  crimson: { name: 'CRIMSON', css: 'linear-gradient(135deg,#ff4d5a,#6a0610)' },
  cobalt: { name: 'COBALT', css: 'linear-gradient(135deg,#6aa8ff,#1230a0)' },
  emerald: { name: 'EMERALD', css: 'linear-gradient(135deg,#5dff9b,#0a5a2a)' },
  violet: { name: 'VIOLET', css: 'linear-gradient(135deg,#d4a0ff,#4a0a88)' },
  neon: { name: 'NEON PINK', css: 'linear-gradient(135deg,#ff9ae6,#ff1aa8)' },
  chrome: { name: 'CHROME', css: 'linear-gradient(135deg,#fff,#9aa6b2 50%,#eef3f8)' },
  christmas: { name: 'CHRISTMAS', css: 'repeating-linear-gradient(135deg,#c41e3a 0 8px,#f4f0e6 8px 16px,#1f8a3b 16px 24px,#f4f0e6 24px 32px)' },
  gold: { name: 'GOLD', css: 'linear-gradient(135deg,#fff2a8,#ffc83d 45%,#a8741a)' },
  galaxy: { name: 'GALAXY', css: 'radial-gradient(circle at 30% 30%,#ff8af0,#6a2bd8 40%,#0b0628 80%)' },
  // p25: plain solid colors
  solidred: { name: 'RED', css: '#e0202a' },
  solidorange: { name: 'ORANGE', css: '#ff8a1a' },
  solidyellow: { name: 'YELLOW', css: '#ffd21f' },
  solidlime: { name: 'LIME', css: '#8ee020' },
  solidteal: { name: 'TEAL', css: '#12a89a' },
  solidsky: { name: 'SKY BLUE', css: '#5cc8ff' },
  solidnavy: { name: 'NAVY', css: '#1b2a6b' },
  solidpurple: { name: 'PURPLE', css: '#8a3fd6' },
  solidpink: { name: 'PINK', css: '#ff8ac4' },
  solidwhite: { name: 'WHITE', css: '#f4f4f4' },
  solidblack: { name: 'BLACK', css: '#050505' },
  solidgray: { name: 'GRAY', css: '#8a8f96' },
  solidgoldtan: { name: 'GOLD-TAN', css: '#c9a35a' },
  // p25: animal prints in natural colors
  zebra: { name: 'ZEBRA', css: 'repeating-linear-gradient(100deg,#f6f6f4 0 7px,#111 7px 11px,#f6f6f4 11px 15px,#1a1a1a 15px 18px)' },
  cow: { name: 'COW', css: 'radial-gradient(ellipse at 30% 35%,#141414 0 22%,transparent 23%),radial-gradient(ellipse at 75% 70%,#141414 0 26%,transparent 27%),#f7f7f5' },
  cheetah: { name: 'CHEETAH', css: 'radial-gradient(circle at 25% 30%,#111 0 9%,transparent 10%),radial-gradient(circle at 70% 55%,#111 0 8%,transparent 9%),radial-gradient(circle at 45% 85%,#111 0 9%,transparent 10%),#d9a441' },
  // p25: animated skins
  kaleido: { name: 'KALEIDOSCOPE', css: 'conic-gradient(from 0deg,#ff3d8a,#ffd23d,#3dffb0,#3da0ff,#b03dff,#ff3d8a)' },
  snowfall: { name: 'SNOWFALL', css: 'radial-gradient(circle at 30% 30%,#fff 0 6%,transparent 7%),radial-gradient(circle at 70% 60%,#fff 0 5%,transparent 6%),radial-gradient(circle at 45% 85%,#fff 0 6%,transparent 7%),linear-gradient(160deg,#bfe6ff,#5aa6e0)' },
};
const LS = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
};
// p18: Guardian costumes (Shop → COSTUMES; picker on character select). Persisted in tamakiCostumes {owned, equipped}.
const COSTUMES = [
  { id: 'anko:classic', char: 'anko', name: 'CLASSIC', file: 'models/anko.glb', price: 0, c: '#a455ff' },
  { id: 'anko:noir', char: 'anko', name: 'NOIR', file: 'models/anko_noir.glb', price: 400, c: '#2a2a3a' },
  { id: 'anko:valentine', char: 'anko', name: 'VALENTINE', file: 'models/anko_valentine.glb', price: 400, c: '#d0283c' },
  { id: 'loftie:classic', char: 'loftie', name: 'CLASSIC', file: 'models/loftie.glb', price: 0, c: '#3ee6c4' },
  { id: 'loftie:santa', char: 'loftie', name: 'SANTA', file: 'models/loftie_santa.glb', price: 400, c: '#d0283c' },
  { id: 'yumi:classic', char: 'yumi', name: 'CLASSIC', file: 'models/yumi.glb', price: 0, c: '#ff8fd0' },
  { id: 'yumi:santa', char: 'yumi', name: 'SANTA', file: 'models/yumi_santa.glb', price: 400, c: '#d0283c' },
];
const COST_CHARS = [...new Set(COSTUMES.map((c) => c.char))]; // any character with a costume entry gets the picker + shop listing
const COST_BY_ID = Object.fromEntries(COSTUMES.map((c) => [c.id, c]));
function loadCostumes() {
  const d = LS.get('tamakiCostumes', {}) || {};
  const owned = Array.isArray(d.owned) ? d.owned.filter((id) => COST_BY_ID[id]) : [];
  const equipped = {};
  for (const [ch, id] of Object.entries(d.equipped || {})) if (COST_BY_ID[id] && COST_BY_ID[id].char === ch && (owned.includes(id) || !COST_BY_ID[id].price)) equipped[ch] = id;
  return { owned, equipped };
}
const costData = loadCostumes();
function saveCostumes() { LS.set('tamakiCostumes', costData); }
const costOwned = (id) => !COST_BY_ID[id].price || costData.owned.includes(id);
const costEquipped = (ch) => costData.equipped[ch] || COSTUMES.find((c) => c.char === ch && !c.price).id;
for (const ch of COST_CHARS) CHAR_DEFS[ch].file = COST_BY_ID[costEquipped(ch)].file;
const costPrep = {};
let costBusy = false;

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
  // Slime Ball
  ['vb_win', 'FIRST SET', 'Win your first Slime Ball match', 'volley'],
  ['vb_10pts', 'POINT MACHINE', 'Score 10 points in one Slime Ball match', 'volley'],
  ['vb_5spikes', 'SPIKE PARTY', 'Land 5 spikes in one Slime Ball match', 'volley'],
  ['vb_shutout', 'BAGEL', 'Win a Slime Ball match 11–0', 'volley'],
  ['vb_wins10', 'COURT KING', 'Win 10 Slime Ball matches', 'volley'],
  ['vb_super', 'SUPER SLIME', 'Reach Super Slime rank in Slime Ball', 'volley'],
  ['vb_ace', 'ACE', 'Serve an ace in Slime Ball', 'volley'],
  ['vb_deuce', 'DEUCE', 'Win a Slime Ball deuce game', 'volley'],
  ['vb_slayer', 'BALL SLAYER', 'Reach Slime Slayer rank in Slime Ball', 'volley'],
  ['vb_assist5', 'SETTER', 'Get 5 assists in one Slime Ball match', 'volley'],
  ['vb_pts50', 'SCOREBOARD', 'Score 50 career Slime Ball points', 'volley'],
  ['vb_streak3', 'ON A ROLL', 'Win 3 Slime Ball matches in a row', 'volley'],
  // Arena
  ['ar_win', 'FIRST CROWN', 'Win your first Arena match', 'arena'],
  ['ar_double', 'DOUBLE KILL', 'Get 2 Arena eliminations within 4 seconds', 'arena'],
  ['ar_triple', 'TRIPLE KILL', 'Get 3 Arena eliminations within 4 seconds', 'arena'],
  ['ar_streak5', 'ON FIRE', 'Get a 5-kill streak in Arena', 'arena'],
  ['ar_pistol', 'PISTOL ONLY', 'Win an Arena match using only pistols', 'arena'],
  ['ar_gun25', 'GUN SPECIALIST', 'Get 25 Arena kills with one gun', 'arena'],
  ['ar_slayer', 'ARENA SLAYER', 'Reach Slime Slayer rank in Arena', 'arena'],
  ['ar_kd2', 'CLINICAL', 'Finish an Arena match with at least 4 kills and a K/D of 2.0+', 'arena'],
  ['ar_first', 'OPENER', 'Get your first Arena elimination', 'arena'],
  ['ar_wins10', 'ARENA VET', 'Win 10 Arena matches', 'arena'],
  ['ar_10k', 'RAMPAGE', 'Get 10 kills in one Arena match', 'arena'],
  ['ar_flawless', 'UNTOUCHABLE', 'Win an Arena match without dying', 'arena'],
];
const achData = LS.get('tamakiAch', {});
const toastQ = [];
let arenaEndWait = 0;
function endScreenUp() {
  const o = $('over');
  return performance.now() < arenaEndWait || (o && o.classList.contains('ao') && !o.classList.contains('hidden')) || (typeof VB !== 'undefined' && VB && VB.active && state.phase === 'over');
}
function toast(html) {
  toastQ.push(html);
  if (toastQ.length === 1) setTimeout(showToast, 60);
}
function showToast() {
  const el = $('toast'); if (!el || !toastQ.length) return;
  if (endScreenUp()) { setTimeout(showToast, 500); return; } // p11: never cover the Slime Ball / Arena end screens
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
  const d = WEAPON_DEFS[id], o = Object.assign({}, d, { laser: 0, gl: 0, burn: 0, pierce: 0 });
  const owned = (state.upg && state.upg[id]) || [];
  (UPGRADES[id] || []).forEach(([, fx], i) => {
    if (!owned[i]) return;
    for (const k in fx) {
      const v = fx[k];
      if (k === 'mag' || k === 'pellets') o[k] = v;
      else if (k === 'splashSet') o.splash = v;
      else if (k === 'laser') { o.laser = 1; o.range *= 1.25; o.spread *= 0.8; }
      else if (k === 'gl' || k === 'burn' || k === 'pierce') o[k] = 1;
      else o[k] *= v;
    }
  });
  return o;
}
// ---- accuracy / recoil model (the same code path is used by the player and by Arena bots) ----
// cone (radians, half-angle) = gun base spread (grip/laser already folded in by ws()) + bloom + moving penalty.
// bloom grows per shot by recoil*0.08 up to a class cap, holds briefly, then recovers. Foregrip scales recoil AND spread,
// so it lowers the base cone, the bloom growth, the bloom cap and the moving penalty together.
const BLOOM_K = { pistol: 1, smg: 1, rifle: 1, shotgun: 0.5, sniper: 1, explosive: 0.5, lmg: 0.85, exp: 0.5 };
const MOVE_SPREAD = { pistol: 0.014, smg: 0.02, rifle: 0.02, shotgun: 0, sniper: 0.1, explosive: 0.012, lmg: 0.03, exp: 0.01 };
const SPREAD_SCALE = { pistol: 1.3, smg: 1.5, rifle: 1.5, shotgun: 1, sniper: 1, explosive: 1, lmg: 1.4, exp: 1.2 }; // base cone multiplier (so bullets can actually miss at range)
const TRACER_LEN = { pistol: 1.0, smg: 1.25, rifle: 1.6, shotgun: 0.8, sniper: 3.4, explosive: 1.0, lmg: 1.8, exp: 1.5 };
const TRACER_W = { pistol: 0.085, smg: 0.085, rifle: 0.1, shotgun: 0.065, sniper: 0.15, explosive: 0.08, lmg: 0.11, exp: 0.1 };
const FLASH_SIZE = { pistol: 0.55, smg: 0.7, rifle: 0.85, shotgun: 1.25, sniper: 1.35, explosive: 1.1, lmg: 1.0, exp: 0.9 };
function bloomAdd(w, cls) { return w.recoil * 0.08 * (BLOOM_K[cls] != null ? BLOOM_K[cls] : 1); }
function bloomCap(w, cls) { return (0.03 + w.recoil * 0.26) * (BLOOM_K[cls] != null ? BLOOM_K[cls] : 1); }
function coneOf(id, w, bloomV, mv) {
  const base = WEAPON_DEFS[id], k = base.spread > 0 ? w.spread / base.spread : 1;
  return w.spread * (SPREAD_SCALE[AMMO_CLASS[id]] || 1) + bloomV + (mv ? (MOVE_SPREAD[AMMO_CLASS[id]] || 0) * k : 0);
}
// uniform point inside the cone disc; vertical is squashed a little (targets are all at similar height)
function scatterDir(dir, right, up, cone) {
  if (cone <= 0) return dir;
  const r = cone * Math.sqrt(Math.random()), a = Math.random() * 6.2832;
  dir.addScaledVector(right, Math.cos(a) * r).addScaledVector(up, Math.sin(a) * r * 0.6);
  return dir.normalize();
}
const _Y = new THREE.Vector3(0, 1, 0), _bd = new THREE.Vector3(), _rt = new THREE.Vector3(), _upv = new THREE.Vector3(), _dir = new THREE.Vector3(), _mz = new THREE.Vector3();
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
  // Black Ink Slime: the blue slime model, recolored glossy black at runtime (no new model file)
  // p37: armed humanoids built from the Zorg / Lord C models (no slime proto)
  zgun:   { h: 1.7, hp: (w) => 10 + Math.floor(w * 2.3), spd: 3.2, spdW: 0.05, gold: [18, 26], score: 45, shadow: 1.25, sc: 1, atk: 0, color: 0xff5a4a, face: 0 },
  reaper: { h: 1.7, hp: (w) => 1800 + 220 * w, spd: 2.5, spdW: 0.01, gold: [50, 60], score: 1500, shadow: 2.1, sc: 1.5, atk: 0, color: 0xa01030, face: 0 },
  ink:    { h: 1.30, hp: (w) => 4 + Math.floor(w * 0.8), spd: 1.5, spdW: 0.12, gold: [8, 12], score: 22, shadow: 1.35, sc: 0.95, atk: 0, color: 0x3a2a66, face: 0 },
};
const SLIME_IDS = Object.keys(SLIME_FILES);
const ALIVE_CAP = 28;
const RANGED = { green: 1, pink: 1, white: 1, ink: 1 };
const INK_WIND = 0.6; // wind-up tell before an ink spit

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
const hemi = new THREE.HemisphereLight(0xffffff, 0x6b7d5a, 2.2);
scene.add(hemi);
const mapRoot = new THREE.Group(); scene.add(mapRoot);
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
  shots: 0, kills: 0, coins: 0, char: resolveChar(Q.get('char') || 'anko'),
  slots: ['m9'], equipped: 'm9', ammo: {}, upg: {}, shopT: 0, pending: null, shield: 0, shieldMax: 0, hitT: 99, emoting: false,
  boost: {}, shStep: -1, waveBonus: 0, run: { mshield: 0, xp: 0, pet: 0 }, mShield: 0,
  charmT: 0, charmFrom: null, charmImmune: 0, sleepT: 0, statusImmune: 0,
  mode: (Q.has('spectate') || Q.has('arena') || Q.get('mode') === 'arena') ? 'arena' : (Q.get('mode') === 'volley' || Q.has('volley')) ? 'volley' : 'wave',
  spectate: Q.has('spectate'), downT: 0, arenaT: 0,
  xp: 0, level: 1,
  poisonT: 0, poisonTick: 0, freezeT: 0, chill: [], fireT: 0,
};
function resetAmmo() {
  state.ammo = {};
  for (const id of WPN_ORDER) {
    const d = WEAPON_DEFS[id];
    state.ammo[id] = { mag: d.mag, reserve: d.infinite ? Infinity : 0 };
  }
  state.ammo.m9.reserve = WEAPON_DEFS.m9.startReserve;
}
resetAmmo();
window.__game = state;
let VB = null; // Slime Ball mode controller
let STG = null; // Stage (club) scene controller

const charCache = {}; // id -> {gltf, model, mixer, actions, hand, ready}
const weaponMeshes = {};
const slimeProto = {}, reinProto = {};
// Reindeer slime material: body is re-colored to the slime type's color (keeps lighting + texture shading); eyes, nose and highlights stay original
function reindeerMat(mat, kind) {
  const m = mat.clone(), tint = new THREE.Color((SLIME[kind] || SLIME.blue).color);
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uTint = { value: tint }; // per-material uniform, one shared shader program for every slime type
    sh.fragmentShader = 'uniform vec3 uTint;\n' + sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
    { vec3 c0 = diffuseColor.rgb; float mx = max(c0.r, max(c0.g, c0.b)), mn = min(c0.r, min(c0.g, c0.b)); float sat = (mx - mn) / max(mx, 0.001); float lum = dot(c0, vec3(0.299, 0.587, 0.114));
      float nose = step(c0.g, c0.r * 0.12) * step(c0.b, c0.r * 0.12) * step(0.4, c0.r);
      float keep = max(1.0 - smoothstep(0.12, 0.34, sat), nose);
      diffuseColor.rgb = mix(uTint * (0.4 + 1.25 * lum), c0, keep); }`);
  };
  m.customProgramCacheKey = () => 'reindeerTint';
  return m;
}
const slimeSize = {};
let player, weaponHold, curChar = null, curLoco = null;
const enemies = [], bullets = [], eBullets = [], coins = [], sparks = [], drops = [];

function stripRoot(clip) {
  for (const t of clip.tracks) if (/Hips\.position$/.test(t.name)) {
    for (let i = 0; i < t.values.length; i += 3) { t.values[i] = t.values[0]; t.values[i + 2] = t.values[2]; }
  }
  return clip;
}
// Keep dancers above the floor: after every mixer update, find the lowest skeleton joint and lift the model
// so it never goes below the ground (Commander's breakdance used to sink into the street).
function addFloorGuard(ch, danceClip) {
  const bones = []; ch.model.traverse((o) => { if (o.isBone) bones.push(o); });
  const act = ch.actions[danceClip], base = ch.model.position.y, v = new THREE.Vector3();
  const pad = (CHAR_DEFS[ch.id] && CHAR_DEFS[ch.id].pad) || 0; // per-model extra clearance (boots / armor that hang below the joints)
  const upd = ch.mixer.update.bind(ch.mixer);
  ch.floorLift = 0;
  ch.mixer.update = (dt) => {
    upd(dt);
    let target = 0;
    if (act && act.isScheduled() && act.getEffectiveWeight() > 0.02) {
      const par = ch.model.parent;
      ch.model.position.y = base;
      ch.model.updateMatrixWorld(true);
      const floor = par ? par.getWorldPosition(v).y : 0;
      let minY = 1e9;
      for (const b of bones) { b.getWorldPosition(v); if (v.y < minY) minY = v.y; }
      // joints sit ~4cm above the skin; keep every joint at least that high so the body is fully visible
      target = Math.max(0, floor + 0.065 + pad - minY);
    }
    // snap up instantly (never show a sunken body), ease back down when the clip stops needing it
    if (target >= ch.floorLift) ch.floorLift = target; else { ch.floorLift += (target - ch.floorLift) * Math.min(1, 12 * dt); if (ch.floorLift < 0.002) ch.floorLift = 0; }
    ch.model.position.y = base + ch.floorLift;
  };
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
  const s = 1.7 * ((CHAR_DEFS[id] && CHAR_DEFS[id].scale) || 1) / h;
  model.scale.multiplyScalar(s);
  model.position.y -= box.min.y * s;
  if (idle) idle.stop();
  mixer.stopAllAction();
  const out = { gltf, model, mixer, actions, hand, id, baseY: model.position.y };
  const dance = CHAR_DEFS[id] && CHAR_DEFS[id].dance;
  if (dance && actions[dance]) addFloorGuard(out, dance);
  return out;
}
function danceName(id) { return CHAR_DEFS[id].dance; }
function playAction(ch, name, fade = 0.18, once = false, slot) {
  const a = ch.actions[name] || ch.actions.Idle_9;
  if (!a) return;
  if (slot) {
    if (slot.loco === a) return;
    a.reset().setEffectiveWeight(1).fadeIn(fade);
    if (once) { a.setLoop(THREE.LoopOnce, 1); a.clampWhenFinished = true; }
    else { a.setLoop(THREE.LoopRepeat); a.clampWhenFinished = false; }
    a.play();
    if (slot.loco && slot.loco !== a) slot.loco.fadeOut(fade);
    slot.loco = a;
    return;
  }
  if (curLoco === a && ch === curChar) return;
  a.reset().setEffectiveWeight(1).fadeIn(fade);
  if (once) { a.setLoop(THREE.LoopOnce, 1); a.clampWhenFinished = true; }
  else { a.setLoop(THREE.LoopRepeat); a.clampWhenFinished = false; }
  a.play();
  if (curLoco && curLoco !== a) curLoco.fadeOut(fade);
  curLoco = a;
}
const spin = { yaw: 0.45, vel: 0, drag: null, lx: 0, lt: 0, dance: true, off: 0, offOn: false };
function setPreviewAnim(dance) {
  spin.dance = dance;
  const a = $('cm-idle'), b = $('cm-dance'); if (a) a.classList.toggle('on', !dance); if (b) b.classList.toggle('on', dance);
  if (curChar && state.phase === 'ready' && curScreen === 'start') playAction(curChar, dance ? danceName(state.char) : 'Idle_9', 0.25);
}
function startViewOffset(on) { // slide the 3D view so the character sits in the clear area left of the glass panel
  const W = innerWidth, H = innerHeight;
  if (on) {
    const pn = $('cpanel'); const pl = pn ? pn.getBoundingClientRect().left : W * 0.45;
    const cx = Math.max(60, pl / 2); spin.off = W / 2 - cx;
    camera.setViewOffset(W, H, spin.off, 0, W, H); spin.offOn = true;
  } else if (spin.offOn) { camera.clearViewOffset(); spin.offOn = false; }
}
function setCharacter(id, dancing) {
  id = resolveChar(id);
  if (!charCache[id]) id = 'anko';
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
  curChar.model.rotation.y = 0;
  const cn = $('cname'); if (cn) cn.textContent = CHAR_DEFS[id].name; const cd2 = $('cdance'); if (cd2) cd2.textContent = '♪ ' + String(CHAR_DEFS[id].dance).replace(/_/g, ' ');
  $('hplbl').textContent = CHAR_DEFS[id].name;
  $('badge').textContent = CHAR_DEFS[id].name[0];
  document.documentElement.style.setProperty('--cc', CHAR_COLOR[id] || '#3ddc84');
  document.querySelectorAll('#chars button').forEach((b) => b.classList.toggle('on', b.dataset.char === id));
  renderCostPick();
  if (state.mode === 'volley' && VB && VB.previewLineup) refreshStartScreen();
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
const skinTime = { value: 0 };
function blobCamo(g, bg, cols, n) {
  g.fillStyle = bg; g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < n; i++) { g.fillStyle = cols[i % cols.length]; g.beginPath(); g.ellipse(Math.random() * 128, Math.random() * 128, 6 + Math.random() * 16, 4 + Math.random() * 10, Math.random() * 3, 0, 7); g.fill(); }
}
function animSkinMat(kind, metal, rough) {
  const m = new THREE.MeshStandardMaterial({ envMap: envTex, side: THREE.DoubleSide, metalness: metal, roughness: rough, color: 0xffffff, emissive: 0x000000 });
  m.customProgramCacheKey = () => 'skin-' + kind;
  m.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = skinTime;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vSkinP;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvSkinP = position;');
    const fn = kind === 'galaxy' ? GALAXY_GLSL : kind === 'kaleido' ? KALEIDO_GLSL : kind === 'snowfall' ? SNOW_GLSL : XMAS_GLSL;
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uTime;\nvarying vec3 vSkinP;\nvec3 skinEmi;\n' + fn)
      .replace('#include <color_fragment>', '#include <color_fragment>\nskinPaint(diffuseColor);')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += skinEmi;');
  };
  return m;
}
// cheap procedural galaxy: nebula + twinkling stars + a few drifting/orbiting planets (some with rings)
const GALAXY_GLSL = `
float skH(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void skinPaint(inout vec4 dc){
  vec3 p = vSkinP;
  vec2 uv = p.xy * 8.0 + vec2(p.z, -p.z) * 2.6;
  float n1 = sin(uv.x * 2.1 + uTime * 0.16) * sin(uv.y * 1.8 - uTime * 0.09);
  float n2 = 0.5 + 0.5 * sin(uv.x * 3.4 - uTime * 0.05 + n1 * 1.4);
  vec3 col = mix(vec3(0.015, 0.01, 0.07), vec3(0.16, 0.04, 0.38), n2);
  col = mix(col, vec3(0.55, 0.12, 0.5), smoothstep(0.7, 1.0, n2) * 0.7);
  col = mix(col, vec3(0.08, 0.12, 0.4), 0.16 * (0.5 + 0.5 * sin(uv.y * 2.0 + uTime * 0.12)));
  vec2 sg = floor(uv * 30.0);
  vec2 sf = fract(uv * 30.0) - 0.5;
  float sh = skH(sg);
  float star = smoothstep(0.16, 0.0, length(sf) - 0.04 * sh) * step(0.86, sh);
  float tw = 0.35 + 0.65 * sin(uTime * (1.8 + sh * 5.0) + sh * 20.0);
  float gleam = star * tw;
  col += gleam * vec3(1.0, 0.95, 1.0);
  vec2 sg2 = floor(uv * 17.0 + 4.2);
  float sh2 = skH(sg2);
  float star2 = smoothstep(0.14, 0.0, length(fract(uv * 17.0) - 0.5) - 0.02) * step(0.93, sh2);
  col += star2 * (0.4 + 0.6 * sin(uTime * 2.4 + sh2 * 15.0)) * vec3(0.7, 0.85, 1.0);
  skinEmi = gleam * 0.9 * vec3(1.0, 0.9, 1.0) + star2 * 0.35 * vec3(0.6, 0.8, 1.0);
  // three small planets, two with rings, slowly orbiting
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float ang = uTime * (0.12 + fi * 0.05) + fi * 2.2;
    vec2 c = vec2(sin(fi * 2.7), cos(fi * 1.9)) * 1.15 + vec2(cos(ang), sin(ang * 0.85)) * (1.05 + fi * 0.28);
    vec2 d = uv - c;
    float pr = 0.18 + fi * 0.05;
    float dist = length(d);
    vec3 pcol = i == 0 ? vec3(0.45, 0.62, 1.0) : (i == 1 ? vec3(0.95, 0.62, 0.32) : vec3(0.45, 0.95, 0.7));
    float body = smoothstep(pr, pr - 0.02, dist);
    float lit = 0.35 + 0.65 * clamp(dot(normalize(d + 0.0001), vec2(-0.45, 0.6)), 0.0, 1.0);
    col = mix(col, pcol * lit, body);
    if (i != 1) {
      float rd = abs(length(d * vec2(1.0, 2.3)) - pr * 1.65);
      float ring = smoothstep(0.02, 0.0, rd) * (1.0 - body);
      col = mix(col, pcol * 1.25, ring * 0.9);
      skinEmi += ring * pcol * 0.15;
    }
  }
  dc.rgb = col;
}`;
const XMAS_GLSL = `
float skH(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void skinPaint(inout vec4 dc){
  vec3 p = vSkinP;
  float stripe = sin((p.x + p.y * 0.6 + p.z * 0.35) * 14.0);
  vec3 red = vec3(0.72, 0.07, 0.1);
  vec3 green = vec3(0.06, 0.42, 0.16);
  vec3 cream = vec3(0.93, 0.9, 0.84);
  vec3 col = mix(red, cream, smoothstep(-0.25, 0.25, stripe));
  col = mix(col, green, smoothstep(0.55, 0.82, abs(stripe)) * 0.55);
  // snow frost sparkle on the surface
  float frost = pow(skH(p.xy * 18.0 + p.z), 3.0);
  col = mix(col, vec3(0.88, 0.94, 1.0), frost * 0.18);
  skinEmi = vec3(frost * 0.08);
  // glowing string lights (tiny colored bulbs that twinkle)
  vec3 cell = floor(p * 5.2);
  float h = skH(cell.xy + cell.z * 1.7);
  if (h > 0.62) {
    vec3 f = fract(p * 5.2) - 0.5;
    float d = length(f);
    float bulb = smoothstep(0.3, 0.08, d);
    vec3 lcol = h < 0.78 ? vec3(1.0, 0.18, 0.12) : h < 0.86 ? vec3(0.2, 1.0, 0.3) : h < 0.93 ? vec3(1.0, 0.85, 0.15) : vec3(0.35, 0.6, 1.0);
    float tw = 0.4 + 0.6 * sin(uTime * (2.5 + h * 3.0) + h * 40.0);
    col = mix(col, lcol * (0.8 + tw * 0.6), bulb);
    skinEmi += lcol * bulb * tw * 2.0;
  }
  dc.rgb = col;
}`;
// p25: animated kaleidoscope - mirrored wedge pattern with slowly shifting colors
const KALEIDO_GLSL = `
vec3 kPal(float t){ return 0.55 + 0.45 * cos(6.28318 * (t + vec3(0.0, 0.33, 0.67))); }
void skinPaint(inout vec4 dc){
  vec3 p = vSkinP;
  vec2 uv = p.xy * 7.0 + vec2(p.z, -p.z) * 2.2;
  float a = atan(uv.y, uv.x) + uTime * 0.12;
  float r = length(uv);
  float seg = 6.28318 / 8.0;
  a = mod(a, seg); a = abs(a - seg * 0.5); // mirror into 8 wedges
  vec2 q = vec2(cos(a), sin(a)) * r;
  float w1 = sin(q.x * 5.0 + uTime * 0.7) * sin(q.y * 5.0 - uTime * 0.5);
  float w2 = sin((q.x + q.y) * 7.0 - uTime * 0.9 + r * 2.0);
  float rings = sin(r * 6.0 - uTime * 0.8);
  float t = 0.5 + 0.25 * w1 + 0.15 * w2 + 0.1 * rings + uTime * 0.03;
  vec3 col = kPal(t);
  float edge = smoothstep(0.86, 1.0, abs(w1)) + smoothstep(0.9, 1.0, abs(w2)) * 0.6;
  col = mix(col, vec3(1.0), clamp(edge, 0.0, 1.0) * 0.55);
  col *= 0.85 + 0.15 * rings;
  skinEmi = col * 0.22;
  dc.rgb = col;
}`;
// p25: animated snowfall - gentle falling snowflakes over a frosty icy-blue base
const SNOW_GLSL = `
float snH(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float snowLayer(vec2 uv, float t, float scale, float spd, float seed){
  uv *= scale;
  uv.y += t * spd;
  float acc = 0.0;
  for (int k = 0; k < 2; k++) {
    vec2 id = floor(uv);
    vec2 f = fract(uv) - 0.5;
    float h = snH(id + seed);
    if (h > 0.38) {
      float sway = sin(t * (0.6 + h) + h * 30.0) * 0.18;
      vec2 d = f - vec2((h - 0.5) * 0.6 + sway, (snH(id + seed + 3.1) - 0.5) * 0.5);
      float rad = 0.15 + h * 0.11;
      float flake = smoothstep(rad, rad * 0.35, length(d));
      // small cross arms to suggest a snowflake shape
      float arms = smoothstep(0.035, 0.0, min(abs(d.x), abs(d.y))) * smoothstep(rad * 2.2, rad * 0.8, length(d));
      acc = max(acc, max(flake, arms * 0.8));
    }
    uv = uv * 1.0 + vec2(0.37, 0.61);
  }
  return acc;
}
void skinPaint(inout vec4 dc){
  vec3 p = vSkinP;
  vec2 uv = vec2(p.x + p.z * 0.5, p.y + p.z * 0.25) * 6.0;
  float frost = 0.5 + 0.5 * sin(uv.x * 1.7 + sin(uv.y * 1.3)) * sin(uv.y * 1.5 - uv.x * 0.6);
  vec3 col = mix(vec3(0.2, 0.46, 0.8), vec3(0.5, 0.74, 0.96), frost);
  float sparkle = pow(snH(floor(uv * 14.0)), 12.0) * (0.5 + 0.5 * sin(uTime * 2.0 + snH(floor(uv * 14.0)) * 40.0));
  col += sparkle * 0.35;
  float s1 = snowLayer(uv, uTime, 1.0, 0.22, 0.0);
  float s2 = snowLayer(uv + 5.3, uTime, 1.7, 0.34, 7.7) * 0.8;
  float snow = max(s1, s2);
  col = mix(col, vec3(1.0), snow);
  skinEmi = vec3(0.05, 0.09, 0.14) + snow * 0.25 + sparkle * 0.2;
  dc.rgb = col;
}`;
function mulb(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const SOLID_SKINS = {
  solidred: { c: 0xe0202a, m: 0.25, r: 0.42 }, solidorange: { c: 0xff8a1a, m: 0.25, r: 0.42 }, solidyellow: { c: 0xffd21f, m: 0.25, r: 0.42 },
  solidlime: { c: 0x8ee020, m: 0.25, r: 0.42 }, solidteal: { c: 0x12a89a, m: 0.3, r: 0.4 }, solidsky: { c: 0x5cc8ff, m: 0.25, r: 0.4 },
  solidnavy: { c: 0x1b2a6b, m: 0.35, r: 0.38 }, solidpurple: { c: 0x8a3fd6, m: 0.3, r: 0.4 }, solidpink: { c: 0xff8ac4, m: 0.25, r: 0.42 },
  solidwhite: { c: 0xf4f4f4, m: 0.15, r: 0.45 }, solidblack: { c: 0x050505, m: 0.4, r: 0.32 }, solidgray: { c: 0x8a8f96, m: 0.35, r: 0.42 },
  solidgoldtan: { c: 0xc9a35a, m: 0.45, r: 0.38 },
};
function skinMat(k) {
  if (SKIN_MATS[k]) return SKIN_MATS[k];
  if (k === 'galaxy') return (SKIN_MATS[k] = animSkinMat('galaxy', 0.28, 0.32));
  if (k === 'christmas') return (SKIN_MATS[k] = animSkinMat('christmas', 0.18, 0.42));
  if (k === 'kaleido') return (SKIN_MATS[k] = animSkinMat('kaleido', 0.25, 0.35));
  if (k === 'snowfall') return (SKIN_MATS[k] = animSkinMat('snowfall', 0.15, 0.4));
  const m = new THREE.MeshStandardMaterial({ envMap: envTex, side: THREE.DoubleSide });
  if (k === 'gold') { m.color.set(0xffc83d); m.metalness = 1; m.roughness = 0.25; m.emissive.set(0x3a2500); }
  else if (k === 'chrome') { m.color.set(0xf4f8fc); m.metalness = 1; m.roughness = 0.1; m.emissive.set(0x1a1d22); }
  else if (k === 'neon') { m.color.set(0xff4fd8); m.metalness = 0.2; m.roughness = 0.35; m.emissive.set(0xff1aa8); m.emissiveIntensity = 0.55; }
  else if (k === 'matteblack') { m.color.set(0x161616); m.metalness = 0.08; m.roughness = 0.88; }
  else if (k === 'crimson') { m.color.set(0x8b0c1e); m.metalness = 0.45; m.roughness = 0.32; m.emissive.set(0x2a0008); }
  else if (k === 'cobalt') { m.color.set(0x1a4dcc); m.metalness = 0.55; m.roughness = 0.28; m.emissive.set(0x041030); }
  else if (k === 'emerald') { m.color.set(0x0c8a4b); m.metalness = 0.5; m.roughness = 0.3; m.emissive.set(0x013018); }
  else if (k === 'violet') { m.color.set(0x5b1fa8); m.metalness = 0.48; m.roughness = 0.3; m.emissive.set(0x1a0540); }
  else if (k === 'camo') {
    m.map = patTex((g) => blobCamo(g, '#4d6b2e', ['#2f4419', '#7a8f4a', '#3b2f1c'], 40));
    m.roughness = 0.9; m.metalness = 0;
  } else if (k === 'woodland') {
    m.map = patTex((g) => blobCamo(g, '#2b3d14', ['#5a4a28', '#1a1a12', '#4a5c28', '#3a2a14'], 48));
    m.roughness = 0.92; m.metalness = 0;
  } else if (k === 'desert') {
    m.map = patTex((g) => blobCamo(g, '#e6c98a', ['#c4a15a', '#a9844a', '#f0e0b8', '#8a6a38'], 44));
    m.roughness = 0.9; m.metalness = 0;
  } else if (k === 'urban') {
    m.map = patTex((g) => blobCamo(g, '#6a6e74', ['#3d4148', '#c5c8ce', '#2a2c30', '#8b9098'], 46));
    m.roughness = 0.88; m.metalness = 0.05;
  } else if (k === 'tiger') {
    m.map = patTex((g) => {
      g.fillStyle = '#e08920'; g.fillRect(0, 0, 128, 128);
      g.strokeStyle = '#1a1208'; g.lineWidth = 5;
      for (let i = -20; i < 40; i++) { g.beginPath(); g.moveTo(i * 8, 0); g.lineTo(i * 8 + 90, 128); g.stroke(); g.lineWidth = 3 + (i * 17) % 5; }
      g.fillStyle = 'rgba(196,90,18,.45)'; for (let i = 0; i < 18; i++) { g.beginPath(); g.ellipse(Math.random() * 128, Math.random() * 128, 8, 4, 0.6, 0, 7); g.fill(); }
    });
    m.roughness = 0.7; m.metalness = 0.05;
  } else if (k === 'digital') {
    m.map = patTex((g) => {
      const cs = ['#4d5c4a', '#2a3328', '#8a9a7a', '#1a1e18', '#6a7a58'];
      for (let y = 0; y < 128; y += 8) for (let x = 0; x < 128; x += 8) { g.fillStyle = cs[(x * 13 + y * 7) % 5]; g.fillRect(x, y, 8, 8); }
    });
    m.roughness = 0.86; m.metalness = 0.04;
  } else if (SOLID_SKINS[k]) {
    const S = SOLID_SKINS[k]; m.color.set(S.c); m.metalness = S.m; m.roughness = S.r;
  } else if (k === 'zebra') {
    m.map = patTex((g) => {
      const R = mulb(7); g.fillStyle = '#f4f4f1'; g.fillRect(0, 0, 128, 128);
      g.fillStyle = '#121212';
      for (let i = 0; i < 9; i++) { // irregular vertical stripes that bend and taper
        const x0 = i * 14.5 + R() * 4, w = 4 + R() * 3.5;
        for (const ox of [-128, 0, 128]) {
          g.beginPath();
          for (let y = -4; y <= 132; y += 8) { const x = x0 + ox + Math.sin(y * 0.07 + i * 1.7) * 3.5 + Math.sin(y * 0.19 + i) * 1.5; if (y === -4) g.moveTo(x, y); else g.lineTo(x, y); }
          for (let y = 132; y >= -4; y -= 8) { const x = x0 + ox + w * (0.7 + 0.3 * Math.sin(y * 0.11 + i)) + Math.sin(y * 0.07 + i * 1.7) * 3.5; g.lineTo(x, y); }
          g.closePath(); g.fill();
        }
      }
    });
    m.roughness = 0.62; m.metalness = 0.04;
  } else if (k === 'cow') {
    m.map = patTex((g) => {
      const R = mulb(11); g.fillStyle = '#f7f7f4'; g.fillRect(0, 0, 128, 128);
      g.fillStyle = '#141414';
      const spots = [[22, 26, 24], [84, 14, 19], [60, 66, 27], [116, 78, 21], [14, 100, 20], [96, 120, 17], [44, 124, 14], [124, 30, 12]];
      for (const [cx, cy, r] of spots) for (const ox of [-128, 0, 128]) for (const oy of [-128, 0, 128]) {
        g.beginPath();
        for (let a = 0; a <= 24; a++) { const t = a / 24 * Math.PI * 2, rr = r * (0.78 + 0.22 * Math.sin(t * 3 + cx) + 0.1 * Math.cos(t * 5 + cy)); const x = cx + ox + Math.cos(t) * rr * 1.15, y = cy + oy + Math.sin(t) * rr * 0.9; if (a === 0) g.moveTo(x, y); else g.lineTo(x, y); }
        g.closePath(); g.fill();
      }
    });
    m.roughness = 0.6; m.metalness = 0.03;
  } else if (k === 'cheetah') {
    m.map = patTex((g) => {
      const R = mulb(5); g.fillStyle = '#d9a441'; g.fillRect(0, 0, 128, 128);
      g.fillStyle = 'rgba(196,138,44,.45)'; for (let i = 0; i < 26; i++) { g.beginPath(); g.ellipse(R() * 128, R() * 128, 8 + R() * 10, 5 + R() * 7, R() * 3, 0, 7); g.fill(); }
      g.fillStyle = '#15100a';
      for (let gy = 0; gy < 8; gy++) for (let gx = 0; gx < 8; gx++) {
        const cx = gx * 16 + 4 + R() * 8, cy = gy * 16 + 4 + R() * 8, r = 2.2 + R() * 1.8;
        for (const ox of [-128, 0, 128]) for (const oy of [-128, 0, 128]) { g.beginPath(); g.ellipse(cx + ox, cy + oy, r * (0.8 + R() * 0.4), r * (0.7 + R() * 0.4), R() * 3, 0, 7); g.fill(); }
      }
    });
    m.roughness = 0.66; m.metalness = 0.03;
  } else if (k === 'arctic') {
    m.map = patTex((g) => blobCamo(g, '#f4f7fb', ['#c5d0dc', '#9aafc0', '#ffffff', '#d8e4ee'], 42));
    m.roughness = 0.7; m.metalness = 0.08;
  }
  return (SKIN_MATS[k] = m);
}
// Old thresholds (used only to grandfather skins already earned under the previous curve)
const OLD_SKIN_KILLS = { camo: 25, neon: 75, chrome: 150, gold: 300, galaxy: 600 };
const SKIN_KILLS = { none: 0, matteblack: 20, camo: 45, woodland: 90, desert: 150, urban: 220, tiger: 300, digital: 400, arctic: 520, crimson: 660, cobalt: 820, emerald: 1000, violet: 1200, neon: 1450, chrome: 1700, christmas: 2000, gold: 2300, galaxy: 2800,
  // p25: new skins slot between the existing thresholds (existing thresholds unchanged)
  solidred: 30, solidorange: 65, solidyellow: 105, solidlime: 170, solidteal: 195, solidsky: 260, solidnavy: 330, solidpurple: 370, solidpink: 440, solidwhite: 480, solidgray: 560, solidblack: 620, solidgoldtan: 760,
  zebra: 720, cow: 900, cheetah: 1100,
  snowfall: 3100, kaleido: 3500 };
function isHoliday() { const d = new Date(); const m = d.getMonth(), day = d.getDate(); return m === 11 || (m === 0 && day <= 7); }
function grantSkin(id, k) {
  if (!skinData.granted) skinData.granted = {};
  const a = skinData.granted[id] || (skinData.granted[id] = []);
  if (!a.includes(k)) { a.push(k); LS.set('tamakiSkins', skinData); }
}
if (!skinData.migratedV5) {
  skinData.granted = skinData.granted || {};
  for (const id of Object.keys(WEAPON_DEFS)) {
    const have = wKills[id] || 0;
    const got = skinData.granted[id] || (skinData.granted[id] = []);
    for (const k in OLD_SKIN_KILLS) if (have >= OLD_SKIN_KILLS[k] && !got.includes(k)) got.push(k);
  }
  skinData.migratedV5 = 1;
  LS.set('tamakiSkins', skinData);
}
if (isHoliday()) { for (const id of Object.keys(WEAPON_DEFS)) grantSkin(id, 'christmas'); }
const skinUnlocked = (id, k) => k === 'none' || (skinData.granted[id] && skinData.granted[id].includes(k)) || (k === 'christmas' && isHoliday()) || (wKills[id] || 0) >= (SKIN_KILLS[k] || 1e9);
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
  const [cRes, wRes, sRes, rdG] = await Promise.all([
    Promise.all(charIds.map((id) => loadP(CHAR_DEFS[id].file))),
    Promise.all(wpnIds.map((id) => loadP(WEAPON_DEFS[id].file))),
    Promise.all(slimeIds.map((id) => loadP(SLIME_FILES[id]))),
    loadP('models/reindeer.glb').catch(() => null),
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
  slimeProto.ink = slimeProto.blue; slimeSize.ink = slimeSize.blue;
  if (rdG) { // Christmas map: one reindeer proto per slime type, sized to that type's slime so hitboxes / animation stay identical
    const rb = new THREE.Box3().setFromObject(rdG.scene), rh = Math.max(rb.getSize(new THREE.Vector3()).y, 0.01);
    for (const id of [...slimeIds, 'ink']) {
      const p = rdG.scene.clone(true), k = slimeSize[id].h * 1.15 / rh;
      p.scale.setScalar(k); p.position.y = -rb.min.y * k;
      p.traverse((o) => { if (!o.isMesh || !o.material) return; o.material.emissive = new THREE.Color(0); o.material.side = THREE.DoubleSide; o.castShadow = o.receiveShadow = false; o.frustumCulled = false; });
      reinProto[id] = p;
    }
  }
  await loadMap(loadP, mapRoot, curMapId());
  applyMapEnv();
  setCharacter(state.char, true);
  weaponHold = weaponMeshes[state.equipped];
  for (const ch of COST_CHARS) costPrep[costEquipped(ch)] = charCache[ch];
  renderThumbs(); renderSlimeIcon(); renderPortraits(); renderCostPick();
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
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    r.setPixelRatio(dpr); r.setSize(192, 96);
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
function renderSlimeIcon() {
  if (!thumbR || !slimeProto.blue) return;
  const { r, sc } = thumbR;
  const prevW = r.domElement.width, prevH = r.domElement.height;
  r.setSize(96, 96, false); r.setClearColor(0x000000, 0);
  const g = slimeProto.blue.clone(true);
  g.position.set(0, 0, 0); g.rotation.set(0, 0.35, 0); sc.add(g); g.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(g), size = box.getSize(new THREE.Vector3()), ctr = box.getCenter(new THREE.Vector3());
  const m = Math.max(size.x, size.y, size.z, 0.2);
  const cam = new THREE.PerspectiveCamera(32, 1, 0.01, 20);
  cam.position.set(ctr.x, ctr.y + m * 0.05, ctr.z + m * 1.7); cam.lookAt(ctr);
  r.render(sc, cam);
  thumbs.slime = r.domElement.toDataURL('image/png');
  sc.remove(g);
  r.setSize(prevW, prevH, false); r.setClearColor(0x3a4554, 1);
}
const portraits = {};
function renderPortraits(entries) {
  entries = entries || Object.keys(CHAR_DEFS).map((id) => [id, charCache[id]]);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const r = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true, powerPreference: 'low-power' });
  r.setPixelRatio(dpr); r.setSize(144, 176);
  r.outputColorSpace = THREE.SRGBColorSpace;
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.15;
  r.setClearColor(0x14101c, 1);
  const sc = new THREE.Scene();
  sc.add(new THREE.HemisphereLight(0xfff6ee, 0x3a3060, 2.2));
  sc.add(new THREE.AmbientLight(0xffffff, 0.55));
  const key = new THREE.DirectionalLight(0xfff6ea, 2.6); key.position.set(1.2, 2.4, 3.4); sc.add(key);
  const fill = new THREE.DirectionalLight(0xb8c8ff, 1.15); fill.position.set(-2.2, 1.0, 2.0); sc.add(fill);
  const rim = new THREE.DirectionalLight(0xffcce8, 0.7); rim.position.set(0.2, 2.5, -2.2); sc.add(rim);
  const cam = new THREE.PerspectiveCamera(28, 144 / 176, 0.05, 20);
  const box = new THREE.Box3(), size = new THREE.Vector3(), ctr = new THREE.Vector3(), look = new THREE.Vector3();
  const lv = new THREE.Vector3(), rv = new THREE.Vector3(), fwd = new THREE.Vector3();
  const faceDir = (g) => {
    let L = null, R = null;
    g.traverse((o) => { if (!o.isBone) return; if (/Left(Arm|Shoulder)$/.test(o.name)) L = o; if (/Right(Arm|Shoulder)$/.test(o.name)) R = o; });
    if (!L || !R) return fwd.set(0, 0, 1);
    L.getWorldPosition(lv); R.getWorldPosition(rv);
    // Mixamo: left→right × up pointed at their back, so flip it (up × right = forward)
    return fwd.subVectors(rv, lv).cross(lv.set(0, 1, 0)).multiplyScalar(-1).normalize();
  };
  for (const [id, cc] of entries) {
    const src = cc && cc.model; if (!src) continue;
    const g = SkeletonUtils.clone(src);
    g.position.set(0, 0, 0); g.rotation.set(0, 0, 0); g.visible = true;
    try {
      const clip = (cc.actions.Idle_9 && cc.actions.Idle_9.getClip()) || (cc.gltf && cc.gltf.animations[0]);
      if (clip) { const mx = new THREE.AnimationMixer(g); const a = mx.clipAction(clip); a.play(); a.paused = true; a.time = Math.min(0.4, clip.duration * 0.2); mx.update(0); }
    } catch (e) {}
    sc.add(g); g.updateMatrixWorld(true);
    box.setFromObject(g); box.getSize(size); box.getCenter(ctr);
    look.set(ctr.x, box.min.y + size.y * 0.76, ctr.z);
    const m = Math.max(size.x, size.y * 0.4, size.z, 0.2);
    const face = faceDir(g);
    if (!Number.isFinite(face.x) || face.lengthSq() < 0.2) face.set(0, 0, 1);
    cam.position.copy(look).addScaledVector(face, m * 2.05);
    cam.position.x += face.z * m * 0.22; cam.position.z -= face.x * m * 0.22; // slight 3/4 turn
    cam.position.y += m * 0.05;
    cam.lookAt(look);
    // lights follow the camera so every face is evenly lit
    const toCam = cam.position.clone().sub(look).normalize();
    key.position.copy(look).addScaledVector(toCam, 3).add(new THREE.Vector3(1.2, 2, 0.4));
    fill.position.copy(look).addScaledVector(toCam, 2).add(new THREE.Vector3(-2, 0.8, 0));
    r.render(sc, cam);
    portraits[id] = r.domElement.toDataURL('image/png');
    sc.remove(g);
  }
  r.dispose();
}
function portraitImg(id, cls) {
  const src = portraits[id];
  return src ? `<img class="${cls || ''}" alt="" src="${src}">` : '';
}
const bubble = new THREE.Mesh(
  new THREE.SphereGeometry(0.95, 16, 12),
  new THREE.MeshBasicMaterial({ color: 0x66ccff, transparent: true, opacity: 0.2, depthWrite: false })
);
bubble.visible = false; scene.add(bubble);


// ======================= BLACK INK SLIME =======================
// Recolor of the blue slime: glossy black body, bright eyes kept readable, violet-blue fresnel rim so it reads on dark ground.
const INK_GLSL_COLOR = `
  {
    float inkLum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
    float inkEye = smoothstep(0.55, 0.8, inkLum);
    diffuseColor.rgb = mix(vec3(0.006, 0.006, 0.010), vec3(0.80, 0.84, 0.95), inkEye);
  }`;
const INK_GLSL_RIM = `
  {
    float inkF = pow(1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0), 2.2);
    totalEmissiveRadiance += vec3(0.16, 0.13, 0.55) * inkF * 0.8;
  }`;
function inkify(mat) {
  mat.customProgramCacheKey = () => 'inkslime';
  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + INK_GLSL_COLOR)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + INK_GLSL_RIM);
  };
  mat.roughness = 0.28; mat.metalness = 0.0;
  mat.metalnessMap = null; mat.roughnessMap = null;
  return mat;
}
// ---- ink blobs (dodgeable projectiles) ----
const inkBlobMat = new THREE.MeshPhongMaterial({ color: 0x07050f, specular: 0x9a86ff, shininess: 110 });
const inkBlobRimMat = new THREE.MeshBasicMaterial({ color: 0x7a52ff, transparent: true, opacity: 0.9, side: THREE.BackSide, depthWrite: false });
const inkBlobGeo = new THREE.SphereGeometry(0.34, 12, 9);
const inkTrailGeo = new THREE.SphereGeometry(0.1, 6, 5);
const inkTrailMat = new THREE.MeshBasicMaterial({ color: 0x2a1a55, transparent: true, opacity: 0.55, depthWrite: false });
// aim point for slime projectiles: the player, or where a moving coaster/slide rider will be when it arrives
const _lead = new THREE.Vector3();
function leadPt(origin, speed) {
  const v = rideVel(); _lead.copy(player.position);
  if (!v) return _lead;
  const t = Math.min(2.5, _lead.distanceTo(origin) / speed);
  return _lead.addScaledVector(v, t * 0.9);
}
function spawnInkBlob(origin, target) {
  const m = new THREE.Mesh(inkBlobGeo, inkBlobMat);
  const rim = new THREE.Mesh(inkBlobGeo, inkBlobRimMat); rim.scale.setScalar(1.16); m.add(rim);
  m.position.copy(origin); scene.add(m);
  const trail = [0, 1].map(() => { const t = new THREE.Mesh(inkTrailGeo, inkTrailMat); t.position.copy(origin); scene.add(t); return t; });
  // aim at where the player is now (no homing) -> strafe to dodge
  const dir = new THREE.Vector3(target.x - origin.x, (target.y || 0) + 0.9 - origin.y, target.z - origin.z).normalize();
  eBullets.push({ mesh: m, v: dir.multiplyScalar(6.2), life: 3.4, ink: { trail, hist: [], t: 0 } });
}
// ---- wind-up tell: pulsing violet ring under the slime ----
const inkTellGeo = new THREE.RingGeometry(0.62, 0.86, 28).rotateX(-Math.PI / 2);
function inkTell(e) {
  if (e.tell) return e.tell;
  const m = new THREE.Mesh(inkTellGeo, new THREE.MeshBasicMaterial({ color: 0x8a4dff, transparent: true, opacity: 0.85, depthWrite: false }));
  m.position.y = 0.04; e.obj.add(m); e.tell = m; return m;
}
// ---- ground ink puddles (death puddle + blob landing) ----
const puddleTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  g.translate(64, 64);
  g.fillStyle = '#07050d';
  g.beginPath();
  for (let i = 0; i <= 26; i++) { const a = (i / 26) * Math.PI * 2, r = 44 + 12 * Math.sin(a * 3 + 1) + 6 * Math.sin(a * 7); const x = Math.cos(a) * r, y = Math.sin(a) * r * 0.9; if (i) g.lineTo(x, y); else g.moveTo(x, y); }
  g.closePath(); g.fill();
  for (let i = 0; i < 7; i++) { const a = i * 0.9 + 0.3, r = 50 + (i % 3) * 6; g.beginPath(); g.arc(Math.cos(a) * r, Math.sin(a) * r * 0.9, 4 + (i % 3) * 2, 0, 6.3); g.fill(); }
  g.strokeStyle = 'rgba(120,80,220,0.55)'; g.lineWidth = 3; g.stroke();
  return new THREE.CanvasTexture(c);
})();
const puddleGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
const puddles = [];
function addInkPuddle(x, z, size = 2.2, life = 5) {
  let p = puddles.find((q) => !q.on);
  if (!p) {
    if (puddles.length >= 10) { p = puddles.reduce((a, b) => (a.life < b.life ? a : b)); }
    else { p = { mesh: new THREE.Mesh(puddleGeo, new THREE.MeshBasicMaterial({ map: puddleTex, transparent: true, depthWrite: false, opacity: 0.9 })) }; scene.add(p.mesh); puddles.push(p); }
  }
  p.on = true; p.life = p.max = life; p.mesh.visible = true; p.mesh.position.set(x, 0.035, z); p.mesh.rotation.y = Math.random() * 6.28; p.mesh.scale.setScalar(size); p.size = size;
}
function tickPuddles(dt) {
  for (const p of puddles) {
    if (!p.on) continue;
    p.life -= dt;
    if (p.life <= 0) { p.on = false; p.mesh.visible = false; continue; }
    const k = p.life / p.max;
    p.mesh.material.opacity = 0.92 * Math.min(1, k * 2.2);
  }
}
// ---- screen ink overlay (canvas, sits under the HUD) ----
const inkCv = $('inkov'), inkCtx = inkCv ? inkCv.getContext('2d') : null;
const inkBlots = [];
const INK_MAX_BLOTS = 5, INK_LIFE = 3.6;
function inkResize() {
  if (!inkCv) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const w = Math.round(innerWidth * dpr), h = Math.round(innerHeight * dpr);
  if (inkCv.width !== w || inkCv.height !== h) { inkCv.width = w; inkCv.height = h; }
}
window.addEventListener('resize', inkResize);
function addInkSplat() {
  if (!inkCv) return;
  inkResize();
  const W = inkCv.width, H = inkCv.height;
  const n = 2;
  for (let k = 0; k < n; k++) {
    if (inkBlots.length >= INK_MAX_BLOTS) { // drop the most faded blotch
      let wi = 0; inkBlots.forEach((b, i) => { if (b.life < inkBlots[wi].life) wi = i; }); inkBlots.splice(wi, 1);
    }
    // keep the middle of the screen (where the player is) mostly clear: blotches land toward the edges / corners
    const side = Math.random();
    let x, y;
    if (side < 0.5) { x = (Math.random() < 0.5 ? 0.04 + Math.random() * 0.22 : 0.74 + Math.random() * 0.22) * W; y = (0.08 + Math.random() * 0.84) * H; }
    else { x = (0.15 + Math.random() * 0.7) * W; y = (Math.random() < 0.5 ? 0.02 + Math.random() * 0.2 : 0.78 + Math.random() * 0.2) * H; }
    const r = H * (0.17 + Math.random() * 0.1);
    const pts = []; const np = 11;
    for (let i = 0; i < np; i++) pts.push(0.72 + Math.random() * 0.5);
    const drips = []; const nd = 2 + ((Math.random() * 3) | 0);
    for (let i = 0; i < nd; i++) drips.push({ dx: (Math.random() - 0.5) * r * 1.3, len: r * (0.8 + Math.random() * 1.8), w: r * (0.08 + Math.random() * 0.08) });
    const drops = [];
    for (let i = 0; i < 4; i++) { const a = Math.random() * 6.28, d = r * (1.1 + Math.random() * 0.7); drops.push({ x: Math.cos(a) * d, y: Math.sin(a) * d, r: r * (0.05 + Math.random() * 0.1) }); }
    inkBlots.push({ x, y, r, pts, drips, drops, life: INK_LIFE, max: INK_LIFE, age: 0 });
  }
  inkCv.style.display = 'block';
}
function clearInkSplat() { inkBlots.length = 0; if (inkCv) { inkCv.style.display = 'none'; inkCtx.clearRect(0, 0, inkCv.width, inkCv.height); } }
function drawInkSplat(dt) {
  if (!inkCv || !inkBlots.length) return;
  const ctx = inkCtx;
  ctx.clearRect(0, 0, inkCv.width, inkCv.height);
  for (let i = inkBlots.length - 1; i >= 0; i--) {
    const b = inkBlots[i]; b.life -= dt; b.age += dt;
    if (b.life <= 0) { inkBlots.splice(i, 1); continue; }
    const fade = Math.min(1, b.life / 1.6);           // hold, then fade over the last 1.6 s
    const grow = Math.min(1, b.age / 0.12);            // quick splat-in
    const a = 0.9 * fade;
    ctx.save(); ctx.translate(b.x, b.y); ctx.scale(grow, grow);
    ctx.fillStyle = `rgba(6,4,12,${a.toFixed(3)})`;
    ctx.beginPath();
    const np = b.pts.length;
    for (let k = 0; k <= np; k++) {
      const ang = (k / np) * Math.PI * 2, rr = b.r * b.pts[k % np];
      const px = Math.cos(ang) * rr, py = Math.sin(ang) * rr * 0.86;
      if (k) ctx.lineTo(px, py); else ctx.moveTo(px, py);
    }
    ctx.closePath(); ctx.fill();
    for (const d of b.drips) { // drip running down
      const len = d.len * Math.min(1, 0.35 + b.age * 0.5);
      ctx.beginPath(); ctx.moveTo(d.dx - d.w, b.r * 0.5); ctx.lineTo(d.dx + d.w, b.r * 0.5); ctx.lineTo(d.dx + d.w * 0.45, b.r * 0.5 + len); ctx.lineTo(d.dx - d.w * 0.45, b.r * 0.5 + len); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.arc(d.dx, b.r * 0.5 + len, d.w * 0.9, 0, 6.3); ctx.fill();
    }
    for (const d of b.drops) { ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.3); ctx.fill(); }
    // faint violet sheen along the rim
    ctx.strokeStyle = `rgba(120,80,220,${(0.35 * fade).toFixed(3)})`; ctx.lineWidth = Math.max(1.5, b.r * 0.035); ctx.stroke();
    ctx.restore();
  }
  if (!inkBlots.length) inkCv.style.display = 'none';
}
function tickInk(dt) {
  tickPuddles(dt);
  if (inkBlots.length && state.phase !== 'pause') drawInkSplat(dt);
}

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
  if (b.ink) { for (const t of b.ink.trail) scene.remove(t); }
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
  if (state.mode === 'arena') {
    for (const f of combatants()) {
      if (!f || f.downT > 0) continue;
      bodyCenter(f, tmpV);
      const d = tmpV.distanceTo(pos);
      if (d > radius + f.r) continue;
      if (blockedBetween(pos.x, pos.z, f.obj.position.x, f.obj.position.z, Math.max(0.9, pos.y))) continue;
      const t = 1 - Math.min(1, d / (radius + f.r));
      const fall = 0.35 + 0.65 * t * t;
      hurtFighter(f, dmg * fall, opts.src, wid);
      n++;
    }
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
function statusActive() { return state.charmT > 0 || state.sleepT > 0 || state.freezeT > 0 || state.poisonT > 0; }
function canApplyStatus() { return !statusActive() && (state.statusImmune || 0) <= 0 && (state.charmImmune || 0) <= 0; }
function setSleepFx(on) {
  const el = $('sleeptint');
  if (el) el.classList.toggle('on', !!on);
  sleepZs.forEach((z) => { z.visible = !!on; });
}
function clearStatuses(silent) {
  const had = statusActive(), wasFrozen = state.freezeT > 0;
  state.charmT = 0; state.charmFrom = null;
  state.sleepT = 0; state.freezeT = 0; state.poisonT = 0;
  setSleepFx(false);
  if (wasFrozen && !silent) { try { burst(tmpV2.set(player.position.x, 0.9, player.position.z), 0xbfeeff, 18, 5); } catch (e) {} }
  if (had && !silent) {
    state.statusImmune = wasFrozen ? 2.4 : 1.15;
    state.charmImmune = state.statusImmune;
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

// ---------- slime powers (wave mode): ice chill/freeze, poison, fire trail + boom, purple leap/split, thunder ----------
function setFreeze(dur = 1.5) {
  if (!canApplyStatus()) return false;
  state.freezeT = dur; state.chill = []; state.charmImmune = 0; state.statusImmune = 0;
  try { AU.chime(); } catch (e) {}
  return true;
}
function addChill() {
  if (!canApplyStatus()) return;
  state.chill.push(4);
  if (state.chill.length >= 3) setFreeze(1.5);
}
function setPoison(dur = 4) {
  if (!canApplyStatus()) return false;
  state.poisonT = dur; state.poisonTick = 0.5; state.charmImmune = 0; state.statusImmune = 0;
  return true;
}
const iceGroup = new THREE.Group();
{
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.05, 1.2), new THREE.MeshPhongMaterial({ color: 0x9fe8ff, emissive: 0x2a7090, specular: 0xffffff, shininess: 90, transparent: true, opacity: 0.5, depthWrite: false }));
  body.position.y = 1.0;
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(body.geometry), new THREE.LineBasicMaterial({ color: 0xe9fbff }));
  edges.position.y = 1.0;
  iceGroup.add(body, edges); iceGroup.visible = false; scene.add(iceGroup);
}
const teleRingGeo = new THREE.RingGeometry(0.9, 1, 40).rotateX(-Math.PI / 2);
const teleDiscGeo = new THREE.CircleGeometry(1, 40).rotateX(-Math.PI / 2);
function makeTele(x, z, r, color) {
  const g = new THREE.Group();
  const rm = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide });
  const dm = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide });
  const disc = new THREE.Mesh(teleDiscGeo, dm);
  g.add(new THREE.Mesh(teleRingGeo, rm), disc);
  g.position.set(x, 0.07, z); g.scale.set(r, 1, r); scene.add(g);
  return { g, disc, rm, dm };
}
function setTele(T, prog, now) {
  const s = Math.max(0.03, Math.min(1, prog));
  T.disc.scale.set(s, 1, s);
  T.rm.opacity = 0.55 + 0.4 * Math.abs(Math.sin(now * 14));
  T.dm.opacity = 0.16 + 0.24 * prog;
}
function killTele(T) { scene.remove(T.g); T.rm.dispose(); T.dm.dispose(); }
const hazards = [];
function addHazard(type, x, z, r, dur, color, o) {
  const h = Object.assign({ type, x, z, r, t: dur, dur }, o || {});
  if (type === 'bolt') {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.34, 14, 8), new THREE.MeshBasicMaterial({ color: 0xfff7b0, transparent: true, opacity: 1, depthWrite: false }));
    b.position.set(x, 7, z); scene.add(b); h.bolt = b;
  } else h.tele = makeTele(x, z, r, color);
  hazards.push(h);
}
const fires = [];
const fireGeo = new THREE.CircleGeometry(0.62, 14).rotateX(-Math.PI / 2);
const fireInGeo = new THREE.CircleGeometry(0.34, 12).rotateX(-Math.PI / 2);
const fireMat = new THREE.MeshBasicMaterial({ color: 0xff5a10, transparent: true, opacity: 0.8, depthWrite: false });
const fireInMat = new THREE.MeshBasicMaterial({ color: 0xffe14a, transparent: true, opacity: 0.95, depthWrite: false });
function addFire(x, z) {
  if (fires.length >= 40) scene.remove(fires.shift().mesh);
  const m = new THREE.Mesh(fireGeo, fireMat);
  const inn = new THREE.Mesh(fireInGeo, fireInMat); inn.position.y = 0.01; m.add(inn);
  m.position.set(x, 0.06, z); scene.add(m);
  fires.push({ mesh: m, life: 3.2, ph: Math.random() * 6 });
}
function clearPowers() {
  for (const h of hazards) { if (h.tele) killTele(h.tele); if (h.bolt) scene.remove(h.bolt); } hazards.length = 0;
  for (const f of fires) scene.remove(f.mesh); fires.length = 0;
  state.chill = []; state.fireT = 0; iceGroup.visible = false;
}
function endLeap(e) { if (e.leap && e.leap.tele) killTele(e.leap.tele); e.leap = null; const o = e.obj; o.position.y = groundAt(o.position.x, o.position.z, o.position.y + 0.6); }
function purpleLeap(e, dt, dist) {
  const o = e.obj, now = performance.now() / 1000;
  if (e.leap) {
    const L = e.leap;
    if (L.stage === 0) {
      L.t -= dt;
      const ps = (e.proto || slimeProto.purple).scale;
      e.model.scale.set(ps.x * 1.25, ps.y * 0.6, ps.z * 1.25);
      setTele(L.tele, 1 - L.t / 0.7, now);
      if (L.t <= 0) { L.stage = 1; L.u = 0; L.sx = o.position.x; L.sz = o.position.z; L.sy = o.position.y; }
      return true;
    }
    L.u += dt / L.dur;
    const u = Math.min(1, L.u);
    o.position.x = L.sx + (L.tx - L.sx) * u; o.position.z = L.sz + (L.tz - L.sz) * u;
    o.position.y = (L.sy || 0) + ((L.ty || 0) - (L.sy || 0)) * u + Math.sin(Math.PI * u) * 2.4;
    setTele(L.tele, 1, now);
    if (u >= 1) {
      const lx = o.position.x, lz = o.position.z;
      endLeap(e);
      burst(tmpV.set(lx, 0.3, lz), 0xb46bff, 14, 5);
      try { AU.explosion(0.7); } catch (er) {}
      if (state.phase === 'play' && !rideActive() && Math.hypot(player.position.x - lx, player.position.z - lz) < 1.75 && Math.abs(player.position.y - o.position.y) < 1.4) {
        hurt(((SLIME.purple.atk) || 16) + state.wave);
        const dx = player.position.x - lx, dz = player.position.z - lz, dd = Math.hypot(dx, dz) || 1;
        player.position.x += (dx / dd) * 0.8; player.position.z += (dz / dd) * 0.8; constrain(player, 0.45);
      }
    }
    return true;
  }
  e.leapCd = (e.leapCd == null ? 2 + Math.random() * 2 : e.leapCd) - dt;
  if (e.leapCd <= 0 && dist > 3.2 && dist < 9.5) {
    const tx = player.position.x, tz = player.position.z;
    if (segmentHit(o.position.x, o.position.z, tx, tz, Math.max(o.position.y, player.position.y) + 0.9)) { e.leapCd = 1; return false; }
    e.leap = { stage: 0, t: 0.7, dur: 0.7, tx, tz, ty: player.position.y, tele: makeTele(tx, tz, 1.75, 0xb46bff) };
    e.leapCd = 4.5 + Math.random() * 1.5;
    return true;
  }
  return false;
}
function onSlimeDeath(e) {
  if (state.mode === 'arena') return;
  const x = e.obj.position.x, z = e.obj.position.z;
  if (e.leap) endLeap(e);
  if (e.kind === 'red') addHazard('boom', x, z, 2.3, 0.65, 0xff5a10, { dmg: 14 + state.wave });
  if (e.kind === 'ink') { addInkPuddle(x, z, 2.4 * e.obj.scale.x, 5); burst(tmpV.copy(e.obj.position).setY(0.4), 0x2a1a55, 12, 3.5); }
  if (e.kind === 'purple' && !e.mini) {
    for (let k = 0; k < 2; k++) {
      const a = k * Math.PI + Math.random();
      const m = spawnEnemy('purple', { x: x + Math.cos(a) * 0.9, z: z + Math.sin(a) * 0.9, y: 0.6, falling: true });
      m.mini = true; m.tank = false; m.obj.scale.multiplyScalar(0.5); m.r *= 0.5;
      m.hp = m.maxHp = Math.max(3, Math.round(m.maxHp * 0.28)); m.speed *= 1.9;
    }
  }
}
let statusKey = '';
function tickPowers(dt, playing) {
  if (state.mode === 'arena') return;
  const now = performance.now() / 1000;
  if (state.chill.length && dt > 0) state.chill = state.chill.map((x) => x - dt).filter((x) => x > 0);
  if (playing && state.poisonT > 0 && dt > 0) {
    state.poisonT -= dt; state.poisonTick -= dt;
    if (state.poisonTick <= 0) {
      state.poisonTick = 0.5;
      hurt(1.6 + state.wave * 0.12, { minHp: 1, soft: true });
      burst(tmpV2.set(player.position.x, 1.1, player.position.z), 0x66ff88, 3, 1.6);
    }
    if (state.poisonT <= 0) { state.poisonT = 0.0001; clearStatuses(); }
  }
  const frozen = state.freezeT > 0;
  iceGroup.visible = frozen;
  if (frozen) { iceGroup.position.set(player.position.x, player.position.y, player.position.z); iceGroup.rotation.y = now * 0.4; }
  $('icetint').classList.toggle('on', frozen);
  $('poisontint').classList.toggle('on', state.poisonT > 0);
  for (let i = hazards.length - 1; i >= 0; i--) {
    const h = hazards[i]; h.t -= dt;
    if (h.type === 'bolt') {
      h.bolt.material.opacity = Math.max(0, h.t / h.dur);
      if (h.t <= 0) { scene.remove(h.bolt); hazards.splice(i, 1); }
      continue;
    }
    setTele(h.tele, 1 - h.t / h.dur, now);
    if (h.t > 0) continue;
    killTele(h.tele); hazards.splice(i, 1);
    const near = playing && Math.hypot(player.position.x - h.x, player.position.z - h.z) < h.r + 0.25;
    if (h.type === 'boom') {
      blast(new THREE.Vector3(h.x, 0.6, h.z), h.r, 0, null, { color: 0xff6a20 });
      if (near && !blockedBetween(h.x, h.z, player.position.x, player.position.z, 0.9)) hurt(h.dmg);
    } else if (h.type === 'thunder') {
      addHazard('bolt', h.x, h.z, 0.4, 0.22, 0xfff7b0);
      burst(tmpV2.set(h.x, 0.4, h.z), 0xffe14a, 14, 6);
      try { AU.explosion(0.7); } catch (er) {}
      if (near) hurt(h.dmg);
    }
  }
  for (let i = fires.length - 1; i >= 0; i--) {
    const f = fires[i]; f.life -= dt;
    const s = f.life < 0.8 ? Math.max(0.01, f.life / 0.8) : 1 + Math.sin(now * 12 + f.ph) * 0.08;
    f.mesh.scale.set(s, 1, s);
    if (f.life <= 0) { scene.remove(f.mesh); fires.splice(i, 1); }
  }
  if (playing && fires.length && !rideActive()) {
    state.fireT -= dt;
    if (state.fireT <= 0) {
      for (const f of fires) {
        if (f.life > 0.4 && Math.hypot(player.position.x - f.mesh.position.x, player.position.z - f.mesh.position.z) < 0.8) {
          state.fireT = 0.5; hurt(3 + state.wave * 0.25); burst(tmpV2.set(player.position.x, 0.6, player.position.z), 0xff6a00, 4, 2.5); break;
        }
      }
    }
  }
  // HUD status icon
  let key = '', icon = '', txt = '', cls = '';
  if (state.freezeT > 0) { icon = '🧊'; txt = 'FROZEN'; cls = 'ice'; }
  else if (state.poisonT > 0) { icon = '☠️'; txt = 'POISONED'; cls = 'poison'; }
  else if (state.sleepT > 0) { icon = '💤'; txt = 'ASLEEP'; cls = 'sleep'; }
  else if (state.charmT > 0) { icon = '💗'; txt = 'CHARMED'; cls = 'charm'; }
  else if (state.chill.length > 0) { icon = '❄️'; txt = 'CHILL ' + state.chill.length + '/3'; cls = 'chill'; }
  key = txt;
  if (key !== statusKey) {
    statusKey = key;
    const el = $('statusbar');
    el.className = txt ? cls : 'hidden';
    if (txt) el.innerHTML = '<span>' + icon + '</span>' + txt;
  }
}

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
const flashLight = new THREE.PointLight(0xffc060, 0, 4); scene.add(flashLight);
const sparkGeo = new THREE.SphereGeometry(0.07, 5, 4);
// ---------- combat FX: everything below is pooled, nothing is created while shooting ----------
const fxMatCache = new Map();
function fxMat(color, additive) {
  if (typeof color !== 'number') color = new THREE.Color(color).getHex();
  const k = color * 2 + (additive ? 1 : 0); let m = fxMatCache.get(k);
  if (!m) { m = new THREE.MeshBasicMaterial(additive ? { color, fog: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false } : { color, fog: false }); fxMatCache.set(k, m); }
  return m;
}
const FX_N = 160, fxP = []; let fxI = 0;
for (let i = 0; i < FX_N; i++) { const m = new THREE.Mesh(sparkGeo, fxMat(0xffffff, false)); m.visible = false; m.frustumCulled = false; scene.add(m); fxP.push({ m, vx: 0, vy: 0, vz: 0, life: 0, max: 1, g: 9, s0: 1, blob: false, dust: false, flat: false }); }
function fxSpawn(pos, vx, vy, vz, color, size, life, g, additive, kind) {
  const p = fxP[fxI]; fxI = (fxI + 1) % FX_N;
  p.m.position.copy(pos); p.m.material = fxMat(color, additive); p.m.scale.setScalar(size); p.m.visible = true;
  p.vx = vx; p.vy = vy; p.vz = vz; p.life = p.max = life; p.g = g; p.s0 = size; p.blob = kind === 1; p.dust = kind === 2; p.flat = false;
}
function burst(pos, color, n = 10, speed = 4) {
  for (let i = 0; i < n; i++) fxSpawn(pos, (Math.random() - 0.5) * 2 * speed, (Math.random() * 1.5 + 0.3) * speed, (Math.random() - 0.5) * 2 * speed, color, 1, 0.45 + Math.random() * 0.25, 9, false, 0);
}
function impactWall(pos, vx, vz) { // sparks + dust where a bullet hits a wall
  const l = Math.hypot(vx, vz) || 1, nx = -vx / l, nz = -vz / l;
  for (let i = 0; i < 5; i++) fxSpawn(pos, nx * 2.6 + (Math.random() - 0.5) * 3.2, Math.random() * 2.4 + 0.4, nz * 2.6 + (Math.random() - 0.5) * 3.2, 0xffe9a0, 0.75, 0.2 + Math.random() * 0.18, 11, true, 0);
  for (let i = 0; i < 3; i++) fxSpawn(pos, nx * 0.9 + (Math.random() - 0.5) * 1.2, 0.4 + Math.random() * 0.9, nz * 0.9 + (Math.random() - 0.5) * 1.2, 0xa59a8c, 2.2, 0.45 + Math.random() * 0.25, -1.4, false, 2);
  flashFx(pos, 0.5, 0xffd890, 0.08);
}
function splat(pos, color, vx, vz) { // slime splat: blobs thrown along the shot that squash on the floor
  for (let i = 0; i < 7; i++) fxSpawn(pos, vx * 0.07 + (Math.random() - 0.5) * 3, Math.random() * 3 + 0.6, vz * 0.07 + (Math.random() - 0.5) * 3, color, 1.5 + Math.random() * 0.9, 0.55 + Math.random() * 0.3, 13, false, 1);
}
const flashTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,230,160,0.85)'); g.addColorStop(1, 'rgba(255,160,40,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  x.fillStyle = 'rgba(255,240,200,0.9)'; x.fillRect(30, 2, 4, 60); x.fillRect(2, 30, 60, 4);
  return new THREE.CanvasTexture(c);
})();
const FL_N = 14, flP = []; let flI = 0;
for (let i = 0; i < FL_N; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: flashTex, color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); s.visible = false; scene.add(s); flP.push({ s, life: 0, max: 1, size: 1 }); }
function flashFx(pos, size, color, life) {
  const f = flP[flI]; flI = (flI + 1) % FL_N;
  f.s.position.copy(pos); f.s.material.color.setHex(color); f.s.material.rotation = Math.random() * 6.28; f.size = size; f.life = f.max = life; f.s.visible = true; f.s.scale.setScalar(size);
}
// ---- shell casings: one pooled InstancedMesh per casing kind, typed-array physics, no per-frame allocations ----
const CAS_LOW = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));
const brassMat = new THREE.MeshLambertMaterial({ color: 0xd9a441, emissive: 0x3a2808 });
const CAS_KINDS = { p: { r: 0.02, h: 0.055, n: CAS_LOW ? 48 : 96 }, r: { r: 0.02, h: 0.095, n: CAS_LOW ? 48 : 96 }, s: { r: 0.03, h: 0.15, n: CAS_LOW ? 24 : 48 }, sh: { r: 0.04, h: 0.12, n: CAS_LOW ? 24 : 48 } };
const CAS_ST = 12; // px py pz vx vy vz rx ry rz wx wz life
const _cd = new THREE.Object3D(), _cz = new THREE.Matrix4().makeScale(0, 0, 0);
for (const key in CAS_KINDS) {
  const k = CAS_KINDS[key];
  const geo = key === 'sh' ? new THREE.CylinderGeometry(k.r, k.r, k.h, 8) : new THREE.CylinderGeometry(k.r, k.r * 1.05, k.h, 6);
  const mat = key === 'sh' ? new THREE.MeshLambertMaterial({ color: 0xc8261c, emissive: 0x2a0402 }) : brassMat;
  k.mesh = new THREE.InstancedMesh(geo, mat, k.n); k.mesh.frustumCulled = false; k.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  for (let i = 0; i < k.n; i++) k.mesh.setMatrixAt(i, _cz);
  k.d = new Float32Array(k.n * CAS_ST); k.bn = new Uint8Array(k.n); k.rest = new Uint8Array(k.n); k.i = 0; k.live = 0;
  scene.add(k.mesh);
}
// the red shotgun shell model (decimated) replaces the placeholder cylinder once it loads
function setShellModel(gltf) {
  let src = null; gltf.scene.traverse((o) => { if (!src && o.isMesh) src = o; });
  if (!src) return;
  const geo = src.geometry.clone(); src.updateWorldMatrix(true, false); geo.applyMatrix4(src.matrixWorld);
  geo.computeBoundingBox(); const bb = geo.boundingBox, c = bb.getCenter(new THREE.Vector3()), sz = bb.getSize(new THREE.Vector3());
  geo.translate(-c.x, -c.y, -c.z); geo.rotateZ(Math.PI / 2); geo.scale(CAS_KINDS.sh.h / sz.x, CAS_KINDS.sh.h / sz.x, CAS_KINDS.sh.h / sz.x);
  const m = Array.isArray(src.material) ? src.material[0] : src.material;
  const mat = new THREE.MeshLambertMaterial({ map: m.map || null, color: m.map ? 0xffffff : 0xc8261c, emissive: 0x220404 });
  const k = CAS_KINDS.sh; k.mesh.geometry.dispose(); k.mesh.geometry = geo; k.mesh.material = mat;
}
loadP('models/shell.glb').then(setShellModel).catch(() => {});
const CAS_NONE = { rifle: 1, glitter: 1, laser_pistol: 1, laser_rifle: 1, sound_blaster: 1, python: 1 };
const CAS_BY_CLASS = { pistol: 'p', smg: 'p', rifle: 'r', lmg: 'r', sniper: 's', shotgun: 'sh' };
function casKind(wid) { if (CAS_NONE[wid]) return null; if (wid === 'draco') return 'r'; return CAS_BY_CLASS[AMMO_CLASS[wid]] || null; }
const PUMP_N = 8, pumpQ = new Float32Array(PUMP_N * 6), pumpK = new Array(PUMP_N).fill(null); let pumpI = 0;
function spawnCasing(key, x, y, z, yaw) {
  const k = CAS_KINDS[key], i = k.i; k.i = (k.i + 1) % k.n;
  const o = i * CAS_ST, d = k.d;
  if (d[o + 11] <= 0) k.live++;
  const rx = Math.cos(yaw), rz = -Math.sin(yaw), fx = Math.sin(yaw), fz = Math.cos(yaw);
  const sp = (key === 'sh' ? 1.1 : 1.4) + Math.random() * 0.9, back = -0.25 + Math.random() * 0.35;
  d[o] = x; d[o + 1] = y; d[o + 2] = z;
  d[o + 3] = rx * sp + fx * back; d[o + 4] = 2.0 + Math.random() * 1.1; d[o + 5] = rz * sp + fz * back;
  d[o + 6] = Math.random() * 6.28; d[o + 7] = yaw; d[o + 8] = Math.random() * 6.28;
  d[o + 9] = (Math.random() < 0.5 ? -1 : 1) * (12 + Math.random() * 10); d[o + 10] = (Math.random() - 0.5) * 14;
  d[o + 11] = 3.2 + Math.random() * 0.8; k.bn[i] = 0; k.rest[i] = 0;
}
function ejectShell(muzzle, yaw, wid) {
  const key = casKind(wid); if (!key) return;
  const def = WEAPON_DEFS[wid], back = (def ? def.length : 0.6) * 0.42;
  const x = muzzle.x - Math.sin(yaw) * back, y = muzzle.y + 0.03, z = muzzle.z - Math.cos(yaw) * back;
  if (def && def.pump) { // pump-action: the shell flies out when the pump is racked, not on the shot
    const q = pumpI; pumpI = (pumpI + 1) % PUMP_N; const o = q * 6;
    pumpQ[o] = def.rate * 0.45; pumpQ[o + 1] = x; pumpQ[o + 2] = y; pumpQ[o + 3] = z; pumpQ[o + 4] = yaw; pumpK[q] = key;
  } else spawnCasing(key, x, y, z, yaw);
}
function tickCasings(dt) {
  for (let q = 0; q < PUMP_N; q++) {
    if (!pumpK[q]) continue; const o = q * 6;
    pumpQ[o] -= dt; if (pumpQ[o] <= 0) { spawnCasing(pumpK[q], pumpQ[o + 1], pumpQ[o + 2], pumpQ[o + 3], pumpQ[o + 4]); pumpK[q] = null; }
  }
  for (const key in CAS_KINDS) {
    const k = CAS_KINDS[key]; if (k.live <= 0) continue;
    const d = k.d; let dirty = false;
    for (let i = 0; i < k.n; i++) {
      const o = i * CAS_ST; if (d[o + 11] <= 0) continue;
      d[o + 11] -= dt; dirty = true;
      if (d[o + 11] <= 0) { k.live--; k.mesh.setMatrixAt(i, _cz); continue; }
      if (!k.rest[i]) {
        d[o + 4] -= 15 * dt; d[o] += d[o + 3] * dt; d[o + 1] += d[o + 4] * dt; d[o + 2] += d[o + 5] * dt;
        d[o + 6] += d[o + 9] * dt; d[o + 8] += d[o + 10] * dt;
        if (d[o + 1] <= k.r) {
          d[o + 1] = k.r;
          if (k.bn[i] < 2 && d[o + 4] < -0.9) { k.bn[i]++; d[o + 4] *= -0.32; d[o + 3] *= 0.5; d[o + 5] *= 0.5; d[o + 9] *= 0.45; d[o + 10] *= 0.45; }
          else { k.rest[i] = 1; d[o + 3] = d[o + 4] = d[o + 5] = 0; d[o + 6] = Math.PI / 2; d[o + 7] += d[o + 8]; d[o + 8] = 0; }
        }
      } else if (d[o + 11] > 0.45) continue; // resting: matrix already written, nothing to do until it shrinks out
      const sc = d[o + 11] < 0.45 ? d[o + 11] / 0.45 : 1;
      _cd.position.set(d[o], k.rest[i] ? k.r * sc : d[o + 1], d[o + 2]); _cd.rotation.set(d[o + 6], d[o + 7], d[o + 8], 'YXZ'); _cd.scale.setScalar(sc);
      _cd.updateMatrix(); k.mesh.setMatrixAt(i, _cd.matrix);
    }
    if (dirty) k.mesh.instanceMatrix.needsUpdate = true;
  }
}
// ---- Sound Blaster: expanding sonic arcs that damage everything in a cone and shove slimes back ----
const SONIC_ARC = 0.62, SONIC_RINGS = 18;
const sonicGeo = new THREE.RingGeometry(0.76, 1, 28, 1, -SONIC_ARC, SONIC_ARC * 2); sonicGeo.rotateX(-Math.PI / 2);
const sonicRings = [];
for (let i = 0; i < SONIC_RINGS; i++) {
  const m = new THREE.Mesh(sonicGeo, new THREE.MeshBasicMaterial({ color: i % 3 === 1 ? 0x8a5cff : 0x22d8ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
  m.visible = false; m.renderOrder = 5; scene.add(m); sonicRings.push(m);
}
const SONIC_W = 6, sonicW = []; let sonicI = 0;
for (let i = 0; i < SONIC_W; i++) sonicW.push({ t: -1, x: 0, y: 0, z: 0, yaw: 0, max: 6, dmg: 0, wid: '', hit: new Set(), rings: [sonicRings[i * 3], sonicRings[i * 3 + 1], sonicRings[i * 3 + 2]] });
const SONIC_SPD = 11, _sonV = new THREE.Vector3();
function spawnSonic(muzzle, dir, dmg, range, wid) {
  const w = sonicW[sonicI]; sonicI = (sonicI + 1) % SONIC_W;
  w.t = 0; w.x = muzzle.x; w.y = Math.max(0.35, muzzle.y - 0.1); w.z = muzzle.z; w.yaw = Math.atan2(dir.x, dir.z); w.max = range; w.dmg = dmg; w.wid = wid; w.hit.clear();
  for (const r of w.rings) { r.visible = true; r.rotation.y = w.yaw - Math.PI / 2; r.position.set(w.x, w.y, w.z); r.scale.setScalar(0.01); }
}
function tickSonic(dt) {
  for (const w of sonicW) {
    if (w.t < 0) continue;
    w.t += dt; const front = 0.3 + w.t * SONIC_SPD;
    if (front > w.max + 1.4) { w.t = -1; for (const r of w.rings) r.visible = false; continue; }
    for (let j = 0; j < 3; j++) {
      const r = w.rings[j], rad = front - j * 0.55;
      if (rad <= 0.15 || rad > w.max) { r.material.opacity = 0; continue; }
      const k = rad / w.max; r.scale.set(rad, 1, rad); r.position.y = w.y + Math.sin(w.t * 40 + j) * 0.04;
      r.material.opacity = (1 - k) * (0.85 - j * 0.2);
    }
    if (front - 0.3 > w.max + 0.5 || state.phase !== 'play') continue;
    for (const e of enemies) {
      if (e.dying || w.hit.has(e)) continue;
      const dx = e.obj.position.x - w.x, dz = e.obj.position.z - w.z, dd = Math.hypot(dx, dz);
      if (dd - (e.r || 0.5) > front || dd > w.max + (e.r || 0.5)) continue;
      let da = Math.atan2(dx, dz) - w.yaw; da = Math.atan2(Math.sin(da), Math.cos(da));
      if (Math.abs(da) > SONIC_ARC + 0.12 && dd > 0.9) continue;
      w.hit.add(e);
      const c = bodyCenter(e, _sonV);
      damageEnemy(e, w.dmg, w.wid);
      if (!e.tank && dd > 0.01) { e.obj.position.x += dx / dd * 0.5; e.obj.position.z += dz / dd * 0.5; }
      hitMarker(c, e.dying);
    }
  }
}
const hmEls = [0, 1, 2, 3].map((i) => document.getElementById('hm' + i)), hmT = [0, 0, 0, 0], hmMax = [1, 1, 1, 1]; let hmI = 0;
const _hmV = new THREE.Vector3();
function hitMarker(pos, kill) {
  const i = hmI; hmI = (hmI + 1) & 3; const e = hmEls[i]; if (!e) return;
  _hmV.copy(pos).project(camera); if (_hmV.z > 1) return;
  e.style.transform = 'translate(' + ((_hmV.x * 0.5 + 0.5) * innerWidth).toFixed(0) + 'px,' + ((-_hmV.y * 0.5 + 0.5) * innerHeight).toFixed(0) + 'px)';
  e.classList.toggle('kill', !!kill); e.style.opacity = 1; hmT[i] = hmMax[i] = kill ? 0.32 : 0.16;
}
function tickFx(dt) {
  for (let i = 0; i < FX_N; i++) {
    const p = fxP[i]; if (p.life <= 0) continue;
    p.life -= dt;
    if (p.life <= 0) { p.m.visible = false; continue; }
    const m = p.m;
    if (!p.flat) {
      p.vy -= p.g * dt; m.position.x += p.vx * dt; m.position.y += p.vy * dt; m.position.z += p.vz * dt;
      if (p.blob && m.position.y < 0.05) { m.position.y = 0.04; p.flat = true; p.life = Math.min(p.life, 0.4); p.max = 0.4; }
      else if (!p.blob && m.position.y < 0) { m.position.y = 0; p.vy *= -0.3; p.vx *= 0.6; p.vz *= 0.6; }
    }
    const k = p.life / p.max;
    if (p.dust) { const a = 1 - k; m.scale.setScalar(p.s0 * (0.45 + 1.1 * a) * (1 - a * a)); }
    else if (p.flat) m.scale.set(p.s0 * 1.5 * k + 0.2, 0.25, p.s0 * 1.5 * k + 0.2);
    else m.scale.setScalar(Math.max(0.05, p.s0 * k));
  }
  for (let i = 0; i < FL_N; i++) {
    const f = flP[i]; if (f.life <= 0) continue;
    f.life -= dt; if (f.life <= 0) { f.s.visible = false; continue; }
    const k = f.life / f.max; f.s.material.opacity = k; f.s.scale.setScalar(f.size * (0.6 + 0.5 * k));
  }
  tickCasings(dt); tickSonic(dt);
  for (let i = 0; i < 4; i++) if (hmT[i] > 0) { hmT[i] -= dt; if (hmEls[i]) hmEls[i].style.opacity = Math.max(0, hmT[i] / hmMax[i]); }
}
// pooled bullets: a small glowing core plus an additive streak (tracer) that stretches out behind it
const tracerGeo = new THREE.BoxGeometry(1, 1, 1).translate(0, 0, -0.5);
const TRACER_MAT = {
  bullet: new THREE.MeshBasicMaterial({ color: 0xffd45a, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }),
  plasma: new THREE.MeshBasicMaterial({ color: 0x5fff9a, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }),
  laser_pistol: new THREE.MeshBasicMaterial({ color: 0xff2a55, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }),
  laser_rifle: new THREE.MeshBasicMaterial({ color: 0x2fe6ff, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }),
  bot: new THREE.MeshBasicMaterial({ color: 0xff8a50, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }),
};
// Experimental Glitter Gun: pastel rainbow streaks that shed sparkles in flight and pop into glitter on impact
const GLIT_COLS = [0xff7ad9, 0x7af0ff, 0xfff27a, 0xb08aff, 0x7affb0, 0xffa97a];
const GLIT_SPARK = [0xff2fbf, 0x2fd8ff, 0xffe02f, 0x8a4aff, 0x2fff8a, 0xff7a2f];
const GLIT_STREAK = GLIT_COLS.map((c) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
const GLIT_CORE = GLIT_COLS.map((c) => new THREE.MeshBasicMaterial({ color: c, fog: false }));
let glitI = 0;
function glitterTrail(pos) {
  fxSpawn(pos, (Math.random() - 0.5) * 1.6, Math.random() * 1.2 + 0.2, (Math.random() - 0.5) * 1.6, GLIT_SPARK[(Math.random() * 6) | 0], 0.8 + Math.random() * 0.7, 0.35 + Math.random() * 0.3, 2.5, true, 0);
}
function glitterPop(pos) {
  for (let i = 0; i < 22; i++) {
    const sp = 2 + Math.random() * 4.2;
    fxSpawn(pos, (Math.random() - 0.5) * 2 * sp, (Math.random() * 1.4 + 0.2) * sp, (Math.random() - 0.5) * 2 * sp, GLIT_SPARK[i % 6], 0.9 + Math.random() * 1.1, 0.5 + Math.random() * 0.5, 4.5, true, 0);
  }
  flashFx(pos, 1.0, GLIT_COLS[(Math.random() * 6) | 0], 0.14);
  try { AU.glitterPop(); } catch (e) {}
}
const LASER_CORE = { laser_pistol: new THREE.MeshBasicMaterial({ color: 0xffd0dc, fog: false }), laser_rifle: new THREE.MeshBasicMaterial({ color: 0xe8ffff, fog: false }) };
const LASER_COL = { laser_pistol: 0xff2a55, laser_rifle: 0x2fe6ff };
const LASER_LEN = { laser_pistol: 1.9, laser_rifle: 4.2 }, LASER_W = { laser_pistol: 0.1, laser_rifle: 0.2 };
const bulletPool = [];
function getBulletMesh(kind, len, width) {
  let g = bulletPool.pop();
  if (!g) {
    g = new THREE.Group();
    const core = new THREE.Mesh(bulletGeo, bulletMat), st = new THREE.Mesh(tracerGeo, TRACER_MAT.bullet);
    core.frustumCulled = false; st.frustumCulled = false; g.add(core, st);
    g.userData = { core, st, pooled: true, v: new THREE.Vector3(), len: 1 };
  }
  const u = g.userData;
  u.core.material = kind === 'plasma' ? plasmaMat : bulletMat; u.core.scale.setScalar(kind === 'plasma' ? 1.3 : kind === 'glitter' ? 1.5 : 1.0);
  u.st.material = TRACER_MAT[kind];
  if (LASER_CORE[kind]) { u.core.material = LASER_CORE[kind]; u.core.scale.setScalar(kind === 'laser_rifle' ? 2.1 : 1.35); }
  if (kind === 'glitter') { const gi = glitI++ % 6; u.core.material = GLIT_CORE[gi]; u.st.material = GLIT_STREAK[gi]; } u.len = len; u.st.scale.set(width, width, 0.2);
  g.visible = true; scene.add(g);
  return g;
}
function freeBullet(b) {
  if (b.mesh.userData && b.mesh.userData.pooled) { scene.remove(b.mesh); bulletPool.push(b.mesh); }
  else scene.remove(b.mesh);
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

// ---------- prismatic XP orbs ----------
const orbs = [];
const orbGeo = (() => {
  const g = new THREE.IcosahedronGeometry(0.16, 1), pos = g.attributes.position, col = [], c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const h = (Math.atan2(pos.getZ(i), pos.getX(i)) / (Math.PI * 2) + 0.5 + pos.getY(i) * 1.6) % 1;
    c.setHSL((h + 1) % 1, 1, 0.62); col.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return g;
})();
// p10: orbs were washing out to white (pastel vertex colours under a full-coverage additive white halo).
// Now: saturated hue-cycling core + fresnel rainbow rim halo (transparent centre), both untouched by tone mapping.
const ORB_HSV = 'vec3 hsv(float h,float s,float v){vec3 k=clamp(abs(mod(h*6.0+vec3(0.0,4.0,2.0),6.0)-3.0)-1.0,0.0,1.0);return v*mix(vec3(1.0),k,s);}';
const orbU = { uT: { value: 0 } };
const ORB_VS = 'varying vec3 vP;varying vec3 vN;varying vec3 vV;void main(){vP=position;vec4 mv=modelViewMatrix*vec4(position,1.0);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}';
const orbMat = new THREE.ShaderMaterial({ uniforms: orbU, toneMapped: false, vertexShader: ORB_VS,
  fragmentShader: 'uniform float uT;varying vec3 vP;varying vec3 vN;varying vec3 vV;' + ORB_HSV + 'void main(){float h=fract(atan(vP.z,vP.x)/6.2832+vP.y*2.2+uT*0.45);float f=max(dot(normalize(vN),normalize(vV)),0.0);vec3 c=hsv(h,0.9,1.0)*(0.7+0.45*f)+vec3(0.25)*pow(f,8.0);gl_FragColor=vec4(c,1.0);}' });
const orbHaloGeo = new THREE.SphereGeometry(0.3, 14, 10);
const orbHaloMat = new THREE.ShaderMaterial({ uniforms: orbU, toneMapped: false, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: ORB_VS,
  fragmentShader: 'uniform float uT;varying vec3 vP;varying vec3 vN;varying vec3 vV;' + ORB_HSV + 'void main(){float r=1.0-abs(dot(normalize(vN),normalize(vV)));float h=fract(uT*0.6+atan(vP.y,vP.x)/6.2832);float a=pow(r,1.6)*(0.85+0.15*sin(uT*7.0));gl_FragColor=vec4(hsv(h,0.85,1.0)*a,1.0);}' });
function spawnOrbs(pos, n) {
  for (let i = 0; i < n; i++) {
    if (orbs.length >= 120) { gainXp(xpOrbVal()); continue; }
    const m = new THREE.Mesh(orbGeo, orbMat);
    m.add(new THREE.Mesh(orbHaloGeo, orbHaloMat));
    m.position.set(pos.x + (Math.random() - 0.5) * 0.6, 0.7, pos.z + (Math.random() - 0.5) * 0.6);
    const ang = Math.random() * Math.PI * 2;
    scene.add(m);
    orbs.push({ mesh: m, v: new THREE.Vector3(Math.cos(ang) * 1.6, 3, Math.sin(ang) * 1.6), baseY: 0.65, ph: Math.random() * 6.28, life: 30, magnet: false, spd: 4 });
  }
}
function clearOrbs() { for (const o of orbs) scene.remove(o.mesh); orbs.length = 0; }
function gainXp(n) {
  if (state.mode === 'arena' || state.level >= MAX_LEVEL) { updateXpHud(); return; }
  state.xp += n;
  while (state.level < MAX_LEVEL && state.xp >= XP_AT[state.level]) { state.level++; levelUp(); }
  updateXpHud();
}
function levelUp() {
  const un = Object.keys(GUN_LV).filter((id) => GUN_LV[id] === state.level).map((id) => WEAPON_DEFS[id].name);
  const el = $('lvpop');
  el.innerHTML = 'LEVEL UP! <b>LV ' + state.level + '</b>' + (un.length ? '<small>NEW: ' + un.join(' · ') + '</small>' : '');
  el.classList.remove('go'); void el.offsetWidth; el.classList.add('go');
  const xb = $('xpbar'); xb.classList.remove('lvup'); void xb.offsetWidth; xb.classList.add('lvup');
  for (let i = 0; i < 6; i++) burst(tmpV2.set(player.position.x, 0.9, player.position.z), new THREE.Color().setHSL(i / 6, 1, 0.6).getHex(), 8, 6);
  try { AU.chime(); } catch (e) {}
}
function updateXpHud() {
  const lv = state.level, on = state.mode !== 'arena';
  $('xprow').style.display = on ? '' : 'none';
  if (!on) return;
  const lo = XP_AT[lv - 1], hi = lv >= MAX_LEVEL ? lo + 1 : XP_AT[lv];
  const pct = lv >= MAX_LEVEL ? 100 : Math.max(0, Math.min(100, ((state.xp - lo) / (hi - lo)) * 100));
  $('xpfill').style.width = pct + '%';
  const txt = lv >= MAX_LEVEL ? 'LV MAX' : 'LV ' + lv;
  if ($('lvl').textContent !== txt) $('lvl').textContent = txt;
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
  const t = kind === 'health' ? labelTex('#ffffff', '#e01b2f', '', true)
    : kind === 'shield' ? labelTex('#1a4a7a', '#bfe8ff', 'SH')
    : labelTex(CLASS_INFO[kind].color, kind === 'explosive' || kind === 'sniper' ? '#fff' : '#1a1a1a', CLASS_INFO[kind].tag);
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

// ---------- DIAMONDS (persistent currency) + TRAILS (cosmetic) ----------
let diaBank = Math.max(0, Math.floor(+LS.get('tamakiDiamonds', 0)) || 0);
const trailData = loadTrails();
function addDiamonds(n) { diaBank += n; LS.set('tamakiDiamonds', diaBank); paintDiamonds(); updateHud(); }
const DIA_SVG = '<svg class="mi dia" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12l4 6-10 12L2 9z" fill="#4de8ff" stroke="#bff6ff" stroke-width="1.2" stroke-linejoin="round"/><path d="M6 3l3 6h6l3-6M2 9h20M9 9l3 12 3-12" fill="none" stroke="#1b7fa8" stroke-width="1" stroke-linejoin="round"/></svg>';
const LOCK_SVG = '<svg class="mi lk" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.2" fill="currentColor"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>';
const COIN_SVG = '<svg class="mi coin" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#ffc93d" stroke="#a86b00" stroke-width="1.6"/><circle cx="12" cy="12" r="5.6" fill="none" stroke="#a86b00" stroke-width="1.3"/></svg>';
const DRESS_SVG = '<svg class="mi" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3l3 2 3-2 2 3-2 1.5 3 12.5H6L9 7.5 7 6z" fill="#ff8ad0" stroke="#ffd6ee" stroke-width="1"/></svg>';
function paintDiamonds() {
  const h = $('homedia'); if (h) h.innerHTML = DIA_SVG + ' ' + diaBank;
  const b = $('dshbal'); if (b) b.innerHTML = DIA_SVG + ' ' + diaBank;
}
const DIA_RATE = { zgun: 0.07, blue: 0.03, green: 0.035, pink: 0.035, white: 0.04, red: 0.04, yellow: 0.05, ink: 0.06, purple: 1 };
const diamonds = [];
const diaGeo = new THREE.OctahedronGeometry(0.27, 0).scale(1, 1.4, 1);
const diaMat = new THREE.MeshPhongMaterial({ color: 0x0fb8ff, emissive: 0x0a8fd0, emissiveIntensity: 1.1, specular: 0xbff6ff, shininess: 160, flatShading: true });
const diaGlowMat = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 30); g.addColorStop(0, 'rgba(210,255,255,.95)'); g.addColorStop(0.3, 'rgba(70,225,255,.45)'); g.addColorStop(1, 'rgba(40,200,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  x.fillStyle = 'rgba(220,255,255,.9)'; x.fillRect(31, 6, 2, 52); x.fillRect(6, 31, 52, 2);
  return new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
})();
function spawnDiamond(x, z) {
  const m = new THREE.Mesh(diaGeo, diaMat); m.position.set(x, 0.8, z);
  const sp = new THREE.Sprite(diaGlowMat); sp.scale.setScalar(0.9); sp.material = diaGlowMat; m.add(sp);
  scene.add(m);
  diamonds.push({ mesh: m, glow: sp, life: 26, t: Math.random() * 6, ph: Math.random() * 6 });
}
function maybeDiamond(e, p) {
  if (state.mode !== 'wave') return;
  if (e.kind === 'purple' && !e.mini) { const n = 1 + Math.floor(Math.random() * 3); for (let i = 0; i < n; i++) { const a = Math.random() * 6.28; spawnDiamond(p.x + Math.cos(a) * 0.9, p.z + Math.sin(a) * 0.9); } return; }
  const r = e.mini ? 0.015 : (DIA_RATE[e.kind] || 0.03);
  if (Math.random() < r) spawnDiamond(p.x + (Math.random() - 0.5) * 0.6, p.z + (Math.random() - 0.5) * 0.6);
}
function tickDiamonds(dt, playing) {
  for (let i = diamonds.length - 1; i >= 0; i--) {
    const d = diamonds[i];
    if (state.phase !== 'pause') { d.life -= dt; d.t += dt; }
    d.mesh.rotation.y = d.t * 2.6; d.mesh.position.y = 0.8 + Math.sin(d.t * 3 + d.ph) * 0.13;
    d.glow.scale.setScalar(0.85 + 0.25 * Math.sin(d.t * 7 + d.ph));
    d.mesh.visible = d.life > 4 || Math.floor(d.t * 8) % 2 === 0;
    const dx = player.position.x - d.mesh.position.x, dz = player.position.z - d.mesh.position.z, dist = Math.hypot(dx, dz);
    if (playing && dist < 2.2) { d.mesh.position.x += (dx / Math.max(dist, 0.05)) * 4 * dt; d.mesh.position.z += (dz / Math.max(dist, 0.05)) * 4 * dt; }
    if (playing && dist < 0.95) { scene.remove(d.mesh); diamonds.splice(i, 1); addDiamonds(1); AU.chime(); toast(`<span style="color:#4deaff">${DIA_SVG}</span> +1 DIAMOND`); const pe = $('diap'); if (pe) { pe.classList.remove('pop'); void pe.offsetWidth; pe.classList.add('pop'); } }
    else if (d.life <= 0) { scene.remove(d.mesh); diamonds.splice(i, 1); }
  }
}
const trailSys = createTrailSystem(scene, camera, renderer);
trailSys.setTrail(trailData.equipped);
function tickTrail(dt) {
  if (state.phase === 'pause') return;
  const on = state.phase === 'play' && !state.spectate && state.downT <= 0 && !(STG && STG.active) && !curScreen;
  trailSys.tick(dt, player.position.x, player.position.y, player.position.z, on);
}
// Arena AI shield bubbles: one shared translucent material, one sphere mesh per shielded bot
const aiShMat = new THREE.MeshBasicMaterial({ color: 0x7fd8ff, transparent: true, opacity: 0.3, depthWrite: false });
const aiShGeo = new THREE.SphereGeometry(0.95, 14, 10);
function tickAiShields() {
  const pulse = 0.3 + 0.07 * Math.sin(performance.now() / 230);
  aiShMat.opacity = pulse;
  for (const f of fighters) {
    if (f.isPlayer) continue;
    const on = state.mode === 'arena' && f.shield > 0 && f.downT <= 0;
    if (on && !f.shMesh) { f.shMesh = new THREE.Mesh(aiShGeo, aiShMat); scene.add(f.shMesh); }
    if (f.shMesh) {
      f.shMesh.visible = on;
      if (on) {
        const k = f.shield / Math.max(1, f.shieldMax);
        f.shMesh.position.set(f.obj.position.x, 0.9, f.obj.position.z);
        f.shMesh.scale.setScalar((0.9 + 0.15 * k) * (1 + Math.sin(performance.now() / 250 + f.obj.id) * 0.04));
        if (k < 0.3 && Math.floor(performance.now() / 140) % 2 === 0) f.shMesh.visible = false; // flicker when about to break
      }
    }
  }
}
// ---------- PETS ----------
const petData = loadPets();
const pet = { id: 'none', mesh: null, tgt: null, scanT: 0, t: 0, init: false };
function setPet(id) {
  if (pet.mesh) { scene.remove(pet.mesh); pet.mesh = null; }
  pet.id = id; pet.tgt = null; pet.init = false;
  if (id !== 'none' && PET_BY_ID[id]) { pet.mesh = createPetMesh(id); pet.mesh.visible = false; scene.add(pet.mesh); }
}
function petPick() {
  const px = player.position.x, pz = player.position.z; let best = null, bd = petUpg() ? petUpg().range ** 2 : 81;
  for (const [arr, kind] of [[coins, 'c'], [diamonds, 'd'], [orbs, 'o']]) for (const it of arr) {
    const m = it.mesh.position, d = (m.x - px) * (m.x - px) + (m.z - pz) * (m.z - pz) + (kind === 'd' ? -9 : 0);
    if (d < bd) { bd = d; best = { arr, it, kind }; }
  }
  return best;
}
function tickPet(dt) {
  const m = pet.mesh; if (!m) return;
  const on = !curScreen && !state.spectate && !(STG && STG.active) && player.visible && state.phase !== 'title';
  m.visible = on; if (!on) { pet.init = false; return; }
  if (state.phase === 'pause') return;
  pet.t += dt; const t = pet.t, yaw = player.rotation.y, c = Math.cos(yaw), sn = Math.sin(yaw);
  const gx = player.position.x + 0.75 * c - (-0.65) * sn, gz = player.position.z - 0.75 * sn + (-0.65) * c, gy = player.position.y + 1.75 + Math.sin(t * 3.1) * 0.1;
  if (!pet.init || Math.hypot(m.position.x - gx, m.position.z - gz) > 14) { m.position.set(gx, gy, gz); pet.init = true; }
  let tx = gx, ty = gy, tz = gz, k = 5;
  const hunt = state.mode === 'wave' && state.phase === 'play' && !(VB && VB.active);
  if (hunt) {
    if (pet.tgt && pet.tgt.arr.indexOf(pet.tgt.it) < 0) pet.tgt = null;
    if (!pet.tgt && (pet.scanT -= dt) <= 0) { pet.scanT = 0.2; pet.tgt = petPick(); }
    if (pet.tgt) {
      const it = pet.tgt.it, ip = it.mesh.position; tx = ip.x; tz = ip.z; ty = Math.max(0.6, ip.y + 0.15); k = 11 * (petUpg() ? 1 + (petUpg().spd - 1) * 0.6 : 1);
      if (Math.hypot(m.position.x - tx, m.position.z - tz) < 0.55 && Math.abs(m.position.y - ty) < 0.7) {
        const { arr, kind } = pet.tgt, i = arr.indexOf(it); pet.tgt = null;
        if (i >= 0) {
          scene.remove(it.mesh); arr.splice(i, 1);
          if (kind === 'c') { state.coins += it.val || 1; if (state.coins >= 1000) ach('rich'); updateHud(); AU.chime('coin'); }
          else if (kind === 'o') gainXp(xpOrbVal());
          else { addDiamonds(1); AU.chime(); toast(`<span style="color:#4deaff">${DIA_SVG}</span> +1 DIAMOND`); }
        }
      }
    }
  }
  const dx = tx - m.position.x, dy = ty - m.position.y, dz = tz - m.position.z, f = Math.min(1, dt * k), L = Math.hypot(dx, dy, dz) * f, cap = 15 * (petUpg() ? petUpg().spd : 1) * dt, sc = L > cap ? cap / L : 1;
  m.position.x += dx * f * sc; m.position.y += dy * f * sc; m.position.z += dz * f * sc;
  const face = pet.tgt ? Math.atan2(dx, dz) : yaw;
  m.rotation.y = angLerp(m.rotation.y, face, Math.min(1, dt * 8));
  m.rotation.z = Math.max(-0.35, Math.min(0.35, -dx * 0.05)); flapPet(m, t);
}
function equipPet(id) { if (!petData.owned.includes(id) || !PET_BY_ID[id]) return; petData.equipped = id; savePets(petData); setPet(id); renderPetPick(); if (dsTab === 'pets') renderPetShop(); }
function renderPetPick() {
  const row = $('petrow'); if (!row) return;
  row.innerHTML = PETS.filter((p) => petData.owned.includes(p.id)).map((p) => `<button class="tsw${p.id === petData.equipped ? ' on' : ''}" data-pet="${p.id}" title="${p.name}" style="background:${p.c ? `radial-gradient(circle at 35% 30%,#fff 0,${p.c} 55%)` : TRAIL_BY_ID.none.css}">${p.c ? '' : '⊘'}</button>`).join('');
  row.querySelectorAll('[data-pet]').forEach((b) => b.addEventListener('click', () => { AU.uiTap(); equipPet(b.dataset.pet); }));
  const nm = $('petname'); if (nm) nm.textContent = PET_BY_ID[petData.equipped].name;
}
let dsTab = 'trails', petPend = null, costPend = null;
const rarName = (pr) => (!pr ? 'STARTER' : pr < 200 ? 'COMMON' : pr < 400 ? 'RARE' : pr < 1000 ? 'EPIC' : 'LEGENDARY');
const rarCls = (pr) => 'r-' + rarName(pr).toLowerCase().replace('starter', 'common');
const rarTag = (pr) => `<span class="rarlab">${rarName(pr)}</span>`;
const ownBadge = (owned, eq) => (eq ? '<span class="dbadge eq">✓ EQUIPPED</span>' : owned ? '<span class="dbadge own">OWNED</span>' : '');
// ---- p23 shop: hero banner, confirm modal, purchase burst ----
let heroI = 0, heroT = 0, heroBuilt = false;
const HEROES = [
  { kind: 'cost', id: 'loftie:santa', tab: 'costumes', kicker: 'NEW COSTUME', sub: 'Loftie in a festive Santa dress', c1: '#8a1230', c2: '#ff5a6a' },
  { kind: 'gun', id: 'm249', tab: null, kicker: 'NEW LMG · WAVE SHOP', sub: 'Big mag, high fire rate — unlock at level 11 in Wave', c1: '#5a3a10', c2: '#ffb13d' },
  { kind: 'trail', id: 'peppermint', tab: 'trails', kicker: 'PREMIUM TRAIL', sub: 'Candy-cane stripes that follow every step', c1: '#7a0f24', c2: '#ff7a8a' },
  { kind: 'cost', id: 'yumi:santa', tab: 'costumes', kicker: 'NEW COSTUME', sub: 'Yumi in a festive Santa dress', c1: '#6a1238', c2: '#ff7ab8' },
  { kind: 'gun', id: 'pkm', tab: null, kicker: 'NEW LMG · WAVE SHOP', sub: 'Heavier hits than the M249 — unlock at level 12 in Wave', c1: '#3a2a14', c2: '#d9a441' },
];
function buildHero() {
  const h = $('dhero'); if (!h) return;
  h.innerHTML = HEROES.map((H, i) => {
    let img = '', name = '', price = '', act = '';
    if (H.kind === 'cost') { const c = COST_BY_ID[H.id]; name = `${CHAR_DEFS[c.char].name} · ${c.name}`; img = `<img alt="" data-hcost="${H.id}" src="${portraits['cos:' + H.id] || ''}">`; price = c.price; act = costOwned(H.id) ? '<span class="dbadge own" style="position:static">OWNED</span>' : `<button class="dbtn buy" data-hbuy="cost:${H.id}">${DIA_SVG} ${c.price}</button>`; }
    else if (H.kind === 'trail') { const t = TRAIL_BY_ID[H.id]; name = t.name + ' TRAIL'; img = `<canvas width="220" height="110" data-htrail="${H.id}"></canvas>`; price = t.price; act = trailData.owned.includes(t.id) ? '<span class="dbadge own" style="position:static">OWNED</span>' : `<button class="dbtn buy" data-hbuy="trail:${H.id}">${DIA_SVG} ${t.price}</button>`; }
    else { const w = WEAPON_DEFS[H.id]; name = w.name; img = `<img class="gun" alt="" src="${thumbs[H.id] || ''}">`; act = `<span class="dbadge own" style="position:static">${COIN_SVG} ${w.price} · LV ${gunLv(H.id)}</span>`; }
    return `<div class="dhslide${i === heroI ? ' on' : ''}" style="--hc1:${H.c1};--hc2:${H.c2}"><div class="dhprev">${img}</div><div class="dhtxt"><span class="dhkicker">${H.kicker}</span><span class="dhname">${name}</span><span class="dhsub">${H.sub}</span></div><div class="dhcta">${act}</div></div>`;
  }).join('') + `<div class="dhdots">${HEROES.map((_, i) => `<i class="${i === heroI ? 'on' : ''}"></i>`).join('')}</div>`;
  heroBuilt = true;
  h.querySelectorAll('[data-hbuy]').forEach((b) => b.addEventListener('click', () => { const [k, id] = b.dataset.hbuy.split(':'); AU.uiTap(); openBuyModal(k, id); }));
  for (const H of HEROES) if (H.kind === 'cost' && !portraits['cos:' + H.id]) getCostume(H.id).then((ch) => { renderPortraits([['cos:' + H.id, ch]]); const im = h.querySelector(`[data-hcost="${H.id}"]`); if (im && portraits['cos:' + H.id]) im.src = portraits['cos:' + H.id]; }).catch(() => {});
}
function heroShow(i) {
  const h = $('dhero'); if (!h) return; heroI = (i + HEROES.length) % HEROES.length;
  h.querySelectorAll('.dhslide').forEach((el, k) => el.classList.toggle('on', k === heroI));
  h.querySelectorAll('.dhdots i').forEach((el, k) => el.classList.toggle('on', k === heroI));
}
let modalItem = null;
function itemInfo(kind, id) {
  if (kind === 'trail') { const t = TRAIL_BY_ID[id]; return t && { kind, id, name: t.name + ' TRAIL', sub: t.premium ? 'Premium trail' : 'Trail', price: t.price, owned: trailData.owned.includes(id), d: t }; }
  if (kind === 'ball') { const b = BALL_BY_ID[id]; return b && { kind, id, name: b.name + ' SLIME BALL', sub: b.rainbow ? 'Animated rainbow ball' : 'Slime Ball color', price: b.price, owned: ballData.owned.includes(id), d: b }; }
  if (kind === 'pet') { const p = PET_BY_ID[id]; return p && { kind, id, name: p.name + ' PET', sub: 'Companion pet', price: p.price, owned: petData.owned.includes(id), d: p }; }
  const c = COST_BY_ID[id]; return c && { kind, id, name: `${CHAR_DEFS[c.char].name} · ${c.name}`, sub: 'Costume', price: c.price, owned: costOwned(id), d: c };
}
function previewInto(el, it) {
  el.innerHTML = '';
  if (it.kind === 'ball') { el.innerHTML = `<div class="bprev">${ballImg(it.d)}</div>`; return null; }
  if (it.kind === 'cost') { const src = portraits['cos:' + it.id]; if (src) el.innerHTML = `<img alt="" src="${src}">`; else getCostume(it.id).then((ch) => { renderPortraits([['cos:' + it.id, ch]]); if (portraits['cos:' + it.id]) el.innerHTML = `<img alt="" src="${portraits['cos:' + it.id]}">`; }).catch(() => {}); return null; }
  const cv = document.createElement('canvas'); cv.width = 260; cv.height = 130; el.appendChild(cv);
  return { c: cv, g: cv.getContext('2d'), d: it.d, pet: it.kind === 'pet' };
}
let modalPrev = null;
function openBuyModal(kind, id) {
  const it = itemInfo(kind, id); if (!it || it.owned) return;
  modalItem = it; modalPrev = previewInto($('dmprev'), it);
  const rn = rarName(it.price), card = $('dmcard');
  card.className = rarCls(it.price); $('dmrar').textContent = rn;
  $('dmname').textContent = it.name; $('dmsub').textContent = it.sub;
  $('dmprice').innerHTML = `${DIA_SVG} ${it.price}`;
  const short = diaBank < it.price;
  $('dmbal').textContent = short ? `Not enough diamonds · you have ${diaBank}` : `Balance after purchase: ${diaBank - it.price}`;
  $('dmbal').classList.toggle('short', short);
  const ok = $('dmok'); ok.disabled = short; ok.innerHTML = short ? 'NOT ENOUGH' : `BUY · ${DIA_SVG} ${it.price}`;
  $('dmodal').classList.remove('hidden');
}
function closeBuyModal() { $('dmodal').classList.add('hidden'); modalItem = null; modalPrev = null; }
function confirmBuyModal() {
  const it = modalItem; if (!it || diaBank < it.price) return;
  closeBuyModal();
  if (it.kind === 'trail') { trailPend = it.id; const b = document.querySelector(`#dshgrid [data-buy="${it.id}"]`); if (b) b.click(); else { trailPend = null; } }
  else if (it.kind === 'ball') { ballPend = it.id; const b = document.querySelector(`#dshgrid [data-bbuy="${it.id}"]`); if (b) b.click(); else ballPend = null; }
  else if (it.kind === 'pet') { petPend = it.id; const b = document.querySelector(`#dshgrid [data-pbuy="${it.id}"]`); if (b) b.click(); else petPend = null; }
  else { costPend = it.id; const b = document.querySelector(`#dshgrid [data-cbuy="${it.id}"]`); if (b) b.click(); else costPend = null; }
  if (heroBuilt) buildHero();
}
// capture-phase: a buy tap opens the confirm modal instead of the old two-tap confirm
document.addEventListener('click', (e) => {
  const b = e.target.closest && e.target.closest('#dshgrid [data-buy],#dshgrid [data-pbuy],#dshgrid [data-cbuy],#dshgrid [data-bbuy]');
  if (!b || b.disabled) return;
  const kind = b.dataset.buy ? 'trail' : b.dataset.pbuy ? 'pet' : b.dataset.bbuy ? 'ball' : 'cost';
  const id = b.dataset.buy || b.dataset.pbuy || b.dataset.bbuy || b.dataset.cbuy;
  const pend = kind === 'trail' ? trailPend === id : kind === 'pet' ? petPend === id : kind === 'ball' ? ballPend === id : costPend === id;
  if (pend) return; // confirmed by the modal: let the original handler complete the purchase
  e.stopImmediatePropagation(); e.preventDefault(); AU.uiTap(); openBuyModal(kind, id);
}, true);
$('dmok').addEventListener('click', () => { AU.uiTap(); confirmBuyModal(); });
$('dmcancel').addEventListener('click', () => { AU.uiTap(); closeBuyModal(); });
$('dmclose').addEventListener('click', () => { AU.uiTap(); closeBuyModal(); });
$('dmodal').addEventListener('click', (e) => { if (e.target.id === 'dmodal') closeBuyModal(); });
// particle burst (one 2D canvas, pooled particles, runs only while particles live)
const dfx = { cv: $('dfx'), g: null, ps: [], raf: 0, last: 0 };
function shopCelebrate() {
  try { AU.purchaseFx(); } catch (e) {}
  const cv = dfx.cv; if (!cv) return;
  const dpr = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; dfx.g = cv.getContext('2d'); dfx.g.setTransform(dpr, 0, 0, dpr, 0, 0);
  const m = $('dmodal'); const cx = innerWidth / 2, cy = innerHeight * 0.48;
  const cols = ['#ffd24a', '#ff4fa3', '#4de8ff', '#ffffff', '#9dff7a', '#c46bff'];
  for (let i = 0; i < 70; i++) { const a = Math.random() * 6.283, sp = 120 + Math.random() * 320; dfx.ps.push({ x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 120, life: 0.9 + Math.random() * 0.6, max: 1.5, c: cols[i % cols.length], r: 2 + Math.random() * 3.5, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 12, star: i % 3 === 0 }); }
  const bal = $('dshbal'); if (bal) { bal.classList.remove('bump'); void bal.offsetWidth; bal.classList.add('bump'); }
  if (!dfx.raf) { dfx.last = performance.now(); dfx.raf = requestAnimationFrame(dfxTick); }
}
function dfxTick(now) {
  const dt = Math.min(0.05, (now - dfx.last) / 1000); dfx.last = now; const g = dfx.g;
  g.clearRect(0, 0, innerWidth, innerHeight);
  for (let i = dfx.ps.length - 1; i >= 0; i--) {
    const p = dfx.ps[i]; p.life -= dt; if (p.life <= 0) { dfx.ps.splice(i, 1); continue; }
    p.vy += 520 * dt; p.vx *= 0.985; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
    g.globalAlpha = Math.min(1, p.life / 0.5); g.fillStyle = p.c;
    g.save(); g.translate(p.x, p.y); g.rotate(p.rot);
    if (p.star) { g.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, rr = k % 2 ? p.r * 0.45 : p.r * 1.6; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } g.closePath(); g.fill(); }
    else g.fillRect(-p.r, -p.r * 0.6, p.r * 2, p.r * 1.2);
    g.restore();
  }
  g.globalAlpha = 1;
  if (dfx.ps.length) dfx.raf = requestAnimationFrame(dfxTick); else { dfx.raf = 0; g.clearRect(0, 0, innerWidth, innerHeight); }
}
function decorateShopGrid() {
  const g = $('dshgrid'); if (!g) return;
  [...g.children].forEach((c, i) => c.style.setProperty('--i', i));
}
async function getCostume(id) {
  if (costPrep[id]) return costPrep[id];
  const c = COST_BY_ID[id];
  const g = await loadP(c.file);
  costPrep[id] = prepareChar(c.char, g);
  return costPrep[id];
}
async function equipCostume(id) {
  const c = COST_BY_ID[id]; if (!c || !costOwned(id) || costBusy) return;
  costData.equipped[c.char] = id; saveCostumes(); renderCostPick(); if (dsTab === 'costumes') renderCostShop();
  costBusy = true;
  try {
    const ch = await getCostume(id);
    if (costEquipped(c.char) !== id) return;
    const old = charCache[c.char];
    if (old !== ch) {
      if (!portraits['cos:' + id]) renderPortraits([['cos:' + id, ch]]);
      charCache[c.char] = ch;
      if (portraits['cos:' + id]) portraits[c.char] = portraits['cos:' + id];
      if (curChar === old) { if (old.model.parent) old.model.parent.remove(old.model); old.mixer.stopAllAction(); curChar = null; setCharacter(c.char, curScreen === 'menu' || curScreen === 'start' || curScreen === 'modes'); }
    }
  } catch (e) { console.warn('costume', e); }
  finally { costBusy = false; renderCostPick(); if (dsTab === 'costumes') renderCostShop(); }
}
function renderCostPick() {
  const wrap = $('costpick'); if (!wrap) return;
  const ch = state.char, list = COSTUMES.filter((c) => c.char === ch);
  wrap.classList.toggle('hidden', list.length < 2);
  if (list.length < 2) return;
  const eq = costEquipped(ch);
  $('costrow').innerHTML = list.map((c) => {
    const own = costOwned(c.id);
    return `<button class="tsw${c.id === eq ? ' on' : ''}${own ? '' : ' lock'}" data-cost="${c.id}" title="${c.name}" style="background:radial-gradient(circle at 35% 30%,#fff 0,${c.c} 60%)">${own ? '' : LOCK_SVG}</button>`;
  }).join('');
  $('costname').textContent = COST_BY_ID[eq].name;
  $('costrow').querySelectorAll('[data-cost]').forEach((b) => b.addEventListener('click', () => {
    AU.uiTap(); const id = b.dataset.cost;
    if (costOwned(id)) equipCostume(id); else { showScreen('dshop'); setShopTab('costumes'); }
  }));
}
function renderCostShop() {
  const g = $('dshgrid'); if (!g) return; paintDiamonds();
  shopCvs = [];
  g.innerHTML = COSTUMES.filter((c) => c.price > 0).map((c) => { // p35: base/default costumes are not sold; they stay free in Character Select
    const owned = costOwned(c.id), eq = costEquipped(c.char) === c.id, short = !owned && diaBank < c.price;
    const btn = eq ? '<button class="dbtn eq" disabled>✓ EQUIPPED</button>'
      : owned ? `<button class="dbtn own" data-ceq="${c.id}">EQUIP</button>`
      : costPend === c.id ? `<button class="dbtn conf" data-cbuy="${c.id}">CONFIRM? ${c.price}</button>`
      : `<button class="dbtn buy${short ? ' short' : ''}" data-cbuy="${c.id}" ${short ? 'disabled' : ''}>${DIA_SVG} ${c.price}</button>`;
    const img = portraits['cos:' + c.id] || (eq ? portraits[c.char] : '');
    return `<div class="dcard cost${eq ? ' on' : ''} ${rarCls(c.price)}" data-rar="${rarName(c.price)}">${rarTag(c.price)}${ownBadge(owned, eq)}<div class="cprev" style="--c:${c.c}">${img ? `<img alt="" src="${img}">` : '<span>${DRESS_SVG}</span>'}</div><b>${CHAR_DEFS[c.char].name} · ${c.name}</b>${btn}</div>`;
  }).join('');
  g.querySelectorAll('[data-ceq]').forEach((b) => b.addEventListener('click', () => { AU.uiTap(); equipCostume(b.dataset.ceq); }));
  g.querySelectorAll('[data-cbuy]').forEach((b) => b.addEventListener('click', () => {
    const c = COST_BY_ID[b.dataset.cbuy]; if (!c || costOwned(c.id)) return;
    if (costPend !== c.id) { costPend = c.id; AU.uiTap(); renderCostShop(); setTimeout(() => { if (costPend === c.id) { costPend = null; if (dsTab === 'costumes') renderCostShop(); } }, 3000); return; }
    costPend = null;
    if (diaBank < c.price) { renderCostShop(); return; }
    diaBank -= c.price; LS.set('tamakiDiamonds', diaBank); costData.owned.push(c.id); saveCostumes();
    AU.chime(); toast(`<span style="color:#4deaff">${DIA_SVG}</span> ${CHAR_DEFS[c.char].name} ${c.name} UNLOCKED`); paintDiamonds(); shopCelebrate();
    equipCostume(c.id);
  }));
  // lazy-load previews for costumes not yet rendered
  for (const c of COSTUMES) if (!portraits['cos:' + c.id] && !costPrep[c.id + ':loading']) {
    costPrep[c.id + ':loading'] = true;
    getCostume(c.id).then((ch) => { renderPortraits([['cos:' + c.id, ch]]); if (dsTab === 'costumes' && curScreen === 'dshop') renderCostShop(); }).catch(() => {});
  }
}
function renderPetShop() {
  const g = $('dshgrid'); if (!g) return; paintDiamonds();
  g.innerHTML = PETS.filter((p) => p.c).map((p) => {
    const owned = petData.owned.includes(p.id), eq = petData.equipped === p.id, short = !owned && diaBank < p.price;
    const btn = eq ? '<button class="dbtn eq" disabled>✓ EQUIPPED</button>'
      : owned ? `<button class="dbtn own" data-peq="${p.id}">EQUIP</button>`
      : petPend === p.id ? `<button class="dbtn conf" data-pbuy="${p.id}">CONFIRM? ${p.price}</button>`
      : `<button class="dbtn buy${short ? ' short' : ''}" data-pbuy="${p.id}" ${short ? 'disabled' : ''}>${DIA_SVG} ${p.price}</button>`;
    return `<div class="dcard${eq ? ' on' : ''} ${rarCls(p.price)}" data-rar="${rarName(p.price)}">${rarTag(p.price)}${ownBadge(owned, eq)}<canvas width="168" height="96" data-pp="${p.id}"></canvas><b>${p.name} PET</b>${btn}</div>`;
  }).join('') + `<div class="dcard r-common"><canvas width="168" height="96" data-pp="none"></canvas><b>NO PET</b>${petData.equipped === 'none' ? '<button class="dbtn eq" disabled>✓ EQUIPPED</button>' : '<button class="dbtn own" data-peq="none">EQUIP</button>'}</div>`;
  shopCvs = [...g.querySelectorAll('canvas[data-pp]')].map((c) => ({ c, g: c.getContext('2d'), d: PET_BY_ID[c.dataset.pp], pet: true }));
  g.querySelectorAll('[data-peq]').forEach((b) => b.addEventListener('click', () => { AU.uiTap(); equipPet(b.dataset.peq); }));
  g.querySelectorAll('[data-pbuy]').forEach((b) => b.addEventListener('click', () => {
    const p = PET_BY_ID[b.dataset.pbuy]; if (!p || petData.owned.includes(p.id)) return;
    if (petPend !== p.id) { petPend = p.id; AU.uiTap(); renderPetShop(); setTimeout(() => { if (petPend === p.id) { petPend = null; if (dsTab === 'pets') renderPetShop(); } }, 3000); return; }
    petPend = null;
    if (diaBank < p.price) { renderPetShop(); return; }
    diaBank -= p.price; LS.set('tamakiDiamonds', diaBank); petData.owned.push(p.id); petData.equipped = p.id; savePets(petData); setPet(p.id);
    AU.chime(); toast(`<span style="color:#4deaff">${DIA_SVG}</span> ${p.name} PET UNLOCKED`); paintDiamonds(); renderPetShop(); renderPetPick(); shopCelebrate();
  }));
}
// p33: BALLS tab (Slime Ball colors)
let ballData = loadBalls(), ballPend = null;
function equipBall(id) { if (!ballData.owned.includes(id) || !BALL_BY_ID[id]) return; ballData.equipped = id; saveBalls(ballData); if (dsTab === 'balls') renderBallShop(); }
function renderBallShop() {
  const g = $('dshgrid'); if (!g) return; paintDiamonds(); shopCvs = [];
  g.innerHTML = BALLS.map((b) => {
    const owned = ballData.owned.includes(b.id), eq = ballData.equipped === b.id, short = !owned && diaBank < b.price;
    const btn = eq ? '<button class="dbtn eq" disabled>✓ EQUIPPED</button>'
      : owned ? `<button class="dbtn own" data-beq="${b.id}">EQUIP</button>`
      : ballPend === b.id ? `<button class="dbtn conf" data-bbuy="${b.id}">CONFIRM? ${b.price}</button>`
      : `<button class="dbtn buy${short ? ' short' : ''}" data-bbuy="${b.id}" ${short ? 'disabled' : ''}>${DIA_SVG} ${b.price}</button>`;
    return `<div class="dcard${eq ? ' on' : ''} ${rarCls(b.price)}" data-rar="${rarName(b.price)}">${rarTag(b.price)}${ownBadge(owned, eq)}<div class="bprev">${ballImg(b)}</div><b>${b.name} BALL</b>${btn}</div>`;
  }).join('');
  g.querySelectorAll('[data-beq]').forEach((b) => b.addEventListener('click', () => { AU.uiTap(); equipBall(b.dataset.beq); }));
  g.querySelectorAll('[data-bbuy]').forEach((b) => b.addEventListener('click', () => {
    const t = BALL_BY_ID[b.dataset.bbuy]; if (!t || ballData.owned.includes(t.id)) return;
    if (ballPend !== t.id) { ballPend = t.id; AU.uiTap(); renderBallShop(); setTimeout(() => { if (ballPend === t.id) { ballPend = null; if (dsTab === 'balls') renderBallShop(); } }, 3000); return; }
    ballPend = null;
    if (diaBank < t.price) { renderBallShop(); return; }
    diaBank -= t.price; LS.set('tamakiDiamonds', diaBank); ballData.owned.push(t.id); ballData.equipped = t.id; saveBalls(ballData);
    AU.chime(); toast(`<span style="color:#4deaff">${DIA_SVG}</span> ${t.name} BALL UNLOCKED`); paintDiamonds(); renderBallShop(); shopCelebrate();
  }));
}
function setShopTab(t) {
  dsTab = t; trailPend = null; petPend = null; costPend = null; ballPend = null;
  $('dtabT').classList.toggle('on', t === 'trails'); $('dtabP').classList.toggle('on', t === 'pets'); $('dtabC').classList.toggle('on', t === 'costumes'); $('dtabB').classList.toggle('on', t === 'balls');
  renderTrailShop();
}
$('dtabT').addEventListener('click', () => { AU.uiTap(); setShopTab('trails'); });
$('dtabP').addEventListener('click', () => { AU.uiTap(); setShopTab('pets'); });
$('dtabC').addEventListener('click', () => { AU.uiTap(); setShopTab('costumes'); });
$('dtabB').addEventListener('click', () => { AU.uiTap(); setShopTab('balls'); });
setPet(petData.equipped);
// ---------- MOUNTS (Wave only) ----------
const MT = createMounts({ scene, loadP, getPlayer: () => player, getCurChar: () => curChar, blob });
if (MT.refund > 0) { diaBank += MT.refund; LS.set('tamakiDiamonds', diaBank); paintDiamonds(); setTimeout(() => toast(`<span style="color:#4deaff">${DIA_SVG}</span> Mounts moved to the Wave shop · ${MT.refund} diamonds refunded`), 1500); }
const isWaveMode = () => state.mode === 'wave' && !(STG && STG.active) && !(VB && VB.active);
function toggleMount() {
  if (!isWaveMode() || state.phase !== 'play' || rideActive()) return;
  if (MT.mounted()) { MT.dismount(); AU.uiTap(); }
  else if (MT.down()) toast('Your mount is resting until the next wave');
  else if (!MT.equipped()) { toast('Buy a mount in the wave shop'); }
  else MT.mount().then((ok) => { if (ok) { try { AU.pop(); } catch (e) {} } });
  mountUi(true);
}
const HORSE_SVG = '<svg class="mi" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20l1.6-6.5C5.4 12.6 5 11 5.6 9.4 6.5 7 9 6 11.5 6.3L14 4l1 2.3 3.6 2.2c.9.6 1.4 1.6 1.4 2.6v.4c0 .7-.6 1.2-1.3 1l-2.4-.6-.6 2.7L17 20M9 20l.6-4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
let _mtUi = null;
function mountUi(force) {
  if (!_mtUi) {
    const st = document.createElement('style');
    st.textContent = '#mountbtn{position:fixed;left:calc(34px + var(--sl,0px));bottom:calc(198px + var(--sb,0px));min-width:64px;padding:7px 11px;border-radius:14px;background:rgba(0,0,0,.45);border:2px solid rgba(255,255,255,.7);color:#fff;font-weight:900;font-size:12px;letter-spacing:.04em;display:flex;align-items:center;gap:5px;pointer-events:auto;touch-action:none;z-index:6;-webkit-user-select:none;user-select:none}'
      + '#mountbtn .mi{width:18px;height:18px}#mountbtn.on{background:rgba(255,190,80,.55);border-color:#ffe08a}#mountbtn.off{opacity:.45}'
      + '#mtrow{display:flex;align-items:center;gap:5px;margin-top:3px}#mtrow .mi{width:14px;height:14px;color:#ffd36a;flex:none}#mtbar{position:relative;flex:1;height:8px;border-radius:5px;background:rgba(0,0,0,.55);border:1.5px solid rgba(255,255,255,.85);overflow:hidden}#mtfill{position:absolute;inset:0;width:100%;background:linear-gradient(90deg,#ffb13d,#ffe14a);transition:width .15s}#mttxt{font-size:9px;font-weight:900;min-width:44px;text-align:right}#mtrow.down #mtfill{background:#777}#mtrow.down #mttxt{color:#ff8a8a}'
      + '#mtsbar{position:relative;flex:1;height:8px;border-radius:5px;background:rgba(0,0,0,.55);border:1.5px solid rgba(200,235,255,.9);overflow:hidden}#mtsfill{position:absolute;inset:0;width:100%;background:linear-gradient(90deg,#3fb4ff,#9fe6ff);transition:width .15s}'
      + 'body.inmenu #mountbtn{display:none!important}';
    document.head.appendChild(st);
    const b = document.createElement('div'); b.id = 'mountbtn'; b.className = 'hidden'; document.body.appendChild(b);
    b.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); toggleMount(); });
    const row = document.createElement('div'); row.id = 'mtrow'; row.className = 'hidden'; row.innerHTML = HORSE_SVG + '<div id="mtbar"><div id="mtfill"></div></div><span id="mttxt"></span><div id="mtsbar" class="hidden"><div id="mtsfill"></div></div>';
    const col = $('hpcol'); if (col) col.appendChild(row);
    _mtUi = { b, row, fill: row.querySelector('#mtfill'), txt: row.querySelector('#mttxt'), sbar: row.querySelector('#mtsbar'), sfill: row.querySelector('#mtsfill'), key: '' };
  }
  const def = MT.equipped(), show = !!def && isWaveMode() && (state.phase === 'play' || state.phase === 'pause' || state.phase === 'shop');
  const on = MT.mounted(), down = MT.down(), hp = Math.ceil(MT.hp()), mx = MT.maxHp();
  const busy = rideActive(), msx = mountShieldMax(), ms = Math.ceil(state.mShield || 0), key = [show, on, down, hp, mx, state.phase, busy, msx, ms].join('|');
  if (!force && key === _mtUi.key) return; _mtUi.key = key;
  _mtUi.b.classList.toggle('hidden', !show || state.phase !== 'play'); _mtUi.row.classList.toggle('hidden', !show);
  if (!show) return;
  _mtUi.b.className = (on ? 'on' : (down || busy) ? 'off' : '') + (state.phase !== 'play' ? ' hidden' : '');
  _mtUi.b.innerHTML = HORSE_SVG + (on ? 'DISMOUNT' : down ? 'RESTING' : 'MOUNT');
  _mtUi.row.classList.toggle('down', down);
  _mtUi.fill.style.width = (100 * Math.max(0, hp) / Math.max(1, mx)).toFixed(1) + '%';
  _mtUi.txt.textContent = down ? 'DOWN' : `${hp}/${mx}`;
  _mtUi.sbar.classList.toggle('hidden', !(msx > 0));
  if (msx > 0) _mtUi.sfill.style.width = (down ? 0 : 100 * Math.max(0, Math.min(ms, msx)) / msx).toFixed(1) + '%';
}
function equipTrail(id) { if (!trailData.owned.includes(id) || !TRAIL_BY_ID[id]) return; trailData.equipped = id; saveTrails(trailData); trailSys.setTrail(id); renderTrailPick(); renderTrailShop(); }
function renderTrailPick() {
  const row = $('trailrow'); if (!row) return;
  row.innerHTML = TRAILS.filter((t) => trailData.owned.includes(t.id)).map((t) => `<button class="tsw${t.id === trailData.equipped ? ' on' : ''}" data-trail="${t.id}" title="${t.name}" style="background:${t.css}">${t.id === 'none' ? '⊘' : ''}</button>`).join('');
  row.querySelectorAll('[data-trail]').forEach((b) => b.addEventListener('click', () => { AU.uiTap(); equipTrail(b.dataset.trail); }));
  const nm = $('trailname'); if (nm) nm.textContent = TRAIL_BY_ID[trailData.equipped].name;
}
let trailPend = null, trailPendT = 0, shopCvs = [], shopRaf = 0;
function renderTrailShop() {
  if (dsTab === 'pets') return renderPetShop();
  if (dsTab === 'balls') return renderBallShop();
  if (dsTab === 'costumes') return renderCostShop();
  const g = $('dshgrid'); if (!g) return;
  paintDiamonds();
  g.innerHTML = TRAILS.map((t) => {
    const owned = trailData.owned.includes(t.id), eq = trailData.equipped === t.id, short = !owned && diaBank < t.price;
    const btn = eq ? '<button class="dbtn eq" disabled>✓ EQUIPPED</button>'
      : owned ? `<button class="dbtn own" data-eq="${t.id}">EQUIP</button>`
      : trailPend === t.id ? `<button class="dbtn conf" data-buy="${t.id}">CONFIRM? ${t.price}</button>`
      : `<button class="dbtn buy${short ? ' short' : ''}" data-buy="${t.id}" ${short ? 'disabled' : ''}>${DIA_SVG} ${t.price}</button>`;
    return `<div class="dcard${t.premium ? ' prem' : ''}${eq ? ' on' : ''} ${rarCls(t.price)}" data-rar="${rarName(t.price)}">${rarTag(t.price)}${ownBadge(owned, eq)}<canvas width="168" height="96" data-pv="${t.id}"></canvas><b>${t.name}${t.premium ? ' ★' : ''}</b>${btn}</div>`;
  }).join('');
  shopCvs = [...g.querySelectorAll('canvas[data-pv]')].map((c) => ({ c, g: c.getContext('2d'), d: TRAIL_BY_ID[c.dataset.pv] }));
  g.querySelectorAll('[data-eq]').forEach((b) => b.addEventListener('click', () => { AU.uiTap(); equipTrail(b.dataset.eq); }));
  g.querySelectorAll('[data-buy]').forEach((b) => b.addEventListener('click', () => {
    const t = TRAIL_BY_ID[b.dataset.buy]; if (!t || trailData.owned.includes(t.id)) return;
    if (trailPend !== t.id) { trailPend = t.id; trailPendT = performance.now(); AU.uiTap(); renderTrailShop(); setTimeout(() => { if (trailPend === t.id && performance.now() - trailPendT >= 2900) { trailPend = null; renderTrailShop(); } }, 3000); return; }
    trailPend = null;
    if (diaBank < t.price) { renderTrailShop(); return; }
    diaBank -= t.price; LS.set('tamakiDiamonds', diaBank); trailData.owned.push(t.id); trailData.equipped = t.id; saveTrails(trailData); trailSys.setTrail(t.id);
    AU.chime(); toast(`<span style="color:#4deaff">${DIA_SVG}</span> ${t.name} TRAIL UNLOCKED`); paintDiamonds(); renderTrailShop(); renderTrailPick(); shopCelebrate();
  }));
}
function shopLoop(now) {
  shopRaf = 0; if (curScreen !== 'dshop') return;
  const t = now / 1000;
  decorateShopGrid();
  for (const s of shopCvs) { if (s.pet) drawPetPreview(s.g, s.d, t, s.c.width, s.c.height); else drawTrailPreview(s.g, s.d, t, s.c.width, s.c.height); }
  const hc = $('dhero') && $('dhero').querySelector('canvas[data-htrail]'); if (hc && hc.closest('.dhslide').classList.contains('on')) drawTrailPreview(hc.getContext('2d'), TRAIL_BY_ID[hc.dataset.htrail], t, 220, 110);
  if (modalPrev && modalPrev.g) { if (modalPrev.pet) drawPetPreview(modalPrev.g, modalPrev.d, t, 260, 130); else drawTrailPreview(modalPrev.g, modalPrev.d, t, 260, 130); }
  heroT += 1 / 60; if (heroT > 4.5) { heroT = 0; heroShow(heroI + 1); }
  shopRaf = requestAnimationFrame(shopLoop);
}
function openTrailShop() { buildHero(); ballPend = null; ballData = loadBalls(); trailPend = null; petPend = null; costPend = null; renderTrailShop(); if (!shopRaf) shopRaf = requestAnimationFrame(shopLoop); }
function clearDrops() { for (const d of drops) { scene.remove(d.mesh); scene.remove(d.glow); } drops.length = 0; for (const d of diamonds) scene.remove(d.mesh); diamonds.length = 0; }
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
  if (e.target && /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
  keys[e.code] = true;
  if (VB && VB.active) {
    if (e.code === 'KeyP' || e.code === 'Escape') togglePause();
    if (VB.spec && state.phase === 'play' && !e.repeat) {
      if (e.code === 'KeyE' || e.code === 'ArrowRight') VB.specCycle(1);
      if (e.code === 'KeyQ' || e.code === 'ArrowLeft') VB.specCycle(-1);
    }
    return;
  }
  if (e.code === 'Space') input.fire = true;
  if (e.code === 'KeyP') togglePause();
  if (e.code === 'KeyE' || e.code === 'KeyQ') {
    if (state.spectate && state.phase === 'play') { if (!e.repeat) cycleSpec(e.code === 'KeyE' ? 1 : -1); }
    else swapWeapon();
  }
  if ((e.code === 'ArrowLeft' || e.code === 'ArrowRight') && state.spectate && state.phase === 'play') {
    e.preventDefault(); if (!e.repeat) cycleSpec(e.code === 'ArrowRight' ? 1 : -1);
  }
  if (e.code === 'Tab') { e.preventDefault(); if (!e.repeat && state.phase === 'play' && !wheel.open) openWheel(null); }
  if (e.code === 'KeyG') doEmote();
  if (e.code === 'KeyM' && !e.repeat) toggleMount();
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
  const arena = state.mode === 'arena', spec = arena && state.spectate;
  if (spec && on) ['fire', 'auto', 'swap', 'reload', 'emote', 'stickhint', 'ammo'].forEach((id) => { const el = $(id); if (el) el.classList.add('hidden'); });
  const ah = $('arenahud'); if (ah) ah.classList.toggle('hidden', !(on && arena));
  const st = $('stats'); if (st) st.classList.toggle('hidden', !!(on && arena));
  ['specbar', 'specprev', 'specnext'].forEach((id) => { const el = $(id); if (el) el.classList.toggle('hidden', !(on && spec)); });
  if (!on || !spec) { const d = $('downmsg'); if (d && !arena) d.classList.add('hidden'); }
}

function startGame() {
  if (state.mode !== 'arena') { $('restart').textContent = 'RETRY'; $('overmenu').textContent = 'MAIN MENU'; }
  podClear(); podS.pending = null;
  startViewOffset(false); if (curChar) curChar.model.rotation.y = 0;
  if (state.mode === 'volley' && VB) {
    clearArena(true);
    for (const e of enemies) { scene.remove(e.obj); if (e.shadow) scene.remove(e.shadow); } enemies.length = 0; purgeHumans();
    for (const b of bullets) scene.remove(b.mesh); bullets.length = 0;
    clearOrbs(); clearPowers(); clearDrops(); clearStatuses(true);
    ['start', 'over', 'paused', 'shop'].forEach((id) => $(id).classList.add('hidden'));
    showScreen(null); closeWheel(false); playControls(false);
    marker.visible = false; laser.visible = false; bubble.visible = false; auraRing.visible = false; pulseRing.visible = false;
    AU.pauseMusic(false);
    VB.start();
    return;
  }
  clearArena(true);
  for (const e of enemies) { scene.remove(e.obj); if (e.shadow) scene.remove(e.shadow); } enemies.length = 0; purgeHumans();
  for (const b of bullets) scene.remove(b.mesh); bullets.length = 0;
  for (const b of eBullets) killSpit(b); eBullets.length = 0;
  clearInkSplat();
  for (const c of coins) scene.remove(c.mesh); coins.length = 0;
  clearOrbs(); clearSpikes(); clearPowers(); state.xp = Q.has('lv') ? XP_AT[Math.max(0, Math.min(MAX_LEVEL, +Q.get('lv')) - 1)] : 0; state.level = Q.has('lv') ? Math.max(1, Math.min(MAX_LEVEL, +Q.get('lv'))) : 1;
  clearDrops();
  state.boost = {}; state.shStep = -1; state.maxHp = 100; MT.equip('none'); state.run = { mshield: 0, xp: 0, pet: 0 }; state.mShield = 0; // p31 mounts are run-only; p30 run-only upgrades reset every run
  state.score = 0; state.wave = 0; state.hp = state.maxHp; state.shots = 0; state.kills = 0;
  state.coins = Q.has('coins') ? +Q.get('coins') : 0;
  state.upg = {}; state.slots = ['m9']; state.equipped = 'm9'; state.pending = null; state.shield = 0; state.shieldMax = 0; state.hitT = 99; state.emoting = false;
  clearStatuses(true); state.charmImmune = 0; state.statusImmune = 0;
  resetAmmo();
  player.position.set(0, 0, 0); player.rotation.y = 0; rideReset(); MT.resetRun();
  setCharacter(state.char, false);
  equipWeapon('m9');
  ['start', 'over', 'paused', 'shop'].forEach((id) => $(id).classList.add('hidden'));
  showScreen(null); closeWheel(false);
  if (state.mode !== 'arena') localStorage.setItem('tamakiGames', +(localStorage.getItem('tamakiGames') || 0) + 1);
  AU.pauseMusic(false); AU.setMusic('battle');
  playControls(true);
  updateHud();
  state.phase = 'play';
  if (state.mode === 'arena') startArena();
  else nextWave();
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
$('cm-idle').addEventListener('click', () => { AU.uiTap(); setPreviewAnim(false); });
$('cm-dance').addEventListener('click', () => { AU.uiTap(); setPreviewAnim(true); });
(function () { // drag / swipe the model to spin it (touch + mouse) with gentle inertia
  const z = $('cspin'); if (!z) return;
  z.addEventListener('pointerdown', (e) => { spin.drag = e.pointerId; spin.lx = e.clientX; spin.lt = performance.now(); spin.vel = 0; try { z.setPointerCapture(e.pointerId); } catch (er) {} e.preventDefault(); const h = $('cspinhint'); if (h) h.classList.add('gone'); });
  z.addEventListener('pointermove', (e) => {
    if (spin.drag !== e.pointerId) return;
    const now = performance.now(), dx = e.clientX - spin.lx, dt = Math.max(8, now - spin.lt) / 1000;
    spin.yaw += dx * 0.012; spin.vel = Math.max(-9, Math.min(9, 0.6 * spin.vel + 0.4 * (dx * 0.012 / dt))); spin.lx = e.clientX; spin.lt = now;
  });
  const up = (e) => { if (spin.drag !== e.pointerId) return; spin.drag = null; if (performance.now() - spin.lt > 90) spin.vel = 0; };
  z.addEventListener('pointerup', up); z.addEventListener('pointercancel', up);
  z.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
})();
document.querySelectorAll('#chars button').forEach((b) => {
  b.addEventListener('click', () => { if (state.phase === 'ready' || state.phase === 'loading') { setCharacter(b.dataset.char, spin.dance); spin.vel = 0; } });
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
  if (state.mode === 'arena' && arenaMatch && AMMO_CLASS[id] && AMMO_CLASS[id] !== 'pistol') arenaMatch.nonPistol = true;
  weaponHold = weaponMeshes[id];
  if (weaponHold) weaponHold.visible = state.phase !== 'ready' && state.phase !== 'dead' && state.downT <= 0 && !state.spectate;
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
  equipWeapon('m9');
  maybeEmergencyAmmo();
}
// ---------- p30: Spike Shield spikes + mount shield ----------
let mShieldHitT = 99, spikeCd = 0;
const spikes = [];
let spikeGeo = null, spikeMat = null;
function fireSpikes() {
  const st = SHIELD_STEPS[state.shStep]; if (!st || !st.spikes || spikeCd > 0) return;
  spikeCd = st.spikes.cd;
  if (!spikeGeo) { spikeGeo = new THREE.ConeGeometry(0.07, 0.5, 5); spikeGeo.rotateX(Math.PI / 2); spikeMat = new THREE.MeshStandardMaterial({ color: 0xe8eef5, metalness: 0.7, roughness: 0.3, emissive: 0x556677, emissiveIntensity: 0.4 }); }
  const n = st.spikes.n, ox = player.position.x, oz = player.position.z, oy = player.position.y + (MT.mounted() ? 1.3 : 0.8);
  const near = enemies.filter((e) => !e.dying && Math.hypot(e.obj.position.x - ox, e.obj.position.z - oz) < st.spikes.r + 1.5).sort((a, b) => Math.hypot(a.obj.position.x - ox, a.obj.position.z - oz) - Math.hypot(b.obj.position.x - ox, b.obj.position.z - oz));
  for (let i = 0; i < n; i++) {
    const tgt = near.length ? near[i % Math.min(near.length, 6)] : null;
    const ang = tgt ? Math.atan2(tgt.obj.position.x - ox, tgt.obj.position.z - oz) + (Math.random() - 0.5) * 0.12 : (i / n) * Math.PI * 2;
    let m = spikes.find((s) => !s.on);
    if (!m) { m = { mesh: new THREE.Mesh(spikeGeo, spikeMat), on: false }; scene.add(m.mesh); spikes.push(m); }
    m.on = true; m.life = st.spikes.r / st.spikes.spd + 0.05; m.hit = new Set(); m.dmg = 3 + state.wave * 0.25;
    m.vx = Math.sin(ang) * st.spikes.spd; m.vz = Math.cos(ang) * st.spikes.spd;
    m.mesh.visible = true; m.mesh.position.set(ox, oy, oz); m.mesh.rotation.set(0, ang, 0);
  }
  try { AU.pop(); } catch (e) {}
}
function tickSpikes(dt) {
  spikeCd -= dt;
  for (const s of spikes) {
    if (!s.on) continue;
    s.life -= dt; s.mesh.position.x += s.vx * dt; s.mesh.position.z += s.vz * dt;
    for (const e of enemies) {
      if (e.dying || s.hit.has(e)) continue;
      if (Math.hypot(e.obj.position.x - s.mesh.position.x, e.obj.position.z - s.mesh.position.z) < (e.r || 0.5) + 0.25 && Math.abs((e.obj.position.y || 0) - player.position.y) < 3) {
        s.hit.add(e); damageEnemy(e, s.dmg, null);
        e.kv = { x: s.vx * 0.12, z: s.vz * 0.12 };
      }
    }
    if (s.life <= 0) { s.on = false; s.mesh.visible = false; }
  }
}
function clearSpikes() { for (const s of spikes) { s.on = false; s.mesh.visible = false; } }
function tickMountShield(dt) {
  const mx = mountShieldMax();
  if (mx <= 0 || !MT.mounted() || MT.down()) return;
  if (state.mShield > mx) state.mShield = mx;
  mShieldHitT += dt;
  if (mShieldHitT >= 4 && state.mShield < mx) state.mShield = Math.min(mx, state.mShield + 22 * dt);
}
function hurt(amt, opts = {}) {
  if (state.phase !== 'play' || state.downT > 0) return;
  state.hitT = 0;
  if (state.mode !== 'arena') amt *= 1 - 0.06 * bt('red');
  if (amt > 0 && !opts.soft) fireSpikes(); // p30: Spike Shield answers every hit taken
  if (MT.mounted() && !opts.soft && amt > 0) { // the mount's shield, then its HP bar, takes the hit first
    if (state.mShield > 0) { const ab = Math.min(state.mShield, amt); state.mShield -= ab; amt -= ab; mShieldHitT = 0; }
    const r = amt > 0 ? MT.absorb(amt) : 0;
    if (!opts.soft) { $('flash').style.opacity = 0.6; setTimeout(() => ($('flash').style.opacity = 0), 100); }
    if (r < 0) { toast(`${HORSE_SVG} ${MT.equipped().name} IS DOWN · back next wave`); try { AU.explosion(0.35); } catch (e) {} burst(tmpV2.set(player.position.x, 0.8, player.position.z), 0xffd36a, 12, 4); }
    mountUi(true);
    return;
  }
  if (state.shield > 0) {
    const ab = Math.min(state.shield, amt);
    state.shield -= ab; amt -= ab;
  }
  if (amt > 0) state.hp -= amt;
  if (opts.minHp != null) state.hp = Math.max(opts.minHp, state.hp);
  const hb = $('hpbar'); hb.classList.remove('hit'); void hb.offsetWidth; hb.classList.add('hit');
  updateHud();
  if (!opts.soft) { $('flash').style.opacity = 1; setTimeout(() => ($('flash').style.opacity = 0), 120); }
  if (state.hp <= 0) {
    if (state.mode === 'arena') { if (arenaPlayer) arenaDown(arenaPlayer, 'world', null); }
    else gameOver();
  }
}
function giveWeapon(id) {
  const d = WEAPON_DEFS[id];
  if (state.slots.includes(id)) { // already holding it: a pickup tops up that gun's reserve instead
    if (!d.infinite) { state.ammo[id].reserve += d.ammoPack || 30; updateHud(); }
    return 'ammo';
  }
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
  if (w >= 5) counts.ink = Math.min(1 + Math.floor((w - 5) * 0.5), 4); // Black Ink Slime from wave 5: 1, 1, 2, 2, 3, 3, 4 ...
  if (w >= 12) counts.zgun = Math.min(2 + Math.floor((w - 12) * 0.6), 9);
  const used = (counts.zgun || 0) + counts.green + counts.red + counts.pink + counts.yellow + counts.purple + counts.white + (counts.ink || 0);
  counts.blue = Math.max(0, total - used);
  return counts;
}
let spawnQueue = [];
let spawnTimer = 0;
function nextWave() {
  if (state.mode === 'arena') return;
  if (allGunsDry()) {
    if (!state.slots.includes('m9')) {
      if (state.slots.length < MAX_SLOTS) state.slots.push('m9');
      else state.slots[0] = 'm9';
    }
    state.ammo.m9.mag = WEAPON_DEFS.m9.mag;
    state.ammo.m9.reserve = Math.max(state.ammo.m9.reserve, WEAPON_DEFS.m9.startReserve);
    equipWeapon('m9');
  }
  state.wave++;
  MT.newWave(); state.mShield = mountShieldMax(); mountUi(true); // mounts return at full HP every wave
  const plan = wavePlan(state.wave);
  for (const w of [5, 10, 15, 20]) if (state.wave >= w) ach('wave' + w);
  spawnQueue = [];
  for (const k of Object.keys(plan)) for (let i = 0; i < (plan[k] || 0); i++) spawnQueue.push(k);
  for (let i = spawnQueue.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [spawnQueue[i], spawnQueue[j]] = [spawnQueue[j], spawnQueue[i]]; }
  if (state.wave >= 30 && (state.wave - 30) % 3 === 0) spawnQueue.push('reaper'); // Lord C: wave 30 and every 3rd wave after (popped first)
  spawnTimer = 0.8;
  const b = $('wavebanner'); b.textContent = 'WAVE ' + state.wave; b.style.opacity = 1; setTimeout(() => (b.style.opacity = 0), 1400);
  updateHud();
}
// ---------- p37: armed Zorg gunmen (Wave 12+) and Lord C, the Reaper boss (Wave 30+) ----------
const HUM_GUN = {
  laser_pistol: { snd: 'laser', ideal: [5.8, 9.5], range: 15, speed: 27, rate: 0.46, burst: 1, pause: [0, 0], dmg: (w) => 3.4 + w * 0.28, spread: 0.035, pellets: 1, flash: 0xff2a55, big: 0.6 },
  rifle: { snd: 'plasma', ideal: [8.5, 13], range: 20, speed: 31, rate: 0.13, burst: 4, pause: [0.95, 1.5], dmg: (w) => 4.2 + w * 0.36, spread: 0.04, pellets: 1, flash: 0x66ff77, big: 0.8 },
  pulverizer: { snd: 'shotgun', ideal: [2.8, 6.0], range: 9.5, speed: 25, rate: 1.55, burst: 1, pause: [0, 0.5], dmg: (w) => 1.9 + w * 0.17, spread: 0.17, pellets: 8, flash: 0xffd890, big: 1.2 },
  ak47: { snd: 'ar', ideal: [4.5, 7.5], range: 22, speed: 29, rate: 0.12, burst: 5, pause: [0.9, 1.3], dmg: (w) => 6 + w * 0.3, spread: 0.045, pellets: 1, flash: 0xffd890, big: 0.95 },
};
const humanGuns = new Set();
const HUM_RED = new THREE.Color(0x601414), HUM_REAPER = new THREE.Color(0x2a0008);
function purgeHumans() {
  for (const g of humanGuns) scene.remove(g); humanGuns.clear();
  if (reaperUi) { reaperUi.tint.classList.remove('on', 'low'); reaperUi.banner.classList.remove('on'); }
}
const SKULL_SVG = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 2C6.9 2 3.5 5.6 3.5 10.2c0 2.6 1.1 4.5 2.9 5.7V19c0 .6.4 1 1 1H9v1.4c0 .3.3.6.6.6h.8c.3 0 .6-.3.6-.6V20h2v1.4c0 .3.3.6.6.6h.8c.3 0 .6-.3.6-.6V20h1.6c.6 0 1-.4 1-1v-3.1c1.8-1.2 2.9-3.1 2.9-5.7C20.5 5.6 17.1 2 12 2zM8.2 13.3c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm7.6 0c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zM12 14l1.3 2.4h-2.6z" fill="#ff5a5a"/></svg>';
let reaperUi = null;
function reaperUiInit() {
  if (reaperUi) return reaperUi;
  const st = document.createElement('style');
  st.textContent = '#reapertint{position:fixed;inset:0;z-index:12;pointer-events:none;opacity:0;transition:opacity .5s;background:radial-gradient(ellipse at center,rgba(20,0,30,.35) 0%,rgba(8,0,14,.9) 100%)}#reapertint.on{opacity:1}#reapertint.low{opacity:.2}'
    + '#reaperbanner{position:fixed;left:0;right:0;top:30%;z-index:31;pointer-events:none;text-align:center;font-weight:900;font-size:38px;letter-spacing:.14em;color:#ff3b4c;text-shadow:0 0 18px #b0001c,0 4px 12px #000;opacity:0;transform:scale(1.25);transition:opacity .45s,transform .9s}#reaperbanner.on{opacity:1;transform:scale(1)}';
  document.head.appendChild(st);
  const tint = document.createElement('div'); tint.id = 'reapertint';
  const banner = document.createElement('div'); banner.id = 'reaperbanner'; banner.textContent = 'THE REAPER HAS COME';
  document.body.append(tint, banner);
  reaperUi = { tint, banner };
  return reaperUi;
}
function reaperIntro() {
  const u = reaperUiInit();
  u.tint.classList.remove('low'); u.tint.classList.add('on'); u.banner.classList.add('on');
  try { AU.reaper(); } catch (er) {}
  setTimeout(() => { u.banner.classList.remove('on'); }, 2700);
  setTimeout(() => { u.tint.classList.remove('on'); if (enemies.some((x) => x.kind === 'reaper' && !x.dying)) u.tint.classList.add('low'); }, 2300);
}
function pickHumanGun() {
  const w = state.wave, pw = [Math.max(20, 70 - (w - 12) * 6), 25 + Math.min(15, (w - 12)), Math.min(42, 15 + (w - 12) * 3)];
  let r = Math.random() * (pw[0] + pw[1] + pw[2]);
  if ((r -= pw[0]) < 0) return 'laser_pistol';
  return (r - pw[1]) < 0 ? 'rifle' : 'pulverizer';
}
let humAnchor = null;
function spawnHuman(kind, at) {
  const boss = kind === 'reaper', ch = charCache[boss ? 'lordc' : 'zorg'];
  if (!ch) return spawnEnemy('blue', at);
  const def = SLIME[kind], w = Math.max(1, state.wave);
  let p = at;
  if (!p) {
    if (!boss && humAnchor && humAnchor.wave === state.wave && Math.random() < 0.6 && enemies.some((x) => x.kind === 'zgun' && !x.dying)) p = resolvePosPub(humAnchor.x + (Math.random() - 0.5) * 5, humAnchor.z + (Math.random() - 0.5) * 5, 0.6);
    else p = spawnAroundPlayer(player.position.x, player.position.z, boss ? 15 : 14, boss ? 20 : 26, 0.7);
    if (!boss) humAnchor = { x: p.x, z: p.z, wave: state.wave };
  }
  const obj = new THREE.Group(), g = SkeletonUtils.clone(ch.model);
  g.position.set(0, ch.baseY != null ? ch.baseY : 0, 0); g.rotation.set(0, 0, 0); g.visible = true;
  const mats = [];
  g.traverse((m) => { if (m.isMesh && m.material) { m.frustumCulled = false; const mm = m.material; const cl = Array.isArray(mm) ? mm.map((x) => x.clone()) : mm.clone(); m.material = cl; for (const x of (Array.isArray(cl) ? cl : [cl])) { if (x.emissive) { x.emissive.copy(boss ? HUM_REAPER : HUM_RED); x.userData.eb = x.emissive.clone(); if (boss && x.color) x.color.multiplyScalar(0.5); mats.push(x); } } } });
  let hand = null; g.traverse((o) => { if (o.isBone && /RightHand$/.test(o.name)) hand = o; });
  const mixer = new THREE.AnimationMixer(g), actions = {};
  for (const c of ch.gltf.animations) actions[c.name] = mixer.clipAction(c);
  obj.add(g);
  const base = boss ? 1.5 : 1;
  obj.scale.setScalar(base);
  obj.position.set(p.x, at && at.y != null ? at.y : 0, p.z);
  scene.add(obj);
  const gid = boss ? 'ak47' : pickHumanGun(), gg = HUM_GUN[gid];
  const gun = cloneGun(gid); gun.visible = true; if (boss) gun.scale.setScalar(1.35); humanGuns.add(gun);
  const hp = boss ? Math.round(1800 + 220 * w) : Math.round(def.hp(w));
  const e = {
    obj, model: g, kind, hum: true, hp, maxHp: hp, speed: boss ? 2.5 + Math.min(w * 0.01, 0.4) : 3.2 + Math.min(w * 0.05, 1.2), tank: boss, fly: 0,
    phase: Math.random() * 6, hitT: 0, r: boss ? 0.85 : 0.5, h: 1.7, shadow: blob(boss ? 2.1 : 1.25), dying: 0, atkCd: 0, falling: false, yaw: null, rush: 0,
    char: { actions, mixer, hand }, gun, gid, g: gg, mats, base, kick: 0, shootT: 0, sd: Math.random() < 0.5 ? 1 : -1, sdT: 1 + Math.random() * 2, fireCd: boss ? 2.2 : 0.7 + Math.random() * 0.9, burstLeft: gg.burst, intro: boss ? 1.6 : 0.6,
  };
  e.char.mixer.timeScale = 1;
  playAction(e.char, 'Idle_9', 0.01, false, e);
  enemies.push(e);
  if (boss) reaperIntro();
  return e;
}
function resolvePosPub(x, z, r) { const tmp = { position: { x, z, y: 0 } }; constrain(tmp, r); return { x: tmp.position.x, z: tmp.position.z }; }
function humanFire(e, dist) {
  const g = e.g, boss = e.kind === 'reaper';
  e.gun.updateMatrixWorld(true);
  const muzzle = _mz.copy(e.gun.userData.muzzle).applyMatrix4(e.gun.matrixWorld);
  const lp = leadPt(muzzle, g.speed);
  _bd.set(lp.x - muzzle.x, lp.y + (MT.mounted() ? 1.25 : 0.95) - muzzle.y, lp.z - muzzle.z).normalize();
  _bd.applyAxisAngle(_Y, (Math.random() * 2 - 1) * 0.02);
  _rt.crossVectors(_bd, _Y).normalize(); _upv.crossVectors(_rt, _bd).normalize();
  const dmg = g.dmg(state.wave), lz = e.gid === 'laser_pistol';
  for (let i = 0; i < g.pellets; i++) {
    scatterDir(_dir.copy(_bd), _rt, _upv, g.spread);
    const kind = lz ? 'laser_pistol' : e.gid === 'rifle' ? 'plasma' : 'bullet';
    const b = getBulletMesh(kind, lz ? LASER_LEN.laser_pistol : (e.gid === 'pulverizer' ? TRACER_LEN.shotgun : TRACER_LEN.rifle), lz ? LASER_W.laser_pistol : (e.gid === 'pulverizer' ? TRACER_W.shotgun : TRACER_W.rifle));
    b.position.copy(muzzle); b.lookAt(muzzle.x + _dir.x, muzzle.y + _dir.y, muzzle.z + _dir.z);
    eBullets.push({ mesh: b, v: b.userData.v.copy(_dir).multiplyScalar(g.speed), life: (g.range * 1.2) / g.speed, gun: true, dmg, age: 0 });
  }
  if (dist < 30) AU.shot(g.snd);
  flashFx(muzzle, g.big, g.flash, 0.06);
  e.kick = Math.min(0.3, e.kick + 0.12 + (e.gid === 'pulverizer' ? 0.12 : 0)); e.shootT = 0.3;
}
function stepGunBolt(b, dt, playing) {
  if (b.age != null) { b.age += dt; const u = b.mesh.userData; if (u && u.st) u.st.scale.z = Math.min(u.len, 0.3 + b.age * 34); }
  const px = b.mesh.position.x, pz = b.mesh.position.z;
  const wall = segmentHit(px - b.v.x * dt, pz - b.v.z * dt, px, pz, b.mesh.position.y);
  if (wall) { b.mesh.position.set(wall.x, b.mesh.position.y, wall.z); impactWall(b.mesh.position, b.v.x, b.v.z); return true; }
  if (playing && !rideActive()) {
    const mnt = MT.mounted(), dx = px - player.position.x, dz = pz - player.position.z, dy = b.mesh.position.y - (player.position.y + (mnt ? 1.2 : 0.9)), hr = mnt ? 1.0 : 0.62;
    if (dx * dx + dz * dz + dy * dy < hr * hr) { hurt(b.dmg); return true; }
  }
  return b.life <= 0 || b.mesh.position.y < 0;
}
function humanTick(e, dt, playing) {
  const o = e.obj, ch = e.char;
  ch.mixer.update(dt);
  if (e.dying) {
    if (!e.dead) { e.dead = true; e.dying = 1.3; playAction(ch, 'Dead', 0.08, true, e); e.gun.visible = false; humanGuns.delete(e.gun); scene.remove(e.gun); e.shadow.visible = false;
      if (e.kind === 'reaper' && reaperUi) { reaperUi.tint.classList.remove('on', 'low'); } }
    e.dying -= dt;
    if (e.dying < 0.3) o.scale.setScalar(Math.max(0.01, e.base * e.dying / 0.3));
    if (e.dying <= 0) { for (const m of e.mats) m.dispose(); return true; }
    return false;
  }
  const dx = player.position.x - o.position.x, dz = player.position.z - o.position.z, dist = Math.hypot(dx, dz) || 0.001, g = e.g, boss = e.kind === 'reaper';
  if (e.burn > 0 && state.phase === 'play') {
    e.burn -= dt; e.burnT = (e.burnT || 0) - dt;
    if (e.burnT <= 0) { e.burnT = 0.5; burst(tmpV.copy(o.position).setY(0.8), 0xff6a00, 4, 2); damageEnemy(e, (0.6 + state.wave * 0.1) * dmgMult(), e.burnBy); if (e.dying) return false; }
  }
  e.intro -= dt; e.shootT -= dt; e.sdT -= dt;
  const los = !blockedBetween(o.position.x, o.position.z, player.position.x, player.position.z, Math.max(o.position.y, player.position.y) + 1.0);
  let mx = 0, mz = 0, spd = e.speed, moving = false;
  if (playing) {
    const cg = hasSurfaces() ? climbGoal(o.position.x, o.position.z, o.position.y, player.position.x, player.position.z, player.position.y) : null;
    if (cg) { const s = steerSeek(o.position.x, o.position.z, cg.x, cg.z, 2.6, o.position.y); mx = s.x; mz = s.z; moving = true; }
    else if (!los || dist > g.ideal[1] || boss) { const s = steerSeek(o.position.x, o.position.z, player.position.x, player.position.z, 2.6, o.position.y); mx = s.x; mz = s.z; moving = true; }
    else if (dist < g.ideal[0] && !boss) { mx = -dx / dist; mz = -dz / dist; spd *= 0.85; moving = true; }
    else {
      if (e.sdT <= 0) { e.sd = -e.sd; e.sdT = 1.2 + Math.random() * 2.2; }
      mx = -dz / dist * e.sd; mz = dx / dist * e.sd; spd *= boss ? 0.3 : 0.5; moving = true;
    }
    if (e.intro > 0) spd *= 0.6;
    const hurt25 = boss && e.hp < e.maxHp * 0.25; if (hurt25) spd *= 0.72;
    if (moving) {
      const nx = o.position.x + mx * spd * dt, nz = o.position.z + mz * spd * dt;
      if (!segmentHit(o.position.x, o.position.z, o.position.x + mx * 0.7, o.position.z + mz * 0.7, o.position.y + 0.9)) { o.position.x = nx; o.position.z = nz; }
      else if (e.sdT > 0.4) { e.sd = -e.sd; e.sdT = 0.4; }
    }
    if (dist > 36 && !boss) { const np = spawnAroundPlayer(player.position.x, player.position.z, 14, 20, e.r); o.position.x = np.x; o.position.z = np.z; }
  }
  if (e.kv && !e.tank) { o.position.x += e.kv.x * dt; o.position.z += e.kv.z * dt; const k = Math.exp(-6 * dt); e.kv.x *= k; e.kv.z *= k; if (Math.abs(e.kv.x) + Math.abs(e.kv.z) < 0.05) e.kv = null; } else if (e.kv) e.kv = null;
  for (const f of enemies) {
    if (f === e || f.dying || f.fly) continue;
    const sx = o.position.x - f.obj.position.x, sz = o.position.z - f.obj.position.z, sd = Math.hypot(sx, sz), min = e.r + f.r + 0.2;
    if (sd > 0.001 && sd < min) { o.position.x += (sx / sd) * (min - sd) * 0.5; o.position.z += (sz / sd) * (min - sd) * 0.5; }
  }
  constrain(o, e.r);
  if (hasSurfaces()) settle(o, dt);
  const want = Math.atan2(dx, dz);
  e.yaw = e.yaw == null ? want : angLerp(e.yaw, want, Math.min(1, dt * 8)); o.rotation.y = e.yaw;
  // shooting: only with a clear line of sight, inside the gun's range
  if (playing && los && e.intro <= 0 && dist < g.range && dist > 1.0 && Math.abs(o.position.y - player.position.y) < 3.2) {
    e.fireCd -= dt;
    if (e.fireCd <= 0) {
      humanFire(e, dist); e.burstLeft--;
      if (e.burstLeft <= 0) { e.burstLeft = g.burst; e.fireCd = g.rate + g.pause[0] + Math.random() * (g.pause[1] - g.pause[0]); } else e.fireCd = g.rate;
    }
  } else if (e.fireCd < 0.25) e.fireCd = 0.25;
  const shooting = e.shootT > 0;
  playAction(ch, shooting ? 'Run_and_Shoot' : (moving && spd > 0.6 ? (boss ? 'Walking' : 'Running') : 'Idle_9'), 0.14, false, e);
  if (boss) ch.mixer.timeScale = hurt25 ? 0.78 : 1;
  e.kick *= Math.exp(-18 * dt);
  if (ch.hand) {
    o.updateMatrixWorld(true);
    ch.hand.matrixWorld.decompose(handPos, handQ, tmpS);
    aimEuler.set(shooting ? -e.kick * 1.1 : 0.35, o.rotation.y + (shooting ? 0 : 0.15), 0, 'YXZ');
    e.gun.quaternion.setFromEuler(aimEuler);
    e.gun.position.copy(handPos).add(handOffP.clone().multiplyScalar(e.base).applyQuaternion(e.gun.quaternion));
    e.gun.position.x -= Math.sin(o.rotation.y) * e.kick; e.gun.position.z -= Math.cos(o.rotation.y) * e.kick;
    e.gun.visible = true;
  }
  e.shadow.position.set(o.position.x, o.position.y + 0.02, o.position.z);
  e.hitT -= dt; const fl = e.hitT > 0;
  if (fl !== e.fl) { e.fl = fl; for (const m of e.mats) { if (fl) m.emissive.setRGB(1, 1, 1); else m.emissive.copy(m.userData.eb); } }
  return false;
}
function onHumanDeath(e) {
  if (e.kind !== 'reaper') return;
  addDiamonds(50);
  toast(`<span style="color:#4deaff">${DIA_SVG}</span> LORD C DEFEATED · +50 DIAMONDS`);
  try { AU.explosion(1.35); } catch (er) {}
  career.wave.bosses = (career.wave.bosses || 0) + 1; saveCareer();
}
function spawnEnemy(kind, at) {
  if (kind === 'zgun' || kind === 'reaper') return spawnHuman(kind, at);
  const def = SLIME[kind] || SLIME.blue;
  const rp = activeMap === 'xmas' ? reinProto[kind] : null;
  const proto = rp || slimeProto[kind] || slimeProto.blue;
  const obj = new THREE.Group();
  const m = proto.clone(true);
  m.traverse((o) => { if (o.isMesh && o.material) { o.material = rp ? reindeerMat(o.material, kind) : o.material.clone(); if (kind === 'ink' && !rp) inkify(o.material); } });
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
    obj, model: m, proto, kind, hp: baseHp, maxHp: baseHp, speed, tank: !!def.tank, fly,
    phase: Math.random() * 6, hitT: 0, r: slimeSize[kind].r * sc, h: slimeSize[kind].h,
    shadow: blob(def.shadow * sc), dying: 0, atkCd: 0.5 + Math.random(),
    falling: !!(at && at.falling), vy: at && at.falling ? 0 : 0,
    yaw: null, rush: 0,
  };
  if (kind === 'yellow') {
    const cargo = (rp ? reinProto.blue : slimeProto.blue).clone(true);
    cargo.scale.setScalar(0.55);
    cargo.position.set(0, -0.28, 0);
    cargo.traverse((o) => { if (o.isMesh && o.material) { o.material = rp ? reindeerMat(o.material, 'blue') : o.material.clone(); o.frustumCulled = false; } });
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
    const drop = Math.max(1, Math.round(base * (1 + (state.wave - 1) * 0.2) * coinMult() * (e.mini ? 0.35 : 1)));
    spawnCoins(p, drop); maybeDrop(p); maybeDiamond(e, p);
    if (state.mode !== 'arena') spawnOrbs(p, e.mini ? 1 : (XP_VAL[e.kind] || 1));
    const by = e.lastBy;
    if (by && WEAPON_DEFS[by]) { wKills[by] = (wKills[by] || 0) + 1; LS.set('tamakiWKills', wKills); }
    if (state.mode !== 'arena' && state.mode !== 'volley') {
      if (by && WEAPON_DEFS[by]) career.wave.byGun[by] = (career.wave.byGun[by] || 0) + 1;
      if (e.kind === 'purple' && !e.mini) career.wave.bosses = (career.wave.bosses || 0) + 1;
      saveCareer();
    }
    ach('first_blood');
    const life = +(localStorage.getItem('tamakiKills') || 0) + state.kills;
    if (life >= 100) ach('kills100'); if (life >= 1000) ach('kills1000');
    if (by && AMMO_CLASS[by] === 'sniper' && classKills('sniper') >= 50) ach('sniper');
    if (by && AMMO_CLASS[by] === 'explosive' && classKills('explosive') >= 50) ach('boom');
    burst(p, (SLIME[e.kind] || SLIME.blue).color, 16, 5); updateHud();
    if (e.hum) onHumanDeath(e);
    onSlimeDeath(e);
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
  updateXpHud();
  setPop('score', state.score); setPop('wave', state.wave); setPop('coin', state.coins); setPop('dia', diaBank);
  const hpPct = Math.max(0, (state.hp / state.maxHp) * 100);
  $('hpfill').style.width = hpPct + '%'; $('hpghost').style.width = hpPct + '%';
  $('hptext').textContent = Math.max(0, Math.ceil(state.hp));
  $('hpbar').classList.toggle('low', hpPct <= 30);
  const shOn = state.shieldMax > 0;
  $('shbar').classList.toggle('hidden', !shOn);
  $('shfill').style.width = shOn ? Math.max(0, (state.shield / state.shieldMax) * 100) + '%' : '0';
  if (state.mode === 'arena') $('hplbl').textContent = displayName();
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
  clearInkSplat();
  clearStatuses(true);
  clearStatuses(true);
  state.phase = 'dead';
  const ot = $('overtitle'); if (ot) ot.textContent = 'GAME OVER';
  const os = $('oversub'); if (os) os.classList.remove('hidden');
  const ob = $('overboard'); if (ob) ob.classList.add('hidden'); $('over').classList.remove('ao');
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
  noteWaveProgress();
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
  pistols: ['m9', 'glock', 'deagle', 'python', 'benelli', 'mark_v1', 'duley_boy'],
  smgs: ['mp5', 'type100', 'uzi', 'draco', 'mp40', 'scorpion', 'p100'],
  rifles: ['ak47', 'sig552', 'aug', 'rifle', 'high_power_ar', 'm16', 'phantom', 'scar_s', 'g6', 'scar_h'],
  shotguns: ['mossberg', 'spas', 'aa12', 'm80', 'm10', 'bulldog', 'pulverizer'],
  snipers: ['tac_sniper', 'barrett', 's99', 'l87', 'spec_ops'],
  lmgs: ['rpd', 'mg42', 'm249', 'pkm'],
  experimental: ['glitter', 'laser_pistol', 'laser_rifle', 'sound_blaster'],
  launchers: ['rpg7', 'javelin', 'm202', 'a4'],
  player: [], shields: [],
};
const GUN_TABS = ['pistols', 'smgs', 'rifles', 'lmgs', 'shotguns', 'snipers', 'launchers', 'experimental'];
function openShop() {
  if (state.mode === 'arena') return;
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
    (d.laser || d.gl || d.burn || d.pierce ? `<div class="st"><span>MODS</span><b>${[d.laser && 'LASER', d.gl && 'GRENADE', d.burn && 'FIRE', d.pierce && 'PIERCING'].filter(Boolean).join(' · ')}</b></div>` : '');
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
  $('shopmsg').innerHTML = (state.waveBonus ? 'Wave ' + state.wave + ' clear bonus +' + state.waveBonus + ' ' + COIN_SVG + ' · ' : '') +
    'LV ' + state.level + ' · ' + (state.slots.length >= MAX_SLOTS ? 'Four guns max · a 5th replaces your equipped ' + WEAPON_DEFS[state.equipped].name : 'Carrying ' + state.slots.length + ' / ' + MAX_SLOTS + ' guns');
  if (isGun) renderGunTab(row);
  else if (shopTab === 'player') renderPlayerTab(row);
  else if (shopTab === 'shields') renderShieldTab(row);
  else if (shopTab === 'mounts') renderMountsTab(row);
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
      btn = state.level < gunLv(id) ? `<button class="gbtn lock" disabled>${LOCK_SVG} LV ${gunLv(id)}</button>` : `<button class="gbtn buy" data-buy="${id}" ${base.price > state.coins ? 'disabled' : ''}>${lab}</button>`;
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
    else if (state.level < upgLv(id, i)) { btn = `<button class="gub lock" disabled>${LOCK_SVG} LV ${upgLv(id, i)}</button>`; cls = 'locked'; }
    else if (!owned) { btn = `<button class="gub lock" disabled>${LOCK_SVG} ${pr}</button>`; cls = 'locked'; }
    else if (!prevOk) { btn = `<button class="gub lock" disabled>${LOCK_SVG} TIER ${['I', 'II'][i - 1]}</button>`; cls = 'locked'; }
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
    if (b.gl && !a.gl) ch.push('+GRENADE LAUNCHER'); if (b.burn && !a.burn) ch.push('+FIRE ROUNDS'); if (b.pierce && !a.pierce) ch.push('+PASSES THROUGH ENEMIES');
    const fx = has ? 'Active' : ch.join(' · ');
    return `<div class="gup ${cls}"><span class="gtier">${['I', 'II', 'III'][i]}</span><div class="gupt"><b>${nm}</b><small>${fx}</small></div>${btn}</div>`;
  }).join('');
}
function renderSide(side) { side.innerHTML = ''; side.classList.add('hidden'); }
// p31: MOUNTS tab in the wave shop — run-only coin purchases
const HORSE_TAB_SVG = '<svg class="mi" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20l1.6-6.5C5.4 12.6 5 11 5.6 9.4 6.5 7 9 6 11.5 6.3L14 4l1 2.3 3.6 2.2c.9.6 1.4 1.6 1.4 2.6v.4c0 .7-.6 1.2-1.3 1l-2.4-.6-.6 2.7L17 20M9 20l.6-4.5" fill="none" stroke="#ffd36a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function renderMountsTab(row) {
  const cur = MT.equipped(), stat = (lab, pct, val) => `<span>${lab}</span><i><s style="width:${pct}%"></s></i><em>${val}</em>`;
  for (const m of MOUNTS) {
    const mine = !!cur && cur.id === m.id, short = state.coins < m.price;
    const c = document.createElement('div'); c.className = 'card wide wmcard' + (mine ? ' owned' : '');
    c.style.setProperty('--mc', m.c);
    const img = MT.thumbs[m.id];
    const btn = mine ? '<button class="util" disabled>✓ YOURS THIS RUN</button>'
      : `<button class="util" data-wm="${m.id}" ${short ? 'disabled' : ''}>${cur ? 'SWITCH  ' : 'BUY  '}${m.price} ${COIN_SVG}</button>`;
    c.innerHTML = `<div class="wmprev">${img ? `<img alt="" src="${img}">` : HORSE_TAB_SVG}</div><b>${HORSE_TAB_SVG} ${m.name}</b>`
      + `<div class="mstats">${stat('HP', MT.statPct(m, 'hp'), m.hp)}${stat('SPEED', MT.statPct(m, 'speed'), '×' + m.speed)}${stat('ARMOR', MT.statPct(m, 'dr'), Math.round(m.dr * 100) + '%')}</div>` + btn;
    row.appendChild(c);
  }
  const note = document.createElement('div'); note.className = 'card wide wmnote';
  note.innerHTML = `<b>THIS RUN ONLY</b><div class="meta">${cur ? 'Your mount: ' + cur.name + '. ' : ''}Use the MOUNT button during the wave to ride. Buying another mount replaces this one. Mounts reset when a new run starts.</div>`;
  row.appendChild(note);
  row.querySelectorAll('[data-wm]').forEach((b) => b.addEventListener('click', () => shopMount(b.dataset.wm)));
  if (MOUNTS.some((m) => !MT.thumbs[m.id])) MT.renderThumbs(MOUNTS.map((m) => m.id)).then(() => { if (shopTab === 'mounts' && state.phase === 'shop') renderShop(); }).catch(() => {});
}
function shopMount(id) {
  const m = MOUNT_BY_ID[id]; if (!m || state.phase !== 'shop' || state.coins < m.price) return;
  const cur = MT.equipped(); if (cur && cur.id === id) return;
  state.coins -= m.price; if (MT.mounted()) MT.dismount(true);
  MT.buy(id); state.mShield = mountShieldMax();
  AU.chime(); toast(`${HORSE_SVG} ${m.name} IS YOURS THIS RUN${cur ? ' · replaced ' + cur.name : ''}`);
  renderShop(); updateHud(); mountUi(true);
}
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
  row.appendChild(runUpgCard('xp')); row.appendChild(runUpgCard('pet'));
  row.querySelectorAll('[data-hp]').forEach((b) => b.addEventListener('click', shopHealth));
  row.querySelectorAll('[data-boost]').forEach((b) => b.addEventListener('click', () => shopBoost(b.dataset.boost)));
  bindRunUpg(row);
}
function renderShieldTab(row) {
  SHIELD_STEPS.forEach((st, i) => {
    const has = state.shStep >= i, next = state.shStep + 1 === i;
    const c = document.createElement('div'); c.className = 'card wide shcard' + (has ? ' owned' : '') + (!has && !next ? ' locked' : '');
    c.style.setProperty('--shc', st.css);
    const fx = st.spikes ? 'Absorbs ' + st.max + ' dmg · keeps the flame aura · every hit taken fires ' + st.spikes.n + ' spikes at nearby slimes' : st.burn ? 'Absorbs ' + st.max + ' dmg · pushes slimes back · burns slimes near you' : st.push ? 'Absorbs ' + st.max + ' dmg · auto-pushes nearby slimes back' + (st.push.dmg ? ' harder & more often' : '') : 'Absorbs ' + st.max + ' damage · recharges after 4s';
    c.innerHTML = `<b><span class="dot"></span>${st.name}</b><div class="meta">STEP ${i + 1} / ${SHIELD_STEPS.length}<br>${fx}</div>` +
      `<button class="util" data-shstep="${i}" ${!next || state.coins < st.price ? 'disabled' : ''}>${has ? (state.shStep === i ? '✓ ACTIVE' : '✓ DONE') : next ? 'UPGRADE  ' + st.price : LOCK_SVG + ' LOCKED'}</button>`;
    row.appendChild(c);
  });
  const rp = 20 + state.wave * 2;
  const rc = document.createElement('div'); rc.className = 'card wide';
  rc.innerHTML = `<b>SHIELD REFILL</b><div class="meta">${state.shieldMax ? Math.ceil(state.shield) + ' / ' + state.shieldMax : 'Buy a shield first'}</div><button class="util" data-sh="refill" ${state.shieldMax && state.shield < state.shieldMax && state.coins >= rp ? '' : 'disabled'}>REFILL  ${rp}</button>`;
  row.appendChild(rc);
  row.appendChild(runUpgCard('mshield'));
  row.querySelectorAll('[data-shstep]').forEach((b) => b.addEventListener('click', () => shopShield(+b.dataset.shstep)));
  row.querySelectorAll('[data-sh]').forEach((b) => b.addEventListener('click', () => shopShield('refill')));
  bindRunUpg(row);
}
const RUN_ICON = {
  mshield: '<svg class="mi" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l8 3v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10v-6z" fill="#7fd0ff" stroke="#eaf7ff" stroke-width="1.2" stroke-linejoin="round"/><path d="M6 19l1.3-5C6.6 13 6.4 12 6.8 11 7.4 9.6 9 9 10.6 9.2L12.3 7.6l.7 1.6 2.6 1.6c.6.4 1 1.1 1 1.8 0 .5-.4.8-.9.7l-1.7-.4-.4 1.9L14.6 19M9.4 19l.4-3.2" fill="none" stroke="#123a5a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  xp: '<svg class="mi" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.7 6.2 6.3.6-4.8 4.4 1.4 6.3L12 16.7 6.4 20l1.4-6.3L3 9.3l6.3-.6z" fill="#c58bff" stroke="#f2e2ff" stroke-width="1.1" stroke-linejoin="round"/></svg>',
  pet: '<svg class="mi" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="14.5" r="4.2" fill="#ffb3d9" stroke="#fff" stroke-width="1.1"/><circle cx="6.3" cy="9" r="2" fill="#ffb3d9" stroke="#fff" stroke-width="1"/><circle cx="17.7" cy="9" r="2" fill="#ffb3d9" stroke="#fff" stroke-width="1"/><circle cx="9.6" cy="5.6" r="1.7" fill="#ffb3d9" stroke="#fff" stroke-width="1"/><circle cx="14.4" cy="5.6" r="1.7" fill="#ffb3d9" stroke="#fff" stroke-width="1"/></svg>',
};
function runUpgDesc(k, t) {
  if (k === 'mshield') return t ? `Mount shield ${RUN_UPG.mshield.tiers[t - 1].max} · recharges after 4s` : 'A shield bar for your mount';
  if (k === 'xp') return t ? `Each XP orb worth ×${RUN_UPG.xp.tiers[t - 1].mult}` : 'Raises the value of XP orbs';
  return t ? `Pet range ${RUN_UPG.pet.tiers[t - 1].range} · pickup speed ×${RUN_UPG.pet.tiers[t - 1].spd}` : 'Pet picks up from farther away and faster';
}
function runUpgCard(k) {
  const U = RUN_UPG[k], t = runT(k), maxed = t >= U.tiers.length, nx = maxed ? null : U.tiers[t];
  const c = document.createElement('div'); c.className = 'card wide' + (t ? ' owned' : '');
  let hint = '';
  if (k === 'mshield' && !MT.equipped()) hint = '<br><span class="runhint">' + HORSE_SVG + ' No mount bought yet · get one in the MOUNTS tab of this shop</span>';
  if (k === 'pet' && pet.id === 'none') hint = '<br><span class="runhint">' + RUN_ICON.pet + ' No pet equipped · equip one in Character Select</span>';
  c.innerHTML = `<b>${RUN_ICON[k]} ${U.name}</b><div class="pips">${U.tiers.map((_, i) => `<i class="${i < t ? 'on' : ''}"></i>`).join('')}<span>TIER ${t}/${U.tiers.length}</span></div>` +
    `<div class="meta">Now: ${t ? runUpgDesc(k, t) : 'none'}${maxed ? '' : '<br>Next: ' + runUpgDesc(k, t + 1)}${hint}</div>` +
    `<button class="boost" data-run="${k}" ${maxed || state.coins < nx.price ? 'disabled' : ''}>${maxed ? 'MAXED' : 'TIER ' + (t + 1) + '  ' + nx.price}</button>`;
  return c;
}
function bindRunUpg(row) { row.querySelectorAll('[data-run]').forEach((b) => b.addEventListener('click', () => shopRunUpg(b.dataset.run))); }
function shopRunUpg(k) {
  const U = RUN_UPG[k], t = runT(k); if (!U || t >= U.tiers.length) return;
  const pr = U.tiers[t].price; if (state.coins < pr) return;
  state.coins -= pr; if (!state.run) state.run = { mshield: 0, xp: 0, pet: 0 }; state.run[k] = t + 1;
  if (k === 'mshield') { state.mShield = Math.max(state.mShield || 0, U.tiers[t].max); mShieldHitT = 99; }
  AU.chime(); renderShop(); updateHud(); mountUi(true);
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
  career.wave.powers = (career.wave.powers || 0) + 1; saveCareer();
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
    ach('shield1'); if (st.push) ach('knock'); if (i === 5) ach('flame');
  }
  AU.chime();
  renderShop(); updateHud();
}
function shopBuy(id) {
  const d = WEAPON_DEFS[id];
  if (state.slots.includes(id) || state.coins < d.price || state.level < gunLv(id)) return;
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
  if (u[i] || (i > 0 && !u[i - 1]) || state.coins < upgPrice(id, i) || state.level < upgLv(id, i)) return;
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
Object.defineProperty(window, '__stage', { get() { return STG; } });
Object.defineProperty(window, '__career', { get() { return career; } });
Object.defineProperty(window, '__auditAch', { get() { return auditAchievements; } });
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
let bloom = 0, bloomHold = 0, kickCam = 0, gunKick = 0, glT = 0;
let fireCd = 0, flashT = 0, target = null, faceAngle = 0, reloadT = 0, reloadMax = 1;
let burstLeft = 0, burstWid = '';
function startReload(t) { reloadT = t; reloadMax = t; burstLeft = 0; AU.reloadClick(false); }
function canManualReload() {
  if (state.phase !== 'play' || state.sleepT > 0 || state.freezeT > 0) return false;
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


let _rideHud = null;
function rideHudEl() {
  if (_rideHud) return _rideHud;
  const el = document.createElement('div'); el.id = 'ridehud';
  el.style.cssText = 'position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 76px);transform:translateX(-50%);z-index:30;display:none;pointer-events:none;padding:6px 16px;border-radius:999px;background:rgba(26,16,48,.82);border:2px solid #ffc61a;color:#ffe14a;font:900 15px/1.2 "Arial Black",Impact,sans-serif;letter-spacing:.04em;white-space:nowrap;text-shadow:0 2px 0 #5a0010';
  const st = document.createElement('style'); st.textContent = '#ridehud.go{border-color:#b6ff7a;color:#b6ff7a;animation:rhp .6s ease-in-out infinite alternate}@keyframes rhp{to{transform:translateX(-50%) scale(1.08)}}';
  document.head.appendChild(st); document.body.appendChild(el); el._t = null; return (_rideHud = el);
}
function angLerp(a, b, t) { let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI; if (d < -Math.PI) d += Math.PI * 2; return a + d * t; }

function update(dt) {
  tickTrail(dt); tickPet(dt);
  tickAiShields();
  if (VB && VB.active) { VB.update(dt); return; }
  if (STG && STG.active) { STG.update(dt); return; }
  const playing = state.phase === 'play';
  const alive = playing && state.downT <= 0 && !state.spectate;

  if (state.phase === 'shop') {
    state.shopT -= dt;
    $('shoptimer').textContent = Math.max(0, Math.ceil(state.shopT));
    if (state.shopT <= 0) closeShop();
  }

  let mx = input.mx, my = input.my, mvx = 0, mvz = 0;
  if (keys.KeyA || keys.ArrowLeft) mx -= 1; if (keys.KeyD || keys.ArrowRight) mx += 1;
  if (keys.KeyW || keys.ArrowUp) my -= 1; if (keys.KeyS || keys.ArrowDown) my += 1;
  const mag = Math.min(1, Math.hypot(mx, my));
  let moving = false;
  const asleep = playing && (state.sleepT > 0 || state.freezeT > 0);
  if (playing && state.freezeT > 0) {
    state.freezeT -= dt;
    if (state.freezeT <= 0) { state.freezeT = 0.0001; clearStatuses(); }
  } else if (playing && state.sleepT > 0) {
    state.sleepT -= dt;
    if (state.sleepT <= 0) { state.sleepT = 0.0001; clearSleep(); }
  } else if (playing && state.charmT > 0 && !rideActive()) {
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
    if (state.charmT <= 0) { state.charmT = 0.0001; clearCharm(); }
  } else if (alive && mag > 0.12 && rideActive()) {
    faceAngle = Math.atan2(mx, my); // riding: the stick only turns/aims, the car or slide moves you
  } else if (alive && mag > 0.12) {
    const n = Math.hypot(mx, my); const vx = (mx / n) * mag, vz = (my / n) * mag;
    const speed = (mag > 0.6 ? 5.2 : 2.4) * (1 + 0.08 * bt('spd')) * ((WEAPON_DEFS[state.equipped] || {}).moveMult || 1) * MT.speedMult();
    player.position.x += vx * speed * dt; player.position.z += vz * speed * dt;
    constrain(player, MT.mounted() ? 0.6 : 0.45);
    mvx = vx * speed; mvz = vz * speed;
    faceAngle = Math.atan2(vx, vz); moving = true;
  }
  // Circus rides (coaster / water slide): they own the player's position while riding
  const rideWas = rideActive();
  const ride = rideStep(state.phase === 'pause' ? 0 : dt, player, { canBoard: alive && !asleep && state.charmT <= 0 && state.mode !== 'arena', dead: state.phase === 'dead', end: state.phase !== 'play' && state.phase !== 'pause' && state.phase !== 'dead' });
  if (ride) { if (!(alive && mag > 0.12)) faceAngle = ride.heading; if (!rideWas) { state.emoting = false; $('emote').classList.remove('on'); } if (MT.mounted()) MT.dismount(); } // mounts can't board rides
  else if (hasSurfaces()) settle(player, dt);
  if (MT.mounted() && (!isWaveMode() || state.phase === 'ready' || state.phase === 'dead')) MT.dismount();
  if (MT.mounted() && state.phase !== 'pause') MT.update(dt, mvx, mvz);
  mountUi();
  { const el = rideHudEl(); const tx = state.phase === 'play' || ride ? rideHud(player) : null; if (tx !== el._t) { el._t = tx; el.textContent = tx || ''; el.style.display = tx ? 'block' : 'none'; el.classList.toggle('go', !!tx && /^BOARD/.test(tx)); } }
  if (playing) {
    state.charmImmune = Math.max(0, (state.charmImmune || 0) - dt);
    state.statusImmune = Math.max(0, (state.statusImmune || 0) - dt);
  }
  const chOn = state.charmT > 0;
  charmHearts.forEach((h, i) => {
    h.visible = chOn;
    if (!chOn) return;
    const a = performance.now() / 1000 * 2.6 + i * 1.26;
    h.position.set(player.position.x + Math.cos(a) * 0.45, player.position.y + 1.55 + Math.sin(a * 1.7 + i) * 0.22, player.position.z + Math.sin(a) * 0.45);
    h.rotation.y += dt * 4;
  });
  const zzOn = state.sleepT > 0;
  sleepZs.forEach((z, i) => {
    z.visible = zzOn;
    if (!zzOn) return;
    const a = performance.now() / 1000 * 1.6 + i * 0.9;
    z.position.set(player.position.x + 0.15 + i * 0.18, player.position.y + 1.85 + i * 0.22 + Math.sin(a) * 0.08, player.position.z + 0.1);
    z.lookAt(camera.position);
    z.material.opacity = 0.55 + 0.45 * Math.abs(Math.sin(a * 2));
  });

  tickPowers(state.phase === 'pause' ? 0 : dt, playing);

  const wdef = state.mode === 'arena' ? WEAPON_DEFS[state.equipped] : ws(state.equipped);
  target = null; let best = wdef.range * wdef.range;
  if (alive && state.mode === 'arena') {
    for (const e of livingCombatants()) {
      if (e.isPlayer) continue;
      const dx = e.obj.position.x - player.position.x, dz = e.obj.position.z - player.position.z;
      const d2 = dx * dx + dz * dz;
      if (d2 < best && canSee(arenaPlayer || { obj: player, downT: 0 }, e)) { best = d2; target = e; }
    }
  } else if (alive) for (const e of enemies) {
    if (e.dying) continue;
    const dx = e.obj.position.x - player.position.x, dz = e.obj.position.z - player.position.z;
    const d2 = dx * dx + dz * dz;
    const aimY = e.obj.position.y + e.obj.scale.y * e.h * 0.5;
    const losY = (player.position.y > 0.3 || (!e.fly && e.obj.position.y > 0.3)) ? Math.max(player.position.y, aimY - 0.3) + 0.9 : Math.max(0.9, aimY * 0.7);
    if (d2 < best && !blockedBetween(player.position.x, player.position.z, e.obj.position.x, e.obj.position.z, losY)) { best = d2; target = e; }
  }
  const wammo = state.ammo[state.equipped];
  const canShoot = alive && !asleep && reloadT <= 0 && (wammo.mag > 0 || wdef.infinite);
  const shooting = playing && canShoot && (input.fire || (input.auto && target));
  if (shooting && target) faceAngle = Math.atan2(target.obj.position.x - player.position.x, target.obj.position.z - player.position.z);
  if (state.phase !== 'dead') player.rotation.y = angLerp(player.rotation.y, faceAngle, Math.min(1, dt * 14));

  if (alive) {
    if (shooting || moving) { state.emoting = false; $('emote').classList.remove('on'); }
    if (state.emoting && MT.mounted()) state.emoting = false;
    if (state.emoting) playAction(curChar, danceName(state.char));
    else if (shooting) playAction(curChar, 'Run_and_Shoot');
    else playAction(curChar, moving && !MT.mounted() ? (mag > 0.6 ? 'Running' : 'Walking') : 'Idle_9');
  }

  if (state.phase !== 'pause') {
    if (!state.spectate && curChar) { curChar.mixer.update(dt); MT.seat(); }
    if (state.mode === 'arena') for (const f of fighters) if (f.char) f.char.mixer.update(dt);
  }
  if (player.userData.shadow) player.userData.shadow.position.set(player.position.x, player.position.y + 0.02, player.position.z);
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
      auraRing.position.set(player.position.x, player.position.y + 0.05, player.position.z);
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
    pulseRing.position.set(player.position.x, player.position.y + 0.07, player.position.z);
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
  if (playing && state.mode === 'wave') { tickSpikes(dt); tickMountShield(dt); }
  if (bubble) {
    const on = state.shield > 0 && state.phase !== 'ready' && state.phase !== 'dead';
    bubble.visible = on;
    if (on) {
      bubble.position.copy(player.position); bubble.position.y += 0.9;
      bubble.scale.setScalar(1.05 + Math.sin(performance.now() / 250) * 0.05);
      bubble.material.opacity = 0.15 + 0.1 * (state.shield / Math.max(1, state.shieldMax));
    }
  }

  // weapon follow
  gunKick *= Math.exp(-18 * dt); kickCam *= Math.exp(-14 * dt);
  if (curChar && weaponHold && curChar.hand) {
    player.updateMatrixWorld(true);
    curChar.hand.matrixWorld.decompose(handPos, handQ, tmpS);
    const yaw = player.rotation.y + (shooting ? 0 : 0.15);
    const pitch = shooting ? -gunKick * 1.1 : 0.35;
    aimEuler.set(pitch, yaw, 0, 'YXZ');
    weaponHold.quaternion.setFromEuler(aimEuler);
    weaponHold.position.copy(handPos).add(handOffP.clone().applyQuaternion(weaponHold.quaternion));
    weaponHold.position.x -= Math.sin(yaw) * gunKick; weaponHold.position.z -= Math.cos(yaw) * gunKick;
    weaponHold.visible = state.phase !== 'ready' && state.phase !== 'dead' && state.downT <= 0 && !state.spectate;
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
  if (burstLeft > 0 && (!playing || !canShoot || burstWid !== state.equipped)) burstLeft = 0;
  if ((shooting || burstLeft > 0) && fireCd <= 0 && wammo.mag > 0) {
    if (wdef.burst) { // 3-round burst: one trigger pull fires the full burst, then the burst cooldown
      if (burstLeft <= 0) { burstLeft = wdef.burst; burstWid = state.equipped; }
      burstLeft--; fireCd = burstLeft > 0 ? (wdef.burstGap || 0.07) : wdef.rate;
    } else fireCd = wdef.rate;
    wammo.mag--;
    AU.shot(SND[state.equipped], state.equipped === 'mp5' && state.upg.mp5 && state.upg.mp5[1]);
    if (!wdef.infinite && wammo.mag <= 0 && wammo.reserve > 0) startReload(wdef.reload);
    else if (wdef.infinite && wammo.mag <= 0) startReload(wdef.reload);
    updateHud();
    const muzzle = _mz.copy(weaponHold.userData.muzzle).applyMatrix4(weaponHold.matrixWorld);
    const sid = state.equipped, cls = AMMO_CLASS[sid];
    if (target) _bd.copy(bodyCenter(target, tmpV)).sub(muzzle).normalize();
    else _bd.set(Math.sin(player.rotation.y), 0, Math.cos(player.rotation.y));
    _rt.crossVectors(_bd, _Y).normalize(); _upv.crossVectors(_rt, _bd).normalize();
    // sprayed shots really miss at range; the touch-aim lock only tightens the cone a little (15%)
    const cone = coneOf(sid, wdef, bloom, moving) * (target && wdef.pellets <= 1 ? 0.85 : 1);
    const isJav = sid === 'javelin';
    const isR = !isJav && (cls === 'explosive' || wdef.splash >= 1.7);
    const pl = sid === 'rifle', gl = sid === 'glitter';
    for (let i = 0; i < firePellets(sid); i++) {
      scatterDir(_dir.copy(_bd), _rt, _upv, cone);
      const dmg = shotDamage(sid), splash = wdef.splash, wid = sid;
      if (wdef.sonic) { spawnSonic(muzzle, _bd, dmg, wdef.range, sid); continue; }
      if (isJav) {
        const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.38, 3, 6), rocketMat); b.position.copy(muzzle); scene.add(b);
        const lock = target ? bodyCenter(target, new THREE.Vector3()).setY(0.15) : muzzle.clone().addScaledVector(new THREE.Vector3(Math.sin(player.rotation.y), 0, Math.cos(player.rotation.y)), Math.min(10, wdef.range));
        lock.y = 0.15;
        const p0 = muzzle.clone();
        const p3 = lock;
        const p1 = p0.clone().add(new THREE.Vector3(0, 11, 0)).addScaledVector(new THREE.Vector3(p3.x - p0.x, 0, p3.z - p0.z).normalize(), 1.2);
        const p2 = p3.clone().add(new THREE.Vector3(0, 9, 0));
        const dist = p0.distanceTo(p3);
        bullets.push({ mesh: b, kind: 'javelin', t: 0, dur: Math.min(1.55, Math.max(0.95, 0.85 + dist * 0.035)), p0, p1, p2, p3, lockE: target, dmg, splash, wid, smoke: [], smokeT: 0, life: 2.2, src: 'player' });
      } else if (isR) {
        const b = new THREE.Mesh(bulletGeo, rocketMat); b.position.copy(muzzle); scene.add(b); b.scale.set(1.6, 1.6, 1.6);
        bullets.push({ mesh: b, v: _dir.clone().multiplyScalar(22), life: (wdef.range * 1.15) / 22, dmg, splash, burn: wdef.burn, wid, kind: 'rocket', smoke: [], smokeT: 0, src: 'player', origin: muzzle.clone() });
      } else {
        const lz = LASER_CORE[sid] ? sid : null;
        const b = getBulletMesh(lz || (gl ? 'glitter' : pl ? 'plasma' : 'bullet'), lz ? LASER_LEN[lz] : (TRACER_LEN[cls] || 1.2), lz ? LASER_W[lz] : (TRACER_W[cls] || 0.05));
        b.position.copy(muzzle); b.lookAt(muzzle.x + _dir.x, muzzle.y + _dir.y, muzzle.z + _dir.z);
        bullets.push({ mesh: b, v: b.userData.v.copy(_dir).multiplyScalar(32), life: (wdef.range * 1.15) / 32, dmg, splash, burn: wdef.burn, wid, kind: 'bullet', glit: gl, smoke: null, smokeT: 0, src: 'player', origin: muzzle.clone(), age: 0, pierce: wdef.pierce ? 1 : 0, hitSet: wdef.pierce ? new Set() : null });
      }
    }
    bloomHold = Math.min(0.45, 0.16 + wdef.rate * 0.5);
    bloom = Math.min(bloomCap(wdef, cls), bloom + bloomAdd(wdef, cls));
    kickCam = Math.min(0.14, kickCam + wdef.recoil * 0.1);
    gunKick = Math.min(0.3, gunKick + wdef.recoil * 0.28);
    flashFx(muzzle, FLASH_SIZE[cls] || 0.8, sid === 'glitter' ? GLIT_COLS[(Math.random() * 6) | 0] : (wdef.sonic ? 0x7df9ff : LASER_COL[sid] || 0xffd890), 0.06);
    if (sid === 'glitter') for (let gi = 0; gi < 3; gi++) glitterTrail(muzzle);
    flashLight.position.copy(muzzle); flashLight.intensity = 6; flashT = 0.05;
    ejectShell(muzzle, player.rotation.y, sid);
    state.shots++;
    if (state.mode === 'arena') markShot(player.position.x, player.position.z);
    ensureBeretta();
  } else if (playing && (input.fire || (input.auto && target)) && wammo.mag <= 0 && wammo.reserve > 0 && reloadT <= 0) {
    startReload(wdef.reload); updateHud();
  } else if (playing && input.fire && wammo.mag <= 0 && reloadT <= 0 && !wdef.infinite && wammo.reserve <= 0) { AU.emptyClick(); ensureBeretta(); }
  else if (playing) ensureBeretta();
  flashT -= dt; if (flashT <= 0) flashLight.intensity = 0;
  bloomHold -= dt; if (bloomHold <= 0) bloom = Math.max(0, bloom - bloomCap(wdef, AMMO_CLASS[state.equipped]) * 1.8 * dt);
  // grenade launcher: every 3s while firing
  glT -= dt;
  if (wdef.gl && shooting && glT <= 0 && weaponHold) {
    glT = 3; AU.shot('launcher');
    const m0 = weaponHold.userData.muzzle.clone().applyMatrix4(weaponHold.matrixWorld);
    const gd = target ? bodyCenter(target, tmpV).sub(m0).normalize().clone() : new THREE.Vector3(Math.sin(player.rotation.y), 0, Math.cos(player.rotation.y));
    gd.y = Math.max(0.35, gd.y + 0.45);
    gd.normalize();
    const g = new THREE.Mesh(bulletGeo, nadeMat); g.scale.setScalar(1.9); g.position.copy(m0); scene.add(g);
    bullets.push({ mesh: g, v: gd.multiplyScalar(16), life: 1.8, dmg: (6 + state.wave * 0.5) * dmgMult(), splash: 2.4, wid: state.equipped, kind: 'nade', grav: 18, src: 'player' });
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
          freeBullet(b); bullets.splice(i, 1); continue;
        }
      } else {
        if (b.grav) b.v.y -= b.grav * dt;
        b.mesh.position.addScaledVector(b.v, dt);
        if (b.glit && Math.random() < 0.85) glitterTrail(b.mesh.position);
        if (b.age != null) { b.age += dt; const u = b.mesh.userData; u.st.scale.z = Math.min(u.len, 0.3 + b.age * 34); }
        if (b.kind === 'rocket' || b.kind === 'nade') {
          b.smokeT = (b.smokeT || 0) - dt;
          if (b.kind === 'rocket' && b.smoke && b.smokeT <= 0) { b.smokeT = 0.04; puffSmoke(b.mesh.position, b.smoke); }
        }
      }
      let hit = false;
      const wall = (b.kind === 'javelin' && b.mesh.position.y > 3) ? null : segmentHit(ox, oz, b.mesh.position.x, b.mesh.position.z, b.mesh.position.y);
      for (const e of enemies) {
        if (e.dying) continue;
        if (b.hitSet && b.hitSet.has(e)) continue;
        bodyCenter(e, tmpV2);
        if (b.mesh.position.distanceToSquared(tmpV2) < (e.r + 0.22) ** 2) {
          if (wall && Math.hypot(wall.x - ox, wall.z - oz) < Math.hypot(tmpV2.x - ox, tmpV2.z - oz) - e.r) break;
          if (b.pierce) b.hitSet.add(e); else hit = true; // penetrating bolts keep flying; each enemy is hit once per bolt
          if (!e.tank) { tmpV.subVectors(e.obj.position, player.position).setY(0).normalize(); e.obj.position.addScaledVector(tmpV, 0.2); }
          if (b.burn) { e.burn = 3; e.burnBy = b.wid; }
          if (b.splash) blast(b.mesh.position, b.splash, b.dmg, b.wid);
          else { splat(b.mesh.position, (SLIME[e.kind] || SLIME.blue).color, b.v.x, b.v.z); damageEnemy(e, b.dmg, b.wid); if (b.src === 'player') hitMarker(b.mesh.position, e.dying > 0); }
          if (b.pierce) continue;
          break;
        }
      }
      if (!hit && state.mode === 'arena') hit = hitArenaTargets(b, ox, oz, wall);
      if (!hit && wall) {
        hit = true;
        b.mesh.position.set(wall.x, b.mesh.position.y, wall.z);
        if (b.splash) blast(b.mesh.position, b.splash, b.dmg, b.wid, { color: 0xffcc66 });
        else impactWall(b.mesh.position, b.v.x, b.v.z);
      }
      if (!hit && b.kind === 'nade' && b.mesh.position.y <= 0.12) {
        hit = true; b.mesh.position.y = 0.12;
        blast(b.mesh.position, b.splash, b.dmg, b.wid);
      }
      if (!hit && b.life <= 0 && b.splash) { hit = true; blast(b.mesh.position, b.splash, b.dmg, b.wid); }
      if (hit || b.life <= 0) {
        if (b.glit && (hit || b.life <= 0)) glitterPop(b.mesh.position);
        if (b.smoke) b.smoke.forEach((s) => scene.remove(s));
        freeBullet(b); bullets.splice(i, 1);
      }
    }

    for (let i = eBullets.length - 1; i >= 0; i--) {
      const b = eBullets[i]; b.life -= dt; b.mesh.position.addScaledVector(b.v, dt);
      if (b.gun) { if (stepGunBolt(b, dt, playing)) { freeBullet(b); eBullets.splice(i, 1); } continue; }
      if (b.spit) {
        const sp = b.spit; sp.t += dt;
        sp.hist.unshift(b.mesh.position.clone()); if (sp.hist.length > 9) sp.hist.length = 9;
        sp.trail.forEach((t, k) => { const h = sp.hist[Math.min(sp.hist.length - 1, (k + 1) * 2)]; if (h) t.position.copy(h); });
        b.mesh.scale.setScalar(2.2 * (1 + Math.sin(sp.t * 22) * 0.1));
        sp.ring.position.set(b.mesh.position.x, 0.05, b.mesh.position.z);
        sp.tgt.material.opacity = Math.min(0.85, sp.t * 2) * (0.6 + 0.4 * Math.abs(Math.sin(sp.t * 10)));
      }
      if (b.ink) {
        const ik = b.ink; ik.t += dt;
        ik.hist.unshift(b.mesh.position.clone()); if (ik.hist.length > 7) ik.hist.length = 7;
        ik.trail.forEach((t, k) => { const h = ik.hist[Math.min(ik.hist.length - 1, (k + 1) * 3)]; if (h) t.position.copy(h); });
        b.mesh.scale.set(1 + Math.sin(ik.t * 18) * 0.08, 1 - Math.sin(ik.t * 18) * 0.08, 1);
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
        if (b.ink) addInkPuddle(wall.x, wall.z, 1.0, 3.5);
        killSpit(b, true); eBullets.splice(i, 1);
        continue;
      }
      const dx = b.mesh.position.x - player.position.x, dz = b.mesh.position.z - player.position.z, dy = b.mesh.position.y - (player.position.y + 0.9);
      const hitR = b.puff ? 1.15 : b.kiss ? 1.05 : 0.7;
      if (playing && dx * dx + dz * dz + dy * dy < hitR * hitR) {
        if (b.kiss) { setCharm(b.kiss.from, 2); killSpit(b, true); }
        else if (b.puff) {
          hurt(8 + state.wave * 0.4);
          if (Math.random() < 0.3) setSleep();
          killSpit(b, true);
        }
        else if (b.ink) {
          const hp0 = state.hp;
          hurt(4 + state.wave * 0.3);
          if (state.hp < hp0) addInkSplat(); // shield absorbs the hit first (same as every other attack); ink only splats the screen if HP was lost
          killSpit(b, true);
        }
        else { hurt(10); setPoison(4); killSpit(b, true); }
        eBullets.splice(i, 1);
        continue;
      }
      if (b.life <= 0 || b.mesh.position.y < 0) { if (b.ink && b.mesh.position.y < 0.3) addInkPuddle(b.mesh.position.x, b.mesh.position.z, 1.0, 3.5); killSpit(b, b.mesh.position.y < 0); eBullets.splice(i, 1); }
    }
  }

  if (playing && state.mode !== 'arena') {
    if (emergencyAmmoT > 0) emergencyAmmoT -= dt;
    maybeEmergencyAmmo();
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
          if (kind === 'ink' && live('ink') >= 2) kind = 'blue';
          if (kind === 'zgun' && live('zgun') >= 7) spawnQueue.unshift('zgun'), kind = 'blue';
          spawnEnemy(kind);
          spawnTimer = Math.max(0.18, 0.52 - state.wave * 0.025);
        }
      }
    }
    else if (enemies.length === 0) {
      for (const c of coins) c.magnet = true;
      for (const o of orbs) { o.magnet = true; o.spd = Math.max(o.spd, 9); }
      if (coins.length === 0 && orbs.length === 0) openShop();
    }
  }

  if (state.mode === 'arena') tickArena(dt);

  const t = performance.now() / 1000;
  if (state.phase !== 'pause' && state.mode !== 'arena') for (let i = enemies.length - 1; i >= 0; i--) {
    const e = enemies[i], o = e.obj;
    if (e.hum) { if (humanTick(e, dt, state.phase === 'play' && state.downT <= 0)) { scene.remove(o); scene.remove(e.shadow); enemies.splice(i, 1); } continue; }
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
    const sp = e.proto || slimeProto[e.kind], ps = sp.scale;
    if (e.falling) {
      e.vy = (e.vy || 0) - 18 * dt;
      o.position.y += e.vy * dt;
      const gy = groundAt(o.position.x, o.position.z, o.position.y);
      if (o.position.y <= gy) { o.position.y = gy; e.falling = false; e.vy = 0; e.fly = 0; }
    } else if (e.fly) {
      o.position.y = e.fly + Math.sin(e.phase) * 0.28;
      e.model.position.y = sp.position.y;
      e.model.scale.set(ps.x * (1 + hop * 0.05), ps.y, ps.z * (1 + hop * 0.05));
    } else {
      e.model.position.y = sp.position.y + hop * (e.tank ? 0.16 : 0.42);
      e.model.scale.set(ps.x * (1 + (1 - hop) * 0.16), ps.y * (0.84 + hop * 0.22), ps.z * (1 + (1 - hop) * 0.16));
    }
    let move = 0;
    let leaping = false;
    if (playing && !e.falling && e.kind === 'purple' && !e.mini) leaping = purpleLeap(e, dt, dist);
    if (playing && !e.falling && !leaping) {
      if (e.kind === 'ink') {
        const ideal = 8.8;
        if (e.wind > 0) move = 0; // stands still while winding up the spit
        else if (dist > ideal + 1.0) move = e.speed * (0.4 + hop * 0.8);
        else if (dist < ideal - 1.2) move = -e.speed * 0.9;
        const sx = -dz / dist * e.speed * 0.3 * dt, sz = dx / dist * e.speed * 0.3 * dt;
        if (!(e.wind > 0) && !segmentHit(o.position.x, o.position.z, o.position.x + sx, o.position.z + sz, o.position.y + 0.9)) { o.position.x += sx; o.position.z += sz; }
        if (e.wind > 0) {
          e.wind -= dt;
          const t = 1 - Math.max(0, e.wind) / INK_WIND;
          const tell = inkTell(e); tell.visible = true;
          tell.scale.setScalar((1.0 + 0.55 * t) / o.scale.x); tell.material.opacity = 0.35 + 0.6 * Math.abs(Math.sin(t * 14));
          e.model.scale.set(ps.x * (1 + 0.16 * t), ps.y * (1 - 0.2 * t), ps.z * (1 + 0.16 * t)); // squashes down as it charges
          if (e.wind <= 0) {
            e.wind = 0; tell.visible = false;
            e.atkCd = 2.8 + Math.random() * 0.8;
            const origin = o.position.clone(); origin.y += e.h * o.scale.y * 0.72;
            spawnInkBlob(origin, leadPt(origin, 6.2));
          }
        } else {
          e.atkCd -= dt;
          if (e.atkCd <= 0 && dist < 15) {
            if (blockedBetween(o.position.x, o.position.z, player.position.x, player.position.z, Math.max(o.position.y, player.position.y) + 1.0)) e.atkCd = 0.4;
            else e.wind = INK_WIND;
          }
        }
      } else if (e.kind === 'green' || e.kind === 'white') {
        const ideal = e.kind === 'white' ? 7.4 : 8.2;
        if (dist > ideal + 1.0) move = e.speed * (0.4 + hop * 0.8);
        else if (dist < ideal - 1.2) move = -e.speed * 0.9;
        else move = 0;
        const strafe = 0.32;
        const sx = -dz / dist * e.speed * strafe * dt, sz = dx / dist * e.speed * strafe * dt;
        if (!segmentHit(o.position.x, o.position.z, o.position.x + sx, o.position.z + sz, o.position.y + 0.9)) {
          o.position.x += sx; o.position.z += sz;
        }
        e.atkCd -= dt;
        if (e.atkCd <= 0 && dist < (e.kind === 'white' ? 13 : 14)) {
          if (blockedBetween(o.position.x, o.position.z, player.position.x, player.position.z, Math.max(o.position.y, player.position.y) + 1.0)) e.atkCd = 0.4;
          else if (e.kind === 'white') {
            e.atkCd = 2.4 + Math.random() * 0.7;
            const origin = o.position.clone(); origin.y += e.h * o.scale.y * 0.75;
            const lp = leadPt(origin, 2.55), dir = new THREE.Vector3(lp.x - o.position.x, lp.y + 1.0 - origin.y, lp.z - o.position.z).normalize();
            spawnPuff(origin, dir);
          } else {
            e.atkCd = 1.7 + Math.random() * 0.5;
            const origin = o.position.clone(); origin.y += e.h * o.scale.y * 0.7;
            const lp = leadPt(origin, 4.4), dir = new THREE.Vector3(lp.x - o.position.x, lp.y + 0.9 - origin.y, lp.z - o.position.z).normalize();
            spawnSpit(origin, dir, lp);
          }
        }
      } else if (e.kind === 'pink') {
        const ideal = 5.8;
        if (dist > ideal + 1.0) move = e.speed * (0.4 + hop * 0.8);
        else if (dist < ideal - 1.0) move = -e.speed * 0.8;
        else move = 0;
        const sx = -dz / dist * e.speed * 0.3 * dt, sz = dx / dist * e.speed * 0.3 * dt;
        if (!segmentHit(o.position.x, o.position.z, o.position.x + sx, o.position.z + sz, o.position.y + 0.9)) {
          o.position.x += sx; o.position.z += sz;
        }
        e.atkCd -= dt;
        if (e.atkCd <= 0 && dist < 12 && canApplyStatus()) {
          if (blockedBetween(o.position.x, o.position.z, player.position.x, player.position.z, Math.max(o.position.y, player.position.y) + 1.0)) e.atkCd = 0.35;
          else {
            e.atkCd = 4.2 + Math.random() * 0.8;
            const origin = o.position.clone(); origin.y += e.h * o.scale.y * 0.7;
            const lp = leadPt(origin, 5.2), dir = new THREE.Vector3(lp.x - o.position.x, lp.y + 1.1 - origin.y, lp.z - o.position.z).normalize();
            spawnKiss(origin, dir, e);
          }
        }
      } else if (e.kind === 'yellow') {
        const ideal = 4.0;
        if (dist > ideal) move = e.speed * 0.85;
        else move = e.speed * 0.15;
        e.dropIn = (e.dropIn || 0) - dt;
        if (e.carrying && (e.dropIn <= 0 || dist < 4.0)) dropCargo(e);
        e.thunderCd = (e.thunderCd == null ? 2.4 + Math.random() * 1.6 : e.thunderCd) - dt;
        if (e.thunderCd <= 0 && dist < 15 && !e.carrying) {
          if (hazards.filter((h) => h.type === 'thunder').length < 3) {
            addHazard('thunder', player.position.x, player.position.z, 1.5, 1.15, 0xffe14a, { dmg: 11 + state.wave * 0.8 });
            e.thunderCd = 5 + Math.random() * 1.5;
          } else e.thunderCd = 1;
        }
      } else {
        if (dist > e.r + 0.35) move = e.speed * (0.4 + hop * (e.tank ? 0.35 : 0.9));
        // raised ground (Circus): head for the stairs/ramp of whatever the player is standing on
        if (!e.fly && hasSurfaces()) { e.cg = climbGoal(o.position.x, o.position.z, o.position.y, player.position.x, player.position.z, player.position.y); if (e.cg) move = Math.max(move, e.speed * (0.4 + hop * 0.9)); }
      }
      const gx = e.cg && !e.fly ? e.cg.x : player.position.x, gz = e.cg && !e.fly ? e.cg.z : player.position.z;
      if (e.cg && !(e.kind !== 'ink' && e.kind !== 'green' && e.kind !== 'white' && e.kind !== 'pink' && e.kind !== 'yellow')) e.cg = null;
      const seek = e.fly ? { x: dx / dist, z: dz / dist } : steerSeek(o.position.x, o.position.z, gx, gz, 2.6, o.position.y);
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
    if (!e.fly && !e.falling && !e.leap && hasSurfaces()) settle(o, dt);
    if (playing && !e.fly && !e.falling && !e.dying) {
      const remain = enemies.filter((x) => !x.dying).length + spawnQueue.length;
      if (remain <= 4 && dist > 24) {
        const np = spawnAroundPlayer(player.position.x, player.position.z, 14, 20, e.r);
        burst(tmpV.copy(o.position).setY(0.4), 0xc9d8ff, 8, 3);
        o.position.x = np.x; o.position.z = np.z;
        burst(tmpV.copy(o.position).setY(0.4), 0xc9d8ff, 8, 3);
      }
    }
    if (e.kind === 'red' && playing && !e.falling) {
      if (e.lx != null) e.trailD = (e.trailD || 0) + Math.hypot(o.position.x - e.lx, o.position.z - e.lz);
      e.lx = o.position.x; e.lz = o.position.z;
      if (e.trailD >= 0.95) { e.trailD = 0; addFire(o.position.x, o.position.z); }
    }
    e.shadow.position.set(o.position.x, (e.fly || e.falling || e.leap ? groundAt(o.position.x, o.position.z, o.position.y) : o.position.y) + 0.02, o.position.z);
    const sh = (SLIME[e.kind] || SLIME.blue).shadow * o.scale.x * (e.fly ? 1.15 : (1 - hop * 0.3));
    e.shadow.scale.setScalar(sh * (e.fly ? Math.max(0.55, 1.15 - o.position.y * 0.05) : 1));
    if (!RANGED[e.kind]) e.atkCd -= dt;
    if (playing && !e.fly && !e.falling && !RANGED[e.kind] && !e.leap && !rideActive() && dist < e.r + 0.55 && Math.abs(o.position.y - player.position.y) < 1.2 && e.atkCd <= 0) {
      e.atkCd = e.tank ? 1.05 : 0.8;
      hurt(((SLIME[e.kind] && SLIME[e.kind].atk) || 8) * (e.mini ? 0.7 : 1) + state.wave);
      if (e.kind === 'blue') addChill();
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

  tickDiamonds(dt, playing);

  // prismatic orbs
  orbU.uT.value = t;
  if (state.phase !== 'pause') for (let i = orbs.length - 1; i >= 0; i--) {
    const o = orbs[i];
    o.life -= dt;
    o.mesh.rotation.y += dt * 5; o.mesh.rotation.x += dt * 2.3;
    if (o.v.y || o.mesh.position.y > o.baseY + 0.05) {
      o.v.y -= 10 * dt;
      o.mesh.position.addScaledVector(o.v, dt);
      if (o.mesh.position.y < o.baseY && o.v.y < 0) { o.mesh.position.y = o.baseY; o.v.set(0, 0, 0); }
    } else o.mesh.position.y = o.baseY + Math.sin(t * 3 + o.ph) * 0.1;
    const dx = player.position.x - o.mesh.position.x, dz = player.position.z - o.mesh.position.z, dist = Math.hypot(dx, dz);
    if (playing && dist < 3.4) o.magnet = true;
    if (o.magnet) {
      o.spd = Math.min(15, o.spd + dt * 18);
      o.mesh.position.x += (dx / Math.max(dist, 0.05)) * o.spd * dt;
      o.mesh.position.z += (dz / Math.max(dist, 0.05)) * o.spd * dt;
      o.mesh.position.y += (0.8 - o.mesh.position.y) * 8 * dt;
      o.v.set(0, 0, 0);
    }
    if (playing && dist < 0.7) { scene.remove(o.mesh); orbs.splice(i, 1); gainXp(xpOrbVal()); }
    else if (o.life <= 0) { scene.remove(o.mesh); orbs.splice(i, 1); }
  }

  marker.visible = !!target && playing;
  if (target) { marker.position.set(target.obj.position.x, 0.04, target.obj.position.z); marker.scale.setScalar(target.obj.scale.x * (1 + Math.sin(t * 8) * 0.06)); }

  if (state.phase !== 'pause') tickBlastFx(dt);
  if (state.phase !== 'pause') tickFx(dt);
  tickInk(dt);

  if (state.phase === 'ready') {
    if (curScreen === 'menu') { const ct = performance.now() / 1000; camera.position.set(-1.25 + Math.sin(ct * 0.17) * 0.28, 1.5 + Math.sin(ct * 0.23) * 0.07, 4.6 + Math.sin(ct * 0.12) * 0.3); camera.lookAt(-1.55, 1.0, 0); }
    else if (curScreen === 'start') {
      camera.position.set(0, 1.15, 3.9); camera.lookAt(0, 0.92, 0);
      if (!spin.offOn) startViewOffset(true);
      if (spin.drag == null && Math.abs(spin.vel) > 0.01) { spin.yaw += spin.vel * dt; spin.vel *= Math.exp(-dt * 2.6); } else if (spin.drag == null) spin.vel = 0;
      if (curChar) curChar.model.rotation.y = spin.yaw;
    } else { camera.position.set(-1.0, 1.45, 4.2); camera.lookAt(-1.35, 0.95, 0); }
    if (weaponHold) weaponHold.visible = false;
  } else if (Q.has('cam')) {
    const [cx, cy, cz, ly] = Q.get('cam').split(',').map(Number);
    camera.position.set(player.position.x + cx, cy, player.position.z + cz); camera.lookAt(player.position.x, Number.isFinite(ly) ? ly : 1.1, player.position.z);
  } else {
    const fol = (state.mode === 'arena' && state.spectate) ? followObj() : player;
    camTarget.lerp(tmpV.copy(fol.position), Math.min(1, dt * (rideActive() && fol === player ? 14 : 6)));
    camera.position.copy(camTarget).add(camOffset);
    camera.lookAt(camTarget.x, camTarget.y + 0.5, camTarget.z - 0.3);
    if (kickCam > 0.002) { // per-gun camera kick: heavier guns shove the view harder (foregrip lowers it)
      camera.translateZ(kickCam * 3.2); camera.position.x += (Math.random() - 0.5) * kickCam * 0.9; camera.rotateZ((Math.random() - 0.5) * kickCam * 0.35);
    }
  }
}


// ---------- reusable fighter / bot AI (arena + later friend mode) + SR / profile ----------
const ARENA_CAST = Object.keys(CHAR_DEFS);
// p32: Arena pickup pool trimmed to 11 guns — 2 pistols, 2 SMG, 2 AR, 1 LMG, 1 sniper, 1 launcher, 2 experimental.
// Everyone (player + bots) spawns with the M9, so the M9 is one of the two pistols.
const ARENA_GUNS = ['m9', 'deagle', 'mp5', 'uzi', 'ak47', 'aug', 'mg42', 'tac_sniper', 'rpg7', 'glitter', 'laser_rifle'];
// Kept in the game (Wave + Shop) but not in the Arena pool, reserved for a future Protect & Destroy mode:
//   pistols: glock, python, benelli, mark_v1, duley_boy · SMGs: type100, draco, mp40, scorpion, p100
//   ARs: sig552, rifle, high_power_ar, m16, phantom, scar_s, g6, scar_h · shotguns: mossberg, spas, aa12, m80, m10, bulldog, pulverizer
//   snipers: barrett, s99, l87, spec_ops · LMGs: rpd, m249, pkm · launchers: javelin, m202, a4 · experimental: laser_pistol, sound_blaster
const ARENA_VIEW = 18;
const ARENA_RESPAWN = 3;
const ARENA_FRAG = 30;
const ARENA_GUN_T = 16;
const ARENA_AMMO_T = 22;
const ARENA_UTIL_T = 36;
const ARENA_HEALTH_T = 63; // p32: health packs respawn in 63 s (was 36 s, ×1.75)
const ARENA_HEALTH_N = 2;  // p32: health packs per map (was 1)
// Arena-only body damage vs 100 HP fighters. Wave WEAPON_DEFS.dmg is unchanged.
// TTK: sniper 2, deagle 3, AK/AUG 6, glock/m9 7, MP5 8, RPG direct kill.
// No headshot/crit system exists; these are body shots.
const ARENA_DMG = { m9: 15, glock: 15, deagle: 34, mp5: 13, ak47: 17, aug: 17, spas: 16, tac_sniper: 50, rpg7: 120, uzi: 9, draco: 25, rpd: 15, mg42: 13, glitter: 18, laser_pistol: 14, laser_rifle: 55 };
function shotDamage(wid) {
  if (state.mode === 'arena') return ARENA_DMG[wid] != null ? ARENA_DMG[wid] : WEAPON_DEFS[wid].dmg;
  return ws(wid).dmg * dmgMult();
}
function firePellets(wid) {
  if (state.mode === 'arena' && wid === 'spas') return 8;
  return WEAPON_DEFS[wid].pellets;
}
// SPAS: full pellet dmg at 0-4 units, then hard falloff to 15% by 12.
function arenaFalloff(wid, dmg, dist) {
  if (state.mode !== 'arena' || wid !== 'spas') return dmg;
  if (dist <= 4) return dmg;
  return dmg * (1 - 0.85 * Math.min(1, (dist - 4) / 8));
}
let lastShotPos = null;
function markShot(x, z) { lastShotPos = { x, z, at: performance.now() }; }
const SR_START = 1000;
const SR_DELTA = [30, 18, 8, -8, -12, -16, -18];
const SR_TIERS = [
  { id: 'slayer', name: 'SLIME SLAYER', min: 1700, emblem: 'gold' },
  { id: 'super', name: 'SUPER SLIME', min: 1400, emblem: 'plat' },
  { id: 'slime', name: 'SLIME', min: 1150, emblem: 'silver' },
  { id: 'little', name: 'LITTLE SLIME', min: 0, emblem: 'bronze' },
];
const NAME_CARDS = [
  { id: 'rookie', name: 'ROOKIE', ach: null },
  { id: 'blood', name: 'FIRST BLOOD', ach: 'first_blood' },
  { id: 'hunter', name: 'HUNTER', ach: 'kills100' },
  { id: 'survivor', name: 'SURVIVOR', ach: 'wave10' },
  { id: 'legend', name: 'LEGEND', ach: 'wave20' },
  { id: 'arsenal', name: 'ARSENAL', ach: 'arsenal' },
  { id: 'drip', name: 'DRIP', ach: 'skin' },
  { id: 'kaboom', name: 'KABOOM', ach: 'boom' },
  { id: 'slayercard', name: 'SLAYER', ach: 'kills1000' },
];
function sanitizeName(s) {
  s = String(s || '').replace(/[^\w \-.'!]/g, '').replace(/\s+/g, ' ').trim();
  return s.slice(0, 16) || 'PLAYER';
}
function loadSR() {
  const out = { player: SR_START };
  for (const id of Object.keys(CHAR_DEFS)) out[id] = SR_START;
  const d = LS.get('tamakiSR', {});
  return Object.assign(out, d);
}
let srData = loadSR();
function saveSR() { LS.set('tamakiSR', srData); }
function getSR(key) { return Math.max(0, +(srData[key] != null ? srData[key] : SR_START)); }
function srTier(sr) { return SR_TIERS.find((t) => sr >= t.min) || SR_TIERS[SR_TIERS.length - 1]; }
function emblemHtml(sr, cls) {
  const t = srTier(sr);
  return `<span class="emb ${t.emblem}${cls ? ' ' + cls : ''}" title="${t.name}">S</span>`;
}
function loadProfile() {
  const d = LS.get('tamakiProfile', {}) || {};
  const fav = CHAR_DEFS[d.favorite] ? d.favorite : 'anko';
  const showcase = Array.isArray(d.showcase) ? d.showcase.filter((id) => WEAPON_DEFS[id]).slice(0, 3) : ['m9'];
  const card = NAME_CARDS.some((c) => c.id === d.card) ? d.card : 'rookie';
  return { name: sanitizeName(d.name || 'PLAYER'), favorite: fav, showcase, card };
}
let profile = loadProfile();
function saveProfile() { LS.set('tamakiProfile', profile); }
function cardUnlocked(c) { return !c.ach || !!achData[c.ach]; }
function displayName() { return profile.name || 'PLAYER'; }
function arenaSeason() { return LS.get('tamakiArena', { wins: 0, kills: 0, matches: 0, best: 0 }); }
function saveArenaSeason(s) { LS.set('tamakiArena', s); }
function renderArenaRecord() {
  const s = arenaSeason();
  const el = $('arenarecord');
  if (el) el.textContent = `SEASON  ${s.wins || 0}W · ${s.matches || 0}M · ${s.kills || 0} KILLS`;
}

const fighters = [];

// Persistent career stats (separate from per-run wave upgrades). Migrates existing localStorage keys on read.
function loadCareer() {
  const raw = LS.get('tamakiCareer', {}) || {};
  const merge = (a, b) => Object.assign(a, b || {});
  const out = {
    volley: merge({ points: 0, assists: 0, spikes: 0, aces: 0, streak: 0, bestStreak: 0, byChar: {} }, raw.volley),
    arena: merge({ deaths: 0, assists: 0, streakBest: 0, peak: 0, byChar: {}, byGun: {} }, raw.arena),
    wave: merge({ bestWave: 0, bestLevel: 0, bosses: 0, powers: 0, byGun: {} }, raw.wave),
  };
  out.volley.byChar = Object.assign({}, out.volley.byChar);
  out.arena.byChar = Object.assign({}, out.arena.byChar);
  out.arena.byGun = Object.assign({}, out.arena.byGun);
  out.wave.byGun = Object.assign({}, out.wave.byGun);
  return out;
}
let career = loadCareer();
(function migrateRemovedChars() { // Tamaki's SR / match record move to Anko; the other removed ids are dropped from saved data
  let dirty = false;
  const t = srData.tamaki;
  if (t != null && +t > getSR('anko')) { srData.anko = +t; dirty = true; }
  for (const k of REMOVED_CHARS) if (k in srData) { delete srData[k]; dirty = true; }
  if (dirty) saveSR();
  let cd = false;
  for (const m of [career.volley.byChar, career.arena.byChar]) {
    const t2 = m.tamaki;
    if (t2) { const a = m.anko || { m: 0, w: 0, l: 0 }; a.m += t2.m || 0; a.w += t2.w || 0; a.l += t2.l || 0; m.anko = a; }
    for (const k of REMOVED_CHARS) if (k in m) { delete m[k]; cd = true; }
  }
  if (cd) saveCareer();
  const pf = LS.get('tamakiProfile', null);
  if (pf && REMOVED_CHARS.includes(pf.favorite)) { pf.favorite = 'anko'; LS.set('tamakiProfile', pf); }
})();
function saveCareer() { LS.set('tamakiCareer', career); }
function bumpChar(map, id, won) {
  const r = map[id] || { m: 0, w: 0, l: 0 };
  r.m++; if (won) r.w++; else r.l++;
  map[id] = r;
}
function fmtWR(w, m) {
  if (!m) return '—';
  const pct = (w / m) * 100;
  return (Math.round(pct * 10) / 10).toFixed(pct % 1 ? 1 : 0).replace(/\.0$/, '') + '%';
}
function charWR(map, min) {
  min = min == null ? 3 : min;
  const rows = [];
  for (const id of Object.keys(CHAR_DEFS)) {
    const r = map[id] || { m: 0, w: 0 };
    if ((r.m || 0) >= min) rows.push({ id, w: r.w || 0, m: r.m, rate: (r.w || 0) / r.m });
  }
  if (!rows.length) return { hi: null, lo: null };
  rows.sort((a, b) => b.rate - a.rate || b.m - a.m);
  const hi = rows[0], lo = rows[rows.length - 1];
  return { hi, lo: hi.id === lo.id ? null : lo };
}
function favGunFrom(map, fallback) {
  let best = null, n = 0;
  const src = map && Object.keys(map).length ? map : (fallback || {});
  for (const id in src) if ((src[id] || 0) > n && WEAPON_DEFS[id]) { n = src[id]; best = id; }
  return best ? { id: best, n, name: WEAPON_DEFS[best].name } : null;
}
function recordVolleyMatch(info) {
  const v = career.volley;
  v.points += info.points || 0;
  v.assists += info.assists || 0;
  v.spikes += info.spikes || 0;
  v.aces += info.aces || 0;
  if (info.won) { v.streak = (v.streak || 0) + 1; v.bestStreak = Math.max(v.bestStreak || 0, v.streak); }
  else v.streak = 0;
  bumpChar(v.byChar, info.char || state.char, !!info.won);
  saveCareer();
  if (info.won) ach('vb_win');
  if ((info.points || 0) >= 10) ach('vb_10pts');
  if ((info.spikes || 0) >= 5) ach('vb_5spikes');
  if (info.won && info.a === 11 && info.b === 0) ach('vb_shutout');
  const rec = loadVolleyRec();
  if ((rec.w || 0) >= 10) ach('vb_wins10');
  const peak = Math.max(rec.peak || 0, rec.sr || 0);
  if (peak >= 1400) ach('vb_super');
  if (peak >= 1700) ach('vb_slayer');
  if ((info.aces || 0) >= 1) ach('vb_ace');
  if (info.won && Math.min(info.a || 0, info.b || 0) >= 10) ach('vb_deuce');
  if ((info.assists || 0) >= 5) ach('vb_assist5');
  if ((v.points || 0) >= 50) ach('vb_pts50');
  if ((v.streak || 0) >= 3) ach('vb_streak3');
}
function auditAchievements() {
  const rec = loadVolleyRec();
  if ((rec.w || 0) >= 1) ach('vb_win');
  if ((rec.w || 0) >= 10) ach('vb_wins10');
  const vp = Math.max(rec.peak || 0, rec.sr || 0);
  if (vp >= 1400) ach('vb_super');
  if (vp >= 1700) ach('vb_slayer');
  if ((career.volley.points || 0) >= 50) ach('vb_pts50');
  const s = arenaSeason();
  if ((s.wins || 0) >= 1) ach('ar_win');
  if ((s.wins || 0) >= 10) ach('ar_wins10');
  if ((s.kills || 0) >= 1) ach('ar_first');
  const ap = Math.max(career.arena.peak || 0, getSR('player'));
  if (ap > (career.arena.peak || 0)) { career.arena.peak = ap; saveCareer(); }
  if (ap >= 1700) ach('ar_slayer');
  if (Object.values(career.arena.byGun || {}).some((n) => n >= 25)) ach('ar_gun25');
}

let arenaMatch = null;
let arenaPlayer = null;
let arenaLoot = [];
let arenaFeeds = [];
let arenaEnded = false;
let specIndex = 0;
let specSwipe = null;
let pickSlot = -1;
let emergencyAmmoT = 0;

function cloneGun(id) {
  const src = weaponMeshes[id];
  const g = src.clone(true);
  g.userData.muzzle = src.userData.muzzle.clone();
  g.visible = false;
  scene.add(g);
  return g;
}
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
  return arr;
}
function pickPadIndex(item) {
  let i = (Math.random() * item.points.length) | 0;
  if (item.points.length > 1 && i === item.lastI) i = (i + 1 + ((Math.random() * (item.points.length - 1)) | 0)) % item.points.length;
  item.lastI = i;
  return i;
}
function makeNameplate(text, color) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 48;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 256, 48);
  g.font = '800 22px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 6; g.strokeStyle = '#000'; g.fillStyle = color || '#fff';
  g.strokeText(text, 128, 24); g.fillText(text, 128, 24);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.26), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, fog: false }));
  m.userData.tex = tex; m.userData.cv = c;
  return m;
}
function writeNameplate(pl, text, color) {
  const c = pl.userData.cv, g = c.getContext('2d');
  g.clearRect(0, 0, 256, 48);
  g.font = '800 22px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 6; g.strokeStyle = '#000'; g.fillStyle = color || '#fff';
  g.strokeText(text, 128, 24); g.fillText(text, 128, 24);
  pl.userData.tex.needsUpdate = true;
}

function allGunsDry() {
  return state.slots.every((id) => {
    const a = state.ammo[id], d = WEAPON_DEFS[id];
    return a.mag <= 0 && a.reserve <= 0 && !d.infinite;
  });
}
function maybeEmergencyAmmo() {
  if (state.mode === 'arena' || !allGunsDry() || emergencyAmmoT > 0) return;
  if (drops.some((d) => d.kind === 'pistol')) return;
  const p = spawnAroundPlayer(player.position.x, player.position.z, 8, 12, 0.65);
  spawnDrop(p, 'pistol');
  emergencyAmmoT = 14;
  toast('<span style="color:#ffd24a">■</span> AMMO DROP NEARBY');
}

function combatants() {
  const list = [];
  if (arenaPlayer && !state.spectate) list.push(arenaPlayer);
  for (const f of fighters) list.push(f);
  return list;
}
function livingCombatants() { return combatants().filter((f) => f.downT <= 0); }

function farSpawn(avoid) {
  const nodes = getNavNodes();
  const pads = (nodes && nodes.length) ? nodes : ((window.__map && window.__map.spawns && window.__map.spawns.length) ? window.__map.spawns : streetPads());
  let best = pads[0] || { x: 0, z: 12 }, bestD = -1;
  for (const p of pads) {
    let md = 1e9;
    for (const a of avoid) {
      const d = Math.hypot(p.x - a.x, p.z - a.z);
      if (d < md) md = d;
    }
    if (md > bestD) { bestD = md; best = p; }
  }
  return { x: best.x, z: best.z };
}

function botEquip(bot, id) {
  for (const k in bot.guns) if (bot.guns[k]) bot.guns[k].visible = false;
  bot.equipped = id;
  bot.reloadT = 0;
  bot.weaponHold = bot.guns[id] || (bot.guns[id] = cloneGun(id));
  bot.weaponHold.visible = bot.downT <= 0;
}
// how good a gun is for a bot at a given fight distance (null = no target in view)
const GUN_SCORE = { m9: 1, glock: 2, deagle: 3.2, mp5: 3.6, ak47: 5, aug: 5.2, spas: 4.2, tac_sniper: 4, rpg7: 3, uzi: 3, draco: 4.6, rpd: 4.8, mg42: 5.4, glitter: 5, laser_pistol: 4, laser_rifle: 4.6 };
function gunScoreAt(id, dist) {
  let s = GUN_SCORE[id] != null ? GUN_SCORE[id] : 2;
  const cls = AMMO_CLASS[id];
  if (dist != null) {
    if (cls === 'shotgun') s += dist < 6 ? 2.5 : dist > 10 ? -3 : -0.5;
    else if (cls === 'sniper') s += dist > 11 ? 2.5 : dist < 5 ? -2.5 : 0;
    else if (cls === 'explosive') s += (dist > 5 && dist < 12) ? 0.5 : -3;
  }
  return s;
}
function botWantsGun(bot, id) {
  if (bot.slots.includes(id)) { const d = WEAPON_DEFS[id], a = bot.ammo[id]; return !d.infinite && (a.reserve || 0) < (d.ammoPack || 30) * 3; }
  if (bot.slots.length < MAX_SLOTS) return true;
  let worst = 1e9; for (const s of bot.slots) worst = Math.min(worst, gunScoreAt(s));
  return gunScoreAt(id) > worst;
}
function botGiveGun(bot, id) {
  const d = WEAPON_DEFS[id];
  if (!bot.ammo[id]) bot.ammo[id] = { mag: 0, reserve: 0 };
  if (bot.slots.includes(id)) { // same gun again: add its ammo pack, keep what is in hand
    bot.ammo[id].reserve += d.ammoPack || 30;
    return;
  }
  if (bot.slots.length >= MAX_SLOTS) {
    let wi = 0, ws0 = 1e9;
    bot.slots.forEach((s, i) => { const sc = gunScoreAt(s) + (s === bot.equipped ? 0.01 : 0); if (sc < ws0) { ws0 = sc; wi = i; } });
    const old = bot.slots[wi]; bot.ammo[old].mag = 0; bot.ammo[old].reserve = 0;
    bot.slots[wi] = id;
  } else bot.slots.push(id);
  bot.ammo[id].mag = d.mag;
  bot.ammo[id].reserve = d.startReserve || 0;
  if (!bot.guns[id]) bot.guns[id] = cloneGun(id);
  if (!bot.slots.includes(bot.equipped) || gunScoreAt(id) >= gunScoreAt(bot.equipped)) botEquip(bot, id);
}
function botChooseGun(bot, dist) {
  if (bot.reloadT > 0) return;
  let best = bot.equipped, bs = -1e9;
  for (const id of bot.slots) {
    const a = bot.ammo[id]; if (!a || (a.mag || 0) + (a.reserve || 0) <= 0) continue;
    const sc = gunScoreAt(id, dist) + (id === bot.equipped ? 0.8 : 0);
    if (sc > bs) { bs = sc; best = id; }
  }
  if (best !== bot.equipped) botEquip(bot, best);
}
// cover = a nav node close to the bot that the enemy cannot see (and that is not toward the enemy)
function findCover(bot, ex, ez) {
  const nodes = getNavNodes(); if (!nodes || !nodes.length) return null;
  const bx = bot.obj.position.x, bz = bot.obj.position.z, de = Math.hypot(ex - bx, ez - bz) || 1;
  let best = null, bd = 1e9;
  for (const n of nodes) {
    const d = Math.hypot(n.x - bx, n.z - bz);
    if (d > 11 || d >= bd) continue;
    if (Math.hypot(n.x - ex, n.z - ez) < 4) continue;
    if (!blockedBetween(n.x, n.z, ex, ez, 1.0)) continue;
    const toward = ((n.x - bx) * (ex - bx) + (n.z - bz) * (ez - bz)) / ((d || 1) * de);
    if (toward > 0.55 && d > 3) continue;
    bd = d; best = n;
  }
  return best;
}
// flank = a node to the side of the enemy (50-130 degrees off our approach) that has a line of sight to them
function findFlank(bot, tx, tz) {
  const nodes = getNavNodes(); if (!nodes || !nodes.length) return null;
  const bx = bot.obj.position.x, bz = bot.obj.position.z, base = Math.atan2(bx - tx, bz - tz);
  const c = [];
  for (const n of nodes) {
    const dt2 = Math.hypot(n.x - tx, n.z - tz), db = Math.hypot(n.x - bx, n.z - bz);
    if (dt2 < 5 || dt2 > 11 || db > 24) continue;
    let da = Math.abs(Math.atan2(n.x - tx, n.z - tz) - base); if (da > Math.PI) da = Math.PI * 2 - da;
    if (da < 0.87 || da > 2.27) continue;
    if (blockedBetween(n.x, n.z, tx, tz, 1.0)) continue;
    c.push({ n, db });
  }
  if (!c.length) return null;
  c.sort((x, y) => x.db - y.db);
  return c[(Math.random() * Math.min(3, c.length)) | 0].n;
}

function createArenaBot(charId, spawn) {
  const ch = charCache[charId];
  const obj = new THREE.Group();
  if (ch.model.parent) ch.model.parent.remove(ch.model);
  obj.add(ch.model);
  obj.position.set(spawn.x, 0, spawn.z);
  scene.add(obj);
  ch.mixer.stopAllAction();
  const bot = {
    id: charId, charId, name: CHAR_DEFS[charId].name, isPlayer: false, srKey: charId,
    obj, char: ch, loco: null, h: 1.7, r: 0.45,
    hp: 100, maxHp: 100, shield: 0, shieldMax: 0,
    slots: ['m9'], equipped: 'm9', ammo: {}, guns: {}, weaponHold: null,
    fireCd: 0, reloadT: 0, bloom: 0, downT: 0, kills: 0, deaths: 0,
    yaw: Math.random() * Math.PI * 2, wander: null, aimId: null, reactT: 0,
    path: null, pathI: 0, goalX: null, goalZ: null, moveAcc: 0, moveDist: 0, stuckLong: 0, standoffT: 0, strafeSign: Math.random() < 0.5 ? 1 : -1, lostT: 99, rearming: false,
    speed: 4.6, shadow: blob(1.1),
    skill: Math.max(0.2, Math.min(1, 0.35 + (getSR(charId) - 1000) / 900)),
    moveNow: false, bloomHold: 0, gunKick: 0, engageT: 0, strafeT: 0, swapT: 0, burstLeft: 6, burstPause: 0, hurtT: 0, coverT: 0, holdT: 0, coverCool: 0, flank: null, flankCool: 4 + Math.random() * 4, idleT: 0,
    tvx: 0, tvz: 0, tpx: null, tpz: null, tId: null, lostVx: 0, lostVz: 0, lastVisD: null, cover: null,
  };
  for (const id of WPN_ORDER) bot.ammo[id] = { mag: 0, reserve: 0 };
  bot.ammo.m9 = { mag: 15, reserve: 45 };
  bot.guns.m9 = cloneGun('m9');
  botEquip(bot, 'm9');
  const sr = getSR(charId), tier = srTier(sr);
  bot.plate = makeNameplate(bot.name + '  ' + sr, tier.id === 'slayer' ? '#ffd24a' : (CHAR_COLOR[charId] || '#fff'));
  bot.plate.position.y = 2.05; obj.add(bot.plate);
  playAction(ch, 'Idle_9', 0.01, false, bot);
  obj.rotation.y = bot.yaw;
  return bot;
}

function formatTime(t) {
  t = Math.max(0, Math.ceil(t));
  return ((t / 60) | 0) + ':' + String(t % 60).padStart(2, '0');
}
function renderArenaBoard() {
  const el = $('arenaboard'); if (!el) return;
  const rows = combatants().slice().sort((a, b) => b.kills - a.kills || a.deaths - b.deaths);
  el.innerHTML = rows.map((f) => {
    const sr = getSR(f.srKey), tier = srTier(sr);
    const nm = f.isPlayer ? displayName() : f.name;
    const gold = tier.id === 'slayer' ? ' tier-slayer' : '';
    return `<div class="ar${f.isPlayer ? ' me' : ''}">${emblemHtml(sr)}<span class="nm${gold}">${nm}</span><span class="srn">${sr}</span><span class="fr">${f.kills}</span></div>`;
  }).join('');
  const tm = $('arenatimer'); if (tm) tm.textContent = formatTime(state.arenaT);
}
function killFeed(killer, victim, wid) {
  const kn = killer ? (killer.isPlayer ? displayName() : killer.name) : '—';
  const vn = victim.isPlayer ? displayName() : victim.name;
  const gn = wid && WEAPON_DEFS[wid] ? WEAPON_DEFS[wid].name : '';
  const line = gn ? `${kn} [${gn}] ${vn}` : `${kn} × ${vn}`;
  arenaFeeds.unshift(line);
  if (arenaFeeds.length > 5) arenaFeeds.length = 5;
  const el = $('arenafeed'); if (el) el.innerHTML = arenaFeeds.map((s) => `<div>${s}</div>`).join('');
}

function placeLoot(item) {
  const i = pickPadIndex(item);
  const p = item.points[i].fixed ? item.points[i] : snapToNav(item.points[i].x, item.points[i].z);
  item.ready = true;
  const gy = hasSurfaces() ? groundAt(p.x, p.z, 50) : 0;
  if (item.mesh) { item.mesh.position.set(p.x, gy + (item.kind === 'gun' ? 0.55 : 0.45), p.z); item.mesh.visible = true; }
  if (item.glow) { item.glow.position.set(p.x, gy + 0.04, p.z); item.glow.visible = true; }
}
function hideLoot(item) {
  item.ready = false;
  if (item.mesh) item.mesh.visible = false;
  if (item.glow) item.glow.visible = false;
}
// p32: flat raised decks (tops) big enough to stand on, used for high-ground health packs
function highDecks() {
  const out = [], seen = [];
  const nodes = getNavNodes() || [];
  for (let x = -40; x <= 40; x += 1) for (let z = -40; z <= 40; z += 1) {
    const h = groundAt(x, z, 50); if (h < 1.2) continue;
    if (groundAt(x + 0.6, z, 50) < h - 0.05 || groundAt(x - 0.6, z, 50) < h - 0.05 || groundAt(x, z + 0.6, 50) < h - 0.05 || groundAt(x, z - 0.6, 50) < h - 0.05) continue;
    if (seen.some((q) => Math.hypot(q.x - x, q.z - z) < 4)) continue;
    if (nodes.length && !nodes.some((n) => Math.hypot(n.x - x, n.z - z) < 14)) continue;
    seen.push({ x, z }); out.push({ x, z, h, fixed: true });
  }
  return out;
}
function setupArenaLoot() {
  clearArenaLoot();
  const raw = (getNavNodes() && getNavNodes().length) ? getNavNodes().map((n) => ({ x: n.x, z: n.z })) : streetPads().map((p) => snapToNav(p.x, p.z));
  const seen = new Set();
  const pads = shuffle(raw.filter((p) => {
    const k = p.x.toFixed(1) + ',' + p.z.toFixed(1);
    if (seen.has(k)) return false; seen.add(k); return true;
  }));
  const take = (n) => { const r = pads.splice(0, n); while (r.length < n && raw.length) r.push(raw[Math.floor(Math.random() * raw.length)]); return r; };
  // p32: health pads spread across the map — farthest-point picks; a 'high' pack starts from the highest pad when the map has raised ground
  const hAt = (p) => (hasSurfaces() ? groundAt(p.x, p.z, 50) : 0);
  const healthPts = [];
  const spreadPads = (high) => {
    const all = raw.slice(); if (!all.length) return [];
    if (high && hasSurfaces()) { // raised decks count as pads (kept in place, not snapped to the ground nav)
      for (const d of highDecks()) if (!all.some((p) => Math.hypot(p.x - d.x, p.z - d.z) < 1)) all.push(d);
    }
    const d2 = (a, b) => (a.x - b.x) ** 2 + (a.z - b.z) ** 2;
    let first;
    if (high) { const top = Math.max(...all.map(hAt)); const hi = top > 0.6 ? all.filter((p) => hAt(p) >= top - 0.3) : all; first = hi[(Math.random() * hi.length) | 0]; }
    else first = all[(Math.random() * all.length) | 0];
    const pts = [first];
    while (pts.length < 3) {
      let best = null, bd = -1;
      for (const p of all) { if (pts.includes(p)) continue; const d = Math.min(...[...pts, ...healthPts].map((q) => d2(p, q))); if (d > bd) { bd = d; best = p; } }
      if (!best) break; pts.push(best);
    }
    healthPts.push(...pts);
    return pts;
  };
  const glowCol = (c) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.85, depthWrite: false });
  for (const id of ARENA_GUNS) {
    const item = { kind: 'gun', id, points: take(3), lastI: -1, t: 0, ready: false, mesh: cloneGun(id), glow: new THREE.Mesh(dropGlowGeo, glowCol(0xffe066)) };
    item.mesh.rotation.set(0.15, 0, 0.2);
    scene.add(item.glow);
    arenaLoot.push(item);
    placeLoot(item);
  }
  const utils = [
    { kind: 'health', delay: ARENA_HEALTH_T, color: 0xff3355 },
    { kind: 'health', delay: ARENA_HEALTH_T, color: 0xff3355, high: true }, // p32: second health pack, prefers high ground
    { kind: 'ammo', delay: ARENA_AMMO_T, color: 0xffd24a },
    { kind: 'shield', delay: ARENA_UTIL_T, color: 0x66ccff },
  ];
  for (const u of utils) {
    const kind = u.kind === 'ammo' ? 'pistol' : u.kind;
    const mesh = new THREE.Mesh(dropGeo, dropMat(kind === 'pistol' ? 'pistol' : kind));
    const glow = new THREE.Mesh(dropGlowGeo, glowCol(u.color));
    scene.add(mesh); scene.add(glow);
    const item = { kind: u.kind, delay: u.delay, points: u.kind === 'health' ? spreadPads(u.high) : take(3), lastI: -1, t: 0, ready: false, mesh, glow };
    arenaLoot.push(item);
    placeLoot(item);
  }
}
function clearArenaLoot() {
  for (const it of arenaLoot) {
    if (it.mesh) scene.remove(it.mesh);
    if (it.glow) scene.remove(it.glow);
  }
  arenaLoot.length = 0;
}
function refillFighterAmmo(f) {
  const ammo = f.isPlayer ? state.ammo : f.ammo;
  const slots = f.isPlayer ? state.slots : f.slots;
  let n = 0;
  for (const id of slots) {
    const d = WEAPON_DEFS[id];
    if (!d || d.infinite) continue;
    ammo[id].reserve += d.ammoPack || 30;
    n++;
  }
  if (f.isPlayer) updateHud();
  return n;
}
function applyLoot(item, f) {
  if (item.kind === 'gun') {
    if (f.isPlayer) {
      const r = giveWeapon(item.id);
      toast(WEAPON_DEFS[item.id].name + (r === 'ammo' ? ' <span style="color:#ffd24a">+' + (WEAPON_DEFS[item.id].ammoPack || 30) + ' AMMO</span>' : '')); AU.chime();
    } else { if (!botWantsGun(f, item.id)) return false; botGiveGun(f, item.id); }
  } else if (item.kind === 'health') {
    if (f.isPlayer) {
      if (state.hp >= state.maxHp) return false;
      state.hp = Math.min(state.maxHp, state.hp + 40); updateHud();
    } else {
      if (f.hp >= f.maxHp) return false;
      f.hp = Math.min(f.maxHp, f.hp + 40);
    }
    if (f.isPlayer) { toast('<span style="color:#ff4d6d">❤</span> +40 HP'); AU.chime(); }
  } else if (item.kind === 'shield') {
    if (f.isPlayer) {
      state.shieldMax = Math.max(state.shieldMax || 0, 50);
      state.shield = Math.min(state.shieldMax, state.shield + 40); updateHud();
    } else {
      f.shieldMax = Math.max(f.shieldMax || 0, 50);
      f.shield = Math.min(f.shieldMax, f.shield + 40);
    }
    if (f.isPlayer) { toast('<span style="color:#66ccff">🛡</span> +40 SHIELD'); AU.chime(); }
  } else if (item.kind === 'ammo') {
    if (!refillFighterAmmo(f)) return false;
    if (f.isPlayer) { toast('<span style="color:#ffd24a">■</span> AMMO +'); AU.chime(); }
  }
  hideLoot(item);
  item.t = item.delay || (item.kind === 'gun' ? ARENA_GUN_T : ARENA_UTIL_T);
  return true;
}
function tickArenaLoot(dt) {
  const people = livingCombatants();
  for (const it of arenaLoot) {
    if (!it.ready) {
      it.t -= dt;
      if (it.t <= 0) placeLoot(it);
      continue;
    }
    if (it.mesh && it.kind === 'gun') {
      it.mesh.rotation.y += dt * 1.4;
      it.mesh.position.y = 0.55 + Math.sin(performance.now() / 400) * 0.08;
    }
    const px = it.mesh.position.x, pz = it.mesh.position.z;
    for (const f of people) {
      const pos = f.obj.position;
      if (Math.hypot(pos.x - px, pos.z - pz) < 1.15 && Math.abs(pos.y - ((it.mesh.position.y || 0) - (it.kind === 'gun' ? 0.55 : 0.45))) < 1.6) { applyLoot(it, f); break; }
    }
  }
}

function canSee(a, b) {
  if (!a || !b || b.downT > 0) return false;
  const dx = b.obj.position.x - a.obj.position.x, dz = b.obj.position.z - a.obj.position.z;
  const d = Math.hypot(dx, dz);
  if (d > ARENA_VIEW || d < 0.2) return false;
  return !blockedBetween(a.obj.position.x, a.obj.position.z, b.obj.position.x, b.obj.position.z, 1.0);
}
const _bv = new THREE.Vector3();
function fireFromBot(bot) {
  const id = bot.equipped, wdef = WEAPON_DEFS[id], ammo = bot.ammo[id];
  if (!wdef || !ammo || ammo.mag <= 0 || bot.reloadT > 0 || bot.fireCd > 0 || !bot.weaponHold) return;
  const cls = AMMO_CLASS[id], sk = bot.skill;
  bot.fireCd = wdef.rate * (1 + (1 - sk) * 0.22 * Math.random());
  ammo.mag--;
  AU.shot(SND[id]);
  if (ammo.mag <= 0 && ammo.reserve > 0) bot.reloadT = wdef.reload;
  const muzzle = _mz.copy(bot.weaponHold.userData.muzzle).applyMatrix4(bot.weaponHold.matrixWorld);
  const lock = bot.aimId ? combatants().find((c) => (c.isPlayer ? 'player' : c.id) === bot.aimId && c.downT <= 0) : null;
  const isR = cls === 'explosive' || wdef.splash >= 1.7;
  const spd = isR ? 22 : 32;
  let ld = 8;
  if (lock) {
    bodyCenter(lock, _bv); ld = Math.hypot(_bv.x - muzzle.x, _bv.z - muzzle.z);
    const lead = (ld / spd) * (0.2 + 0.55 * sk); // modest lead on what it has seen of the target's movement
    _bv.x += bot.tvx * lead; _bv.z += bot.tvz * lead;
    _bd.copy(_bv).sub(muzzle).normalize();
  } else _bd.set(Math.sin(bot.obj.rotation.y), 0, Math.cos(bot.obj.rotation.y));
  // human-ish tracking error that shrinks while the bot stays on target (no perfect aim)
  const settle = 1 + 1.6 * Math.max(0, 1 - bot.engageT / 0.9);
  const err = (0.012 + (1 - sk) * 0.02) * settle * (Math.random() * 2 - 1);
  _bd.applyAxisAngle(_Y, err);
  _rt.crossVectors(_bd, _Y).normalize(); _upv.crossVectors(_rt, _bd).normalize();
  const cone = coneOf(id, wdef, bot.bloom, bot.moveNow); // same cone/bloom/moving rules as the player
  for (let i = 0; i < firePellets(id); i++) {
    scatterDir(_dir.copy(_bd), _rt, _upv, cone);
    if (isR) {
      const b = new THREE.Mesh(bulletGeo, rocketMat); b.position.copy(muzzle); scene.add(b); b.scale.setScalar(1.6);
      bullets.push({ mesh: b, v: _dir.clone().multiplyScalar(spd), life: (wdef.range * 1.15) / spd, dmg: shotDamage(id), splash: wdef.splash, wid: id, kind: 'rocket', smoke: [], smokeT: 0, src: bot.id, origin: muzzle.clone() });
    } else {
      const lz = LASER_CORE[id] ? id : null;
      const b = getBulletMesh(lz || (id === 'glitter' ? 'glitter' : 'bot'), lz ? LASER_LEN[lz] : (TRACER_LEN[cls] || 1.2), lz ? LASER_W[lz] : (TRACER_W[cls] || 0.05));
      b.position.copy(muzzle); b.lookAt(muzzle.x + _dir.x, muzzle.y + _dir.y, muzzle.z + _dir.z);
      bullets.push({ mesh: b, v: b.userData.v.copy(_dir).multiplyScalar(spd), life: (wdef.range * 1.15) / spd, dmg: shotDamage(id), splash: wdef.splash, wid: id, kind: 'bullet', glit: id === 'glitter', smoke: null, smokeT: 0, src: bot.id, origin: muzzle.clone(), age: 0 });
    }
  }
  bot.bloomHold = Math.min(0.45, 0.16 + wdef.rate * 0.5);
  bot.bloom = Math.min(bloomCap(wdef, cls), bot.bloom + bloomAdd(wdef, cls));
  bot.gunKick = Math.min(0.3, bot.gunKick + wdef.recoil * 0.28);
  if (Math.hypot(muzzle.x - player.position.x, muzzle.z - player.position.z) < 26) {
    flashFx(muzzle, (FLASH_SIZE[cls] || 0.8) * 0.9, 0xffc080, 0.06);
    if (Math.hypot(muzzle.x - camera.position.x, muzzle.z - camera.position.z) < 16) ejectShell(muzzle, bot.obj.rotation.y, id);
  }
  if (cls === 'smg' || cls === 'rifle' || cls === 'lmg') { // fire discipline: bursts, longer pauses for weaker bots
    bot.burstLeft--;
    if (bot.burstLeft <= 0) { const near = ld < 5; bot.burstLeft = Math.round((near ? 9 : 5) + Math.random() * 3); bot.burstPause = 0.1 + (1 - sk) * 0.28 + Math.random() * 0.14 + (near ? 0 : 0.1); }
  }
  markShot(bot.obj.position.x, bot.obj.position.z);
}
const botSpd = (bot) => bot.speed * ((WEAPON_DEFS[bot.equipped] || {}).moveMult || 1);
function botStartReload(bot) {
  const d = WEAPON_DEFS[bot.equipped], a = bot.ammo[bot.equipped];
  if (!d || bot.reloadT > 0 || a.mag >= d.mag || a.reserve <= 0) return;
  bot.reloadT = d.reload;
}

function botAmmoLeft(bot) {
  let n = 0;
  for (const id of bot.slots) {
    const a = bot.ammo[id];
    if (a) n += (a.mag || 0) + (a.reserve || 0);
  }
  return n;
}
function botNeedsRearm(bot) {
  const a = bot.ammo[bot.equipped], d = WEAPON_DEFS[bot.equipped];
  if (!a || !d) return true;
  const have = (a.mag || 0) + (a.reserve || 0);
  if (have <= 0) return true;
  if (have <= Math.max(4, Math.floor(d.mag * 0.25))) return true;
  return botAmmoLeft(bot) <= 0;
}
function nearestLoot(bot, kinds, readyOnly) {
  let best = null, bd = 1e9;
  for (const it of arenaLoot) {
    if (!it.mesh) continue;
    if (readyOnly && !it.ready) continue;
    if (kinds && kinds.length && kinds.indexOf(it.kind) < 0 && !(it.kind === 'gun' && kinds.indexOf('gun') >= 0)) continue;
    const d = Math.hypot(it.mesh.position.x - bot.obj.position.x, it.mesh.position.z - bot.obj.position.z);
    if (d < bd) { bd = d; best = it; }
  }
  return best;
}
// p11: commit to a pickup; only drop it when it is gone / no longer wanted, stale, or a clearly closer one appears
function stickyLoot(bot, key, cand, valid) {
  const bp = bot.obj.position, cur = bot[key], now = performance.now();
  const dd = (it) => Math.hypot(it.mesh.position.x - bp.x, it.mesh.position.z - bp.z);
  if (cur && (!cur.mesh || !cur.ready || !arenaLoot.includes(cur) || !valid(cur) || now - bot[key + 'T'] > 14000)) { if (cur && now - bot[key + 'T'] > 14000) bot.skipLoot = { it: cur, until: now + 6000 }; bot[key] = null; }
  if (cand && bot.skipLoot && bot.skipLoot.it === cand && now < bot.skipLoot.until) cand = null;
  if (bot[key] && cand && cand !== bot[key] && dd(cand) < dd(bot[key]) * 0.5) bot[key] = null;
  if (!bot[key] && cand) { bot[key] = cand; bot[key + 'T'] = now; }
  return bot[key];
}
function botSetPath(bot, x, z) {
  const g = snapToNav(x, z);
  bot.goalX = g.x; bot.goalZ = g.z;
  bot.path = navPath(bot.obj.position.x, bot.obj.position.z, g.x, g.z);
  bot.pathI = 0;
}
function botDetour(bot) {
  const nodes = getNavNodes();
  if (!nodes || !nodes.length) return;
  const i = nearestNav(bot.obj.position.x, bot.obj.position.z);
  const n = nodes[i];
  const links = (n && n.links) || [];
  if (!links.length) return;
  const curI = bot.path && bot.path[bot.pathI] ? bot.path[bot.pathI].i : -1;
  const opts = links.filter((j) => j !== curI);
  const j = (opts.length ? opts : links)[(Math.random() * (opts.length || links.length)) | 0];
  const nb = nodes[j];
  const rest = (bot.goalX != null) ? navPath(nb.x, nb.z, bot.goalX, bot.goalZ) : [];
  bot.path = [{ x: nb.x, z: nb.z, i: j }].concat(rest);
  bot.pathI = 0;
}
function botNudgeNav(bot) {
  const s = snapToNav(bot.obj.position.x, bot.obj.position.z);
  bot.obj.position.x = s.x; bot.obj.position.z = s.z;
  constrain(bot.obj, 0.45);
  if (bot.goalX != null) botSetPath(bot, bot.goalX, bot.goalZ);
}
function moveAlong(obj, tx, tz, speed, dt, rad) {
  let st = steerSeek(obj.position.x, obj.position.z, tx, tz, 2.5, obj.position.y);
  const look = 1.35;
  const hit = segmentHit(obj.position.x, obj.position.z, obj.position.x + st.x * look, obj.position.z + st.z * look, obj.position.y + 0.9);
  if (hit) {
    const ax = -hit.nz, az = hit.nx;
    const wantX = tx - obj.position.x, wantZ = tz - obj.position.z;
    const sign = (ax * wantX + az * wantZ) >= 0 ? 1 : -1;
    let sx = ax * sign, sz = az * sign;
    if (segmentHit(obj.position.x, obj.position.z, obj.position.x + sx * look, obj.position.z + sz * look, obj.position.y + 0.9)) {
      sx = -sx; sz = -sz;
    }
    st = { x: sx, z: sz };
  }
  const len = Math.hypot(st.x, st.z) || 1;
  obj.position.x += (st.x / len) * speed * dt;
  obj.position.z += (st.z / len) * speed * dt;
  constrain(obj, rad);
  if (hasSurfaces()) settle(obj, dt);
}
function botFollowPath(bot, speed, dt) {
  if (!bot.path || bot.pathI >= bot.path.length) {
    if (bot.goalX != null && Math.hypot(bot.goalX - bot.obj.position.x, bot.goalZ - bot.obj.position.z) > 1.2) {
      botSetPath(bot, bot.goalX, bot.goalZ);
    } else return false;
  }
  const wp = bot.path[Math.min(bot.pathI, bot.path.length - 1)];
  if (!wp) return false;
  if (Math.hypot(wp.x - bot.obj.position.x, wp.z - bot.obj.position.z) < 1.35) {
    bot.pathI++;
    if (bot.pathI >= bot.path.length) return bot.goalX != null && Math.hypot(bot.goalX - bot.obj.position.x, bot.goalZ - bot.obj.position.z) > 1.2;
  }
  const t = bot.path[Math.min(bot.pathI, bot.path.length - 1)] || wp;
  moveAlong(bot.obj, t.x, t.z, speed, dt, 0.45);
  return true;
}
function roamNode(nearX, nearZ) {
  const nodes = getNavNodes();
  if (!nodes || !nodes.length) return snapToNav((nearX || 0) + (Math.random() - 0.5) * 18, (nearZ || 0) + (Math.random() - 0.5) * 18);
  const inner = nodes.filter((n) => Math.abs(n.x) < 30 && Math.abs(n.z) < 30);
  const base = inner.length ? inner : nodes;
  if (nearX == null) return base[(Math.random() * base.length) | 0];
  const picks = [];
  for (const n of base) {
    const d = Math.hypot(n.x - nearX, n.z - nearZ);
    if (d > 6 && d < 28) picks.push(n);
  }
  const pool = picks.length ? picks : base;
  return pool[(Math.random() * pool.length) | 0];
}

function tickBot(bot, dt) {
  if (bot.downT > 0) {
    bot.downT -= dt;
    if (bot.weaponHold) bot.weaponHold.visible = false;
    bot.svx = 0; bot.svz = 0; bot.pickTgt = null; bot.rearmTgt = null;
    if (bot.downT <= 0) arenaRespawn(bot);
    else playAction(bot.char, 'Dead', 0.08, true, bot);
    return;
  }
  bot.fireCd -= dt; bot.burstPause -= dt; bot.holdT -= dt; bot.coverCool -= dt; bot.flankCool -= dt; bot.strafeT -= dt; bot.swapT -= dt; bot.coverT -= dt; bot.hurtT -= dt;
  bot.bloomHold -= dt; if (bot.bloomHold <= 0) bot.bloom = Math.max(0, bot.bloom - bloomCap(WEAPON_DEFS[bot.equipped], AMMO_CLASS[bot.equipped]) * 1.8 * dt);
  bot.gunKick *= Math.exp(-18 * dt);
  if (bot.swapT <= 0) { bot.swapT = 0.8; botChooseGun(bot, bot.lastVisD); }
  if (bot.reloadT > 0) {
    bot.reloadT -= dt;
    if (bot.reloadT <= 0) {
      const d = WEAPON_DEFS[bot.equipped], a = bot.ammo[bot.equipped];
      const need = Math.max(0, d.mag - a.mag);
      const take = Math.min(need, a.reserve); a.mag += take; a.reserve -= take;
    }
  }
  const a = bot.ammo[bot.equipped], ddef = WEAPON_DEFS[bot.equipped];
  if (a && a.mag <= 0 && a.reserve > 0 && bot.reloadT <= 0) botStartReload(bot);

  const others = livingCombatants().filter((c) => c !== bot);
  const bp = bot.obj.position;
  let vis = null, visD = ARENA_VIEW + 1;
  for (const o of others) {
    const dist = Math.hypot(o.obj.position.x - bp.x, o.obj.position.z - bp.z);
    if (dist < visD && canSee(bot, o)) { vis = o; visD = dist; }
  }
  const visId = vis ? (vis.isPlayer ? 'player' : vis.id) : null;
  if (vis) {
    const px = vis.obj.position.x, pz = vis.obj.position.z, wasLost = bot.lostT;
    if (bot.tId === visId && bot.tpx != null && dt > 0) { const k = Math.min(1, dt * 8); bot.tvx += ((px - bot.tpx) / dt - bot.tvx) * k; bot.tvz += ((pz - bot.tpz) / dt - bot.tvz) * k; }
    else { bot.tvx = 0; bot.tvz = 0; }
    bot.tId = visId; bot.tpx = px; bot.tpz = pz;
    bot.lostX = px; bot.lostZ = pz; bot.lostT = 0; bot.lostVx = bot.tvx; bot.lostVz = bot.tvz; bot.lastVisD = visD;
    bot.engageT += dt;
    if (visId !== bot.aimId) { bot.aimId = visId; bot.reactT = 0.22 + Math.random() * 0.18 - bot.skill * 0.08; bot.engageT = 0; } // spotting someone new takes a human reaction time
    else if (wasLost > 0.7) { bot.reactT = 0.14 + Math.random() * 0.12 - bot.skill * 0.04; bot.engageT = Math.min(bot.engageT, 0.4); }
  } else {
    bot.lostT = (bot.lostT || 0) + dt; bot.engageT = 0; bot.tId = null; bot.tpx = null;
    if (bot.lostT > 1) bot.lastVisD = null;
    if (bot.lostT > 4.5) bot.aimId = null;
  }
  if (bot.reactT > 0) bot.reactT -= dt;

  const cls = AMMO_CLASS[bot.equipped];
  const dry = botAmmoLeft(bot) <= 0;
  const rearm = dry || botNeedsRearm(bot);
  const lowHp = bot.hp + bot.shield < 38;
  const range = (ddef && ddef.range) || 8;
  const canAim = !!(vis && bot.reactT <= 0 && bot.reloadT <= 0 && a && a.mag > 0 && visD <= range * 1.12);
  const canShoot = canAim && bot.burstPause <= 0;
  if (canAim) bot.standoffT = 0;
  else if (vis && a && a.mag > 0) bot.standoffT = (bot.standoffT || 0) + dt;
  else bot.standoffT = 0;

  let gx = null, gz = null, urgent = false, speed = botSpd(bot), direct = null, hold = false;
  const faceYaw = (x, z, k) => { bot.yaw = angLerp(bot.yaw, Math.atan2(x - bp.x, z - bp.z), Math.min(1, dt * k)); };
  const faceTarget = () => { bot.yaw = angLerp(bot.yaw, Math.atan2(vis.obj.position.x - bp.x, vis.obj.position.z - bp.z), Math.min(1, dt * 9)); };

  // 1) out of ammo -> ammo / gun pads
  if (rearm) {
    urgent = true; speed = botSpd(bot) + 0.7;
    const loot = stickyLoot(bot, 'rearmTgt', nearestLoot(bot, ['ammo', 'gun'], true), (it) => it.kind === 'ammo' || it.kind === 'gun');
    if (loot) { gx = loot.mesh.position.x; gz = loot.mesh.position.z; bot.rearming = true; }
    else {
      if (!bot.wander || Math.hypot((bot.wander.x || 0) - bp.x, (bot.wander.z || 0) - bp.z) < 1.6) bot.wander = roamNode(bp.x, bp.z);
      if (bot.wander) { gx = bot.wander.x; gz = bot.wander.z; }
      bot.rearming = true;
    }
    if (vis) faceTarget(); else if (gx != null) faceYaw(gx, gz, 7);
  } else bot.rearming = false;

  // 2) low health: break line of sight and heal (health pad first when nobody is on us)
  if (!urgent && lowHp) {
    const h = nearestLoot(bot, ['health', 'shield'], true);
    const hd = h ? Math.hypot(h.mesh.position.x - bp.x, h.mesh.position.z - bp.z) : 1e9;
    if (vis && visD < 14 && bot.coverCool <= 0 && (hd > 9 || !h)) {
      if (bot.coverT <= 0 || !bot.cover) { bot.cover = findCover(bot, vis.obj.position.x, vis.obj.position.z); bot.coverT = 0.6; }
      if (bot.cover) {
        urgent = true; speed = botSpd(bot) + 0.7; gx = bot.cover.x; gz = bot.cover.z;
        if (Math.hypot(gx - bp.x, gz - bp.z) < 1.3) { hold = true; if (bot.holdT <= -0.5) bot.holdT = 1.6; if (bot.holdT <= 0) bot.coverCool = 6; }
      }
    }
    if (!urgent && h) { gx = h.mesh.position.x; gz = h.mesh.position.z; urgent = true; if (vis) { faceTarget(); } else faceYaw(gx, gz, 7); }
  }

  // 3) reloading with an enemy in view: step behind cover to do it
  if (!urgent && vis && bot.reloadT > 0.35 && visD < 13 && cls !== 'shotgun') {
    if (bot.coverT <= 0 || !bot.cover) { bot.cover = findCover(bot, vis.obj.position.x, vis.obj.position.z); bot.coverT = 0.6; }
    if (bot.cover && Math.hypot(bot.cover.x - bp.x, bot.cover.z - bp.z) < 9) {
      urgent = true; gx = bot.cover.x; gz = bot.cover.z;
      if (Math.hypot(gx - bp.x, gz - bp.z) < 1.3) hold = true;
    }
  }

  if (urgent) {
    if (hold) { if (vis) faceTarget(); }
    else if (gx != null && (!vis || lowHp)) faceYaw(gx, gz, 7);
  } else if (vis) {
    // 4) fight: strafe while shooting, flank now and then, close the gap or back off to a comfortable range
    faceTarget();
    const ang = Math.atan2(vis.obj.position.x - bp.x, vis.obj.position.z - bp.z);
    if (bot.flank && (bot.flank.t -= dt) > 0 && Math.hypot(bot.flank.x - bp.x, bot.flank.z - bp.z) > 1.6) { gx = bot.flank.x; gz = bot.flank.z; }
    else {
      bot.flank = null;
      if (bot.flankCool <= 0 && bot.engageT > 2 && visD > 4.5 && Math.random() < dt * 0.25) {
        const f = findFlank(bot, vis.obj.position.x, vis.obj.position.z);
        bot.flankCool = 7 + Math.random() * 6;
        if (f) { bot.flank = { x: f.x, z: f.z, t: 4.5 }; gx = f.x; gz = f.z; }
      }
      if (!bot.flank) {
        if (visD > range * 0.9) { gx = vis.obj.position.x; gz = vis.obj.position.z; }
        else if (cls === 'sniper' && visD > 8) hold = true; // snipers plant their feet so the shot stays accurate
        else {
          if (bot.strafeT <= 0) { if (Math.random() < 0.75) bot.strafeSign = -(bot.strafeSign || 1); bot.strafeT = 0.45 + Math.random() * 0.9; }
          const pref = range * (cls === 'shotgun' ? 0.32 : cls === 'sniper' ? 0.8 : 0.58);
          const rad = Math.max(-1, Math.min(1, (visD - pref) / 4));
          for (let tries = 0; tries < 2 && !direct; tries++) {
            const sg = bot.strafeSign || 1;
            const dx = Math.cos(ang) * sg * 0.9 + Math.sin(ang) * rad * 0.7, dz = -Math.sin(ang) * sg * 0.9 + Math.cos(ang) * rad * 0.7;
            const tx = bp.x + dx * 3, tz = bp.z + dz * 3;
            if (!segmentHit(bp.x, bp.z, tx, tz, 0.9)) direct = { x: tx, z: tz };
            else bot.strafeSign = -sg;
          }
          if (!direct) { const side = roamNode(bp.x, bp.z); gx = side.x; gz = side.z; }
          speed = botSpd(bot) * 0.85;
        }
      }
    }
    if (bot.standoffT > 1.5 && !canAim) { bot.standoffT = 0; const side = roamNode(bp.x + Math.sin(ang) * 6, bp.z + Math.cos(ang) * 6); gx = side.x; gz = side.z; direct = null; hold = false; }
  } else if (bot.lostT < 4.5 && bot.lostX != null) {
    // 5) lost them: go to the last known spot, then keep following the way they were heading
    const lt = Math.min(bot.lostT, 2.5);
    const ex = bot.lostX + bot.lostVx * lt * 0.6, ez = bot.lostZ + bot.lostVz * lt * 0.6;
    const s = snapToNav(ex, ez);
    gx = s.x; gz = s.z; speed = botSpd(bot) + 0.3;
    faceYaw(gx, gz, 6);
    if (Math.hypot(gx - bp.x, gz - bp.z) < 2 && bot.lostT > 1.2 && bot.flankCool <= 0) {
      const f = findFlank(bot, bot.lostX, bot.lostZ); bot.flankCool = 5;
      if (f) { gx = f.x; gz = f.z; }
    }
  } else {
    // 6) nobody in sight: pick up a better gun / health / ammo if one is close, otherwise roam toward the action
    let tgt = null;
    const wantGun = () => { let best = null, bd = 1e9; for (const it of arenaLoot) { if (it.kind !== 'gun' || !it.ready || !it.mesh) continue; if (!botWantsGun(bot, it.id) || (!bot.slots.includes(it.id) && gunScoreAt(it.id) <= gunScoreAt(bot.equipped) + 0.2 && bot.slots.length >= MAX_SLOTS)) continue; const d = Math.hypot(it.mesh.position.x - bp.x, it.mesh.position.z - bp.z); if (d < bd && d < 22) { bd = d; best = it; } } return best; };
    tgt = wantGun();
    const hasT = bot.pickTgt && bot.pickTgt.ready;
    if (!tgt && (bot.hp < 75 || (hasT && bot.pickTgt.kind === 'health' && bot.hp < 92))) { const h = nearestLoot(bot, ['health'], true); if (h && Math.hypot(h.mesh.position.x - bp.x, h.mesh.position.z - bp.z) < 20) tgt = h; }
    if (!tgt && (bot.shield < 20 || (hasT && bot.pickTgt.kind === 'shield' && bot.shield < 45))) { const h = nearestLoot(bot, ['shield'], true); if (h && Math.hypot(h.mesh.position.x - bp.x, h.mesh.position.z - bp.z) < 16) tgt = h; }
    tgt = stickyLoot(bot, 'pickTgt', tgt, (it) => it.kind === 'gun' ? botWantsGun(bot, it.id) : it.kind === 'health' ? bot.hp < 92 : it.kind === 'shield' ? bot.shield < 45 : false);
    if (tgt) { gx = tgt.mesh.position.x; gz = tgt.mesh.position.z; }
    else {
      const hear = lastShotPos && (performance.now() - lastShotPos.at < 8000) ? lastShotPos : null;
      if (!bot.wander || Math.hypot((bot.wander.x || 0) - bp.x, (bot.wander.z || 0) - bp.z) < 1.6) {
        const cx = hear ? hear.x : (others[0] ? others[0].obj.position.x : bp.x);
        const cz = hear ? hear.z : (others[0] ? others[0].obj.position.z : bp.z);
        bot.wander = roamNode(cx, cz);
      }
      gx = bot.wander.x; gz = bot.wander.z;
    }
    faceYaw(gx, gz, 6);
  }

  const ox = bp.x, oz = bp.z;
  if (hold) { /* planted: cover hold or sniper stance */ }
  else if (direct) moveAlong(bot.obj, direct.x, direct.z, speed, dt, 0.45);
  else {
    if (gx != null) {
      const same = bot.goalX != null && Math.hypot(bot.goalX - gx, bot.goalZ - gz) < 2.2;
      if (!same) botSetPath(bot, gx, gz);
    }
    const moving = botFollowPath(bot, speed, dt);
    if (!moving && gx != null) moveAlong(bot.obj, gx, gz, speed, dt, 0.45);
  }
  if (dt > 0 && !hold) {
    let dx = bp.x - ox, dz = bp.z - oz;
    if (bot.shoveT > 0) { bot.shoveT -= dt; dx += bot.shoveX * dt; dz += bot.shoveZ * dt; }
    const k = Math.min(1, dt * 9);
    bot.svx = (bot.svx || 0) + (dx / dt - (bot.svx || 0)) * k; bot.svz = (bot.svz || 0) + (dz / dt - (bot.svz || 0)) * k;
    bp.x = ox + bot.svx * dt; bp.z = oz + bot.svz * dt; constrain(bot.obj, 0.45); if (hasSurfaces()) settle(bot.obj, dt);
  } else { bot.svx = 0; bot.svz = 0; }
  const ran = Math.hypot(bp.x - ox, bp.z - oz) > 0.002;
  bot.moveNow = ran;
  // never stand around: if nothing moved us for a moment and we're not deliberately holding, get going
  if (!hold && !ran) { bot.idleT += dt; if (bot.idleT > 1.1) { bot.idleT = 0; bot.strafeSign = -(bot.strafeSign || 1); bot.wander = roamNode(bp.x, bp.z); if (bot.wander) botSetPath(bot, bot.wander.x, bot.wander.z); } }
  else bot.idleT = 0;
  bot.obj.rotation.y = bot.yaw;
  if (bot.shadow) bot.shadow.position.set(bot.obj.position.x, bot.obj.position.y + 0.02, bot.obj.position.z);

  bot.moveAcc = (bot.moveAcc || 0) + dt;
  if (bot.stuckX == null) { bot.stuckX = ox; bot.stuckZ = oz; }
  if (hold || direct) { bot.moveAcc = 0; bot.stuckLong = 0; bot.stuckX = bp.x; bot.stuckZ = bp.z; }
  if (bot.moveAcc >= 1) {
    const net = Math.hypot(bot.obj.position.x - (bot.stuckX || ox), bot.obj.position.z - (bot.stuckZ || oz));
    if (net < 0.5) {
      bot.stuckLong = (bot.stuckLong || 0) + bot.moveAcc;
      botDetour(bot);
      if (bot.stuckLong >= 2.5) {
        // p11: no teleporting - shove sideways and re-plan toward a nearby node
        const sa = bot.yaw + (Math.random() < 0.5 ? 1 : -1) * Math.PI / 2;
        bot.shoveX = Math.sin(sa) * 3.2; bot.shoveZ = Math.cos(sa) * 3.2; bot.shoveT = 0.7; bot.strafeSign = -(bot.strafeSign || 1);
        bot.pickTgt = null; bot.rearmTgt = null;
        bot.wander = roamNode(bp.x, bp.z);
        if (bot.wander) botSetPath(bot, bot.wander.x, bot.wander.z);
        bot.stuckLong = 0;
      }
    } else bot.stuckLong = 0;
    bot.moveAcc = 0; bot.stuckX = bot.obj.position.x; bot.stuckZ = bot.obj.position.z;
  }

  if (canShoot) fireFromBot(bot);
  playAction(bot.char, canAim ? 'Run_and_Shoot' : (ran ? 'Running' : 'Idle_9'), 0.12, false, bot);

  if (bot.char && bot.weaponHold && bot.char.hand) {
    bot.obj.updateMatrixWorld(true);
    bot.char.hand.matrixWorld.decompose(handPos, handQ, tmpS);
    aimEuler.set(canAim ? -bot.gunKick * 1.1 : 0.35, bot.obj.rotation.y + (canAim ? 0 : 0.15), 0, 'YXZ');
    bot.weaponHold.quaternion.setFromEuler(aimEuler);
    bot.weaponHold.position.copy(handPos).add(handOffP.clone().applyQuaternion(bot.weaponHold.quaternion));
    bot.weaponHold.position.x -= Math.sin(bot.obj.rotation.y) * bot.gunKick; bot.weaponHold.position.z -= Math.cos(bot.obj.rotation.y) * bot.gunKick;
    bot.weaponHold.visible = true;
  }
  if (bot.plate) bot.plate.lookAt(camera.position);
}

function arenaResetLoadout(f) {
  f.shield = 0; f.shieldMax = 0;
  if (f.isPlayer) {
    for (const id of WPN_ORDER) state.ammo[id] = { mag: 0, reserve: 0 };
    state.ammo.m9 = { mag: 15, reserve: 45 };
    state.slots = ['m9'];
    state.shield = 0; state.shieldMax = 0;
    if (bubble) bubble.visible = false;
    equipWeapon('m9');
  } else {
    for (const id of WPN_ORDER) f.ammo[id] = { mag: 0, reserve: 0 };
    f.ammo.m9 = { mag: 15, reserve: 45 };
    f.slots = ['m9'];
    botEquip(f, 'm9');
  }
}
function arenaRespawn(f) {
  const avoid = livingCombatants().map((c) => c.obj.position);
  const p = farSpawn(avoid);
  f.obj.position.set(p.x, 0, p.z);
  f.downT = 0; f.hp = f.maxHp || 100;
  f.obj.visible = true;
  arenaResetLoadout(f);
  if (f.isPlayer) {
    state.downT = 0; state.hp = state.maxHp;
    player.position.set(p.x, 0, p.z);
    $('downmsg').classList.add('hidden');
    if (weaponHold) weaponHold.visible = true;
    playAction(curChar, 'Idle_9', 0.05);
    updateHud();
  } else {
    if (f.weaponHold) f.weaponHold.visible = true;
    playAction(f.char, 'Idle_9', 0.05, false, f);
  }
}

function markArenaHit(f, src) {
  if (!f || !src || src === 'world') return;
  f.hitBy = f.hitBy || {};
  f.hitBy[src] = performance.now();
}
function hurtFighter(f, amt, src, wid) {
  if (!f || f.downT > 0 || arenaEnded) return;
  markArenaHit(f, src);
  if (f.isPlayer) {
    const prev = state.hp;
    if (state.phase !== 'play' || state.downT > 0) return;
    state.hitT = 0;
    if (state.shield > 0) { const ab = Math.min(state.shield, amt); state.shield -= ab; amt -= ab; }
    if (amt > 0) state.hp -= amt;
    const hb = $('hpbar'); hb.classList.remove('hit'); void hb.offsetWidth; hb.classList.add('hit');
    updateHud();
    $('flash').style.opacity = 1; setTimeout(() => ($('flash').style.opacity = 0), 120);
    if (state.hp <= 0 && prev > 0) arenaDown(f, src, wid);
  } else {
    if (f.shield > 0) { const ab = Math.min(f.shield, amt); f.shield -= ab; amt -= ab; }
    f.hp -= amt;
    f.hurtT = 1.6; // we felt that: if we can't see who it was, turn toward where it came from (roughly)
    if (f.hp > 0 && f.lostT > 0.8) {
      const att = src === 'player' ? arenaPlayer : fighters.find((b) => b.id === src);
      if (att && att !== f) { f.lostX = att.obj.position.x + (Math.random() - 0.5) * 5; f.lostZ = att.obj.position.z + (Math.random() - 0.5) * 5; f.lostT = 0.6; f.lostVx = 0; f.lostVz = 0; }
    }
    if (f.hp <= 0) arenaDown(f, src, wid);
  }
}
// ---------- p38: Arena kill cam (replay of the final kill) + podium results ----------
const KC_HZ = 18, KC_LEN = 4.2, KC_SLOW = 0.4, KC_END = 1.7, KC_FREEZE = 1.1;
const kc = { buf: [], t: 0, acc: 0, last: null, keys: new Map(), on: false, results: null };
const kcAct = (f) => (f.isPlayer ? (curChar === null ? null : curLoco) : f.loco);
function kcKey(f) {
  let k = kc.keys.get(f); if (k == null) { k = kc.keys.size; kc.keys.set(f, k); }
  return k;
}
function kcSample(dt) {
  kc.t += dt; kc.acc += dt;
  if (kc.acc < 1 / KC_HZ) return;
  kc.acc = 0;
  const fr = { t: kc.t, f: [], b: [] };
  for (const f of combatants()) {
    const a = kcAct(f), gun = f.isPlayer ? weaponHold : f.weaponHold, p = f.obj.position;
    fr.f.push([kcKey(f), p.x, p.y, p.z, f.obj.rotation.y, a ? a.getClip().name : '', a ? a.time : 0, gun && gun.visible ? 1 : 0, f.downT > 0 ? 1 : 0]);
  }
  for (const b of bullets) { const p = b.mesh.position; fr.b.push([p.x, p.y, p.z, b.mesh.rotation.y, b.wid || '', b.mesh.quaternion]); }
  kc.buf.push(fr);
  while (kc.buf.length > 2 && kc.buf[0].t < kc.t - KC_LEN) kc.buf.shift();
}
function kcUi() {
  if (kc.ui) return kc.ui;
  const st = document.createElement('style');
  st.textContent = '#killcam{position:fixed;inset:0;z-index:40;pointer-events:none;display:none;font-family:inherit}#killcam.on{display:block}'
    + '#killcam .kc-top{position:absolute;left:0;right:0;top:0;height:11%;background:#000}#killcam .kc-bot{position:absolute;left:0;right:0;bottom:0;height:13%;background:#000}'
    + '#killcam .kc-lbl{position:absolute;left:0;right:0;top:calc(11% + 8px);text-align:center;font-weight:900;letter-spacing:.2em;font-size:26px;color:#fff27a;text-shadow:0 0 16px #ff9a2a,0 3px 10px #000}'
    + '#killcam .kc-sub{position:absolute;left:0;right:0;bottom:calc(13% + 8px);text-align:center;font-weight:800;font-size:15px;color:#fff;text-shadow:0 2px 8px #000;letter-spacing:.04em}'
    + '#killcam .kc-skip{position:absolute;right:calc(14px + env(safe-area-inset-right,0px));top:calc(11% + 10px);pointer-events:auto;padding:7px 16px;border-radius:12px;border:2px solid rgba(255,255,255,.6);background:rgba(14,10,34,.7);color:#fff;font-weight:900;font-size:13px;letter-spacing:.1em}'
    + '#podium3{display:flex;align-items:flex-end;justify-content:center;gap:8px;margin:2px 0 6px}#podium3 .pd{display:flex;flex-direction:column;align-items:center;width:31%}'
    + '#podium3 .pd img{height:62px;object-fit:contain;filter:drop-shadow(0 3px 6px rgba(0,0,0,.6))}#podium3 .pd.p1 img{height:80px}'
    + '#podium3 .pd .blk{width:100%;border-radius:8px 8px 3px 3px;font-weight:900;font-size:18px;color:#1b1230;display:flex;align-items:center;justify-content:center}'
    + '#podium3 .p1 .blk{height:44px;background:linear-gradient(#ffe27a,#f0a51c)}#podium3 .p2 .blk{height:32px;background:linear-gradient(#eef2fa,#aab4c8)}#podium3 .p3 .blk{height:24px;background:linear-gradient(#e8a36a,#b06a34)}'
    + '#podium3 .pd .pn{font-weight:800;font-size:11px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-bottom:2px}'
    + '#podium3 .pd.me .pn{color:#fff27a}#over.ao #overboard #podium3 + .ar.hd{margin-top:2px}'
    + '#over.ao{background:rgba(8,12,20,.72)}#over.podlive{background:transparent!important}#podium3 .pd img{visibility:hidden}';
  document.head.appendChild(st);
  const el = document.createElement('div'); el.id = 'killcam';
  el.innerHTML = '<div class="kc-top"></div><div class="kc-bot"></div><div class="kc-lbl">FINAL KILL</div><div class="kc-sub"></div><button class="kc-skip">SKIP</button>';
  document.body.appendChild(el);
  el.querySelector('.kc-skip').addEventListener('click', () => kcFinish());
  kc.ui = el; return el;
}
function kcStart() {
  const L = kc.last;
  if (!L || kc.buf.length < 4 || !kc.keys.has(L.killer) || !kc.keys.has(L.victim)) return false;
  kcUi();
  // hide live bullets; the replay draws its own recorded ones
  for (const b of bullets) b.mesh.visible = false;
  const tr = kc.tr = kc.tr || [];
  for (const m of tr) m.visible = false;
  const saved = [];
  for (const f of combatants()) { const a = kcAct(f); saved.push({ f, t: a ? a.time : 0, ts: a ? a.timeScale : 1, vis: f.obj.visible, gun: f.isPlayer ? weaponHold : f.weaponHold, gv: (f.isPlayer ? weaponHold : f.weaponHold) ? (f.isPlayer ? weaponHold : f.weaponHold).visible : false }); if (a) a.timeScale = 0; }
  const start = Math.max(kc.buf[0].t, L.t - 1.6);
  kc.play = { L, start, end: L.t + KC_END, rt: start, freeze: 0, saved, killer: L.killer };
  kc.on = true;
  const ui = kc.ui; ui.classList.add('on');
  const kn = L.killer ? (L.killer.isPlayer ? displayName() : L.killer.name) : '—', vn = L.victim.isPlayer ? displayName() : L.victim.name;
  ui.querySelector('.kc-sub').textContent = kn + '  ›  ' + vn + (L.wid && WEAPON_DEFS[L.wid] ? '   ·   ' + WEAPON_DEFS[L.wid].name : '');
  ui.querySelector('.kc-lbl').textContent = L.byTimer ? 'FINAL MOMENTS' : 'FINAL KILL';
  return true;
}
function kcFinish() {
  if (!kc.on) return;
  kc.on = false; kc.ui.classList.remove('on');
  const P = kc.play;
  for (const s of P.saved) { const a = kcAct(s.f); if (a) { a.timeScale = s.ts; } s.f.obj.visible = s.vis; if (s.gun) s.gun.visible = s.gv; }
  for (const b of bullets) b.mesh.visible = true;
  if (kc.tr) for (const m of kc.tr) m.visible = false;
  $('over').classList.remove('hidden');
  if (podS.pending) { podStage(podS.pending); podS.pending = null; }
}
const _kcq = new THREE.Quaternion(), _kcv = new THREE.Vector3();
function kcFrame(dt) {
  const P = kc.play, buf = kc.buf;
  if (P.freeze > 0) { P.freeze -= dt; if (P.freeze <= 0) { kcFinish(); return; } }
  else {
    P.rt += dt * KC_SLOW;
    if (P.rt >= P.end) { P.rt = P.end; P.freeze = KC_FREEZE; }
  }
  // find bracketing samples
  let i = 0; while (i < buf.length - 2 && buf[i + 1].t <= P.rt) i++;
  const A = buf[i], B = buf[Math.min(buf.length - 1, i + 1)], u = B.t > A.t ? Math.max(0, Math.min(1, (P.rt - A.t) / (B.t - A.t))) : 0;
  const bm = new Map(B.f.map((r) => [r[0], r]));
  let kp = null, kyaw = 0;
  for (const s of P.saved) {
    const k = kc.keys.get(s.f), ra = A.f.find((r) => r[0] === k), rb = bm.get(k);
    if (!ra) continue;
    const r2 = rb || ra, f = s.f, o = f.obj;
    o.position.set(ra[1] + (r2[1] - ra[1]) * u, ra[2] + (r2[2] - ra[2]) * u, ra[3] + (r2[3] - ra[3]) * u);
    let dy = r2[4] - ra[4]; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); o.rotation.y = ra[4] + dy * u;
    const a = kcAct(f);
    if (a) {
      const ch = f.isPlayer ? curChar : f.char;
      if (ra[5] && a.getClip().name !== ra[5] && ch && ch.actions[ra[5]]) { playAction(ch, ra[5], 0.01, ra[5] === 'Dead', f.isPlayer ? undefined : f); }
      const a2 = kcAct(f); if (a2) { a2.time = ra[6]; if (f.isPlayer) curChar.mixer.update(0); else if (f.char) f.char.mixer.update(0); }
    }
    if (s.gun) s.gun.visible = !!ra[7];
    if (f === P.killer) { kp = o.position.clone(); kyaw = o.rotation.y; }
  }
  // recorded bullets
  const tr = kc.tr = kc.tr || [];
  A.b.forEach((b, n) => {
    let m = tr[n];
    if (!m) { m = new THREE.Mesh(new THREE.SphereGeometry(0.11, 6, 5), new THREE.MeshBasicMaterial({ color: 0xffe08a, toneMapped: false })); m.frustumCulled = false; scene.add(m); tr[n] = m; }
    m.position.set(b[0], b[1], b[2]); m.visible = true;
    const c = LASER_COL[b[4]]; if (c) m.material.color.setHex(c); else m.material.color.setHex(0xffe08a);
  });
  for (let n = A.b.length; n < tr.length; n++) tr[n].visible = false;
  // camera: behind the killer's shoulder
  if (kp) {
    const fx = Math.sin(kyaw), fz = Math.cos(kyaw), rx = Math.cos(kyaw), rz = -Math.sin(kyaw);
    const cx = kp.x - fx * 2.7 + rx * 0.75, cz = kp.z - fz * 2.7 + rz * 0.75;
    const hit = segmentHit(kp.x, kp.z, cx, cz, kp.y + 1.6);
    const k = hit ? Math.max(0.25, hit.t * 0.85) : 1;
    camera.position.set(kp.x + (cx - kp.x) * k, kp.y + 1.85, kp.z + (cz - kp.z) * k);
    camera.lookAt(kp.x + fx * 4.5, kp.y + 1.05, kp.z + fz * 4.5);
  }
}
function arenaDown(victim, src, wid) {
  if (victim.downT > 0) return;
  victim.downT = ARENA_RESPAWN;
  victim.deaths++;
  victim.hp = 0;
  const killer = src === 'player' ? arenaPlayer : fighters.find((b) => b.id === src);
  if (killer && killer !== victim) killer.kills++;
  if (killer && killer.isPlayer && killer !== victim && wid && WEAPON_DEFS[wid]) { wKills[wid] = (wKills[wid] || 0) + 1; LS.set('tamakiWKills', wKills); } // arena kills count toward skins/slain too
  if (arenaMatch && !state.spectate) {
    const now = performance.now();
    if (killer && killer.isPlayer && killer !== victim) {
      if (now - (arenaMatch.lastKillAt || 0) < 4000) arenaMatch.multi++; else arenaMatch.multi = 1;
      arenaMatch.lastKillAt = now;
      if (arenaMatch.multi >= 2) ach('ar_double');
      if (arenaMatch.multi >= 3) ach('ar_triple');
      arenaMatch.streak++;
      if (arenaMatch.streak > arenaMatch.bestStreak) arenaMatch.bestStreak = arenaMatch.streak;
      if (arenaMatch.streak >= 5) ach('ar_streak5');
      if (wid && WEAPON_DEFS[wid]) {
        arenaMatch.guns[wid] = (arenaMatch.guns[wid] || 0) + 1;
        if (AMMO_CLASS[wid] !== 'pistol') arenaMatch.nonPistol = true;
      }
      ach('ar_first');
    }
    if (victim.isPlayer) arenaMatch.streak = 0;
    if (killer && killer !== victim && !killer.isPlayer && victim.hitBy && victim.hitBy.player && now - victim.hitBy.player < 5000) arenaMatch.assists++;
  }
  if (victim.isPlayer) {
    state.downT = ARENA_RESPAWN; state.hp = 0;
    if (weaponHold) weaponHold.visible = false;
    playAction(curChar, 'Dead', 0.1, true);
    $('downmsg').classList.remove('hidden');
    $('downmsg').textContent = 'RESPAWNING 3';
    updateHud();
  } else {
    if (victim.weaponHold) victim.weaponHold.visible = false;
    playAction(victim.char, 'Dead', 0.1, true, victim);
  }
  killFeed(killer && killer !== victim ? killer : null, victim, wid);
  renderArenaBoard();
  if (killer && killer !== victim) kc.last = { t: kc.t, killer, victim, wid, byTimer: false };
  if (killer && killer !== victim && killer.kills >= ARENA_FRAG) endArena();
}

function followObj() {
  if (state.spectate && fighters[specIndex]) return fighters[specIndex].obj;
  return player;
}
function cycleSpec(dir) {
  if (!fighters.length) return;
  specIndex = (specIndex + dir + fighters.length) % fighters.length;
  updateSpecLabel();
}
function updateSpecLabel() {
  const f = fighters[specIndex];
  const el = $('speclbl');
  if (!f || !el) return;
  const sr = getSR(f.srKey), tier = srTier(sr);
  const gold = tier.id === 'slayer' ? ' tier-slayer' : '';
  el.innerHTML = `${emblemHtml(sr)} <span class="${gold}">${f.name}</span> · ${tier.name} · SR ${sr}`;
  if (state.spectate) {
    $('hplbl').textContent = f.name;
    $('badge').textContent = f.name[0];
    document.documentElement.style.setProperty('--cc', CHAR_COLOR[f.charId] || '#3ddc84');
    const pct = Math.max(0, (f.hp / (f.maxHp || 100)) * 100);
    $('hpfill').style.width = pct + '%'; $('hpghost').style.width = pct + '%';
    $('hptext').textContent = Math.max(0, Math.ceil(f.hp));
    $('hpbar').classList.toggle('low', pct <= 30);
  }
}

function startArena() {
  clearArena(true);
  arenaEnded = false; kc.buf.length = 0; kc.last = null; kc.keys = new Map(); kc.t = 0;
  state.mode = 'arena';
  state.arenaT = Q.has('fast') ? 45 : 420;
  state.downT = 0;
  arenaFeeds = [];
  const feed = $('arenafeed'); if (feed) feed.innerHTML = '';
  const roster = state.spectate ? ARENA_CAST.slice() : ARENA_CAST.filter((id) => id !== state.char);
  const used = [];
  if (state.spectate) {
    if (curChar && curChar.model.parent === player) player.remove(curChar.model);
    if (weaponHold) weaponHold.visible = false;
    if (player.userData.shadow) player.userData.shadow.visible = false;
  } else {
    if (player.userData.shadow) player.userData.shadow.visible = true;
    const p0 = farSpawn([{ x: 0, z: 0 }]);
    player.position.set(p0.x, 0, p0.z);
    used.push(player.position);
    arenaMatch = { assists: 0, streak: 0, bestStreak: 0, multi: 0, lastKillAt: 0, guns: {}, nonPistol: false };
    arenaPlayer = {
      id: 'player', charId: state.char, name: displayName(), isPlayer: true, srKey: 'player',
      obj: player, h: 1.7, r: 0.45, downT: 0, kills: 0, deaths: 0, hp: 100, maxHp: 100, shield: 0,
    };
    $('hplbl').textContent = displayName();
  }
  for (const id of roster) {
    const p = farSpawn(used);
    const bot = createArenaBot(id, p);
    used.push(bot.obj.position);
    fighters.push(bot);
  }
  if (state.spectate) { specIndex = 0; updateSpecLabel(); }
  setupArenaLoot();
  renderArenaBoard();
  const b = $('wavebanner'); b.textContent = state.spectate ? 'SPECTATE' : 'ARENA'; b.style.opacity = 1; setTimeout(() => (b.style.opacity = 0), 1400);
  playControls(true);
  updateHud();
}

function clearArena(keepMode) {
  for (const f of fighters) {
    if (f.weaponHold) f.weaponHold.visible = false;
    for (const k in f.guns) if (f.guns[k]) scene.remove(f.guns[k]);
    if (f.shadow) scene.remove(f.shadow);
    if (f.shMesh) { scene.remove(f.shMesh); f.shMesh = null; }
    if (f.char && f.char.model.parent === f.obj) f.obj.remove(f.char.model);
    scene.remove(f.obj);
  }
  fighters.length = 0;
  clearArenaLoot();
  arenaPlayer = null;
  arenaFeeds = [];
  arenaEnded = false;
  state.downT = 0;
  if (player && player.userData.shadow) player.userData.shadow.visible = true;
  ['arenahud', 'downmsg', 'specbar', 'specprev', 'specnext'].forEach((id) => { const el = $(id); if (el) el.classList.add('hidden'); });
  if (!keepMode) state.spectate = false;
}

function standings() {
  return combatants().slice().sort((a, b) => b.kills - a.kills || a.deaths - b.deaths || (a.name || '').localeCompare(b.name || ''));
}
let arenaSimulating = false;

// p38b: podium shows the real character models (idle / dance), drawn by the normal scene render
const podS = { on: false, items: [], hid: [], bg: null, rows: null, pending: null };
function podModel(f) {
  const src = f.isPlayer ? curChar : f.char;
  if (!src || !src.model) return null;
  const g = SkeletonUtils.clone(src.model);
  g.position.set(0, 0, 0); g.rotation.set(0, 0, 0); g.visible = true;
  g.traverse((o) => { if (o.isMesh) o.frustumCulled = false; });
  const mx = new THREE.AnimationMixer(g), acts = {};
  for (const c of src.gltf.animations) acts[c.name] = mx.clipAction(c);
  return { g, mx, acts, id: f.charId };
}
function podStage(rows) {
  podClear();
  const top = rows.slice(0, 3);
  for (const o of scene.children) if (o.visible && !o.isLight) { podS.hid.push(o); o.visible = false; }
  if (!podS.bg) { podS.bg = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: 0x0a0e1a, depthWrite: false, depthTest: false, fog: false })); podS.bg.renderOrder = -1000; podS.bg.frustumCulled = false; }
  scene.add(podS.bg); podS.bg.visible = true;
  top.forEach((f, i) => {
    const m = podModel(f); if (!m) return;
    const dance = CHAR_DEFS[f.charId] && CHAR_DEFS[f.charId].dance;
    const a = (i === 0 && dance && m.acts[dance]) ? m.acts[dance] : (m.acts.Idle_9 || Object.values(m.acts)[0]);
    if (a) { a.reset().play(); }
    m.mx.update(0.01);
    scene.add(m.g);
    podS.items.push({ m, i, el: null });
  });
  podS.on = true; podS.rows = rows;
  $('over').classList.add('podlive');
}
function podClear() {
  if (!podS.on && !podS.items.length) return;
  for (const it of podS.items) scene.remove(it.m.g);
  podS.items.length = 0;
  if (podS.bg) scene.remove(podS.bg);
  for (const o of podS.hid) o.visible = true;
  podS.hid.length = 0; podS.on = false;
  const ov = $('over'); if (ov) ov.classList.remove('podlive');
}
const _podV = new THREE.Vector3();
function podFrame(dt) {
  if (!podS.on) return;
  const W = innerWidth, H = innerHeight;
  camera.position.set(0, 1.7, 9); camera.lookAt(0, 1.1, 0); camera.updateMatrixWorld(true);
  // backdrop far behind everything, filling the view
  podS.bg.position.copy(camera.position); podS.bg.quaternion.copy(camera.quaternion); podS.bg.translateZ(-60); podS.bg.scale.set(300, 300, 1);
  for (const it of podS.items) {
    it.m.mx.update(dt);
    const slot = document.querySelector('#podium3 .pd.p' + (it.i + 1));
    const blk = slot && slot.querySelector('.blk');
    if (!blk) { it.m.g.visible = false; continue; }
    it.m.g.visible = true;
    const r = blk.getBoundingClientRect();
    const sx = r.left + r.width / 2, sy = r.top + 1;
    _podV.set((sx / W) * 2 - 1, -(sy / H) * 2 + 1, 0.5).unproject(camera);
    const dir = _podV.sub(camera.position).normalize();
    const dist = 9;
    const pos = camera.position.clone().addScaledVector(dir, dist);
    // screen pixels per world unit at that distance
    const ppu = H / (2 * dist * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
    const want = (it.i === 0 ? 80 : 66) * (H < 430 ? 0.86 : 1);
    if (!it.m.h) { const bb = new THREE.Box3().setFromObject(it.m.g, true); it.m.h = Math.max(0.05, (bb.max.y - bb.min.y) / it.m.g.scale.y); it.m.foot = (bb.min.y - it.m.g.position.y) / it.m.g.scale.y; }
    const sc = want / (it.m.h * ppu);
    it.m.g.scale.setScalar(sc);
    it.m.g.position.copy(pos); it.m.g.position.y -= (it.m.foot || 0) * sc;
    it.m.g.rotation.y = Math.atan2(camera.position.x - pos.x, camera.position.z - pos.z);
  }
}
let _podLast = 0; function dt0() { const n = performance.now(); const d = _podLast ? (n - _podLast) / 1000 : 0.016; _podLast = n; return d; }
function podiumResults(rows, deltas) {
  const board = $('overboard'); if (!board) return;
  kcUi();
  const top = rows.slice(0, 3), order = [1, 0, 2].filter((i) => top[i]);
  const pod = '<div id="podium3">' + order.map((i) => { const f = top[i]; const nm = f.isPlayer ? displayName() : f.name; return `<div class="pd p${i + 1}${f.isPlayer ? ' me' : ''}"><span class="pn">${nm}</span>${portraitImg(f.charId)}<div class="blk">${i + 1}</div></div>`; }).join('') + '</div>';
  board.innerHTML = pod + board.innerHTML;
  $('restart').textContent = 'REMATCH'; $('overmenu').textContent = 'MENU';
  podS.pending = rows;
}
function endArena() {
  if (arenaEnded || arenaSimulating) return;
  arenaEnded = true; arenaEndWait = performance.now() + 900;
  state.phase = 'dead';
  playControls(false);
  input.fire = false;
  AU.setMusic('none');
  const rows = standings();
  const deltas = [];
  rows.forEach((f, i) => {
    const before = getSR(f.srKey);
    const raw = SR_DELTA[i] != null ? SR_DELTA[i] : SR_DELTA[SR_DELTA.length - 1];
    const after = Math.max(0, before + raw);
    srData[f.srKey] = after;
    deltas.push({ f, i, before, after, delta: after - before });
  });
  saveSR();
  if (!state.spectate && arenaPlayer) {
    const s = arenaSeason();
    s.matches = (s.matches || 0) + 1;
    s.kills = (s.kills || 0) + arenaPlayer.kills;
    if (arenaPlayer.kills > (s.best || 0)) s.best = arenaPlayer.kills;
    if (rows[0] === arenaPlayer) s.wins = (s.wins || 0) + 1;
    saveArenaSeason(s);
    const m = arenaMatch || { assists: 0, bestStreak: 0, guns: {}, nonPistol: false };
    career.arena.deaths = (career.arena.deaths || 0) + (arenaPlayer.deaths || 0);
    career.arena.assists = (career.arena.assists || 0) + (m.assists || 0);
    career.arena.streakBest = Math.max(career.arena.streakBest || 0, m.bestStreak || 0);
    const srNow = getSR('player');
    if (srNow > (career.arena.peak || 0)) career.arena.peak = srNow;
    bumpChar(career.arena.byChar, state.char, rows[0] === arenaPlayer);
    for (const g in (m.guns || {})) career.arena.byGun[g] = (career.arena.byGun[g] || 0) + m.guns[g];
    saveCareer();
    if (rows[0] === arenaPlayer) {
      ach('ar_win');
      if ((s.wins || 0) >= 10) ach('ar_wins10');
      if (!m.nonPistol) ach('ar_pistol');
      if ((arenaPlayer.deaths || 0) === 0) ach('ar_flawless');
    }
    if ((arenaPlayer.kills || 0) >= 10) ach('ar_10k');
    if ((arenaPlayer.kills || 0) >= 4 && ((arenaPlayer.deaths || 0) === 0 || arenaPlayer.kills / arenaPlayer.deaths >= 2)) ach('ar_kd2');
    if (Object.values(career.arena.byGun).some((n) => n >= 25)) ach('ar_gun25');
    if ((career.arena.peak || 0) >= 1700) ach('ar_slayer');
    renderArenaRecord();
  }
  $('overtitle').textContent = state.spectate ? 'ARENA RESULTS' : (rows[0] && rows[0].isPlayer ? 'VICTORY' : 'ARENA OVER');
  $('oversub').classList.add('hidden');
  $('best').textContent = state.spectate ? 'All-AI match' : `SEASON  ${arenaSeason().wins}W · ${arenaSeason().matches}M · ${arenaSeason().kills} KILLS`;
  const board = $('overboard');
  board.classList.remove('hidden'); $('over').classList.add('ao');
  board.innerHTML = '<div class="ar hd"><span class="pl"></span><span class="emb0"></span><span class="nm">PLAYER</span><span class="fr">K</span><span class="dth">D</span><span class="srd">SR±</span><span class="srv">SR</span></div>' + deltas.map(({ f, i, after, delta }) => {
    const sr = after, tier = srTier(sr);
    const nm = f.isPlayer ? displayName() : f.name;
    const gold = tier.id === 'slayer' ? ' tier-slayer' : '';
    const ds = (delta >= 0 ? '+' : '') + delta;
    return `<div class="ar${f.isPlayer ? ' me' : ''}"><span class="pl">${i + 1}</span>${emblemHtml(sr)}<span class="nm${gold}">${nm}</span><span class="fr">${f.kills}</span><span class="dth">${f.deaths || 0}</span><span class="srd${delta < 0 ? ' neg' : ''}">${ds}</span><span class="srv">${sr}</span></div>`;
  }).join('');
  podiumResults(rows, deltas);
  if (!(state.mode === 'arena' && kcStart())) setTimeout(() => { if (!kc.on) { $('over').classList.remove('hidden'); if (podS.pending) { podStage(podS.pending); podS.pending = null; } } }, 600);
}

function tickArena(dt) {
  if (state.mode !== 'arena' || arenaEnded || state.phase === 'dead') return;
  if (state.phase === 'play') {
    state.arenaT -= dt;
    if (state.arenaT <= 0) { state.arenaT = 0; if (kc.last && kc.t - kc.last.t > 3) kc.last = null; endArena(); return; }
    kcSample(dt);
    for (const f of fighters) tickBot(f, dt);
    // keep bots from stacking
    const folk = livingCombatants();
    for (let i = 0; i < folk.length; i++) {
      for (let j = i + 1; j < folk.length; j++) {
        const a = folk[i], b = folk[j];
        const dx = a.obj.position.x - b.obj.position.x, dz = a.obj.position.z - b.obj.position.z, d = Math.hypot(dx, dz), min = a.r + b.r + 0.12;
        if (d > 0 && d < min) {
          const p = (min - d) * 0.5, nx = dx / d, nz = dz / d;
          a.obj.position.x += nx * p; a.obj.position.z += nz * p;
          b.obj.position.x -= nx * p; b.obj.position.z -= nz * p;
          constrain(a.obj, 0.45); constrain(b.obj, 0.45);
        }
      }
    }
    tickArenaLoot(dt);
    if (arenaPlayer && arenaPlayer.downT > 0) {
      arenaPlayer.downT -= dt; state.downT = arenaPlayer.downT;
      const el = $('downmsg'); if (el) el.textContent = 'RESPAWNING ' + Math.max(1, Math.ceil(arenaPlayer.downT));
      if (arenaPlayer.downT <= 0) arenaRespawn(arenaPlayer);
    }
    renderArenaBoard();
    if (state.spectate) updateSpecLabel();
  }
}

function slimeCardHtml() {
  const sr = getSR('player'), tier = srTier(sr);
  const card = NAME_CARDS.find((c) => c.id === profile.card) || NAME_CARDS[0];
  const gold = tier.id === 'slayer' ? ' tier-slayer' : '';
  const favId = CHAR_DEFS[profile.favorite] ? profile.favorite : 'anko';
  const fav = CHAR_DEFS[favId].name;
  const guns = (profile.showcase || []).map((id) => {
    if (!WEAPON_DEFS[id]) return '';
    const sk = SKINS[skinOf(id)] ? SKINS[skinOf(id)].name : 'DEFAULT';
    return `<div class="sg">${thumbs[id] ? `<img alt="" src="${thumbs[id]}">` : ''}<b>${WEAPON_DEFS[id].name}</b><b>${sk}</b></div>`;
  }).join('');
  return `<div class="slimecard"><div class="sc-banner ncard-${card.id}">${card.name}</div><div class="sc-body"><div class="sc-top"><div class="sc-port">${portraitImg(favId)}<span class="sc-favlab">FAV GUARDIAN</span><b>${fav}</b></div><div class="sc-meta"><div class="sc-name${gold}">${displayName()}</div><div class="sc-rank${gold}">${emblemHtml(sr, 'lg')} ${tier.name}</div><div class="sc-sr"><span>ARENA SR</span>${sr}</div></div></div><div class="sc-guns">${guns || '<div class="sg"><b>NO GUNS</b></div>'}</div></div></div>`;
}
function renderProfile() {
  profile.card = cardUnlocked(NAME_CARDS.find((c) => c.id === profile.card) || NAME_CARDS[0]) ? profile.card : 'rookie';
  $('profcard').innerHTML = slimeCardHtml();
  const inp = $('pname'); if (inp && document.activeElement !== inp) inp.value = profile.name;
  const fav = $('favrow'); fav.innerHTML = '';
  for (const id of Object.keys(CHAR_DEFS)) {
    const b = document.createElement('button');
    b.className = id === profile.favorite ? 'on' : '';
    b.innerHTML = portraitImg(id) + `<b>${CHAR_DEFS[id].name}</b>`;
    b.addEventListener('click', () => { profile.favorite = id; saveProfile(); AU.uiTap(); renderProfile(); });
    fav.appendChild(b);
  }
  const show = $('showrow'); show.innerHTML = '';
  for (let i = 0; i < 3; i++) {
    const id = profile.showcase[i];
    const b = document.createElement('button');
    b.className = pickSlot === i ? 'on' : '';
    b.innerHTML = id && WEAPON_DEFS[id] ? `${thumbs[id] ? `<img alt="" src="${thumbs[id]}">` : ''}<b>${WEAPON_DEFS[id].name}</b>` : '<b>+ GUN</b>';
    b.addEventListener('click', () => { pickSlot = pickSlot === i ? -1 : i; renderProfile(); });
    show.appendChild(b);
  }
  const gp = $('gunpick');
  if (pickSlot >= 0) {
    gp.classList.remove('hidden'); gp.innerHTML = '';
    for (const id of WPN_ORDER) {
      const b = document.createElement('button');
      b.innerHTML = `${thumbs[id] ? `<img alt="" src="${thumbs[id]}">` : ''}<b>${WEAPON_DEFS[id].name}</b>`;
      b.addEventListener('click', () => {
        const next = profile.showcase.slice(0, 3);
        while (next.length < 3) next.push(null);
        next[pickSlot] = id;
        profile.showcase = next.filter(Boolean).filter((v, i, a) => a.indexOf(v) === i).slice(0, 3);
        pickSlot = -1; saveProfile(); AU.uiTap(); renderProfile();
      });
      gp.appendChild(b);
    }
  } else { gp.classList.add('hidden'); gp.innerHTML = ''; }
  const row = $('cardrow'); row.innerHTML = '';
  for (const c of NAME_CARDS) {
    const un = cardUnlocked(c);
    const b = document.createElement('button');
    b.className = 'ncpick ncard-' + c.id + (profile.card === c.id ? ' on' : '') + (un ? '' : ' lock');
    const a = c.ach && ACH.find((x) => x[0] === c.ach);
    b.innerHTML = un ? c.name : LOCK_SVG + ' ' + (a ? a[1] : c.name);
    b.addEventListener('click', () => { if (!un) return; profile.card = c.id; saveProfile(); AU.uiTap(); renderProfile(); });
    row.appendChild(b);
  }
}
// p33: Slime Ball court picker (BEACH is the default, SNOW is the winter court)
const SUN_SVG = '<svg class="mi" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="currentColor"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const FLAKE_SVG = '<svg class="mi" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5v19M3.8 7.2l16.4 9.6M20.2 7.2L3.8 16.8M9.5 4.2L12 6.4l2.5-2.2M9.5 19.8L12 17.6l2.5 2.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function courtPickHtml() {
  const c = VB && VB.getCourt ? VB.getCourt() : 'beach';
  return `<small>COURT</small><button type="button" class="vcb${c === 'beach' ? ' on' : ''}" data-court="beach">${SUN_SVG}BEACH</button><button type="button" class="vcb${c === 'snow' ? ' on' : ''}" data-court="snow">${FLAKE_SVG}SNOW</button>`;
}
document.addEventListener('click', (e) => {
  const b = e.target.closest && e.target.closest('[data-court]'); if (!b || !VB || !VB.setCourt) return;
  AU.uiTap(); VB.setCourt(b.dataset.court);
  document.querySelectorAll('[data-court]').forEach((x) => x.classList.toggle('on', x.dataset.court === b.dataset.court));
});
function renderSpecLobby() {
  const el = $('speclobby'); if (!el) return;
  const sc = $("speccourt"); if (sc) { sc.classList.toggle('hidden', specKind !== 'volley'); if (specKind === 'volley') sc.innerHTML = courtPickHtml(); }
  const vbBtn = $('specstartvb'), aBtn = $('specstart');
  if (vbBtn) vbBtn.classList.toggle('hidden', specKind !== 'volley');
  if (aBtn) aBtn.classList.toggle('hidden', specKind === 'volley');
  if (specKind === 'volley') {
    const ids = Object.keys(CHAR_DEFS).filter((id) => charCache[id]);
    el.innerHTML = ids.map((id) => { const sr = getBotSr(id, loadVolleyRec().sr), r = volleyRankAt(sr); return `<div class="specard">${emblemHtml(sr, 'lg')}<div><b>${CHAR_DEFS[id].name}</b><span>${r.name}</span><span>SR ${sr}</span></div></div>`; }).join('');
    return;
  }
  el.innerHTML = ARENA_CAST.map((id) => {
    const sr = getSR(id), tier = srTier(sr);
    const gold = tier.id === 'slayer' ? ' tier-slayer' : '';
    return `<div class="specard">${emblemHtml(sr, 'lg')}<div><b class="${gold}">${CHAR_DEFS[id].name}</b><span>${tier.name}</span><span>SR ${sr}</span></div></div>`;
  }).join('');
}
function refreshStartScreen() {
  const mode = state.mode === 'arena' ? 'ARENA' : state.mode === 'volley' ? 'SLIME BALL' : 'WAVE MODE';
  const sm = $('startmode'); if (sm) sm.textContent = mode + '  ·  Tamaki : Slime Slayer';
  const vb = state.mode === 'volley', h1 = $('hint1'), h2 = $('hint2');
  $('start').classList.toggle('vb', vb);
  if (h1) { h1.dataset.orig = h1.dataset.orig || h1.textContent; h1.textContent = vb ? '2v2 beach volleyball · you + an AI teammate · rally to 11, win by 2' : h1.dataset.orig; }
  if (h2) { h2.dataset.orig = h2.dataset.orig || h2.textContent; h2.textContent = vb ? 'Drag to move · HIT near the ball (Space) · push toward the net + HIT to send it over · HIT high at the net = SPIKE · JUMP (J/Shift) to block' : h2.dataset.orig; }
  const sb = $('startbtn'); if (sb && !sb.disabled) sb.textContent = state.mode === 'arena' ? 'START ARENA' : state.mode === 'volley' ? 'START SLIME BALL' : 'START WAVE';
  const sr = getSR('player'), tier = srTier(sr);
  const box = $('startsr');
  if (box) {
    if (vb) {
      const rec = loadVolleyRec(), r = volleyRankAt(rec.sr);
      const nxt = r.next != null ? ` · ${r.next - r.sr} TO NEXT` : '';
      box.innerHTML = `${emblemHtml(r.sr, 'lg')} <span style="color:${r.color};font-weight:900">${r.name}</span> <span>SLIME BALL SR ${r.sr}</span><span>${nxt}</span>`;
    } else box.innerHTML = `${emblemHtml(sr, 'lg')} <span>YOUR SR ${sr}</span> <span class="${tier.id === 'slayer' ? 'tier-slayer' : ''}">${tier.name}</span>`;
  }
  // p8: Slime Ball pre-match lineup with each AI's SR + rank badge
  let lu = $('vprelineup');
  if (vb && VB && VB.previewLineup) {
    if (!lu && box) { lu = document.createElement('div'); lu.id = 'vprelineup'; box.after(lu); }
    if (lu) {
      const L = VB.previewLineup();
      const cell = (name, sr, cls) => { const r = volleyRankAt(sr); return `<span class="vlp ${cls}"><b>${name}</b>${emblemHtml(r.sr)}<span style="color:${r.color}">${r.sr}</span></span>`; };
      lu.innerHTML = `<div class="vlpcol"><small>YOUR TEAM</small>${cell('YOU', L.psr, 'ally me')}${cell(CHAR_DEFS[L.ai[0].id].name, L.ai[0].sr, 'ally')}</div>` +
        `<div class="vlpcol"><small>OPPONENTS</small>${cell(CHAR_DEFS[L.ai[1].id].name, L.ai[1].sr, 'foe')}${cell(CHAR_DEFS[L.ai[2].id].name, L.ai[2].sr, 'foe')}</div>`;
      lu.classList.remove('hidden');
      let cr = $('vbcourt');
      if (!cr) { cr = document.createElement('div'); cr.id = 'vbcourt'; cr.className = 'courtrow'; lu.after(cr); }
      cr.innerHTML = courtPickHtml(); cr.classList.remove('hidden');
    }
  } else { if (lu) lu.classList.add('hidden'); const cr = $('vbcourt'); if (cr) cr.classList.add('hidden'); }
  document.querySelectorAll('#chars button').forEach((b) => {
    const id = b.dataset.char;
    const val = getSR(id);
    const t = srTier(val);
    const label = CHAR_DEFS[id] ? CHAR_DEFS[id].name : id;
    b.innerHTML = `${label}<small>${emblemHtml(val)} AI SR ${val}</small>`;
    b.classList.toggle('on', id === state.char);
  });
}

function simArenaStuck(seconds) {
  const rec = {};
  for (const f of fighters) rec[f.id] = { maxStill: 0, still: 0, acc: 0, x: f.obj.position.x, z: f.obj.position.z };
  const dt = 0.05, steps = Math.ceil(seconds / dt);
  const prevPhase = state.phase, prevEnded = arenaEnded, prevMode = state.mode, prevT = state.arenaT;
  state.mode = 'arena'; state.phase = 'play'; arenaEnded = false; arenaSimulating = true; state.arenaT = 9999;
  for (let i = 0; i < steps; i++) {
    tickArena(dt);
    arenaEnded = false; state.phase = 'play';
    for (const f of fighters) {
      if (f.downT > 0) { rec[f.id].x = f.obj.position.x; rec[f.id].z = f.obj.position.z; rec[f.id].acc = 0; rec[f.id].still = 0; continue; }
      rec[f.id].acc += dt;
      if (rec[f.id].acc >= 1) {
        const d = Math.hypot(f.obj.position.x - rec[f.id].x, f.obj.position.z - rec[f.id].z);
        if (d < 0.5) rec[f.id].still += rec[f.id].acc;
        else rec[f.id].still = 0;
        rec[f.id].maxStill = Math.max(rec[f.id].maxStill, rec[f.id].still);
        rec[f.id].x = f.obj.position.x; rec[f.id].z = f.obj.position.z; rec[f.id].acc = 0;
      }
    }
  }
  state.phase = prevPhase; arenaEnded = prevEnded; state.mode = prevMode; state.arenaT = prevT; arenaSimulating = false;
  const maxStill = Math.max(0, ...Object.values(rec).map((r) => r.maxStill));
  return { seconds, maxStill, bots: rec, failed: maxStill > 3 };
}

function hitArenaTargets(b, ox, oz, wall) {
  const list = livingCombatants();
  for (const f of list) {
    const fid = f.isPlayer ? 'player' : f.id;
    if (b.src && b.src === fid) continue;
    bodyCenter(f, tmpV2);
    if (b.mesh.position.distanceToSquared(tmpV2) < (f.r + 0.22) ** 2) {
      if (wall && Math.hypot(wall.x - ox, wall.z - oz) < Math.hypot(tmpV2.x - ox, tmpV2.z - oz) - f.r) break;
      if (b.splash) blast(b.mesh.position, b.splash, b.dmg, b.wid, { src: b.src });
      else {
        burst(b.mesh.position, 0x7fd8ff, 5, 3);
        const dist = b.origin ? Math.hypot(tmpV2.x - b.origin.x, tmpV2.z - b.origin.z) : 0;
        hurtFighter(f, arenaFalloff(b.wid, b.dmg, dist), b.src, b.wid);
        if (b.src === 'player') hitMarker(b.mesh.position, f.downT > 0);
      }
      return true;
    }
  }
  return false;
}

// ---------- menus ----------
const SCREENS = { title: 'title', menu: 'menu', modes: 'mode-screen', start: 'start', stats: 'stats-screen', armory: 'armory-screen', achievements: 'achievements-screen', settings: 'settings-screen', profile: 'profile-screen', spectate: 'spectate-screen', stage: 'stage-screen', dshop: 'dshop-screen' };
let curScreen = 'title';
// p15: premium home (top bar, dancing featured Guardian, particles) + mode cards
let prevScreen = null;
function paintHome() {
  const sr = getSR('player'), t = srTier(sr), vr = volleyRankAt(loadVolleyRec().sr), nm = displayName();
  $('homename').textContent = nm; $('homeav').textContent = (CHAR_DEFS[state.char] ? CHAR_DEFS[state.char].name : nm)[0];
  $('homelv').textContent = 'BEST WAVE ' + (career.wave.bestWave || '—') + ' · LV ' + (career.wave.bestLevel || 1);
  $('homesr').innerHTML = `${emblemHtml(sr)}<span><small>ARENA</small>${t.name}</span>`;
  $('homevb').innerHTML = `${emblemHtml(vr.sr)}<span><small>SLIME BALL</small>${vr.name}</span>`;
  $('homechar').textContent = CHAR_DEFS[state.char] ? CHAR_DEFS[state.char].name : '';
  const fx = $('homefx');
  if (fx && !fx.childElementCount) for (let i = 0; i < 16; i++) { const e = document.createElement('span'); e.className = i % 3 ? 'spk' : 'bub'; e.style.left = (4 + Math.random() * 92) + '%'; e.style.animationDuration = (7 + Math.random() * 8) + 's'; e.style.animationDelay = (-Math.random() * 12) + 's'; e.style.setProperty('--s', (0.5 + Math.random() * 0.9).toFixed(2)); if (i % 3) e.textContent = '✦'; fx.appendChild(e); }
}
function paintModes() {
  $('mc-wave').textContent = 'BEST WAVE ' + (career.wave.bestWave || '—');
  const sr = getSR('player'), s = arenaSeason();
  $('mc-arena').innerHTML = `${emblemHtml(sr)} ${srTier(sr).name} · ${s.wins || 0}W`;
}
function showScreen(name) {
  if (name && name !== curScreen && name !== 'title' && curScreen !== null) { try { AU.uiSwish(); } catch (e) {} }
  prevScreen = curScreen;
  if (name !== 'start') { startViewOffset(false); if (prevScreen === 'start' && curChar) curChar.model.rotation.y = 0; }
  else { spin.yaw = 0.45; spin.vel = 0; setPreviewAnim(true); }
  for (const k in SCREENS) $(SCREENS[k]).classList.toggle('hidden', k !== name);
  curScreen = name;
  document.body.classList.toggle('inmenu', !!name);
  document.body.classList.toggle('onstage', name === 'stage');
  if (STG) { if (name === 'stage') STG.enter(); else if (STG.active) STG.exit(); }
  if (name) AU.setMusic('menu');
  if (name === 'menu' || name === 'stats' || name === 'achievements') auditAchievements();
  if (name === 'stats') renderStats();
  if (name === 'armory') renderArmory();
  if (name === 'achievements') renderAch();
  if (name === 'settings') syncAudioButtons();
  if (name === 'menu') { renderArenaRecord(); paintVolleyRank(); paintDiamonds(); paintHome(); if (curChar && state.phase === 'ready') playAction(curChar, danceName(state.char), 0.3); }
  if (name === 'modes') { renderArenaRecord(); paintVolleyRank(); paintModes(); }
  if (name === 'start') { const bb = document.querySelector('#start .backbtn'); if (bb) bb.dataset.back = prevScreen === 'modes' ? 'modes' : 'menu'; }
  if (name === 'dshop') openTrailShop();
  if (name === 'start') { state.spectate = false; refreshStartScreen(); renderTrailPick(); renderPetPick(); }
  if (name === 'profile') renderProfile();
  if (name === 'spectate') renderSpecLobby();
}
// ---------- stats page + 3D gun viewer ----------
const viewer = { r: null, sc: null, cam: null, obj: null, id: 'm9', rotY: 0.6, rotX: 0.15, drag: null, vel: 0.4 };
function noteWaveProgress() {
  if (state.mode === 'arena' || state.mode === 'volley') return;
  let dirty = false;
  if ((state.wave || 0) > (career.wave.bestWave || 0)) { career.wave.bestWave = state.wave; dirty = true; }
  if ((state.level || 0) > (career.wave.bestLevel || 0)) { career.wave.bestLevel = state.level; dirty = true; }
  if (dirty) saveCareer();
}
function scard(label, value, extra) {
  return `<div class="scard${extra && extra.cls ? ' ' + extra.cls : ''}">${extra && extra.body ? extra.body : `<small>${label}</small><b>${value}</b>${extra && extra.sub ? `<div class="sub">${extra.sub}</div>` : ''}`}</div>`;
}
function rankCard(label, sr, alsoBest) {
  const t = srTier(sr), gold = t.id === 'slayer' ? ' tier-slayer' : '';
  const sub = alsoBest != null && alsoBest !== sr ? `SR ${sr} · BEST ${alsoBest}` : `SR ${sr}`;
  return scard(label, t.name, { cls: 'rank span2', body: `<small>${label}</small><div class="col"><b class="${gold}">${emblemHtml(sr)} ${t.name}</b><div class="sub">${sub}</div></div>` });
}
function heroCard(label, row) {
  if (!row) return scard(label, '—', { cls: 'hero span2', body: `<div class="col"><small>${label}</small><b>—</b><div class="sub">Play 3 matches with a Guardian</div></div>` });
  const wr = fmtWR(row.w, row.m);
  const nm = CHAR_DEFS[row.id] ? CHAR_DEFS[row.id].name : row.id;
  return scard(label, wr, { cls: 'hero span2', body: `${portraitImg(row.id)}<div class="col"><small>${label}</small><b>${wr}</b><div class="sub">${nm} · ${row.w}W / ${row.m}M</div></div>` });
}
function gunCard(label, g) {
  if (!g) return scard(label, '—');
  const img = thumbs[g.id] ? `<img alt="" src="${thumbs[g.id]}" style="width:36px;height:18px;object-fit:contain;vertical-align:middle">` : '';
  return scard(label, g.name, { sub: (img ? img + ' ' : '') + g.n + ' kills' });
}
let statsTab = 'volley';
const STAT_TABS = [['volley', 'SLIME BALL'], ['arena', 'ARENA'], ['wave', 'SLIME SLAYER']];
function renderStats() {
  auditAchievements();
  const tabs = $('stattabs'), grid = $('statgrid');
  if (!tabs || !grid) return;
  tabs.innerHTML = STAT_TABS.map(([id, lab]) => `<button data-stab="${id}" class="${id === statsTab ? 'on' : ''}">${lab}</button>`).join('');
  tabs.querySelectorAll('[data-stab]').forEach((b) => b.addEventListener('click', () => { statsTab = b.dataset.stab; AU.uiTap(); renderStats(); }));
  let html = '';
  if (statsTab === 'volley') {
    const rec = loadVolleyRec();
    const m = (rec.w || 0) + (rec.l || 0);
    const v = career.volley;
    const wr = charWR(v.byChar);
    html = scard('MATCHES', m) + scard('WINS', rec.w || 0) + scard('LOSSES', rec.l || 0) + scard('WIN RATE', fmtWR(rec.w || 0, m))
      + scard('POINTS SCORED', v.points || 0) + scard('ASSISTS', v.assists || 0) + scard('SPIKES', v.spikes || 0) + scard('ACES', v.aces || 0)
      + rankCard('CURRENT RANK', rec.sr || 1000, rec.peak || rec.sr || 1000)
      + heroCard('HIGHEST WIN RATE', wr.hi) + heroCard('LOWEST WIN RATE', wr.lo)
      + scard('BEST WIN STREAK', v.bestStreak || 0, { cls: 'span2' });
  } else if (statsTab === 'arena') {
    const s = arenaSeason();
    const m = s.matches || 0, w = s.wins || 0, l = Math.max(0, m - w);
    const deaths = career.arena.deaths || 0, kills = s.kills || 0;
    const kd = deaths ? (Math.round((kills / deaths) * 100) / 100).toFixed(2).replace(/\.00$/, '') : (kills ? String(kills) + '.0' : '—');
    const wr = charWR(career.arena.byChar);
    const gun = favGunFrom(career.arena.byGun, wKills);
    const sr = getSR('player'), peak = Math.max(career.arena.peak || 0, sr);
    html = scard('MATCHES', m) + scard('WINS', w) + scard('LOSSES', l) + scard('WIN RATE', fmtWR(w, m))
      + scard('KILLS', kills) + scard('DEATHS', deaths) + scard('K/D', kd) + scard('ASSISTS', career.arena.assists || 0)
      + gunCard('MOST USED GUN', gun) + scard('BEST KILLSTREAK', career.arena.streakBest || 0)
      + rankCard('SR RANK', sr, peak)
      + heroCard('HIGHEST WIN RATE', wr.hi) + heroCard('LOWEST WIN RATE', wr.lo);
  } else {
    const best = +(localStorage.getItem('tamakiBest') || 0);
    const games = +(localStorage.getItem('tamakiGames') || 0);
    const slain = +(localStorage.getItem('tamakiKills') || 0);
    const gun = favGunFrom(career.wave.byGun, wKills);
    html = scard('BEST WAVE', career.wave.bestWave || 0) + scard('HIGHEST LEVEL', career.wave.bestLevel || 0)
      + scard('BEST SCORE', best) + scard('SLIMES SLAIN', slain)
      + scard('TOTAL RUNS', games) + gunCard('FAVORITE GUN', gun)
      + scard('BOSSES SLAIN', career.wave.bosses || 0) + scard('POWERS BOUGHT', career.wave.powers || 0);
  }
  grid.innerHTML = html;
}
const CLASS_TABS = ['pistol', 'smg', 'rifle', 'lmg', 'shotgun', 'sniper', 'explosive', 'exp'];
const CLASS_TAB_LABEL = { pistol: 'PISTOLS', smg: 'SMGs', rifle: 'RIFLES', shotgun: 'SHOTGUNS', sniper: 'SNIPERS', explosive: 'EXPLOSIVES', lmg: 'LMGs', exp: 'EXPERIMENTAL' };
function gunsInClass(cls) { return WPN_ORDER.filter((id) => AMMO_CLASS[id] === cls); }
function skinRowsHtml(id, show) {
  const kills = wKills[id] || 0;
  return Object.keys(SKINS).map((k) => {
    const S = SKINS[k], un = skinUnlocked(id, k), eq = skinOf(id) === k, req = SKIN_KILLS[k] || 0;
    const pct = Math.min(100, (kills / Math.max(1, req)) * 100);
    const right = eq ? '<button class="skb eq" disabled>✓ EQUIPPED</button>' : un ? `<button class="skb" data-skeq="${k}" data-gun="${id}">EQUIP</button>` : `<span class="skreq">${LOCK_SVG} ${kills}/${req}</span>`;
    let note;
    if (un) note = '<small>' + (k === 'christmas' ? 'Holiday gift' : (req ? 'Unlocked' : 'Base finish')) + '</small>';
    else if (k === 'christmas') note = `<small>Holiday skin · or slay ${req}</small><div class="skbar"><i style="width:${pct}%"></i></div>`;
    else note = `<small>Slay ${req} slimes with this gun</small><div class="skbar"><i style="width:${pct}%"></i></div>`;
    return `<div class="skrow ${un ? '' : 'locked'} ${show === k ? 'view' : ''} ${k === 'christmas' ? 'holiday' : ''}" data-skview="${k}" data-gun="${id}"><i class="sw" style="background:${S.css}"></i><div class="skt"><b>${S.name}</b>${note}</div>${right}</div>`;
  }).join('');
}
function renderArmory() {
  if (!viewer.tab || !CLASS_INFO[viewer.tab]) viewer.tab = AMMO_CLASS[viewer.id] || 'pistol';
  const tabs = $('armtabs');
  if (tabs) {
    tabs.innerHTML = CLASS_TABS.map((c) => `<button data-cls="${c}" class="${c === viewer.tab ? 'on' : ''}" style="${c === viewer.tab ? 'background:' + CLASS_INFO[c].color + ';border-color:#fff' : 'border-color:' + CLASS_INFO[c].color}">${CLASS_TAB_LABEL[c]}</button>`).join('');
    tabs.querySelectorAll('[data-cls]').forEach((b) => b.addEventListener('click', () => {
      const cls = b.dataset.cls, list = gunsInClass(cls);
      viewer.tab = cls; if (AMMO_CLASS[viewer.id] !== cls) { viewer.id = list[0]; viewer.preview = null; }
      AU.uiTap(); renderArmory();
    }));
  }
  const list = gunsInClass(viewer.tab);
  if (AMMO_CLASS[viewer.id] !== viewer.tab && list[0]) { viewer.id = list[0]; viewer.preview = null; }
  const grid = $('armgrid'); const skinScroll = (grid.querySelector('.armskins') || {}).scrollTop || 0; grid.innerHTML = '';
  for (const id of list) {
    const k = wKills[id] || 0, nUn = Object.keys(SKINS).filter((s2) => skinUnlocked(id, s2)).length, on = id === viewer.id;
    const el = document.createElement('div'); el.className = 'armgun' + (on ? ' on' : '');
    const show = on && viewer.preview && SKINS[viewer.preview] ? viewer.preview : skinOf(id);
    el.innerHTML = `<button type="button" class="agtop">${thumbs[id] ? `<img alt="" src="${thumbs[id]}">` : '<div class="noimg"></div>'}<span class="agmeta"><b>${WEAPON_DEFS[id].name}</b><span class="slain">${thumbs.slime ? `<img class="slimeico" alt="" src="${thumbs.slime}">` : ''} ${k} slain</span><span class="sk">${nUn}/${Object.keys(SKINS).length} skins</span></span></button>` +
      (on ? `<div class="armskins"><div class="uphead">SKINS · unlock by slaying with this gun</div>${skinRowsHtml(id, show)}</div>` : '');
    el.querySelector('.agtop').addEventListener('click', () => { if (viewer.id !== id) { viewer.id = id; viewer.preview = null; AU.uiTap(); renderArmory(); } });
    grid.appendChild(el);
  }
  const id = viewer.id, kills = wKills[id] || 0;
  const show = viewer.preview && SKINS[viewer.preview] ? viewer.preview : skinOf(id);
  setViewerGun(id, show);
  $('vhint').innerHTML = skinUnlocked(id, show) ? '◀ drag to spin ▶' : LOCK_SVG + ' PREVIEW: ' + SKINS[show].name + ' · drag to spin';
  $('vname').innerHTML = `${WEAPON_DEFS[id].name} <small class="slain">${thumbs.slime ? `<img class="slimeico" alt="" src="${thumbs.slime}">` : ''} ${kills} slain</small>`;
  const ci = CLASS_INFO[AMMO_CLASS[id]];
  $('vinfo').innerHTML = `<div class="st"><span>CLASS</span><b style="color:${ci.color}">${ci.name}</b></div><div class="st"><span>EQUIPPED</span><b>${SKINS[skinOf(id)].name}</b></div>`;
  grid.querySelectorAll('[data-skview]').forEach((r) => r.addEventListener('click', (e) => {
    if (e.target.closest('[data-skeq]')) return;
    viewer.id = r.dataset.gun; viewer.preview = r.dataset.skview; AU.uiTap(); renderArmory();
  }));
  grid.querySelectorAll('[data-skeq]').forEach((b2) => b2.addEventListener('click', () => { equipSkin(b2.dataset.gun, b2.dataset.skeq); viewer.id = b2.dataset.gun; viewer.preview = null; AU.chime(); renderArmory(); }));
  const skinsEl = grid.querySelector('.armskins');
  if (skinsEl) skinsEl.scrollTop = skinScroll;
  const onEl = grid.querySelector('.armgun.on');
  if (onEl) onEl.scrollIntoView({ block: 'nearest' });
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
const ACH_GROUPS = { volley: 'SLIME BALL', arena: 'ARENA', wave: 'SLIME SLAYER' };
let achTab = 'all';
function achGroup(a) { return a[3] || 'wave'; }
function renderAch() {
  auditAchievements();
  const groups = ['all', 'volley', 'arena', 'wave'];
  const tabs = $('achtabs');
  if (tabs) {
    tabs.innerHTML = groups.map((g) => {
      const lab = g === 'all' ? 'ALL' : ACH_GROUPS[g];
      const set = ACH.filter((a) => g === 'all' || achGroup(a) === g);
      const n = set.filter((a) => achData[a[0]]).length;
      return `<button data-atab="${g}" class="${g === achTab ? 'on' : ''}">${lab} ${n}/${set.length}</button>`;
    }).join('');
    tabs.querySelectorAll('[data-atab]').forEach((b) => b.addEventListener('click', () => { achTab = b.dataset.atab; AU.uiTap(); renderAch(); }));
  }
  const vis = ACH.filter((a) => achTab === 'all' || achGroup(a) === achTab);
  const got = vis.filter((a) => achData[a[0]]).length;
  $('achcount').textContent = got + ' / ' + vis.length + ' unlocked' + (achTab === 'all' ? '' : ' · ' + ACH_GROUPS[achTab]);
  const card = ([id, nm, desc]) => {
    const d = achData[id];
    return `<div class="ach ${d ? 'got' : ''}"><div class="ico">${d ? '🏆' : '🔒'}</div><div><b>${nm}</b><span>${desc}</span>${d ? `<em>Earned ${new Date(d).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</em>` : '<em class="no">Not earned yet</em>'}</div></div>`;
  };
  if (achTab === 'all') {
    $('achlist').innerHTML = ['volley', 'arena', 'wave'].map((g) => {
      const set = ACH.filter((a) => achGroup(a) === g);
      return `<div class="achsec">${ACH_GROUPS[g]}</div>` + set.map(card).join('');
    }).join('');
  } else {
    $('achlist').innerHTML = vis.map(card).join('');
  }
}
window.__viewer = viewer;
function goMenu() {
  $('restart').textContent = 'RETRY'; $('overmenu').textContent = 'MAIN MENU';
  podClear(); podS.pending = null;
  if (VB && VB.active) VB.stop();
  clearArena();
  const ot = $('overtitle'); if (ot) ot.textContent = 'GAME OVER';
  const os = $('oversub'); if (os) os.classList.remove('hidden');
  const ob = $('overboard'); if (ob) ob.classList.add('hidden'); $('over').classList.remove('ao');
  for (const e of enemies) { scene.remove(e.obj); if (e.shadow) scene.remove(e.shadow); } enemies.length = 0; purgeHumans();
  for (const b of bullets) scene.remove(b.mesh); bullets.length = 0;
  for (const b of eBullets) killSpit(b); eBullets.length = 0;
  clearInkSplat();
  for (const c of coins) scene.remove(c.mesh); coins.length = 0;
  clearDrops(); auraRing.visible = false; pulseRing.visible = false;
  if (state.phase === 'play' || state.phase === 'pause' || state.phase === 'shop') {
    localStorage.setItem('tamakiKills', +(localStorage.getItem('tamakiKills') || 0) + state.kills);
    noteWaveProgress();
  }
  state.kills = 0;
  spawnQueue = []; closeWheel(false);
  ['over', 'paused', 'shop'].forEach((id) => $(id).classList.add('hidden'));
  playControls(false); laser.visible = false; marker.visible = false;
  state.phase = 'ready'; state.shield = 0; state.shStep = -1; bubble.visible = false;
  player.position.set(0, 0, 0); player.rotation.y = 0; faceAngle = 0; rideReset(); MT.resetRun();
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
document.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => { state.mode = b.dataset.mode; state.spectate = false; refreshStartScreen(); }));
$('specstart').addEventListener('click', () => { AU.unlock(); AU.uiTap(); state.mode = 'arena'; state.spectate = true; startGame(); });
// p24: spectate lobby toggle ARENA / SLIME BALL + watch an all-AI Slime Ball match
let specKind = 'arena';
function setSpecKind(k) {
  specKind = k;
  document.querySelectorAll('#speckind button').forEach((b) => b.classList.toggle('on', b.dataset.sk === k));
  const t = document.querySelector('#spectate-screen h1'); if (t) t.textContent = k === 'volley' ? 'SPECTATE SLIME BALL' : 'SPECTATE ARENA';
  const p = document.querySelector('#spectate-screen .widepanel p'); if (p) p.textContent = k === 'volley' ? 'Watch an all-AI 2v2 Slime Ball match. Switch cameras with ◀ ▶ or Q / E / arrows. Results do not change your SR.' : 'Watch an all-AI free-for-all. Cycle cameras with ◀ ▶ or Q / E / arrows.';
  renderSpecLobby();
}
document.querySelectorAll('#speckind button').forEach((b) => b.addEventListener('click', () => { AU.uiTap(); setSpecKind(b.dataset.sk); }));
if ($('specstartvb')) $('specstartvb').addEventListener('click', () => { AU.unlock(); AU.uiTap(); state.mode = 'volley'; state.spectate = true; startGame(); });
$('specprev').addEventListener('pointerdown', (e) => { e.preventDefault(); if (VB && VB.active && VB.spec) VB.specCycle(-1); else cycleSpec(-1); });
$('specnext').addEventListener('pointerdown', (e) => { e.preventDefault(); if (VB && VB.active && VB.spec) VB.specCycle(1); else cycleSpec(1); });
window.addEventListener('pointerdown', (e) => {
  if (!(state.spectate && state.phase === 'play')) return;
  if (e.target && e.target.closest && e.target.closest('#pause, #specbar, #specprev, #specnext, .screen, .menuscreen')) return;
  specSwipe = { x: e.clientX, y: e.clientY, id: e.pointerId };
});
window.addEventListener('pointerup', (e) => {
  if (!specSwipe || e.pointerId !== specSwipe.id) return;
  const dx = e.clientX - specSwipe.x; specSwipe = null;
  if (Math.abs(dx) > 50) cycleSpec(dx < 0 ? 1 : -1);
});
$('pname').addEventListener('input', () => { profile.name = $('pname').value.slice(0, 16); saveProfile(); });
$('pname').addEventListener('change', () => { profile.name = sanitizeName($('pname').value); saveProfile(); $('pname').value = profile.name; renderProfile(); });
// p8: Back acts on pointerup (a small finger slide cancels the synthesized click on iOS when touchmove is
// preventDefault()ed), falls back to click for keyboard/assistive tech, and swallows the follow-up click so the
// tap can never land on a Home tile underneath the Back button.
{
  let down = null, lastBackAt = -1e9;
  const now = () => performance.now();
  const goBack = (b) => { lastBackAt = now(); AU.uiTap(); showScreen(b.dataset.back || 'menu'); };
  document.querySelectorAll('[data-back]').forEach((b) => {
    b.addEventListener('pointerdown', (e) => { down = { id: e.pointerId, x: e.clientX, y: e.clientY, b }; });
    b.addEventListener('pointerup', (e) => {
      const d = down; down = null;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (d && d.b === b && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 40) return; // a drag, not a tap
      goBack(b);
    });
    b.addEventListener('pointercancel', () => { down = null; });
    b.addEventListener('click', (e) => { if (now() - lastBackAt < 700) { e.preventDefault(); e.stopPropagation(); return; } goBack(b); });
  });
  document.addEventListener('click', (e) => {
    if (now() - lastBackAt < 400 && !(e.target && e.target.closest && e.target.closest('[data-back]'))) { e.preventDefault(); e.stopPropagation(); }
  }, true);
}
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
  if (spin.offOn) startViewOffset(true);
}
window.addEventListener('resize', resize); window.addEventListener('orientationchange', () => setTimeout(resize, 200));
resize();

let last = performance.now();
// ---------- map picker (City / Christmas) ----------
function curMapId() { const q = Q.get('map'); const id = q || localStorage.getItem('tamakiMap') || 'city'; return MAPS[id] ? id : 'city'; }
let activeMap = null, mapBusy = false;
function applyMapEnv() {
  const e = mapEnv();
  const sky = e ? e.sky : SKY;
  scene.background.set(sky); scene.fog.color.set(sky);
  scene.fog.near = e ? e.fogNear : 80; scene.fog.far = e ? e.fogFar : 320;
  hemi.color.set(e ? e.hemiSky : 0xffffff); hemi.groundColor.set(e ? e.hemiGround : 0x6b7d5a); hemi.intensity = e ? e.hemi : 2.2;
  sun.color.set(e ? e.sunColor : 0xffffff); sun.intensity = e ? e.sun : 2.2;
  renderer.toneMappingExposure = e ? e.exposure : 1.15;
  activeMap = curMapId();
  renderMapPick();
}
function renderMapPick() {
  document.querySelectorAll('[data-map]').forEach((b) => b.classList.toggle('on', b.dataset.map === (activeMap || curMapId())));
  const mp = $('mappick'); if (mp) mp.classList.toggle('busy', mapBusy);
}
async function switchMap(id) {
  if (mapBusy || !MAPS[id] || id === activeMap || state.phase !== 'ready') return;
  mapBusy = true; localStorage.setItem('tamakiMap', id); renderMapPick();
  try { await loadMap(loadP, mapRoot, id); applyMapEnv(); } catch (e) { console.warn(e); }
  mapBusy = false; renderMapPick();
}
document.querySelectorAll('[data-map]').forEach((b) => b.addEventListener('click', () => switchMap(b.dataset.map)));

setRankKit({ tiers: SR_TIERS, srTier, emblemHtml });
VB = createVolley({ scene, camera, renderer, charCache, CHAR_DEFS, input, keys, playAction, $, AU, state, hemi, sun, mapRoot, Q,
  slimeProto, getPlayer: () => player, getCurChar: () => curChar, setCharacter, applyMapEnv, hideWeapon: () => { if (weaponHold) weaponHold.visible = false; }, recordVolleyMatch });
STG = createStage({ scene, camera, renderer, charCache, CHAR_DEFS, playAction, AU, $, hemi, sun, mapRoot, getPlayer: () => player, getState: () => state, setCharacter, applyMapEnv, hideWeapon: () => { if (weaponHold) weaponHold.visible = false; } });
$('vagain').addEventListener('click', () => { AU.uiTap(); startGame(); });
$('vmenu').addEventListener('click', () => { AU.uiTap(); goMenu(); });
function frame(now) {
  let dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (wheel.open && state.phase === 'play') dt *= 0.12;
  skinTime.value += dt;
  if (player) update(dt);
  tickMap(state.phase === 'pause' ? 0 : dt, now / 1000, camera);
  if (curScreen === 'armory') renderViewer(dt);
  if (podS.on) podFrame(Math.min(0.05, dt0()));
  if (kc.on) kcFrame(Math.min(0.05, (performance.now() - (kc.rt0 || performance.now())) / 1000)); kc.rt0 = performance.now();
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
init().catch((err) => { console.error(err); $('loading').textContent = 'Failed to load: ' + err.message; });

// p13: real visible height (Safari bottom bar) for the character select layout
(() => { const vv = window.visualViewport; const f = () => { const h = vv ? vv.height : window.innerHeight; document.documentElement.style.setProperty('--vvh', Math.round(h) + 'px'); }; f();
  window.addEventListener('resize', f); window.addEventListener('orientationchange', f); if (vv) { vv.addEventListener('resize', f); vv.addEventListener('scroll', f); } })();
