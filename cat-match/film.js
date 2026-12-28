// 故事動畫〈柑ㄚ的小魚乾不見了〉。每一集是一串分鏡，畫面只由「時間」決定。
// 座標是景點原圖 1536×1024 的位置；cam:[中心x, 中心y, 寬]
const FRAMES = { notch:2, bw:4, tabbywhite:4, orange:4, grey:3, longhair:2, greywhite:4, tux:3, scarf:3, fold:3, bell:3, siam:3, spot:4, white:4, tortie:2, brown:4, foldorange:4, longfold:3, cream:3, calico:3, dog:4, turtledark:4, turtlesand:4, turtleleo:4 };
const LOCK = { notch:1, siam:1, white:-1 };           // 這三隻左右不能翻轉（缺角耳、獨眼、異色眼）
// 演員：[誰, x, y, 選項]。選項 x2,y2 走到哪裡；t 開始與結束的秒數；f 面向；act 動作；em [泡泡, 幾秒出現]
const T5 = [['table',1130,728,120],['fish',1098,703,34],['fish',1129,700,34],['fish',1160,703,34],['fish',1114,690,34],['fish',1146,689,34]];
const FILMS = {
  taipei: [
    { d:5, cam:[600,800,330], to:[600,800,300], a:[['cream',560,905,{ f:1 }]], p:[['plate',660,905,64],['fish',650,893,40],['fish',668,889,40]], say:['','台北101 的夜市旁邊，柑ㄚ準備了一盤小魚乾。'] },
    { d:4, cam:[600,800,300], a:[['cream',560,905,{ f:-1 }]], p:[['plate',660,905,64],['fish',650,893,40,{ end:1.8 }],['fish',668,889,40,{ end:1.8 }],['puff',660,890,70,{ t:1.8, end:2.7 }]], fx:[[1.8,'boom']], say:['','才一轉頭……'] },
    { d:3.8, cam:[590,810,250], a:[['cream',570,905,{ f:1, act:'shake', em:['！',.3] }]], p:[['plate',660,905,64]], fx:[[.3,'voice:cream']], say:['cream','我的小魚乾呢？！'] },
    { d:5, cam:[590,800,310], a:[['cream',560,905,{ x2:605, y2:810, t:[.3,3.2], em:['？',3.3] }]], p:[['plate',660,905,64]], say:['','盤子旁邊沒有，花盆後面也沒有。'] },
    { d:4.5, cam:[590,810,250], a:[['cream',570,905,{ f:-1, em:['…',.4] }]], p:[['plate',660,905,64]], fx:[[.4,'voice:cream']], say:['cream','那是我存了好久的小魚乾……'] },
    { d:4.5, cam:[570,800,300], a:[['cream',595,915,{ act:'hop', em:['！',.3], f:1 }]], fx:[[.3,'ding']], say:['cream','不能只會難過！我去請奧丁幫忙！'] },
    { d:4.8, cam:[925,560,290], a:[['siam',880,665,{ }],['cream',1040,640,{ x2:955, y2:655, t:[0,2.4], f:-1, em:['！',2.5] }]], fx:[[2.4,'voice:cream']], say:['cream','奧丁！我的小魚乾不見了！'] },
    { d:4.8, cam:[925,560,270], a:[['siam',880,665,{ act:'talk' }],['cream',955,655,{ f:-1 }]], fx:[[.3,'voice:siam']], say:['siam','別急，先帶我去看那個盤子。'] },
    { d:5.5, cam:[600,800,330], a:[['cream',560,890,{ f:1 }],['siam',470,935,{ x2:600, t:[0,2], act:'talk' }]], p:[['plate',665,905,56],['paw',664,940,22,{ t:2.2 }],['paw',690,950,22,{ t:2.6 }],['paw',668,964,22,{ t:3 }],['paw',694,975,22,{ t:3.4 }]], fx:[[2.2,'pop'],[2.6,'pop'],[3,'pop'],[3.4,'pop']], say:['siam','你看地上，有腳印！是別的貓留下的。'] },
    { d:4.5, cam:[600,810,270], a:[['siam',560,925,{ act:'talk' }],['cream',640,925,{ f:-1 }]], fx:[[.3,'voice:siam']], say:['siam','路可能很遠，我們多找幾個幫手吧。'] },
    { d:4.8, cam:[1280,700,310], a:[['notch',1260,790,{ }],['cream',1390,850,{ x2:1330, y2:818, t:[0,1.8], f:-1, act:'talk' }]], fx:[[1.8,'voice:cream']], say:['cream','月月，可以幫我找小魚乾嗎？'] },
    { d:4.8, cam:[1280,700,310], a:[['notch',1260,790,{ act:'talk', em:['♥',.5] }],['cream',1335,820,{ f:-1 }],['spot',1185,728,{ x2:1215, y2:752, t:[1.2,2.6] }]], fx:[[.3,'voice:notch'],[1.4,'voice:spot']], say:['notch','當然好！我叫阿毛一起來。'] },
    { d:5, cam:[880,310,230], a:[['dog',905,392,{ f:-1, act:'hop', s:.72, em:['！',.6] }],['cream',835,400,{ f:1, s:.72 }]], fx:[[.6,'voice:dog']], say:['dog','汪！小魚乾？我的鼻子最厲害，算我一個！'] },
    { d:4.8, cam:[590,800,330], a:[['cream',575,880,{ act:'hop', f:1 }],['siam',500,905,{ act:'hop' }],['dog',650,930,{ f:-1, act:'hop' }],['notch',525,965,{ act:'hop' }],['spot',600,975,{ f:-1, act:'hop' }]], fx:[[.3,'win']], say:['','五個好朋友到齊了。柑ㄚ覺得沒那麼難過了。'] },
    { d:6, cam:[580,830,340], to:[620,690,340], a:[['dog',590,945,{ x2:670, y2:690, t:[.5,5.4] }],['siam',530,925,{ x2:610, y2:705, t:[.6,5.6] }],['cream',575,985,{ x2:645, y2:760, t:[.8,5.8] }],['notch',510,980,{ x2:585, y2:770, t:[.8,5.9] }],['spot',540,1015,{ x2:615, y2:825, t:[1,6] }]], p:[['paw',600,860,20],['paw',622,835,20],['paw',606,810,20],['paw',632,780,20]], fx:[[.3,'voice:dog']], say:['dog','汪！跟著腳印，大家一起追！'] },
    { d:6, trip:'plane', heads:['cream','siam','notch','spot','dog'], a:[], fx:[[.3,'cloud']], say:['','腳印一直通到機場。大家坐上飛機，往日本飛去！'] } ],
  fuji: [
    { d:5, cam:[1110,790,350], to:[1170,810,350], a:[['cream',1040,870,{ x2:1215, y2:915, t:[0,3.6] }],['siam',1000,860,{ x2:1130, y2:905, t:[0,3.8] }],['notch',1060,830,{ x2:1160, y2:868, t:[0,3.8] }],['dog',960,850,{ x2:1150, y2:958, t:[0,3.6] }]], p:[['paw',1240,940,20],['paw',1258,925,20]], say:['','飛機降落了。腳印把大家帶到富士山下。'] },
    { d:4.8, cam:[1160,800,290], ov:'petal', a:[['dog',1130,930,{ f:1, act:'dig', em:['？',1.5] }],['cream',1225,925,{ f:-1 }]], fx:[[.5,'voice:dog']], say:['dog','汪……這裡花太香，我聞不出來了。'] },
    { d:4.5, cam:[1160,800,290], ov:'petal', a:[['cream',1195,920,{ f:-1, act:'talk' }],['dog',1110,935,{ f:1 }]], fx:[[.3,'voice:cream']], say:['cream','那我們去問問住在這裡的貓。'] },
    { d:4.8, cam:[350,680,300], ov:'petal', a:[['bw',330,740,{ f:1 }],['grey',395,795,{ f:-1, em:['♪',.8] }]], say:['','日向和菲比，正在櫻花樹下賞花。'] },
    { d:4.8, cam:[350,680,300], ov:'petal', a:[['cream',270,660,{ x2:300, y2:705, t:[0,1.6], act:'talk' }],['bw',352,768,{ f:-1 }],['grey',405,808,{ f:-1 }]], fx:[[1.6,'voice:cream']], say:['cream','請問，你們有看到我的小魚乾嗎？'] },
    { d:5, cam:[355,685,270], ov:'petal', a:[['cream',300,705,{ f:1, em:['！',1.6] }],['bw',352,768,{ f:-1 }],['grey',405,808,{ f:-1, act:'talk' }]], fx:[[.3,'voice:grey']], say:['grey','沒有小魚乾，可是早上有腳印經過喔。'] },
    { d:4.8, cam:[770,520,280], ov:'petal', a:[['orange',735,616,{ x2:795, y2:640, t:[0,1.5], act:'hop', em:['！',1.6] }]], fx:[[.3,'voice:orange']], say:['orange','我知道在哪裡！跟我來，快點快點！'] },
    { d:5, cam:[1110,790,350], to:[1170,810,350], ov:'petal', a:[['orange',1060,875,{ x2:1240, y2:930, t:[0,3] }],['bw',1020,850,{ x2:1165, y2:890, t:[0,3.8] }],['grey',960,850,{ x2:1110, y2:895, t:[0,4.2] }],['cream',980,880,{ x2:1160, y2:950, t:[.3,4.6] }]], fx:[[.3,'voice:orange']], say:['','小熊跑得最快，大家在後面拚命追。'] },
    { d:5, cam:[1160,800,320], ov:'petal', a:[['bw',1130,905,{ f:1, act:'shake', em:['！',.8] }],['grey',1090,865,{ f:1 }]], p:[['paw',1185,925,22,{ end:1.6 }],['paw',1208,912,22,{ end:2 }],['paw',1230,925,22,{ end:2.4 }],['petals',1208,925,96,{ t:1.6 }]], fx:[[.5,'voice:bw']], say:['bw','糟糕，花瓣把腳印蓋住了！'] },
    { d:4.8, cam:[1160,810,270], ov:'petal', a:[['orange',1180,915,{ f:-1, em:['…',.3] }],['cream',1100,895,{ f:1 }]], fx:[[.4,'voice:orange']], say:['orange','都是我跑太快，沒有看清楚……'] },
    { d:5, cam:[1160,800,320], ov:'petal', a:[['orange',1215,900,{ f:-1 }],['turtledark',1120,925,{ x2:1165, t:[0,5] }]], say:['','這時候，庫羅慢慢、慢慢地走過來。'] },
    { d:4.8, cam:[1180,820,260], ov:'petal', a:[['turtledark',1165,945,{ act:'talk' }],['orange',1235,915,{ f:-1 }]], fx:[[.3,'voice:turtledark']], say:['turtledark','不要急，慢慢走，才看得到東西。'] },
    { d:4.8, cam:[1180,820,260], a:[['turtledark',1150,945,{ x2:1170, t:[0,1.6], act:'hop', em:['！',1.8] }]], p:[['bag',1226,948,44,{ t:1.7 }]], fx:[[1.7,'make']], say:['turtledark','你們看，花瓣下面有一個紙袋！'] },
    { d:5, cam:[1160,810,290], ov:'petal', a:[['siam',1105,905,{ act:'talk' }],['cream',1235,920,{ f:-1, em:['！',1.4] }]], p:[['bag',1170,935,56,{ bob:1 }]], fx:[[.3,'voice:siam']], say:['siam','上面印著「巴黎麵包店」。這是線索！'] },
    { d:4.8, cam:[1180,820,260], ov:'petal', a:[['orange',1140,915,{ f:1, act:'talk', em:['♥',.6] }],['turtledark',1225,935,{ f:-1 }]], fx:[[.4,'voice:orange']], say:['orange','庫羅，原來走得慢也很厲害！'] },
    { d:5, cam:[1165,800,340], ov:'petal', a:[['turtledark',1150,935,{ act:'hop' }],['orange',1232,962,{ f:-1, act:'hop' }],['bw',1085,880,{ act:'hop' }],['grey',1240,900,{ f:-1, act:'hop' }],['cream',1160,880,{ act:'hop' }]], p:[['bag',1190,970,50]], fx:[[.4,'win']], say:['','大家都替庫羅拍拍手。下一站，巴黎！'] },
    { d:6, trip:'plane', heads:['cream','bw','orange','grey','turtledark'], a:[], fx:[[.3,'cloud']], say:['','這次換庫羅坐窗邊，牠說雲也走得很慢。'] } ],
  paris: [
    { d:5, cam:[1040,800,360], to:[1080,800,360], a:[['cream',980,930,{ x2:1130, y2:945, t:[0,3.6] }],['orange',910,900,{ x2:1060, y2:925, t:[0,3.6] }],['siam',890,870,{ x2:1000, y2:915, t:[0,3.8] }]], say:['','巴黎的街上，到處都是麵包香。'] },
    { d:4.5, cam:[1090,800,290], a:[['cream',1090,945,{ f:1, act:'shake', em:['？',.4] }]], p:[['bag',1155,955,48]], fx:[[.4,'voice:cream']], say:['cream','麵包店好多喔，到底是哪一家？'] },
    { d:5.2, cam:[605,850,330], a:[['brown',540,920,{ f:1, act:'talk' }],['greywhite',600,955,{ f:-1 }],['white',668,985,{ }],['foldorange',610,1010,{ f:-1 }]], fx:[[.3,'voice:brown']], say:['brown','點名！薇薇、瞳瞳、啾咪，都有到！'] },
    { d:5, cam:[600,850,330], a:[['cream',520,905,{ x2:565, y2:932, t:[0,1.2], act:'talk' }],['brown',640,965,{ f:-1 }],['white',700,1000,{ }],['foldorange',620,1012,{ f:-1 }]], p:[['bag',603,935,42,{ bob:1 }]], fx:[[1.2,'voice:cream']], say:['cream','可以幫我找這個紙袋的麵包店嗎？'] },
    { d:4.8, cam:[600,850,300], a:[['brown',620,955,{ f:-1, act:'talk', em:['♥',.5] }],['cream',545,925,{ f:1 }]], fx:[[.3,'voice:brown']], say:['brown','沒問題！大家跟好，不要走散喔。'] },
    { d:5, cam:[1040,800,360], to:[1090,800,360], a:[['foldorange',1010,945,{ x2:1150, t:[0,3.4] }],['brown',950,925,{ x2:1080, t:[0,3.6] }],['greywhite',900,890,{ x2:1020, y2:950, t:[0,3.8] }],['white',1290,935,{ x2:1205, t:[0,2.6] }]], say:['','點點帶路，四隻貓一起走進麵包街。'] },
    { d:5, cam:[1110,800,300], a:[['foldorange',1080,945,{ x2:1300, t:[1.8,4.8], act:'talk', em:['♥',.4] }],['brown',1025,925,{ f:-1 }]], p:[['bread',1215,915,46]], fx:[[.4,'voice:foldorange']], say:['foldorange','好香喔……我去一下下就好！'] },
    { d:5, cam:[1080,800,320], a:[['brown',1060,930,{ f:1, act:'shake', em:['！',.2] }],['greywhite',1135,945,{ f:-1 }],['white',1015,950,{ }]], fx:[[.3,'voice:brown']], say:['brown','一、二、三……啾咪不見了！'] },
    { d:4.8, cam:[1040,430,270], a:[['greywhite',1005,527,{ x2:1068, y2:497, t:[0,3], s:.8, em:['？',3.2] }]], fx:[[3.1,'voice:greywhite']], say:['greywhite','噴水池旁邊，沒有。'] },
    { d:4.8, cam:[700,530,280], a:[['white',745,630,{ x2:675, y2:610, t:[0,3], s:.85, em:['？',3.2] }]], fx:[[3.1,'voice:white']], say:['white','長椅這邊，也沒有。'] },
    { d:4.8, cam:[1090,800,280], a:[['cream',1060,940,{ f:1, em:['…',.4] }],['brown',1140,945,{ f:-1 }]], fx:[[.4,'voice:cream']], say:['cream','都是我不好，害大家走散了……'] },
    { d:4.8, cam:[1090,800,280], a:[['cream',1060,940,{ f:1 }],['brown',1140,945,{ f:-1, act:'talk' }]], fx:[[.3,'voice:brown']], say:['brown','不怪你！想一想，哪裡的麵包最香？'] },
    { d:5, cam:[1265,800,300], a:[['foldorange',1240,968,{ f:1, act:'hop', em:['♪',.3] }]], p:[['bread',1185,970,48]], fx:[[.3,'voice:foldorange']], say:['foldorange','嗯～好吃！咦，你們怎麼都來了？'] },
    { d:5, cam:[1230,800,310], a:[['brown',1150,950,{ f:1, act:'talk' }],['foldorange',1245,968,{ f:-1, em:['…',1.2] }],['white',1320,950,{ }]], fx:[[.3,'voice:brown']], say:['brown','下次要先說一聲，大家很擔心你！'] },
    { d:5, cam:[1265,800,300], a:[['foldorange',1240,968,{ f:1, act:'talk' }]], p:[['ticket',1312,955,54,{ t:1.4, bob:1 }]], fx:[[.3,'voice:foldorange'],[1.4,'make']], say:['foldorange','對不起……啊，我在店門口撿到這個！'] },
    { d:5.2, cam:[1090,800,340], a:[['white',1168,940,{ act:'talk' }],['foldorange',1010,945,{ f:1 }],['brown',1060,905,{ f:1 }],['greywhite',985,905,{ f:1 }]], p:[['ticket',1105,900,72,{ bob:1 }]], fx:[[.3,'voice:white']], say:['white','是船票！上面寫著倫敦。'] },
    { d:6, trip:'boat', heads:['cream','foldorange','brown','greywhite','white'], a:[], fx:[[.3,'cloud']], say:['','上船前，點點又點了一次名。這次，一隻都沒少。'] } ],
  london: [
    { d:5, cam:[570,790,340], to:[600,790,340], ov:'fog', a:[['cream',520,905,{ x2:640, y2:900, t:[0,3.6] }],['foldorange',450,930,{ x2:560, y2:925, t:[0,3.8] }],['brown',470,880,{ x2:580, y2:872, t:[0,3.8] }]], say:['','船到了倫敦。霧好大，什麼都看不清楚。'] },
    { d:4.5, cam:[610,800,290], ov:'fog', a:[['cream',610,900,{ f:1, act:'talk', em:['？',.8] }]], fx:[[.3,'voice:cream']], say:['cream','有人在嗎？我們在找小魚乾……'] },
    { d:4.8, cam:[620,800,310], ov:'fog', a:[['cream',560,905,{ f:1 }],['fold',780,880,{ x2:660, y2:895, t:[0,1.8], f:-1, act:'talk' }]], fx:[[1.8,'voice:fold']], say:['fold','我是小虎！霧再大，我也看得見！'] },
    { d:4.8, cam:[610,800,310], ov:'fog', a:[['tux',480,890,{ x2:570, y2:900, t:[0,1.8], act:'talk' }],['fold',665,895,{ f:-1 }]], fx:[[1.8,'voice:tux']], say:['tux','我是襪子！魚的味道，我最熟！'] },
    { d:5, cam:[570,790,350], to:[610,790,350], ov:'fog', a:[['fold',500,885,{ x2:630, t:[0,3.6] }],['cream',420,905,{ x2:540, t:[0,3.8] }],['tux',820,890,{ x2:715, t:[0,3] }]], p:[['paw',660,930,20],['paw',690,920,20],['paw',650,960,20],['paw',680,955,20]], say:['','可是腳印變成兩排，亂成一團。'] },
    { d:4.8, cam:[610,800,290], ov:'fog', a:[['fold',560,900,{ f:1, act:'talk' }],['tux',670,900,{ f:-1, em:['！',1] }]], fx:[[.3,'voice:fold']], say:['fold','襪子，你昨天身上有魚的味道！'] },
    { d:4.8, cam:[610,800,290], ov:'fog', a:[['fold',560,900,{ f:1, em:['！',1] }],['tux',670,900,{ f:-1, act:'shake' }]], fx:[[.3,'voice:tux']], say:['tux','那是我的晚餐！你才可疑！'] },
    { d:4.8, cam:[610,800,330], ov:'fog', a:[['fold',560,900,{ x2:440, y2:885, t:[.5,4.6] }],['tux',670,900,{ x2:800, y2:868, t:[.5,4.6] }],['cream',615,925,{ f:1, em:['…',1] }]], say:['','兩隻貓都生氣了，一個往左，一個往右。'] },
    { d:4.8, cam:[600,590,270], ov:'fog', a:[['fold',610,688,{ f:-1, s:.85, em:['…',.6] }]], fx:[[.5,'voice:fold']], say:['fold','少了襪子，好像有點無聊……'] },
    { d:4.8, cam:[930,680,290], ov:'fog', a:[['tux',930,778,{ f:1, s:.95, em:['…',.6] }]], fx:[[.5,'voice:tux']], say:['tux','霧好大喔……小虎在旁邊就好了。'] },
    { d:5, cam:[610,800,330], ov:'fog', a:[['tortie',615,925,{ f:1, act:'talk' }],['fold',440,885,{ x2:535, y2:895, t:[.8,3] }],['tux',800,868,{ x2:695, y2:893, t:[.8,3], f:-1 }]], fx:[[.3,'voice:tortie']], say:['tortie','你們兩個，都過來一下。'] },
    { d:5, cam:[610,800,320], a:[['fold',530,900,{ f:-1 }],['tux',700,900,{ f:1 }],['tortie',615,925,{ f:1, act:'talk' }]], fx:[[.5,'voice:tortie']], say:['tortie','吵架找不到小魚乾，只會肚子餓喔。'] },
    { d:4.6, cam:[610,800,290], a:[['fold',568,900,{ f:1, act:'talk', em:['♥',.8] }],['tux',665,900,{ f:-1 }]], fx:[[.3,'voice:fold']], say:['fold','對不起，我沒有證據就亂說。'] },
    { d:4.6, cam:[610,800,290], a:[['fold',568,900,{ f:1 }],['tux',665,900,{ f:-1, act:'talk', em:['♥',.8] }]], fx:[[.3,'voice:tux']], say:['tux','我也對不起。我們一起找吧！'] },
    { d:5, cam:[600,800,330], a:[['longhair',560,900,{ f:1, act:'talk' }],['tortie',505,922,{ f:1 }],['fold',668,935,{ f:-1 }],['tux',695,888,{ f:-1 }]], p:[['sand',630,905,60,{ t:.8 }]], fx:[[.3,'voice:longhair'],[.8,'make']], say:['longhair','霧散了！電話亭旁邊有沙子耶。'] },
    { d:5, cam:[600,800,330], a:[['cream',560,905,{ f:1, act:'hop', em:['！',.4] }],['fold',668,935,{ f:-1, act:'hop' }],['tux',695,888,{ f:-1, act:'hop' }],['longhair',500,885,{ f:1, act:'hop' }]], p:[['sand',628,905,60]], fx:[[.4,'win']], say:['cream','是金字塔的沙！我們去埃及！'] },
    { d:6, trip:'balloon', heads:['cream','fold','tux','tortie','longhair'], a:[], fx:[[.3,'cloud']], say:['','小虎和襪子坐在一起，誰都沒有再吵架。'] } ],
  egypt: [
    { d:5, cam:[490,780,340], to:[530,780,340], ov:'sun', a:[['cream',470,905,{ x2:530, y2:900, t:[0,3] }],['fold',420,840,{ x2:560, y2:830, t:[0,3.6] }],['tux',400,925,{ x2:465, y2:880, t:[0,3.8] }],['dog',390,870,{ x2:610, y2:868, t:[0,3.2] }]], say:['','熱氣球降落在金字塔旁邊，太陽好大。'] },
    { d:4.5, cam:[520,770,280], ov:'sun', a:[['dog',530,890,{ f:-1, em:['…',.5] }],['cream',450,880,{ f:1 }]], fx:[[.4,'voice:dog']], say:['dog','汪……好熱，地上又都是沙。'] },
    { d:5, cam:[1220,740,310], ov:'sun', a:[['turtlesand',1180,810,{ x2:1235, y2:848, t:[0,5] }]], fx:[[.5,'voice:turtlesand']], say:['','阿金正在散步，一點都不怕熱。'] },
    { d:5, cam:[1230,740,310], a:[['turtlesand',1215,840,{ f:-1, act:'talk' }],['cream',1130,775,{ f:1 }],['dog',1290,880,{ f:-1 }]], fx:[[.3,'voice:turtlesand']], say:['turtlesand','跟我走有影子的地方，就不會熱了。'] },
    { d:5, cam:[630,590,300], a:[['tabbywhite',600,655,{ x2:682, y2:705, t:[0,2.4], s:.9 }],['calico',560,660,{ x2:625, y2:690, t:[.4,3], s:.9, em:['♪',3] }]], fx:[[.6,'voice:tabbywhite']], say:['','市集裡，丸寶和灰灰正在玩捉迷藏。'] },
    { d:5, cam:[630,590,300], a:[['cream',585,650,{ f:1, act:'talk', s:.9 }],['calico',645,688,{ f:-1, s:.9 }],['tabbywhite',700,712,{ f:-1, s:.9 }]], fx:[[.3,'voice:cream']], say:['cream','你們有看到奇怪的腳印嗎？'] },
    { d:5, cam:[520,770,320], ov:'sun', a:[['calico',560,880,{ f:-1, act:'talk' }],['cream',455,890,{ f:1, em:['！',1] }],['tabbywhite',620,860,{ f:-1 }]], p:[['paw',500,915,20],['paw',520,902,20]], fx:[[.3,'voice:calico']], say:['calico','有！腳印走到這裡，就不見了。'] },
    { d:5, cam:[520,780,340], ov:'sun', a:[['calico',610,870,{ x2:540, y2:830, t:[0,3] }],['tabbywhite',450,850,{ x2:560, y2:900, t:[.3,3.6] }],['turtlesand',600,905,{ x2:530, y2:912, t:[0,5] }],['cream',500,920,{ x2:440, y2:890, t:[.2,3] }]], say:['','大家東找找、西找找，什麼都沒找到。'] },
    { d:4.8, cam:[520,780,260], ov:'sun', a:[['cream',520,890,{ f:-1, em:['…',.4] }]], fx:[[.5,'voice:cream']], say:['cream','是不是……真的找不到了？'] },
    { d:5, cam:[520,780,280], ov:'sun', a:[['cream',560,890,{ f:-1, em:['♥',2.6] }],['tabbywhite',475,890,{ f:1, act:'talk' }]], fx:[[.3,'voice:tabbywhite']], say:['tabbywhite','別放棄！你已經走這麼遠了，我們陪你。'] },
    { d:4.8, cam:[520,770,270], ov:'sun', a:[['dog',480,870,{ f:1, act:'dig' }]], p:[['sand',540,876,54],['puff',540,862,56,{ t:.4, end:4.8, loop:1 }]], fx:[[.3,'voice:dog'],[1.5,'boom'],[3,'boom']], say:['dog','汪！等一下，這下面有東西！'] },
    { d:4.5, cam:[530,770,310], ov:'sun', a:[['dog',480,870,{ f:1, act:'dig' }],['cream',620,880,{ f:-1, act:'hop' }],['calico',590,830,{ f:-1, act:'hop' }]], p:[['sand',545,878,78],['puff',545,862,70,{ t:0, end:4.5, loop:1 }]], fx:[[.5,'boom'],[1.8,'boom'],[3.1,'boom']], say:['','必魯挖啊挖，沙子飛得到處都是。'] },
    { d:4.5, cam:[530,770,290], a:[['dog',455,870,{ f:1, act:'hop' }],['calico',615,868,{ f:-1, em:['？',.8] }]], p:[['sand',535,878,70],['note',535,846,54,{ t:.4, bob:1 }]], fx:[[.4,'make']], say:['calico','是一張紙條！上面寫什麼？'] },
    { d:5.5, cam:[540,810,260], paper:['紐約見！','記得帶大家一起來。'], a:[], fx:[[.2,'zap']], say:['','紙條上，還有一個小小的貓掌印。'] },
    { d:5, cam:[530,780,300], a:[['tabbywhite',480,885,{ act:'talk', f:1 }],['cream',570,890,{ f:-1, em:['？',1.6] }]], fx:[[.3,'voice:tabbywhite']], say:['tabbywhite','這個掌印，我好像在哪裡看過……'] },
    { d:5.2, cam:[530,780,340], ov:'sun', a:[['cream',535,890,{ act:'hop', f:1 }],['turtlesand',455,915,{ act:'hop' }],['calico',610,872,{ f:-1, act:'hop' }],['dog',555,815,{ f:-1, act:'hop' }],['tabbywhite',460,850,{ f:1, act:'hop' }]], fx:[[.3,'win']], say:['cream','那就把所有朋友都找來，一起去紐約！'] },
    { d:6, trip:'plane', heads:['cream','dog','tabbywhite','turtlesand','calico'], a:[], fx:[[.3,'cloud']], say:['','飛機坐得滿滿的。到底是誰在紐約等大家？'] } ],
  ny: [
    { d:5, cam:[430,870,340], to:[460,870,340], a:[['cream',370,980,{ x2:510, y2:972, t:[0,3.8] }],['siam',300,985,{ x2:425, y2:968, t:[0,4] }],['dog',320,1005,{ x2:465, y2:1005, t:[0,3.8] }]], say:['','紐約到了！有黃色計程車，還有高高的大樓。'] },
    { d:5, cam:[990,680,300], a:[['scarf',945,768,{ f:1, em:['！',2] }],['bell',1025,812,{ f:-1, em:['！',2.3] }]], fx:[[2,'voice:scarf']], say:['','公園門口，喵喵和妹妹好像在等誰。'] },
    { d:5, cam:[990,680,290], a:[['scarf',1010,800,{ f:-1, act:'shake' }],['cream',940,770,{ f:1, em:['？',1.6] }]], fx:[[.3,'voice:scarf']], say:['scarf','你就是柑ㄚ？啊，我、我什麼都不知道！'] },
    { d:5, cam:[990,680,290], a:[['bell',1010,800,{ f:-1, act:'talk' }],['cream',940,770,{ f:1 }]], fx:[[.3,'voice:bell']], say:['bell','往噴水池走就對了。沒有祕密喔，真的！'] },
    { d:4.8, cam:[990,680,270], a:[['siam',960,770,{ act:'talk', em:['？',.6] }],['cream',1025,805,{ f:-1 }]], fx:[[.4,'voice:siam']], say:['siam','嗯……牠們一定知道什麼。'] },
    { d:5.2, cam:[1200,560,330], a:[['turtleleo',1235,665,{ f:-1, act:'talk', em:['！',2.6] }],['cream',1150,680,{ f:1 }]], fx:[[.3,'voice:turtleleo']], say:['turtleleo','慢慢走，不要急，那邊還沒準備……啊，沒事。'] },
    { d:5, cam:[1130,560,440], a:[['cream',1070,700,{ x2:1130, t:[0,2.6], em:['？',2.8] }],['siam',990,705,{ x2:1060, t:[0,2.8] }],['dog',1290,700,{ x2:1215, t:[0,2.6] }]], say:['','可是噴水池旁邊，一個影子都沒有。'] },
    { d:5, cam:[1130,610,280], a:[['cream',1130,705,{ f:-1, em:['…',.3] }]], fx:[[.3,'voice:cream']], say:['cream','走了六個地方，還是沒有找到……'] },
    { d:5, cam:[1130,610,290], a:[['dog',1185,712,{ f:-1, act:'hop', em:['！',.5] }],['cream',1095,705,{ f:1 }]], fx:[[.4,'voice:dog']], say:['dog','汪！等一下！我聞到了，是小魚乾！'] },
    { d:5, cam:[1130,600,340], ov:'confetti', a:[['longfold',1130,688,{ act:'hop' }],['cream',1038,715,{ f:1, em:['！',.4] }],['scarf',1224,715,{ f:-1, act:'hop' }]], p:T5, fx:[[.1,'win']], say:['longfold','驚喜！大家都到齊了！'] },
    { d:5.5, cam:[1130,600,340], a:[['longfold',1130,690,{ act:'talk' }],['cream',1038,715,{ f:1 }],['bell',1224,715,{ f:-1 }]], p:T5, fx:[[.3,'voice:longfold']], say:['longfold','對不起，小魚乾是我借走的。我想照著做一大桌！'] },
    { d:5.5, cam:[1130,600,340], a:[['longfold',1130,690,{ act:'talk', em:['♥',2] }],['cream',1038,715,{ f:1 }],['bell',1224,715,{ f:-1 }]], p:T5, fx:[[2,'ding']], say:['longfold','你每次都把小魚乾分給大家，這次換我們謝謝你。'] },
    { d:5, cam:[1130,610,280], a:[['cream',1090,705,{ f:1, act:'hop', em:['♥',.3] }],['longfold',1190,705,{ f:-1, act:'hop', em:['♥',.7] }]], fx:[[.3,'voice:cream'],[.7,'ding']], say:['cream','原來是派對！我還以為小魚乾不見了！'] },
    { d:5, cam:[1130,600,340], ov:'confetti', a:[['cream',1130,690,{ act:'talk' }],['siam',1040,712,{ act:'hop' }],['dog',1226,715,{ f:-1, act:'hop' }]], p:T5, fx:[[.3,'voice:cream']], say:['cream','小魚乾，還是大家一起吃最好吃！'] },
    { d:12, cam:[1140,470,600], to:[1140,455,540], ov:'confetti', party:1, a:[], fx:[[.2,'win'],[4,'voice:siam'],[8,'voice:dog']], say:['','24 隻一起跳舞！謝謝你陪我們走完六個地方。'] } ] };
FILMS.ny.at(-1).a = Object.keys(FRAMES).map((id, i) => { const r = Math.floor(i / 6), c = i % 6; return [id, 922 + c * 86 + (r % 2 ? 14 : -10), 565 + r * 82, { act:'dance' + (LOCK[id] ? 1 + i % 2 : i % 4), f:c < 3 ? 1 : -1, s:1.12 }]; });
const EPISODE = { taipei:'消失的小魚乾', fuji:'花瓣下的線索', paris:'麵包香的陷阱', london:'霧裡的爭吵', egypt:'沙子裡的紙條', ny:'自由女神派對' };

const PROP = {};
{ const S = s => svg0(s), svg0 = s => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 64 64"><g stroke="#4b3327" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none">${s}</g></svg>`);
  Object.assign(PROP, {
    fish:S('<path d="M8 33q16-19 36-3l12-10q-3 13 1 25l-13-9q-20 16-36-3z" fill="#e8b678"/><circle cx="18" cy="31" r="2" fill="#4b3327"/><path d="M27 25q5 8 0 16M35 27v11"/>'),
    plate:S('<ellipse cx="32" cy="50" rx="29" ry="10" fill="#fff"/><ellipse cx="32" cy="48.500" rx="19" ry="5.500" fill="#dcecf3"/>'),
    paw:S('<g fill="#8a5a3c" stroke="none"><ellipse cx="32" cy="42" rx="13" ry="10"/><circle cx="14" cy="28" r="6"/><circle cx="26" cy="19" r="6"/><circle cx="39" cy="19" r="6"/><circle cx="50" cy="28" r="6"/></g>'),
    bag:S('<path d="M14 20l5-6 6 5 7-6 7 6 6-5 5 6v38H14z" fill="#e2b67d"/><path d="M22 40a7 7 0 0 1 20 0q-10 7-20 0z" fill="#fff3d6"/><path d="M28 36l2 5M34 35l1 6"/>'),
    bread:S('<path d="M8 44Q20 14 54 12q6 4 1 11Q42 46 16 52q-9 0-8-8z" fill="#e6a85a"/><path d="M22 34l7 7M31 26l7 7M41 20l6 6" stroke="#fff3d6"/>'),
    ticket:S('<path d="M6 18h52v9a5 5 0 0 0 0 10v9H6v-9a5 5 0 0 0 0-10z" fill="#ffe9a8"/><path d="M42 18v28" stroke-dasharray="3 4"/><path d="M13 36h20l-4 5H17z" fill="#e8604f"/><path d="M23 36V23l8 10z" fill="#fff"/>'),
    note:S('<path d="M12 10h40v44H12z" fill="#fffdf7"/><path d="M19 21h26M19 29h26M19 37h15"/><circle cx="42" cy="43" r="4" fill="#e8604f"/>'),
    sand:S('<path d="M4 54q10-4 16-14 6-8 12-8 7 0 12 9 6 9 16 13z" fill="#f0cf86"/><path d="M24 46h2M34 42h2M40 49h2M30 51h2"/>'),
    petals:S('<g fill="#ffc4d3" stroke="#e58aa3" stroke-width="1.200"><ellipse cx="12" cy="46" rx="6" ry="4"/><ellipse cx="24" cy="51" rx="6" ry="4"/><ellipse cx="36" cy="45" rx="6" ry="4"/><ellipse cx="48" cy="50" rx="6" ry="4"/><ellipse cx="29" cy="41" rx="6" ry="4"/><ellipse cx="19" cy="40" rx="5" ry="3.500"/><ellipse cx="44" cy="40" rx="5" ry="3.500"/><ellipse cx="55" cy="44" rx="5" ry="3.500"/></g>'),
    puff:S('<path d="M14 47a10 10 0 0 1 1-20a14 14 0 0 1 26-5a11 11 0 0 1 11 13a7 7 0 0 1-2 12z" fill="#fff"/>'),
    table:S('<path d="M8 34h48v7H8z" fill="#fff"/><path d="M8 41q4 5 8 0q4 5 8 0q4 5 8 0q4 5 8 0q4 5 8 0q4 5 8 0" fill="#e8604f"/><path d="M13 44v17M51 44v17"/>') }); }

const Film = (() => {
  const cache = {}; const get = src => cache[src] ||= new Promise((ok, no) => { const i = new Image(); i.onload = () => { cache[src].img = i; ok(i); }; i.onerror = () => { delete cache[src]; no(); }; i.src = src; });
  const pic = src => cache[src]?.img;
  let cv, g, W, H, dpr, shots, zone, n, t, last, raf, done, fired;
  const ease = u => u < 0 ? 0 : u > 1 ? 1 : u * u * (3 - 2 * u);
  function size() { const r = cv.parentElement.getBoundingClientRect(); dpr = Math.min(devicePixelRatio || 1, 2.5); W = r.width; H = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
  function actor([id, x, y, o = {}], s, tt, time, i) {
    const extra = ART2[id], k = FRAMES[id] || 1, im0 = extra ? pic(extra) : zone == 'moon' ? pic(`m/${id}.webp`) : pic(`w/${id}-0.webp`), t0 = o.t?.[0] ?? 0, t1 = o.t?.[1] ?? 1, u = o.x2 != null || o.y2 != null ? Math.max(0, Math.min(1, (tt - t0) / (t1 - t0))) : 0;
    const X2 = o.x2 ?? x, Y2 = o.y2 ?? y; let px = x + (X2 - x) * u, py = y + (Y2 - y) * u; const moving = u > 0 && u < 1, w = (extra ? { baby:31, babyS:33, lit:50, dim:44, starm:50, shard:34, board:66 }[id] || 54 : zone == 'moon' ? id == 'dog' ? 74 : 82 : id == 'dog' ? 94 : id.startsWith('turtle') ? 70 : 80) * (o.s || 1), h = w * im0.height / im0.width;
    let face = LOCK[id] ? 1 : moving && Math.abs(X2 - x) > 5 ? Math.sign(X2 - x) : o.f ?? 1, fr = 0, rot = 0, lift = 0, sx = 1, sy = 1; const act = moving ? 'walk' : o.act || 'idle';
    const float = zone == 'moon' && !extra; if (act == 'moon' || float && act == 'walk') { lift = Math.abs(Math.sin(time * 2.1 + i * .9)) * (act == 'moon' ? 30 : 20); rot = Math.sin(time * 2.1 + i) * .05; }
    else if (id == 'board') lift = 0; else if (id == 'shard' || id == 'lit' && act == 'walk') lift = Math.sin(time * 4) * 4;
    else if (extra && act == 'walk') { lift = Math.abs(Math.sin(time * 13)) * 6; rot = .1 + Math.sin(time * 13) * .08; }
    else if (act == 'walk') { fr = 1 + Math.floor(Math.hypot(X2 - x, Y2 - y) * u / (id.startsWith('turtle') ? 7 : 10)) % k; }
    else if (act == 'idle') sy = 1 + Math.sin(time * 2.4 + i) * .012;
    else if (act == 'talk') { const q = Math.max(0, Math.sin(time * 9)); if (tt < 2.6) { lift = q * 3; sy = 1 - q * .02; } }
    else if (act == 'hop') lift = Math.abs(Math.sin(time * 5 + i * 1.3)) * 17;
    else if (act == 'shake') { px += Math.sin(time * 34) * (tt < 1.5 ? 2.2 : 0); }
    else if (act == 'dig') { fr = 1 + Math.floor(time * 9) % k; rot = .1 + Math.sin(time * 18) * .03; }
    else if (act.startsWith('dance')) { const b = time * 3.9, m = +act[5]; if (m == 0) { rot = Math.sin(b * 1.6) * .16; lift = Math.abs(Math.sin(b * 1.6)) * 6; } else if (m == 1) { lift = Math.abs(Math.sin(b * .8 + i)) * 24; sy = 1 - Math.max(0, .1 - Math.abs(Math.sin(b * .8 + i))) * 1.2; } else if (m == 2) { fr = 1 + Math.floor(b * .8) % k; px += Math.sin(b * .8) * 9; rot = Math.sin(b * .8) * .06; } else { sx = Math.cos(b * .8); sx = (sx < 0 ? -1 : 1) * (.55 + .45 * Math.abs(sx)); lift = 5; } }
    const im = extra || float ? im0 : pic(`w/${id}-${fr}.webp`) || im0;
    g.globalAlpha = .2; g.fillStyle = '#3d2c3a'; g.beginPath(); g.ellipse(px, py - 1, w * .36 * (1 - lift / 90), w * .075, 0, 0, 7); g.fill(); g.globalAlpha = 1;
    g.save(); g.translate(px, py - lift); g.rotate(rot * face); g.scale(face * sx, sy); g.drawImage(im, -w / 2, -h, w, h); g.restore();
    if (o.em && tt > o.em[1]) { const q = Math.min(1, (tt - o.em[1]) * 6), r = 15 * (q < 1 ? q * 1.2 : 1), bx = px + face * w * .3, by = py - lift - h - 14; g.fillStyle = '#fffdf7'; g.strokeStyle = '#4b3327'; g.lineWidth = 1.6; g.beginPath(); g.arc(bx, by, r, 0, 7); g.fill(); g.stroke(); g.fillStyle = '♥♪'.includes(o.em[0]) ? '#e8604f' : '#4b3327'; g.font = `${r * 1.35}px Huninn, "PingFang TC", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.em[0], bx, by + 1); }
  }
  function prop([k, x, y, s, o = {}], tt, time) { const t0 = o.t ?? -1; if (tt < t0 || tt > (o.end ?? 1e9)) return; const q = t0 >= 0 ? Math.min(1, (tt - t0) * 5) : 1; let z = s * (q < 1 ? .3 + q * .8 : 1), a = 1, dy = o.bob ? Math.sin(time * 3) * 4 : 0;
    if (k == 'puff') { const u = o.loop ? (tt - t0) * 1.6 % 1 : (tt - t0) / (o.end - t0); z = s * (.5 + u * .9); a = 1 - u; dy = -u * 18; } g.globalAlpha = a; g.drawImage(pic(PROP[k]), x - z / 2, y - z * (k == 'paw' || k == 'petals' ? .6 : .9) + dy, z, z); g.globalAlpha = 1; }
  // 旅行畫面：飛機、船、熱氣球，窗戶裡是這一集的朋友
  function trip(s, tt, time) { const G = g.createLinearGradient(0, 0, 0, H), sea = s.trip == 'boat', nt = zone[1] == '-' || zone == 'arctic'; G.addColorStop(0, nt ? '#262b5c' : '#8ecbe8'); G.addColorStop(1, nt ? '#6b6fae' : '#e8f6fb'); g.fillStyle = G; g.fillRect(0, 0, W, H);
    if (nt) { for (let i = 0; i < 60; i++) { g.globalAlpha = .45 + .5 * Math.sin(time * 2 + i * 1.7); g.fillStyle = '#fff6cf'; g.beginPath(); g.arc((i * .7549 % 1) * W, (i * .5698 % 1) * H * .7, 1 + i % 3 * .7, 0, 7); g.fill(); } g.globalAlpha = 1; const r = Math.min(W, H) * .09; g.fillStyle = '#fff1b8'; g.beginPath(); g.arc(W * .8, H * .15, r, 0, 7); g.fill(); g.fillStyle = '#303568'; g.beginPath(); g.arc(W * .8 - r * .45, H * .15 - r * .15, r * .85, 0, 7); g.fill(); }
    const cloud = (i, far) => { const z = W * (far ? .22 : .4), x = (((i * .37 - time * (far ? .03 : .09)) % 1.5 + 1.5) % 1.5) * W * 1.05 - z, y = H * (far ? .08 + i % 3 * .13 : (sea ? .1 : .62) + i % 3 * .11); g.globalAlpha = nt ? far ? .22 : .5 : far ? .7 : .95; g.drawImage(pic(PROP.puff), x, y, z, z); g.globalAlpha = 1; };
    for (let i = 0; i < 5; i++) cloud(i, 1);
    const m = Math.min(W, H * .8), u = ease(tt / 1.6), cx = W * (-.55 + 1.05 * u) + (tt > s.d - 1 ? ease((tt - s.d + 1)) * W * .25 : 0), cy = H * (sea ? .62 : .46) + Math.sin(time * 1.8) * H * .012, L = m * .84;
    const heads = (y, z, gap, ring) => s.heads.forEach((id, i) => { const x = (i - (s.heads.length - 1) / 2) * gap, b = Math.sin(time * 5 + i * 1.4) * z * .04; if (ring) { g.fillStyle = '#d8eef7'; g.beginPath(); g.arc(x, y, z * .56, 0, 7); g.fill(); g.stroke(); g.save(); g.beginPath(); g.arc(x, y, z * .56, 0, 7); g.clip(); } g.drawImage(pic(`h/${id}.webp`), x - z/2, y - z/2 + b + (ring ? z * .06 : 0), z, z); if (ring) { g.restore(); g.beginPath(); g.arc(x, y, z * .56, 0, 7); g.stroke(); } });
    g.save(); g.translate(cx, cy); g.strokeStyle = '#4b3327'; g.lineWidth = Math.max(2, m * .007); g.lineJoin = 'round';
    const P = (c, d) => { g.fillStyle = c; const q = new Path2D(d); g.save(); g.scale(L / 100, L / 100); g.lineWidth = .9; g.fill(q); g.stroke(q); g.restore(); };
    const stow = (x, y, z) => s.stow && g.drawImage(pic(ART2[s.stow]), x * L / 100, y * L / 100 + Math.sin(time * 6) * L * .008, z * L / 100, z * L / 100);
    if (s.trip == 'plane') { g.rotate(-.05); stow(-52, -42, 17); P('#e8604f', 'M-46 -6L-56 -30L-44 -30L-32 -10Z'); P('#fffdf7', 'M-52 -4Q-50 -17 -28 -17H26Q46 -17 53 0Q46 14 26 14H-28Q-48 12 -52 -4Z'); P('#9fd3ee', 'M36 -12Q45 -8 48 -3H36Z'); heads(-L * .02, L * .125, L * .148, 1); P('#e8604f', 'M-8 8L-26 32H-14L16 9Z'); }
    if (sea) { stow(-47, -11, 17); P('#fffdf7', 'M-30 -17H34V6H-30Z'); P('#e8604f', 'M10 -17V-32H22V-17Z'); heads(-L * .055, L * .115, L * .125, 1); P('#e8604f', 'M-50 5H52Q46 26 34 26H-36Q-48 22 -50 5Z'); P('#fffdf7', 'M-49 10H51L50 14H-48Z'); }
    if (s.trip == 'rocket') { g.rotate(-.12); stow(-24, -36, 18); const f = 1 + Math.sin(time * 30) * .12; P('#ffb347', `M-46 -8Q${-66 * f} -6 ${-74 * f} 0Q${-66 * f} 6 -46 8Z`); P('#ffe17a', `M-46 -4Q${-56 * f} -3 ${-60 * f} 0Q${-56 * f} 3 -46 4Z`); P('#e8604f', 'M-46 -14L-58 -30H-40L-24 -16Z'); P('#e8604f', 'M-46 14L-58 30H-40L-24 16Z'); P('#fffdf7', 'M-46 -15Q-10 -21 22 -17Q44 -13 56 0Q44 13 22 17Q-10 21 -46 15Z'); P('#e8604f', 'M34 -15Q47 -10 56 0Q47 10 34 15Q40 0 34 -15Z'); heads(0, L * .125, L * .148, 1); }
    if (s.trip == 'balloon') { g.translate(0, -L * .1); P('#ffd968', 'M0 -56C-34 -56 -42 -18 -14 14H14C42 -18 34 -56 0 -56Z'); P('#e8604f', 'M0 -56C-18 -50 -22 -14 -7 14H7C22 -14 18 -50 0 -56Z'); g.beginPath(); for (const x of [-.13, .13]) { g.moveTo(x * L, L * .14); g.lineTo(x * L * 1.9, L * .32); } g.stroke(); heads(L * .265, L * .16, L * .118); stow(29, 37, 16); P('#c98f4e', 'M-31 35H31L26 56H-26Z'); P('#e0ad6c', 'M-33 32H33V38H-33Z'); }
    g.restore();
    if (sea) for (let k = 0; k < 3; k++) { g.fillStyle = (nt ? ['#4a5aa0','#3d4c8f','#303d7a'] : ['#7fc0de','#62abd0','#4a96c0'])[k]; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W + 8; x += 8) g.lineTo(x, H * (.72 + k * .09) + Math.sin(x / W * 14 + time * (1.6 + k * .5) + k * 2) * H * .012); g.lineTo(W + 8, H); g.fill(); }
    else for (let i = 0; i < 4; i++) cloud(i, 0); }
  function overlay(k, time) { const N = k == 'confetti' ? 70 : 34, col = ['#e8604f','#ffd968','#6fa84a','#9fd3ee','#bda6e6'];
    if (k == 'fog') { for (let i = 0; i < 7; i++) { const x = ((i * .23 + time * .02 * (i % 2 ? 1 : -1)) % 1.4 + 1.4) % 1.4 * W - .2 * W, y = H * (.15 + i * .12), r = W * .55, G = g.createRadialGradient(x, y, 0, x, y, r); G.addColorStop(0, '#ffffff58'); G.addColorStop(1, '#ffffff00'); g.fillStyle = G; g.fillRect(0, 0, W, H); } return; }
    if (k == 'dark') { const G = g.createRadialGradient(W / 2, H * .55, Math.min(W, H) * .16, W / 2, H * .55, Math.max(W, H) * .6); G.addColorStop(0, '#14163a00'); G.addColorStop(1, '#14163ae0'); g.fillStyle = G; g.fillRect(0, 0, W, H); return; }
    if (k == 'snow') { g.fillStyle = '#fff'; for (let i = 0; i < 46; i++) { const y = ((i * .5698 % 1 + time * (.05 + i % 5 * .012)) % 1.05) * H, x = ((i * .7549 % 1) + Math.sin(time * .8 + i) * .02) * W; g.globalAlpha = .85; g.beginPath(); g.arc(x, y, 1.6 + i % 3 * .9, 0, 7); g.fill(); } g.globalAlpha = 1; return; }
    if (k == 'glow') { const G = g.createRadialGradient(W / 2, H * .5, 0, W / 2, H * .5, Math.max(W, H) * .6), a = .55 + Math.sin(time * 4) * .15; G.addColorStop(0, `rgba(255,240,150,${a})`); G.addColorStop(1, 'rgba(255,240,150,0)'); g.fillStyle = G; g.fillRect(0, 0, W, H); return; }
    if (k == 'fire') { for (let i = 0; i < 34; i++) { const x = ((i * .7549 + Math.sin(time * .35 + i) * .06) % 1 + 1) % 1 * W, y = H * (.1 + (i * .5698 % 1) * .8) + Math.sin(time * .9 + i * 2) * 14, a = Math.max(0, Math.sin(time * 1.6 + i * 1.3)) * .9, r = 13, G = g.createRadialGradient(x, y, 0, x, y, r); G.addColorStop(0, `rgba(240,255,150,${a})`); G.addColorStop(.25, `rgba(215,255,110,${a * .6})`); G.addColorStop(1, 'rgba(215,255,110,0)'); g.fillStyle = G; g.fillRect(x - r, y - r, r * 2, r * 2); } return; }
    if (k == 'works') { const C = ['#ffd968','#ff8fa3','#8fe0ff','#c9a6ff','#9cf0a8']; for (let i = 0; i < 5; i++) { const T = (time * .55 + i * .37) % 1, seed = Math.floor(time * .55 + i * .37) + i * 7, x = W * (.12 + (seed * .618 % 1) * .76), y = H * (.08 + (seed * .381 % 1) * .24), R = Math.min(W, H) * .2 * (1 - Math.pow(1 - T, 3)); g.globalAlpha = Math.min(1, (1 - T) * 1.6); for (let q = 0; q < 2; q++) { g.fillStyle = C[(seed + q) % 5]; for (let j = 0; j < 14; j++) { const w = j * Math.PI / 7 + q * .22, z = R * (q ? .55 : 1); g.beginPath(); g.arc(x + Math.cos(w) * z, y + Math.sin(w) * z + T * T * 22, 3.4 * (1 - T * .5), 0, 7); g.fill(); } } } g.globalAlpha = 1; return; }
    if (k == 'sun') { const G = g.createRadialGradient(W * .85, 0, 0, W * .85, 0, W * .9); G.addColorStop(0, '#fff1a8cc'); G.addColorStop(1, '#fff1a800'); g.fillStyle = G; g.fillRect(0, 0, W, H); return; }
    for (let i = 0; i < N; i++) { const a = i * .618 % 1, sp = .1 + (i * .37 % 1) * .12, y = ((a + time * sp) % 1.1) * H, x = ((i * .757 % 1) + Math.sin(time * 1.3 + i) * .03) * W; g.save(); g.translate(x, y); g.rotate(time * 2 + i); g.fillStyle = k == 'petal' ? '#ffc4d3' : col[i % 5]; g.beginPath(); k == 'petal' ? g.ellipse(0, 0, 6, 3.6, 0, 0, 7) : g.rect(-4, -2.5, 8, 5 * Math.abs(Math.cos(time * 5 + i)) + 1); g.fill(); g.restore(); } }
  const fadeOut = (s, idx, tt) => { const fade = Math.max(0, 1 - tt * 4, idx == shots.length - 1 ? 0 : 1 - (s.d - tt) * 5); if (fade > 0) { g.fillStyle = `rgba(255,253,247,${fade})`; g.fillRect(0, 0, W, H); } };
  function render(idx, tt, time) { const s = shots[idx]; if (s.trip) { g.setTransform(dpr, 0, 0, dpr, 0, 0); g.imageSmoothingQuality = 'high'; trip(s, tt, time); return fadeOut(s, idx, tt); } const a = s.cam, b = s.to || a, u = ease(tt / s.d), c = [0,1,2].map(i => (a[i] + (b[i] - a[i]) * u) * (i == 2 && !s.party ? .78 : 1) + (i == 1 && !s.party ? 55 : 0)), im = pic(`film/${zone}.webp`);
    const k = Math.max(W / 1536, H / 1024, Math.min(W / c[2], H / (c[2] * 1.28))), hw = W / 2 / k, hh = H / 2 / k, x = Math.min(1536 - hw, Math.max(hw, c[0])), y = Math.min(1024 - hh, Math.max(hh, c[1]));
    g.setTransform(dpr * k, 0, 0, dpr * k, dpr * (W / 2 - x * k), dpr * (H / 2 - y * k)); g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, 1536, 1024);
    if (s.party) { g.fillStyle = zone[1] == '-' ? '#fffdf71c' : zone == 'moon' ? '#1d1f4f70' : '#fffdf766'; g.fillRect(0, 0, 1536, 1024); }
    const flat = (s.p || []).filter(p => /paw|petals/.test(p[0])), rest = (s.p || []).filter(p => !/paw|petals/.test(p[0])); flat.forEach(p => prop(p, tt, time));
    const items = [...s.a.map((q, i) => ({ y:(q[3]?.y2 ?? q[2]), f:() => actor(q, s, tt, time, i) })), ...rest.map(p => ({ y:p[2] + (p[0] == 'fish' || p[4]?.up ? 60 : 0), f:() => prop(p, tt, time) }))].sort((m, q) => m.y - q.y); items.forEach(i => i.f());
    g.setTransform(dpr, 0, 0, dpr, 0, 0); if (s.ov) overlay(s.ov, time);
    if (s.paper) { const q = Math.min(1, tt * 3), w = Math.min(W * .82, H * .8) * (.6 + .4 * ease(q)); g.save(); g.translate(W / 2, H / 2); g.rotate(-.04); g.fillStyle = '#4b332755'; g.fillRect(-w/2 + 6, -w*.36 + 8, w, w * .72); g.fillStyle = '#fffdf7'; g.strokeStyle = '#4b3327'; g.lineWidth = 3; g.beginPath(); g.rect(-w/2, -w*.36, w, w*.72); g.fill(); g.stroke(); g.fillStyle = '#4b3327'; g.textAlign = 'center'; g.textBaseline = 'middle'; const p3 = s.paper.length > 2; s.paper.forEach((l, i) => { g.font = `${w * (i ? .072 : .13)}px Huninn, "PingFang TC", sans-serif`; g.fillText(l, 0, w * (p3 ? [-.2, -.03, .09][i] : i ? .06 : -.13)); }); g.drawImage(pic(PROP.paw), w * .29, w * (p3 ? .17 : .14), w * .16, w * .16); g.restore(); }
    fadeOut(s, idx, tt); }
  function caption() { const s = shots[n], w = s.say[0]; document.getElementById('fwho').innerHTML = w ? `<img src="${ART2[w] || `h/${w}.webp`}" alt=""><b>${s.say[2] || { rat:'神秘老鼠', shade:'？？？', baby:'小老鼠', lit:'小亮', dim:'小亮', starm:'小亮' }[w] || NAMES[w]}</b>` : ''; document.getElementById('ftxt').textContent = s.say[1]; document.getElementById('fdot').innerHTML = shots.map((_, i) => `<i class="${i <= n ? 'on' : ''}"></i>`).join(''); fired = new Set(); }
  function next() { if (n >= shots.length - 1) return end(); n++; t = 0; caption(); }
  function end() { if (!raf) return; cancelAnimationFrame(raf); raf = 0; document.getElementById('film').hidden = true; const d = done; done = null; d?.(); }
  let clock = 0; function loop(now) { raf = requestAnimationFrame(loop); const dt = Math.max(0, Math.min(.05, (now - last) / 1000)); last = now; t += dt; clock += dt; const s = shots[n];
    for (const [i, [at, k]] of (s.fx || []).entries()) if (t >= at && !fired.has(i)) { fired.add(i); const v = k.split(':'); v[1] ? Sound.fx('voice', v[1], IDS.indexOf(v[1])) : Sound.fx(v[0], v[0] == 'pop' ? n + i : undefined); }
    render(n, Math.min(t, s.d), clock); if (t >= s.d) next(); }
  async function load(z) { const ids = new Set(FILMS[z].flatMap(s => s.a.map(a => a[0])).filter(id => !ART2[id])); await Promise.all([get(`film/${z}.webp`), ...FILMS[z].flatMap(s => s.heads || []).map(id => get(`h/${id}.webp`)), ...Object.values(PROP).map(get), ...['board','rat','baby','shade','lit','dim','starm','ratS','babyS'].map(k => get(ART2[k])), ...(z == 'moon' ? IDS.map(id => get(`m/${id}.webp`)) : []), ...(z == 'moon' ? [] : [...ids]).flatMap(id => Array.from({ length:FRAMES[id] + 1 }, (_, k) => get(`w/${id}-${k}.webp`)))]); }
  return { async play(z, cb) { zone = z; shots = FILMS[z]; n = 0; t = 0; done = cb; const f = document.getElementById('film'); f.hidden = false; cv = document.getElementById('fcv'); g = cv.getContext('2d'); size(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height);
      document.getElementById('fttl').textContent = `第 ${ZONES.findIndex(q => q[0] == z) + 1} 集・${EPISODE[z]}`; document.getElementById('fwho').innerHTML = ''; document.getElementById('ftxt').textContent = '載入中…'; document.getElementById('fdot').innerHTML = ''; raf = -1;
      try { await load(z); } catch (e) { if (done == cb) end(); return; } if (done != cb || f.hidden) return; Sound.song(/ny$/.test(z) ? 'home' : z); caption(); last = performance.now(); raf = requestAnimationFrame(loop); },
    next: () => raf > 0 && next(), end, size: () => cv && !document.getElementById('film').hidden && size(), load, _at(z, i, tt) { zone = z; shots = FILMS[z]; n = i; render(i, tt, tt + i * 3); caption(); }, _init() { cv = document.getElementById('fcv'); g = cv.getContext('2d'); size(); } };
})();
