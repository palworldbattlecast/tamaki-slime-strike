// p33: Slime Ball colors sold in the diamond Shop (BALLS tab). Default blue is free and always owned.
export const BALLS = [
  { id: 'blue', name: 'BLUE', price: 0, color: null, c: '#3f8dff', l: '#8cc4ff', d: '#1f58c8' },
  { id: 'red', name: 'RED', price: 200, color: 0xe5303c, c: '#e5303c', l: '#ff8a90', d: '#a1141f' },
  { id: 'green', name: 'GREEN', price: 250, color: 0x32c455, c: '#32c455', l: '#8ff0a3', d: '#16883a' },
  { id: 'pink', name: 'PINK', price: 300, color: 0xff6fb8, c: '#ff6fb8', l: '#ffc0e2', d: '#c93a86' },
  { id: 'purple', name: 'PURPLE', price: 400, color: 0x9a4dff, c: '#9a4dff', l: '#cfa8ff', d: '#6322c2' },
  { id: 'white', name: 'WHITE', price: 450, color: 0xf3f6ff, c: '#f3f6ff', l: '#ffffff', d: '#aeb9d6' },
  { id: 'black', name: 'BLACK', price: 550, color: 0x1b1b24, c: '#2a2a36', l: '#6b6b80', d: '#0d0d14' },
  { id: 'gold', name: 'GOLD', price: 700, color: 0xffc928, c: '#ffc928', l: '#fff0a0', d: '#c78a00' },
  { id: 'rainbow', name: 'RAINBOW', price: 800, color: 0xff4040, rainbow: true, c: '#ff5f5f', l: '#ffd0d0', d: '#b02a8a' },
];
export const BALL_BY_ID = Object.fromEntries(BALLS.map((b) => [b.id, b]));
const KEY = 'tamakiBalls';
export function loadBalls() {
  let d = {}; try { d = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { d = {}; }
  const owned = Array.isArray(d.owned) ? d.owned.filter((id) => BALL_BY_ID[id]) : [];
  if (!owned.includes('blue')) owned.unshift('blue');
  const equipped = owned.includes(d.equipped) ? d.equipped : 'blue';
  return { owned, equipped };
}
export function saveBalls(d) { try { localStorage.setItem(KEY, JSON.stringify({ owned: d.owned, equipped: d.equipped })); } catch (e) {} }
let _uid = 0;
// SVG slime-ball preview used by the shop cards and the buy modal (rainbow gets a CSS hue-cycle)
export function ballSvg(b) {
  const id = 'bg' + (++_uid);
  const stops = b.rainbow
    ? '<stop offset="0" stop-color="#ff4d4d"/><stop offset=".22" stop-color="#ffb23d"/><stop offset=".42" stop-color="#f3ee4a"/><stop offset=".62" stop-color="#4de08a"/><stop offset=".82" stop-color="#4da6ff"/><stop offset="1" stop-color="#b061ff"/>'
    : `<stop offset="0" stop-color="${b.l}"/><stop offset=".55" stop-color="${b.c}"/><stop offset="1" stop-color="${b.d}"/>`;
  return `<svg class="bsvg${b.rainbow ? ' brb' : ''}" viewBox="0 0 100 84" aria-hidden="true"><defs><linearGradient id="${id}" x1="0.2" y1="0" x2="0.8" y2="1">${stops}</linearGradient></defs>`
    + `<ellipse cx="50" cy="79" rx="31" ry="4.5" fill="rgba(0,0,0,.28)"/>`
    + `<path d="M50 5c7 0 8 9 10 15 19 5 33 21 33 38 0 14-18 20-43 20S7 72 7 58c0-17 14-33 33-38 2-6 3-15 10-15z" fill="url(#${id})" stroke="${b.d}" stroke-width="2.2" stroke-linejoin="round"/>`
    + `<ellipse cx="33" cy="38" rx="8" ry="5" transform="rotate(-28 33 38)" fill="#fff" opacity=".55"/>`
    + `<ellipse cx="38" cy="54" rx="5.4" ry="7" fill="#1b1230"/><ellipse cx="62" cy="54" rx="5.4" ry="7" fill="#1b1230"/>`
    + `<circle cx="39.8" cy="51.5" r="2" fill="#fff"/><circle cx="63.8" cy="51.5" r="2" fill="#fff"/>`
    + `<path d="M43 65q7 5 14 0" fill="none" stroke="#1b1230" stroke-width="2.4" stroke-linecap="round"/></svg>`;
}
