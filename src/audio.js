// Music (HTMLAudio routed through WebAudio gains so volume works on iOS) + procedural SFX.
const LS = 'tamakiAudio';
const saved = (() => { try { return JSON.parse(localStorage.getItem(LS)) || {}; } catch (e) { return {}; } })();
export const settings = {
  music: saved.music ?? 0.7, sfx: saved.sfx ?? 1,
  musicOn: saved.musicOn ?? true, sfxOn: saved.sfxOn ?? true,
};
function save() { try { localStorage.setItem(LS, JSON.stringify(settings)); } catch (e) {} }

const MENU_LEVEL = 0.45, BATTLE_LEVEL = 0.26, SHOP_LEVEL = 0.18;
let ctx = null, master, musicBus, sfxBus, noiseBuf = null;
let menu = null, battle = [], cur = -1, lastIdx = -1;
let mode = 'none', paused = false, unlocked = false, battleLevel = BATTLE_LEVEL;

function mkEl(src, loop) {
  const a = new Audio(); a.src = src; a.loop = loop; a.preload = loop ? 'auto' : 'none';
  a.setAttribute('playsinline', ''); a.crossOrigin = 'anonymous';
  return { el: a, gain: null };
}
function ensureCtx() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain(); master.connect(ctx.destination);
  musicBus = ctx.createGain(); musicBus.connect(master);
  sfxBus = ctx.createGain(); sfxBus.connect(master);
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -10; comp.ratio.value = 4;
  sfxBus.disconnect(); sfxBus.connect(comp); comp.connect(master);
  applyVolumes();
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  for (const t of [menu, ...battle]) if (t) {
    try { const s = ctx.createMediaElementSource(t.el); t.gain = ctx.createGain(); t.gain.gain.value = 0; s.connect(t.gain); t.gain.connect(musicBus); }
    catch (e) { t.gain = null; }
  }
  return ctx;
}
// Menu playlist: menu.mp3 always first, then the other songs shuffled (never the same song twice in a row).
// One <audio> element swaps src, so only the song that is playing gets downloaded and iOS keeps its unlock.
const MENU_FILES = ['menu.mp3', 'menu2.mp3', 'menu3.mp3', 'menu4.mp3', 'menu5.mp3',
  'song_fallenstar.mp3', 'song_mylove.mp3', 'song_ichibun.mp3', 'song_kieteyuku.mp3', // vocal tracks: main menu + Stage only
  'inst_nebula.mp3', 'inst_dreaming.mp3']; // instrumentals: Stage (+ battle rotation)
const MENU_TITLES = ['MENU THEME', 'MENU JAM 2', 'MENU JAM 3', 'MENU JAM 4', 'MENU JAM 5', 'Fallen Star', 'My Love', '100万分の一の可能性', '消えてゆく白', 'Nebula Voyage', 'Dreaming of You'];
// playlists: menu rotation = menu songs + vocals (indices 0..8); Stage = those + the two instrumentals (0..10)
let stageList = false;
const listRest = () => { const a = [1, 2, 3, 4, 5, 6, 7, 8]; if (stageList) a.push(9, 10); return a; };
const inList = (i) => i >= 0 && i < (stageList ? 11 : 9);
let menuBase = 'audio/', menuQ = [0], menuI = 0, menuLast = 0;
function shuf(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function menuSet(idx) {
  menuLast = idx;
  const el = menu.el;
  if (!el.src.endsWith('/' + MENU_FILES[idx])) el.src = menuBase + MENU_FILES[idx];
  try { el.currentTime = 0; } catch (e) {}
}
function menuReset() { stageList = false; menuQ = [0, ...shuf(listRest())]; menuI = 0; menuUserPaused = false; menuHist = []; menuSet(0); }
let menuHist = [], menuUserPaused = false;
function nextMenu(fromUser) {
  menuHist.push(menuLast); if (menuHist.length > 12) menuHist.shift();
  menuI++;
  if (menuI >= menuQ.length) { let q; do { q = shuf(listRest()); } while (q[0] === menuLast); menuQ = q; menuI = 0; }
  menuSet(menuQ[menuI]);
  if (ctx) fadeTo(menu, MENU_LEVEL, 0.8);
  if (!menuUserPaused) playEl(menu);
}
// mini-player controls (Stage screen)
// Stage playlist adds the instrumentals; leaving Stage drops them (and skips an instrumental that is playing).
export function menuStageList(on) {
  on = !!on; if (on === stageList) return;
  stageList = on;
  menuQ = menuQ.filter((i) => inList(i));
  if (menuI >= menuQ.length) menuI = Math.max(0, menuQ.length - 1);
  if (on) { const add = [9, 10].filter((i) => i !== menuLast && !menuQ.slice(menuI + 1).includes(i)); menuQ = [...menuQ.slice(0, menuI + 1), ...shuf([...menuQ.slice(menuI + 1), ...add])]; }
  if (!on && !inList(menuLast)) { menuHist = menuHist.filter(inList); nextMenu(); }
}

export function menuNext() { if (mode !== 'menu') return; menuUserPaused = false; nextMenu(true); }
export function menuPrev() {
  if (mode !== 'menu') return;
  menuUserPaused = false;
  if (menu.el.currentTime > 3 || !menuHist.length) { try { menu.el.currentTime = 0; } catch (e) {} playEl(menu); return; }
  const idx = menuHist.pop();
  const at = menuQ.indexOf(idx); if (at >= 0) menuI = at; else { menuQ.splice(menuI, 0, idx); }
  menuSet(idx);
  if (ctx) fadeTo(menu, MENU_LEVEL, 0.8);
  playEl(menu);
}
export function menuToggle(force) {
  if (mode !== 'menu') return false;
  const wantPlay = force == null ? (menuUserPaused || menu.el.paused) : !!force;
  menuUserPaused = !wantPlay;
  if (wantPlay) { if (ctx) fadeTo(menu, MENU_LEVEL, 0.4); playEl(menu); } else menu.el.pause();
  return wantPlay;
}
export function menuInfo() {
  const f = menu && menu.el.src ? decodeURIComponent(menu.el.src.split('/').pop()) : 'menu.mp3';
  const i = Math.max(0, MENU_FILES.indexOf(f));
  return { title: MENU_TITLES[i] || f, index: i, total: MENU_FILES.length, playing: !!menu && !menu.el.paused && !menuUserPaused, time: menu ? menu.el.currentTime : 0, dur: menu && isFinite(menu.el.duration) ? menu.el.duration : 0 };
}
export function initAudio(base = 'audio/') {
  menuBase = base;
  menu = mkEl(base + 'menu.mp3', false); menu.el.preload = 'auto';
  menu.el.addEventListener('ended', () => { if (mode === 'menu') nextMenu(); });
  battle = ['battle1.mp3', 'battle2.mp3', 'battle3.mp3', 'inst_nebula.mp3', 'inst_dreaming.mp3'].map((f) => mkEl(base + f, false));
  battle.forEach((t, i) => t.el.addEventListener('ended', () => { if (mode === 'battle' && cur === i) nextBattle(); }));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { pauseEls(); if (ctx) ctx.suspend().catch(() => {}); }
    else { if (ctx) ctx.resume().catch(() => {}); if (!paused) resumeEls(); }
  });
  const first = () => { unlock(); };
  window.addEventListener('pointerdown', first, { capture: true });
  window.addEventListener('keydown', first, { capture: true });
}
// must run inside a user gesture (iOS)
export function unlock() {
  ensureCtx();
  if (ctx && ctx.state !== 'running') ctx.resume().catch(() => {});
  if (unlocked) return;
  unlocked = true;
  for (const t of [menu, ...battle]) {
    if (!t) continue;
    const active = (t === menu && mode === 'menu') || (mode === 'battle' && battle[cur] === t);
    if (active) continue;
    const p = t.el.play(); if (p && p.then) p.then(() => { if (!isActive(t)) t.el.pause(); }).catch(() => {});
  }
  if (mode !== 'none') { const m = mode; mode = 'none'; setMusic(m); }
}
function isActive(t) { return (t === menu && mode === 'menu') || (mode === 'battle' && battle[cur] === t); }
function applyVolumes() {
  if (!ctx) return;
  musicBus.gain.value = settings.musicOn ? settings.music : 0;
  sfxBus.gain.value = settings.sfxOn ? settings.sfx : 0;
}
function fadeTo(t, v, sec) {
  if (!t) return;
  if (!t.gain) { t.el.volume = Math.max(0, Math.min(1, v)); return; }
  const g = t.gain.gain, now = ctx.currentTime;
  g.cancelScheduledValues(now); g.setValueAtTime(g.value, now); g.linearRampToValueAtTime(v, now + sec);
}
function playEl(t) { if (paused || document.hidden) return; const p = t.el.play(); if (p && p.catch) p.catch(() => {}); }
function stopLater(t, ms) { setTimeout(() => { if (!isActive(t)) t.el.pause(); }, ms); }
function nextBattle() {
  let i; do { i = Math.floor(Math.random() * battle.length); } while (battle.length > 1 && i === lastIdx);
  const prev = battle[cur];
  cur = i; lastIdx = i;
  const t = battle[i];
  if (prev && prev !== t) { fadeTo(prev, 0, 1); stopLater(prev, 1100); }
  try { t.el.currentTime = 0; } catch (e) {}
  if (ctx) { fadeTo(t, 0, 0.01); fadeTo(t, battleLevel, 1.2); }
  playEl(t);
}
export function setMusic(m) {
  if (m === mode) return;
  const old = mode; mode = m;
  if (!ctx) return; // started on unlock
  if (old === 'menu') { fadeTo(menu, 0, 1); stopLater(menu, 1100); }
  if (old === 'battle' && battle[cur]) { const t = battle[cur]; fadeTo(t, 0, 1); cur = -1; stopLater(t, 1100); }
  if (m === 'menu') { menuReset(); fadeTo(menu, MENU_LEVEL, 1.2); playEl(menu); }
  if (m === 'battle') { battleLevel = BATTLE_LEVEL; nextBattle(); }
}
export function setBattleDuck(shop) {
  battleLevel = shop ? SHOP_LEVEL : BATTLE_LEVEL;
  if (mode === 'battle' && battle[cur]) fadeTo(battle[cur], battleLevel, 0.6);
}
function pauseEls() { menu && menu.el.pause(); battle.forEach((t) => t.el.pause()); }
function resumeEls() {
  if (mode === 'menu') { if (!menuUserPaused) playEl(menu); }
  else if (mode === 'battle' && battle[cur]) playEl(battle[cur]);
}
export function pauseMusic(p) { paused = p; if (p) pauseEls(); else resumeEls(); }
export function setVolume(kind, v) { settings[kind] = v; save(); applyVolumes(); }
export function toggle(kind) { settings[kind] = !settings[kind]; save(); applyVolumes(); return settings[kind]; }
export function musicState() { return { mode, cur, unlocked, ctx: ctx ? ctx.state : 'none' }; }

// ---------- SFX ----------
let voices = 0;
const lastT = {};
function ok(key, minGap, maxVoices = 12) {
  if (!ctx || ctx.state !== 'running' || !settings.sfxOn) return false;
  const now = ctx.currentTime;
  if (lastT[key] && now - lastT[key] < minGap) return false;
  if (voices >= maxVoices) return false;
  lastT[key] = now; return true;
}
function track(dur) { voices++; setTimeout(() => { voices--; }, dur * 1000 + 30); }
function env(g, t0, peak, a, dec) {
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.linearRampToValueAtTime(peak, t0 + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + a + dec);
}
function noise(t0, dur, peak, type, freq, q, dec, freqEnd) {
  const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.playbackRate.value = 0.8 + Math.random() * 0.4;
  const f = ctx.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t0); if (q) f.Q.value = q;
  if (freqEnd) f.frequency.exponentialRampToValueAtTime(freqEnd, t0 + dur);
  const g = ctx.createGain(); env(g, t0, peak, 0.002, dec ?? dur);
  s.connect(f); f.connect(g); g.connect(sfxBus);
  s.start(t0, Math.random() * 0.5); s.stop(t0 + dur + 0.05);
}
function tone(t0, type, f0, f1, dur, peak, a = 0.002) {
  const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t0);
  if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + dur);
  const g = ctx.createGain(); env(g, t0, peak, a, dur);
  o.connect(g); g.connect(sfxBus); o.start(t0); o.stop(t0 + dur + 0.05);
}
const SHOTS = {
  pistol: { gap: 0.05, v: 0.55, d: 0.16, nf: 2600, nt: 'bandpass', q: 0.9, th: [180, 70, 0.08, 0.5] },
  magnum: { gap: 0.08, v: 0.8, d: 0.42, nf: 1400, nt: 'lowpass', q: 0.7, th: [120, 40, 0.28, 0.9] },
  smg: { gap: 0.04, v: 0.38, d: 0.08, nf: 3200, nt: 'bandpass', q: 1.1, th: [220, 90, 0.05, 0.35] },
  ar: { gap: 0.045, v: 0.5, d: 0.16, nf: 2000, nt: 'bandpass', q: 0.8, th: [150, 55, 0.12, 0.65] },
  shotgun: { gap: 0.08, v: 0.9, d: 0.45, nf: 1100, nt: 'lowpass', q: 0.6, th: [95, 35, 0.3, 1] },
  lmg: { gap: 0.03, v: 0.55, d: 0.2, nf: 1500, nt: 'bandpass', q: 0.7, th: [110, 45, 0.16, 0.8] },
  sniper: { gap: 0.1, v: 0.9, d: 0.9, nf: 3600, nt: 'lowpass', q: 0.5, th: [130, 35, 0.35, 0.9], tail: 1 },
};
export function shot(kind, silenced) {
  if (kind === 'plasma') return plasma();
  if (kind === 'glitter') return glitterShot();
  if (kind === 'laser') return laserShot(false);
  if (kind === 'laserR') return laserShot(true);
  if (kind === 'launcher') return whoosh();
  if (kind === 'sonic') return sonicShot();
  const p = SHOTS[kind] || SHOTS.pistol;
  if (!ok('shot', p.gap)) return;
  const t0 = ctx.currentTime, v = p.v * (silenced ? 0.35 : 1);
  if (silenced) { noise(t0, 0.07, v, 'bandpass', 1800, 1.5, 0.06); tone(t0, 'sine', 160, 80, 0.05, v * 0.4); track(0.1); return; }
  noise(t0, p.d, v, p.nt, p.nf, p.q, p.d * 0.8);
  noise(t0, 0.03, v * 0.7, 'highpass', 4000, 0.5, 0.025); // crack
  const [f0, f1, td, tv] = p.th; tone(t0, 'sine', f0, f1, td, v * tv);
  if (p.tail) noise(t0 + 0.05, 0.9, v * 0.25, 'lowpass', 900, 0.4, 0.85, 200);
  track(p.d + (p.tail ? 1 : 0));
}
function sonicShot() { // Sound Blaster: deep sub thump + falling wobble chirps + airy whoosh
  if (!ok('shot', 0.06)) return;
  const t0 = ctx.currentTime;
  tone(t0, 'sine', 170, 55, 0.42, 0.55, 0.004);
  tone(t0, 'sine', 340, 120, 0.2, 0.18);
  for (let i = 0; i < 3; i++) tone(t0 + i * 0.065, 'triangle', 620 - i * 110, 280 - i * 50, 0.11, 0.12 - i * 0.025);
  noise(t0, 0.28, 0.16, 'bandpass', 900, 2.2, 0.26, 260);
  track(0.45);
}
const PENTA = [880, 988, 1175, 1319, 1568, 1760, 2093];
function glitterShot() {
  if (!ok('shot', 0.05)) return;
  const t0 = ctx.currentTime, f = PENTA[(Math.random() * PENTA.length) | 0];
  tone(t0, 'sine', f * 1.5, f, 0.13, 0.17); tone(t0 + 0.02, 'triangle', f * 2, f * 1.6, 0.1, 0.09);
  noise(t0, 0.04, 0.1, 'highpass', 5000, 0.7, 0.03); track(0.16);
}
// sci-fi laser shots: pistol = quick high zap, rifle = heavy low-to-high charged beam with a bass thump
function laserShot(heavy) {
  if (!ok('shot', heavy ? 0.08 : 0.04)) return;
  const t0 = ctx.currentTime;
  if (heavy) {
    tone(t0, 'sawtooth', 1900, 140, 0.34, 0.2); tone(t0, 'square', 950, 70, 0.28, 0.1); tone(t0, 'sine', 90, 38, 0.3, 0.55);
    tone(t0 + 0.03, 'triangle', 3200, 600, 0.2, 0.07); noise(t0, 0.06, 0.2, 'highpass', 2800, 0.7, 0.05); track(0.4);
  } else {
    tone(t0, 'square', 1700, 380, 0.11, 0.13); tone(t0, 'sawtooth', 2600, 700, 0.07, 0.07); tone(t0, 'sine', 120, 60, 0.07, 0.18);
    noise(t0, 0.025, 0.08, 'highpass', 5200, 0.7, 0.02); track(0.14);
  }
}
export function glitterPop() {
  if (!ok('gpop', 0.04)) return;
  const t0 = ctx.currentTime;
  for (let i = 0; i < 3; i++) { const f = PENTA[(Math.random() * PENTA.length) | 0] * 1.5; tone(t0 + i * 0.035, 'sine', f, f, 0.1, 0.08); }
  track(0.25);
}
function plasma() {
  if (!ok('shot', 0.05)) return;
  const t0 = ctx.currentTime;
  tone(t0, 'sawtooth', 1400, 180, 0.14, 0.18); tone(t0, 'square', 900, 120, 0.1, 0.1);
  noise(t0, 0.05, 0.15, 'highpass', 3000, 0.7, 0.04); track(0.16);
}
function whoosh() {
  if (!ok('shot', 0.08)) return;
  const t0 = ctx.currentTime;
  noise(t0, 0.5, 0.5, 'bandpass', 500, 1.2, 0.45, 2500); tone(t0, 'sine', 90, 50, 0.2, 0.5); track(0.5);
}
export function explosion(big = 1) {
  if (!ok('boom', 0.06, 14)) return;
  const t0 = ctx.currentTime;
  noise(t0, 1.1 * big, 0.9, 'lowpass', 1600, 0.6, 1.0 * big, 120);
  tone(t0, 'sine', 110, 30, 0.6 * big, 1.0); noise(t0, 0.06, 0.5, 'highpass', 2500, 0.5, 0.05);
  track(1.2 * big);
}
export function reaper() { // p37: Lord C entrance - a low, slow, falling drone
  if (!ok('reaper', 1.5, 14)) return;
  const t0 = ctx.currentTime;
  tone(t0, 'sawtooth', 64, 36, 2.2, 0.5, 0.2);
  tone(t0, 'sine', 42, 26, 2.8, 0.95, 0.12);
  tone(t0 + 0.55, 'square', 96, 62, 1.4, 0.14, 0.25);
  noise(t0, 2.2, 0.55, 'lowpass', 380, 0.8, 1.9, 80);
  track(2.9);
}
export function reloadClick(done) {
  if (!ok('reload' + (done ? 1 : 0), 0.15)) return;
  const t0 = ctx.currentTime;
  tone(t0, 'square', done ? 1700 : 1100, done ? 1300 : 800, 0.03, 0.12); noise(t0, 0.03, 0.2, 'highpass', 3000, 1, 0.025);
  if (done) { tone(t0 + 0.08, 'square', 2100, 1500, 0.03, 0.12); noise(t0 + 0.08, 0.03, 0.22, 'highpass', 3500, 1, 0.025); }
  track(0.15);
}
export function emptyClick() {
  if (!ok('empty', 0.25)) return;
  const t0 = ctx.currentTime; tone(t0, 'square', 2400, 2000, 0.02, 0.1); noise(t0, 0.02, 0.15, 'highpass', 5000, 1, 0.015); track(0.05);
}
export function splat() {
  if (!ok('splat', 0.06)) return;
  const t0 = ctx.currentTime;
  noise(t0, 0.12, 0.28, 'lowpass', 900, 2, 0.1, 250); tone(t0, 'sine', 300, 120, 0.08, 0.15); track(0.13);
}
export function pop() {
  if (!ok('pop', 0.05)) return;
  const t0 = ctx.currentTime;
  tone(t0, 'sine', 260, 900, 0.09, 0.35); noise(t0, 0.18, 0.3, 'lowpass', 1200, 1.5, 0.16, 200);
  tone(t0 + 0.05, 'triangle', 700, 1400, 0.08, 0.15); track(0.2);
}
export function chime(kind = 'buy') {
  if (!ok('chime' + kind, kind === 'coin' ? 0.07 : 0.1)) return;
  const t0 = ctx.currentTime;
  if (kind === 'coin') { tone(t0, 'triangle', 1800 + Math.random() * 200, 1800, 0.08, 0.06); track(0.08); return; }
  tone(t0, 'triangle', 988, 988, 0.12, 0.22); tone(t0 + 0.08, 'triangle', 1319, 1319, 0.22, 0.22); tone(t0 + 0.08, 'sine', 2637, 2637, 0.18, 0.05);
  track(0.3);
}
export function purchaseFx() { // shop purchase: coin sparkle + rising major arpeggio + shimmer
  if (!ok('purchase', 0.2)) return;
  const t0 = ctx.currentTime;
  [784, 988, 1175, 1568].forEach((f, i) => { tone(t0 + i * 0.07, 'triangle', f, f, 0.22, 0.2); tone(t0 + i * 0.07, 'sine', f * 2, f * 2, 0.16, 0.06); });
  tone(t0 + 0.28, 'sine', 2093, 2093, 0.5, 0.08, 0.01);
  noise(t0, 0.5, 0.12, 'highpass', 5000, 0.7, 0.45);
  track(0.8);
}
export function uiSwish() {
  if (!ok('swish', 0.12)) return;
  const t0 = ctx.currentTime; noise(t0, 0.16, 0.06, 'bandpass', 1400, 1.4, 0.14, 3800); tone(t0, 'sine', 520, 880, 0.12, 0.035); track(0.18);
}
export function uiTap() {
  if (!ok('ui', 0.05)) return;
  const t0 = ctx.currentTime; tone(t0, 'sine', 900, 1300, 0.06, 0.12); track(0.06);
}
