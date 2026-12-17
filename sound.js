// FILE PATH: /sound.js  (put directly in the main page of repo: pond master (game repo), no folder)
// Sounds made with the browser's own synthesizer - no audio files needed.
(function (w) {
  'use strict';
  var ctx = null, on = true, ambient = null, last = {};
  try { on = localStorage.getItem('pm_snd') !== '0'; } catch (e) { /* storage blocked */ }

  function ac() {
    if (!ctx) {
      try { ctx = new (w.AudioContext || w.webkitAudioContext)(); } catch (e) { return null; }
    }
    if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) { /* ignore */ } }
    return ctx;
  }
  function tone(f1, f2, dur, type, vol, delay) {
    var c = ac(); if (!c) return;
    var t0 = c.currentTime + (delay || 0), o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(f1, t0);
    o.frequency.exponentialRampToValueAtTime(Math.max(30, f2), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(c.destination);
    o.start(t0); o.stop(t0 + dur + 0.03);
  }
  function noiseBuf(c, sec) {
    var b = c.createBuffer(1, Math.floor(c.sampleRate * sec), c.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }
  function splash(vol, f0, f1) {
    var c = ac(); if (!c) return;
    var t0 = c.currentTime, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain();
    s.buffer = noiseBuf(c, 0.5);
    fl.type = 'bandpass'; fl.Q.value = 0.9;
    fl.frequency.setValueAtTime(f0, t0); fl.frequency.exponentialRampToValueAtTime(f1, t0 + 0.35);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.4);
    s.connect(fl); fl.connect(g); g.connect(c.destination);
    s.start(t0); s.stop(t0 + 0.5);
  }
  var KINDS = {
    click: function () { tone(520, 360, 0.07, 'triangle', 0.12); },
    splash: function () { splash(0.22, 1800, 500); tone(300, 120, 0.18, 'sine', 0.08); },
    scare: function () { splash(0.3, 2600, 700); tone(700, 220, 0.16, 'triangle', 0.07); },
    eat: function () { tone(380, 760, 0.09, 'sine', 0.16); },
    pop: function () { tone(500, 900, 0.06, 'sine', 0.07); },
    coin: function () { tone(880, 880, 0.09, 'square', 0.06); tone(1320, 1320, 0.18, 'square', 0.06, 0.08); },
    happy: function () { tone(523, 523, 0.1, 'triangle', 0.1); tone(659, 659, 0.1, 'triangle', 0.1, 0.1); tone(784, 784, 0.16, 'triangle', 0.1, 0.2); }
  };
  function play(k) {
    if (!on || !KINDS[k]) return;
    var n = Date.now(); if (last[k] && n - last[k] < 70) return; last[k] = n; // no machine-gun repeats
    try { KINDS[k](); } catch (e) { /* ignore */ }
  }
  // soft water sound in the background
  function startAmbient() {
    if (!on || ambient) return;
    var c = ac(); if (!c) return;
    var s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(), lfo = c.createOscillator(), lg = c.createGain();
    s.buffer = noiseBuf(c, 3); s.loop = true;
    fl.type = 'lowpass'; fl.frequency.value = 420;
    g.gain.value = 0.022;
    lfo.frequency.value = 0.18; lg.gain.value = 0.012; lfo.connect(lg); lg.connect(g.gain);
    s.connect(fl); fl.connect(g); g.connect(c.destination);
    s.start(); lfo.start();
    ambient = { s: s, lfo: lfo };
  }
  function stopAmbient() {
    if (!ambient) return;
    try { ambient.s.stop(); ambient.lfo.stop(); } catch (e) { /* ignore */ }
    ambient = null;
  }
  // background music (only while the pond screen is open)
  var mus = null, wantMusic = false, unlocked = false;
  function syncMusic() {
    if (!mus) {
      try { mus = new Audio('pond-music.mp3'); mus.loop = true; mus.volume = 0.45; mus.preload = 'auto'; } catch (e) { return; }
    }
    if (on && wantMusic && unlocked && !document.hidden) {
      var p = mus.play(); if (p && p.catch) p.catch(function () { /* blocked until the next tap */ });
    } else mus.pause();
  }
  document.addEventListener('visibilitychange', syncMusic);
  w.Snd = {
    music: function (yes) { wantMusic = !!yes; syncMusic(); },
    play: play,
    isOn: function () { return on; },
    toggle: function () {
      on = !on;
      try { localStorage.setItem('pm_snd', on ? '1' : '0'); } catch (e) { /* ignore */ }
      if (on) { startAmbient(); play('click'); } else stopAmbient();
      syncMusic();
      return on;
    },
    // browsers only allow sound after a tap: call on the first touch
    unlock: function () { unlocked = true; if (on) { ac(); startAmbient(); } syncMusic(); }
  };
})(window);
