// 第 2～4 集：場景、線索和劇情。題目一律從 data.js 的題庫抽，換課本不用動這裡。
const OFF=(VER.part-1)*4,PT={1:'第一部　逃出校園',2:'第二部　塗鴉密碼',3:'第三部　最後一個字'},EPT=['爆發','體育館的規矩','暴雨夜','收容所之夜','會指路的牆','黑暗隧道','塗鴉餐廳','隊長的謊言','斷橋','無聲研究所','零號病患','黎明'];
const has=(...k)=>k.every(x=>S.fl[x]);
const EPSCN={
 /* ---- 第 2 集 體育館的規矩 ---- */
 G2:{n:'體育館',bg:'B2',mus:'safe',h:y=>.58*(y-242),in:[672,600],poly:[[505,388],[860,388],[955,470],[1070,590],[1150,740],[195,740],[285,590],[390,470]],
  ex:[{to:'C2',x:672,y:738,r:34,t:'教學大樓',nd:['c1'],sp:[700,640],no:'門邊的守衛搖搖頭。沒有線索就想出去，他不會放行。'}],
  sp:[{k:'g2c',x:1190,y:560,ax:1040,ay:580,t:'隊長的登記桌',kind:'clue',c:'c1',ask:2,pre:[['ye',0,'點名簿在這裡。我把風，你快看。']],got:[[null,0,'點名簿被撕掉一頁。被撕掉的，是病毒爆發那天的名單。'],['ye',2,'缺的那頁寫著「廣播社」三個字的一半。那天是誰在廣播？'],['su',0,'去教學大樓看看。趁現在天黑。']]},
   {k:'g2a',x:255,y:640,ax:330,ay:640,t:'堆高的紙箱',g:'m'},{k:'g2b',x:400,y:420,ax:455,ay:455,t:'睡袋旁的袋子',g:'b'},{k:'g2n',x:672,y:450,img:'D1_7',s:.5,ax:672,ay:490,t:'營火旁（休息）',kind:'camp'}]},
 C2:{n:'夜晚的走廊',bg:'S1',night:1,h:y=>.8*(y-268),in:[700,640],poly:[[738,344],[862,344],[915,430],[985,540],[1050,665],[350,665],[475,560],[525,480],[605,430],[692,370]],roam:.6,
  ex:[{to:'R2',x:545,y:478,r:36,t:'教室',sp:[755,430]},{to:'G2',x:700,y:664,r:26,t:'回體育館',sp:[672,690]},{to:'A2',x:800,y:352,r:30,t:'廣播室',nd:['c1','c2','c3'],full:1,sp:[620,430],no:'門上有兩道鎖，還貼著一張撕破的紙。現在進不去，先在走廊和教室找線索。'}],
  sp:[{k:'c2c',x:600,y:400,ax:668,ay:425,t:'牆上的值日表',kind:'clue',c:'c2',ask:2,got:[[null,0,'值日表上，那天負責廣播的人，名字被人用黑筆塗掉了。'],['su',0,'廣播室的備用鑰匙，由值日生放在教室。'],['me',2,'等一下。那天負責廣播的……好像是跟我同一天轉來的同學。']]},
   {k:'c2a',x:240,y:620,ax:385,ay:640,t:'翻倒的置物箱',g:'f'},{k:'c2b',x:985,y:600,ax:950,ay:610,t:'地上的手電筒袋',g:'b'}],
  async enter(){await talk([['su',2,'小聲一點。晚上的走廊，牠們聽得更清楚。'],['me',2,'前面有東西在動！']]);await battle('Z1',4,'遊蕩者');await talk([['ye',0,'廣播室在走廊盡頭。先找線索，看門要怎麼開。']])}},
 R2:{n:'夜晚的教室',bg:'B1',night:1,h:lin2(365,140,.47),in:[755,430],poly:[[420,410],[700,388],[715,372],[790,372],[800,420],[850,485],[1000,575],[1130,625],[1220,742],[475,742],[458,560],[415,500]],
  ex:[{to:'C2',x:755,y:384,r:42,t:'走廊',sp:[640,520]}],
  sp:[{k:'r2c',x:500,y:425,ax:540,ay:470,t:'講台的抽屜',kind:'clue',c:'c3',ask:2,got:[[null,0,'抽屜裡有一把鑰匙，和一張沒有寫完的紙條。'],[null,0,'紙條上寫著：「有沒有人可以跟我說說話」。'],['me',3,'……我看過這個字跡。開學那天，他來問我路，我假裝沒聽到。']],
    async after(){await talk(['groan',['ye',2,'後門！牠衝進來了！']]);await battle('Z2',3,'奔跑者')}},
   {k:'r2a',x:1085,y:655,img:'D1_3',s:.4,ax:1010,ay:650,t:'掉在地上的背包',g:'f'},{k:'r2b',x:470,y:690,ax:520,ay:680,t:'窗邊的櫃子',g:'m'}],
  async enter(){await talk([[null,0,'這是一切開始的教室。桌椅還倒在地上，黑板上的日期停在那個星期五。'],['su',0,'別發呆。找鑰匙。']])}},
 A2:{n:'廣播室',bg:'S7',mus:'suspense',h:y=>.52*(y-170),in:[700,480],poly:[[480,405],[760,400],[880,430],[960,560],[1060,735],[260,735],[340,570],[420,470]],
  ex:[{to:'C2',x:640,y:398,r:30,t:'走廊',sp:[800,420],nd:['a2'],no:'門自己關上了，怎麼拉都打不開。'}],
  sp:[...[[330,430,425,500,'左邊的混音器'],[860,300,820,430,'亮著紅燈的麥克風'],[1090,520,960,590,'右邊的機櫃']].map(([x,y,ax,ay,t],i)=>({k:'a2'+i,x,y,ax,ay,t,nd:['a1'],async fn(){await talk([[null,0,'電線像活的一樣纏在上面。答對題目，才能把它拔下來。']]);await ask(2,'拔掉電線');S.sr['a2'+i]=1;AU.play('hit');const n=[0,1,2].filter(j=>S.sr['a2'+j]).length;await talk([['spk',0,['「……不要拔……」','「……跟我說話……」','「……你明明聽到了……」'][n-1]]]);if(n>2)await boss2()}}))],
  async enter(){await talk([[null,0,'門一打開，所有喇叭同時亮起紅燈。'],'noise',['spk',0,`「……${S.name}……」`],['me',2,'它……叫我的名字？'],['ye',2,'這是班長的聲音。可是班長已經……'],['su',3,'不是人。是牠把別人的聲音偷走了。'],[null,0,'門在背後重重關上。三台機器的電線，慢慢動了起來。'],['su',0,'把三條線都拔掉！']]);S.fl.a1=1;S.hp=3}},
 /* ---- 第 3 集 暴雨夜 ---- */
 R3:{n:'暴雨公路',bg:'B5',rain:1,h:y=>.5*(y-210),in:[560,690],poly:[[470,300],[590,300],[745,395],[785,465],[910,575],[1150,735],[140,735],[300,505],[400,370]],roam:.5,
  ex:[{to:'P3',x:525,y:310,r:34,t:'加油站',nd:['c1'],sp:[660,690],no:'雨太大了，前面有好幾條岔路。沒有線索就亂走，會迷路。'}],
  sp:[{k:'r3c',x:850,y:360,ax:775,ay:455,t:'卡車的駕駛座',kind:'clue',c:'c1',ask:2,pre:[['su',0,'車門沒關。行車紀錄器還亮著。']],got:[[null,0,'畫面裡，隊伍的其他車子轉進左邊的路，經過一座亮著燈的加油站。'],['ye',1,'加油站！他們往那邊走了。']]},
   {k:'r3a',x:300,y:480,ax:350,ay:500,t:'路邊的樹枝堆',g:'w'},{k:'r3b',x:1000,y:560,ax:905,ay:590,t:'掉下來的貨物',g:'f'},{k:'r3d',x:1040,y:700,ax:1000,ay:690,t:'卡車後面的箱子',g:'m'},{k:'r3n',x:200,y:700,img:'D1_7',s:.42,ax:270,ay:690,t:'提燈（臨時據點）',kind:'camp'}],
  async enter(){await talk([[null,0,'卡車在大雨裡突然熄火。後面的車燈一盞一盞遠了，沒有人發現他們停下來。'],['me',2,'他們走了……就這樣走了？'],['su',0,'不是故意的。這種雨，誰都看不見誰。'],'groan',['ye',2,'有聲音！在車子後面！']]);await battle('Z1',4,'雨中的遊蕩者');await talk([['ye',0,'不能留在這裡。先看看車上有沒有線索。']]);S.hp=3}},
 P3:{n:'廢棄加油站',bg:'S3',rain:1,h:y=>.587*(y-228),in:[660,690],poly:[[480,360],[770,360],[880,395],[980,560],[1010,640],[1130,735],[200,735],[340,640],[430,480],[450,400]],roam:.4,
  ex:[{to:'R3',x:660,y:738,r:30,t:'回公路',sp:[540,390]},{to:'F3',x:862,y:408,r:32,t:'森林小路',nd:['c2','dog'],sp:[700,690],no:'樹林裡一片漆黑，連自己的手都看不到。沒有燈，也沒有人帶路，走進去就出不來了。'}],
  sp:[{k:'p3c',x:680,y:310,ax:680,ay:370,t:'亮著燈的商店',kind:'clue',c:'c2',ask:2,pre:[[null,0,'門一推就開。櫃台上的燈，是有人故意留下來的。']],got:[[null,0,'你找到一支手電筒，還有一包打開的狗飼料。'],['me',0,'狗飼料？這附近有狗嗎？']],async after(){await talk(['groan',['su',2,'貨架後面！']]);await battle('Z2',3,'奔跑者')}},
   {k:'dog',x:560,y:520,img:'W5_0',s:.62,ax:610,ay:540,t:'淋濕的黑狗',nohide:1,no:'dog',async fn(){if(!has('c2'))return talk([[null,0,'一隻黑狗坐在雨裡看著你們。你一靠近，牠就往後退。'],['ye',0,'牠很怕人。如果有吃的東西就好了。']]);
     await talk([['me',1,'來，給你吃。別怕。']]);await ask(1,'輕聲跟牠說話');S.fl.dog=1;S.sr.dog=1;AU.play('win');await talk([[null,0,'黑狗慢慢走過來，把飼料吃完，然後叼住你的袖子。'],['ye',1,'牠要我們跟牠走。'],['su',1,'……叫牠黑豆好了。黑黑的，小小一顆。'],['me',1,'你居然會取名字？'],['su',3,'閉嘴，走了。']])}},
   {k:'p3a',x:290,y:470,ax:420,ay:520,t:'加油機旁的箱子',g:'w'},{k:'p3b',x:590,y:330,ax:590,ay:375,t:'門口的紙箱',g:'f'},{k:'p3d',x:1040,y:470,ax:945,ay:510,t:'右邊的工具箱',g:'b'},{k:'p3e',x:100,y:560,ax:300,ay:680,t:'垃圾桶後面',g:'m'}],
  async enter(){await talk([[null,0,'加油站沒有人，但是商店的燈亮著。'],[null,0,'雨裡有一雙眼睛，正安靜地看著你們。']])}},
 F3:{n:'森林小路',bg:'S4',rain:1,night:.5,h:y=>.524*(y-215),in:[720,690],poly:[[640,308],[820,308],[860,360],[885,455],[950,560],[1040,735],[330,735],[470,600],[590,480],[690,405],[680,350]],
  ex:[{to:'P3',x:720,y:738,r:28,t:'回加油站',sp:[820,460]},{x:790,y:316,r:26,t:'亮燈的小屋',nd:['c3'],full:1,fn:()=>gate3(),no:'霧又變濃了。先跟著黑豆的腳印走。'}],
  sp:[{k:'f3a',x:560,y:640,ax:570,ay:640,t:'第一個腳印',paw:1,ask:1,snd:['spk',0,'「……這邊……快過來……」'],tr:'牠在叫，但是黑豆的毛豎起來了。那不是同伴的聲音。'},
   {k:'f3b',x:820,y:530,ax:815,ay:535,t:'第二個腳印',paw:1,ask:1,nd:['f3a'],snd:['ye',2,'我在這裡！我沒事！'],tr:'黑豆搖了搖尾巴。這次是真的葉晴。',bt:['Z2',4,'奔跑者']},
   {k:'f3c',x:740,y:415,ax:745,ay:420,t:'第三個腳印',paw:1,ask:1,nd:['f3a','f3b'],snd:['spk',0,'「……我是……蘇曜……」'],tr:'黑豆低聲吼叫。蘇曜明明就站在你旁邊。',last:1}].map(p=>({...p,async fn(){await talk([p.snd]);await ask(p.ask+1,'仔細聽，是人還是喪屍');S.sr[p.k]=1;S.fl[p.k]=1;AU.play('pick');await talk([[null,0,p.tr]]);if(p.bt)await battle(...p.bt);if(p.last){S.fl.c3=1;AU.play('win');await talk([['su',2,'剛剛那個，是我的聲音。'],['ye',0,'牠開始學我們說話了。走，前面有燈。']])}}})).concat([{k:'f3s',x:395,y:640,ax:450,ay:650,t:'倒下的樹幹',g:'b'},{k:'f3t',x:1010,y:650,ax:960,ay:640,t:'石頭旁的袋子',g:'m'}]),
  async enter(){await talk([[null,0,'黑豆走在最前面，每走幾步就回頭等你們。'],['ye',0,'地上有牠的腳印。看不到路的時候，就跟著腳印走。'],['su',0,'小心。這裡的喪屍會學人說話。']])}},
 /* ---- 第 4 集 收容所之夜 ---- */
 K4:{n:'動物收容所',bg:'B6',mus:'suspense',h:y=>.52*(y-107),in:[660,560],poly:[[490,285],[805,285],[845,380],[935,520],[985,600],[1060,735],[245,735],[355,590],[395,520],[460,400]],
  ex:[{to:'F4',x:660,y:738,r:30,t:'外面的樹林',sp:[770,350],shut:'n1'}],
  sp:[{k:'k4a',x:560,y:215,ax:590,ay:300,t:'後門旁的牆',kind:'clue',c:'c1',ask:2,got:[[null,0,'最上面的字很整齊。'],['wall',0,'Day 1. I can still write. My dog is with me.'],['ye',0,'第一天，他還會寫字，還有一隻狗陪著他。']]},
   {k:'k4b',x:255,y:330,ax:420,ay:480,t:'左邊的牆',kind:'clue',c:'c2',ask:2,got:[[null,0,'中間的字歪歪扭扭，有好幾個字被劃掉了。'],['wall',0,'Day 9. I forget many words. I still know "dog". I still know "home".'],['su',3,'……'],['me',0,'蘇曜？你還好嗎？'],['su',0,'沒事。繼續找。']]},
   {k:'k4c',x:1090,y:330,ax:925,ay:500,t:'右邊的牆',kind:'clue',c:'c3',ask:2,got:[[null,0,'最後一段，只剩下兩個字，後面全是線。'],['wall',0,'Dog. Good.'],[null,0,'黑豆走到牆邊，把鼻子貼在那兩個字上，很久都沒有動。'],['ye',3,'牠認識寫字的人。']]},
   {k:'k4p',x:470,y:285,ax:510,ay:320,t:'電源箱',nd:['c1','c2','c3'],no:'pow',async fn(){await talk([['ye',0,'把電線接對，外面的燈就會亮，牠們會慢下來。']]);if(await wire()){S.fl.pow=1;AU.play('win');await talk([[null,0,'屋外的燈一盞一盞亮了。樹林裡，好多影子同時轉過頭來。'],['su',2,'牠們都看到了。回來，把門關上！']])}else await toast('線接錯了，再試一次。')}},
   {k:'k4x',x:660,y:690,ax:660,ay:680,t:'關上大門，守到天亮',nd:['pow'],no:'n1',full:1,fn:()=>siege()},
   {k:'k4n',x:755,y:270,ax:740,ay:310,t:'提燈旁（休息）',kind:'camp'},{k:'k4s',x:1120,y:520,ax:960,ay:590,t:'狗屋旁的袋子',g:'f'},{k:'k4t',x:285,y:690,ax:345,ay:670,t:'空籠子裡的箱子',g:'m'}],
  async enter(){await talk([[null,0,'小屋是管理員住的，收容所就在它的後面。燈亮著，卻一個人也沒有。'],['ye',0,'毛毯還是溫的……不，是提燈烤的。這裡很久沒有人了。'],['me',0,'那，燈是誰點的？'],[null,0,'沒有人回答。牆上滿滿都是字，越往後面，越不像字。'],[null,0,'你們太累了，輪流睡到隔天傍晚。外面的雨停了。'],['su',0,'看看牆上寫什麼。天全黑以前，把物資也準備好。']])}},
 F4:{n:'收容所外的樹林',bg:'S4',night:.6,h:y=>.524*(y-215),in:[770,350],poly:[[640,308],[820,308],[860,360],[885,455],[950,560],[1040,735],[330,735],[470,600],[590,480],[690,405],[680,350]],roam:.8,
  ex:[{to:'K4',x:790,y:314,r:24,t:'回收容所',sp:[660,650]}],
  sp:[{k:'f4a',x:560,y:640,ax:570,ay:640,t:'路邊的背包',img:'D1_3',s:.4,g:'w'},{k:'f4b',x:395,y:640,ax:450,ay:650,t:'倒下的樹幹',g:'b'},{k:'f4c',x:1010,y:650,ax:960,ay:640,t:'石頭旁的箱子',g:'w'},{k:'f4d',x:930,y:470,ax:870,ay:480,t:'草叢裡的工具包',g:'b'}],
  async enter(){await talk([['su',0,'雨停了。拿了東西就回去，別走遠。']])}}
};
function lin2(y0,h0,k){return y=>h0+(y-y0)*k}
const wrongPool=()=>{const b=ITEMS.filter(w=>S.w[w.id]&&(!S.w[w.id][2]||S.w[w.id][1]<S.w[w.id][0])).map(w=>w.id);return b.length>3?b:null};

async function boss2(){S.fl.fin=1;S.hp=3;hud();await talk(['noise',[null,0,'電線縮回天花板。所有的喇叭同時發出同一個聲音。'],['spk',0,'「……爸……」'],['su',2,'後面！']]);await battle('Z3',6,'被聲音吸引的變異種',wrongPool());S.fl.a2=1;
 await talk([[null,0,'廣播室安靜下來。桌上的紀錄本，停在病毒爆發的那一天。'],['ye',0,'你們看。那天下午，學校根本沒有開過廣播。'],['me',2,'可是我們全班都聽到了。'],['su',0,'所以那個聲音，是從別的地方傳進來的。']]);
 await fade(()=>place('G2',672,600,'u'));await talk([[null,0,'你們趁天亮前回到體育館。角落裡，有人正把食物一包一包裝進袋子。'],['ye',2,'偷糧食的人……是雷隊長？'],['lei',2,'……你們看到了。'],[null,0,'隔離區的布簾後面，傳來小小的、說不出話的聲音。'],['lei',3,'他們還沒有全忘。只要還記得一個字，就還是人。我不會放棄他們。']]);
 const c=await choose('su',0,'要怎麼做？糧食已經不夠了，大家都在找小偷。',['告訴大家真相','幫隊長保密']);S.ch.a=c;closeD();
 await talk(c?[['lei',1,'……謝謝。這個人情，我會記住。'],['su',0,'你想清楚了就好。']]:[['lei',0,'我明白。做錯事，就要承認。'],[null,0,'那天早上，雷隊長站在所有人面前，把話說完。沒有人鼓掌，也沒有人離開。']]);
 await talk([['ye',0,'等等。你們有沒有聽到，外面的聲音？'],'groan',[null,0,'鐵門外面，好像整座城市都醒了。'],[null,0,'第 2 集　完']]);finish()}
async function gate3(){if(await choose('su',0,'小屋就在前面。後面的霧裡有很多聲音。要衝過去嗎？',['衝！','再準備一下']))return closeD();closeD();S.fl.fin=1;S.hp=3;hud();
 if(!S.fl.w1){await talk(['groan',['ye',2,'牠們從兩邊過來了！']]);await battle('Z2',4,'奔跑者');S.fl.w1=1;S.hp=3;save()}await battle('Z3',5,'變異喪屍',wrongPool());
 await talk([['me',2,'黑豆！快！'],[null,0,'黑豆撞開門，你們一起跌進屋子裡。門外的聲音，慢慢遠了。'],['ye',1,'大家都在。都還會說話。'],['su',0,'……葉晴，那個……那個射箭用的東西，在你旁邊嗎？'],['ye',0,'弓？在這裡啊。你怎麼連這個都說不出來？'],['su',3,'太累了而已。'],[null,0,'你抬起頭。桌上有一盞提燈，火燒得很穩，像是剛剛才點的。'],['me',0,'這盞燈……是誰點的？'],[null,0,'第 3 集　完']]);finish()}
async function siege(){S.fl.fin=1;if(S.fl.w1||S.fl.w2){if(await choose('ye',0,'門又關上了。要接著守下去嗎？',['繼續守夜','先休息一下']))return closeD();closeD();S.fl.n1=1;S.hp=3;hud()}else{const c=await choose('ye',0,'三個地方要守：前門、後門、電源箱。後門最危險。誰去？',['我去守後門','請蘇曜守後門']);closeD();S.ch.b=c;S.fl.n1=1;S.hp=3;hud();
 await talk([c?['su',0,'交給我。你們別死就好。']:['su',3,'你？……好。撐不住就喊我。'],[null,0,'深夜十二點。第一波。']]);await battle('Z1',4,'前門的遊蕩者');S.fl.w1=1;save()}
 if(!S.fl.w2){await talk([[null,0,'凌晨兩點。第二波。燈開始一閃一閃。'],['ye',2,'電源箱！線被扯掉了！']]);S.hp=Math.min(3,S.hp+1);await ask(3,'把電線接回去');await battle('Z2',4,'後門的奔跑者');S.fl.w2=1;save()}
 S.hp=3;hud();await talk([[null,0,'凌晨四點。蘇曜拉開弓，嘴巴張開，卻停住了。'],['su',2,'把……把那個……給我……'],['me',2,'什麼？你要什麼？'],['su',3,'那個……我說不出來……那個字……'],['ye',2,'箭！他要箭！快拿給他！'],[null,0,'紫色的光穿過窗戶。牠學著你們每一個人的聲音，叫你們開門。']]);
 await battle('Z3',6,'學人說話的變異種',wrongPool());S.fl.dawn=1;
 await talk([[null,0,'第一道陽光照進來的時候，門外終於安靜了。'],['ye',1,'天亮了……我們撐過來了。'],['me',0,'蘇曜，剛剛是怎麼回事？'],['su',0,'……太累了。我說過了。'],[null,0,'葉晴蹲下來幫黑豆擦乾身體，把紅色的項圈翻了過來。'],['ye',2,'你們看這個。項圈背面，刻著一個數字。'],[null,0,'「0」。'],'noise',[null,0,'無線電自己亮了。這一次，沒有雜音。'],['radio',0,"Don't trust the vaccine. Find the child who draws."],['me',2,'不要相信疫苗……去找會畫畫的孩子？'],[null,0,'第一部　逃出校園　完']]);finish()}

const CLU={2:['點名簿缺了廣播社那一頁','值日表上，負責廣播的名字被塗掉了','廣播室的鑰匙，和一張求助的紙條'],3:['行車紀錄：隊伍往加油站走','手電筒和狗飼料','黑豆的腳印通往小屋'],4:['Day 1：他還會寫字，有一隻狗','Day 9：他忘記很多字，還記得 dog 和 home','最後：Dog. Good.']};
const EPS={
 1:{t:'爆發',at:['B1',620,690],need:{f:4,w:4,m:3,b:2}},
 2:{t:'體育館的規矩',at:['G2',672,600],cp:['C2',700,640,'c2'],need:{f:2,w:0,m:2,b:2},
  goal(){const f=S.fl,s=S.scene;if(s==='A2')return f.a1?'把三台機器的電線拔掉！':'';if(!f.c1)return'點名簿少了一頁？去隊長的登記桌看看。';if(!f.c2)return s==='C2'?'看看走廊牆上的值日表。':'從下方的門去教學大樓。';if(!f.c3)return s==='R2'?'鑰匙應該在講台的抽屜裡。':'鑰匙放在教室。進教室找找。';return full()?'鑰匙和物資都有了。走廊盡頭就是廣播室。':'進廣播室以前，先把物資收集滿。'},
  intro:async()=>{await talk([[null,0,'住進體育館的第三天。每天早上六點，雷隊長會站在門口點名。'],['lei',0,'規矩只有一條。叫到名字，就用英文回答。答不出來的人，到布簾後面去。'],[null,0,'前面的男生張開嘴，什麼都說不出來。兩個人把他帶走了。'],['lei',0,`下一個。${S.name}。`]]);await ask(3,'點名');await talk([['lei',1,'……好。坐下。'],['ye',0,'你有沒有發現，布簾後面的人，越來越多了。'],[null,0,'這時候，廚房傳來一聲大喊。'],[null,0,'「糧食少了一半！有人偷東西！」'],['su',0,'點名簿由隊長保管。每天少了誰、誰進出過，上面都有。'],['me',0,'所以，先從點名簿開始查。']])}},
 3:{t:'暴雨夜',at:['R3',560,690],need:{f:2,w:2,m:2,b:2},
  goal(){const f=S.fl,s=S.scene;if(!f.c1)return'卡車的駕駛座好像有東西在亮。';if(s==='R3')return'沿著公路往前走，去加油站。';if(!f.c2)return'商店的燈亮著，進去看看。';if(!f.dog)return'把狗飼料拿給那隻黑狗。';if(!f.c3)return s==='F3'?'跟著黑豆的腳印，一個一個找。':'跟著黑豆，從右邊進森林。';return full()?'物資夠了。往亮燈的小屋跑！':'去小屋以前，先把物資收集滿。'},
  intro:async()=>{await talk([[null,0,'傍晚，體育館的鐵門被撞開了。'],'groan',['lei',2,'所有人上車！不要回頭！']]);await battle('Z2',4,'衝進來的奔跑者');await talk([['lei',2,'你們三個，上最後一台！我在前面帶路！'],[null,0,'天空裂開，大雨落了下來。車隊開進山裡。']])}},
 4:{t:'收容所之夜',at:['K4',660,560],need:{f:2,w:2,m:2,b:3},
  goal(){const f=S.fl;if(f.n1)return'';if(!has('c1','c2','c3'))return S.scene==='F4'?'拿了物資就回收容所。牆上還有字沒看完。':'牆上的字分成三段，都找出來。';if(!f.pow)return'天快黑了。到左後方的電源箱，把燈打開。';return full()?'到大門前，把門關上，準備守夜。':'守夜前，先把物資收集滿。外面的樹林也有。'},
  intro:async()=>{}}
};
const need=()=>EPS[S.ep].need,full=()=>Object.keys(need()).every(k=>S.sup[k]>=need()[k]);
async function ask(n,head){for(let i=0;i<n;)if(await askOne(KS[ki++%4],null,`${head} ${i+1}／${n}`))i++;else if(S.hp<=0)throw new Fail}
async function wire(){const ids=[];while(ids.length<5){const i=pick(WORDS.map(w=>w.id).filter(x=>!ids.includes(x)&&!ids.some(y=>same(x,y))));ids.push(i)}const ok=await match(ids);if(S.hp<=0)throw new Fail;return ok}
async function epClue(s){if(s.pre)await talk(s.pre);else await talk([['me',0,'上面有英文。答對了，應該就看得懂。']]);await(s.old?askOld(s.old,s.t):ask(s.ask,s.t));S.fl[s.c]=1;S.sr[s.k]=1;AU.play('win');save();hud();await toast(`找到線索 ${clues()}／3`,1200);if(s.bird)await clueCard();await talk(s.got);if(s.after)await s.after()}
const open1=e=>(e.nd||[]).every(k=>S.fl[k]);
async function epLeave(e){const back=()=>{const p=clampP(cur().poly,P.x+(cur().in[0]-P.x)*.22,P.y+(cur().in[1]-P.y)*.22);[P.x,P.y]=p;armed=true};
 if(e.shut&&S.fl[e.shut]){back();return}
 if(!open1(e)){await talk([['su',0,e.no]]);return back()}
 if(e.full&&!full()){await talk([['ye',0,`裡面一定有很多喪屍。物資還不夠：${Object.keys(need()).filter(k=>S.sup[k]<need()[k]).map(k=>`${SUP[k][0]}還差 ${need()[k]-S.sup[k]}`).join('、')}。`]]);return back()}
 if(e.fn){await e.fn();if(!S.done)back();return}
 AU.play('door');if(!full())refill();const T=SCN[e.to],p=e.sp||T.in;await fade(()=>place(e.to,p[0],p[1],p[1]<480?'d':'u'));
 if(T.roam&&S.fl['e_'+e.to]&&Math.random()<T.roam*(S.fails>2?.3:1)){if(S.fails<3&&Math.random()<.55)P.amb=.5+Math.random()*1.8;else{const im=Math.random()<.4?'Z2':'Z1',q=clampP(T.poly,...(p[1]>520?T.poly[0]:T.in));Zs=[{im,x:q[0],y:q[1],v:.28,ph:0,go(){return battle(this.im,2,this.im==='Z2'?'奔跑者':'遊蕩者',null,false)}}]}}
 save()}
// 物資點全部搜完還不夠，就讓它們重新出現
const epOf=(id,s)=>s.p===3?+id.replace(/\D/g,''):+(id.match(/(\d)T?$/)||[])[1];
function refill(){const L=Object.entries(SCN).filter(([id,s])=>EPSCN[id]&&(s.p||1)===VER.part&&epOf(id,s)===S.ep).flatMap(([,s])=>s.sp).filter(s=>s.g&&S.sup[s.g]<need()[s.g]);for(const k of new Set(L.map(s=>s.g))){const M=L.filter(s=>s.g===k);if(M.every(s=>S.sr[s.k]))M.forEach(s=>delete S.sr[s.k])}}

/* ---- 每集結算、成果卡、存檔密碼 ---- */
function finish(){const L=[...S.log],ok=L.filter(x=>x==='1').length,r={ok,all:L.length,fails:S.fails,t:Math.round(S.t),d:stamp(),bad:ITEMS.map((w,i)=>S.w[w.id]&&!S.w[w.id][2]?i:-1).filter(i=>i>=0)},L0=S.ep-OFF,o=S.res[L0];
 if(!o||r.ok/r.all>=o.ok/o.all)S.res[L0]=r;S.done=r;S.hp=3;save();AU.play('win');showEnd()}
const doneN=()=>{let n=S.base?S.base.n:0;while(S.res[n+1])n++;return n};
function total(){const L=Object.values(S.res),b=S.base||{ok:0,all:0,fails:0},a=k=>L.reduce((s,r)=>s+r[k],b[k]||0),d=L.map(r=>r.d).sort().pop()||stamp();return{ok:a('ok'),all:a('all'),fails:a('fails'),t:a('t'),d,bad:[...new Set(L.flatMap(r=>r.bad))].filter(i=>{const w=S.w[ITEMS[i].id];return!w||!w[2]})}}
function startEp(n){const w=S.w;S={...fresh(),name:S.name,g:S.g,w,res:S.res,base:S.base,ch:S.ch,ch0:S.ch0,best:S.best,ep:n+OFF};n+=OFF;if(n>1)Object.assign(S.fl,{su:1,ye:1});if(n>3)S.fl.dog=1;if(n>7)S.fl.tu=1;S.scene=EPS[n].at[0];S.cp=S.scene;save();$('end').classList.add('hide');begin()}
// 10 碼：完成集數、答對、總題數、退回次數、選擇、角色，加上和姓名綁在一起的檢查碼
const A32='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',nkey=s=>s.replace(/\s/g,'').normalize('NFKC');
function chk(name,v,part=VER.part){let h=2166136261;for(const c of 'dawn·'+VER.id+part+'·'+nkey(name)+'·'+v){h=Math.imul(h^c.codePointAt(0),16777619)>>>0}h^=h>>>15;return BigInt(h&0x3ffff)}
function shortCode(){const t=total(),n=doneN();let v=0n;const p=(x,b)=>{v=(v<<BigInt(b))|BigInt(Math.max(0,Math.min(2**b-1,x)))};p(n,3);p(t.ok,10);p(t.all,10);p(t.fails,5);p((S.ch.a?1:0)+(S.ch.b?2:0),2);p(S.g?1:0,1);p(0,1);v=(v<<18n)|chk(S.name,v);let o='';for(let i=0;i<10;i++){o=A32[Number(v&31n)]+o;v>>=5n}return o.slice(0,5)+'-'+o.slice(5)}
function readCode(name,s,part=VER.part){s=s.toUpperCase().replace(/[^A-Z0-9]/g,'').replace(/0/g,'O').replace(/1/g,'I');if(s.length!==10||[...s].some(c=>!A32.includes(c)))return null;let v=0n;for(const c of s)v=(v<<5n)|BigInt(A32.indexOf(c));const k=v&0x3ffffn;v>>=18n;if(chk(name,v,part)!==k)return null;const q=b=>{const x=Number(v&((1n<<BigInt(b))-1n));v>>=BigInt(b);return x};q(1);const g=q(1),c=q(2),fails=q(5),all=q(10),ok=q(10),n=q(3);if(n<1||n>4||ok>all)return null;return{g,base:{n,ok,all,fails},ch:{a:c&1,b:c>>1}}}
