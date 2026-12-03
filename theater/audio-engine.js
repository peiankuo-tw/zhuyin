/**
 * =============================================================================
 * 動畫故事 & 影片小劇院 — 語音與音效引擎 (window.TheaterAudio)
 *
 * 功能：
 *  - 自動優選自然台灣中文人聲 (Microsoft HsiaoChen / Google 國語 / Meijia)
 *    與自然美式英語人聲 (Aria / Jenny / Google US / Samantha)
 *  - 直接複用教育部 37 個注音真人音檔 (../zhuyin/audio/F1.WAV ~ F37.WAV)
 *  - 直接複用英文 26 字母 Phonics 真人音檔 (../english/audio/phonics/a.mp3 ~ z.mp3)
 *  - Web Audio API 合成可愛兒童互動音效（跳躍、魔法、答對、掌聲、時鐘滴答）
 * =============================================================================
 */
(function () {
  'use strict';

  const ZHUYIN_ORDER =
    'ㄅㄆㄇㄈㄉㄊㄋㄌㄍㄎㄏㄐㄑㄒㄓㄔㄕㄖㄗㄘㄙㄧㄨㄩㄚㄛㄜㄝㄞㄟㄠㄡㄢㄣㄤㄥㄦ';

  let availableVoices = [];
  let audioCtx = null;
  let currentAudioEl = null;
  let activeSpeakToken = 0;
  let isMuted = false;
  let speechRate = 0.94;
  const audioCache = new Map();

  function refreshVoices() {
    if (!('speechSynthesis' in window)) return;
    availableVoices = window.speechSynthesis.getVoices() || [];
  }

  if ('speechSynthesis' in window) {
    refreshVoices();
    window.speechSynthesis.onvoiceschanged = refreshVoices;
  }

  function scoreVoice(v, isEnglish) {
    const name = (v.name || '').toLowerCase();
    const lang = (v.lang || '').toLowerCase();
    let score = 0;
    if (isEnglish) {
      if (lang.startsWith('en-us')) score += 40;
      else if (lang.startsWith('en')) score += 25;
      else return -1;
      if (name.includes('natural') || name.includes('online')) score += 60;
      if (name.includes('aria') || name.includes('jenny') || name.includes('google us')) score += 45;
      if (name.includes('samantha') || name.includes('ava')) score += 35;
    } else {
      if (lang.includes('zh-tw') || lang.includes('zh_tw')) score += 50;
      else if (lang.startsWith('zh')) score += 20;
      else return -1;
      if (name.includes('natural') || name.includes('online')) score += 70;
      if (name.includes('hsiaochen') || name.includes('hsiaoyu') || name.includes('yunjhe')) score += 55;
      if (name.includes('google') && lang.includes('tw')) score += 50;
      if (name.includes('meijia') || name.includes('mei-jia') || name.includes('sinji')) score += 45;
    }
    return score;
  }

  function pickBestVoice(lang) {
    if (!availableVoices.length) refreshVoices();
    const isEng = (lang || '').toLowerCase().startsWith('en');
    let best = null;
    let bestScore = -1;
    for (const v of availableVoices) {
      const s = scoreVoice(v, isEng);
      if (s > bestScore) {
        bestScore = s;
        best = v;
      }
    }
    return best;
  }

  function getAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function stop() {
    activeSpeakToken++;
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
    if (currentAudioEl) {
      try {
        currentAudioEl.pause();
        currentAudioEl.currentTime = 0;
      } catch (e) {}
      currentAudioEl = null;
    }
  }

  function speak(text, opts = {}) {
    const {
      lang = 'zh-TW',
      rate = speechRate,
      pitch = 1.08,
      onStart = null,
      onEnd = null,
    } = opts;

    if (isMuted || !text) {
      if (onEnd) onEnd();
      return Promise.resolve();
    }

    stop();
    const token = activeSpeakToken;

    return new Promise((resolve) => {
      if (!('speechSynthesis' in window)) {
        if (onEnd) onEnd();
        resolve();
        return;
      }

      let finished = false;
      const done = () => {
        if (finished) return;
        finished = true;
        if (onEnd) onEnd();
        resolve();
      };

      // 安全逾時保護，避免部分瀏覽器未觸發 onend 導致自動播放卡住
      const fallbackMs = Math.max(2500, Math.min(18000, text.length * 360 + 2500));
      const timer = setTimeout(() => {
        if (token === activeSpeakToken) done();
      }, fallbackMs);

      try {
        const u = new SpeechSynthesisUtterance(text);
        u.lang = lang;
        u.rate = lang.startsWith('en') ? Math.min(1.0, rate) : rate;
        u.pitch = pitch;
        const voice = pickBestVoice(lang);
        if (voice) u.voice = voice;

        u.onstart = () => {
          if (token === activeSpeakToken && onStart) onStart();
        };
        u.onend = () => {
          clearTimeout(timer);
          done();
        };
        u.onerror = () => {
          clearTimeout(timer);
          done();
        };

        window.speechSynthesis.speak(u);
      } catch (e) {
        clearTimeout(timer);
        done();
      }
    });
  }

  function playAudioUrl(url, fallbackText, fallbackLang = 'zh-TW') {
    if (isMuted) return Promise.resolve();
    return new Promise((resolve) => {
      try {
        let el = audioCache.get(url);
        if (!el) {
          el = new Audio(url);
          el.preload = 'auto';
          audioCache.set(url, el);
        }
        if (currentAudioEl && currentAudioEl !== el) {
          try {
            currentAudioEl.pause();
            currentAudioEl.currentTime = 0;
          } catch (e) {}
        }
        currentAudioEl = el;
        el.currentTime = 0;
        el.onended = () => resolve();
        el.onerror = () => {
          if (fallbackText) speak(fallbackText, { lang: fallbackLang }).then(resolve);
          else resolve();
        };
        const p = el.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {
            if (fallbackText) speak(fallbackText, { lang: fallbackLang }).then(resolve);
            else resolve();
          });
        }
      } catch (e) {
        if (fallbackText) speak(fallbackText, { lang: fallbackLang }).then(resolve);
        else resolve();
      }
    });
  }

  function playZhuyin(symbol) {
    const idx = ZHUYIN_ORDER.indexOf(symbol);
    if (idx === -1) return speak(symbol, { lang: 'zh-TW' });
    const url = `../zhuyin/audio/F${idx + 1}.WAV`;
    return playAudioUrl(url, symbol, 'zh-TW');
  }

  function playPhonics(letter) {
    const clean = String(letter || '').trim().toLowerCase().charAt(0);
    if (!/^[a-z]$/.test(clean)) return speak(letter, { lang: 'en-US' });
    const url = `../english/audio/phonics/${clean}.mp3`;
    return playAudioUrl(url, clean, 'en-US');
  }

  function playTone(freq, startOffset, duration, type = 'sine', gainPeak = 0.14, freqEnd = null) {
    const ctx = getAudioCtx();
    if (!ctx || isMuted) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (freqEnd) {
      osc.frequency.exponentialRampToValueAtTime(freqEnd, now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playSfx(type) {
    if (isMuted) return;
    switch (type) {
      case 'pop':
        playTone(420, 0, 0.12, 'sine', 0.15, 720);
        break;
      case 'bounce':
        playTone(300, 0, 0.14, 'triangle', 0.16, 640);
        playTone(540, 0.09, 0.12, 'sine', 0.12, 780);
        break;
      case 'magic':
        [523, 659, 784, 1046, 1318].forEach((f, i) => {
          playTone(f, i * 0.055, 0.22, 'sine', 0.11);
        });
        break;
      case 'success':
        playTone(523.25, 0, 0.14, 'triangle', 0.16);
        playTone(659.25, 0.1, 0.14, 'triangle', 0.16);
        playTone(783.99, 0.2, 0.28, 'triangle', 0.18);
        break;
      case 'celebrate':
        [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => {
          playTone(f, i * 0.08, 0.24, 'triangle', 0.15);
        });
        break;
      case 'gentle':
        playTone(330, 0, 0.16, 'sine', 0.12, 280);
        break;
      case 'tick':
        playTone(880, 0, 0.05, 'square', 0.06);
        break;
      case 'page':
        playTone(440, 0, 0.09, 'sine', 0.09, 580);
        break;
      default:
        playTone(520, 0, 0.1, 'sine', 0.12);
    }
  }

  window.TheaterAudio = {
    speak,
    stop,
    playZhuyin,
    playPhonics,
    playSfx,
    setMuted(val) {
      isMuted = Boolean(val);
      if (isMuted) stop();
    },
    isMuted() {
      return isMuted;
    },
    setRate(val) {
      speechRate = Math.max(0.7, Math.min(1.25, Number(val) || 0.94));
    },
    getRate() {
      return speechRate;
    },
    ZHUYIN_ORDER,
  };
})();
