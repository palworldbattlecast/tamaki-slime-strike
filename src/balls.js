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
// p35: shop previews are pre-rendered WebP images of the real blue slime model, tinted per color (art/ball_<id>.webp).
// Rainbow uses the blue render with a CSS hue cycle.
export function ballImg(b) {
  const rb = !!b.rainbow;
  return `<img class="bimg${rb ? ' brb' : ''}" alt="" decoding="async" src="art/ball_${rb ? 'blue' : b.id}.webp">`;
}
