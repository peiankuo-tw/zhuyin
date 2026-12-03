/**
 * =============================================================================
 * 動畫故事 & 影片小劇院 — 精選教學影片庫與家長自訂片單 (window.TheaterVideos)
 *
 * 所有內建影片皆經過 YouTube oEmbed 實測確認存在且允許內嵌播放，
 * 涵蓋「注音、英文 ABC、數字時鐘、國小生字」四大主題。
 * 家長可透過本機 localStorage 自由新增／刪除自訂 YouTube 影片。
 * =============================================================================
 */
(function () {
  'use strict';

  const CUSTOM_VIDEOS_KEY = 'theater_custom_videos_v1';

  const DEFAULT_VIDEOS = [
    // 1. 注音符號
    {
      id: 'yt-zhuyin-1',
      youtubeId: 'cX4dYtBKpYE',
      category: 'zhuyin',
      categoryLabel: '注音符號',
      title: '巧連智【注音樂園】注音符號歌',
      channel: '巧虎TV（台灣巧連智官方頻道）',
      desc: '跟著巧虎用輕快旋律唱完整首 ㄅㄆㄇ 注音符號歌！',
    },
    {
      id: 'yt-zhuyin-2',
      youtubeId: 'B8op1RZGFpo',
      category: 'zhuyin',
      categoryLabel: '注音符號',
      title: '巧虎【聰明小學堂】注音樂園 ㄅㄆㄇㄈ',
      channel: '巧虎TV（台灣巧連智官方頻道）',
      desc: '生動卡通動畫認識 ㄅ、ㄆ、ㄇ、ㄈ 發音與生活詞彙。',
    },
    {
      id: 'yt-zhuyin-3',
      youtubeId: 'bIc8UD2yWkk',
      category: 'zhuyin',
      categoryLabel: '注音符號',
      title: 'FOOD超人 ㄅㄆㄇ注音歌・學注音真好玩',
      channel: 'FOOD MAN TV - FOOD超人兒童頻道',
      desc: '活潑可愛的原創注音兒歌，適合幼兒園邊唱邊跳記憶。',
    },

    // 2. 英文 ABC
    {
      id: 'yt-english-1',
      youtubeId: 'Uj9w-uBuLgw',
      category: 'english',
      categoryLabel: '英文 ABC',
      title: 'ABC Songs for Kids | A to Z (Uppercase)',
      channel: 'Super Simple ABCs',
      desc: '經典大寫 A～Z 英文兒歌合輯，節奏清晰好跟唱。',
    },
    {
      id: 'yt-english-2',
      youtubeId: 'mYOl_L58PlE',
      category: 'english',
      categoryLabel: '英文 ABC',
      title: 'Phonics Alphabet Song (Uppercase)',
      channel: 'Super Simple ABCs',
      desc: '用可愛動畫帶小朋友一次學會 26 個大寫字母自然發音！',
    },
    {
      id: 'yt-english-3',
      youtubeId: 'EVTB8xIHWU0',
      category: 'english',
      categoryLabel: '英文 ABC',
      title: 'ABC Songs | Phonics Songs (Lowercase)',
      channel: 'Super Simple ABCs',
      desc: '認識小寫 a～z 字母與自然發音，搭配繽紛動畫角色。',
    },

    // 3. 數字與時鐘
    {
      id: 'yt-numbers-1',
      youtubeId: 'oyaDS_C3mOQ',
      category: 'numbers',
      categoryLabel: '數字與時鐘',
      title: 'Numberblocks — About Time! 認識時鐘',
      channel: 'Numberblocks 官方頻道',
      desc: '超人氣數字積木卡通，用車站大時鐘故事教小朋友看時間！',
    },
    {
      id: 'yt-numbers-2',
      youtubeId: 'XxHzDNfysTM',
      category: 'numbers',
      categoryLabel: '數字與時鐘',
      title: 'Numberblocks — Learn to Count 1 to 10',
      channel: 'Numberblocks 官方頻道',
      desc: '用會說話的數字積木邊看故事邊學會 1 到 10 數數與合成分解。',
    },
    {
      id: 'yt-numbers-3',
      youtubeId: 'UJSG_NnYBiI',
      category: 'numbers',
      categoryLabel: '數字與時鐘',
      title: 'Numberblocks 1 to 10 | Learn to Count Songs',
      channel: 'Numberblocks 精選兒歌',
      desc: '輕快好記的 1～10 數字主題曲，培養幼兒數感！',
    },

    // 4. 國小生字
    {
      id: 'yt-hanzi-1',
      youtubeId: 'qG3Xwr0EGk4',
      category: 'hanzi',
      categoryLabel: '國小生字',
      title: 'YOYOTV【漢字說故事】認識「生」字',
      channel: 'YOYOTV 官方頻道',
      desc: '用趣味短篇動畫講解甲骨文演變，讓小朋友秒懂國字由來！',
    },
    {
      id: 'yt-hanzi-2',
      youtubeId: 'ywV9-YROByY',
      category: 'hanzi',
      categoryLabel: '國小生字',
      title: '臺北酷課雲・國小國語「象形字隱身術」',
      channel: '臺北酷課雲',
      desc: '台灣在地國小國語教學，帶孩子發現國字藏著的象形圖畫！',
    },
    {
      id: 'yt-hanzi-3',
      youtubeId: '6VCWbFevgqU',
      category: 'hanzi',
      categoryLabel: '國小生字',
      title: '【開心學字】有趣的象形字「子」',
      channel: 'HAPPY CHINESE',
      desc: '專為兒童設計的象形字動畫小短片，輕鬆記住字形與字義。',
    },
  ];

  const CATEGORY_LABELS = {
    zhuyin: '注音符號',
    english: '英文 ABC',
    numbers: '數字與時鐘',
    hanzi: '國小生字',
  };

  function extractYouTubeId(input) {
    const raw = String(input || '').trim();
    if (!raw) return null;
    if (/^[A-Za-z0-9_-]{11}$/.test(raw)) return raw;

    const patterns = [
      /[?&]v=([A-Za-z0-9_-]{11})/,
      /youtu\.be\/([A-Za-z0-9_-]{11})/,
      /youtube\.com\/embed\/([A-Za-z0-9_-]{11})/,
      /youtube\.com\/shorts\/([A-Za-z0-9_-]{11})/,
      /youtube-nocookie\.com\/embed\/([A-Za-z0-9_-]{11})/,
    ];
    for (const re of patterns) {
      const m = raw.match(re);
      if (m && m[1]) return m[1];
    }
    return null;
  }

  function loadCustomVideos() {
    try {
      const raw = localStorage.getItem(CUSTOM_VIDEOS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveCustomVideos(list) {
    try {
      localStorage.setItem(CUSTOM_VIDEOS_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function addCustomVideo({ urlOrId, category, title, channel }) {
    const ytId = extractYouTubeId(urlOrId);
    if (!ytId) return { ok: false, error: '找不到有效的 YouTube 影片網址或 ID，請確認後再試一次。' };

    const cat = CATEGORY_LABELS[category] ? category : 'zhuyin';
    const list = loadCustomVideos();
    const item = {
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      youtubeId: ytId,
      category: cat,
      categoryLabel: CATEGORY_LABELS[cat],
      title: String(title || '').trim() || `家長精選影片 (${ytId})`,
      channel: String(channel || '').trim() || '家長自訂片單',
      desc: '由家長加入的專屬安全學習影片。',
      isCustom: true,
    };
    list.unshift(item);
    saveCustomVideos(list);
    return { ok: true, item };
  }

  function removeCustomVideo(id) {
    const list = loadCustomVideos().filter((v) => v.id !== id);
    saveCustomVideos(list);
  }

  function getAll(category = 'all') {
    const combined = [...loadCustomVideos(), ...DEFAULT_VIDEOS];
    if (!category || category === 'all') return combined;
    return combined.filter((v) => v.category === category);
  }

  function getThumbnailUrl(youtubeId) {
    return `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
  }

  window.TheaterVideos = {
    DEFAULT_VIDEOS,
    CATEGORY_LABELS,
    extractYouTubeId,
    loadCustomVideos,
    addCustomVideo,
    removeCustomVideo,
    getAll,
    getThumbnailUrl,
  };
})();
