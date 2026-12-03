import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function createSandbox() {
  const storage = new Map();
  const windowObj = {
    localStorage: {
      getItem: (k) => (storage.has(k) ? storage.get(k) : null),
      setItem: (k, v) => storage.set(k, String(v)),
      removeItem: (k) => storage.delete(k),
    },
  };
  const context = vm.createContext({
    window: windowObj,
    localStorage: windowObj.localStorage,
    console,
    setTimeout,
    clearTimeout,
  });
  return { context, windowObj };
}

function loadScript(context, relPath) {
  const fullPath = path.join(rootDir, relPath);
  const code = fs.readFileSync(fullPath, 'utf8');
  vm.runInContext(code, context, { filename: relPath });
}

const { context, windowObj } = createSandbox();
loadScript(context, 'theater/stage-renderer.js');
loadScript(context, 'theater/stories-db.js');
loadScript(context, 'theater/videos-db.js');

const { TheaterStage, TheaterStories, TheaterVideos } = windowObj;

// 1. 驗證四大主題皆有互動故事
const requiredCats = ['zhuyin', 'english', 'numbers', 'hanzi'];
assert.equal(TheaterStories.STORIES.length, 4, '應有 4 部預設故事');
for (const cat of requiredCats) {
  const matches = TheaterStories.getByCategory(cat);
  assert.ok(matches.length >= 1, `主題 ${cat} 至少應有 1 部互動故事`);
}

// 2. 驗證每個故事的場景、角色、驚喜道具與互動選項皆合法
const bgSet = new Set(TheaterStage.BACKGROUNDS);
const actorSet = new Set(TheaterStage.ACTORS);

for (const story of TheaterStories.STORIES) {
  assert.ok(story.scenes.length >= 5, `${story.id} 應至少有 5 幕`);
  for (const [idx, scene] of story.scenes.entries()) {
    assert.ok(bgSet.has(scene.bg), `${story.id} 第 ${idx + 1} 幕背景 ${scene.bg} 不存在`);
    assert.ok(scene.narration && scene.narration.length > 5, `${story.id} 第 ${idx + 1} 幕缺少旁白`);
    for (const actor of scene.actors || []) {
      assert.ok(actorSet.has(actor.type), `${story.id} 角色類型 ${actor.type} 不存在於舞台引擎`);
    }
    if (scene.prompt) {
      const correctCount = scene.prompt.options.filter((o) => o.correct).length;
      assert.equal(correctCount, 1, `${story.id} 第 ${idx + 1} 幕互動題必須恰好有 1 個正確答案`);
      if (scene.prompt.surprise) {
        assert.ok(
          actorSet.has(scene.prompt.surprise.type),
          `${story.id} 驚喜物件 ${scene.prompt.surprise.type} 不存在`
        );
      }
    }
  }
}

// 3. 驗證 12 部精選教學影片與 YouTube ID 解析
assert.equal(TheaterVideos.DEFAULT_VIDEOS.length, 12, '應有 12 部預設精選教學影片');
for (const cat of requiredCats) {
  const vids = TheaterVideos.getAll(cat);
  assert.ok(vids.length >= 3, `主題 ${cat} 應至少有 3 部精選教學影片`);
}
for (const v of TheaterVideos.DEFAULT_VIDEOS) {
  assert.match(v.youtubeId, /^[A-Za-z0-9_-]{11}$/, `影片 ${v.id} 的 YouTube ID 不合法`);
}

// 4. 驗證家長自訂片單網址解析與增刪
assert.equal(TheaterVideos.extractYouTubeId('https://www.youtube.com/watch?v=cX4dYtBKpYE&t=10s'), 'cX4dYtBKpYE');
assert.equal(TheaterVideos.extractYouTubeId('https://youtu.be/mYOl_L58PlE'), 'mYOl_L58PlE');
assert.equal(TheaterVideos.extractYouTubeId('https://www.youtube.com/shorts/oyaDS_C3mOQ'), 'oyaDS_C3mOQ');
assert.equal(TheaterVideos.extractYouTubeId('https://example.com/not-youtube'), null);
assert.equal(TheaterVideos.extractYouTubeId('short'), null);

const addRes = TheaterVideos.addCustomVideo({
  urlOrId: 'https://youtu.be/cX4dYtBKpYE',
  category: 'zhuyin',
  title: '測試自訂影片',
});
assert.equal(addRes.ok, true, '家長新增自訂影片應成功');
assert.equal(TheaterVideos.getAll('zhuyin').length, 4, '新增後注音分類應有 4 部影片');

TheaterVideos.removeCustomVideo(addRes.item.id);
assert.equal(TheaterVideos.getAll('zhuyin').length, 3, '刪除後注音分類應恢復為 3 部影片');

console.log('✅ theater-data.test.mjs 全部驗證通過！（4 部互動故事 × 12 部教學影片 × 家長自訂片單）');
