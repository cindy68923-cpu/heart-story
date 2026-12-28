// 地圖完成的獎勵：故事動畫＋收藏卡（第一季每個地圖 4 張，第二、三季 2 張換裝版）
const CARDS = { taipei:[['cream','小魚乾的主人'],['siam','腳印偵探'],['notch','追蹤隊員'],['spot','追蹤隊員']], fuji:[['turtledark','慢慢走的高手'],['bw','賞花隊長'],['orange','急性子'],['grey','賞花隊員']],
  paris:[['foldorange','麵包香追蹤者'],['brown','點名班長'],['greywhite','搜救隊員'],['white','船票解讀員']], london:[['fold','霧中偵探'],['tux','愛吃晚餐'],['tortie','和事佬'],['longhair','沙子發現者']],
  egypt:[['dog','挖寶大王'],['tabbywhite','掌印專家'],['turtlesand','沙漠散步家'],['calico','紙條發現者']], ny:[['longfold','驚喜派對主辦'],['bell','派對舞者'],['scarf','派對舞者'],['turtleleo','慢舞高手']],
  'n-taipei':[['siam','夜行偵探'],['cream','夜市老闆']], 'n-fuji':[['turtledark','提燈嚮導'],['bw','燈籠祭隊長']], 'n-paris':[['foldorange','半夜麵包師'],['brown','街頭畫家']],
  'n-london':[['fold','倫敦紳士'],['tux','大鐘修理師']], 'n-egypt':[['dog','沙漠探險家'],['white','貓咪法老']], 'n-ny':[['longfold','派對女王'],['calico','煙火 DJ']],
  holland:[['tabbywhite','起司小農'],['turtlesand','鬱金香園丁']], taj:[['longhair','一日公主'],['turtleleo','寶石國王']], venice:[['greywhite','舞會主人'],['scarf','貢多拉船長']],
  sydney:[['orange','衝浪高手'],['bell','冰淇淋店長']], arctic:[['grey','極光觀察員'],['tortie','熱可可達人']], moon:[['notch','太空隊長'],['spot','水晶探險家']] };
const cardList = () => { let no = 0; return ZONES.flatMap(([z, name], i) => CARDS[z].map(([id, t]) => { no++; return { id, t, z, name, no, i, src:`${['c','c2','c3'][Math.floor(i / 6)]}/${id}.webp`, tag:i > 11 ? `第三季 ${no - 36} / 12` : i > 5 ? `夜晚版 ${no - 24} / 12` : `${no} / 24` }; })); };
const mapDone = i => [1,2,3,4,5].every(k => save.s[i * 5 + k]);
const claimed = i => !!save.r?.[i];
const cardFace = c => `<button class="cd z${c.i % 6} ${c.i > 5 && c.i < 12 ? 'nt' : ''}" data-c="${c.no}"><img src="${c.src}" alt=""><b>${NAMES[c.id]}</b></button>`;

function reward(i) { const [z, name] = ZONES[i]; Sound.wake(); Sound.fx('win'); (save.r ||= {})[i] = 1; store();
  ask(`${name} 全部完成！`, `故事第 ${i + 1} 集「${EPISODE[z]}」解鎖了，看完還有 ${CARDS[z].length} 張${i > 5 ? '換裝' : ''}收藏卡。`, `<span class="big" style="background-image:url(bg/${z}.webp)"><img src="s/${CARDS[z][0][0]}.webp" alt=""><img src="s/${CARDS[z][1][0]}.webp" alt=""></span>`, [['看故事', () => Film.play(z, () => gotCards(i)), 1], ['直接拿卡片', () => gotCards(i)]], true); }
function gotCards(i) { const [z, name] = ZONES[i]; Sound.song('home'); Sound.fx('cloud'); const nx = i + 1 < ZONES.length ? [[`前往${ZONES[i+1][1]}`, () => { home(); open(top1()); }, 1]] : [[`挑戰第 ${top1()} 關`, () => { home(); open(top1()); }, 1]];
  ask(`${name} 收藏卡`, '點一張可以放大和下載。', `<div class="cds">${cardList().filter(c => c.i == i).map(cardFace).join('')}</div>`, [...nx, ['再看一次故事', () => Film.play(z, () => gotCards(i))], ['回到地圖', home]], true); back = () => gotCards(i); }
let back = null;
function album() { Sound.wake(); const L = cardList(), n = L.filter(c => claimed(c.i)).length; const part = q => `<div class="cds sm">${L.filter(q).map(c => claimed(c.i) ? cardFace(c) : `<span class="cd no"><img src="${c.src}" alt=""><b>${c.name}</b></span>`).join('')}</div>`; ask('收藏冊', `${n} / ${L.length} 張`, part(c => c.i < 6) + '<h4>夜晚版・換裝卡</h4>' + part(c => c.i > 5 && c.i < 12) + '<h4>第三季・小亮回家</h4>' + part(c => c.i > 11), [['關閉', () => {}, 1]]); back = album; }
document.addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (b) showCard(cardList()[b.dataset.c - 1]); });

/* 卡片畫成一張 900×1200 的圖 */
const imgOf = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
const ZC = ['#ef8570','#f3a3b8','#f0b84a','#7f9fd6','#e0a45a','#6fb3a2','#5a4f8f','#7a4f86','#4d5f9e','#3f5480','#7d5f3f','#39707a','#e58a9c','#d99a3c','#8d6fc4','#4a9fcf','#6f8fd0','#7a78b8'], SPOT = [[600,800],[1130,790],[1060,790],[590,780],[540,800],[1130,560],[770,330],[990,330],[1010,420],[620,330],[1100,470],[960,480]];
async function drawCard(c) { const [bg, im] = await Promise.all([imgOf(`film/${c.z}.webp`), imgOf(c.src), document.fonts?.load('80px Huninn', c.t + NAMES[c.id]).catch(() => 0)]); const v = document.createElement('canvas'); v.width = 900; v.height = 1200; const g = v.getContext('2d'), F = s => `${s}px Huninn, "PingFang TC", "Noto Sans TC", sans-serif`;
  const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); }; g.fillStyle = ZC[c.i]; g.fillRect(0, 0, 900, 1200); g.fillStyle = '#fffdf7'; g.strokeStyle = '#4b3327'; g.lineWidth = 8; rr(36, 36, 828, 1128, 54); g.fill(); g.stroke();
  g.save(); rr(76, 76, 748, 800, 34); g.clip(); const sw = 470, sh = sw * 800 / 748; g.imageSmoothingQuality = 'high'; g.drawImage(bg, Math.max(0, Math.min(1536 - sw, SPOT[c.i < 12 ? c.i % 6 : c.i - 6][0] - sw / 2)), Math.max(0, Math.min(1024 - sh, SPOT[c.i < 12 ? c.i % 6 : c.i - 6][1] - sh / 2)), sw, sh, 76, 76, 748, 800); g.fillStyle = c.i > 5 && c.i < 12 ? '#fffdf712' : '#fffdf73d'; g.fillRect(76, 76, 748, 800);
  const k = 600 / Math.max(im.width, im.height * .98), w = im.width * k, h = im.height * k; g.fillStyle = '#3d2c3a38'; g.beginPath(); g.ellipse(450, 815, w * .4, 26, 0, 0, 7); g.fill(); g.drawImage(im, 450 - w / 2, 820 - h, w, h); g.restore(); rr(76, 76, 748, 800, 34); g.stroke();
  g.fillStyle = ZC[c.i]; g.lineWidth = 6; rr(104, 104, 300, 66, 33); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.textAlign = 'center'; g.font = F(36); g.fillText(c.name, 254, 139);
  g.fillStyle = '#4b3327'; g.font = F(104); g.fillText(NAMES[c.id], 450, 962); g.font = F(46); g.fillText(c.t, 450, 1052); g.font = F(28); g.textAlign = 'left'; g.fillText('幾隻貓消消樂', 84, 1122); g.textAlign = 'right'; g.fillText(c.tag, 816, 1122); return v; }
let dl; async function showCard(c) { const ret = back; ask(NAMES[c.id], '畫卡片中…', '', [['返回', () => ret?.(), 1]], true); let v; try { v = await drawCard(c); } catch (e) { $('dp').textContent = '卡片載入失敗，請再試一次。'; return; } if ($('dt').textContent != NAMES[c.id] || $('dlg').hidden) return;
  $('dx').innerHTML = `<img class="full" alt="${NAMES[c.id]}收藏卡" src="${v.toDataURL('image/jpeg', .92)}">`; $('dp').textContent = '長按圖片，也可以加入照片。';
  dl ??= await Promise.race([window.claude?.use?.('downloads') ?? null, new Promise(r => setTimeout(() => r(undefined), 6000))]).catch(() => null); if (!dl || $('dt').textContent != NAMES[c.id] || $('dlg').hidden) return;
  const blob = await new Promise(r => v.toBlob(r, 'image/jpeg', .92)), b = document.createElement('button'); b.className = 'go'; b.textContent = '下載卡片'; b.onclick = async () => { try { await dl.save({ filename:`${NAMES[c.id]}${['','-夜晚版','-第三季'][Math.floor(c.i / 6)]}.jpg`, data:blob }); $('dp').textContent = '已經送出下載。'; } catch (e) { $('dp').textContent = '沒有下載成功，可以長按圖片儲存。'; } }; $('btns').firstChild.className = ''; $('btns').prepend(b); }
