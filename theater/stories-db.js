/**
 * =============================================================================
 * 動畫故事 & 影片小劇院 — 4 部公版經典改編故事劇本庫 (window.TheaterStories)
 *
 * 每部故事皆改編自無版權公版經典（伊索寓言、英國民間童話、格林童話、傳統民間故事），
 * 對應「注音、英文 ABC、數字時鐘、國小生字」四大主題。
 * =============================================================================
 */
(function () {
  'use strict';

  const STORIES = [
    /* =======================================================================
     * 1. 注音：《龜兔賽跑・注音森林大賽》（改編自伊索寓言）
     * ======================================================================= */
    {
      id: 'zhuyin-turtle-rabbit',
      category: 'zhuyin',
      categoryLabel: '注音符號',
      badge: '改編自伊索寓言',
      emoji: '🐢',
      title: '龜兔賽跑・注音森林大賽',
      subtitle: '跟著小烏龜唸出 ㄅ、ㄇ、ㄨ、ㄆ，一步一步贏得森林大賽！',
      duration: '約 2 分鐘',
      themeGradient: 'from-amber-400 to-orange-500',
      themeBorder: 'border-amber-200',
      themeSoft: 'bg-amber-50 text-amber-800',
      scenes: [
        {
          title: '第一幕：森林注音大賽開始！',
          bg: 'forest',
          narration:
            '陽光普照的早上，森林裡舉辦「ㄅ」比賽！小兔子和小烏龜站在起跑線上，準備出發囉！',
          actors: [
            {
              type: 'turtle',
              x: 210,
              y: 335,
              scale: 1.05,
              anim: 'bob',
              tapLine: '慢慢走也會到，ㄅ 比賽加油！',
              tapAudio: { type: 'zhuyin', value: 'ㄅ' },
            },
            {
              type: 'rabbit',
              x: 410,
              y: 325,
              scale: 1.05,
              anim: 'hop',
              tapLine: '哈哈，我跑得最快啦！',
            },
            {
              type: 'signpost',
              x: 610,
              y: 315,
              scale: 1.05,
              anim: 'idle',
              props: { label: 'ㄅ', sub: '比賽' },
              tapLine: '點我聽標準發音：ㄅ！',
              tapAudio: { type: 'zhuyin', value: 'ㄅ' },
            },
          ],
          prompt: {
            question: '幫小烏龜點出「比賽」的注音符號吧！',
            audioHint: { type: 'zhuyin', value: 'ㄅ' },
            options: [
              { label: 'ㄅ', sub: '比賽', correct: true, audio: { type: 'zhuyin', value: 'ㄅ' } },
              { label: 'ㄉ', sub: '大樹', correct: false, audio: { type: 'zhuyin', value: 'ㄉ' } },
              { label: 'ㄌ', sub: '森林', correct: false, audio: { type: 'zhuyin', value: 'ㄌ' } },
            ],
            successLine: '太棒了！「ㄅ」比賽正式鳴槍起跑！',
            surprise: { type: 'magic_badge', x: 400, y: 155, props: { emoji: '🏁' }, caption: 'ㄅ 比賽開始！' },
          },
        },
        {
          title: '第二幕：路邊的 ㄇ 蘑菇站牌',
          bg: 'forest',
          narration:
            '小兔子一下就衝好遠，經過一塊寫著「ㄇ」的蘑菇站牌。小烏龜雖然在後面，卻很認真看路標。',
          actors: [
            {
              type: 'turtle',
              x: 245,
              y: 340,
              scale: 1.05,
              anim: 'walk',
              tapLine: '哇，路邊有可愛的 ㄇ 蘑菇！',
              tapAudio: { type: 'zhuyin', value: 'ㄇ' },
            },
            {
              type: 'signpost',
              x: 440,
              y: 310,
              scale: 1.15,
              anim: 'bob',
              props: { label: 'ㄇ', sub: '蘑菇' },
              tapLine: 'ㄇ～蘑菇的 ㄇ！',
              tapAudio: { type: 'zhuyin', value: 'ㄇ' },
            },
            {
              type: 'rabbit',
              x: 665,
              y: 320,
              scale: 0.9,
              anim: 'hop',
              tapLine: '我已經遙遙領先囉！',
            },
          ],
          prompt: {
            question: '哪一個是「蘑菇」的注音符號呢？',
            audioHint: { type: 'zhuyin', value: 'ㄇ' },
            options: [
              { label: 'ㄈ', sub: '風箏', correct: false, audio: { type: 'zhuyin', value: 'ㄈ' } },
              { label: 'ㄇ', sub: '蘑菇', correct: true, audio: { type: 'zhuyin', value: 'ㄇ' } },
              { label: 'ㄍ', sub: '高山', correct: false, audio: { type: 'zhuyin', value: 'ㄍ' } },
            ],
            successLine: '答對囉！「ㄇ」蘑菇給了小烏龜滿滿能量！',
            surprise: { type: 'magic_badge', x: 440, y: 155, props: { emoji: '🍄' }, caption: 'ㄇ 蘑菇能量！' },
          },
        },
        {
          title: '第三幕：小兔子在大樹下打瞌睡',
          bg: 'forest',
          narration:
            '驕傲的小兔子覺得自己贏定了，竟然在草地上呼呼大睡！小烏龜「ㄨ」一步一步不停往前爬。',
          actors: [
            {
              type: 'rabbit',
              x: 560,
              y: 350,
              scale: 1.0,
              anim: 'idle',
              tapLine: '呼嚕呼嚕……再睡五分鐘就好……',
            },
            {
              type: 'turtle',
              x: 330,
              y: 338,
              scale: 1.1,
              anim: 'walk',
              tapLine: '我是「ㄨ」烏龜，我不偷懶！',
              tapAudio: { type: 'zhuyin', value: 'ㄨ' },
            },
            {
              type: 'signpost',
              x: 165,
              y: 315,
              scale: 1.0,
              anim: 'idle',
              props: { label: 'ㄨ', sub: '烏龜' },
              tapLine: '幫「ㄨ」烏龜加油！',
              tapAudio: { type: 'zhuyin', value: 'ㄨ' },
            },
          ],
          prompt: {
            question: '點出「烏龜」的注音，幫小烏龜超過小兔子！',
            audioHint: { type: 'zhuyin', value: 'ㄨ' },
            options: [
              { label: 'ㄧ', sub: '衣服', correct: false, audio: { type: 'zhuyin', value: 'ㄧ' } },
              { label: 'ㄨ', sub: '烏龜', correct: true, audio: { type: 'zhuyin', value: 'ㄨ' } },
              { label: 'ㄩ', sub: '小魚', correct: false, audio: { type: 'zhuyin', value: 'ㄩ' } },
            ],
            successLine: '耶！小烏龜悄悄超過小兔子了！',
            surprise: { type: 'magic_badge', x: 380, y: 155, props: { emoji: '⚡' }, caption: 'ㄨ 烏龜加速！' },
          },
        },
        {
          title: '第四幕：終點線就在眼前！',
          bg: 'forest',
          narration:
            '小烏龜快要碰到終點線了！大家一起「ㄆ」拍拍手，為堅持到底的小烏龜歡呼吧！',
          actors: [
            {
              type: 'turtle',
              x: 515,
              y: 335,
              scale: 1.15,
              anim: 'hop',
              tapLine: '哇！終點線到了！',
            },
            {
              type: 'rabbit',
              x: 215,
              y: 330,
              scale: 1.0,
              anim: 'walk',
              tapLine: '哎呀！我睡過頭了，快追！',
            },
            {
              type: 'signpost',
              x: 665,
              y: 310,
              scale: 1.1,
              anim: 'bob',
              props: { label: 'ㄆ', sub: '拍拍手' },
              tapLine: 'ㄆ～拍拍手！',
              tapAudio: { type: 'zhuyin', value: 'ㄆ' },
            },
          ],
          prompt: {
            question: '選出「拍拍手」的注音，幫小烏龜歡呼！',
            audioHint: { type: 'zhuyin', value: 'ㄆ' },
            options: [
              { label: 'ㄆ', sub: '拍拍手', correct: true, audio: { type: 'zhuyin', value: 'ㄆ' } },
              { label: 'ㄋ', sub: '牛奶', correct: false, audio: { type: 'zhuyin', value: 'ㄋ' } },
              { label: 'ㄏ', sub: '花朵', correct: false, audio: { type: 'zhuyin', value: 'ㄏ' } },
            ],
            successLine: '啪啪啪！小烏龜率先衝過終點線！',
            surprise: { type: 'magic_badge', x: 515, y: 155, props: { emoji: '🏆' }, caption: 'ㄆ 拍拍手得冠軍！' },
          },
        },
        {
          title: '第五幕：森林慶功派對',
          bg: 'celebration',
          narration:
            '小烏龜贏得冠軍，小兔子也學會了不可以驕傲。兩位好朋友一起跳舞慶祝，小朋友你也好棒喔！',
          actors: [
            {
              type: 'turtle',
              x: 310,
              y: 335,
              scale: 1.15,
              anim: 'hop',
              tapLine: '謝謝小朋友幫我加油！',
            },
            {
              type: 'rabbit',
              x: 495,
              y: 325,
              scale: 1.15,
              anim: 'hop',
              tapLine: '下次我們一起開心跑步吧！',
            },
            {
              type: 'magic_badge',
              x: 400,
              y: 165,
              scale: 1.15,
              anim: 'bob',
              props: { emoji: '🌟' },
              tapLine: '恭喜收集到注音故事星星！',
            },
          ],
        },
      ],
    },

    /* =======================================================================
     * 2. 英文 ABC：《三隻小豬・ABC 蓋房子》（改編自英國民間童話）
     * ======================================================================= */
    {
      id: 'english-three-pigs',
      category: 'english',
      categoryLabel: '英文 ABC',
      badge: '改編自經典童話',
      emoji: '🐷',
      title: '三隻小豬・ABC 蓋房子',
      subtitle: '跟著三隻小豬用 Apple、Straw、Brick、Wolf 學自然發音蓋堅固新家！',
      duration: '約 2 分鐘',
      themeGradient: 'from-sky-400 to-indigo-500',
      themeBorder: 'border-sky-200',
      themeSoft: 'bg-sky-50 text-sky-800',
      scenes: [
        {
          title: 'Scene 1：帶著 Apple 出發蓋新家',
          bg: 'village',
          narration:
            '三隻可愛的小豬長大了！出發蓋房子前，媽媽送給他們甜甜的紅蘋果，A is for Apple！',
          actors: [
            {
              type: 'pig1',
              x: 225,
              y: 335,
              scale: 1.0,
              anim: 'bob',
              tapLine: 'A, A, Apple! 蘋果好好吃！',
              tapAudio: { type: 'phonics', value: 'a' },
            },
            {
              type: 'pig2',
              x: 400,
              y: 335,
              scale: 1.0,
              anim: 'hop',
              tapLine: 'Let us build our houses!',
            },
            {
              type: 'pig3',
              x: 575,
              y: 335,
              scale: 1.0,
              anim: 'bob',
              tapLine: '我要蓋最堅固的房子！',
            },
          ],
          prompt: {
            question: '蘋果 Apple 是哪一個英文字母開頭的呢？',
            audioHint: { type: 'phonics', value: 'a' },
            options: [
              { label: 'A', sub: 'Apple 蘋果', correct: true, audio: { type: 'phonics', value: 'a' } },
              { label: 'C', sub: 'Cat 小貓', correct: false, audio: { type: 'phonics', value: 'c' } },
              { label: 'M', sub: 'Milk 牛奶', correct: false, audio: { type: 'phonics', value: 'm' } },
            ],
            successLine: 'Awesome! A is for Apple，吃飽飽準備開工！',
            surprise: { type: 'magic_badge', x: 400, y: 150, props: { emoji: '🍎' }, caption: 'A - Apple!' },
          },
        },
        {
          title: 'Scene 2：豬大哥蓋了 Straw 稻草屋',
          bg: 'village',
          narration:
            '豬大哥想趕快去玩，很快用稻草蓋了一間小屋子。稻草的英文是 S, S, Straw！',
          actors: [
            {
              type: 'pig1',
              x: 270,
              y: 340,
              scale: 1.1,
              anim: 'hop',
              tapLine: 'S, S, Straw! 我的稻草屋好快蓋好！',
              tapAudio: { type: 'phonics', value: 's' },
            },
            {
              type: 'house_straw',
              x: 520,
              y: 305,
              scale: 1.25,
              anim: 'bob',
              tapLine: '輕飄飄的 Straw 稻草屋！',
            },
          ],
          prompt: {
            question: 'Straw 稻草是哪一個英文字母開頭？',
            audioHint: { type: 'phonics', value: 's' },
            options: [
              { label: 'P', sub: 'Pig 小豬', correct: false, audio: { type: 'phonics', value: 'p' } },
              { label: 'S', sub: 'Straw 稻草', correct: true, audio: { type: 'phonics', value: 's' } },
              { label: 'T', sub: 'Tree 大樹', correct: false, audio: { type: 'phonics', value: 't' } },
            ],
            successLine: 'Good job! S is for Straw，不過風吹來會不會搖晃呢？',
            surprise: { type: 'magic_badge', x: 520, y: 145, props: { emoji: '🌾' }, caption: 'S - Straw!' },
          },
        },
        {
          title: 'Scene 3：豬小弟挑選 Brick 堅固磚塊',
          bg: 'village',
          narration:
            '認真的豬小弟戴上安全帽，一塊一塊搬磚頭蓋房子！磚塊的英文是 B, B, Brick！',
          actors: [
            {
              type: 'pig3',
              x: 270,
              y: 340,
              scale: 1.12,
              anim: 'walk',
              tapLine: 'B, B, Brick! 磚頭屋最安全！',
              tapAudio: { type: 'phonics', value: 'b' },
            },
            {
              type: 'signpost',
              x: 530,
              y: 315,
              scale: 1.15,
              anim: 'idle',
              props: { label: 'B', sub: 'Brick' },
              tapLine: 'B, B, Brick 磚塊！',
              tapAudio: { type: 'phonics', value: 'b' },
            },
          ],
          prompt: {
            question: '幫豬小弟選出 Brick 磚塊的開頭字母！',
            audioHint: { type: 'phonics', value: 'b' },
            options: [
              { label: 'B', sub: 'Brick 磚塊', correct: true, audio: { type: 'phonics', value: 'b' } },
              { label: 'D', sub: 'Dog 小狗', correct: false, audio: { type: 'phonics', value: 'd' } },
              { label: 'F', sub: 'Fish 小魚', correct: false, audio: { type: 'phonics', value: 'f' } },
            ],
            successLine: '太厲害了！超堅固的 Brick 磚頭屋蓋好囉！',
            surprise: { type: 'house_brick', x: 540, y: 275, scale: 1.25, caption: 'B - Brick House 完成！' },
          },
        },
        {
          title: 'Scene 4：呆萌大野狼 Wolf 來吹氣啦！',
          bg: 'village',
          narration:
            '大野狼 W, W, Wolf 跑來用力吹氣：「呼——！」可是豬小弟的磚頭屋一點都不怕！',
          actors: [
            {
              type: 'wolf',
              x: 225,
              y: 335,
              scale: 1.1,
              anim: 'bob',
              tapLine: '呼～吹不動啦！W is for Wolf!',
              tapAudio: { type: 'phonics', value: 'w' },
            },
            {
              type: 'house_brick',
              x: 520,
              y: 295,
              scale: 1.3,
              anim: 'idle',
              tapLine: 'H, H, House! 磚頭屋穩如泰山！',
              tapAudio: { type: 'phonics', value: 'h' },
            },
            {
              type: 'pig3',
              x: 660,
              y: 345,
              scale: 0.95,
              anim: 'hop',
              tapLine: '哥哥們快進來躲好！',
            },
          ],
          prompt: {
            question: '大野狼 Wolf 是哪一個字母開頭呢？',
            audioHint: { type: 'phonics', value: 'w' },
            options: [
              { label: 'R', sub: 'Rabbit 兔子', correct: false, audio: { type: 'phonics', value: 'r' } },
              { label: 'W', sub: 'Wolf 野狼', correct: true, audio: { type: 'phonics', value: 'w' } },
              { label: 'Z', sub: 'Zebra 斑馬', correct: false, audio: { type: 'phonics', value: 'z' } },
            ],
            successLine: '答對了！W is for Wolf，大野狼吹累了只好乖乖回家！',
            surprise: { type: 'magic_badge', x: 375, y: 150, props: { emoji: '💨' }, caption: '磚頭屋勝利！' },
          },
        },
        {
          title: 'Scene 5：Happy Party！三隻小豬大派對',
          bg: 'celebration',
          narration:
            '三隻小豬一起住在溫暖又堅固的磚頭屋裡唱歌跳舞！You did a great job!',
          actors: [
            { type: 'pig1', x: 245, y: 335, scale: 1.05, anim: 'hop', tapLine: 'Yay! 我們學了好多 ABC!' },
            { type: 'pig2', x: 400, y: 335, scale: 1.05, anim: 'hop', tapLine: 'A, B, S, W, H!' },
            { type: 'pig3', x: 555, y: 335, scale: 1.05, anim: 'hop', tapLine: '一起慶祝吧！' },
            { type: 'magic_badge', x: 400, y: 155, scale: 1.15, anim: 'bob', props: { emoji: '🎉' }, tapLine: '獲得英文故事星星！' },
          ],
        },
      ],
    },

    /* =======================================================================
     * 3. 數字與時鐘：《小紅帽的快樂一天》（改編自格林童話）
     * ======================================================================= */
    {
      id: 'numbers-redhood-day',
      category: 'numbers',
      categoryLabel: '數字與時鐘',
      badge: '改編自格林童話',
      emoji: '🕐',
      title: '小紅帽的快樂一天',
      subtitle: '跟著小紅帽看時鐘、數蘋果，準時送暖暖點心去奶奶家！',
      duration: '約 2 分鐘',
      themeGradient: 'from-violet-400 to-fuchsia-500',
      themeBorder: 'border-violet-200',
      themeSoft: 'bg-violet-50 text-violet-800',
      scenes: [
        {
          title: '第一幕：早上 7 點起床囉！',
          bg: 'cottage',
          narration:
            '公雞喔喔啼，早上七點整到了！小紅帽拉開窗簾刷牙洗臉，準備幫奶奶準備點心。',
          actors: [
            {
              type: 'redhood',
              x: 270,
              y: 335,
              scale: 1.1,
              anim: 'hop',
              tapLine: '早安！現在是早上 7 點整！',
            },
            {
              type: 'mini_clock',
              x: 530,
              y: 225,
              scale: 1.2,
              anim: 'bob',
              props: { hour: 7, minute: 0 },
              tapLine: '短針指著 7，長針指著 12，是 7 點！',
            },
          ],
          prompt: {
            question: '看看魔法時鐘，小紅帽是幾點起床的呢？',
            options: [
              { label: '7 點', sub: '早起刷牙', correct: true },
              { label: '12 點', sub: '吃午餐', correct: false },
              { label: '9 點', sub: '睡覺囉', correct: false },
            ],
            successLine: '答對了！早上 7 點早睡早起精神好！',
            surprise: { type: 'magic_badge', x: 400, y: 140, props: { emoji: '☀️' }, caption: '7 點整早安！' },
          },
        },
        {
          title: '第二幕：數一數，裝進 3 顆紅蘋果',
          bg: 'cottage',
          narration:
            '小紅帽在果園裡摘了又大又甜的紅蘋果，一、二、三！一共放進 3 顆紅蘋果到籃子裡。',
          actors: [
            {
              type: 'redhood',
              x: 260,
              y: 340,
              scale: 1.1,
              anim: 'bob',
              tapLine: '1、2、3，一共 3 顆蘋果！',
            },
            {
              type: 'magic_badge',
              x: 470,
              y: 255,
              scale: 0.9,
              anim: 'hop',
              props: { emoji: '🍎' },
              tapLine: '第 1 顆！',
            },
            {
              type: 'magic_badge',
              x: 565,
              y: 255,
              scale: 0.9,
              anim: 'hop',
              props: { emoji: '🍎' },
              tapLine: '第 2 顆！',
            },
            {
              type: 'magic_badge',
              x: 660,
              y: 255,
              scale: 0.9,
              anim: 'hop',
              props: { emoji: '🍎' },
              tapLine: '第 3 顆！',
            },
          ],
          prompt: {
            question: '畫面上總共有幾顆紅蘋果呢？',
            options: [
              { label: '2 顆', sub: '數數看', correct: false },
              { label: '3 顆', sub: '1、2、3！', correct: true },
              { label: '5 顆', sub: '數數看', correct: false },
            ],
            successLine: '好棒！1、2、3，剛好 3 顆香甜紅蘋果！',
            surprise: { type: 'magic_badge', x: 565, y: 135, props: { emoji: '🧺' }, caption: '3 顆蘋果裝好囉！' },
          },
        },
        {
          title: '第三幕：下午 2 點出發去森林',
          bg: 'forest',
          narration:
            '吃完午餐休息一下，下午兩點整，小紅帽提著籃子開開心心沿著小路走向奶奶家！',
          actors: [
            {
              type: 'redhood',
              x: 270,
              y: 335,
              scale: 1.1,
              anim: 'walk',
              tapLine: '下午 2 點出發，我不會在路上貪玩！',
            },
            {
              type: 'mini_clock',
              x: 540,
              y: 220,
              scale: 1.2,
              anim: 'bob',
              props: { hour: 2, minute: 0 },
              tapLine: '短針指著 2，現在是下午 2 點！',
            },
          ],
          prompt: {
            question: '看看時鐘，小紅帽下午幾點出發呢？',
            options: [
              { label: '2 點', sub: '準時出發', correct: true },
              { label: '6 點', sub: '天黑囉', correct: false },
              { label: '10 點', sub: '太晚啦', correct: false },
            ],
            successLine: '完全正確！下午 2 點整出發，走起路來真輕快！',
            surprise: { type: 'magic_badge', x: 400, y: 140, props: { emoji: '🌼' }, caption: '2 點整出發！' },
          },
        },
        {
          title: '第四幕：下午 4 點到達奶奶家',
          bg: 'grandma',
          narration:
            '叮咚！下午四點整，小紅帽準時來到森林木屋，奶奶笑瞇瞇地開門迎接她！',
          actors: [
            {
              type: 'redhood',
              x: 240,
              y: 340,
              scale: 1.05,
              anim: 'hop',
              tapLine: '奶奶，我帶了 3 顆紅蘋果來看您！',
            },
            {
              type: 'grandma',
              x: 410,
              y: 335,
              scale: 1.08,
              anim: 'bob',
              tapLine: '哇，小紅帽真守時，進來喝熱茶吧！',
            },
            {
              type: 'mini_clock',
              x: 165,
              y: 175,
              scale: 1.0,
              anim: 'idle',
              props: { hour: 4, minute: 0 },
              tapLine: '短針指著 4，是下午 4 點整！',
            },
          ],
          prompt: {
            question: '小紅帽幾點到達奶奶家喝下午茶呢？',
            options: [
              { label: '1 點', sub: '還沒到', correct: false },
              { label: '4 點', sub: '下午茶時間', correct: true },
              { label: '8 點', sub: '太晚囉', correct: false },
            ],
            successLine: '答對囉！下午 4 點跟奶奶一起吃蘋果喝茶最幸福！',
            surprise: { type: 'magic_badge', x: 325, y: 155, props: { emoji: '🫖' }, caption: '4 點快樂下午茶！' },
          },
        },
        {
          title: '第五幕：守時小達人慶祝時光',
          bg: 'celebration',
          narration:
            '小紅帽學會了看時鐘和數數，度過超棒的一天！小朋友也一起當守時小達人吧！',
          actors: [
            { type: 'redhood', x: 315, y: 335, scale: 1.1, anim: 'hop', tapLine: '看時鐘一點都不難喔！' },
            { type: 'grandma', x: 490, y: 335, scale: 1.1, anim: 'bob', tapLine: '小朋友你好聰明！' },
            { type: 'magic_badge', x: 400, y: 155, scale: 1.15, anim: 'bob', props: { emoji: '⏰' }, tapLine: '獲得數字時鐘故事星星！' },
          ],
        },
      ],
    },

    /* =======================================================================
     * 4. 國小生字：《神筆馬良・生字魔法畫筆》（改編自傳統民間故事）
     * ======================================================================= */
    {
      id: 'hanzi-maliang-brush',
      category: 'hanzi',
      categoryLabel: '國小生字',
      badge: '改編自經典民間故事',
      emoji: '🖌️',
      title: '神筆馬良・生字魔法畫筆',
      subtitle: '揮動魔法畫筆認識「日、山、水、魚、月」，把象形國字通通變成真的！',
      duration: '約 2 分鐘',
      themeGradient: 'from-emerald-400 to-teal-500',
      themeBorder: 'border-emerald-200',
      themeSoft: 'bg-emerald-50 text-emerald-800',
      scenes: [
        {
          title: '第一幕：畫出暖暖的「日」太陽',
          bg: 'studio',
          narration:
            '愛畫畫的馬良得到一支神奇金筆，只要畫出正確的國字，畫就會變成真的！今天天空灰灰的，先畫一個「日」字帶來陽光吧！',
          actors: [
            {
              type: 'maliang',
              x: 245,
              y: 335,
              scale: 1.1,
              anim: 'bob',
              tapLine: '揮動神筆！一起認識象形字「日」！',
            },
            {
              type: 'magic_canvas',
              x: 520,
              y: 245,
              scale: 1.15,
              anim: 'idle',
              props: { label: '日', sub: 'ㄖˋ・太陽', color: '#EA580C' },
              tapLine: '「日」字方方正正，中間一橫像發光的太陽！',
            },
          ],
          prompt: {
            question: '哪一個國字代表溫暖的太陽呢？',
            options: [
              { label: '日', sub: '太陽公公', correct: true },
              { label: '木', sub: '一棵大樹', correct: false },
              { label: '口', sub: '嘴巴張開', correct: false },
            ],
            successLine: '哇！魔法生效，「日」字變成金黃大太陽升上天空！',
            surprise: { type: 'magic_badge', x: 520, y: 115, props: { emoji: '🌞' }, caption: '「日」變出大太陽！' },
          },
        },
        {
          title: '第二幕：畫出雄偉的「山」',
          bg: 'studio',
          narration:
            '有了陽光還需要擋風的高山！看看「山」字，是不是很像三座並排的高高山峰呢？',
          actors: [
            {
              type: 'maliang',
              x: 245,
              y: 335,
              scale: 1.1,
              anim: 'hop',
              tapLine: '三座山峰排排站，就是「山」！',
            },
            {
              type: 'magic_canvas',
              x: 520,
              y: 245,
              scale: 1.15,
              anim: 'idle',
              props: { label: '山', sub: 'ㄕㄢ・高山', color: '#15803D' },
              tapLine: '中間高高、兩旁低低，真像大山！',
            },
          ],
          prompt: {
            question: '幫馬良點出像三座山峰的「山」字！',
            options: [
              { label: '火', sub: '暖暖火苗', correct: false },
              { label: '山', sub: '三座山峰', correct: true },
              { label: '田', sub: '四格農田', correct: false },
            ],
            successLine: '轟隆隆！翠綠的高山立刻出現在村莊後面囉！',
            surprise: { type: 'magic_badge', x: 520, y: 115, props: { emoji: '⛰️' }, caption: '「山」變出綠高山！' },
          },
        },
        {
          title: '第三幕：畫出清澈的「水」',
          bg: 'studio',
          narration:
            '村莊裡的稻田口渴了！馬良舉起神筆，準備畫出像河流波浪一樣的「水」字。',
          actors: [
            {
              type: 'maliang',
              x: 245,
              y: 335,
              scale: 1.1,
              anim: 'bob',
              tapLine: '嘩啦啦，讓清涼的「水」流進村莊！',
            },
            {
              type: 'magic_canvas',
              x: 520,
              y: 245,
              scale: 1.15,
              anim: 'idle',
              props: { label: '水', sub: 'ㄕㄨㄟˇ・流水', color: '#0284C7' },
              tapLine: '「水」字就像中間一條河、兩旁飛濺的水花！',
            },
          ],
          prompt: {
            question: '哪一個國字能幫稻田帶來清澈河流？',
            options: [
              { label: '土', sub: '泥土大地', correct: false },
              { label: '水', sub: '清涼流水', correct: true },
              { label: '石', sub: '大石頭', correct: false },
            ],
            successLine: '嘩啦啦！清澈的小河立刻流進農田裡了！',
            surprise: { type: 'magic_badge', x: 520, y: 115, props: { emoji: '🌊' }, caption: '「水」變出小河！' },
          },
        },
        {
          title: '第四幕：畫出快樂游水的「魚」',
          bg: 'studio',
          narration:
            '小河好乾淨，如果裡面有小魚游來游去一定更熱鬧！一起幫馬良點出「魚」字吧！',
          actors: [
            {
              type: 'maliang',
              x: 245,
              y: 335,
              scale: 1.1,
              anim: 'hop',
              tapLine: '畫一條活潑的小「魚」送給大家！',
            },
            {
              type: 'magic_canvas',
              x: 520,
              y: 245,
              scale: 1.15,
              anim: 'idle',
              props: { label: '魚', sub: 'ㄩˊ・小魚', color: '#0D9488' },
              tapLine: '上面的頭、中間像魚鱗、下面四點像魚尾喔！',
            },
          ],
          prompt: {
            question: '找出「魚」字，讓小魚跳進河裡游泳！',
            options: [
              { label: '魚', sub: '水裡游游', correct: true },
              { label: '鳥', sub: '天上飛飛', correct: false },
              { label: '馬', sub: '草地奔跑', correct: false },
            ],
            successLine: '噗通！好多彩色小魚從畫紙跳進小河裡了！',
            surprise: { type: 'magic_badge', x: 520, y: 115, props: { emoji: '🐟' }, caption: '「魚」跳進水裡囉！' },
          },
        },
        {
          title: '第五幕：點亮星空的「月」亮',
          bg: 'celebration',
          narration:
            '夜晚降臨，馬良畫出彎彎的「月」亮掛在夜空，照亮美麗的村莊。你也學會日、山、水、魚、月五個國字囉！',
          actors: [
            { type: 'maliang', x: 280, y: 335, scale: 1.12, anim: 'hop', tapLine: '國字就像一幅幅魔法畫！' },
            {
              type: 'magic_canvas',
              x: 520,
              y: 245,
              scale: 1.1,
              anim: 'bob',
              props: { label: '月', sub: 'ㄩㄝˋ・月亮', color: '#7C3AED' },
              tapLine: '彎彎的「月」亮晚安！',
            },
            { type: 'magic_badge', x: 400, y: 125, scale: 1.1, anim: 'bob', props: { emoji: '🌙' }, tapLine: '獲得生字故事星星！' },
          ],
        },
      ],
    },
  ];

  window.TheaterStories = {
    STORIES,
    getById(id) {
      return STORIES.find((s) => s.id === id) || null;
    },
    getByCategory(cat) {
      if (!cat || cat === 'all') return STORIES;
      return STORIES.filter((s) => s.category === cat);
    },
  };
})();
