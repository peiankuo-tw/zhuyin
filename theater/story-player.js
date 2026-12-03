/**
 * =============================================================================
 * 動畫故事 & 影片小劇院 — 互動故事播放器控制器 (window.TheaterStoryPlayer)
 *
 * 支援雙模式即時切換：
 *  - 「自動說故事模式 (auto)」：像看卡通一樣自動朗讀旁白、展示驚喜動畫並換下一幕
 *  - 「互動點點看模式 (interactive)」：點角色玩彩蛋對話＋每幕 1 題輕鬆不卡關小互動
 * =============================================================================
 */
(function () {
  'use strict';

  let currentStory = null;
  let currentSceneIdx = 0;
  let playMode = 'interactive'; // 'interactive' | 'auto'
  let autoTimer = null;
  let isPlayingAuto = false;
  let sceneSolved = false;
  let onStoryCompleteCb = null;

  function clearAutoTimer() {
    if (autoTimer) {
      clearTimeout(autoTimer);
      autoTimer = null;
    }
  }

  function getEls() {
    return {
      modal: document.getElementById('storyPlayerView'),
      listView: document.getElementById('storyListView'),
      title: document.getElementById('spStoryTitle'),
      sceneLabel: document.getElementById('spSceneLabel'),
      progressDots: document.getElementById('spProgressDots'),
      stageWrap: document.getElementById('spStageContainer'),
      narrationText: document.getElementById('spNarrationText'),
      promptBox: document.getElementById('spPromptBox'),
      modeAutoBtn: document.getElementById('spModeAuto'),
      modeInterBtn: document.getElementById('spModeInteractive'),
      prevBtn: document.getElementById('spPrevBtn'),
      nextBtn: document.getElementById('spNextBtn'),
      replayBtn: document.getElementById('spReplayBtn'),
      autoStatus: document.getElementById('spAutoStatus'),
    };
  }

  function updateModeButtons() {
    const { modeAutoBtn, modeInterBtn, autoStatus } = getEls();
    if (!modeAutoBtn || !modeInterBtn) return;

    if (playMode === 'auto') {
      modeAutoBtn.className =
        'px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-black bg-amber-500 text-white shadow-sm transition-all';
      modeInterBtn.className =
        'px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-black bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100 transition-all';
      if (autoStatus) autoStatus.textContent = '🤖 自動說故事中：播完本幕將自動前進';
    } else {
      modeInterBtn.className =
        'px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-black bg-rose-500 text-white shadow-sm transition-all';
      modeAutoBtn.className =
        'px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-black bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100 transition-all';
      if (autoStatus) autoStatus.textContent = '👆 點點看模式：點舞台角色玩彩蛋，或完成下方小互動！';
    }
  }

  function renderProgressDots() {
    const { progressDots } = getEls();
    if (!progressDots || !currentStory) return;
    progressDots.innerHTML = currentStory.scenes
      .map((_, idx) => {
        const active = idx === currentSceneIdx;
        const done = idx < currentSceneIdx;
        const cls = active
          ? 'w-8 bg-amber-500'
          : done
            ? 'w-3 bg-emerald-400'
            : 'w-3 bg-amber-200';
        return `<button type="button" data-dot-idx="${idx}" class="h-3 rounded-full transition-all ${cls}" aria-label="第 ${idx + 1} 幕"></button>`;
      })
      .join('');

    progressDots.querySelectorAll('[data-dot-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        goToScene(Number(btn.getAttribute('data-dot-idx')));
      });
    });
  }

  function handleActorClick(actor) {
    window.TheaterAudio.playSfx('bounce');
    if (actor.tapAudio) {
      if (actor.tapAudio.type === 'zhuyin') {
        window.TheaterAudio.playZhuyin(actor.tapAudio.value);
        return;
      }
      if (actor.tapAudio.type === 'phonics') {
        window.TheaterAudio.playPhonics(actor.tapAudio.value);
        return;
      }
    }
    if (actor.tapLine) {
      window.TheaterAudio.speak(actor.tapLine, { lang: 'zh-TW', pitch: 1.16 });
    }
  }

  function renderPrompt(scene) {
    const { promptBox, stageWrap } = getEls();
    if (!promptBox) return;

    if (!scene.prompt) {
      // 最後一幕慶祝畫面
      promptBox.innerHTML = `
        <div class="rounded-2xl bg-gradient-to-r from-amber-100 via-rose-100 to-violet-100 border-2 border-amber-300 p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <span class="text-3xl animate-bounce">🌟</span>
            <div>
              <p class="font-black text-amber-950 text-base">故事看完囉！太棒了！</p>
              <p class="text-xs sm:text-sm font-bold text-amber-800/80">你收集到了一顆閃亮故事星星，點舞台角色跟大家說再見吧！</p>
            </div>
          </div>
          <div class="flex gap-2 shrink-0">
            <button type="button" id="spReplayStoryBtn" class="px-4 py-2.5 rounded-2xl bg-white border-2 border-amber-300 text-amber-900 font-black text-sm hover:bg-amber-50">
              🔄 再看一次
            </button>
            <button type="button" id="spBackListBtn" class="px-4 py-2.5 rounded-2xl bg-amber-500 text-white font-black text-sm shadow-sm hover:bg-amber-600">
              📚 選下一個故事
            </button>
          </div>
        </div>
      `;
      const replayBtn = document.getElementById('spReplayStoryBtn');
      const backBtn = document.getElementById('spBackListBtn');
      if (replayBtn) replayBtn.addEventListener('click', () => goToScene(0));
      if (backBtn) backBtn.addEventListener('click', close);
      return;
    }

    if (playMode === 'auto') {
      promptBox.innerHTML = `
        <div class="rounded-2xl bg-amber-50/90 border-2 border-amber-200 px-4 py-3 flex items-center justify-between gap-3">
          <span class="text-sm font-bold text-amber-900">🎬 正在自動說故事模式播放，想自己點按鈕互動可隨時切回「點點看模式」！</span>
          <button type="button" id="spQuickSwitchInter" class="px-3 py-1.5 rounded-xl bg-rose-500 text-white text-xs font-black shrink-0 hover:bg-rose-600">
            切換點點看
          </button>
        </div>
      `;
      const quickBtn = document.getElementById('spQuickSwitchInter');
      if (quickBtn) quickBtn.addEventListener('click', () => setMode('interactive'));
      return;
    }

    const p = scene.prompt;
    promptBox.innerHTML = `
      <div class="rounded-2xl bg-rose-50/80 border-2 border-rose-200 p-4">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <p class="font-black text-rose-950 text-sm sm:text-base flex items-center gap-2">
            <span>🎯</span>
            <span>${p.question}</span>
          </p>
          ${
            p.audioHint
              ? `<button type="button" id="spHintAudioBtn" class="px-3 py-1 rounded-xl bg-white border border-rose-200 text-rose-700 text-xs font-black hover:bg-rose-100">🔊 聽提示音</button>`
              : ''
          }
        </div>
        <div class="grid grid-cols-3 gap-2.5 sm:gap-3" id="spOptionsGrid">
          ${p.options
            .map(
              (opt, idx) => `
            <button type="button" data-opt-idx="${idx}"
              class="sp-opt-btn rounded-2xl bg-white border-2 border-rose-200 hover:border-rose-400 hover:bg-rose-50 px-3 py-3 text-center shadow-sm transition-all active:scale-95">
              <div class="text-2xl sm:text-3xl font-black text-stone-800">${opt.label}</div>
              ${opt.sub ? `<div class="text-xs font-bold text-stone-500 mt-0.5">${opt.sub}</div>` : ''}
            </button>
          `
            )
            .join('')}
        </div>
        <p id="spPromptFeedback" class="text-xs sm:text-sm font-black mt-2.5 min-h-[1.25rem] text-emerald-700"></p>
      </div>
    `;

    const hintBtn = document.getElementById('spHintAudioBtn');
    if (hintBtn && p.audioHint) {
      hintBtn.addEventListener('click', () => {
        if (p.audioHint.type === 'zhuyin') window.TheaterAudio.playZhuyin(p.audioHint.value);
        else if (p.audioHint.type === 'phonics') window.TheaterAudio.playPhonics(p.audioHint.value);
      });
    }

    promptBox.querySelectorAll('.sp-opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-opt-idx'));
        const opt = p.options[idx];
        const fb = document.getElementById('spPromptFeedback');
        if (!opt) return;

        if (opt.audio) {
          if (opt.audio.type === 'zhuyin') window.TheaterAudio.playZhuyin(opt.audio.value);
          else if (opt.audio.type === 'phonics') window.TheaterAudio.playPhonics(opt.audio.value);
        }

        if (opt.correct) {
          sceneSolved = true;
          window.TheaterAudio.playSfx('success');
          btn.classList.remove('border-rose-200', 'bg-white');
          btn.classList.add('border-emerald-500', 'bg-emerald-50', 'ring-2', 'ring-emerald-300');
          if (fb) {
            fb.className = 'text-xs sm:text-sm font-black mt-2.5 text-emerald-700';
            fb.textContent = `✨ ${p.successLine}`;
          }
          if (p.surprise) {
            window.TheaterStage.showSurprise(stageWrap, p.surprise);
          } else {
            window.TheaterStage.spawnParticles(stageWrap, 50, 45, ['🌟', '🎉', '✨']);
          }
          setTimeout(() => {
            window.TheaterAudio.speak(p.successLine, { lang: 'zh-TW' });
          }, 350);
        } else {
          window.TheaterAudio.playSfx('gentle');
          btn.classList.add('animate-gentle-shake', 'border-amber-400', 'bg-amber-50');
          setTimeout(() => btn.classList.remove('animate-gentle-shake'), 450);
          if (fb) {
            fb.className = 'text-xs sm:text-sm font-black mt-2.5 text-amber-700';
            fb.textContent = '💡 差一點點喔！再試試看另一個按鈕吧～';
          }
        }
      });
    });
  }

  function goToScene(idx) {
    if (!currentStory) return;
    clearAutoTimer();
    window.TheaterAudio.stop();

    const total = currentStory.scenes.length;
    currentSceneIdx = Math.max(0, Math.min(total - 1, idx));
    sceneSolved = false;

    const scene = currentStory.scenes[currentSceneIdx];
    const { sceneLabel, stageWrap, narrationText, prevBtn, nextBtn } = getEls();

    if (sceneLabel) {
      sceneLabel.textContent = `${scene.title}（${currentSceneIdx + 1} / ${total}）`;
    }
    if (narrationText) {
      narrationText.textContent = scene.narration;
    }
    if (prevBtn) {
      prevBtn.disabled = currentSceneIdx === 0;
      prevBtn.classList.toggle('opacity-40', currentSceneIdx === 0);
    }
    if (nextBtn) {
      nextBtn.textContent = currentSceneIdx === total - 1 ? '🌟 完成故事' : '下一幕 →';
    }

    renderProgressDots();
    window.TheaterStage.renderScene(stageWrap, scene, {
      interactive: true,
      onActorClick: handleActorClick,
    });
    renderPrompt(scene);

    // 抵達最後一幕：慶祝並記錄完成
    if (currentSceneIdx === total - 1) {
      window.TheaterAudio.playSfx('celebrate');
      window.TheaterStage.spawnParticles(stageWrap, 50, 35, ['🌟', '🎉', '✨', '🎈']);
      if (onStoryCompleteCb) onStoryCompleteCb(currentStory.id);
    } else {
      window.TheaterAudio.playSfx('page');
    }

    const thisIdx = currentSceneIdx;
    const thisStoryId = currentStory.id;
    window.TheaterAudio.speak(scene.narration, { lang: 'zh-TW' }).then(() => {
      if (!currentStory || currentStory.id !== thisStoryId || currentSceneIdx !== thisIdx) return;
      if (playMode === 'auto' && isPlayingAuto) {
        // 自動模式下，先秀出本幕驚喜動畫，停留一下再自動進下一幕
        if (scene.prompt && scene.prompt.surprise) {
          window.TheaterAudio.playSfx('magic');
          window.TheaterStage.showSurprise(stageWrap, scene.prompt.surprise);
        }
        if (currentSceneIdx < total - 1) {
          autoTimer = setTimeout(() => {
            if (playMode === 'auto' && currentStory && currentStory.id === thisStoryId) {
              goToScene(currentSceneIdx + 1);
            }
          }, 2200);
        }
      }
    });
  }

  function setMode(mode) {
    playMode = mode === 'auto' ? 'auto' : 'interactive';
    isPlayingAuto = playMode === 'auto';
    clearAutoTimer();
    updateModeButtons();
    if (currentStory) {
      const scene = currentStory.scenes[currentSceneIdx];
      renderPrompt(scene);
      if (playMode === 'auto') {
        goToScene(currentSceneIdx);
      }
    }
  }

  function open(storyId, options = {}) {
    const story = window.TheaterStories.getById(storyId);
    if (!story) return;
    currentStory = story;
    if (options.mode) playMode = options.mode;
    isPlayingAuto = playMode === 'auto';

    const { modal, listView, title } = getEls();
    if (title) title.textContent = `${story.emoji} ${story.title}`;
    if (listView) listView.classList.add('hidden');
    if (modal) modal.classList.remove('hidden');

    updateModeButtons();
    goToScene(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function close() {
    clearAutoTimer();
    window.TheaterAudio.stop();
    isPlayingAuto = false;
    currentStory = null;
    const { modal, listView } = getEls();
    if (modal) modal.classList.add('hidden');
    if (listView) listView.classList.remove('hidden');
  }

  function init({ onStoryComplete } = {}) {
    onStoryCompleteCb = onStoryComplete || null;
    const { modeAutoBtn, modeInterBtn, prevBtn, nextBtn, replayBtn } = getEls();
    const closeBtn = document.getElementById('spCloseBtn');

    if (modeAutoBtn) modeAutoBtn.addEventListener('click', () => setMode('auto'));
    if (modeInterBtn) modeInterBtn.addEventListener('click', () => setMode('interactive'));
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (currentSceneIdx > 0) goToScene(currentSceneIdx - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (!currentStory) return;
        if (currentSceneIdx < currentStory.scenes.length - 1) {
          goToScene(currentSceneIdx + 1);
        } else {
          close();
        }
      });
    }
    if (replayBtn) {
      replayBtn.addEventListener('click', () => {
        if (!currentStory) return;
        const scene = currentStory.scenes[currentSceneIdx];
        window.TheaterAudio.speak(scene.narration, { lang: 'zh-TW' });
      });
    }
  }

  window.TheaterStoryPlayer = {
    init,
    open,
    close,
    setMode,
    goToScene,
  };
})();
