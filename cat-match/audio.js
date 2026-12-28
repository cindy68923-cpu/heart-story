// 背景音樂與音效，全部由瀏覽器即時合成，沒有外部音檔。旋律皆為原創。
const Sound = (() => {
  let ac, out, mus, fx, on = true, song = null, next = 0, step = 0, pass = 0, timer;
  const N = { C:0, D:2, E:4, F:5, G:7, A:9, B:11 };
  const hz = s => { const m = /^([A-G])([#b]?)(\d)$/.exec(s); return 440 * 2 ** ((N[m[1]] + (m[2]=='#') - (m[2]=='b') + (m[3]-4)*12 - 9) / 12); };
  // 旋律：「音名 拍數」，- 是休止。bass 每拍一格；chord 每小節一組。
  const SONGS = {
    home:  { bpm:92, beats:4, lead:'box', pad:'box',
      mel:'E5 1 G5 1 A5 1 G5 1 E5 1.5 D5 .5 C5 2 D5 1 E5 1 G5 1 E5 1 D5 3 - 1 E5 1 G5 1 C6 1.5 A5 .5 G5 1 E5 1 A5 2 F5 1 E5 1 D5 1 B4 1 C5 3 - 1',
      ch:['C3 E4 G4','A2 E4 A4','F2 F4 A4','G2 D4 G4','C3 E4 G4','F2 F4 A4','G2 F4 B4','C3 E4 G4'] },
    taipei:{ bpm:112, beats:4, lead:'flute', pad:'mar', drum:1,
      mel:'G5 .5 A5 .5 G5 .5 E5 .5 D5 1 E5 1 G5 1 A5 .5 G5 .5 E5 2 D5 .5 E5 .5 G5 1 A5 1 C6 1 A5 .5 G5 .5 E5 1 D5 2 G5 .5 A5 .5 C6 1 D6 .5 C6 .5 A5 1 G5 1 E5 .5 G5 .5 A5 2 E5 .5 D5 .5 C5 1 D5 1 E5 .5 D5 .5 C5 3 - 1',
      ch:['C3 E4 G4','A2 E4 A4','D3 F4 A4','G2 D4 G4','C3 E4 G4','F2 F4 A4','G2 D4 G4','C3 E4 G4'] },
    fuji:  { bpm:72, beats:4, lead:'koto', pad:'koto',
      mel:'A4 1 B4 .5 C5 .5 E5 2 F5 1 E5 1 C5 1 B4 1 A4 1.5 B4 .5 C5 1 B4 1 A4 3 - 1 E5 1 F5 .5 E5 .5 C5 1 E5 1 A5 2 F5 1 E5 1 C5 1 B4 .5 C5 .5 B4 1 F4 1 E4 3 - 1',
      ch:['A2 E3 A3','F2 C4 E4','A2 E3 C4','E2 B3 E4','A2 E4 A4','F2 C4 F4','E2 B3 E4','A2 E3 A3'] },
    paris: { bpm:138, beats:3, lead:'acc', pad:'gtr',
      mel:'E5 2 D5 1 C5 2 B4 1 A4 1 C5 1 E5 1 A5 3 G5 2 F5 1 E5 2 D5 1 C5 1 D5 1 E5 1 D5 3 F5 2 E5 1 D5 2 C5 1 B4 1 D5 1 F5 1 E5 3 C5 1 E5 1 A5 1 G#5 2 B4 1 A4 3 - 3',
      ch:['A2 C4 E4','A2 C4 E4','F2 C4 F4','D3 D4 F4','C3 E4 G4','C3 E4 G4','G2 D4 G4','G2 B3 F4','D3 D4 F4','D3 D4 F4','G2 B3 F4','C3 E4 G4','F2 C4 A4','E2 B3 G#4','A2 C4 E4','A2 C4 E4'] },
    london:{ bpm:100, beats:4, lead:'box', pad:'gtr', drum:2,
      mel:'D5 1 G5 1 G5 .5 A5 .5 B5 1 A5 1 F#5 1 D5 2 E5 1 G5 1 C6 .5 B5 .5 A5 1 B5 1 G5 1 A5 2 D5 1 G5 1 B5 1 D6 1 C6 1 A5 1 E5 2 D5 .5 E5 .5 F#5 1 A5 1 F#5 1 G5 3 - 1',
      ch:['G2 D4 B4','D3 D4 A4','C3 E4 G4','D3 F#4 A4','G2 D4 B4','C3 E4 A4','D3 F#4 C5','G2 D4 B4'] },
    egypt: { bpm:96, beats:4, lead:'oud', pad:'oud', drum:3,
      mel:'D5 1 Eb5 .5 F#5 .5 G5 1 F#5 .5 Eb5 .5 D5 2 C5 1 D5 1 Eb5 .5 F#5 .5 G5 1 A5 1 Bb5 1 A5 3 - 1 Bb5 .5 A5 .5 G5 1 F#5 1 Eb5 1 G5 .5 F#5 .5 Eb5 1 D5 2 C5 .5 D5 .5 Eb5 1 F#5 1 Eb5 1 D5 3 - 1',
      ch:['D3 A3 D4','D3 A3 F#4','G2 D4 G4','D3 A3 D4','G2 D4 Bb4','C3 G3 Eb4','C3 G3 Eb4','D3 A3 D4'] },
    ny:    { bpm:118, beats:4, lead:'vib', pad:'gtr', drum:4, swing:1,
      mel:'C5 .5 E5 .5 G5 1 A5 .5 G5 .5 E5 1 Eb5 .5 E5 .5 C5 1 A4 2 F5 .5 A5 .5 C6 1 B5 .5 A5 .5 F5 1 G5 1.5 E5 .5 D5 2 E5 .5 G5 .5 B5 1 A5 1 G5 1 F5 .5 E5 .5 D5 1 A5 2 G5 .5 F5 .5 D5 1 B4 1 D5 1 C5 3 - 1',
      ch:['C3 E4 B4','A2 G4 C5','D3 F4 C5','G2 F4 B4','C3 E4 B4','D3 F4 C5','G2 F4 B4','C3 E4 A4'] },
    holland:{ bpm:144, beats:3, lead:'flute', pad:'gtr',
      mel:'G4 1 C5 1 E5 1 G5 2 E5 1 F5 1 E5 1 D5 1 B4 3 G4 1 B4 1 D5 1 F5 2 D5 1 E5 1 D5 1 C5 1 G4 3 G4 1 C5 1 E5 1 A5 2 G5 1 F5 1 A5 1 F5 1 D5 3 G5 2 F5 1 E5 1 D5 1 B4 1 C5 3 - 3',
      ch:['C3 E4 G4','C3 E4 G4','G2 D4 F4','G2 D4 G4','G2 B3 F4','G2 D4 F4','C3 E4 G4','C3 E4 G4','C3 E4 G4','F2 C4 A4','F2 C4 A4','D3 F4 A4','G2 D4 G4','G2 D4 F4','C3 E4 G4','C3 E4 G4'] },
    taj:   { bpm:88, beats:4, lead:'oud', pad:'koto', drum:3,
      mel:'C5 1 E5 .5 F#5 .5 G5 2 A5 .5 G5 .5 F#5 .5 E5 .5 F#5 2 E5 1 C5 .5 E5 .5 G5 1 B5 1 A5 3 - 1 C6 1 B5 .5 A5 .5 G5 1 F#5 1 E5 .5 F#5 .5 G5 1 E5 2 D5 .5 E5 .5 F#5 1 E5 .5 D5 .5 B4 1 C5 3 - 1',
      ch:['C3 G3 E4','D3 A3 F#4','C3 G3 E4','D3 A3 F#4','A2 E4 A4','C3 G3 E4','D3 A3 F#4','C3 G3 E4'] },
    venice:{ bpm:112, beats:3, lead:'acc', pad:'gtr',
      mel:'D5 2 F#5 1 A5 3 G5 1 F#5 1 E5 1 F#5 3 B4 2 D5 1 G5 3 F#5 1 E5 1 D5 1 E5 3 D5 2 F#5 1 B5 3 A5 1 G5 1 F#5 1 G5 3 E5 2 G5 1 F#5 2 E5 1 D5 3 - 3',
      ch:['D3 F#4 A4','D3 F#4 A4','A2 E4 G4','D3 F#4 A4','G2 D4 B4','G2 D4 B4','E3 G4 B4','A2 E4 G4','D3 F#4 A4','B2 F#4 B4','D3 F#4 A4','G2 D4 B4','E3 G4 B4','A2 E4 G4','D3 F#4 A4','D3 F#4 A4'] },
    sydney:{ bpm:108, beats:4, lead:'mar', pad:'gtr', drum:1, swing:1,
      mel:'A4 .5 C5 .5 F5 1 A5 1 G5 .5 F5 .5 D5 1 F5 1 C5 2 Bb4 .5 D5 .5 F5 1 G5 .5 A5 .5 G5 1 A5 3 - 1 C6 1 A5 .5 F5 .5 G5 1 A5 1 F5 .5 D5 .5 C5 1 D5 2 Bb4 .5 C5 .5 D5 1 G5 1 E5 1 F5 3 - 1',
      ch:['F2 C4 A4','Bb2 D4 F4','Bb2 D4 G4','F2 C4 A4','F2 C4 A4','D3 F4 A4','G2 E4 Bb4','F2 C4 A4'] },
    arctic:{ bpm:76, beats:4, lead:'box', pad:'vib',
      mel:'B4 1 E5 1 G5 1 B5 1 A5 1.5 G5 .5 F#5 2 E5 1 G5 1 C6 1 B5 1 G5 3 - 1 A5 1 B5 .5 A5 .5 F#5 1 D5 1 G5 1.5 F#5 .5 E5 2 C5 1 E5 1 F#5 1 D#5 1 E5 3 - 1',
      ch:['E3 G4 B4','D3 F#4 A4','C3 E4 G4','G2 D4 B4','D3 F#4 A4','E3 G4 B4','B2 F#4 A4','E3 G4 B4'] },
    moon:  { bpm:80, beats:4, lead:'vib', pad:'box',
      mel:'E5 1.5 B5 .5 A5 2 G5 1 F#5 1 D5 2 E5 1.5 G5 .5 C6 2 B5 3 - 1 A5 1.5 E5 .5 C6 1 B5 1 G5 2 F#5 1 E5 1 F#5 1 A5 1 G5 1 D5 1 E5 3 - 1',
      ch:['C3 E4 B4','G2 D4 B4','A2 E4 C5','E3 G4 B4','A2 E4 C5','C3 E4 G4','D3 F#4 A4','C3 E4 B4'] }
  };
  for (const k of ['taipei','fuji','paris','london','egypt','ny']) SONGS['n-' + k] = { ...SONGS[k], bpm: Math.round(SONGS[k].bpm * .84), lead: SONGS[k].lead == 'vib' ? 'box' : 'vib', pad: SONGS[k].beats == 3 ? 'gtr' : 'box', drum: k == 'ny' ? 1 : 0 };   // 夜晚版：慢一點、柔一點
  for (const k in SONGS) { const s = SONGS[k], t = s.mel.split(' '); let at = 0; s.notes = [];
    for (let i = 0; i < t.length; i += 2) { const d = +t[i+1]; if (t[i] != '-') s.notes.push([at, t[i], d]); at += d; }
    s.len = s.ch.length * s.beats; }
  const init = () => { if (ac) return; ac = new (window.AudioContext || window.webkitAudioContext)();
    out = ac.createDynamicsCompressor(); out.connect(ac.destination);
    mus = ac.createGain(); mus.gain.value = .3; mus.connect(out); fx = ac.createGain(); fx.gain.value = .55; fx.connect(out); };
  const tone = (dst, type, f, t, a, peak, dec, f2) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dec); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec); o.connect(g).connect(dst); o.start(t); o.stop(t + a + dec + .05); return o; };
  let nb; const noise = (dst, t, dec, peak, hp) => { if (!nb) { nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random()*2-1; }
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nb; f.type = 'highpass'; f.frequency.value = hp;
    g.gain.setValueAtTime(peak, t); g.gain.exponentialRampToValueAtTime(.0001, t + dec); s.connect(f).connect(g).connect(dst); s.start(t); s.stop(t + dec); };
  const play = (ins, f, t, d, v) => {
    if (ins == 'box') { tone(mus,'sine',f,t,.004,v*.5,1.3); tone(mus,'sine',f*3,t,.003,v*.12,.4); tone(mus,'sine',f*5.4,t,.002,v*.04,.15); }
    else if (ins == 'mar') { tone(mus,'sine',f,t,.004,v*.55,.4); tone(mus,'sine',f*4,t,.002,v*.12,.09); }
    else if (ins == 'vib') { tone(mus,'sine',f,t,.006,v*.55,.5+d*.5); tone(mus,'triangle',f*2,t,.004,v*.1,.3); }
    else if (ins == 'koto') { tone(mus,'triangle',f*1.02,t,.003,v*.5,1.5,f); tone(mus,'sawtooth',f,t,.002,v*.08,.18); }
    else if (ins == 'oud') { tone(mus,'triangle',f/2,t,.003,v*.5,.7); tone(mus,'sawtooth',f/2,t,.002,v*.12,.22); }
    else if (ins == 'gtr') { tone(mus,'triangle',f,t,.004,v*.4,.45); }
    else { const g = ac.createGain(), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = ins == 'acc' ? 2200 : 1500;
      const L = d * .92, p = ins == 'acc' ? .13 : .34; g.gain.setValueAtTime(.0001,t); g.gain.linearRampToValueAtTime(v*p, t+.05); g.gain.setValueAtTime(v*p, t+L*.7); g.gain.linearRampToValueAtTime(.0001, t+L+.08);
      lp.connect(g).connect(mus); for (const k of (ins == 'acc' ? [1,1.006,.5] : [1])) { const o = ac.createOscillator(); o.type = ins == 'acc' ? 'sawtooth' : 'triangle'; o.frequency.value = f*k;
        if (ins == 'flute') { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 5.2; lg.gain.value = f*.006; l.connect(lg).connect(o.frequency); l.start(t); l.stop(t+L+.1); }
        o.connect(lp); o.start(t); o.stop(t+L+.1); } } };
  // 一次排好半拍的音
  const sched = () => { if (!song || !on || ac.state != 'running') return; const s = SONGS[song], half = 30 / s.bpm;
    if (next < ac.currentTime) next = ac.currentTime + .08;
    while (next < ac.currentTime + .7) { const b = step / 2, bar = Math.floor(b / s.beats), pos = b - bar * s.beats, c = s.ch[bar].split(' '), t = next + (s.swing && step % 2 ? half * .3 : 0);
      if (pass % 4 != 3) for (const [at, n, d] of s.notes) if (at == b) { play(s.lead, hz(n), t, d * half * 2, .8); if (pass % 4 == 2 && s.lead != 'acc') play('box', hz(n) * 2, t, d, .12); }
      if (pos == 0) play(s.pad == 'mar' ? 'vib' : s.pad, hz(c[0]), t, 1, .8);
      else if (s.beats == 4 && pos == 2) play(s.pad, hz(c[0]) * 1.5, t, 1, .45);
      if (s.beats == 3 ? pos == 1 || pos == 2 : (s.pad == 'box' || s.pad == 'koto' || s.pad == 'mar') ? pos % 1 == .5 || pos == 1 || pos == 3 : pos == 1 || pos == 3 || (s.drum == 3 && pos == 2.5))
        { if (s.beats == 4 && /box|koto|mar/.test(s.pad)) play(s.pad, hz(c[1 + (step % 2)]), t, 1, .28); else { play(s.pad, hz(c[1]), t, 1, .3); play(s.pad, hz(c[2]), t, 1, .3); } }
      const D = s.drum; if (D == 1 || D == 4) { if (pos % 1 == 0 || D == 4) noise(mus, t, .05, pos % 2 == 1 ? .1 : .045, 6000); }
      if (D == 2 && pos % 2 == 1) noise(mus, t, .06, .06, 3000);
      if (D == 3) { if (pos == 0 || pos == 1.5 || pos == 2) tone(mus,'sine',150,t,.003,pos ? .3 : .5,.16,70); if (pos % 1 == .5 || pos == 1 || pos == 3) noise(mus, t, .035, .07, 4000); }
      next += half; if (++step >= s.len * 2) { step = 0; pass++; } } };
  const meow = (t, p, L) => { const o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain(), lp = ac.createBiquadFilter(); o.type = 'sawtooth';
    o.frequency.setValueAtTime(430*p,t); o.frequency.linearRampToValueAtTime(700*p,t+L*.35); o.frequency.linearRampToValueAtTime(420*p,t+L);
    f.type = 'bandpass'; f.Q.value = 2.2; f.frequency.setValueAtTime(700,t); f.frequency.linearRampToValueAtTime(1900,t+L*.4); f.frequency.linearRampToValueAtTime(800,t+L);
    lp.type = 'lowpass'; lp.frequency.value = 3600; g.gain.setValueAtTime(.0001,t); g.gain.linearRampToValueAtTime(.5,t+L*.18); g.gain.setValueAtTime(.45,t+L*.55); g.gain.linearRampToValueAtTime(.0001,t+L);
    o.connect(f).connect(lp).connect(g).connect(fx); o.start(t); o.stop(t+L+.05); };
  const fxs = {
    find(id, i) { const t = ac.currentTime + .02;
      if (id == 'dog') for (const d of [0,.2]) { tone(fx,'sawtooth',420,t+d,.008,.35,.13,170); noise(fx,t+d,.07,.12,900); }
      else if (id.startsWith('turtle')) for (const [d,f] of [[0,330],[.13,260],[.26,390]]) tone(fx,'sine',f,t+d,.004,.5,.14,f*.8);
      else meow(t, .85 + (i * 7 % 10) * .05, .42 + (i * 3 % 5) * .06);
      fxs.ding(.3); },
    ding(d=0) { const t = ac.currentTime + .02 + d; [784,988,1319].forEach((f,i) => tone(fx,'sine',f,t+i*.07,.004,.22,.45)); },
    miss() { tone(fx,'sine',300,ac.currentTime+.01,.004,.12,.08,220); },
    swap() { tone(fx,'sine',420,ac.currentTime+.01,.004,.16,.09,560); },
    pop(n) { const t = ac.currentTime + .01, f = 392 * 2 ** (Math.min(n - 1, 9) * 2 / 12); tone(fx,'triangle',f,t,.004,.3,.16); tone(fx,'sine',f*1.5,t+.05,.004,.22,.2); },
    boom() { const t = ac.currentTime + .01; noise(fx,t,.22,.18,700); tone(fx,'sine',240,t,.004,.4,.25,70); },
    zap() { const t = ac.currentTime + .01; for (let i = 0; i < 7; i++) tone(fx,'sine',660*2**(i*2/12),t+i*.045,.004,.2,.2); },
    make() { const t = ac.currentTime + .02; [659,880,1175].forEach((f,i) => tone(fx,'sine',f,t+i*.06,.004,.22,.3)); },
    voice(id, i) { const t = ac.currentTime + .02; if (id == 'rat') for (const [d,f] of [[0,1500],[.13,1900]]) tone(fx,'triangle',f,t+d,.006,.2,.1,f*1.35); else if (id == 'dog') for (const d of [0,.2]) { tone(fx,'sawtooth',420,t+d,.008,.35,.13,170); noise(fx,t+d,.07,.12,900); }
      else if (id.startsWith('turtle')) for (const [d,f] of [[0,330],[.13,260],[.26,390]]) tone(fx,'sine',f,t+d,.004,.5,.14,f*.8); else meow(t, .85 + (i * 7 % 10) * .05, .42 + (i * 3 % 5) * .06); },
    lose() { const t = ac.currentTime + .05; [[440,0],[392,.2],[330,.4]].forEach(([f,d]) => tone(fx,'triangle',f,t+d,.01,.3,.45)); },
    cloud() { const t = ac.currentTime + .02; [523,587,659,784,880,1047,1175,1319].forEach((f,i) => tone(fx,'sine',f,t+i*.08,.01,.2,.7)); },
    win() { const t = ac.currentTime + .05; [[523,0],[659,.14],[784,.28],[1047,.42],[784,.62],[1047,.76],[1319,.9]].forEach(([f,d]) => { tone(fx,'triangle',f,t+d,.006,.35,.7); tone(fx,'sine',f/2,t+d,.006,.2,.7); }); }
  };
  return {
    wake() { try { init(); if (ac.state != 'running') ac.resume(); if (!timer) timer = setInterval(sched, 150); } catch (e) {} },
    song(s) { if (s != song) { song = s; step = pass = 0; next = 0; } },
    set(v) { on = v; if (ac) mus.gain.value = v ? .3 : 0; }, get on() { return on; },
    fx(n, ...a) { if (on && ac && ac.state == 'running') fxs[n](...a); },
    hush(h) { if (ac) h ? ac.suspend() : ac.resume(); }
  };
})();
