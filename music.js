// Nhạc nền tự tạo bằng Web Audio (OfflineAudioContext) – không dùng file, không vướng bản quyền.
// Mỗi bản: nhịp (bpm), vòng hợp âm, và các nhạc cụ tổng hợp (trống, bass, pad, arp, piano…).

export const TRACKS = {
  news:      { name: 'Nhịp tin nóng (dồn dập)', bpm: 112 },
  tech:      { name: 'Công nghệ (synth)', bpm: 122 },
  lofi:      { name: 'Lofi chill', bpm: 80 },
  upbeat:    { name: 'Tươi vui (quảng cáo)', bpm: 118 },
  corporate: { name: 'Sang trọng / BĐS', bpm: 100 },
  calm:      { name: 'Trầm lắng', bpm: 68 },
  moc:       { name: 'Mộc (đàn tranh, sáo)', bpm: 63 },
  guitar:    { name: 'Guitar mộc, thong thả', bpm: 84 },
  xua:       { name: 'Ngày xưa (piano, hộp nhạc)', bpm: 72 },
  thien:     { name: 'Thiền (chuông bát, sáo trầm)', bpm: 46 },
};

const mf = m => 440 * Math.pow(2, (m - 69) / 12);
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

class Engine {
  constructor(oc, seed) {
    this.oc = oc; this.r = rng(seed);
    const comp = oc.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 3; comp.attack.value = 0.01; comp.release.value = 0.2;
    this.master = oc.createGain(); this.master.gain.value = 0.8; this.master.connect(comp).connect(oc.destination);
    this.rev = oc.createConvolver(); this.rev.buffer = this.ir(2.4); this.revSend = oc.createGain(); this.revSend.gain.value = 0.28;
    this.revSend.connect(this.rev).connect(this.master);
    const n = oc.sampleRate * 2, nb = oc.createBuffer(1, n, oc.sampleRate), d = nb.getChannelData(0); for (let i = 0; i < n; i++) d[i] = this.r() * 2 - 1; this.noise = nb;
  }
  ir(sec) {
    const oc = this.oc, n = Math.floor(oc.sampleRate * sec), b = oc.createBuffer(2, n, oc.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (this.r() * 2 - 1) * Math.pow(1 - i / n, 3.2); }
    return b;
  }
  out(gain, pan = 0, rev = 0.25) {
    const g = this.oc.createGain(); g.gain.value = gain;
    const p = this.oc.createStereoPanner(); p.pan.value = pan; g.connect(p).connect(this.master);
    if (rev > 0) { const s = this.oc.createGain(); s.gain.value = rev; p.connect(s).connect(this.revSend); }
    return g;
  }
  // nốt tổng hợp: nhiều oscillator lệch nhẹ + lọc thấp + ADSR
  note(m, t, dur, o = {}) {
    const oc = this.oc, f = mf(m), g = oc.createGain(), lp = oc.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = o.cut || 2400; lp.Q.value = o.q || 0.7;
    if (o.cutEnv) { lp.frequency.setValueAtTime(o.cutEnv, t); lp.frequency.exponentialRampToValueAtTime(o.cut || 800, t + Math.min(dur, o.cutT || 0.25)); }
    const A = o.a ?? 0.005, R = o.r ?? 0.15, peak = o.g ?? 0.2, sus = o.s ?? 0.7;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + A);
    if (o.decay) g.gain.exponentialRampToValueAtTime(Math.max(0.0001, peak * sus), t + A + o.decay);
    g.gain.setValueAtTime(Math.max(0.0001, peak * (o.decay ? sus : 1)), t + Math.max(A, dur - 0.001));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + R);
    lp.connect(g).connect(o.dest || this.master);
    const dets = o.det || [0];
    for (const dt of dets) {
      const os = oc.createOscillator(); os.type = o.type || 'sawtooth'; os.frequency.value = f; os.detune.value = dt;
      const og = oc.createGain(); og.gain.value = 1 / dets.length; os.connect(og).connect(lp);
      os.start(t); os.stop(t + dur + R + 0.05);
    }
    if (o.sub) { const so = oc.createOscillator(); so.type = 'sine'; so.frequency.value = f / 2; const sg = oc.createGain(); sg.gain.value = o.sub; so.connect(sg).connect(lp); so.start(t); so.stop(t + dur + R + 0.05); }
  }
  // piano điện / piano: sine + họa âm, tắt dần
  keys(m, t, dur, o = {}) {
    const oc = this.oc, f = mf(m), g = oc.createGain(), peak = o.g ?? 0.16;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + 0.006); g.gain.exponentialRampToValueAtTime(peak * 0.35, t + 0.4);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + (o.r ?? 0.6));
    if (o.trem) { const l = oc.createOscillator(), lg = oc.createGain(); l.frequency.value = o.trem; lg.gain.value = peak * 0.25; l.connect(lg).connect(g.gain); l.start(t); l.stop(t + dur + 1); }
    g.connect(o.dest || this.master);
    [[1, 'sine', 1], [2, 'sine', 0.35], [3, 'triangle', 0.12], [4.01, 'sine', 0.06]].forEach(([h, ty, a]) => {
      const os = oc.createOscillator(); os.type = ty; os.frequency.value = f * h; const og = oc.createGain(); og.gain.value = a;
      os.connect(og).connect(g); os.start(t); os.stop(t + dur + (o.r ?? 0.6) + 0.05);
    });
  }
  // dây gảy kiểu đàn tranh: bật nhanh, ngân dài, hơi nhấn cao độ ở đầu nốt
  tranh(m, t, o = {}) {
    const oc = this.oc, hz = mf(m), peak = o.g ?? 0.12, D = o.d ?? 1.9;
    [[1, 1, D], [2, 0.5, D * 0.6], [3, 0.26, D * 0.4], [4.02, 0.14, D * 0.26], [6.05, 0.06, D * 0.16]].forEach(([h, a, d]) => {
      const os = oc.createOscillator(), g = oc.createGain(); os.type = 'sine'; os.frequency.setValueAtTime(hz * h * 1.012, t); os.frequency.exponentialRampToValueAtTime(hz * h, t + 0.05);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak * a, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + d); os.connect(g).connect(o.dest || this.master); os.start(t); os.stop(t + d + 0.05);
    });
  }
  // guitar dây nylon: ấm, tắt nhanh hơn đàn tranh
  gui(m, t, o = {}) {
    const oc = this.oc, hz = mf(m), peak = o.g ?? 0.1, D = o.d ?? 1.3;
    [[1, 1, D], [2, 0.32, D * 0.55], [3, 0.12, D * 0.35], [4, 0.05, D * 0.2]].forEach(([h, a, d]) => { const os = oc.createOscillator(), g = oc.createGain(); os.type = h === 1 ? 'triangle' : 'sine'; os.frequency.value = hz * h; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak * a, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + d); os.connect(g).connect(o.dest || this.master); os.start(t); os.stop(t + d + 0.05); });
    this.nz(t, 0.02, peak * 0.12, 'bandpass', 1800, 1, o.dest);
  }
  // chuông bát: vài họa âm lệch, ngân rất dài
  bat(m, t, o = {}) {
    const oc = this.oc, hz = mf(m), peak = o.g ?? 0.14, D = o.d ?? 9;
    [[1, 1, D], [1.004, 0.6, D], [2.71, 0.34, D * 0.6], [5.15, 0.13, D * 0.32], [8.4, 0.05, D * 0.16]].forEach(([h, a, d]) => { const os = oc.createOscillator(), g = oc.createGain(); os.frequency.value = hz * h; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak * a, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d); os.connect(g).connect(o.dest || this.master); os.start(t); os.stop(t + d + 0.05); });
  }
  // sáo: sine rung nhẹ, có chút hơi
  sao(m, t, dur, o = {}) {
    const oc = this.oc, hz = mf(m), g = oc.createGain(), peak = o.g ?? 0.05, l = oc.createOscillator(), lg = oc.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + 0.16); g.gain.setValueAtTime(peak, t + Math.max(0.2, dur - 0.25)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.3); g.connect(o.dest || this.master);
    l.frequency.value = 4.8; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(hz * 0.007, t + 0.6); l.connect(lg); l.start(t); l.stop(t + dur + 0.4);
    [[1, 1], [2, 0.16], [3, 0.05]].forEach(([h, a]) => { const os = oc.createOscillator(), og = oc.createGain(); os.frequency.value = hz * h; lg.connect(os.frequency); og.gain.value = a; os.connect(og).connect(g); os.start(t); os.stop(t + dur + 0.4); });
    this.nz(t, 0.3, peak * 0.22, 'bandpass', hz * 2, 2, o.dest);
  }
  kick(t, v = 0.9, dest) {
    const oc = this.oc, o = oc.createOscillator(), g = oc.createGain();
    o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.13);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.38);
    o.connect(g).connect(dest || this.master); o.start(t); o.stop(t + 0.42);
  }
  nz(t, dur, v, type, freq, q = 0.8, dest) {
    const oc = this.oc, s = oc.createBufferSource(); s.buffer = this.noise;
    const f = oc.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = oc.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(dest || this.master); s.start(t, this.r() * 1.5); s.stop(t + dur + 0.02);
  }
  snare(t, v = 0.5, dest) { this.nz(t, 0.18, v, 'bandpass', 1900, 0.9, dest); const o = this.oc.createOscillator(), g = this.oc.createGain(); o.frequency.value = 190; g.gain.setValueAtTime(v * 0.6, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.1); o.connect(g).connect(dest || this.master); o.start(t); o.stop(t + 0.12); }
  clap(t, v = 0.45, dest) { for (let i = 0; i < 3; i++) this.nz(t + i * 0.011, 0.14 - i * 0.02, v * (1 - i * 0.2), 'bandpass', 1300, 1.2, dest); }
  hat(t, v = 0.12, open = false, dest) { this.nz(t, open ? 0.22 : 0.045, v, 'highpass', 7500, 0.7, dest); }
  shaker(t, v = 0.06, dest) { this.nz(t, 0.06, v, 'bandpass', 5200, 1.5, dest); }
  crackle(dur, dest) { for (let t = 0; t < dur; t += 0.03 + this.r() * 0.25) this.nz(t, 0.004, 0.05 + this.r() * 0.05, 'highpass', 2500, 0.5, dest); }
}

// vòng hợp âm (midi), mỗi hợp âm 1 nhịp lớn (bar)
const CH = {
  news: [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]],          // Am F C G
  tech: [[52, 55, 59], [48, 52, 55], [55, 59, 62], [50, 54, 57]],          // Em C G D
  lofi: [[55, 58, 62, 65], [48, 52, 55, 58], [53, 57, 60, 64], [50, 53, 57, 60]], // Gm7 C7 Fmaj7 Dm7
  upbeat: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]],        // C G Am F
  corporate: [[55, 59, 62], [50, 54, 57], [52, 55, 59], [48, 52, 55]],     // G D Em C
  moc: [[50, 57, 62, 66], [47, 54, 59, 62], [43, 50, 55, 59], [45, 52, 57, 64]], // Rê ngũ cung: D Bm G A
  guitar: [[48, 55, 60, 64], [45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59]], // C Am F G
  xua: [[53, 57, 60, 65], [50, 57, 62, 65], [46, 53, 58, 62], [48, 55, 58, 64]],    // F Dm Bb C7
  thien: [[38, 45, 50, 57], [38, 45, 52, 57], [38, 43, 50, 55], [38, 45, 50, 54]],  // giữ nền Rê
  calm: [[53, 57, 60, 64], [57, 60, 64, 67], [58, 62, 65, 69], [48, 52, 55, 58]], // Fmaj7 Am7 Bbmaj7 C7
};

function arrange(E, id, nBars, dur) {
  const T = TRACKS[id], beat = 60 / T.bpm, bar = beat * 4, chords = CH[id];
  const pad = E.out(0.5, 0, 0.5), bass = E.out(0.75, 0, 0.05), lead = E.out(0.45, 0.15, 0.35), drums = E.out(0.85, 0, 0.08), hats = E.out(0.6, -0.2, 0.05), keysO = E.out(0.6, -0.1, 0.4);
  for (let b = 0; b < nBars; b++) {
    const t0 = b * bar, ch = chords[b % chords.length], root = ch[0] - 12, full = b >= 2, r = E.r;
    if (id === 'news') {
      ch.forEach(m => E.note(m, t0, bar, { det: [-8, 8], cut: 1400, a: 0.3, r: 0.6, g: 0.06, dest: pad }));
      for (let i = 0; i < 8; i++) E.note(root, t0 + i * beat / 2, beat / 2 * 0.8, { type: 'sawtooth', cut: 520, cutEnv: 1600, cutT: 0.12, g: 0.17, r: 0.05, sub: 0.6, dest: bass });
      const motif = [0, 7, 12, 7, 0, 7, 15, 12]; for (let i = 0; i < 8; i++) if (i % 2 === 0 || full) E.note(ch[0] + 12 + motif[i], t0 + i * beat / 2, beat / 4, { type: 'square', cut: 2600, g: 0.035, r: 0.12, dest: lead });
      if (full) { for (let i = 0; i < 4; i++) E.kick(t0 + i * beat, 0.8, drums); E.snare(t0 + beat, 0.25, drums); E.snare(t0 + 3 * beat, 0.25, drums); }
      for (let i = 0; i < 8; i++) E.hat(t0 + i * beat / 2 + beat / 4, full ? 0.1 : 0.06, false, hats);
      if (b % 4 === 3) E.nz(t0 + bar - beat, beat, 0.08, 'highpass', 3000, 0.5, hats);
    } else if (id === 'tech') {
      ch.forEach(m => E.note(m + 12, t0, bar, { det: [-12, 0, 12], cut: 1800, a: 0.4, r: 0.8, g: 0.045, dest: pad }));
      const arp = [ch[0], ch[1], ch[2], ch[0] + 12, ch[2], ch[1]];
      for (let i = 0; i < 16; i++) E.note(arp[i % arp.length] + 12, t0 + i * beat / 4, beat / 4 * 0.7, { type: 'sawtooth', cut: 1500 + 1300 * Math.sin((b * 16 + i) / 22) ** 2, q: 4, g: 0.05, r: 0.08, dest: lead });
      [0, 1.5, 2.5, 3].forEach(x => E.note(root, t0 + x * beat, beat * 0.45, { type: 'square', cut: 420, g: 0.15, r: 0.05, sub: 0.7, dest: bass }));
      if (full) { for (let i = 0; i < 4; i++) E.kick(t0 + i * beat, 0.85, drums); E.clap(t0 + beat, 0.35, drums); E.clap(t0 + 3 * beat, 0.35, drums); }
      for (let i = 0; i < 16; i++) E.hat(t0 + i * beat / 4, (i % 4 === 2 ? 0.1 : 0.045) * (full ? 1 : 0.6), i % 8 === 6 && full, hats);
    } else if (id === 'lofi') {
      const sw = beat / 2 * 0.62;
      ch.forEach((m, k) => E.keys(m, t0 + k * 0.025, bar * 0.92, { g: 0.07, trem: 4.5, r: 0.9, dest: keysO }));
      if (b % 2 === 1) [ch[3] + 12, ch[2] + 12, ch[1] + 12].forEach((m, k) => E.keys(m, t0 + beat * 2 + k * beat / 2, beat, { g: 0.045, r: 0.5, dest: keysO }));
      E.note(root, t0, beat * 1.8, { type: 'sine', cut: 600, g: 0.22, r: 0.2, dest: bass }); E.note(ch[2] - 12, t0 + beat * 2.5, beat * 1.2, { type: 'sine', cut: 600, g: 0.18, r: 0.2, dest: bass });
      if (full) { E.kick(t0, 0.7, drums); E.kick(t0 + beat * 2.5, 0.55, drums); E.snare(t0 + beat, 0.22, drums); E.snare(t0 + beat * 3, 0.22, drums); }
      for (let i = 0; i < 4; i++) { E.hat(t0 + i * beat, 0.05, false, hats); E.hat(t0 + i * beat + sw, 0.035, false, hats); }
    } else if (id === 'upbeat') {
      ch.forEach(m => [0, 1.5, 2, 3.5].forEach(x => E.note(m + 12, t0 + x * beat, beat * 0.3, { type: 'triangle', cut: 3000, g: 0.035, r: 0.15, dest: pad })));
      const mel = [[0, 12], [0.5, 14], [1, 16], [2, 19], [2.5, 16], [3, 14]], off = (b % 4) === 3 ? -2 : 0;
      if (full) mel.forEach(([x, iv]) => E.note(ch[0] + iv + off, t0 + x * beat, beat * 0.35, { type: 'square', cut: 3200, g: 0.04, r: 0.12, dest: lead }));
      for (let i = 0; i < 8; i++) E.note(i % 2 ? root + 12 : root, t0 + i * beat / 2, beat / 2 * 0.6, { type: 'triangle', cut: 900, g: 0.2, r: 0.05, sub: 0.4, dest: bass });
      if (full) { for (let i = 0; i < 4; i++) E.kick(t0 + i * beat, 0.8, drums); E.clap(t0 + beat, 0.38, drums); E.clap(t0 + 3 * beat, 0.38, drums); }
      for (let i = 0; i < 16; i++) E.shaker(t0 + i * beat / 4, i % 2 ? 0.05 : 0.03, hats);
    } else if (id === 'corporate') {
      ch.forEach(m => E.note(m, t0, bar, { det: [-6, 6], type: 'sawtooth', cut: 1100, a: 0.6, r: 1, g: 0.05, dest: pad }));
      const ap = [ch[0], ch[1], ch[2], ch[0] + 12, ch[2], ch[1], ch[0] + 12, ch[2] + 12];
      ap.forEach((m, i) => E.keys(m + 12, t0 + i * beat / 2, beat / 2, { g: 0.06, r: 0.5, dest: keysO }));
      E.note(root, t0, beat * 2, { type: 'sine', cut: 500, g: 0.22, dest: bass }); E.note(root, t0 + beat * 2.5, beat * 1.3, { type: 'sine', cut: 500, g: 0.18, dest: bass });
      if (full) { E.kick(t0, 0.6, drums); E.kick(t0 + beat * 2, 0.5, drums); E.clap(t0 + beat, 0.18, drums); E.clap(t0 + beat * 3, 0.18, drums); for (let i = 0; i < 8; i++) E.hat(t0 + i * beat / 2, 0.035, false, hats); }
    } else if (id === 'moc') { // đàn tranh rải ngũ cung, sáo thưa, không trống
      const N = [[62, 66, 69, 74, 71, 69], [59, 62, 66, 71, 69, 66], [55, 62, 67, 71, 69, 67], [57, 64, 69, 73, 71, 69]][b % 4], at = [0, 0.5, 1, 1.5, 2.5, 3.25];
      N.forEach((m, i) => { if (i < 4 || b % 2 === 0 || r() > 0.4) E.tranh(m, t0 + at[i] * beat + r() * 0.02, { g: 0.1 - i * 0.008, dest: keysO }); });
      E.tranh(ch[0], t0, { g: 0.13, d: 3, dest: bass }); E.tranh(ch[1], t0 + beat * 2, { g: 0.07, d: 2.4, dest: bass });
      ch.slice(1).forEach(m => E.note(m, t0, bar, { det: [-5, 5], type: 'triangle', cut: 700, a: 1.4, r: 2, g: 0.022, dest: pad }));
      if (full) [[[78, 0.5, 2.2], [76, 3, 0.9]], [[74, 0, 2.6]], [[71, 1, 1], [74, 2, 1.8]], [[73, 0, 1.4], [76, 2, 1.6]]][b % 4].forEach(([m, x, d]) => E.sao(m, t0 + x * beat, d * beat, { g: 0.04, dest: lead }));
    } else if (id === 'guitar') { // guitar rải ngón, bass nhẹ, không trống
      const p = [0, 2, 3, 2, 1, 2, 3, 2]; p.forEach((k, i) => E.gui(ch[k] + (k ? 0 : 0), t0 + i * beat / 2 + r() * 0.012, { g: (i % 4 === 0 ? 0.11 : 0.07), dest: keysO }));
      E.gui(ch[0] - 12, t0, { g: 0.12, d: 1.8, dest: bass }); E.gui(ch[1] - 12, t0 + beat * 2, { g: 0.08, d: 1.5, dest: bass });
      if (full) [[[72, 0.5], [76, 1.5], [74, 3]], [[72, 0.5], [69, 2]], [[69, 0], [72, 1.5], [77, 3]], [[74, 0.5], [71, 2]]][b % 4].forEach(([m, x]) => E.gui(m, t0 + x * beat, { g: 0.06, d: 1.7, dest: lead }));
    } else if (id === 'xua') { // piano chậm, hộp nhạc điểm xa
      ch.forEach((m, k) => E.keys(m, t0 + k * 0.06, bar * 0.9, { g: 0.055, r: 1.4, dest: keysO }));
      [ch[2] + 12, ch[3] + 12, ch[1] + 24, ch[3] + 12].forEach((m, i) => { if (i || full) E.keys(m, t0 + (i + 0.5) * beat, beat, { g: 0.035, r: 1, dest: keysO }); });
      E.note(root, t0, bar * 0.9, { type: 'sine', cut: 400, g: 0.13, a: 0.08, r: 0.5, dest: bass });
      if (full) [[[84, 0], [81, 1.5], [77, 3]], [[81, 0.5], [77, 2]], [[82, 0], [77, 1.5], [74, 3]], [[76, 0.5], [79, 2]]][b % 4].forEach(([m, x]) => E.tranh(m, t0 + x * beat, { g: 0.03, d: 1.5, dest: lead }));
    } else if (id === 'thien') { // chuông bát mỗi hai ô nhịp, nền trầm, sáo rất thưa
      if (b % 2 === 0) E.bat(b % 4 ? 57 : 62, t0, { g: 0.13, d: 8, dest: keysO });
      E.note(ch[0], t0, bar, { det: [-4, 4], type: 'triangle', cut: 320, a: 1.6, r: 2.4, g: 0.11, dest: bass });
      ch.slice(1).forEach(m => E.note(m, t0, bar, { det: [-6, 0, 6], type: 'triangle', cut: 620, a: 2, r: 2.6, g: 0.03, dest: pad }));
      if (full) [[[69, 1, 2.6]], [[66, 0.5, 1.4], [64, 2, 1.8]], [[62, 1, 2.6]], [[64, 0.5, 1.2], [66, 2, 1.8]]][b % 4].forEach(([m, x, d]) => E.sao(m, t0 + x * beat, d * beat, { g: 0.042, dest: lead }));
    } else { // calm
      ch.forEach(m => E.note(m, t0, bar, { det: [-7, 0, 7], type: 'sawtooth', cut: 900, a: 1.2, r: 2, g: 0.04, dest: pad }));
      const pick = [ch[3] + 12, ch[1] + 12, ch[2] + 12, ch[0] + 24];
      pick.forEach((m, i) => { if ((b + i) % 2 === 0 || i === 0) E.keys(m, t0 + i * beat + r() * 0.03, beat * 1.5, { g: 0.05, r: 1.2, dest: keysO }); });
      E.note(root, t0, bar * 0.95, { type: 'sine', cut: 400, g: 0.16, a: 0.2, r: 0.6, dest: bass });
    }
  }
  if (id === 'lofi') E.crackle(dur, E.out(0.5, 0, 0));
}

// Tạo 1 lần: 2 nhịp intro (chưa có trống) + 4 nhịp vòng lặp + đuôi vang; rồi lặp vòng cho đủ độ dài video.
const SR = 32000, srcCache = new Map(), outCache = new Map();
async function renderSource(id) {
  if (srcCache.has(id)) return srcCache.get(id);
  const bar = 240 / TRACKS[id].bpm, dur = 6 * bar + 2.5;
  const oc = new OfflineAudioContext(2, Math.ceil(dur * SR), SR);
  const E = new Engine(oc, [...id].reduce((a, c) => a * 31 + c.charCodeAt(0), 7));
  arrange(E, id, 6, dur);
  const buf = await oc.startRendering();
  const res = { buf, L0: Math.round(2 * bar * SR), L1: Math.round(6 * bar * SR) };
  srcCache.set(id, res); return res;
}
export async function renderTrack(id, duration) {
  if (!TRACKS[id]) return null;
  const need = Math.ceil(duration / 10) * 10 + 2, key = id + '|' + need;
  if (outCache.has(key)) return outCache.get(key);
  const { buf, L0, L1 } = await renderSource(id), total = Math.ceil(need * SR), loop = L1 - L0;
  const out = new AudioBuffer({ numberOfChannels: 2, length: total, sampleRate: SR });
  let sum = 0, peak = 0, n = 0;
  for (let c = 0; c < 2; c++) {
    const s = buf.getChannelData(c), o = out.getChannelData(c), tail = s.subarray(L1);
    o.set(s.subarray(0, Math.min(L1, total)));
    for (let p = L1; p < total; p += loop) { const len = Math.min(loop, total - p); o.set(s.subarray(L0, L0 + len), p); }
    for (let p = L1; p < total; p += loop) for (let i = 0; i < tail.length && p + i < total; i++) o[p + i] += tail[i];
    for (let i = 0; i < o.length; i += 4) { sum += o[i] * o[i]; n++; }
    for (let i = 0; i < o.length; i++) peak = Math.max(peak, Math.abs(o[i]));
  }
  // chuẩn hoá độ to: RMS ~0.16, đỉnh ≤ 0.95
  const rms = Math.sqrt(sum / n) || 1e-6, g = Math.min(0.16 / rms, 0.95 / (peak || 1));
  for (let c = 0; c < 2; c++) { const o = out.getChannelData(c); for (let i = 0; i < o.length; i++) o[i] *= g; }
  if (outCache.size > 12) outCache.clear();
  outCache.set(key, out);
  return out;
}
