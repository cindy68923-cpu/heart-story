const $=i=>document.getElementById(i),W=1344,H=756,TAU=Math.PI*2;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=a=>a[Math.random()*a.length|0],shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const ITEMS=[...WORDS,...PATS],BY={};ITEMS.forEach(w=>BY[w.id]=w);OLD.forEach(w=>{if(!BY[w.id])BY[w.id]=w});
const BASE=VER.base||'',BL='___',fillS=(en,a)=>{const p=a.split(' ... ');let i=0;return en.replace(/___/g,()=>p.length>1?p[i++]:a)};
const NAME={su:'蘇曜',ye:'葉晴',lei:'雷隊長',radio:'無線電',spk:'喇叭',wall:'牆上的字',lin:'林博士',nuo:'阿諾'},POR={tu:'C6',su:'C3',ye:'C4',lei:'C7',lin:'C8',nuo:'C9'};
const SUP={f:['食物','P1_0'],w:['水','P1_1'],m:['急救包','P1_2'],b:['電池','P1_3']};
const KEY=VER.key;
class Fail extends Error{}

/* ---------- 存檔 ---------- */
const fresh=()=>({v:1,name:'',g:0,scene:EPS[1+OFF].at[0],cp:EPS[1+OFF].at[0],hp:3,sup:{f:0,w:0,m:0,b:0},fl:{},sr:{},w:{},log:'',fails:0,t:0,run:0,mis:0,easy:0,done:null,best:0,ep:1+OFF,res:{},base:null,ch:{},ch0:null});
let S=fresh();
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function load(){try{const x=JSON.parse(localStorage.getItem(KEY));return x&&x.v===1&&x.name?x:null}catch(e){return null}}

/* ---------- 場景 ---------- */
const lin=(y0,h0,k)=>y=>h0+(y-y0)*k;
const SCN={
 B1:{n:'教室',h:lin(365,140,.47),in:[620,690],poly:[[420,410],[700,388],[715,372],[790,372],[800,420],[850,485],[1000,575],[1130,625],[1220,742],[475,742],[458,560],[415,500]],
  ex:[{to:'S1',x:755,y:384,r:42,t:'走廊'}],
  sp:[{k:'b1a',x:1085,y:655,img:'D1_3',s:.4,ax:1010,ay:650,t:'掉在地上的背包',g:'w'},{k:'b1b',x:500,y:425,img:'D1_2',s:.42,ax:540,ay:470,t:'講台邊的木箱',g:'b'}]},
 S1:{n:'走廊',h:y=>.8*(y-268),in:[640,520],poly:[[738,344],[862,344],[915,430],[985,540],[1050,665],[350,665],[475,560],[525,480],[605,430],[692,370]],
  ex:[{to:'B1',x:545,y:478,r:36,t:'教室',sp:[755,430]},{to:'B4',x:800,y:352,r:30,t:'樓梯口'}],
  sp:[{k:'s1a',x:240,y:620,ax:385,ay:640,t:'牆邊的書包',g:'m'},{k:'s1b',x:600,y:400,ax:668,ay:425,t:'走廊的櫃子',g:'f'}]},
 B4:{n:'街道',h:y=>.6*(y-318),in:[672,690],poly:[[622,392],[732,392],[795,440],[812,515],[940,520],[1150,740],[230,740],[425,520],[548,508],[568,440]],
  ex:[{to:'B3',x:345,y:660,r:52,t:'超商',sp:[680,690]},{to:'S2',x:1040,y:660,r:52,t:'藥局',sp:[700,690]},{to:'B2',x:677,y:404,r:34,t:'體育館',gate:1}],
  sp:[{k:'camp',x:915,y:680,img:'D1_7',s:.42,ax:850,ay:690,t:'提燈（臨時據點）',kind:'camp'}]},
 B3:{n:'超商',h:lin(352,140,.45),in:[680,690],dark:1,poly:[[350,492],[345,400],[590,368],[745,368],[850,398],[1010,465],[1030,560],[1085,650],[1120,742],[375,742],[300,570]],
  ex:[{to:'B4',x:690,y:738,r:34,t:'回街道',sp:[440,640]}],
  sp:[{k:'gen',x:440,y:415,img:'D1_4',s:.5,ax:470,ay:455,t:'發電機',kind:'gen'},{k:'b3a',x:240,y:510,ax:325,ay:560,t:'收銀台旁的紙箱',g:'f'},{k:'b3b',x:288,y:690,ax:400,ay:700,t:'掉落的罐頭',g:'f'},{k:'b3c',x:1075,y:545,ax:1005,ay:560,t:'滾落的水瓶',g:'w'},{k:'b3d',x:1290,y:640,ax:1100,ay:690,t:'貨架下的紙箱',g:'b'},{k:'b3e',x:960,y:330,ax:930,ay:440,t:'冷藏櫃',g:'w'},{k:'ware',x:645,y:345,ax:650,ay:380,t:'倉庫門',kind:'ware'},{k:'c1',x:800,y:500,ax:790,ay:505,t:'撕破的紙',kind:'clue'}]},
 S2:{n:'藥局',h:lin(352,140,.45),in:[700,690],poly:[[595,366],[750,366],[785,425],[845,462],[990,545],[1080,625],[1165,742],[385,742],[398,600],[392,520],[405,446],[590,428]],
  ex:[{to:'B4',x:720,y:738,r:34,t:'回街道',sp:[950,640]}],
  sp:[{k:'s2a',x:330,y:480,ax:405,ay:485,t:'疊起來的紙箱',g:'m'},{k:'s2b',x:288,y:700,ax:400,ay:700,t:'封好的大箱子',g:'m'},{k:'s2c',x:1060,y:530,ax:975,ay:550,t:'打開的紙箱',g:'w'},{k:'s2d',x:1260,y:625,ax:1090,ay:660,t:'藥櫃下的箱子',g:'m'},{k:'iron',x:648,y:345,ax:655,ay:380,t:'後門的密碼鎖',kind:'iron'},{k:'c2',x:760,y:520,ax:750,ay:525,t:'撕破的紙',kind:'clue'}]},
 B2:{n:'體育館避難所',h:y=>.58*(y-242),in:[672,690],poly:[[505,388],[860,388],[955,470],[1070,590],[1150,740],[195,740],[285,590],[390,470]],ex:[],
  sp:[{k:'night',x:672,y:450,img:'D1_7',s:.5,ax:672,ay:490,t:'守夜的提燈',kind:'night'},{k:'card',x:1190,y:560,ax:1040,ay:580,t:'隊長的登記桌',kind:'card'}]}
};
Object.assign(SCN,EPSCN);
/* ---------- 圖片 ---------- */
const IMG={},FILES=[...new Set(Object.keys(SCN).filter(k=>(SCN[k].p||1)===VER.part).map(k=>SCN[k].bg||k)),'Z1','Z2','Z3',...(VER.part>2?['Z4','K3','K4']:[]),...['C1','C2','C3','C4','C7','W1','W2','W3','W4','W5',...(VER.part>1?['C6','W6']:[]),...(VER.part>2?['C8','C9']:[])].flatMap(n=>[0,1,2,3].map(i=>n+'_'+i)),...[2,3,4,7].map(i=>'D1_'+i),...[0,1,2,3].map(i=>'P1_'+i)];
function loadAll(){let n=0;return Promise.all(FILES.map(f=>new Promise(r=>{const im=new Image;im.onload=im.onerror=()=>{IMG[f]=im;$('ldi').style.width=100*++n/FILES.length+'%';r()};im.src=BASE+'art/'+f+'.webp'})))}

/* ---------- 畫布與主迴圈 ---------- */
const cv=$('cv'),cx=cv.getContext('2d');let cw=0,ch=0,dpr=1,sc=1,camx=0,camy=0,shake=0,now=0;
const P={x:0,y:0,d:'d',mv:0,ph:0,tx:null,ty:0,auto:null};let trail=[],Zs=[],busy=true,near=null,armed=true,BT=null,Q=null,paused=false;
const keys={},J={x:0,y:0};
function size(){const r=$('stage').getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);cw=r.width;ch=r.height;cv.width=cw*dpr;cv.height=ch*dpr;sc=Math.max(cw/W,ch/H)}
new ResizeObserver(size).observe($('stage'));
const inP=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[d,e]=p[j];if(b>y!==e>y&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c};
function clampP(p,x,y){if(inP(p,x,y))return[x,y];let m=1e9,o=[x,y];for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[j],[d,e]=p[i],l=(d-a)**2+(e-b)**2,t=Math.max(0,Math.min(1,((x-a)*(d-a)+(y-b)*(e-b))/l)),u=a+t*(d-a),v=b+t*(e-b),q=(x-u)**2+(y-v)**2;if(q<m){m=q;o=[u,v]}}
 const c=p.reduce((s,k)=>[s[0]+k[0]/p.length,s[1]+k[1]/p.length],[0,0]);return[o[0]+(c[0]-o[0])*.004,o[1]+(c[1]-o[1])*.004]}
const cur=()=>SCN[S.scene];
function step(dt){
 const sn=cur();if(S.fl.in&&!S.done)S.t+=dt;
 if(Q&&!Q.over&&Q.T){Q.t-=dt;if(Q.bar)Q.bar.style.width=Math.max(0,100*Q.t/Q.T)+'%';if(Q.t<=0)Q.timeout()}
 if(BT){const g=Q&&!Q.over&&Q.T?1-Q.t/Q.T:BT.p*.6;BT.p+=(g-BT.p)*Math.min(1,dt*4);if(BT.p>.45&&Q&&!Q.over&&(BT.hb=(BT.hb||0)-dt)<0){AU.play('heart');BT.hb=1.15-.75*BT.p}if(BT.pop>0)BT.pop=Math.max(0,BT.pop-dt/1.2);BT.hit=Math.max(0,BT.hit-dt);BT.hurt=Math.max(0,BT.hurt-dt);if(BT.die)BT.die+=dt;return}
 if(busy)return P.mv=0;
 if(S.ep>1&&sn.enter&&!S.fl['e_'+S.scene]){const id=S.scene;return run(async()=>{hud();await sn.enter();S.fl['e_'+id]=1})}
 let dx=(keys.r?1:0)-(keys.l?1:0),dy=(keys.d?1:0)-(keys.u?1:0);if(J.x||J.y){dx=J.x;dy=J.y}const h=sn.h(P.y),sp=h*1.35;
 if(dx||dy){P.tx=null;P.auto=null}
 else if(P.tx!=null){const a=P.tx-P.x,b=P.ty-P.y,l=Math.hypot(a,b);if(l<sp*dt+2){P.x=P.tx;P.y=P.ty;P.tx=null;const s=P.auto;P.auto=null;if(s){P.mv=0;return use(s)}}else{dx=a/l;dy=b/l}}
 const l=Math.hypot(dx,dy);P.mv=l>0;
 if(l){dx/=l;dy/=l;const ox=P.x,oy=P.y,[a,b]=clampP(sn.poly,P.x+dx*sp*dt,P.y+dy*sp*.72*dt);P.x=a;P.y=b;P.d=Math.abs(dx)>=Math.abs(dy)*.8?(dx>0?'r':'l'):(dy>0?'d':'u');P.ph+=dt*6;if((P.ph%2)<dt*6)AU.play('step');
  const mvd=Math.hypot(P.x-ox,P.y-oy);if(P.amb!=null&&(P.amb-=mvd/h)<=0){P.amb=null;return run(()=>pounce(2))}if(mvd<.15&&P.tx!=null){P.stk=(P.stk||0)+dt;if(P.stk>.35){const s=P.auto;P.tx=null;P.auto=null;P.stk=0;if(s&&Math.hypot(P.x-s.ax,P.y-s.ay)<90)return use(s)}}else P.stk=0;
  if(mvd>.1&&(!trail.length||Math.hypot(trail[0].x-P.x,trail[0].y-P.y)>5)){trail.unshift({x:P.x,y:P.y,d:P.d});trail.length>90&&trail.pop()}}
 for(const z of Zs){const a=P.x-z.x,b=P.y-z.y,d=Math.hypot(a,b),v=sn.h(z.y)*z.v;z.ph+=dt*3;z.x+=a/d*v*dt;z.y+=b/d*v*dt*.75;if(d<sn.h(P.y)*.42){Zs=Zs.filter(q=>q!==z);return run(()=>z.go())}}
 // 出口
 let ins=null;for(const e of sn.ex)if(Math.hypot(P.x-e.x,(P.y-e.y)*1.4)<e.r)ins=e;
 if(!ins)armed=true;else if(armed){armed=false;return run(()=>leave(ins))}
 // 附近可調查的東西
 let bn=null,bd=sn.h(P.y)*.55;for(const s of spots()){const d=Math.hypot(P.x-s.ax,P.y-s.ay);if(d<bd){bd=d;bn=s}}
 if(bn!==near){near=bn;const b=$('act');b.classList.toggle('hide',!near);if(near)b.textContent='調查'+near.t}
}
const spots0=()=>S.ep>1?cur().sp.filter(s=>!S.sr[s.k]&&(s.nd||[]).every(k=>S.fl[k])&&!(s.no&&S.fl[s.no])):cur().sp.filter(s=>!S.sr[s.k]&&(s.k!=='gen'||!S.fl.gen)&&(s.k!=='ware'||S.fl.gen)&&(!['night','card'].includes(s.k)||S.done)&&(s.k!=='camp'||S.fl.b4)&&(s.kind!=='clue'||!S.fl[s.k]&&(s.k==='c1'?S.fl.gen:S.fl.s2)));
// 一個地方的東西全部調查完，線索才會出現
const todo=()=>spots0().filter(s=>s.g||s.kind==='gen'||['ware','iron'].includes(s.kind)&&!S.fl['t_'+s.k]),cleared=q=>{const k='k_'+S.scene;if(!S.fl[k]&&(q||!busy)&&!todo().length)S.fl[k]=1;return!!S.fl[k]},waitClue=()=>!cleared()&&spots0().some(s=>s.kind==='clue');
const spots=()=>{const L=spots0();return L.some(s=>s.kind==='clue')&&!cleared()?L.filter(s=>s.kind!=='clue'):L};
async function reveal(w){if(!w||!cleared(1))return;const c=spots0().find(s=>s.kind==='clue');if(!c)return;AU.play('win');hud();await toast(`都調查完了！出現新的線索：${c.t}`,2000)}
function spr(im,x,y,h,o={}){if(!im||!im.width)return;const w=h*im.width/im.height;cx.save();cx.translate(x,y-(o.dy||0));if(o.rot)cx.rotate(o.rot);if(o.flip)cx.scale(-1,1);if(o.a!=null)cx.globalAlpha=o.a;cx.drawImage(im,-w/2,-h,w,h);cx.restore()}
function shad(x,y,r){if(!(r>0))return;cx.fillStyle='rgba(4,8,11,.42)';cx.beginPath();cx.ellipse(x,y,r,r*.27,0,0,TAU);cx.fill()}
function man(id,x,y,d,mv,ph){const h=cur().h(y)*(id==='W5'?(d==='u'||d==='d'?.62:.55):id==='W6'?.8:1),st=(ph|0)%2;shad(x,y,h*.2);const f=d==='u'?1:d==='d'?0:mv&&st===0?2:3;spr(IMG[id+'_'+f],x,y,h,{flip:d==='l',dy:mv&&st?h*.018:0,rot:mv&&(d==='u'||d==='d')?(st?.022:-.022):0})}
function draw(){
 cx.setTransform(dpr,0,0,dpr,0,0);cx.fillStyle='#05090b';cx.fillRect(0,0,cw,ch);if(!IMG[cur().bg||S.scene])return;
 if(SHOW&&IMG[SHOW]){const im=IMG[SHOW],a=Math.max(cw/W,ch/H),b=cw/ch<1.2?cw/W*1.25:a;if(b<a){cx.globalAlpha=.28;cx.drawImage(im,cw/2-W*a/2,ch/2-H*a/2,W*a,H*a);cx.globalAlpha=1}cx.drawImage(im,cw/2-W*b/2,b<a?Math.max(70,ch*.3-H*b/2):ch/2-H*b/2,W*b,H*b);return}
 if(BT)return drawBT();
 const sn=cur(),vw=cw/sc,vh=ch/sc,tx=Math.max(0,Math.min(W-vw,P.x-vw/2)),ty=Math.max(0,Math.min(H-vh,P.y-vh*.62));camx+=(tx-camx)*.12;camy+=(ty-camy)*.12;
 cx.save();cx.scale(sc,sc);cx.translate(-camx,-camy);cx.drawImage(IMG[cur().bg||S.scene],0,0,W,H);
 const A=[];
 for(const s of sn.sp){if(s.kind==='clue'&&spots().includes(s)){A.push([s.y,()=>s.bird?bird(s.x,s.y):paper(s.x,s.y)]);continue}if(s.paw&&spots().includes(s)){A.push([s.y,()=>pawp(s.x,s.y)]);continue}if(!s.img)continue;if(s.nohide&&S.sr[s.k])continue;if((s.k==='night')&&!S.done)continue;if(s.k==='camp'&&!S.fl.b4)continue;const used=S.sr[s.k]||(s.k==='gen'&&S.fl.gen);A.push([s.y,()=>{const h=sn.h(s.y)*s.s;/^C/.test(s.img)||shad(s.x,s.y-2,h*(s.img[0]==='Z'?.2:.5));spr(IMG[s.img],s.x,s.y,h,{a:used&&!s.kind?.55:1});if(s.img==='D1_7')glow(s.x,s.y-h*.45,h*2.6,'255,170,80',.5)}])}
 const hs=sn.h(P.y),gap=Math.max(7,hs*.075|0);[S.fl.su&&'W3',S.fl.ye&&'W4',S.fl.dog&&'W5',S.fl.tu&&'W6'].filter(Boolean).forEach((id,i)=>{const q=trail[Math.min(trail.length-1,(i+1)*gap)];if(q){const[a,b]=clampP(sn.poly,q.x+({W3:-1,W4:1,W5:2.1,W6:-2.2})[id]*hs*.3,q.y);A.push([b-.5-i,()=>man(id,a,b,q.d,P.mv,P.ph+i+1)])}});
 A.push([P.y,()=>man(S.g?'W2':'W1',P.x,P.y,P.d,P.mv,P.ph)]);
 for(const z of Zs)A.push([z.y,()=>{const h=sn.h(z.y)*1.02;shad(z.x,z.y,h*.2);spr(IMG[z.im],z.x,z.y,h,{rot:Math.sin(z.ph)*.05,flip:Math.sin(z.ph*.5)>0});glow(z.x,z.y-h*.9,h*.35,z.im==='Z2'?'255,110,40':'230,245,255',.4)}]);
 A.sort((a,b)=>a[0]-b[0]).forEach(a=>a[1]());
 if(sn.dark&&!S.fl.gen){cx.fillStyle='rgba(2,6,10,.55)';const g=cx.createRadialGradient(P.x,P.y-hs*.5,hs*.5,P.x,P.y-hs*.5,hs*2.6);g.addColorStop(0,'rgba(2,6,10,.05)');g.addColorStop(1,'rgba(2,6,10,.72)');cx.fillStyle=g;cx.fillRect(0,0,W,H)}
 if(S.scene==='S2'&&Math.sin(now*2.3)+Math.sin(now*7.1)>1.55){cx.fillStyle='rgba(2,6,10,.35)';cx.fillRect(0,0,W,H)}
 if(S.scene==='B4'){for(let i=0;i<4;i++){const x=((now*14*(i%2?1:-1)+i*420)%(W+700)+W+700)%(W+700)-350,g=cx.createRadialGradient(x,430+i*70,0,x,430+i*70,330);g.addColorStop(0,'rgba(190,175,180,.13)');g.addColorStop(1,'rgba(190,175,180,0)');cx.fillStyle=g;cx.fillRect(0,0,W,H)}}
 if(sn.night){cx.fillStyle=`rgba(6,12,34,${sn.night===1?.42:sn.night*.6})`;cx.fillRect(0,0,W,H);glow(P.x,P.y-hs*.4,hs*1.7,'150,170,190',.2)}
 if(!busy)for(const s of spots())mark(s.x,s.img?s.y-sn.h(s.y)*s.s*.5:s.y-20,s===near);
 cx.font='700 19px "Noto Sans TC",sans-serif';cx.textAlign='center';
 for(const e of sn.ex){const y=e.y-14+Math.sin(now*3)*3,shut=S.ep>1?!open1(e):e.gate&&clues()<2,t=shut?'？？？':e.t,w=cx.measureText(t).width+24;cx.fillStyle='rgba(9,17,20,.86)';rr(e.x-w/2,y-15,w,30,8);cx.fill();cx.fillStyle=shut||(e.gate||e.full)&&!full()?'#8fa3a8':'#ffc7ab';cx.fillText(t,e.x,y+7)}
 if(P.tx!=null){cx.strokeStyle='#ffb48a';cx.lineWidth=2;cx.beginPath();cx.ellipse(P.tx,P.ty,14,6,0,0,TAU);cx.stroke()}
 cx.restore();if(sn.rain)rain();vig();
}
const rr=(x,y,w,h,r)=>{cx.beginPath();cx.roundRect?cx.roundRect(x,y,w,h,r):cx.rect(x,y,w,h)};
function glow(x,y,r,c,a){const f=a*(.8+.2*Math.sin(now*6+x));const g=cx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${c},${f})`);g.addColorStop(1,`rgba(${c},0)`);cx.save();cx.globalCompositeOperation='lighter';cx.fillStyle=g;cx.fillRect(x-r,y-r,2*r,2*r);cx.restore()}
function mark(x,y,on){const p=(now*1.1)%1;cx.save();cx.strokeStyle=`rgba(255,176,120,${1-p})`;cx.lineWidth=3;cx.beginPath();cx.arc(x,y,9+p*17,0,TAU);cx.stroke();cx.fillStyle=on?'#ff6a3d':'#ffd9c2';cx.beginPath();cx.arc(x,y,on?9:6,0,TAU);cx.fill();cx.restore()}
function pawp(x,y){glow(x,y,46,'160,220,255',.45);cx.save();cx.translate(x,y);cx.fillStyle='#0d1518';[[0,3,8,6],[-9,-5,3.4,4.4],[-3,-9,3.4,4.6],[4,-9,3.4,4.6],[10,-5,3.4,4.4]].forEach(([a,b,c,d])=>{cx.beginPath();cx.ellipse(a,b*.7,c,d*.8,0,0,TAU);cx.fill()});cx.restore()}
function bird(x,y){glow(x,y-6,95,'110,230,255',.6);cx.save();cx.translate(x,y);cx.scale(1.25,1.25);cx.strokeStyle='#a8f2ff';cx.lineWidth=3.2;cx.lineJoin=cx.lineCap='round';cx.beginPath();cx.moveTo(26,-8);cx.lineTo(17,-12);cx.quadraticCurveTo(9,-16,5,-6);cx.quadraticCurveTo(-8,-2,-30,8);cx.quadraticCurveTo(-8,16,8,6);cx.quadraticCurveTo(18,0,17,-8);cx.moveTo(2,-4);cx.quadraticCurveTo(-6,-26,-24,-28);cx.quadraticCurveTo(-18,-12,-8,0);cx.stroke();cx.restore()}
function rain(){cx.strokeStyle='rgba(190,215,230,.28)';cx.lineWidth=1.3;cx.beginPath();for(let i=0;i<90;i++){const s=600+i%7*70,x=(i*137.5+now*40)%(cw+80)-40,y=(i*89+now*s)%(ch+60)-30;cx.moveTo(x,y);cx.lineTo(x-5,y+19)}cx.stroke()}
function paper(x,y){glow(x,y-6,70,'255,214,150',.5);cx.save();cx.translate(x,y);cx.rotate(-.18);cx.fillStyle='#efe2c4';cx.beginPath();[[-26,-14],[24,-16],[20,-6],[27,2],[21,12],[-24,14]].forEach((p,i)=>i?cx.lineTo(...p):cx.moveTo(...p));cx.fill();cx.strokeStyle='#8a6d4a';cx.lineWidth=2;cx.beginPath();cx.moveTo(-18,-6);cx.lineTo(8,-7);cx.moveTo(-18,2);cx.lineTo(12,1);cx.stroke();cx.restore()}
function vig(){const g=cx.createRadialGradient(cw/2,ch*.55,Math.min(cw,ch)*.35,cw/2,ch*.55,Math.max(cw,ch)*.72);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.55)');cx.fillStyle=g;cx.fillRect(0,0,cw,ch);if(S.hp===1&&!BT){cx.fillStyle=`rgba(200,20,20,${.07+.05*Math.sin(now*5)})`;cx.fillRect(0,0,cw,ch)}}
function drawBT(){
 const side=ch<560&&cw>ch,mx=side?cw*.23:cw/2,b=BT,av=side?ch-14:Math.min(ch,Math.max(170,($('qz').firstElementChild?$('qz').firstElementChild.getBoundingClientRect().top:ch)-$('stage').getBoundingClientRect().top)),im=IMG[b.im],sx=b.hurt>0?(Math.random()-.5)*20*b.hurt:0;
 const s2=Math.max(cw/W,ch/H)*1.12;cx.save();cx.translate(sx,0);cx.drawImage(IMG[cur().bg||S.scene],cw/2-W*s2/2,ch/2-H*s2*.55,W*s2,H*s2);cx.fillStyle='rgba(4,9,12,.5)';cx.fillRect(-20,0,cw+40,ch);
 const top=Math.max(64,$('hud').getBoundingClientRect().bottom-$('stage').getBoundingClientRect().top+48),room=av-top,h=room*(.82+b.p*1.5),y=top+h+Math.sin(now*3)*3;
 glow(mx,top+room*.35,room*(.7+b.p*.5),b.im==='Z4'?'255,190,60':b.im==='Z3'?'150,70,255':b.im==='Z2'?'255,80,30':'120,170,180',.33);
 let X=mx+Math.sin(now*1.7)*6,Y=y,H2=h;const PO=b.pop>0;if(PO){const e=1-b.pop,z=Math.max(h*2.3,ch*2),zy=ch*.42+z*.87,ez=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)},back=1-ez((e-.66)/.34);let k;
  if(b.side===2){k=ez((e-.32)/.1)*back;const q=Math.min(1,e/.17);Y=y-(1-q*q)*ch*1.7;if(e>.17&&e<.32){for(let i=-4;i<5;i++)glow(mx+i*h*(.05+(e-.17)*.9),y-h*.02,h*(.13+(e-.17)*.5),'185,195,195',(.32-e)*3)}}
  else{const q=1-(1-Math.min(1,e/.13))**3;k=back;Y+=b.side?0:(1-q)*ch*1.6;X+=b.side*(1-q)*cw*1.3}
  H2=h+(z-h)*k;Y+=(zy-y)*k;if(k>.6||b.side===2&&e>.17&&e<.27){X+=(Math.random()-.5)*16;Y+=(Math.random()-.5)*12}}
 const die=b.die?Math.max(0,1-b.die*1.6):1;spr(im,X,Y+(b.hit?-6:0),H2,{rot:Math.sin(now*2.1)*.03+(b.hit?.09:0)+(1-die)*.5,a:die});
 if(b.hit>0){cx.save();cx.globalAlpha=b.hit*2;cx.strokeStyle='#fff3e6';cx.lineWidth=5;const c=mx,d=top+room*.42;for(let i=0;i<7;i++){const a=i/7*TAU+.4,r=26+(.5-b.hit)*190;cx.beginPath();cx.moveTo(c+Math.cos(a)*r*.4,d+Math.sin(a)*r*.4);cx.lineTo(c+Math.cos(a)*r,d+Math.sin(a)*r);cx.stroke()}cx.restore()}
 if(b.hurt>0){cx.fillStyle=`rgba(210,20,20,${b.hurt*.7})`;cx.fillRect(-20,0,cw+40,ch)}
 cx.restore();
 if(b.pop>.3)return vig();
 const bw=Math.min(300,cw*(side?.36:.7)),x=mx-bw/2,yy=top-26;cx.font='900 17px "Noto Sans TC",sans-serif';cx.textAlign='center';cx.fillStyle='#ffd0b4';cx.fillText(b.nm,mx,yy);for(let i=0;i<b.mx;i++){cx.fillStyle=i<b.hp?'#ff5c5c':'#33444b';cx.fillRect(x+i*bw/b.mx+2,yy+7,bw/b.mx-4,8)}
 vig()}
let lt=0;function loop(t){const dt=Math.min(.05,(t-lt)/1000||0);lt=t;now+=dt;requestAnimationFrame(loop);if(!paused)step(dt);draw()}

/* ---------- 介面 ---------- */
const clues=()=>(S.fl.c1?1:0)+(S.fl.c2?1:0)+(S.fl.c3?1:0),clueN=()=>S.ep>1?3:2;
function pw(){if(!S.pw)S.pw=shuf(WORDS.filter(w=>!w.ph&&w.id.length<10&&w.id.length>5).map(w=>w.id)).slice(0,2);return S.pw}
const enough=()=>full();
function goal(){if(S.ep>1)return S.done?`第 ${S.ep} 集完成。`:EPS[S.ep].goal();const f=S.fl;if(S.done)return'第 1 集完成。可以守夜練習，或到登記桌看成果卡。';switch(S.scene){case'B1':return'搜一搜教室，再從前門到走廊。';case'S1':return f.s1?'可以搜書包和櫃子，再從樓梯口離開學校。':'小心！樓梯口有東西靠近。';case'B4':return clues()<2?`避難所在哪裡？${!f.c1&&!f.c2?'到超商和藥局找線索和物資':f.c1?'藥局還有一條線索':'超商還有一條線索'}。`:enough()?'線索和物資都齊了！往前走到體育館。':'知道體育館在哪了。再去超商和藥局，把物資收集滿。';case'B3':return!f.gen?'太暗了，看不到線索。先啟動發電機。':!f.c1?'燈亮了！地上有一張撕破的紙。':'搜刮食物、水和電池。倉庫裡還有更多。';case'S2':return f.c2?'搜尋急救包。後門有密碼鎖。':'地上有一張撕破的紙。也別忘了找急救包。';default:return''}}
function hud(){$('hp').innerHTML=[0,1,2].map(i=>`<i class="${i<S.hp?'':'x'}"></i>`).join('');$('hp').title='生命 '+S.hp;
 const nd=need();$('sup').innerHTML=Object.keys(SUP).filter(k=>S.ep<2||nd[k]).map(k=>`<span title="${SUP[k][0]}"><img src="${BASE}art/${SUP[k][1]}.webp" alt="${SUP[k][0]}">${S.done?S.sup[k]:`<b class="${S.sup[k]>=nd[k]?'full':''}">${S.sup[k]}</b><i class="need" style="font-style:normal">/${nd[k]}</i>`}</span>`).join('');
 $('clue').textContent=`線索 ${clues()}／${clueN()}`;$('clue').classList.toggle('hide',S.ep<2&&!S.fl.b4||!!S.done);$('medB').classList.toggle('hide',!(S.hp<3&&S.sup.m>0&&!busy));$('goal').textContent=!S.done&&!(S.ep<2&&S.scene==='B3'&&!S.fl.gen)&&waitClue()?`先把這裡調查完，線索才會出現。還有 ${todo().length} 個地方。`:goal();$('goal').classList.toggle('hide',busy);$('pad').classList.toggle('mut',busy)}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let tt=0;function toast(h,ms=1500){const t=$('toast');t.innerHTML=h;t.classList.remove('hide');clearTimeout(tt);tt=setTimeout(()=>t.classList.add('hide'),ms);return wait(ms*.75)}
async function gain(k,n=1){S.sup[k]=Math.min(9,S.sup[k]+n);AU.play('pick');hud();await toast(`<img src="${BASE}art/${SUP[k][1]}.webp" alt="">獲得 ${SUP[k][0]} ×${n}`)}
async function run(fn){if(busy)return;busy=true;P.tx=null;P.auto=null;near=null;$('act').classList.add('hide');hud();try{await fn()}catch(e){if(e instanceof Fail)await fail();else console.error(e)}BT=null;closeQ();closeD();busy=false;save();hud();mood()}
function clueCard(){if(S.ep>1)return modal(`<h2>找到的線索 ${clues()}／3</h2>${CLU[S.ep].map((t,i)=>`<p>${i+1}. ${S.fl['c'+(i+1)]?esc(typeof t==='function'?t():t):'還沒找到'}</p>`).join('')}<div class="st"><button class="btn" data-x>${clues()>2?'知道了':'繼續找'}</button></div>`);const f=S.fl,p=pw(),w=i=>f['c'+(i+1)]?`<b style="font-size:22px">${esc(p[i])}</b>　${esc(BY[p[i]].zh)}`:'還沒找到';
 return modal(`<h2>找到的線索 ${clues()}／2</h2><svg viewBox="0 0 300 170" role="img" aria-label="避難地圖" style="width:100%;max-height:34vh;display:block;margin:6px 0 10px"><rect x="1" y="1" width="298" height="168" rx="8" fill="none" stroke="#5d7279" stroke-dasharray="6 6"/><clipPath id="hl"><path d="M0 0H152L143 30L158 62L144 96L157 130L148 170H0Z"/></clipPath><clipPath id="hr"><path d="M156 0H300V170H152L161 130L148 96L162 62L147 30Z"/></clipPath>${[f.c1&&'hl',f.c2&&'hr'].filter(Boolean).map(c=>`<g clip-path="url(#${c})"><rect width="300" height="170" rx="8" fill="#efe2c4"/><path d="M0 128H215V60" fill="none" stroke="#c9b48c" stroke-width="22"/><path d="M20 128H215V84" fill="none" stroke="#b8402a" stroke-width="4" stroke-dasharray="9 7"/><g font-size="15" font-weight="700" fill="#4b3a26" text-anchor="middle"><rect x="38" y="72" width="60" height="36" rx="4" fill="#d6c39b"/><text x="68" y="95">超商</text><rect x="238" y="110" width="52" height="36" rx="4" fill="#d6c39b"/><text x="264" y="133">藥局</text><circle cx="215" cy="46" r="32" fill="none" stroke="#b8402a" stroke-width="5"/><text x="215" y="51">體育館</text></g></g>`).join('')}</svg><p>大門密碼的第 1 個字：${w(0)}</p><p>大門密碼的第 2 個字：${w(1)}</p><p>把密碼記起來，開門時要自己拼出來。</p><div class="st"><button class="btn" data-x>${clues()>1?'記住了':'繼續找'}</button></div>`)}
function mood(){AU.rain&&AU.rain(!!cur().rain&&!S.done);AU.bgm(BT?BT.bg||'fight':cur().mus||{B2:'safe',B4:'street'}[S.scene]||'suspense')}

/* ---------- 對話 ---------- */
function face(w,e=0){const im=w==='me'?(S.g?'C2':'C1'):POR[w],p=$('por');if(!im){p.style.visibility='hidden';return}const s=BASE+'art/'+im+'_'+e+'.webp';p.style.visibility='';if(p.dataset.w!==w){p.classList.remove('in');void p.offsetWidth;p.classList.add('in')}p.dataset.w=w;p.src=s}
const nm=w=>w==='me'?S.name:NAME[w];
const closeD=()=>{$('dlg').classList.add('hide');$('dbox').style.visibility=''};
function say(w,e,t){return new Promise(r=>{$('dlg').classList.remove('hide');face(w,e);const b=$('dbox');b.innerHTML=(nm(w)?`<span class="nm">${esc(nm(w))}</span>`:'')+`<p></p><span class="nx">點一下繼續 ▼</span>`;const p=b.querySelector('p'),A=[...t];let i=0,done=false;
 const iv=setInterval(()=>{p.textContent=A.slice(0,++i).join('');if(i>=A.length){clearInterval(iv);done=true}},24);
 const go=()=>{if(!done){clearInterval(iv);p.textContent=t;done=true;return}AU.play('tap');$('dlg').onclick=null;ADV=null;r()};$('dlg').onclick=go;ADV=go})}
let ADV=null;
function choose(w,e,t,ops){return new Promise(r=>{$('dlg').classList.remove('hide');face(w,e);ADV=null;$('dlg').onclick=null;$('dbox').innerHTML=(nm(w)?`<span class="nm">${esc(nm(w))}</span>`:'')+`<p>${esc(t)}</p><div class="ch">${ops.map((o,i)=>`<button class="btn ${i?'g':''}" data-i="${i}">${esc(o)}</button>`).join('')}</div>`;$('dbox').onclick=x=>{const b=x.target.closest('[data-i]');if(!b)return;$('dbox').onclick=null;AU.play('tap');r(+b.dataset.i)}})}
async function talk(L){for(const l of L){if(typeof l==='string')AU.play(l);else if(l.length===2&&l[0]==='q')await dq(l[1],l[1]);else await say(...l)}closeD()}
async function dq(k){const[id,en,a,d,zh]=DQ[k],who={d1:'radio',d2:'su',d3:'su',d4:'ye',d5:'ye',d6:'ye',d7:'lei',d8:'lei'}[k],e={d2:0,d3:3,d4:1,d5:0,d6:0,d7:3,d8:1}[k]||0;$('dlg').classList.remove('hide');face(who,e);$('dbox').innerHTML='';$('dbox').style.visibility='hidden';
 for(;;){const ok=await sheet({id,kind:'sen',en,a,d,zh,T:40,head:nm(who)});if(ok)break;if(S.hp<=0)throw new Fail}$('dbox').style.visibility=''}

/* ---------- 出題 ---------- */
let recent=[];
function pick(pool){const A=pool||ITEMS.map(w=>w.id),a=A.filter(i=>!recent.includes(i)),L=a.length?a:A;let b=null,m=1e9;for(const i of L){const s=S.w[i],v=(s?(s[0]-(s[2]?0:1.6))/(BY[i].pat?3:1):0)-(BY[i].pat?.35:0)+Math.random()*.9;if(v<m){m=v;b=i}}return b}
const same=(a,b)=>SAME.some(p=>p.includes(a)&&p.includes(b));
function make(kind,id){const w=BY[id],s=S.w[id]||(S.w[id]=[0,0,1,Math.random()*3|0]);
 if(w.pat){const q=w.s[s[3]++%w.s.length];return q.length>3?{id,kind:'sen',en:q[0],a:q[1],d:q[2],zh:q[3],T:45}:{id,kind:'order',show:q[0],ch:q[1],a:q[1].join(' '),T:75}}
 if(kind==='sen'){const q=w.s[s[3]++%w.s.length];return{id,kind,en:q[0],a:q[1],d:q[2],zh:q[3],T:40}}
 if(kind==='spell'){if(w.ph)return make('sen',id);const q=w.spx||w.s[w.sp];return{id,kind,en:q[0],a:w.id,zh:w.spx?q[2]:q[3],T:60}}
 const o=shuf(WORDS.filter(x=>x.id!==id&&!same(x.id,id)&&!!x.ph===!!w.ph)).slice(0,3);
 return kind==='en'?{id,kind,big:w.id,a:w.zh,d:o.map(x=>x.zh),T:25}:{id,kind:'zh',big:w.zh,a:w.id,d:o.map(x=>x.id),T:25}}
function rec(id,ok){const s=S.w[id]||(S.w[id]=[0,0,1,0]);s[0]++;if(ok)s[1]++;s[2]=ok?1:0;recent.push(id);recent.length>4&&recent.shift();if(MODE!=='night')S.log+=ok?1:0;
 if(ok){S.run++;S.mis=0;if(S.run>=5)S.easy=0;if(S.run%4===0&&S.hp<3&&S.hp>0){S.hp++;toast('連續答對 4 題，恢復一顆心！',1300)}}else{S.run=0;S.mis++;if(S.mis>=4)S.easy=1;S.hp--}
 AU.play(ok?'ok':'no');if(BT){if(ok){BT.hp--;BT.hit=.5;AU.play('hit')}else BT.hurt=.6}hud();save()}
const closeQ=()=>{$('qz').classList.add('hide');$('qz').innerHTML='';Q=null};
const LAB={sen:'選出最適合的答案',en:'選出中文意思',zh:'選出英文',spell:'拼出單字',match:'配對',order:'排出正確的句子'};
function sheet(q){return new Promise(res=>{const w=BY[q.id],el=$('qz');el.classList.remove('hide');
 const body=q.show?`<div class="qs">${esc(q.show)}</div>`:q.big?`<div class="qs big">${esc(q.big)}</div>`:`<div class="qs">${esc(q.en).replace(/___/g,'<u>&nbsp;</u>')}</div>`;
 el.innerHTML=`<div class="sh"><div class="tm"><i></i></div><div class="ty"><span>${LAB[q.kind]}</span><span>${esc(q.head||'')}</span></div>${body}<div id="qb"></div><div id="qx"></div></div>`;
 const bx=$('qb');const qT=q.T*(VER.easy?1.5:1);Q={T:qT,t:qT,bar:el.querySelector('.tm i'),over:false,timeout:()=>end(false,'時間到！')};
 function end(ok,m){if(Q.over)return;Q.over=true;KQ=null;rec(q.id,ok);
  const full=q.big||(q.show?q.a:fillS(q.en,q.a)),x=$('qx');if(q.en){const p=q.a.split(' ... ');el.querySelectorAll('.qs u').forEach((u,i)=>u.textContent=p.length>1?p[i]:q.a)}
  x.className='ex';x.innerHTML=`<p><b class="${ok?'ok':'no'}">${ok?rnd(['答對了！','漂亮！','命中！','清醒度 100%！']):(m||'答錯了')}</b>　<b>${esc(w.id)}</b>${w.pat?'':`　${esc(w.pos)} ${esc(w.zh)}`}</p>${q.show?`<p>${esc(q.a)}</p>`:''}${q.zh?`<p>${esc(q.zh)}</p>`:''}${w.pat?`<p style="color:var(--mut)">${esc(w.exp)}</p>`:''}<div class="rw">${w.pat?'':'<button class="btn g" id="qs">聽單字</button>'}${q.big?'':'<button class="btn g" id="qf">聽整句</button>'}<button class="btn" id="qn">繼續</button></div>`;
  if(!w.pat)$('qs').onclick=()=>VO.play('w:'+w.id,w.id.replace(/…|\.\.\./,''));if(!q.big)$('qf').onclick=()=>VO.play(full,full);$('qn').onclick=()=>{VO.stop();AU.play('tap');KQ=null;closeQ();res(ok)};KQ=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('qn').click()}};x.scrollIntoView({block:'end'})}
 if(q.kind==='spell')spell(q,bx,end);else if(q.kind==='order')order(q,bx,end);else{
  let d=q.d;if(S.easy)d=shuf(d).slice(0,2);const o=shuf([q.a,...d]);bx.className='op';bx.innerHTML=o.map((t,i)=>`<button data-i="${i}">${esc(t)}</button>`).join('');
  const ch=i=>{if(Q.over||!o[i])return;const ok=o[i]===q.a;[...bx.children].forEach((b,j)=>{b.disabled=true;b.className=o[j]===q.a?'ok':j===i?'no':'dim'});end(ok)};
  bx.onclick=e=>{const b=e.target.closest('[data-i]');b&&ch(+b.dataset.i)};KQ=e=>{const n='1234'.indexOf(e.key);if(n>=0&&e.key)ch(n)};
  const to=Q.timeout;Q.timeout=()=>{[...bx.children].forEach((b,j)=>{b.disabled=true;b.className=o[j]===q.a?'ok':'dim'});to()}}
})}
let KQ=null;
function spell(q,bx,end){const A=[...q.a],fix=A[0],rest=A.slice(1),ex=S.easy?[]:shuf([...'aeioutrnsl'].filter(c=>!A.includes(c))).slice(0,2),L=shuf([...rest,...ex]),used=[];
 bx.innerHTML=`<div class="sp">${A.map((c,i)=>`<span class="${i?'':'fx'}">${i?'':c}</span>`).join('')}</div><div class="ks">${L.map((c,i)=>`<button data-i="${i}">${c}</button>`).join('')}<button class="bk" data-b="1">退一格</button></div>`;
 const sp=bx.querySelectorAll('.sp span'),kb=bx.querySelectorAll('[data-i]');
 const upd=()=>{rest.forEach((_,i)=>sp[i+1].textContent=used[i]!=null?L[used[i]]:'');kb.forEach((b,i)=>b.disabled=used.includes(i));if(used.length===rest.length){const ok=fix+used.map(i=>L[i]).join('')===q.a;kb.forEach(b=>b.disabled=true);bx.querySelector('.bk').disabled=true;end(ok)}};
 const put=i=>{if(Q.over||used.includes(i)||used.length>=rest.length)return;used.push(i);AU.play('tap');upd()},bk=()=>{if(!Q.over){used.pop();upd()}};
 bx.onclick=e=>{const b=e.target.closest('button');if(!b)return;b.dataset.b?bk():put(+b.dataset.i)};
 KQ=e=>{if(e.key==='Backspace')return bk();const k=e.key.toLowerCase(),i=L.findIndex((c,j)=>c===k&&!used.includes(j));if(i>=0)put(i)}}
function order(q,bx,end){let L=shuf(q.ch);if(L.join()===q.ch.join())L=[...L.slice(1),L[0]];const used=[];
 bx.innerHTML=`<div class="od"></div><div class="ks os">${L.map((c,i)=>`<button data-i="${i}">${esc(c)}</button>`).join('')}<button class="bk" data-b="1">退一格</button></div>`;const out=bx.querySelector('.od'),kb=bx.querySelectorAll('[data-i]');
 const upd=()=>{out.textContent=used.map(i=>L[i]).join(' ');kb.forEach((b,i)=>b.disabled=used.includes(i));if(used.length===L.length){const ok=out.textContent===q.a;bx.querySelector('.bk').disabled=true;out.style.borderColor=ok?'var(--ok)':'var(--bad)';end(ok)}};
 bx.onclick=e=>{const b=e.target.closest('button');if(!b||Q.over)return;if(b.dataset.b)used.pop();else{if(used.includes(+b.dataset.i))return;used.push(+b.dataset.i);AU.play('tap')}upd()};KQ=e=>{if(e.key==='Backspace'){used.pop();upd()}}}
function match(ids,T=100){return new Promise(res=>{const el=$('qz');el.classList.remove('hide');const L=shuf(ids),R=shuf(ids);let a=null,left=ids.length,lock=false;
 el.innerHTML=`<div class="sh"><div class="tm"><i></i></div><div class="ty"><span>配對：先點英文，再點中文</span><span>發電機</span></div><div class="mt" id="qb">${L.map((x,i)=>`<button data-l="${esc(x)}">${esc(x)}</button><button data-r="${esc(R[i])}">${esc(BY[R[i]].zh)}</button>`).join('')}</div></div>`;
 const bx=$('qb'),fin=ok=>{Q.over=true;setTimeout(()=>{closeQ();res(ok)},600)};if(VER.easy)T=Math.round(T*1.4);Q={T,t:T,bar:el.querySelector('.tm i'),over:false,timeout:()=>{S.hp--;S.log+='0';AU.play('no');hud();fin(false)}};
 bx.onclick=e=>{const b=e.target.closest('button');if(!b||Q.over||lock||b.classList.contains('done'))return;if(b.dataset.l){bx.querySelectorAll('.sel').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');a=b;AU.play('tap');return}
  if(!a)return;const ok=a.dataset.l===b.dataset.r;rec(a.dataset.l,ok);if(ok){a.className=b.className='done';a=null;if(!--left)fin(true)}else{lock=true;const c=a;c.classList.add('bad');b.classList.add('bad');if(S.hp<=0)return fin(false);setTimeout(()=>{c.classList.remove('bad');b.classList.remove('bad');lock=false},500)}}})}
const KS=['zh','sen','en','sen'];let ki=0,MODE='';
const askOne=async(kind,pool,head)=>{const ok=await sheet({...make(kind,pick(pool)),head});if(S.hp<=0)throw new Fail;return ok};
// 突襲：喪屍從螢幕外直接撲到眼前
async function pounce(n){const im=Math.random()<.45?'Z2':'Z1';await battle(im,n,im==='Z2'?'突然衝出來的奔跑者':'突然出現的遊蕩者',null,true)}
// 翻找物資時的突襲：每集最多 2 次，安全的地方和最後一戰不會有
const ambush=()=>{const m=cur().mus||{B2:'safe'}[S.scene];if(S.done||S.fl.fin||S.fails>2||m==='safe'||S.scene[0]==='H'||S.scene==='B1'||S.ep===1&&!S.fl.b4||(S.amb||0)>1||now-(ambush.t||-99)<25||Math.random()>.3)return false;S.amb=(S.amb||0)+1;ambush.t=now;return true};
async function battle(im,n,nmz,pool,pop){if(pop==null)pop=im!=='Z4'&&Math.random()<.45;BT={pop:pop?1:0,side:rnd([-1,0,1,2,2]),im,mx:n,hp:n,p:0,hit:0,hurt:0,nm:nmz,bg:im==='Z3'||im==='Z4'||n>=5?'boss':'fight'};if(pop&&BT.side===2)setTimeout(()=>AU.play('scare'),330);AU.play(pop?BT.side===2?'land':'scare':'groan');if(pop)try{navigator.vibrate&&navigator.vibrate([90,40,160])}catch(e){}AU.bgm(BT.bg);closeD();hud();await wait(pop?1350:700);while(BT.hp>0){await askOne('sen',pool,`再答對 ${BT.hp} 題擊退`);if(BT.hp>0&&Math.random()<.4)AU.play('groan')}BT.die=.01;AU.play('win');await wait(650);BT=null;mood()}

/* ---------- 場景流程 ---------- */
function place(id,x,y,d='u'){if(S.ep>1&&S.ep<13&&!S.done&&!full())refill();S.scene=id;P.x=x;P.y=y;P.d=d;P.tx=null;P.auto=null;P.mv=0;armed=false;const h=SCN[id].h(y),dy=d==='u'?1:-1;trail=[];for(let i=0;i<60;i++){const[a,b]=clampP(SCN[id].poly,x-i*3.1,y+i*dy*1.2);trail.push({x:a,y:b,d})}Zs=[];P.amb=null;camx=Math.max(0,Math.min(W-cw/sc,x-cw/sc/2));camy=Math.max(0,Math.min(H-ch/sc,y-ch/sc*.62));mood()}
async function fade(fn){const v=$('app');v.style.transition='opacity .25s';v.style.opacity=0;await wait(260);await fn();v.style.opacity=1;await wait(200)}
async function leave(e){if(S.ep>1)return epLeave(e);
 if(S.scene==='B1'&&!(S.sr.b1a&&S.sr.b1b)){await talk([['su',0,'急什麼？教室裡還有東西沒搜。發亮的地方都去看看。']]);[P.x,P.y]=[730,440];return}
 if(S.scene==='S1'&&e.to==='B4'&&!S.fl.s1)return;
 if(e.gate)return gate();
 AU.play('door');if((e.to==='B3'||e.to==='S2')&&!enough())for(const k in S.sup){const L=SCN[e.to].sp.filter(s=>s.g===k);if(S.sup[k]<need()[k]&&L.every(s=>S.sr[s.k]))L.forEach(s=>delete S.sr[s.k])}
 const from=S.scene;await fade(()=>{const p=e.sp||SCN[e.to].in;place(e.to,p[0],p[1],e.sp&&e.to!=='B3'&&e.to!=='S2'?'d':'u')});await enter(from)}
async function enter(from){hud();const f=S.fl;
 if(S.scene==='S1'&&!f.s1){if(!f.s1a){await talk([['su',2,'別出聲……樓梯口有一隻。'],['me',2,'牠看到我們了！'],['su',0,'答對，箭就會射出去。答錯或拖太久，牠就會咬過來。']]);f.s1a=1}
  Zs=[{im:'Z1',x:800,y:350,v:.42,ph:0,go:async()=>{await battle('Z1',4,'遊蕩者',null,false);f.s1=1;await talk([['me',1,'等等，你剛剛是不是抖了一下？'],['q','d3'],['me',1,'好啦，我相信你。'],['su',0,'……閉嘴。牆邊的書包和櫃子搜一搜，樓梯口出去就是街上。']])}}]}
 if(S.scene==='B4'){if(!f.b4){await talk([[null,0,'街上起了濃霧。紅綠燈還在閃，卻一個人都沒有。'],'groan',['ye',2,'救命！誰來幫幫我！'],['su',3,'騎樓那邊！']]);await battle('Z1',3,'遊蕩者');f.ye=1;
   await talk([['ye',1,'謝謝你們！我是葉晴，護理科的。咦，你的手受傷了。'],['q','d4'],['ye',0,'我觀察牠們很久了。這個病毒不會讓人死掉，它是把「語言」吃掉。'],['q','d5'],['ye',0,'所以只要一直用英文思考，大腦就不會被病毒佔領。'],['me',1,'原來背單字，就是在打疫苗……'],['me',0,'所以避難所到底在哪裡？'],['su',0,'沒有人知道。我只聽說，他們不收空手的人。左邊有超商，右邊有藥局，先去找線索和物資。'],[null,0,'你們在騎樓下點起一盞提燈。這裡是你們的臨時據點，倒下時會回到這裡。']]);f.b4=1;S.cp='B4';S.hp=3}
  else if(from==='B3'||from==='S2'){const q=Math.random();if(q<.4)P.amb=.6+Math.random()*1.6;else if(q<.75)Zs=[{im:Math.random()<.35?'Z2':'Z1',x:677,y:410,v:.3,ph:0,go(){return battle(this.im,2,this.im==='Z2'?'奔跑者':'遊蕩者',null,false)}}]}}
 if(S.scene==='B2'&&!S.done)await arrive();
 if(S.scene==='B3'&&!f.b3){f.b3=1;await talk([['su',0,'停電了。腳步輕一點。'],['ye',0,'收銀台後面有一台發電機，先讓燈亮起來吧。']])}
 if(S.scene==='S2'&&!f.s2){await talk([['ye',1,'這裡是我的主場。不過藥不能亂拿。'],['q','d6'],['ye',1,'沒過期！紙箱和藥櫃都搜一搜吧。']]);f.s2=1}
 save()}
async function use(s){return run(async()=>{const w=waitClue();await use1(s);await reveal(w)})}
async function use1(s){
 if(s.full&&!full()){return talk([['su',0,`還不行。物資不夠撐到天亮：${Object.keys(need()).filter(k=>S.sup[k]<need()[k]).map(k=>`${SUP[k][0]}還差 ${need()[k]-S.sup[k]}`).join('、')}。`]])}
 if(s.fn)return s.fn();
 if(S.ep>1&&s.kind==='clue')return epClue(s);
 if(s.kind==='gen'){await talk([['ye',0,'把電線接對，燈就會亮。英文和中文要配成一對。']]);const ids=[];while(ids.length<5){const i=pick(WORDS.map(w=>w.id).filter(x=>!ids.includes(x)&&!ids.some(y=>same(x,y))));ids.push(i)}const ok=await match(ids);if(S.hp<=0)throw new Fail;if(ok){S.fl.gen=1;AU.play('win');await gain('b')}else await toast('線接錯了，再試一次。');return}
 if(s.kind==='ware'){const c=await choose('su',0,'倉庫裡物資最多，但裡面有聲音，是跑得很快的那種。要進去嗎？',['進去拼一把','先不要']);closeD();if(c)return;AU.play('door');S.fl.t_ware=1;await battle('Z2',3,'奔跑者');S.sr.ware=1;await gain('f',2);await gain('w',2);return}
 if(s.kind==='iron'){await talk([['ye',0,'後門用密碼鎖住了。裡面應該有更多急救包。拼對單字就能打開。']]);S.fl.t_iron=1;if(await askOne('spell',WORDS.filter(w=>!w.ph).map(w=>w.id),'密碼鎖')){S.sr.iron=1;AU.play('door');await gain('m',2)}else await toast('密碼錯誤，換一題再試試。');return}
 if(s.kind==='clue'){await talk([['me',0,s.k==='c1'?'這張紙被撕成一半……好像是地圖。答對上面的題目，應該就看得懂。':'又是撕破的紙，邊邊寫著英文。']]);if(!await askOne(['sen','zh'][Math.random()*2|0],null,'撕破的紙'))return toast('字跡太模糊了，再看一次吧。');S.fl[s.k]=1;AU.play('win');save();hud();await clueCard();
  if(clues()>1)await talk([['ye',1,'兩半拼起來了！避難所就在霧的後面，是體育館！'],['su',0,enough()?'物資也夠了。回街上，往前走。':'先把物資收集滿，他們不收空手的人。']]);else await talk([['su',0,s.k==='c1'?'只有一半。另一半可能在藥局。':'只有一半。另一半可能在超商。']]);return}
 if(s.kind==='camp'){const c=await choose(null,0,'提燈旁很安全。複習 3 題，就能把生命補滿。',['開始複習','離開']);closeD();if(c)return;const bad=WORDS.filter(w=>S.w[w.id]&&!S.w[w.id][2]).map(w=>w.id);S.hp=Math.max(S.hp,1)+3;for(let i=0;i<3;i++)await sheet({...make(KS[ki++%4],pick(bad.length>2?bad:null)),head:`複習 ${i+1}／3`});S.hp=3;await toast('休息好了，生命補滿！');return}
 if(s.kind==='card')return showEnd();
 if(s.kind==='night')return night();
 if(s.g&&ambush()){AU.play('door');await wait(350);await pounce(2);await talk([['me',2,rnd(['嚇死我了……牠躲在裡面！','我的心臟差點停掉……','下次先敲一敲再打開。'])]])}
 S.sr[s.k]=1;const ok=await askOne(KS[ki++%4],null,s.t);if(ok){const n=S.run>0&&S.run%3===0?2:1;if(n>1)await toast(`連續答對 ${S.run} 題，物資加倍！`,1100);await gain(s.g,n)}else await toast('手滑了，什麼都沒拿到。');cleared(1);if(S.ep>1&&!full())refill()}
async function gate(){
 [P.x,P.y]=[677,455];P.d='u';
 if(clues()<2)return talk([['su',0,'霧太濃了，看不到路。不知道避難所在哪裡就往前衝，等於送死。'],['ye',0,`${!S.fl.c1&&!S.fl.c2?'先去超商和藥局':S.fl.c1?'藥局還沒找過，先去那裡':'超商還沒找過，先去那裡'}找線索吧。`]]);
 if(!enough()){const m=Object.keys(need()).filter(k=>S.sup[k]<need()[k]).map(k=>`${SUP[k][0]}還差 ${need()[k]-S.sup[k]}`).join('、');return talk([['su',0,`物資不夠，體育館不會讓我們進去。${m}。`]])}
 const f=S.fl;const c=await choose('su',0,f.z2?'只差最後一段路了。再衝一次？':'體育館就在霧的後面。準備好了嗎？',['衝！','再準備一下']);closeD();if(c)return;S.hp=3;hud();
 if(!f.z2){await talk(['groan',['ye',2,'霧裡有東西……牠跑得好快！']]);await battle('Z2',5,'奔跑者');f.z2=1;save()}
 const bad=WORDS.filter(w=>S.w[w.id]&&S.w[w.id][1]<S.w[w.id][0]).map(w=>w.id);
 if(bad.length&&!f.z3){S.hp=Math.min(3,S.hp+1);await talk([[null,0,'紫色的光從霧裡亮起。你之前答錯的單字，變成了怪物。'],['su',3,'變異種！牠會拿你答錯過的題目來攻擊！']]);await battle('Z3',Math.min(4,Math.max(2,bad.length)),'變異喪屍',bad);f.z3=1;save()}
 S.hp=Math.min(3,S.hp+1);hud();await talk([[null,0,'體育館的鐵門就在眼前，門上的密碼鎖亮著。'],['ye',2,'快！把線索上的兩個單字拼出來，門才會開！']]);
 f.lk=f.lk||0;while(f.lk<2)if(await askOne('spell',[pw()[f.lk]],`大門密碼 ${f.lk+1}／2`))f.lk++;
 AU.play('door');await fade(()=>place('B2',...SCN.B2.in,'u'));hud();save();await arrive()}
async function arrive(){
 await talk([['lei',3,'站住！把手舉起來！'],['q','d7'],['lei',1,'……能說話，是活人。進來吧。'],['ye',1,'太好了，我們得救了！'],['me',1,'安全了……終於安全了。'],['q','d8'],['me',1,'疫苗？真的有疫苗！'],['su',0,'（小聲）他在說謊。你看，他的手在抖。'],[null,0,'半夜，大家都睡了。你脖子上的無線電，突然自己亮了。'],'noise',['radio',0,"Don't trust... the..."],'noise',[null,0,'是一個女人的聲音。最後一個字，被雜音蓋掉了。'],[null,0,'你抬起頭。雷隊長站在黑暗裡，正看著你的無線電。'],[null,0,'第 1 集　完']]);
 S.cp='B2';finish()}
async function fail(){closeQ();closeD();const z=BT;BT=null;AU.play('groan');AU.bgm('');
 if(MODE==='night')return;
 S.fails++;if(S.fails%2===0)S.easy=1;const bad=WORDS.filter(w=>S.w[w.id]&&!S.w[w.id][2]).slice(0,6);if(!S.fl.fin&&S.fails<3)for(const k in S.sup)S.sup[k]=Math.max(0,S.sup[k]-1);
 for(const s of Object.values(SCN).flatMap(x=>x.sp))if(s.g&&S.fails<3)delete S.sr[s.k];if(!S.fl.dawn)delete S.fl.n1;if(!S.fl.a2&&S.sr.a20&&S.sr.a21&&S.sr.a22)delete S.sr.a21;if(S.cp==='B1')S.sr={};
 await modal(`<img src="${BASE}art/K2.webp" alt="" style="width:calc(100% + 44px);margin:-22px -22px 12px;max-height:34vh;object-fit:cover;border-radius:16px 16px 0 0;display:block"><h2>你被包圍了！</h2><p>夥伴拼命把你拖回${S.ep>1?'安全的地方':S.cp==='B1'?'教室':'騎樓的臨時據點'}。${S.fl.fin||S.fails>2?'物資都還在，深呼吸，再試一次。':'每種物資掉了 1 個，重新收集再出發吧。'}</p>${bad.length?`<p><b>先記住這些字：</b><br>${bad.map(w=>`${esc(w.id)}　${esc(w.zh)}`).join('<br>')}</p>`:''}<div class="st"><button class="btn" data-x>站起來</button></div>`);
 S.hp=3;const c=S.cp;await fade(()=>S.ep>1?place(...EPS[S.ep].at,'d'):place(c,...(c==='B4'?[672,690]:SCN[c].in),'d'))}
async function night(){MODE='night';const c=await choose(null,0,'守夜練習：10 題，喪屍會一直來。答錯 3 題就結束。不會影響成果卡的分數。',['開始守夜','離開']);closeD();if(c){MODE='';return}
 S.hp=3;hud();let n=0;try{for(let k=0;k<5;k++){const im=['Z1','Z2','Z1','Z3','Z2'][k];BT={im,mx:2,hp:2,p:0,hit:0,hurt:0,nm:{Z1:'遊蕩者',Z2:'奔跑者',Z3:'變異喪屍'}[im]};AU.bgm(k>2?'boss':'fight');AU.play('groan');await wait(500);while(BT.hp>0){if(await askOne(['sen','sen','spell'][(n+k)%3],null,`守夜 ${n}／10`))n++}BT.die=.01;await wait(500)}}catch(e){if(!(e instanceof Fail))throw e}
 BT=null;MODE='';S.hp=3;S.best=Math.max(S.best,n);closeQ();mood();await modal(`<h2>${n>=10?'天亮了，全員平安！':'防線被突破了'}</h2><p>這次守住 ${n} 題，最高紀錄 ${S.best} 題。</p><div class="st"><button class="btn" data-x>回到體育館</button></div>`)}

/* ---------- 成果卡 ---------- */
const stamp=()=>{const d=new Date,p=n=>String(n).padStart(2,'0');return`${d.getFullYear()}/${p(d.getMonth()+1)}/${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`};
function vcode(...a){const s='零號·L5·'+a.join('|')+'·dawn';let h=2166136261,k=5381;for(const c of s){const n=c.codePointAt(0);h=Math.imul(h^n,16777619)>>>0;k=(Math.imul(k,33)^n)>>>0}const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let o='';for(let i=0;i<3;i++)o+=A[(h>>>(i*5+3))&31]+A[(k>>>(i*5+2))&31];return o}
// QR code 內容：DAWN1|姓名|分數|答對|總題數|退回|完成時間|秒數|最後仍答錯的字|簽章
// QR code 內容：DAWN2|版本|部|姓名|分數|答對|總題數|退回|完成時間|秒數|還不熟的字|簽章
const sign=a=>vcode('qr',...a)+vcode(...a,'qr2');
function qrSVG(d,p){const a=[VER.id,VER.part,S.name.replace(/\|/g,' '),p,d.ok,d.all,d.fails,d.d,d.t,d.bad.slice(0,40).join('.')];qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8'];const q=qrcode(0,'M');q.addData(['DAWN2',...a,sign(a)].join('|'),'Byte');q.make();const n=q.getModuleCount();let s='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x)){let w=1;while(x+w<n&&q.isDark(y,x+w))w++;s+=`M${x} ${y}h${w}v1h-${w}z`;x+=w-1}return`<svg viewBox="-3 -3 ${n+6} ${n+6}" shape-rendering="crispEdges" role="img" aria-label="成績 QR code"><rect x="-3" y="-3" width="${n+6}" height="${n+6}" fill="#fff"/><path d="${s}" fill="#000"/></svg>`}
const rank=p=>p>=90?'零號曙光':p>=75?'末日先鋒':p>=60?'暗夜行者':'倖存見習生';
const pct=r=>Math.round(100*r.ok/r.all),mmss=t=>`${Math.floor(t/60)} 分 ${t%60} 秒`;
function showEnd(){const e=$('end'),n=doneN(),all=n>=4;AU.bgm('safe');if(AU.rain)AU.rain(false);
 const rows=[1,2,3,4].map(i=>{const r=S.res[i],b=S.base&&i<=S.base.n;return`<span>第 ${i+OFF} 集　${EPT[i+OFF-1]}</span><b>${r?`${pct(r)} 分（${r.ok}／${r.all}）`:b?'已完成':'還沒玩'}</b>`}).join('');
 const re=[1,2,3,4].filter(i=>S.res[i]).map(i=>`<button class="btn g" data-re="${i}">重玩第 ${i+OFF} 集</button>`).join(''),nx=VER.lock&&VER.part<3?['','第二','第三'][VER.part]:'';
 if(all){const d=total(),p=pct(d),bad=d.bad.map(i=>ITEMS[i].id);
  e.innerHTML=`<div id="card"><div class="wm">${Array(40).fill(`<span>${esc(S.name)} ${d.d}</span>`).join('')}</div><div style="font-weight:700">末日黎明　${PT[VER.part]}（${VER.name}）</div><div class="qr"><div><div class="rk">${rank(p)}</div><div class="sc">${p}<small> 分</small></div></div>${qrSVG(d,p)}</div>
 <div class="kv"><span>姓名</span><b>${esc(S.name)}</b><span>答對／總題數</span><b>${d.ok}／${d.all}</b><span>退回據點</span><b>${d.fails} 次</b>${d.t?`<span>遊玩時間</span><b>${mmss(d.t)}</b>`:''}<span>完成時間</span><b>${d.d}</b>${rows}</div>
 <div style="font-weight:700;font-size:14px;margin-top:8px">還不熟的字</div><div class="wd">${bad.length?bad.slice(0,18).map(w=>`<span class="n">${esc(w)}</span>`).join('')+(bad.length>18?`<span class="n">還有 ${bad.length-18} 個</span>`:''):'<span>全部都熟了！</span>'}</div>
 <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px"><span style="font-size:14px;color:var(--mut)">存檔密碼</span><span class="cd">${shortCode()}</span></div></div>
 <div class="f" style="padding:0 16px 30px"><p style="margin:0;text-align:center">截圖上面整張卡片，就可以交作業。右上角的 QR code 一定要拍到。</p><p style="margin:0;text-align:center;color:var(--mut)">重玩可以提高分數，每一集都保留最高分。</p>${nx?`<p style="margin:0;text-align:center;color:#ffd0b4;font-weight:700">存檔密碼請留著（截圖就有）。${nx}次段考複習時，要用它打開${nx}部。</p>`:''}<button class="btn" data-n="1">守夜練習（不影響分數）</button>${re}</div>`}
 else{const r=S.done&&S.done.all?S.done:S.res[S.ep-OFF],x=n+1;
  e.innerHTML=`<div id="card"><div style="font-weight:700">第 ${S.ep} 集　${EPT[S.ep-1]}</div><div class="rk">本集小結</div>${r?`<div class="sc">${pct(r)}<small> 分</small></div>`:''}<div class="kv">${r?`<span>答對／總題數</span><b>${r.ok}／${r.all}</b><span>退回據點</span><b>${r.fails} 次</b>`:''}${rows}</div>
 ${r&&r.bad.length?`<div style="font-weight:700;font-size:14px;margin-top:8px">還不熟的字，下一集會再出現</div><div class="wd">${r.bad.slice(0,18).map(i=>`<span class="n">${esc(ITEMS[i].id)}</span>`).join('')}</div>`:''}
 <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px"><span style="font-size:14px;color:var(--mut)">存檔密碼（換手機用）</span><span class="cd">${n?shortCode():''}</span></div></div>
 <div class="f" style="padding:0 16px 30px"><p style="margin:0;text-align:center;font-weight:700;color:#ffd0b4">還不用截圖。玩完第 ${4+OFF} 集，才會出現要交的成果卡。</p><button class="btn" data-re="${x}">前往第 ${x+OFF} 集：${EPT[x+OFF-1]}</button>${re}</div>`}
 e.style.padding='0 14px';e.classList.remove('hide');e.scrollTop=0;const nb=e.querySelector('[data-n]');if(nb)nb.onclick=async()=>{e.classList.add('hide');await run(night);showEnd()};e.querySelectorAll('[data-re]').forEach(b=>b.onclick=()=>startEp(+b.dataset.re))}

/* ---------- 選單 ---------- */
function modal(h){return new Promise(r=>{paused=true;const m=$('md');m.innerHTML=`<div class="md"><div class="c">${h}</div></div>`;const x=v=>{m.innerHTML='';paused=false;r(v)};m.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>x(b.dataset.x))})}
async function menu(){const v=await modal(`<h2>選單</h2><div class="st"><button class="btn" data-x="">繼續遊戲</button><button class="btn g" data-x="s">聲音：${AU.on?'開':'關'}</button>${APP()?'':'<button class="btn g" data-x="f">全螢幕</button>'}<button class="btn g" data-x="h">怎麼玩</button><button class="btn g" data-x="c">存檔密碼（換裝置用）</button><button class="btn g" data-x="t">回到標題</button></div>`);
 if(v==='s'){AU.toggle();menu()}if(v==='h')help();if(v==='f')fsBtn();if(v==='t'){save();location.reload()}
 if(v==='c'){save();await modal(doneN()?`<h2>存檔密碼</h2><p style="font-size:30px;font-weight:900;letter-spacing:.06em;text-align:center;margin:14px 0">${shortCode()}</p><p>截圖或抄下來。換手機時，在封面按「我有存檔密碼」，輸入<b>一樣的姓名</b>和這 10 碼，就會從第 ${Math.min(4,doneN()+1)+OFF} 集開始。</p><div class="st"><button class="btn" data-x>知道了</button></div>`:'<h2>存檔密碼</h2><p>玩完一集，就會有 10 碼的存檔密碼。同一支手機的進度會自動保留，不用輸入。</p><div class="st"><button class="btn" data-x>知道了</button></div>')}}
const help=()=>modal(`<h2>怎麼玩</h2><p>推右下角的圓形搖桿走路，也可以直接點地板。用電腦的話，鍵盤方向鍵也能走。發亮的圓圈可以調查，答對就拿到物資。</p><p>遇到喪屍要在時間內答題。答對射出一箭，答錯扣一顆心。三顆心都沒了，會退回據點。</p><p>沒有人知道避難所在哪裡。到各個地方找齊線索，再把畫面上方的物資集滿，才能前進。急救包也可以用來補一顆心。</p><div class="st"><button class="btn" data-x>知道了</button></div>`);

/* ---------- 三個遊戲：第二、三部要「上一部的存檔密碼」加「老師的開放密碼」 ---------- */
const pkey=p=>p>1?VER.root+'_p'+p:VER.root,lsG=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const sha=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('dawn-gate·'+s)))].map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,24);
const handoff=()=>lsG(pkey(VER.part)+'_open'),locked=()=>!!(VER.lock&&VER.lock[VER.part])&&!handoff()&&!load();
const prevDone=()=>{const o=lsG(pkey(VER.part-1));if(!o||!o.name)return null;let n=o.base?o.base.n:0;while(o.res&&o.res[n+1])n++;return n>=4?o:null};
function gateUI(){const f=$('gate'),L=VER.lock[VER.part],pn=['','第一部','第二部'][VER.part-1],d=prevDone();$('playf').classList.add('hide');f.classList.remove('hide');
 f.innerHTML=`<p style="margin:0;text-align:center;font-weight:700;color:#ffd0b4">${['','第二','第三'][VER.part-1]}次段考複習，要先解鎖</p><input id="g1" maxlength="14" placeholder="班級座號＋姓名（和${pn}一樣）" autocomplete="off" aria-label="班級座號和姓名">${d?`<p style="margin:0;text-align:center">這支手機已經玩完${pn}，不用再輸入密碼。</p>`:''}<input id="g2" class="${d?'hide':''}" maxlength="12" placeholder="${pn}成果卡上的存檔密碼（10 碼）" autocapitalize="characters" autocomplete="off" aria-label="${pn}的存檔密碼"><input id="g3" maxlength="16" placeholder="老師公布的開放密碼" autocapitalize="characters" autocomplete="off" aria-label="老師公布的開放密碼"><p id="ge" role="alert" style="margin:0;color:#ff9d9d;text-align:center"></p><button class="btn" id="gb">解鎖</button><div style="display:flex;justify-content:center"><button class="lk" id="gl">我玩過這一部，換手機了</button></div>`;
 if(d)$('g1').value=d.name;$('gl').onclick=()=>$('ldB').click();
 $('g1').oninput=()=>{if(d)$('g2').classList.toggle('hide',nkey($('g1').value)===nkey(d.name))};
 $('gb').onclick=async()=>{const n=$('g1').value.trim(),t=$('g3').value.toUpperCase().normalize('NFKC').replace(/[^A-Z0-9]/g,''),E=m=>{$('ge').textContent=m};if(!n)return E('請先填班級座號和姓名。');const h=await sha(t),h2=await sha($('g2').value.toUpperCase().normalize('NFKC').replace(/[^A-Z0-9]/g,''));
  if(h===VER.lock.t||h2===VER.lock.t)return open2(n,{g:0,ch:{}});
  const same=d&&nkey(d.name)===nkey(n),c=same?{g:d.g,ch:d.ch,base:{n:4}}:readCode(n,$('g2').value,VER.part-1);
  if(!c)return E(`姓名和存檔密碼對不起來。請看${pn}成果卡的截圖，姓名和 10 碼都要一樣。`);if(c.base.n<4)return E(`${pn}還沒玩完。先把${pn}的 4 集玩完，再用成果卡上的密碼。`);
  if(h!==L)return E('開放密碼不對。老師還沒公布的話，請再等一下。');open2(n,c)};
 function open2(n,c){try{localStorage.setItem(pkey(VER.part)+'_open',JSON.stringify({name:n,g:c.g,ch0:c.ch||{}}))}catch(e){}f.classList.add('hide');$('playf').classList.remove('hide');AU.play('win');titleUI()}}
/* ---------- 全螢幕 ---------- */
const DE=document.documentElement,FS=DE.requestFullscreen||DE.webkitRequestFullscreen,IPH=/iPhone|iPod/.test(navigator.userAgent),APP=()=>navigator.standalone||matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches,isFS=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
function goFS(){try{const p=!IPH&&FS&&!isFS()&&FS.call(DE,{navigationUI:'hide'});if(p&&p.then)p.then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{}),()=>{})}catch(e){}}
function fsBtn(){if(IPH||!FS)return modal('<h2>iPhone 全螢幕玩法</h2><p>iPhone 的瀏覽器不能直接切全螢幕，請改從主畫面打開：</p><p>1. 用 Safari 打開這個網頁。<br>2. 按「分享」（方框加向上箭頭，有時收在「⋯」裡）。<br>3. 往下滑，選「加入主畫面」。<br>4. 回到手機桌面，點「末日黎明」的圖示。</p><p><b>請在開始玩之前先加好。</b>從圖示打開是新的進度，已經玩到一半的話，請先到選單複製存檔密碼。</p><div class="st"><button class="btn" data-x>知道了</button></div>');
 if(isFS()){(document.exitFullscreen||document.webkitExitFullscreen).call(document)}else goFS()}
if(APP())$('fsB').classList.add('hide');$('fsB').onclick=fsBtn;

/* ---------- 開始 ---------- */
async function begin(){if(matchMedia('(pointer:coarse)').matches&&!APP())goFS();$('title').classList.add('hide');AU.init();size();$('end').classList.add('hide');place(S.scene,...SCN[S.scene].in,'d');hud();busy=false;if(S.done||doneN()>=4&&!S.fl.in&&S.ep===4+OFF&&S.base)return showEnd();
 if(S.ep>1)return run(async()=>{if(!S.fl.in){S.fl.in=1;await toast(`第 ${S.ep} 集　${EPS[S.ep].t}`,1700);await EPS[S.ep].intro()}});
 run(async()=>{if(!S.fl.in){await help();await talk([[null,0,'星期五，最後一節課。教室前面的廣播喇叭，突然發出刺耳的雜音。'],'noise',[null,0,'雜音停下來以後，全班都安靜了。太安靜了。'],['me',0,'欸，你們怎麼都不講話？'],[null,0,'隔壁的同學張開嘴巴，卻只發出「啊……啊……」的聲音。他的眼睛慢慢變成白色。'],'groan',['me',2,'不會吧……不要靠過來！'],[null,0,'桌椅翻倒，你躲到講桌後面。等你再探出頭，教室裡只剩你一個人。'],'noise',[null,0,'脖子上那台舊無線電，突然亮了。'],['q','d1'],['me',0,'避難所……是英文。我聽得懂，而且腦袋好像突然清醒了。'],['su',0,'喂。你躲在那裡，是打算等牠們來點名嗎？'],['me',2,'哇啊！'],['q','d2'],['su',0,'我是弓箭社的蘇曜。記住，牠們聽不懂人話。能用英文回答的，才是活人。'],['me',3,'所以……英文不好會死？'],['su',1,'會。恭喜你，單字終於派上用場了。'],['su',0,'避難所在哪，我也不知道。校內的出口都封死了，只能從樓梯口上街找。先搜一搜教室。']]);S.fl.in=1;S.fl.su=1}
  else await enter()})}
function titleUI(){$('pt').textContent=PT[VER.part];if(locked())gateUI();const ho=handoff();if(ho)$('nm').value=ho.name;
 const o=load();let g=0;if(o){$('cont').classList.remove('hide');$('cont').textContent=`繼續：${o.name}（第 ${o.ep||1} 集　${SCN[o.scene].n}）`;$('nm').value=o.name}
 $('hero').onclick=e=>{const b=e.target.closest('button');if(!b)return;g=+b.dataset.g;document.querySelectorAll('#hero button').forEach(x=>x.classList.toggle('on',x===b))};
 $('cont').onclick=()=>{S={...fresh(),...o};begin()};
 $('go').onclick=async()=>{const n=$('nm').value.trim();if(!n){$('nm').focus();$('nm').placeholder='請先填班級座號和姓名';return}if(o&&(await modal('<h2>要重新開始嗎？</h2><p>這台裝置上有一份進度，重新開始就會蓋掉它。</p><div class="st"><button class="btn" data-x="1">重新開始</button><button class="btn g" data-x="">取消</button></div>'))!=='1')return;S=fresh();S.name=n;S.g=g;const h=handoff();if(h&&nkey(h.name)===nkey(n))S.ch0=h.ch0;save();if(OFF)startEp(1);else begin()};
 $('ldB').onclick=()=>{modal('<h2>用存檔密碼繼續</h2><div class="f" style="width:100%"><input id="cn" maxlength="14" placeholder="班級座號＋姓名（要和之前一樣）" aria-label="班級座號和姓名"><input id="cd2" maxlength="12" placeholder="10 碼，例如 K7M2P-9XQ4T" autocapitalize="characters" autocomplete="off" aria-label="存檔密碼"></div><p id="cde" style="color:var(--bad);margin:6px 0 0"></p><div class="st"><button class="btn" id="cgo">讀取進度</button><button class="btn g" data-x>取消</button></div>');$('cn').value=$('nm').value;$('cgo').onclick=()=>{const n=$('cn').value.trim();const c=readCode(n,$('cd2').value);if(!c){$('cde').textContent='姓名和密碼對不起來。請檢查姓名是不是跟之前一樣，密碼有沒有打錯。';return}S={...fresh(),name:n,g:c.g,base:c.base,ch:c.ch,w:{}};$('md').innerHTML='';paused=false;startEp(Math.min(4,c.base.n+1))}}}
$('menuB').onclick=()=>{if(!paused)menu()};
$('clue').onclick=()=>{if(!busy&&!paused&&!BT)clueCard()};
$('medB').onclick=()=>{if(busy||S.hp>=3||S.sup.m<1)return;S.sup.m--;S.hp++;AU.play('pick');hud();save();toast('用了 1 個急救包，恢復一顆心。',1200)};
$('act').onclick=()=>{if(near&&!busy)use(near)};
cv.addEventListener('pointerdown',e=>{AU.init();if(busy||BT||paused)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/sc+camx,y=(e.clientY-r.top)/sc+camy;let b=null,m=70;for(const s of spots()){const d=Math.hypot(x-s.x,y-(s.y-25));if(d<m){m=d;b=s}}if(b){P.auto=b;[P.tx,P.ty]=clampP(cur().poly,b.ax,b.ay)}else{P.auto=null;let t=[x,y];for(const q of cur().ex)if(Math.hypot(x-q.x,y-q.y)<60)t=[q.x,q.y];[P.tx,P.ty]=clampP(cur().poly,...t)}});
{const js=$('joy'),kn=$('knob');let id=null;
 const mv=e=>{const r=js.getBoundingClientRect(),R=r.width*.34;let x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;const l=Math.hypot(x,y);if(l>R){x*=R/l;y*=R/l}kn.style.transform=`translate(${x}px,${y}px)`;const on=l>R*.25;J.x=on?x/R:0;J.y=on?y/R:0};
 const off=e=>{if(e&&e.pointerId!==id)return;id=null;J.x=J.y=0;kn.style.transform='';js.classList.remove('on')};
 js.addEventListener('pointerdown',e=>{e.preventDefault();AU.init();if(id!==null)return;id=e.pointerId;try{js.setPointerCapture(id)}catch(_){}js.classList.add('on');mv(e)});
 js.addEventListener('pointermove',e=>{if(e.pointerId===id)mv(e)});['pointerup','pointercancel','lostpointercapture'].forEach(v=>js.addEventListener(v,off));js.addEventListener('contextmenu',e=>e.preventDefault());addEventListener('blur',()=>off())}
const KM={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r',w:'u',s:'d',a:'l',d:'r'};
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName)||paused)return;if(KQ)return KQ(e);if(ADV&&(e.key==='Enter'||e.key===' ')){e.preventDefault();if(!e.repeat)ADV();return}const k=KM[e.key];if(k){keys[k]=1;e.preventDefault()}else if((e.key==='Enter'||e.key===' ')&&near&&!busy){e.preventDefault();use(near)}});
addEventListener('keyup',e=>{const k=KM[e.key];if(k)keys[k]=0});addEventListener('blur',()=>{for(const k in keys)keys[k]=0});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&S.name&&S.fl.in)save()});
loadAll().then(()=>{titleUI();$('ld').remove();size();[P.x,P.y]=SCN[S.scene].in;requestAnimationFrame(loop)});
