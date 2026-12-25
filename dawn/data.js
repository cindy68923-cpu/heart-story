// 第 1 集題庫：高職 B1 L5（P98–101）15 個單字＋7 個片語。中文意思依課本。
// 每句格式：[英文句（___ 是空格）, 正解, [三個干擾選項], 中文翻譯]
// 版本：換課本時改這裡和下面的題庫
const VER={id:'V',name:'高職版',key:'dawn_ep1',root:'dawn_ep1',part:1,parts:[1]};
const WORDS=[
{id:'difficulty',pos:'n.',zh:'困難',sp:2,s:[
 ["My leg was hurt, so I had ___ walking up the stairs.","difficulty",["blessing","shelter","talent"],"我的腿受傷了，所以上樓梯有困難。"],
 ["Grandma is 80, but she can use a smartphone without ___.","difficulty",["blessing","shelter","image"],"奶奶八十歲了，但她用智慧型手機沒有困難。"],
 ["The box was too heavy, and we had ___ moving it.","difficulty",["customer","shelter","blessing"],"箱子太重了，我們很難搬動它。"]]},
{id:'otherwise',pos:'adv.',zh:'否則',sp:0,s:[
 ["We need to leave now; ___, the zombies will find us.","otherwise",["instead","at first","forever"],"我們現在得離開，否則喪屍會找到我們。"],
 ["Take a coat with you; ___, you may catch a cold.","otherwise",["at last","forever","instead"],"帶件外套，否則你可能會感冒。"],
 ["Keep your phone off; ___, it will ring and wake everyone up.","otherwise",["at first","at last","forever"],"手機要關機，否則它會響，把大家都吵醒。"]]},
{id:'aware',pos:'adj.',zh:'知道的',sp:2,s:[
 ["Ben was listening to music, so he wasn't ___ of the danger behind him.","aware",["awake","crowded","exhausted"],"Ben 在聽音樂，所以沒有察覺到身後的危險。"],
 ["Are you ___ that the store is closed today?","aware",["crowded","exhausted","awake"],"你知道這家店今天沒開嗎？"],
 ["Everyone should be ___ of the rules before entering the shelter.","aware",["crowded","exhausted","unique"],"進入避難所前，每個人都應該知道規則。"]]},
{id:'eventually',pos:'adv.',zh:'終於',sp:1,s:[
 ["It took hours, but we ___ found a safe place.","eventually",["forever","otherwise","anymore"],"花了好幾個小時，但我們終於找到安全的地方。"],
 ["Tom ate junk food every day, and he ___ got sick.","eventually",["otherwise","forever","anymore"],"Tom 每天吃垃圾食物，最後終於生病了。"],
 ["The rain was heavy, but it ___ stopped at midnight.","eventually",["forever","otherwise","anymore"],"雨下得很大，但終於在半夜停了。"]]},
{id:'confirm',pos:'v.',zh:'確認',sp:2,s:[
 ["Please call the hotel to ___ your room for tonight.","confirm",["approach","adopt","inspire"],"請打電話給飯店，確認你今晚的房間。"],
 ["The doctor did a test to ___ that the boy was not sick.","confirm",["adopt","approach","awake"],"醫生做了檢查，確認男孩沒有生病。"],
 ["Check the map again to ___ that this is the right way.","confirm",["adopt","approach","inspire"],"再看一次地圖，確認這條路是對的。"]]},
{id:'scared',pos:'adj.',zh:'害怕的',sp:0,s:[
 ["My little sister is ___ of the dark, so she sleeps with the light on.","scared",["crowded","exhausted","awake"],"我妹妹怕黑，所以她開著燈睡覺。"],
 ["Don't be ___. This dog won't bite you.","scared",["crowded","unique","awake"],"別怕，這隻狗不會咬你。"],
 ["The loud noise made the children ___, and they started to cry.","scared",["crowded","confident","patient"],"巨大的聲響讓孩子們很害怕，他們哭了起來。"]]},
{id:'approach',pos:'v.',zh:'靠近',sp:3,s:[
 ["Winter is ___, so we need warmer clothes.","approaching",["adopting","confirming","complaining"],"冬天快到了，所以我們需要更暖的衣服。"],
 ["The bus is ___. Get your card ready.","approaching",["adopting","confirming","nodding off"],"公車快到了，把卡片準備好。"],
 ["Footsteps were ___ in the dark, so we hid under the desks.","approaching",["adopting","confirming","nodding off"],"黑暗中腳步聲越來越近，所以我們躲到桌子底下。"]],
 spx:["Something strange began to ___ in the dark.","approach","有奇怪的東西開始在黑暗中靠近。"]},
{id:'shelter',pos:'n.',zh:'收容避難所',sp:0,s:[
 ["We stayed in a ___ until the storm was over.","shelter",["blessing","customer","difficulty"],"我們待在避難所，直到暴風雨結束。"],
 ["Many dogs without owners live in the animal ___.","shelter",["blessing","success","customer"],"許多沒有主人的狗住在動物收容所。"],
 ["The school gym was used as a ___ after the flood.","shelter",["talent","customer","period"],"水災過後，學校體育館被當成避難所。"]]},
{id:'crowded',pos:'adj.',zh:'擁擠的',sp:0,s:[
 ["The bus was so ___ that I couldn't move.","crowded",["aware","unique","confident"],"公車太擠了，我動都動不了。"],
 ["The night market is always ___ on weekends.","crowded",["patient","aware","exhausted"],"夜市每到週末總是很擁擠。"],
 ["Let's go early. The store will be ___ with people by noon.","crowded",["aware","awake","patient"],"我們早點去吧，中午前店裡就會擠滿人。"]]},
{id:'forever',pos:'adv.',zh:'永遠',sp:1,s:[
 ["Canned food lasts long, but it won't last ___.","forever",["otherwise","eventually","at first"],"罐頭可以放很久，但不會永遠不壞。"],
 ["I will remember this day ___.","forever",["anymore","otherwise","at first"],"我會永遠記得這一天。"],
 ["This is just a part-time job. I won't work here ___.","forever",["at first","otherwise","all of a sudden"],"這只是打工，我不會永遠在這裡工作。"]]},
{id:'terrified',pos:'adj.',zh:'受到驚嚇的',sp:0,s:[
 ["The ___ cat hid under the car and didn't come out for hours.","terrified",["crowded","confident","successful"],"那隻受到驚嚇的貓躲在車底下，好幾個小時都不出來。"],
 ["I was ___ when I saw a hand come out of the dark.","terrified",["crowded","unique","successful"],"看到一隻手從黑暗中伸出來，我嚇壞了。"],
 ["She was so ___ of the monster that she couldn't say a word.","terrified",["exhausted","crowded","awake"],"她被怪物嚇得一句話都說不出來。"]]},
{id:'exhausted',pos:'adj.',zh:'精疲力竭的',sp:0,s:[
 ["After running for two hours, we were all ___.","exhausted",["crowded","unique","adopted"],"跑了兩個小時後，我們全都精疲力竭。"],
 ["Dad worked all night, so he was ___ this morning.","exhausted",["crowded","unique","aware"],"爸爸工作了一整晚，所以今天早上精疲力竭。"],
 ["The nurses were ___ because they hadn't slept for two days.","exhausted",["crowded","unique","confident"],"護理師們精疲力竭，因為她們兩天沒睡了。"]]},
{id:'awake',pos:'v. / adj.',zh:'醒來；醒著的',sp:2,s:[
 ["I ___ at five when the dog started barking.","awoke",["adopted","confirmed","approached"],"狗開始叫的時候，我在五點醒來。"],
 ["The baby ___ when the door closed with a loud bang.","awoke",["adopted","confirmed","inspired"],"門砰的一聲關上時，寶寶醒了。"],
 ["Drink some tea if you want to stay ___ tonight.","awake",["crowded","unique","exhausted"],"如果你今晚想保持清醒，就喝點茶。"]]},
{id:'adopt',pos:'v.',zh:'領養',sp:0,s:[
 ["Lily wants to ___ a dog from the shelter.","adopt",["confirm","focus","complain"],"Lily 想從收容所領養一隻狗。"],
 ["The couple have no children, so they plan to ___ a little girl.","adopt",["confirm","focus","complain"],"這對夫妻沒有孩子，所以他們打算領養一個小女孩。"],
 ["Instead of buying a pet, you can ___ one.","adopt",["confirm","complain","focus"],"你可以用領養代替購買寵物。"]]},
{id:'blessing',pos:'n.',zh:'幸運的事',sp:0,s:[
 ["It was a ___ that nobody got hurt in the car accident.","blessing",["shelter","customer","difficulty"],"車禍中沒有人受傷，真是幸運。"],
 ["Having a friend like you is a real ___.","blessing",["shelter","customer","period"],"有你這樣的朋友真是一件幸運的事。"],
 ["We found clean water today. What a ___!","blessing",["shelter","customer","difficulty"],"我們今天找到乾淨的水，真是太幸運了！"]]},
{id:'used to',ph:1,pos:'片語',zh:'過去經常',s:[
 ["This street ___ be busy, but now it is empty.","used to",["nods off","takes care of","turns out"],"這條街過去很熱鬧，但現在空無一人。"],
 ["Grandpa ___ smoke, but he doesn't anymore.","used to",["took care of","nodded off","turned out"],"爺爺過去經常抽菸，但現在不抽了。"],
 ["We ___ play basketball in this gym every Friday, but now it is a shelter.","used to",["took care of","nodded off","turned out"],"我們過去每週五都在這座體育館打籃球，但它現在是避難所。"]]},
{id:'take care of',ph:1,pos:'片語',zh:'照顧',s:[
 ["Can you ___ my dog while I am away?","take care of",["nod off","used to","turn out"],"我不在的時候，你可以照顧我的狗嗎？"],
 ["The nurse will ___ the sick students.","take care of",["used to","nod off","turn out"],"護理師會照顧生病的學生。"],
 ["You should ___ yourself and get more sleep.","take care of",["turn out","used to","nod off"],"你應該照顧好自己，多睡一點。"]]},
{id:'at first',ph:1,pos:'片語',zh:'起初',s:[
 ["___, I thought it was a joke, but then everyone started running.","At first",["At last","As a result","Forever"],"起初我以為是開玩笑，但後來大家都開始跑。"],
 ["The game was difficult ___, but now I play it well.","at first",["at last","anymore","forever"],"這個遊戲起初很難，但現在我玩得很好。"],
 ["Amy was shy ___, but later she became our class leader.","at first",["at last","anymore","forever"],"Amy 起初很害羞，但後來她當上了班長。"]]},
{id:'not… anymore',ph:1,pos:'片語',zh:'不再',s:[
 ["It isn't safe here ___. Let's go!","anymore",["at last","eventually","at first"],"這裡不再安全了，我們走！"],
 ["I don't live in Taipei ___. I moved to Hualien last year.","anymore",["at last","at first","all of a sudden"],"我不再住台北了，我去年搬到花蓮。"],
 ["The phone doesn't work ___ because the battery is dead.","anymore",["at first","at last","eventually"],"手機不能用了，因為電池沒電了。"]]},
{id:'all of a sudden',ph:1,pos:'片語',zh:'突然',s:[
 ["The lights went out ___, and everyone screamed.","all of a sudden",["anymore","otherwise","no longer"],"燈突然熄滅，大家都尖叫起來。"],
 ["We were walking quietly when ___ a zombie jumped out.","all of a sudden",["anymore","otherwise","no longer"],"我們正安靜地走著，突然一隻喪屍跳了出來。"],
 ["___, the door opened, but nobody was there.","All of a sudden",["Anymore","No longer","Otherwise"],"門突然打開了，但那裡沒有人。"]]},
{id:'at last',ph:1,pos:'片語',zh:'最後',s:[
 ["After walking for ten hours, we reached the shelter ___.","at last",["at first","anymore","otherwise"],"走了十個小時後，我們最後抵達了避難所。"],
 ["I looked for my keys all morning, and ___ I found them in my bag.","at last",["at first","anymore","otherwise"],"我整個早上都在找鑰匙，最後在包包裡找到了。"],
 ["___, the rain stopped after three days.","At last",["At first","Anymore","Otherwise"],"三天後，雨最後停了。"]]},
{id:'nod off',ph:1,pos:'片語',zh:'打瞌睡',s:[
 ["Don't ___! You have to watch the door tonight.","nod off",["used to","turn out","adopt"],"別打瞌睡！你今晚得守著門。"],
 ["The class was so boring that some students ___.","nodded off",["turned out","used to","adopted"],"那堂課太無聊了，有些學生打起瞌睡。"],
 ["He was so tired that he ___ during the movie.","nodded off",["turned out","took care of","used to"],"他太累了，看電影時打起瞌睡。"]]}
];
// 句型題：高職版換下學期課本時再加
const PATS=[];
// 意思相近，不能同時出現在同一題的選項
const SAME=[['eventually','at last'],['scared','terrified']];
// 對話裡的題目
const DQ={
 d1:['shelter',"Attention! If you can hear this, go to a ___ at once.","shelter",["blessing","customer","difficulty"],"注意！如果你聽得到，請立刻前往避難所。"],
 d2:['awake',"You're still ___? Good. The others can't even talk.","awake",["crowded","unique","successful"],"你還醒著？很好。其他人連話都不會說了。"],
 d3:['scared',"I'm not ___ of zombies. I'm just tired of running.","scared",["awake","crowded","unique"],"我不是怕喪屍，我只是跑累了。"],
 d4:['take care of',"Let me see your arm. I'm a nursing student, and I can ___ you.","take care of",["used to","nod off","turn out"],"手臂給我看看。我是護理科學生，我可以照顧你。"],
 d5:['used to',"They ___ be able to talk, but the virus ate their words.","used to",["took care of","nodded off","turned out"],"他們過去會說話，但病毒吃掉了他們的語言。"],
 d6:['confirm',"Wait. Let me ___ that this medicine is still safe.","confirm",["adopt","approach","complain"],"等等，讓我確認這個藥還安不安全。"],
 d7:['otherwise',"Prove that you can still talk; ___, you can't come in.","otherwise",["instead","at first","at last"],"證明你還能說話，否則你不能進來。"],
 d8:['at last',"___, good news! The lab is sending us a vaccine.","At last",["At first","Anymore","Otherwise"],"終於有好消息了！研究所要送疫苗來給我們。"]
};
