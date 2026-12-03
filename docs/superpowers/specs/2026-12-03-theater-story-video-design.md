# 動畫故事 & 影片小劇院 (`theater/`) 設計規格

- **日期**：2026-12-03
- **目標**：在「快樂學習小教室」新增專為幼兒園與國小低年級設計的「動畫故事 & 影片小劇院」專區，透過改編無版權公版經典故事的互動 SVG 動畫與安全內嵌的四大主題教學影片，大幅提升小朋友的學習動機。

## 1. 模組架構
採零建置純前端架構（HTML + Tailwind CDN + Vanilla JS），與既有小教室一致：
- `theater/index.html`：主頁面（四大主題篩選、故事劇場 / 精選影院雙分頁、成就星星列）
- `theater/audio-engine.js`：自然語音優選（`zh-TW` / `en-US`）＋教育部注音音檔 (`../zhuyin/audio/F1~F37.WAV`) ＋英文 Phonics 音檔 (`../english/audio/phonics/a~z.mp3`) ＋ Web Audio API 兒童擬真音效
- `theater/stage-renderer.js`：16:9 響應式 SVG 動態舞台引擎（多場景背景、可愛向量角色眨眼/跳躍/擺動動畫、點擊彩蛋氣泡、星星粒子特效、內嵌迷你互動時鐘與魔法畫布）
- `theater/stories-db.js`：4 部公版經典改編故事劇本資料（注音《龜兔賽跑》、英文《三隻小豬》、數字時鐘《小紅帽的快樂一天》、國小生字《神筆馬良》）
- `theater/story-player.js`：支援「自動說故事模式」與「互動點點看模式」雙模式即時切換
- `theater/videos-db.js`：四大主題共 12 部經 YouTube oEmbed 實測可內嵌之官方教學影片
- `theater/video-player.js`：`youtube-nocookie.com` 安全內嵌影院、簡易算術家長鎖（防誤觸）、家長自訂新增/刪除片單（存於 `localStorage`）

## 2. 本機資料儲存 (`localStorage`)
- `theater_progress_v1`：`{ completedStories: string[], watchedVideos: string[], stars: number }`
- `theater_custom_videos_v1`：`Array<{ id, youtubeId, category, title, channel, desc, duration }>`

## 3. 驗證策略
- `tests/theater-data.test.mjs`：驗證 4 部故事劇本結構完整、場景/角色 ID 皆存在於舞台引擎、互動選項正確答案有效、預設 12 部 YouTube ID 格式合法且涵蓋四大主題。
- 實測頁面載入、模式切換、互動點擊、影片切換與家長自訂片單新增流程。
