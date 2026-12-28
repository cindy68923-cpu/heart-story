// 消消樂規則（不含畫面）。swap() 回傳一串步驟，由 game.js 依序播放動畫。
const COLS = 7, ROWS = 8;
class Board {
  constructor(cfg, rnd = Math.random) {
    this.rnd = rnd; this.n = cfg.kinds; this.moves = cfg.moves; this.score = 0; this.seq = 1;
    const cells = k => new Set(cfg[k] || []); this.flow = cfg.flow || []; this.turn = 0;
    this.left = { a: Object.assign({}, cfg.goals.a), cloud: cfg.clouds.length, box: cfg.boxes.length + cells('stones').size, tie: cells('ties').size, rice: cells('rice').size, boss: cfg.boss || 0, carpet: cfg.carpet ? cfg.carpetGoal : 0, mask: cells('masks').size, ice: cells('ice').size, cone: cfg.cones || 0 };
    this.rotor = cfg.rotor || []; this.carpet = cfg.carpet ? new Set(cfg.carpet) : null; this.moon = cfg.moon || 0; this.grav = 1; const ice = cells('ice'), mask = cells('masks');
    this.cloud = new Set(cfg.clouds); const box = new Set(cfg.boxes), stone = cells('stones'), tie = cells('ties'), rice = cells('rice');
    do { this.g = Array.from({ length: COLS * ROWS }, (_, i) => box.has(i) ? this.tile(null, 'box') : stone.has(i) ? Object.assign(this.tile(null, 'box'), { hp: 2 }) : rice.has(i) ? this.tile(null, 'rice') : ice.has(i) ? this.tile(null, 'ice') : Object.assign(this.tile(this.pick()), tie.has(i) ? { tie: 1 } : {}));
      for (let i = 0; i < this.g.length; i++) while (this.g[i].k != null && this.runAt(i)) this.g[i].k = this.pick();
      for (const i of mask) { do this.g[i].alt = this.pick(); while (this.g[i].alt == this.g[i].k); }
    } while (this.groups().length || !this.hint()); if (this.left.cone) this.serve();
  }
  pick() { return Math.floor(this.rnd() * this.n); }
  tile(k, sp = null) { return { id: this.seq++, k, sp }; }
  runAt(i) { const c = i % COLS, k = this.g[i].k, same = j => this.g[j] && this.g[j].k === k; return (c > 1 && same(i-1) && same(i-2)) || (i >= 2*COLS && same(i-COLS) && same(i-2*COLS)); }
  won() { return Object.values(this.left.a).every(v => v <= 0) && ['cloud','box','tie','rice','boss','carpet','mask','ice','cone'].every(k => this.left[k] <= 0); }
  fixed(t) { return t.sp == 'box' || t.sp == 'ice' || t.tie; }                         // 紙箱、石塊、被毛線纏住的：不能搬動

  // 找出所有連線，並把相交的合成一組
  groups() { const g = this.g, runs = [];
    const scan = (start, step, len) => { let s = 0; for (let t = 1; t <= len; t++) { const a = g[start + s*step], b = t < len ? g[start + t*step] : null;
      if (!b || a.k == null || b.k !== a.k) { if (a.k != null && t - s >= 3) runs.push({ k: a.k, h: step == 1, cells: Array.from({ length: t - s }, (_, q) => start + (s+q)*step) }); s = t; } } };
    for (let r = 0; r < ROWS; r++) scan(r*COLS, 1, COLS); for (let c = 0; c < COLS; c++) scan(c, COLS, ROWS);
    const out = []; for (const r of runs) { const hit = out.filter(o => o.k == r.k && r.cells.some(x => o.cells.has(x))); const o = { k: r.k, cells: new Set(r.cells), max: r.cells.length, h: r.h, v: !r.h, dir: r.h ? 'row' : 'col', len: r.cells.length };
      for (const q of hit) { q.cells.forEach(x => o.cells.add(x)); if (q.max > o.max) { o.max = q.max; o.dir = q.dir; } o.h ||= q.h; o.v ||= q.v; out.splice(out.indexOf(q), 1); } out.push(o); }
    return out; }
  adj(a, b) { const d = Math.abs(a - b); return d == COLS || (d == 1 && Math.floor(a/COLS) == Math.floor(b/COLS)); }
  near(i) { return [i-COLS, i+COLS, i % COLS ? i-1 : -1, i % COLS < COLS-1 ? i+1 : -1].filter(j => j >= 0 && j < COLS*ROWS); }
  legal(a, b) { const x = this.g[a], y = this.g[b]; if (!this.adj(a, b) || this.fixed(x) || this.fixed(y)) return false; if (x.sp == 'rice' || y.sp == 'rice') return x.sp != y.sp; if (x.sp == 'fish' || y.sp == 'fish' || (x.sp && y.sp)) return true;
    this.g[a] = y; this.g[b] = x; const ok = this.lineAt(a) || this.lineAt(b); this.g[a] = x; this.g[b] = y; return ok; }
  lineAt(i) { const k = this.g[i].k; if (k == null) return false; const c = i % COLS; let n = 1; for (let x = c-1, j = i-1; x >= 0 && this.g[j].k === k; x--, j--) n++; for (let x = c+1, j = i+1; x < COLS && this.g[j].k === k; x++, j++) n++; if (n > 2) return true;
    n = 1; for (let j = i-COLS; j >= 0 && this.g[j].k === k; j -= COLS) n++; for (let j = i+COLS; j < COLS*ROWS && this.g[j].k === k; j += COLS) n++; return n > 2; }
  all() { const o = []; for (let i = 0; i < COLS*ROWS; i++) { if (i % COLS < COLS-1 && this.legal(i, i+1)) o.push([i, i+1]); if (i + COLS < COLS*ROWS && this.legal(i, i+COLS)) o.push([i, i+COLS]); } return o; }
  hint() { const m = this.all(); return m.length ? m[Math.floor(this.rnd() * m.length)] : null; }

  swap(a, b) { if (!this.legal(a, b)) return null; const steps = [], x = this.g[a], y = this.g[b]; this.g[a] = y; this.g[b] = x; this.moves--; steps.push({ t: 'swap', a, b }); const iced = this.left.ice, sent = this.left.cone;
    if (x.sp != 'rice' && y.sp != 'rice' && (x.sp == 'fish' || y.sp == 'fish' || (x.sp && y.sp))) steps.push(this.combo(b, a)); else this.last = [b, a];
    this.settle(steps); this.turn++;
    if (this.flow.length && !this.won()) { steps.push(this.push()); this.settle(steps); }
    if (this.rotor.length && !this.won()) { steps.push(this.spin()); this.settle(steps); }
    if (this.left.mask > 0 && !this.won()) { const ch = this.g.filter(t => t.alt != null); for (const t of ch) [t.k, t.alt] = [t.alt, t.k]; if (ch.length) { steps.push({ t: 'redo', tiles: ch.map(t => ({ ...t })) }); this.settle(steps); } }
    if (this.left.cone > 0) { const ch = [], old = this.g.filter(t => t.cone); let melt = 0; for (const t of old) { if (!--t.cone) melt++; ch.push(t); } ch.push(...this.serve()); steps.push({ t: 'redo', tiles: ch.map(t => ({ ...t })), melt }); }
    this.cold = this.left.ice < iced ? 0 : (this.cold || 0) + 1; if (this.left.ice > 0 && this.cold >= 2) { this.cold = 0; const s = this.freeze(); if (s) { steps.push(s); if (!this.hint()) steps.push(this.shuffle()); } }
    if (this.moon && this.turn % this.moon == 0 && !this.won()) { this.grav *= -1; steps.push({ t: 'grav', d: this.grav }); }
    if (this.left.boss > 0 && this.turn % 3 == 0) { steps.push(this.throwBox()); if (!this.hint()) steps.push(this.shuffle()); }
    return steps; }
  // 水流：每走一步，整排往旁邊移一格，最旁邊的繞到另一邊
  push() { const wrap = []; for (const [r, d] of this.flow) { const row = this.g.slice(r*COLS, r*COLS+COLS); row.forEach((t, c) => { const n = (c + d + COLS) % COLS; this.g[r*COLS+n] = t; if (Math.abs(n - c) > 1) wrap.push([t.id, d]); }); } return { t: 'flow', wrap, pos: this.g.map((t, i) => [t.id, i]) }; }
  // 風車：每走一步，2×2 的四格順時針轉一格
  spin() { for (const [r, c] of this.rotor) { const i = r*COLS + c, g = this.g, [a, b, d, e] = [g[i], g[i+1], g[i+COLS+1], g[i+COLS]]; g[i+1] = a; g[i+COLS+1] = b; g[i+COLS] = d; g[i] = e; } return { t: 'flow', spin: 1, wrap: [], pos: this.g.map((t, i) => [t.id, i]) }; }
  // 冰淇淋：場上最多兩支，6 步內沒消掉就融化，再換一隻拿著
  serve() { const out = [], free = this.g.filter(t => !t.sp && !t.tie && !t.cone && t.k != null); for (let n = this.g.filter(t => t.cone).length; n < Math.min(this.cones || 2, this.left.cone) && free.length; n++) { const t = free.splice(Math.floor(this.rnd() * free.length), 1)[0]; t.cone = 6; out.push(t); } return out; }
  // 冰：連續兩步沒有敲掉冰，就會多凍住一格
  freeze() { const c = []; this.g.forEach((t, i) => { if (t.sp == 'ice') for (const j of this.near(i)) if (!this.g[j].sp && !this.g[j].tie) c.push(j); }); if (!c.length || this.g.filter(t => t.sp == 'ice').length > 9) return null; const i = c[Math.floor(this.rnd() * c.length)], old = this.g[i].id; this.g[i] = this.tile(null, 'ice'); this.left.ice++; return { t: 'throw', ice: 1, cells: [{ i, old, tile: { ...this.g[i] } }] }; }
  // 魔王每三步丟兩個紙箱
  throwBox() { const cells = [], free = this.g.map((t, i) => i).filter(i => !this.g[i].sp && !this.g[i].tie && i >= COLS); for (let k = 0; k < 2 && this.g.filter(t => t.sp == 'box').length < 9; k++) { const i = free.splice(Math.floor(this.rnd() * free.length), 1)[0], old = this.g[i].id; this.g[i] = this.tile(null, 'box'); cells.push({ i, old, tile: { ...this.g[i] } }); } return { t: 'throw', cells }; }
  // 兩個道具互換，或小魚乾和任何一隻互換
  combo(i, j) { const x = this.g[i], y = this.g[j], hit = new Set([i, j]), fx = [], c = i % COLS, r = Math.floor(i / COLS);
    const row = q => { if (q >= 0 && q < ROWS) { fx.push({ row: q }); for (let z = 0; z < COLS; z++) hit.add(q*COLS+z); } }, col = q => { if (q >= 0 && q < COLS) { fx.push({ col: q }); for (let z = 0; z < ROWS; z++) hit.add(z*COLS+q); } };
    if (x.sp == 'fish' && y.sp == 'fish') { this.g.forEach((_, q) => hit.add(q)); fx.push({ all: 1 }); x.sp = y.sp = null; }
    else if (x.sp == 'fish' || y.sp == 'fish') { const f = x.sp == 'fish' ? x : y, o = f == x ? y : x; f.sp = null; fx.push({ zap: o.k, from: f == x ? i : j });
      this.g.forEach((t, q) => { if (t.k === o.k) { hit.add(q); if (o.sp && !t.sp) t.sp = o.sp == 'bell' ? 'bell' : this.rnd() < .5 ? 'row' : 'col'; } }); }
    else if (x.sp == 'bell' && y.sp == 'bell') { x.sp = y.sp = null; for (let a = -2; a < 3; a++) for (let b = -2; b < 3; b++) if (r+a >= 0 && r+a < ROWS && c+b >= 0 && c+b < COLS) hit.add((r+a)*COLS+c+b); fx.push({ area: i, big: 1 }); }
    else { const w = x.sp == 'bell' || y.sp == 'bell' ? 1 : 0; x.sp = y.sp = null; for (let q = -w; q <= w; q++) { row(r+q); col(c+q); } }
    return this.clear(hit, [], [], 1, fx); }
  clear(hit, made, matched, chain, fx = []) { const g = this.g, q = [...hit], gone = [], cloud = []; let boxes = 0; const add = j => { if (!hit.has(j)) { hit.add(j); q.push(j); } };
    for (const i of matched) for (const j of this.near(i)) if (this.fixed(g[j])) add(j);
    for (let n = 0; n < q.length; n++) { const i = q[n], t = g[i]; if (!t || t.sp == 'rice' || t.tie) continue; const r = Math.floor(i / COLS), c = i % COLS;
      if (t.sp == 'row') { fx.push({ row: r }); for (let z = 0; z < COLS; z++) add(r*COLS+z); } if (t.sp == 'col') { fx.push({ col: c }); for (let z = 0; z < ROWS; z++) add(z*COLS+c); }
      if (t.sp == 'bell') { fx.push({ area: i }); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if (r+a >= 0 && r+a < ROWS && c+b >= 0 && c+b < COLS) add((r+a)*COLS+c+b); }
      if (t.sp == 'fish') { const k = this.pick(); fx.push({ zap: k, from: i }); g.forEach((u, z) => u.k === k && add(z)); } }
    const loose = [], born = new Set(made.map(m => m.i)); let dmg = 0;
    for (const i of hit) { const t = g[i]; if (t.sp == 'rice') continue; if (t.tie) { t.tie = 0; this.left.tie--; if (!born.has(i)) { loose.push({ ...t }); continue; } } if (t.hp > 1) { t.hp--; loose.push({ ...t }); continue; } if (t.sp != 'box' && t.sp != 'ice') dmg++;
      if (t.sp == 'ice') this.left.ice--; if (t.alt != null) this.left.mask--; if (t.cone) this.left.cone = Math.max(0, this.left.cone - 1);
      gone.push({ id: t.id, i, k: t.k, box: t.sp == 'box' }); if (t.sp == 'box') { this.left.box = Math.max(0, this.left.box - 1); boxes++; } else if (t.k != null && t.k in this.left.a) this.left.a[t.k]--; if (this.cloud.delete(i)) { this.left.cloud--; cloud.push(i); } g[i] = null; }
    const carpet = []; if (this.carpet && [...hit].some(i => this.carpet.has(i))) for (const i of hit) if (!this.carpet.has(i)) { this.carpet.add(i); carpet.push(i); this.left.carpet = Math.max(0, this.left.carpet - 1); }
    if (this.left.boss > 0) this.left.boss = Math.max(0, this.left.boss - dmg); const pts = gone.length * 10 * chain; this.score += pts; const news = made.map(m => { const t = this.tile(m.sp == 'fish' ? null : m.k, m.sp); g[m.i] = t; return { ...t, i: m.i }; });
    return { t: 'clear', gone, loose, dmg, carpet, cloud, boxes, made: news, fx, chain, pts, left: JSON.parse(JSON.stringify(this.left)), score: this.score }; }
  fall() { const add = [], up = this.grav < 0, at = (c, r) => (up ? ROWS-1-r : r)*COLS + c;                 // 月球重力顛倒時往上掉
    for (let c = 0; c < COLS; c++) { let w = ROWS - 1; for (let r = ROWS-1; r >= 0; r--) { const t = this.g[at(c, r)]; if (t) { this.g[at(c, r)] = null; this.g[at(c, w)] = t; w--; } }
      for (let n = 1; w >= 0; w--, n++) { const t = this.tile(this.pick()); this.g[at(c, w)] = t; add.push({ ...t, c, up: up ? 1 - ROWS - n : n }); } }
    return { t: 'fall', add, pos: this.g.map((t, i) => [t.id, i]) }; }
  // 飯糰到最下面一排就送達
  deliver(steps) { for (let k = 0; k < 9; k++) { const at = []; for (let c = 0; c < COLS; c++) { const i = (ROWS-1)*COLS + c; if (this.g[i].sp == 'rice') at.push(i); } if (!at.length) return; const gone = at.map(i => ({ id: this.g[i].id, i, k: null, rice: 1 })); at.forEach(i => this.g[i] = null); this.left.rice -= at.length; const pts = at.length * 200; this.score += pts;
      steps.push({ t: 'clear', gone, loose: [], cloud: [], boxes: 0, made: [], fx: [], chain: 1, pts, rice: at.length, left: JSON.parse(JSON.stringify(this.left)), score: this.score }, this.fall()); } }
  settle(steps) { if (steps.at(-1).t == 'clear') steps.push(this.fall()); this.deliver(steps); let chain = steps.filter(s => s.t == 'clear').length;
    for (let gs; (gs = this.groups()).length; ) { chain++; const hit = new Set(), made = []; for (const o of gs) { o.cells.forEach(x => hit.add(x)); const sp = o.max >= 5 ? 'fish' : o.h && o.v ? 'bell' : o.max == 4 ? o.dir : null;
        if (sp) { const cs = [...o.cells], at = (this.last || []).find(x => o.cells.has(x)) ?? cs[Math.floor(cs.length / 2)]; made.push({ i: at, k: o.k, sp }); } }
      this.last = null; steps.push(this.clear(hit, made, [...hit], chain), this.fall()); this.deliver(steps); if (chain > 60) break; }
    this.last = null; if (!this.hint()) steps.push(this.shuffle()); }
  shuffle() { const idx = this.g.map((t, i) => i).filter(i => !this.fixed(this.g[i]) && this.g[i].sp != 'rice'); let ok = false;
    for (let t = 0; t < 400 && !ok; t++) { const v = idx.map(i => this.g[i]); for (let k = v.length; k > 1;) { const j = Math.floor(this.rnd() * k--); [v[k], v[j]] = [v[j], v[k]]; } idx.forEach((i, n) => this.g[i] = v[n]); ok = !this.groups().length && !!this.hint();
      if (!ok && t > 200) idx.forEach(i => { if (!this.g[i].sp) this.g[i].k = this.pick(); }); }
    return { t: 'shuffle', pos: this.g.map((t, i) => [t.id, i]), kinds: this.g.map(t => [t.id, t.k]) }; }
  poke(i) { const steps = [this.clear(new Set([i]), [], [], 1, [{ area: i, small: 1 }])]; this.settle(steps); return steps; }   // 逗貓棒：直接消掉一格
  finale() { const steps = [], free = this.g.map((t, i) => i).filter(i => !this.g[i].sp && !this.g[i].tie), n = Math.min(this.moves, 8), up = []; for (let k = 0; k < n && free.length; k++) { const i = free.splice(Math.floor(this.rnd() * free.length), 1)[0]; this.g[i].sp = this.rnd() < .5 ? 'row' : 'col'; up.push({ id: this.g[i].id, sp: this.g[i].sp }); }
    this.moves = 0; steps.push({ t: 'gift', up }); for (let k = 0; k < 6; k++) { const hot = this.g.map((t, i) => i).filter(i => this.g[i].sp && !['box','rice','ice'].includes(this.g[i].sp)); if (!hot.length) break; steps.push(this.clear(new Set(hot), [], [], 2 + k)); steps.push(this.fall());
      for (let gs, c = 0; (gs = this.groups()).length && c < 3; c++) { const hit = new Set(gs.flatMap(o => [...o.cells])); steps.push(this.clear(hit, [], [...hit], 2 + k), this.fall()); } } return steps; }
}

/* ---------- 關卡 ---------- */
const FAMILY = [['foldorange','notch','longfold','orange','cream'], ['tux','bw','scarf'], ['grey','fold','greywhite'], ['calico','bell','tortie','tabbywhite','longhair','spot','brown'], ['siam','white','dog'], ['turtledark','turtlesand','turtleleo']];
const at = (r, c) => r * COLS + c, mirror = a => [...new Set(a.flatMap(([r, c]) => [at(r, c), at(r, COLS-1-c)]))];
const CLOUDS = [mirror([[3,2],[3,3],[4,2],[4,3]]), mirror([[2,1],[2,2],[5,1],[5,2],[3,3],[4,3]]), mirror([[4,1],[4,2],[4,3],[5,1],[5,2],[5,3]]), mirror([[1,1],[2,1],[5,1],[6,1],[3,3],[4,3],[3,2]]), mirror([[2,1],[3,0],[3,1],[3,2],[3,3],[4,1],[4,2],[4,3],[5,2],[5,3],[6,3]]), mirror([[1,1],[2,2],[3,3],[4,3],[5,2],[6,1],[1,3],[6,3]])];
const BOXES = [mirror([[7,1],[7,3]]), mirror([[5,1],[6,1],[6,2]]), mirror([[5,2],[6,2],[7,2],[7,3]]), mirror([[4,1],[5,1],[6,1],[7,2],[7,3]]), mirror([[6,1],[6,2],[6,3],[7,1],[7,2],[7,3]])];
const MOVES = [14,18,14,13,20,13,17,17,22,26,20,27,20,21,25,21,30,27,24,26,23,31,28,27,32,26,32,27,27,27,27,34,25,31,27,31,37,27,33,31,33,38,29,33,33,32,39,29,34,37,33,39,31,33,30,33,38,31,33,32,32,37,29,33,31,33,39,30,35,31,33,40,30,35,37,32,39,32,32,30,34,37,30,34,30,33,39,32,34,30,32,38,29,35,30,33,37,29,34,36,34,38,29,34,32,34,38,31,33,29,34,37,30,34,31,32,39,31,34,30,34,40,29,34,36,33,38,29,33,33,33,40,30,33,31,32,38,31,33,31,33,39,30,34,31,33,38,29,34,36,33,38,29,34,31,32,38,29,34,30,34,38,28,34,33,33,38,30,33,33,33,41,31,34,34,33,37,31,34,30,34,36,28,33,30,34,38,30,34,32];   // 各關步數：電腦各試玩 160 次後訂的
/* 第二季（31～60 關，之後無限挑戰輪流出現）：每五關一種新玩法 */
const NIGHT = [
  ['tie', [ { ties:[[3,1],[3,2],[4,2],[4,1]], g:1 }, { ties:[[2,0],[2,1],[3,2],[4,2],[5,1],[5,0]], g:1 }, { ties:[[5,0],[5,1],[5,2],[5,3],[6,1],[6,2],[6,3]], g:1 }, { ties:[[1,1],[2,2],[3,3],[4,3],[5,2],[6,1]], clouds:[[3,1],[3,2],[4,1],[4,2]] }, { ties:[[2,1],[2,2],[2,3],[4,1],[4,2],[4,3],[6,1],[6,2],[6,3]], g:1 } ]],
  ['rice', [ { rice:[[1,2]], g:1 }, { rice:[[0,1],[0,3]], g:1 }, { rice:[[0,2],[1,1]], clouds:[[5,2],[5,3],[6,2],[6,3]] }, { rice:[[0,1],[0,2]], boxes:[[5,0],[5,1],[5,2]], g:1 }, { rice:[[0,0],[0,2],[1,3]], g:2 } ]],
  ['flow', [ { flow:[[3,1]], g:2, more:3 }, { flow:[[2,1],[5,-1]], g:2, more:5 }, { flow:[[3,1],[4,-1]], clouds:[[3,2],[3,3],[4,2],[4,3]], g:1 }, { flow:[[1,1],[4,-1],[6,1]], g:3, more:4 }, { flow:[[2,1],[3,1],[5,-1]], clouds:[[2,1],[2,3],[5,1],[5,3],[6,2]], g:2 } ]],
  ['time', [ { g:2, time:1 }, { g:3, time:1 }, { clouds:[[3,1],[3,2],[3,3],[4,1],[4,2],[4,3]], g:1, time:1 }, { boxes:[[6,1],[6,3],[7,0],[7,2]], g:1, time:1 }, { g:3, more:4, time:1 } ]],
  ['stone', [ { stones:[[6,1],[6,3]], g:1 }, { stones:[[5,1],[5,2],[5,3]], g:1 }, { stones:[[4,3],[5,2],[6,1]], clouds:[[4,2],[5,1],[5,3]] }, { stones:[[3,1],[3,2],[6,2],[6,3]], g:1 }, { stones:[[4,1],[4,2],[4,3],[6,0],[6,1]], g:1 } ]],
  ['boss', [ { boss:110 }, { boss:135 }, { boss:150, ties:[[4,1],[4,2]] }, { boss:165, stones:[[5,2]] }, { boss:200 } ]] ];
const NMOVES = [20,35,32,20,32,32,44,38,48,48,16,22,20,18,18,20,27,31,41,31,24,37,34,34,46,19,19,21,32,34];   // 電腦各試玩 120 次後訂的
function nightLevel(n, j) { const z = Math.floor(j / 5), k = j % 5, [mech, L] = NIGHT[z], c = L[k], i = n - 1, kinds = k == 0 || (mech == 'boss' && k < 3) ? 5 : 6;
  const ids = FAMILY.map((f, q) => f[(i + Math.floor(i / 3) * (q % 2) + q) % f.length]), use = [0,1,2,3,4,5].map(q => (q + i) % 6).slice(0, kinds), a = {}; for (let q = 0; q < (c.g || 0); q++) a[q] = (c.g == 1 ? 24 : c.g == 2 ? 20 : 17) + (c.more || 0) + k;
  const m = x => c[x] ? mirror(c[x]) : [], mv = NMOVES[j] ?? 30;
  return { n, mech, kinds, ids: use.map(q => ids[q]), fam: use, goals: { a }, clouds: m('clouds'), boxes: m('boxes'), stones: m('stones'), ties: m('ties'), rice: m('rice'), flow: c.flow, boss: c.boss, time: c.time ? Math.round((mv * 3.1 + 8) / 5) * 5 : 0, moves: mv }; }
/* 第三季（61～90 關） */
const full = rows => rows.flatMap(r => [0,1,2,3].map(c => [r, c]));
const TRIP = [
  ['mill', [ { rotor:[[3,2]], g:2, more:2 }, { rotor:[[1,1],[5,4]], g:2, more:4 }, { rotor:[[2,1],[2,4]], clouds:[[4,1],[4,2],[4,3],[5,2],[5,3]], g:1 }, { rotor:[[3,0],[3,5],[5,2]], g:3, more:3 }, { rotor:[[1,1],[1,4],[5,1],[5,4]], g:3, more:5 } ]],
  ['carpet', [ { carpet:[[6,3],[7,3],[6,2],[7,2]], goal:24 }, { carpet:[[7,0],[7,1],[7,2],[7,3]], goal:30 }, { carpet:[[3,3],[4,3],[4,2]], goal:34, g:1 }, { carpet:[[7,0],[6,0],[7,1]], goal:38 }, { carpet:[[4,3],[3,3]], goal:42, g:1 } ]],
  ['mask', [ { masks:[[3,1],[4,2]], g:1 }, { masks:[[2,1],[3,2],[5,1]], g:1 }, { masks:[[2,2],[4,1],[6,2]], clouds:[[4,2],[4,3],[5,2],[5,3]] }, { masks:[[1,1],[3,0],[3,2],[5,1]], g:1 }, { masks:[[1,2],[2,0],[4,1],[4,3],[6,2]], g:1 } ]],
  ['cone', [ { cones:5, g:1 }, { cones:7, g:1 }, { cones:7, clouds:[[3,2],[3,3],[4,2],[4,3]] }, { cones:9, g:1 }, { cones:11, boxes:[[7,1],[7,2]] } ]],
  ['ice', [ { ice:[[7,1],[7,2]], g:1 }, { ice:[[6,0],[7,0],[7,1]], g:1 }, { ice:[[6,2],[7,2],[7,3]], clouds:[[4,1],[4,2],[5,1]] }, { ice:[[4,3],[5,2],[5,3]], g:1 }, { ice:[[6,1],[7,0],[7,1],[7,2],[7,3]], g:1 } ]],
  ['moon', [ { moon:3, g:2, more:1 }, { moon:3, clouds:[[0,1],[0,2],[0,3],[7,1],[7,2],[7,3]], g:1 }, { moon:2, stones:[[1,1],[6,2]], g:1 }, { moon:2, ice:[[3,3],[4,3]], g:2 }, { moon:1, masks:[[2,1],[5,1]], g:3, more:2 } ]] ];
const TMOVES = [17,27,24,22,22,14,27,32,25,33,17,33,17,30,29,24,38,31,36,42,28,82,39,31,47,19,35,30,28,28];   // 電腦各試玩 120 次後訂的
function tripLevel(n, j) { const z = Math.floor(j / 5), k = j % 5, [mech, L] = TRIP[z], c = L[k], i = n - 1, kinds = k == 0 ? 5 : 6;
  const ids = FAMILY.map((f, q) => f[(i + Math.floor(i / 3) * (q % 2) + q) % f.length]), use = [0,1,2,3,4,5].map(q => (q + i) % 6).slice(0, kinds), a = {}; for (let q = 0; q < (c.g || 0); q++) a[q] = (c.g == 1 ? 24 : c.g == 2 ? 20 : 17) + (c.more || 0) + k;
  const m = x => c[x] ? mirror(c[x]) : [];
  return { n, mech, kinds, ids: use.map(q => ids[q]), fam: use, goals: { a }, clouds: m('clouds'), boxes: m('boxes'), stones: m('stones'), masks: m('masks'), ice: m('ice'), cones: c.cones, carpet: c.carpet && m('carpet'), carpetGoal: c.goal, rotor: c.rotor, moon: c.moon, moves: TMOVES[j] ?? 30 }; }
function level(n) { if (n > 30 && n <= 60) return nightLevel(n, n - 31); if (n > 60 && n <= 90) return tripLevel(n, n - 61);
  if (n > 90) { const b = Math.floor((n - 91) / 5), q = Math.floor(b / 3) % 6 * 5 + (n - 91) % 5; if (b % 3 == 1) return nightLevel(n, q); if (b % 3 == 2) return tripLevel(n, q); }
  const i = n - 1, big = Math.min(i, 40), kinds = n <= 8 ? 5 : 6, type = i % 5, ids = FAMILY.map((f, k) => f[(i + Math.floor(i / 3) * (k % 2) + k) % f.length]);
  const order = [0,1,2,3,4,5].map(k => (k + i) % 6), use = kinds == 5 ? order.slice(0, 5) : order; const a = {}, base = 10 + Math.floor(big * .45);
  let clouds = [], boxes = []; const w = Math.floor(i / 5);
  if (type == 0) { a[0] = base + 2; a[1] = base; } if (type == 1) { a[0] = base + 10; } if (type == 2) { clouds = CLOUDS[w % CLOUDS.length]; if (n > 5) a[0] = base; } if (type == 3) { a[0] = base; a[1] = base; a[2] = base; }
  if (type == 4) { boxes = BOXES[w % BOXES.length]; if (n > 10) { a[1] = base; } if (n > 20) clouds = CLOUDS[(w + 2) % CLOUDS.length].filter(x => !boxes.includes(x)); } if (n > 12 && type == 1) boxes = BOXES[(w + 1) % BOXES.length].slice(0, 4);
  return { n, mech: null, kinds, ids: use.map(k => ids[k]), fam: use, goals: { a }, clouds, boxes, moves: MOVES[i < 190 ? i : 40 + (i - 40) % 150] }; }
if (typeof module != 'undefined') module.exports = { Board, level, MOVES, COLS, ROWS };
