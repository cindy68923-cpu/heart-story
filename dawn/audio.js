// 背景音樂與音效
const AU=(()=>{let c,m,bus,on=true,mode='';
 const f=n=>440*2**((n-69)/12);
 function init(){if(c){c.resume&&c.resume();return}try{c=new(window.AudioContext||webkitAudioContext)();m=c.createGain();m.gain.value=on?.8:0;m.connect(c.destination);bus=c.createGain();bus.gain.value=.62;bus.connect(m);swap();VO.load().catch(()=>{}).then(()=>Object.keys(TR).reduce((p,k)=>p.then(()=>get(k)),Promise.resolve()))}catch(e){}}
 function o(type,fr,t,d,v,to,dst){const x=c.createOscillator(),g=c.createGain();x.type=type;x.frequency.setValueAtTime(fr,t);if(to)x.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.04,d/4));g.gain.exponentialRampToValueAtTime(.0001,t+d);x.connect(g);g.connect(dst||m);x.start(t);x.stop(t+d+.05)}
 function nz(t,d,v,fq,q=1,dst){const n=c.sampleRate*d|0,b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);const s=c.createBufferSource(),l=c.createBiquadFilter(),g=c.createGain();s.buffer=b;l.type='bandpass';l.frequency.value=fq;l.Q.value=q;g.gain.value=v;s.connect(l);l.connect(g);g.connect(dst||m);s.start(t)}
 // 五首原創配樂；檔案前後各多 0.5 秒，循環時才不會有接縫
 const TR={suspense:[58.1818,.62],street:[48,.66],fight:[39.4521,.95],boss:[45.7143,1],safe:[50.5263,.62]},BUF={};let cur=null;
 function get(k){return BUF[k]||(BUF[k]=fetch('audio/'+k+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((y,n)=>c.decodeAudioData(b,y,n))).catch(()=>{delete BUF[k];return null}))}
 async function swap(){if(!c)return;const k=mode,t=c.currentTime,o=cur;if(o&&o.k===k)return;const fast=k==='fight'||k==='boss';
  if(o){cur=null;o.g.gain.cancelScheduledValues(t);o.g.gain.setValueAtTime(o.g.gain.value,t);o.g.gain.linearRampToValueAtTime(0,t+(fast?.35:1.4));o.s.stop(t+1.5)}
  if(!k)return;const b=await get(k);if(!b||mode!==k||cur)return;const s=c.createBufferSource(),g=c.createGain(),n=c.currentTime;s.buffer=b;s.loop=true;s.loopStart=.5;s.loopEnd=.5+TR[k][0];s.connect(g);g.connect(bus);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(TR[k][1],n+(fast?.12:1.6));s.start(n,.5);cur={k,s,g}}
 const S={heart(){o('sine',62,c.currentTime,.16,.55,38);o('sine',56,c.currentTime+.2,.16,.4,36)},ok(){[72,76,79].forEach((n,i)=>o('triangle',f(n),c.currentTime+i*.07,.25,.2))},no(){o('sawtooth',160,c.currentTime,.4,.2,70)},hit(){nz(c.currentTime,.18,.6,900,.8);o('sine',190,c.currentTime,.2,.4,50)},pick(){o('square',f(79),c.currentTime,.08,.08);o('square',f(86),c.currentTime+.08,.14,.08)},groan(){o('sawtooth',95,c.currentTime,1.1,.14,58);o('sawtooth',99,c.currentTime,1.1,.12,55);nz(c.currentTime,.9,.2,420,3)},door(){nz(c.currentTime,.5,.4,240,1);o('sine',80,c.currentTime+.1,.3,.35,45)},noise(){for(let i=0;i<5;i++)nz(c.currentTime+i*.14,.13,.3,1500+i*300,2)},step(){nz(c.currentTime,.05,.09,260,1)},tap(){o('sine',620,c.currentTime,.05,.06)},win(){[69,72,76,81].forEach((n,i)=>o('triangle',f(n),c.currentTime+i*.13,.5,.2))}};
 const decode=b=>new Promise((y,n)=>c.decodeAudioData(b,y,n));
 function voice(b,end){const x=c.createBufferSource(),g=c.createGain();x.buffer=b;g.gain.value=1.5;x.connect(g);g.connect(c.destination);x.onended=end;x.start();return x}
 function duck(q){if(!c)return;const t=c.currentTime;bus.gain.cancelScheduledValues(t);bus.gain.setTargetAtTime(q?.14:.62,t,.12)}
 let rn=null;function rain(q){if(!c||!!rn===q)return;if(!q){const x=rn;rn=null;x.g.gain.setTargetAtTime(0,c.currentTime,.4);x.s.stop(c.currentTime+2);return}const n=c.sampleRate*3|0,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;const s=c.createBufferSource(),l=c.createBiquadFilter(),g=c.createGain();s.buffer=b;s.loop=true;l.type='bandpass';l.frequency.value=1500;l.Q.value=.35;g.gain.value=0;g.gain.setTargetAtTime(.075,c.currentTime,.8);s.connect(l);l.connect(g);g.connect(bus);s.start();rn={s,g}}
 return{init,rain,decode,voice,duck,bgm(x){if(x!==mode){mode=x;swap()}},get now(){return cur&&cur.k},play(k){if(c&&on)try{S[k]()}catch(e){}},toggle(){on=!on;if(m)m.gain.value=on?.8:0;return on},get on(){return on}}})();
// 單字與例句發音：預先錄好的美式女聲（audio/voice.json），不靠瀏覽器念
const VO=(()=>{let data=null,src=null,no=0;
 const load=()=>data||(data=fetch('audio/voice.json').then(r=>{if(!r.ok)throw 0;return r.json()}).catch(e=>{data=null;throw e}));
 const stop=()=>{no++;if(src){try{src.stop()}catch(e){}src=null}AU.duck(false)};
 function tts(t){try{const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.9;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
 async function play(key,text){AU.init();stop();const me=no;try{const d=await load();if(!d[key])throw 0;const b=atob(d[key]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);const buf=await AU.decode(a.buffer);if(me!==no)return;src=AU.voice(buf,()=>{if(me===no){src=null;AU.duck(false)}});AU.duck(true)}catch(e){if(me===no)tts(text)}}
 return{play,stop,load,get on(){return!!src}}})();
