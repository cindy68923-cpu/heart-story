const W = 1536, H = 1024, SPLIT = 768, TOP = 430;      // 地圖大小、解鎖分界
const NEED = [5, 12];                                   // 找到幾隻動物，雲會散開
const KEY = 'meow-hunt-v1', IDS = Object.keys(ANIMALS), $ = id => document.getElementById(id);
const RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
const GEMS = [
 ['毛線球','<circle cx="32" cy="33" r="21" fill="#f08a9b"/><path d="M14 25q18-14 36 6M12 34q18-13 39 5M16 45q12-14 33-3M25 13q-7 20 5 40M38 13q-8 20 4 39"/><path d="M50 43q10 4 7 13q-6 4-13 0"/>'],
 ['骨頭','<path d="M18 38a8 8 0 1 0-6 10a8 8 0 1 0 13-2L45 26a8 8 0 1 0 8-12a8 8 0 1 0-15 5z" fill="#fff6e2"/>'],
 ['小魚乾','<path d="M8 33q16-19 36-3l12-10q-3 13 1 25l-13-9q-20 16-36-3z" fill="#9fc4d6"/><circle cx="18" cy="31" r="2" fill="#4b3327"/><path d="M27 25q5 8 0 16M35 27v11"/>'],
 ['菜葉','<path d="M12 50q-6-31 22-39q18-1 19 14q-2 27-32 26z" fill="#a4d26a"/><path d="M8 57q15-20 34-34M23 42l-3-14M23 42l17 1M31 33l0-12M31 33l13 0"/>'],
 ['鈴鐺','<path d="M14 45q6-5 6-18a12 12 0 0 1 24 0q0 13 6 18z" fill="#f7ca4d"/><circle cx="32" cy="50" r="5" fill="#e39a2c"/><path d="M28 14q4-8 8 0M27 25q1-5 5-6"/>']
].map(([n, s]) => ({ name:n, src:'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192" viewBox="0 0 64 64"><g stroke="#4b3327" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none">${s}</g></svg>`) }));

let save = { s:{}, on:true };
try { save = Object.assign(save, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) {} };
const prog = id => save.s[id] ||= { a:[], g:[] };
const full = id => prog(id).a.length >= IDS.length && prog(id).g.length >= 15;   // 動物和寶物都找齊才過關
if (!save.v) { for (const k in save.s) if (save.s[k].a.length >= IDS.length) save.s[k].done = 1; save.v = 2; store(); }   // 舊規則已經開放的景點不鎖回去
const isDone = id => prog(id).done || full(id);   // done：曾經破關，重玩也不會把下一關鎖回去

const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = PACK[src] || src; });
const packed = {}, pack = id => packed[id] ||= new Promise((ok, no) => { const e = document.createElement('script'); e.onload = ok; e.onerror = () => { delete packed[id]; no(); }; e.src = `pack/${id}.js`; document.head.append(e); });   // 新地圖的小圖打包在一起
let cur = null, suits = null;
const IMG = {}, BG = {}, FG = {}, TR = {};
const suited = () => cur && cur.suit, dim = id => suited() ? { ...SPRITES[id], w:SUITS[id][0], h:SUITS[id][1], n:0 } : SPRITES[id];
const spr = (id, size) => { const m = dim(id), k = size / Math.max(m.w, m.h); return `<img src="${suited() ? PACK[`m/${id}.webp`] : `s/${id}-0.webp`}" width="${Math.round(m.w*k)}" height="${Math.round(m.h*k)}" alt="">`; };

/* ---------- 首頁 ---------- */
function home() {
  cur = null; $('play').hidden = true; $('home').hidden = false; Sound.song('home');
  $('sum').textContent = `已找到 ${SCENES.reduce((n, s) => n + prog(s.id).a.length, 0)} / ${SCENES.length * IDS.length} 隻動物`;
  $('list').innerHTML = SCENES.map((s, i) => { const p = prog(s.id), lock = i && !isDone(SCENES[i-1].id);
    return `<button class="card ${lock ? 'lock' : ''} ${isDone(s.id) ? 'done' : ''}" data-i="${i}" ${lock ? 'disabled' : ''} style="background-image:url(t/${s.id}.webp)">${lock ? `<i>先在${SCENES[i-1].name}<br>找齊動物和寶物</i>` : ''}<b>${s.place}・${s.name}<small>動物 ${p.a.length}/${IDS.length}　寶物 ${p.g.length}/15</small></b></button>`; }).join('');
}
$('list').onclick = e => { const b = e.target.closest('.card'); if (!b || b.disabled) return; const i = +b.dataset.i, s = SCENES[i];
  if (!full(s.id)) return enter(i); Sound.wake();
  ask(`${s.name} 已經找完了`, '再找一次的話，動物和寶物會重新躲好。', '', [['再找一次', () => again(i), 1], ['進去逛逛', () => enter(i)]]); };
function again(i) { save.s[SCENES[i].id] = { a:[], g:[], done:1 }; store(); enter(i); }
$('parade').innerHTML = [0,1].map(() => IDS.filter((_, i) => i % 2 == 0 || i > 19).map(id => spr(id, 74)).join('')).join('');

/* ---------- 建立場景 ---------- */
let ents = [], posts = [], cam = { x:0, y:0, z:1 }, camTo = null, stage = 1, parts = [], clouds = [], ring = null, vw = 1, vh = 1, dpr = 1, clock = 0;
const rng = s => () => (s = Math.imul(s ^ s >>> 15, 2246822519) + 1 | 0, ((s ^ s >>> 13) >>> 0) / 4294967296);
const widthAt = (id, y) => (31 + (y - 250) * .042) * (id == 'dog' ? 1.22 : id.startsWith('turtle') ? .85 : 1);
const inFog = (x, y, st = stage) => st < 3 && (y < TOP || (st < 2 && (cur.side == 'L' ? x > SPLIT : x < SPLIT)));
const stageOf = () => { const n = prog(cur.id).a.length; return n >= NEED[1] ? 3 : n >= NEED[0] ? 2 : 1; };

// 每次進場都重新安排位置；若這次的安排讓目前看得到的動物不夠解鎖，就再排一次
function build(i) { for (let t = 0; t < 300; t++) { place(i); if (enough()) return; } }
function enough() { const n = prog(cur.id).a.length; return [1, 2].every(st => { if (n >= NEED[st-1]) return true;
  return ents.filter(e => e.gem == null && !e.found && e.pts.every(p => !inFog(p[0], p[1] - 45, st))).length >= NEED[st-1] - n + 1; }) && [3, 6].every((k, j) => ents.filter(e => e.gem != null && !inFog(e.x, e.y - 20, j + 1)).length >= k); }
function place(i) {
  const s = SCENES[i], r = Math.random, mix = a => { a = a.slice(); for (let k = a.length; k > 1;) { const j = Math.floor(r() * k--); [a[k], a[j]] = [a[j], a[k]]; } return a; };
  const p = prog(s.id), pair = a => { const o = []; for (let k = 0; k < a.length; k += 2) o.push([a[k], a[k+1]]); return o; };
  const walks = mix(s.walk).map(w => ({ k:'walk', pts:pair(w) }));
  const hides = mix(
    s.hide.map((h, n) => ({ k:'hide', edge:h[2], front:n, sink:.12, pts:s.range[n].map(x => [x, h[1]]) })).filter((_, n) => !s.hide[n][3])), tops = mix([
    ...s.ridge.map(e => { const p = pair(e), a = p[0], b = p.at(-1), m = Math.min((b[0] - a[0]) * .32, widthAt('', a[1]) * .5); return { k:'ridge', edge:e, sink:.03, pts:[[a[0] + m, yOn(e, a[0] + m)], ...p.slice(1, -1), [b[0] - m, yOn(e, b[0] - m)]] }; })]);
  // 狗和烏龜走在地面，貓大多走在東西後面，只有兩隻走在路上
  const cover = [...hides.slice(0, 15), ...tops, ...hides.slice(15)];   // 先躲在煙囪、花叢後面，不夠才上屋頂
  const slow = mix(['turtledark','turtlesand','turtleleo']), cats = mix(IDS.slice(0, 20));
  const list = ['dog', ...slow].map(t => [t, walks.shift()]), slots = mix([...cover.slice(0, 18), ...walks, ...cover.slice(18)].slice(0, 20));
  for (const slot of slots) list.push([cats.shift(), slot]);
  if (cats.length) console.error(s.id, '位置不夠', cats);
  ents = list.map(([id, q]) => { const m = dim(id), e = { id, ...q, m, face:1, ph:r() * 9, found:p.a.includes(id), hop:0, fr:0, alpha:1 };
    const right = e.pts.at(-1)[0] >= e.pts[0][0]; if (m.lock && (m.face == 'L') == right) e.pts = e.pts.slice().reverse();
    e.seg = e.pts.slice(1).map((b, k) => Math.hypot(b[0]-e.pts[k][0], b[1]-e.pts[k][1])); e.len = e.seg.reduce((a, b) => a + b); e.s = r() * e.len; e.dir = m.lock || r() < .5 ? 1 : -1; e.wait = r(); e.dist = 0; at(e); return e; });
  const spots = []; for (const q of mix([...s.gem, ...s.more, ...s.walk.flatMap(w => pair(w))])) if (spots.length < s.gem.length && !(TREES[s.id] || []).some(t => q[0] > t[1] && q[0] < t[1] + t[3] && q[1] > t[2] && q[1] < t[2] + t[4]) && spots.every(o => Math.hypot(o[0]-q[0], o[1]-q[1]) > 55)) spots.push(q);
  spots.forEach(([x, y], k) => ents.push({ gem:k, t:(k + i) % 5, k:'gem', x, y, alpha:1, found:p.g.includes(k), hop:0, rot:r() * .7 - .35 }));
  posts = (s.post || []).map(([y, edge]) => ({ k:'post', y, edge })).concat((TREES[s.id] || []).map((t, n) => ({ k:'tree', y:t[0], t, n })));
}
function yOn(edge, x) { for (let k = 0; k < edge.length - 2; k += 2) if (x >= edge[k] && x <= edge[k+2]) return edge[k+1] + (edge[k+3]-edge[k+1]) * (x-edge[k]) / (edge[k+2]-edge[k] || 1); return null; }
function at(e) { let s = e.s, k = 0; while (k < e.seg.length - 1 && s > e.seg[k]) s -= e.seg[k++]; const a = e.pts[k], b = e.pts[k+1], t = Math.min(1, s / e.seg[k]);
  e.x = a[0] + (b[0]-a[0]) * t; e.y = a[1] + (b[1]-a[1]) * t; if (e.sink) e.y += e.sink * widthAt(e.id, e.y) * e.m.h / e.m.w; const dx = (b[0]-a[0]) * e.dir; if (!e.m.lock && Math.abs(dx) > 4) e.face = dx > 0 ? 1 : -1; }

async function enter(i) {
  Sound.wake(); const s = SCENES[i]; ents = []; cur = s; cur.i = i; $('home').hidden = true; $('play').hidden = false; $('ttl').textContent = s.name; toast('載入中…', 9e4);
  try { if (s.pack) await pack(s.id); if (cur != s) return; if (!BG[s.id]) [TR[s.id], FG[s.id], BG[s.id]] = await Promise.all([Promise.all((TREES[s.id] || []).map((_, n) => load(`f/${s.id}-t${n}.webp`))), Promise.all(s.hide.map((_, n) => load(`f/${s.id}-${n}.webp`))), load(`img/${s.id}.webp`)]); if (s.suit) await (suits ||= Promise.all(IDS.map(async id => IMG['m-' + id] = await load(`m/${id}.webp`)))); await ready; } catch (e) { toast('圖片載入失敗，請重新整理', 9e4); return; }
  if (cur != s) return;
  Sound.song(s.id); build(i); stage = stageOf(); clouds = []; parts = []; ring = null; camTo = null; makeFog(); size();
  const z = Math.max(minZ() * 1.25, .75), one = stage == 1; cam.z = z; cam.x = (one ? (s.side == 'L' ? 420 : 1116) : 768); cam.y = one ? 760 : 640; clamp(); tray();
  toast(one ? '點一點藏起來的動物和寶物' : '歡迎回來，繼續找吧', 2600);
}

/* ---------- 雲 ---------- */
let puff, fog = {};
function makePuff() { const c = document.createElement('canvas'); c.width = c.height = 240; const g = c.getContext('2d');
  const b = [[120,128,66],[70,142,44],[172,142,46],[94,92,44],[148,88,48]];
  g.fillStyle = '#9fc6d8'; for (const [x,y,r] of b) { g.beginPath(); g.arc(x, y + 5, r + 2.5, 0, 7); g.fill(); }
  g.fillStyle = '#e3f1f7'; for (const [x,y,r] of b) { g.beginPath(); g.arc(x, y + 2, r, 0, 7); g.fill(); }
  g.fillStyle = '#ffffff'; for (const [x,y,r] of b) { g.beginPath(); g.arc(x - 3, y - 7, r * .86, 0, 7); g.fill(); } return c; }
function area(n) { return n == 3 ? [0, 0, W, TOP] : cur.side == 'L' ? [SPLIT, TOP, W, H] : [0, TOP, SPLIT, H]; }
function puffs(n) { const [x0, y0, x1, y1] = area(n), r = rng(n * 71 + 5), o = []; const ex = n == 3 ? [-40, W + 40] : cur.side == 'L' ? [x0 + 62, W + 40] : [-40, x1 - 62], ey = n == 3 ? [-40, y1 - 58] : [y0 - 30, H + 40];
  for (let y = ey[0]; y <= ey[1] + 1; y += (ey[1]-ey[0]) / Math.ceil((ey[1]-ey[0]) / 62)) for (let x = ex[0]; x <= ex[1] + 1; x += (ex[1]-ex[0]) / Math.ceil((ex[1]-ex[0]) / 88)) o.push([x + r()*30-15, y + r()*16-8, 150 + r()*50]);
  return o.sort((a, b) => a[1] - b[1]); }
function makeFog() { fog = {}; for (const n of [2, 3]) if (stage < n) { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), [x0, y0, x1, y1] = area(n);
    g.fillStyle = '#eef7fb'; const l = n == 2 && cur.side == 'L' ? 60 : 0, rr = n == 2 && cur.side == 'R' ? 60 : 0; g.fillRect(x0 + l, y0, x1 - x0 - l - rr, y1 - y0 - (n == 3 ? 60 : 0));
    for (const [x, y, s] of puffs(n)) g.drawImage(puff, x - s/2, y - s/2, s, s); fog[n] = c; } }
function openTo(n) { for (let k = stage + 1; k <= n; k++) { const [x0, y0, x1, y1] = area(k), cx = (x0+x1)/2, cy = (y0+y1)/2;
    for (const [x, y, s] of puffs(k)) clouds.push({ x, y, s, vx:(x-cx) * .5 + 20, vy:(y-cy) * .3 - 70, t:-Math.random() * .5 }); delete fog[k];
    camTo = { x:Math.min(Math.max(cx, 300), W-300), y:k == 3 ? 330 : 740, z:Math.max(minZ(), Math.min(cam.z, 1)), t:0 }; }
  stage = n; Sound.fx('cloud'); toast(n == 3 ? '雲全部散開了！' : '雲散開了，地圖變大了！', 2600); }

/* ---------- 畫面 ---------- */
const cv = $('cv'), cx = cv.getContext('2d');
const minZ = () => Math.max(vw / W, vh / H), maxZ = () => Math.max(2, minZ() * 1.6);
function size() { const r = $('stage').getBoundingClientRect(); if (!r.width) return; vw = r.width; vh = r.height; dpr = Math.min(devicePixelRatio || 1, 2.5); cv.width = Math.round(vw * dpr); cv.height = Math.round(vh * dpr); clamp(); }
function clamp() { cam.z = Math.min(maxZ(), Math.max(minZ(), cam.z)); const hw = vw / 2 / cam.z, hh = vh / 2 / cam.z; cam.x = Math.min(W - hw, Math.max(hw, cam.x)); cam.y = Math.min(H - hh, Math.max(hh, cam.y)); }
new ResizeObserver(size).observe($('stage'));
function patch(edge) { cx.save(); cx.beginPath(); for (let k = 0; k < edge.length; k += 2) cx.lineTo(edge[k], edge[k+1]); cx.clip(); cx.drawImage(BG[cur.id], 0, 0); cx.restore(); }

function step(dt) {
  clock += dt;
  for (const e of ents) { if (e.hop > 0) e.hop = Math.max(0, e.hop - dt * 1.4);
    if (e.gem != null) continue;
    if (e.wait > 0) { e.wait -= dt; e.fr = 0; if (e.bob) e.bob = Math.max(0, e.bob - dt * 1.6); if (e.m.lock && e.gone) { e.alpha = Math.max(0, e.alpha - dt * 2); if (e.wait <= 0) { e.gone = false; e.s = 0; at(e); e.wait = .8; } } else e.alpha = Math.min(1, e.alpha + dt * 2); continue; }
    const w = widthAt(e.id, e.y), v = w * (e.id == 'dog' ? .85 : e.id.startsWith('turtle') ? .2 : .5) * dt; e.s += v * e.dir; e.dist += v; e.alpha = Math.min(1, e.alpha + dt * 2);
    const st = w * (e.id.startsWith('turtle') ? .1 : .12); e.fr = e.m.n ? 1 + Math.floor(e.dist / st) % e.m.n : 0; e.bob = e.m.n ? 0 : Math.abs(Math.sin(e.dist / w * 4.2));
    if (e.s >= e.len || e.s <= 0) { e.s = Math.min(e.len, Math.max(0, e.s)); e.wait = .5 + Math.random() * 1.3; if (e.m.lock) e.gone = true; else e.dir *= -1; }
    else if (Math.random() < dt * .1 && (e.k == 'walk' || yOn(e.edge, e.x) != null)) e.wait = .8 + Math.random() * 1.6;
    at(e); }
  for (const p of parts) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 60 * dt; } parts = parts.filter(p => p.t < 1.1);
  for (const c of clouds) { c.t += dt; if (c.t > 0) { c.x += c.vx * dt; c.y += c.vy * dt; } } clouds = clouds.filter(c => c.t < 1.5);
  if (ring && (ring.t += dt) > 3.5) ring = null;
  if (camTo) { const k = 1 - Math.exp(-dt * 4); cam.x += (camTo.x - cam.x) * k; cam.y += (camTo.y - cam.y) * k; cam.z += (camTo.z - cam.z) * k; clamp(); if ((camTo.t += dt) > 1.6) camTo = null; }
}
function body(e) { const w = widthAt(e.id, e.y), h = w * e.m.h / e.m.w; return { w, h, y:e.y - Math.sin(Math.min(1, e.hop) * Math.PI) * h * .45 - (e.bob || 0) * h * (e.k == 'walk' ? .3 : .13) }; }
function heart(x, y, s, a = 1) { cx.globalAlpha = a; cx.fillStyle = '#ef6f5e'; cx.strokeStyle = '#fff'; cx.lineWidth = s * .16; cx.beginPath(); cx.moveTo(x, y + s * .5); cx.bezierCurveTo(x - s, y - s * .1, x - s * .5, y - s * .8, x, y - s * .25); cx.bezierCurveTo(x + s * .5, y - s * .8, x + s, y - s * .1, x, y + s * .5); cx.stroke(); cx.fill(); cx.globalAlpha = 1; }
function draw() {
  const k = cam.z * dpr; cx.setTransform(k, 0, 0, k, cv.width / 2 - cam.x * k, cv.height / 2 - cam.y * k); cx.imageSmoothingQuality = 'high';
  cx.drawImage(BG[cur.id], 0, 0);
  const all = [...ents, ...posts].sort((a, b) => (a.k == 'gem') - (b.k == 'gem') || a.y - b.y);   // 寶物最後畫，才不會被屋頂或花叢整個蓋住
  for (const e of all) {
    if (e.k == 'post') { patch(e.edge); continue; }
    if (e.k == 'tree') { cx.drawImage(TR[cur.id][e.n], ...e.t.slice(1)); continue; }
    if (e.k == 'gem') { if (e.found && !e.hop) continue; const s = 20 + (e.y - 250) * .013, u = e.found ? 1 - e.hop : 0; cx.save(); cx.globalAlpha = 1 - u; cx.translate(e.x, e.y - s / 2 - u * 34); cx.rotate(e.rot); cx.scale(1 + u, 1 + u); cx.drawImage(GEMS[e.t].img, -s/2, -s/2, s, s); cx.restore(); continue; }
    const b = body(e), m = e.m;
    if (e.k == 'walk') { cx.globalAlpha = .16 * e.alpha; cx.fillStyle = '#3d2c3a'; cx.beginPath(); cx.ellipse(e.x, e.y - 1, b.w * .36, b.w * .075, 0, 0, 7); cx.fill(); cx.globalAlpha = 1; }
    let tilt = 0; if (e.k == 'ridge') { const a = yOn(e.edge, e.x - b.w * .3), c = yOn(e.edge, e.x + b.w * .3); if (a != null && c != null) tilt = Math.max(-.6, Math.min(.6, Math.atan2(c - a, b.w * .6))); }   // 站在屋頂上，身體跟著屋頂傾斜
    cx.save(); cx.globalAlpha = e.alpha; cx.translate(e.x, b.y); cx.rotate(tilt); cx.scale(e.face, 1);
    cx.drawImage(m.n ? IMG[e.id][e.fr] : IMG['m-' + e.id], -b.w / 2, -b.h, b.w, b.h); cx.restore();
    if (e.k == 'hide') { const [x, y, w, h] = FRONT[cur.id][e.front]; cx.drawImage(FG[cur.id][e.front], x, y, w, h); }
    if (e.found && !(m.lock && e.alpha < .5)) heart(e.x, b.y - b.h - 5 + (RM ? 0 : Math.sin(clock * 3 + e.ph) * 1.5), 7 + b.w * .03);
  }
  for (const n of [2, 3]) if (fog[n]) cx.drawImage(fog[n], RM ? 0 : Math.sin(clock * .35 + n) * 5, RM ? 0 : Math.cos(clock * .28 + n) * 3);
  for (const c of clouds) { const u = Math.max(0, c.t) / 1.5; cx.globalAlpha = 1 - u; const s = c.s * (1 + u * .5); cx.drawImage(puff, c.x - s/2, c.y - s/2, s, s); } cx.globalAlpha = 1;
  if (ring) { const r = ring.r * (1 + Math.sin(ring.t * 6) * .06); cx.globalAlpha = Math.min(1, 3.5 - ring.t); cx.lineWidth = 9 / cam.z; cx.strokeStyle = '#fff'; cx.beginPath(); cx.arc(ring.x, ring.y, r, 0, 7); cx.stroke(); cx.lineWidth = 5 / cam.z; cx.strokeStyle = '#ef6f5e'; cx.stroke(); cx.globalAlpha = 1; }
  for (const p of parts) p.miss ? (cx.globalAlpha = Math.max(0, 1 - p.t * 2.2), cx.strokeStyle = '#4b3327', cx.lineWidth = 2 / cam.z, cx.beginPath(), cx.arc(p.x, p.y, (6 + p.t * 40) / cam.z, 0, 7), cx.stroke(), cx.globalAlpha = 1) : heart(p.x, p.y, p.s, Math.max(0, 1 - p.t));
}
let last = 0; function loop(t) { requestAnimationFrame(loop); const dt = Math.max(0, Math.min(.05, (t - last) / 1000)); last = t; if (cur && BG[cur.id] && ents.length && !$('play').hidden) { step(dt); draw(); } }

/* ---------- 點選 ---------- */
function centre(e) { if (e.k == 'gem') return { x:e.x, y:e.y - 13, rx:15, ry:15 }; const b = body(e); let y = b.y - b.h / 2, ry = b.h * .52;
  const cut = e.edge && yOn(e.edge, e.x); if (cut) { const top = b.y - b.h; ry = Math.max(8, (Math.min(cut, b.y) - top) / 2 + 4); y = top + ry; }
  return { x:e.x, y, rx:b.w * .46, ry }; }
function tap(sx, sy) { const x = (sx - vw/2) / cam.z + cam.x, y = (sy - vh/2) / cam.z + cam.y; if (inFog(x, y)) { toast(`再找到 ${NEED[stage-1] - prog(cur.id).a.length} 隻動物，雲就會散開`); return; }
  let best, bd = 1; const pad = 11 / cam.z; for (const e of ents) { if (e.found || e.alpha < .3) continue; const c = centre(e), d = Math.hypot((x-c.x) / (c.rx + pad), (y-c.y) / (c.ry + pad)); if (d < bd) { bd = d; best = e; } }
  if (best) return found(best); parts.push({ miss:1, x, y, vx:0, vy:0, t:0 }); Sound.fx('miss'); }
function found(e) { e.found = true; e.hop = 1; const p = prog(cur.id), c = centre(e); ring = null;
  for (let k = 0; k < 9; k++) parts.push({ x:c.x, y:c.y, vx:Math.cos(k * .7) * 45, vy:Math.sin(k * .7) * 45 - 40, s:5 + k % 3 * 2, t:0 });
  let key; if (e.k == 'gem') { p.g.push(e.gem); key = 'g' + e.t; Sound.fx('ding'); toast(`找到${GEMS[e.t].name}`); } else { p.a.push(e.id); key = e.id; e.wait = Math.max(e.wait || 0, 1.6); Sound.fx('find', e.id, IDS.indexOf(e.id)); toast(`找到${ANIMALS[e.id]}`); }
  if (!full(cur.id)) { if (e.k != 'gem' && p.a.length >= IDS.length) toast(`動物找齊了！還差 ${15 - p.g.length} 個寶物`, 3500); if (e.k == 'gem' && p.g.length >= 15) toast(`寶物找齊了！還差 ${IDS.length - p.a.length} 隻動物`, 3500); }
  store(); tray(key); const n = stageOf(), s = cur; if (n > stage) setTimeout(() => cur == s && openTo(stageOf()), 700);
  if (full(cur.id)) setTimeout(() => cur == s && win(), 1500); }
function win() { prog(cur.id).done = 1; store(); const i = cur.i, end = i == SCENES.length - 1; Sound.fx('win');
  ask(end ? '環遊世界完成！' : `${cur.name} 完成！`, '24 隻動物和 15 個寶物全部找齊了。', IDS.map(id => spr(id, 52)).join(''),
    [...(end ? [] : [[`前往${SCENES[i+1].name}`, () => enter(i + 1), 1]]), ['留在這裡', () => {}], ['再找一次', () => again(i)], ['回到地圖', home]]); }
function ask(t, p, crowd, btns) { $('dt').textContent = t; $('dp').textContent = p; $('crowd').innerHTML = crowd; $('btns').replaceChildren(...btns.map(([n, f, go]) => { const b = document.createElement('button'); b.textContent = n; if (go) b.className = 'go'; b.onclick = () => { $('dlg').hidden = true; f(); }; return b; })); $('dlg').hidden = false; $('btns').firstChild.focus({ preventScroll:true }); }
$('dlg').onclick = e => { if (e.target == $('dlg')) $('dlg').hidden = true; };

/* ---------- 下方清單 ---------- */
function tray(pop) { const p = prog(cur.id), need = stage < 3 ? NEED[stage-1] - p.a.length : 0; $('cnt').textContent = `動物 ${p.a.length}/${IDS.length}　寶物 ${p.g.length}/15`;
  $('need').textContent = need > 0 ? `再找 ${need} 隻，雲就散開` : p.a.length < IDS.length || p.g.length < 15 ? '還差 ' + [p.a.length < IDS.length && `${IDS.length - p.a.length} 隻動物`, p.g.length < 15 && `${15 - p.g.length} 個寶物`].filter(Boolean).join('、') : '全部找齊了';
  const keep = $('items').scrollLeft, G = GEMS.map((g, t) => { const all = ents.filter(e => e.k == 'gem' && e.t == t), n = all.filter(e => e.found).length; return `<button class="it ${n == all.length ? 'ok' : ''} ${pop == 'g'+t ? 'pop' : ''}" data-g="${t}" aria-label="${g.name}"><img src="${g.src}" alt=""><u>${n}/${all.length}</u></button>`; });
  const A = IDS.map(id => ({ id, ok:p.a.includes(id) })).sort((a, b) => a.ok - b.ok || (a.id == pop) - (b.id == pop)).map(({ id, ok }) => `<button class="it ${ok ? 'ok' : ''} ${pop == id ? 'pop' : ''}" data-a="${id}" aria-label="${ANIMALS[id]}">${spr(id, 52)}</button>`);
  $('items').innerHTML = [...A, ...G].join(''); $('items').scrollLeft = keep; }
$('items').onclick = e => { const b = e.target.closest('.it'); if (!b) return; if (b.dataset.g) return toast(GEMS[b.dataset.g].name); const id = b.dataset.a, en = ents.find(x => x.id == id);
  if (en.found) { camTo = { x:en.x, y:en.y - 20, z:Math.max(cam.z, 1.2), t:0 }; toast(ANIMALS[id]); } else ask(ANIMALS[id], inFog(en.x, en.y - 20) ? '牠可能在雲的後面。' : '牠就在看得到的地方。', spr(id, 190), [['去找牠', () => {}, 1]]); };
let tt; function toast(s, ms = 1700) { const t = $('toast'); t.textContent = s; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), ms); }

/* ---------- 手勢與按鈕 ---------- */
const pts = new Map(); let moved = 0, pinch = 0;
cv.onpointerdown = e => { Sound.wake(); cv.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size == 1) moved = 0; else moved = 99; pinch = 0; camTo = null; };
cv.onpointermove = e => { const o = pts.get(e.pointerId); if (!o) return; const n = [e.clientX, e.clientY];
  if (pts.size == 1) { moved += Math.hypot(n[0]-o[0], n[1]-o[1]); if (moved > 8) { cam.x -= (n[0]-o[0]) / cam.z; cam.y -= (n[1]-o[1]) / cam.z; clamp(); } pts.set(e.pointerId, n); }
  else { pts.set(e.pointerId, n); const [a, b] = [...pts.values()], d = Math.hypot(a[0]-b[0], a[1]-b[1]), r = cv.getBoundingClientRect(); if (pinch) zoom(d / pinch, (a[0]+b[0])/2 - r.left, (a[1]+b[1])/2 - r.top); pinch = d; } };
const up = e => { if (!pts.delete(e.pointerId)) return; pinch = 0; if (e.type == 'pointerup' && !pts.size && moved <= 8) { const r = cv.getBoundingClientRect(); tap(e.clientX - r.left, e.clientY - r.top); } };
cv.onpointerup = cv.onpointercancel = up;
function zoom(f, sx = vw/2, sy = vh/2) { const wx = (sx - vw/2) / cam.z + cam.x, wy = (sy - vh/2) / cam.z + cam.y; cam.z *= f; clamp(); cam.x = wx - (sx - vw/2) / cam.z; cam.y = wy - (sy - vh/2) / cam.z; clamp(); }
cv.addEventListener('wheel', e => { e.preventDefault(); const r = cv.getBoundingClientRect(); zoom(Math.exp(-e.deltaY * .0015), e.clientX - r.left, e.clientY - r.top); }, { passive:false });
$('zin').onclick = () => zoom(1.35); $('zout').onclick = () => zoom(1 / 1.35); $('back').onclick = home;
$('hint').onclick = () => { const o = ents.filter(e => !e.found && !inFog(e.x, e.y - 20) && e.alpha > .5); if (!o.length) return toast('這裡都找完了'); const an = o.filter(e => e.k != 'gem'), q = an.length ? an : o, e = q[Math.floor(Math.random() * q.length)];
  ring = { x:e.x + Math.random()*40-20, y:e.y - 25 + Math.random()*30-15, r:78, t:0 }; camTo = { x:ring.x, y:ring.y, z:Math.max(cam.z, 1.1), t:0 }; let n = 12; const b = $('hint'); b.disabled = true; b.textContent = `提示 ${n}`; const h = setInterval(() => { if (--n) b.textContent = `提示 ${n}`; else { clearInterval(h); b.disabled = false; b.textContent = '提示'; } }, 1000); };
function sound(v) { save.on = v; store(); Sound.set(v); $('homeSnd').textContent = `音樂：${v ? '開' : '關'}`; $('mute').style.display = v ? 'none' : ''; }
$('snd').onclick = $('homeSnd').onclick = () => { Sound.wake(); sound(!save.on); };
for (const k of ['pointerdown', 'pointerup', 'touchend', 'click']) addEventListener(k, () => Sound.wake(), true);   // iPhone 要等手指放開，才准許播放聲音
 document.addEventListener('visibilitychange', () => Sound.hush(document.hidden));

/* ---------- 開始 ---------- */
puff = makePuff();
const ready = Promise.all([...IDS.map(async id => IMG[id] = await Promise.all(Array.from({ length:SPRITES[id].n + 1 }, (_, k) => load(`s/${id}-${k}.webp`)))), ...GEMS.map(async g => g.img = await load(g.src))]);
sound(save.on); home(); requestAnimationFrame(loop);
const hot = window.claude?.hot; hot?.snapshot(() => ({ i:cur ? cur.i : -1 })); hot?.ready?.(d => { if (d && d.i >= 0) enter(d.i); });
