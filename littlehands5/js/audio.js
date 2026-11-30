/* =====================================================================
 * Little Hands – sound (music, effects, owl voice) + sound settings.
 * All audio is local, in assets/audio/. Nothing plays before the first
 * tap/click (browsers block autoplay). If a file is missing, it is simply
 * skipped – the game keeps working silently.
 * ===================================================================== */
(function () {
  "use strict";
  const BASE = "assets/audio/";
  const SFX = { success: "success.mp3", click: "click.mp3", back: "back.mp3", clear: "clear.mp3", stars: "stars.mp3" };
  const VOICES = ["voice-great-job.mp3", "voice-wonderful.mp3", "voice-keep-going.mp3", "voice-fantastic.mp3"];
  const VOICE_GAP_MS = 25000; // the owl speaks at most once every 25 s
  const DEFAULTS = { music: false, musicVol: 35, sfx: true, sfxVol: 60, voice: true, autoDemo: true };

  const Sound = {
    key: "littleHandsSound",
    s: Object.assign({}, DEFAULTS),
    unlocked: false, music: null, lastVoice: 0, cache: {},
    load() {
      try { Object.assign(this.s, JSON.parse(localStorage.getItem(this.key)) || {}); } catch (e) { /* fine */ }
    },
    save() { try { localStorage.setItem(this.key, JSON.stringify(this.s)); } catch (e) { /* file:// */ } },
    get autoDemo() { return !!this.s.autoDemo; },

    /** Called on the first user gesture: from now on audio may play. */
    unlock() {
      if (this.unlocked) return;
      this.unlocked = true;
      if (this.s.music) this.startMusic();
    },
    clip(file) {
      // Keep one element per file; restart it instead of stacking copies (no loud overlaps).
      let a = this.cache[file];
      if (!a) { a = this.cache[file] = new Audio(BASE + file); a.preload = "auto"; }
      return a;
    },
    play(name) {
      if (!this.unlocked || !this.s.sfx || !SFX[name]) return;
      const a = this.clip(SFX[name]);
      a.volume = this.s.sfxVol / 100 * (name === "click" || name === "back" ? 0.6 : 1);
      try { a.currentTime = 0; } catch (e) { /* not loaded yet */ }
      const p = a.play(); if (p) p.catch(() => {});
    },
    /** Short spoken encouragement, rate-limited. which: index or undefined for random. */
    speak(which) {
      if (!this.unlocked || !this.s.voice || Date.now() - this.lastVoice < VOICE_GAP_MS) return false;
      this.lastVoice = Date.now();
      const file = VOICES[which != null ? which : Math.floor(Math.random() * VOICES.length)];
      const a = this.clip(file);
      a.volume = Math.min(1, this.s.sfxVol / 100 + 0.2);
      try { a.currentTime = 0; } catch (e) { /* */ }
      const p = a.play(); if (p) p.catch(() => {});
      return true;
    },

    /* ---- Background music: Web Audio loop is gapless; <audio loop> as fallback ---- */
    startMusic() {
      if (!this.unlocked || this.music) { this.musicVolume(); return; }
      const m = this.music = { stopped: false };
      const Ctx = window.AudioContext || window.webkitAudioContext;
      const fallback = () => {
        if (m.stopped) return;
        const a = m.el = new Audio(BASE + "music.wav"); a.loop = true; this.musicVolume();
        const p = a.play(); if (p) p.catch(() => {});
      };
      if (!Ctx || location.protocol === "file:") { fallback(); return; } // fetch is blocked on file://
      const ctx = m.ctx = new Ctx();
      m.gain = ctx.createGain(); m.gain.connect(ctx.destination); this.musicVolume();
      if (ctx.state === "suspended") ctx.resume();
      fetch(BASE + "music.wav").then((r) => { if (!r.ok) throw 0; return r.arrayBuffer(); })
        .then((b) => new Promise((ok, bad) => ctx.decodeAudioData(b, ok, bad)))
        .then((buf) => {
          if (m.stopped) return;
          const src = m.src = ctx.createBufferSource();
          src.buffer = buf; src.loop = true; src.connect(m.gain);
          m.gain.gain.setValueAtTime(0, ctx.currentTime);
          m.gain.gain.linearRampToValueAtTime(this.s.musicVol / 100 * 0.5, ctx.currentTime + 2); // gentle fade-in
          src.start();
        })
        .catch(() => { try { ctx.close(); } catch (e) { /* */ } m.ctx = null; fallback(); });
    },
    stopMusic() {
      const m = this.music; if (!m) return;
      m.stopped = true; this.music = null;
      try { if (m.src) m.src.stop(); } catch (e) { /* */ }
      if (m.ctx) m.ctx.close().catch(() => {});
      if (m.el) { m.el.pause(); m.el.src = ""; }
    },
    musicVolume() {
      const m = this.music, v = this.s.musicVol / 100 * 0.5; // music stays quiet under everything else
      if (!m) return;
      if (m.gain && m.src) m.gain.gain.setTargetAtTime(v, m.ctx.currentTime, 0.1);
      if (m.el) m.el.volume = v;
    },
    set(k, v) {
      this.s[k] = v; this.save();
      if (k === "music") v ? this.startMusic() : this.stopMusic();
      if (k === "musicVol") this.musicVolume();
    }
  };

  /* ---------------- Settings panel ---------------- */
  const Panel = {
    init() {
      const $ = (id) => document.getElementById(id);
      const bind = (id, key, isBool) => {
        const input = $(id);
        if (isBool) input.checked = !!Sound.s[key]; else input.value = Sound.s[key];
        input.addEventListener(isBool ? "change" : "input", () => {
          Sound.unlock();
          Sound.set(key, isBool ? input.checked : Number(input.value));
          if (key === "sfx" || key === "sfxVol") Sound.play("click");
          this.sync();
        });
      };
      bind("set-music", "music", true); bind("set-music-vol", "musicVol");
      bind("set-sfx", "sfx", true); bind("set-sfx-vol", "sfxVol");
      bind("set-voice", "voice", true); bind("set-demo", "autoDemo", true);
      document.querySelectorAll("[data-open-settings]").forEach((b) => b.addEventListener("click", () => this.open(b)));
      $("btn-settings-close").addEventListener("click", () => this.close());
      $("settings").addEventListener("click", (e) => { if (e.target.id === "settings") this.close(); });
      document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("settings").hidden) this.close(); });
      this.sync();
    },
    sync() {
      document.getElementById("set-music-vol").disabled = !Sound.s.music;
      document.getElementById("set-sfx-vol").disabled = !Sound.s.sfx;
    },
    open(from) { this.from = from; document.getElementById("settings").hidden = false; document.getElementById("set-music").focus(); },
    close() { document.getElementById("settings").hidden = true; if (this.from) this.from.focus(); }
  };

  Sound.load();
  // First gesture anywhere unlocks audio (capture phase so it runs before game handlers).
  ["pointerdown", "keydown", "touchend"].forEach((t) => document.addEventListener(t, () => Sound.unlock(), { capture: true, passive: true }));
  document.addEventListener("DOMContentLoaded", () => Panel.init());
  window.LittleHandsSound = Sound;
})();
