// Música de club suave (deep house lento) generada en el navegador: no hay archivos ni derechos de autor.
(() => {
  const button = document.querySelector("#music");
  let ctx, master, timer, next = 0, step = 0;
  const BPM = 112, S = 60 / BPM / 4;           // semicorchea
  const CHORDS = [[57, 60, 64, 67], [53, 57, 60, 64], [50, 53, 57, 60], [52, 55, 59, 62]]; // Am7 Fmaj7 Dm7 Em7
  const hz = n => 440 * Math.pow(2, (n - 69) / 12);

  function voice(type, freq, t, dur, vol, cutoff) {
    const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    o.type = type; o.frequency.value = freq;
    f.type = "lowpass"; f.frequency.value = cutoff;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + Math.min(0.08, dur / 4));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f).connect(g).connect(master);
    o.start(t); o.stop(t + dur + 0.05);
  }
  function kick(t) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
    g.gain.setValueAtTime(0.55, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
    o.connect(g).connect(master); o.start(t); o.stop(t + 0.3);
  }
  let noise;
  function hat(t, vol, dur) {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noise; f.type = "highpass"; f.frequency.value = 7500;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(master); s.start(t); s.stop(t + dur);
  }

  function schedule() {
    while (next < ctx.currentTime + 0.25) {
      const beat = step % 16, chord = CHORDS[Math.floor(step / 32) % CHORDS.length];
      if (beat % 4 === 0) kick(next);
      if (beat % 4 === 2) hat(next, 0.12, 0.09);
      else if (beat % 2 === 1) hat(next, 0.035, 0.03);
      if ([0, 6, 10, 14].includes(beat)) voice("triangle", hz(chord[0] - 24), next, S * 2.4, 0.28, 500);
      if (step % 32 === 0) chord.forEach(n => voice("sawtooth", hz(n), next, S * 30, 0.035, 900));
      if ([3, 11].includes(beat)) chord.slice(1).forEach(n => voice("sine", hz(n + 12), next, S * 3, 0.045, 3000));
      if (step % 64 >= 48 && beat % 3 === 0) voice("sine", hz(chord[(beat / 3) % 4] + 24), next, S * 2, 0.035, 4000);
      next += S; step++;
    }
  }

  function start() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.connect(ctx.destination);
      noise = ctx.createBuffer(1, ctx.sampleRate * 0.2, ctx.sampleRate);
      const d = noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    ctx.resume();
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.45, ctx.currentTime + 1.2);
    next = ctx.currentTime + 0.05;
    clearInterval(timer); timer = setInterval(schedule, 60);
    button.setAttribute("aria-pressed", "true");
  }
  function stop() {
    clearInterval(timer);
    if (ctx) ctx.suspend();
    button.setAttribute("aria-pressed", "false");
  }

  let off = localStorage.getItem("music") === "off";
  button.addEventListener("click", e => {
    e.stopPropagation();
    const playing = button.getAttribute("aria-pressed") === "true";
    playing ? stop() : start();
    localStorage.setItem("music", playing ? "off" : "on");
    off = playing;
  });
  // Los navegadores no dejan sonar nada hasta que el visitante toca la página
  addEventListener("pointerdown", e => { if (!off && e.target !== button && button.getAttribute("aria-pressed") !== "true") start(); }, { once: true });
  document.addEventListener("visibilitychange", () => {
    if (!ctx || button.getAttribute("aria-pressed") !== "true") return;
    document.hidden ? ctx.suspend() : ctx.resume();
  });
})();
