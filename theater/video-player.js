/**
 * =============================================================================
 * 動畫故事 & 影片小劇院 — 安全 YouTube 影院與家長管理控制器 (window.TheaterVideoPlayer)
 * =============================================================================
 */
(function () {
  'use strict';

  let activeCategory = 'all';
  let activeVideoId = null;
  let parentUnlocked = false;
  let currentMathAnswer = 0;
  let onVideoWatchCb = null;
  let watchedSet = new Set();

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getCategoryBadgeClass(cat) {
    switch (cat) {
      case 'zhuyin':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'english':
        return 'bg-sky-100 text-sky-800 border-sky-200';
      case 'numbers':
        return 'bg-violet-100 text-violet-800 border-violet-200';
      case 'hanzi':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      default:
        return 'bg-stone-100 text-stone-700 border-stone-200';
    }
  }

  function playVideo(video) {
    if (!video) return;
    activeVideoId = video.id;

    const frameWrap = document.getElementById('vpPlayerFrameWrap');
    const titleEl = document.getElementById('vpNowTitle');
    const channelEl = document.getElementById('vpNowChannel');
    const descEl = document.getElementById('vpNowDesc');
    const fallbackLink = document.getElementById('vpExternalLink');
    const section = document.getElementById('vpActiveSection');

    if (section) section.classList.remove('hidden');
    if (titleEl) titleEl.textContent = video.title;
    if (channelEl) channelEl.textContent = `📺 ${video.channel}・${video.categoryLabel}`;
    if (descEl) descEl.textContent = video.desc || '';
    if (fallbackLink) fallbackLink.href = `https://www.youtube.com/watch?v=${video.youtubeId}`;

    if (frameWrap) {
      const embedUrl = `https://www.youtube-nocookie.com/embed/${video.youtubeId}?rel=0&modestbranding=1&playsinline=1&autoplay=1`;
      frameWrap.innerHTML = `
        <iframe
          class="w-full h-full border-0"
          src="${embedUrl}"
          title="${escapeHtml(video.title)}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen>
        </iframe>
      `;
    }

    watchedSet.add(video.id);
    if (onVideoWatchCb) onVideoWatchCb(video.id);
    renderGrid();

    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function stopVideo() {
    const frameWrap = document.getElementById('vpPlayerFrameWrap');
    if (frameWrap) frameWrap.innerHTML = '';
    const section = document.getElementById('vpActiveSection');
    if (section) section.classList.add('hidden');
    activeVideoId = null;
  }

  function renderGrid() {
    const grid = document.getElementById('vpVideoGrid');
    if (!grid) return;

    const videos = window.TheaterVideos.getAll(activeCategory);
    if (!videos.length) {
      grid.innerHTML = `
        <div class="col-span-full text-center py-10 bg-white rounded-3xl border-2 border-dashed border-amber-200 text-amber-800/70 font-bold">
          這個分類目前還沒有影片，可以請家長點上方「家長自訂片單」新增喔！
        </div>
      `;
      return;
    }

    grid.innerHTML = videos
      .map((v) => {
        const isPlaying = v.id === activeVideoId;
        const isWatched = watchedSet.has(v.id);
        return `
          <div class="video-card group rounded-3xl bg-white border-4 ${
            isPlaying ? 'border-rose-400 ring-4 ring-rose-200' : 'border-amber-100 hover:border-amber-300'
          } shadow-sm overflow-hidden transition-all flex flex-col">
            <button type="button" data-play-vid="${escapeHtml(v.id)}" class="text-left block w-full focus:outline-none">
              <div class="relative aspect-video bg-stone-900 overflow-hidden">
                <img
                  src="${window.TheaterVideos.getThumbnailUrl(v.youtubeId)}"
                  alt="${escapeHtml(v.title)}"
                  loading="lazy"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <div class="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent flex items-center justify-center">
                  <span class="w-14 h-14 rounded-full bg-rose-500/95 text-white flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform">
                    ▶
                  </span>
                </div>
                <span class="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-xs font-black border ${getCategoryBadgeClass(
                  v.category
                )}">
                  ${escapeHtml(v.categoryLabel)}
                </span>
                ${
                  isWatched
                    ? `<span class="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-xs font-black bg-emerald-500 text-white shadow">⭐ 已看過</span>`
                    : ''
                }
              </div>
              <div class="p-4">
                <h3 class="font-black text-stone-800 text-sm sm:text-base line-clamp-2 group-hover:text-rose-600 transition-colors">
                  ${escapeHtml(v.title)}
                </h3>
                <p class="text-xs font-bold text-stone-500 mt-1">${escapeHtml(v.channel)}</p>
                <p class="text-xs text-stone-600 mt-1.5 line-clamp-2">${escapeHtml(v.desc)}</p>
              </div>
            </button>
            ${
              v.isCustom && parentUnlocked
                ? `<div class="px-4 pb-3 mt-auto flex justify-end">
                    <button type="button" data-del-vid="${escapeHtml(v.id)}"
                      class="px-3 py-1 rounded-xl bg-rose-50 text-rose-600 border border-rose-200 text-xs font-black hover:bg-rose-100">
                      🗑️ 移除此自訂影片
                    </button>
                  </div>`
                : ''
            }
          </div>
        `;
      })
      .join('');

    grid.querySelectorAll('[data-play-vid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-play-vid');
        const target = videos.find((item) => item.id === id);
        if (target) {
          window.TheaterAudio.playSfx('pop');
          playVideo(target);
        }
      });
    });

    grid.querySelectorAll('[data-del-vid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-del-vid');
        window.TheaterVideos.removeCustomVideo(id);
        if (activeVideoId === id) stopVideo();
        renderGrid();
      });
    });
  }

  function setupParentGate() {
    const toggleBtn = document.getElementById('vpParentToggleBtn');
    const gateBox = document.getElementById('vpParentGateBox');
    const formBox = document.getElementById('vpParentFormBox');
    const mathQ = document.getElementById('vpMathQuestion');
    const mathInput = document.getElementById('vpMathInput');
    const mathSubmit = document.getElementById('vpMathSubmit');
    const mathError = document.getElementById('vpMathError');

    const urlInput = document.getElementById('vpCustomUrl');
    const catSelect = document.getElementById('vpCustomCategory');
    const titleInput = document.getElementById('vpCustomTitle');
    const addBtn = document.getElementById('vpAddCustomBtn');
    const formMsg = document.getElementById('vpFormMsg');
    const lockBtn = document.getElementById('vpLockParentBtn');

    function generateMath() {
      const a = 3 + Math.floor(Math.random() * 6);
      const b = 2 + Math.floor(Math.random() * 7);
      currentMathAnswer = a + b;
      if (mathQ) mathQ.textContent = `${a} + ${b} = ?`;
      if (mathInput) mathInput.value = '';
      if (mathError) mathError.textContent = '';
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        if (parentUnlocked) {
          formBox && formBox.classList.toggle('hidden');
        } else {
          generateMath();
          gateBox && gateBox.classList.toggle('hidden');
        }
      });
    }

    if (mathSubmit) {
      mathSubmit.addEventListener('click', () => {
        const val = Number(String(mathInput ? mathInput.value : '').trim());
        if (val === currentMathAnswer) {
          parentUnlocked = true;
          gateBox && gateBox.classList.add('hidden');
          formBox && formBox.classList.remove('hidden');
          if (toggleBtn) toggleBtn.textContent = '🔓 家長模式已解鎖';
          renderGrid();
        } else {
          if (mathError) mathError.textContent = '答案不對喔，請家長幫忙算一下！';
        }
      });
    }

    if (lockBtn) {
      lockBtn.addEventListener('click', () => {
        parentUnlocked = false;
        formBox && formBox.classList.add('hidden');
        if (toggleBtn) toggleBtn.textContent = '🔒 家長自訂片單';
        renderGrid();
      });
    }

    if (addBtn) {
      addBtn.addEventListener('click', () => {
        const res = window.TheaterVideos.addCustomVideo({
          urlOrId: urlInput ? urlInput.value : '',
          category: catSelect ? catSelect.value : 'zhuyin',
          title: titleInput ? titleInput.value : '',
        });
        if (!res.ok) {
          if (formMsg) {
            formMsg.className = 'text-xs font-bold text-rose-600 mt-2';
            formMsg.textContent = res.error;
          }
          return;
        }
        if (urlInput) urlInput.value = '';
        if (titleInput) titleInput.value = '';
        if (formMsg) {
          formMsg.className = 'text-xs font-bold text-emerald-700 mt-2';
          formMsg.textContent = `✅ 已加入「${res.item.title}」！`;
        }
        renderGrid();
      });
    }
  }

  function init({ onVideoWatch, initialWatched = [] } = {}) {
    onVideoWatchCb = onVideoWatch || null;
    watchedSet = new Set(initialWatched);
    setupParentGate();
    const closePlayerBtn = document.getElementById('vpClosePlayerBtn');
    if (closePlayerBtn) closePlayerBtn.addEventListener('click', stopVideo);
    renderGrid();
  }

  function setCategory(cat) {
    activeCategory = cat || 'all';
    renderGrid();
  }

  window.TheaterVideoPlayer = {
    init,
    setCategory,
    stopVideo,
    playVideo,
  };
})();
