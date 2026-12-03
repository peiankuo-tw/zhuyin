/**
 * =============================================================================
 * 動畫故事 & 影片小劇院 — SVG 互動動畫舞台引擎 (window.TheaterStage)
 *
 * 職責：
 *  - 根據劇本的場景 ID 與演員清單，繪製 16:9 響應式可愛繪本 SVG 舞台
 *  - 內建 6 種動態背景場景（森林賽道、小豬村莊、小紅帽清晨、奶奶木屋、魔法書房、星空慶典）
 *  - 內建多種可愛向量角色與互動道具（支援眨眼、搖擺、跳躍、旋轉、點擊氣泡與粒子特效）
 *  - 支援在場景中動態解鎖「驚喜物件」（例如答對互動後，磚頭屋蓋好、魔法畫變真飛出來！）
 * =============================================================================
 */
(function () {
  'use strict';

  const BACKGROUNDS = {
    forest: () => `
      <defs>
        <linearGradient id="skyForest" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#7DD3FC" />
          <stop offset="65%" stop-color="#E0F2FE" />
          <stop offset="100%" stop-color="#FEF9C3" />
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#skyForest)" />
      <g class="stage-sun">
        <circle cx="705" cy="78" r="38" fill="#FDE047" />
        <circle cx="705" cy="78" r="50" fill="#FEF08A" opacity="0.4" />
      </g>
      <g class="stage-cloud-slow" opacity="0.92">
        <ellipse cx="140" cy="82" rx="46" ry="20" fill="#FFFFFF" />
        <circle cx="122" cy="74" r="18" fill="#FFFFFF" />
        <circle cx="152" cy="70" r="22" fill="#FFFFFF" />
      </g>
      <g class="stage-cloud-med" opacity="0.88">
        <ellipse cx="470" cy="64" rx="52" ry="20" fill="#FFFFFF" />
        <circle cx="452" cy="56" r="18" fill="#FFFFFF" />
        <circle cx="484" cy="54" r="22" fill="#FFFFFF" />
      </g>
      <!-- 遠山 -->
      <path d="M0 300 Q140 205 300 285 T620 265 T800 295 L800 450 L0 450 Z" fill="#86EFAC" />
      <path d="M0 330 Q210 275 430 320 T800 310 L800 450 L0 450 Z" fill="#4ADE80" />
      <!-- 森林大樹 -->
      <g class="stage-sway" style="transform-origin: 90px 320px;">
        <rect x="82" y="255" width="16" height="65" rx="6" fill="#92400E" />
        <circle cx="90" cy="238" r="36" fill="#16A34A" />
        <circle cx="70" cy="252" r="26" fill="#22C55E" />
        <circle cx="110" cy="252" r="26" fill="#22C55E" />
      </g>
      <g class="stage-sway" style="transform-origin: 715px 315px; animation-delay: -1.4s;">
        <rect x="707" y="250" width="16" height="65" rx="6" fill="#92400E" />
        <circle cx="715" cy="232" r="38" fill="#15803D" />
        <circle cx="695" cy="248" r="26" fill="#22C55E" />
        <circle cx="735" cy="248" r="26" fill="#22C55E" />
      </g>
      <!-- 森林彎曲賽道 -->
      <path d="M-20 390 Q240 345 450 385 T820 365 L820 450 L-20 450 Z" fill="#FDE68A" />
      <path d="M-20 408 Q240 368 450 404 T820 385" fill="none" stroke="#F59E0B" stroke-width="4" stroke-dasharray="14 12" opacity="0.55" />
      <!-- 草叢花朵 -->
      <g fill="#F43F5E"><circle cx="180" cy="348" r="5" /><circle cx="590" cy="340" r="5" /><circle cx="345" cy="344" r="5" /></g>
      <g fill="#FEF08A"><circle cx="180" cy="348" r="2.2" /><circle cx="590" cy="340" r="2.2" /><circle cx="345" cy="344" r="2.2" /></g>
    `,

    village: () => `
      <defs>
        <linearGradient id="skyVillage" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#60A5FA" />
          <stop offset="60%" stop-color="#DBEAFE" />
          <stop offset="100%" stop-color="#FEF3C7" />
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#skyVillage)" />
      <g class="stage-sun">
        <circle cx="110" cy="80" r="36" fill="#FACC15" />
        <circle cx="110" cy="80" r="48" fill="#FDE047" opacity="0.35" />
      </g>
      <g class="stage-cloud-slow">
        <ellipse cx="340" cy="75" rx="52" ry="20" fill="#FFFFFF" />
        <circle cx="322" cy="66" r="19" fill="#FFFFFF" />
        <circle cx="355" cy="64" r="22" fill="#FFFFFF" />
      </g>
      <g class="stage-cloud-med">
        <ellipse cx="640" cy="96" rx="44" ry="17" fill="#FFFFFF" />
        <circle cx="626" cy="88" r="16" fill="#FFFFFF" />
        <circle cx="654" cy="86" r="18" fill="#FFFFFF" />
      </g>
      <!-- 丘陵草地 -->
      <path d="M0 305 Q220 240 440 295 T800 285 L800 450 L0 450 Z" fill="#A3E635" />
      <path d="M0 345 Q280 320 560 350 T800 340 L800 450 L0 450 Z" fill="#65A30D" opacity="0.35" />
      <!-- 木頭柵欄 -->
      <g stroke="#B45309" stroke-width="5" stroke-linecap="round" opacity="0.7">
        <line x1="20" y1="318" x2="780" y2="318" />
        <line x1="20" y1="334" x2="780" y2="334" />
        ${[40, 110, 180, 250, 320, 390, 460, 530, 600, 670, 740]
          .map((x) => `<line x1="${x}" y1="306" x2="${x}" y2="346" stroke-width="8" />`)
          .join('')}
      </g>
      <!-- 前景泥土廣場 -->
      <ellipse cx="400" cy="410" rx="440" ry="62" fill="#BEF264" />
    `,

    cottage: () => `
      <defs>
        <linearGradient id="skyMorning" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FDE68A" />
          <stop offset="45%" stop-color="#FFEDD5" />
          <stop offset="100%" stop-color="#E0F2FE" />
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#skyMorning)" />
      <g class="stage-sun">
        <circle cx="680" cy="88" r="40" fill="#FB923C" opacity="0.85" />
        <circle cx="680" cy="88" r="54" fill="#FDE047" opacity="0.3" />
      </g>
      <g class="stage-cloud-slow" opacity="0.9">
        <ellipse cx="220" cy="86" rx="48" ry="19" fill="#FFFFFF" />
        <circle cx="204" cy="77" r="18" fill="#FFFFFF" />
        <circle cx="235" cy="75" r="21" fill="#FFFFFF" />
      </g>
      <path d="M0 300 Q200 250 420 295 T800 280 L800 450 L0 450 Z" fill="#86EFAC" />
      <!-- 背景溫馨紅屋頂小屋 -->
      <g transform="translate(55, 195)">
        <rect x="18" y="55" width="110" height="82" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="4" />
        <polygon points="8,60 73,10 138,60" fill="#EF4444" stroke="#B91C1C" stroke-width="4" stroke-linejoin="round" />
        <rect x="56" y="88" width="32" height="49" rx="14" fill="#92400E" />
        <circle cx="36" cy="85" r="12" fill="#BAE6FD" stroke="#D97706" stroke-width="3" />
      </g>
      <!-- 石頭小路 -->
      <path d="M130 332 Q310 385 520 370 T800 395 L800 450 L0 450 L0 365 Z" fill="#4ADE80" />
      <g fill="#E7E5E4" opacity="0.85">
        <ellipse cx="220" cy="395" rx="34" ry="12" />
        <ellipse cx="340" cy="408" rx="38" ry="13" />
        <ellipse cx="470" cy="398" rx="36" ry="12" />
        <ellipse cx="600" cy="410" rx="40" ry="13" />
      </g>
    `,

    grandma: () => `
      <defs>
        <linearGradient id="skySunset" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#A78BFA" />
          <stop offset="48%" stop-color="#FBCFE8" />
          <stop offset="100%" stop-color="#FDE68A" />
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#skySunset)" />
      <circle cx="135" cy="95" r="36" fill="#FEF08A" opacity="0.9" />
      <path d="M0 305 Q250 250 500 300 T800 285 L800 450 L0 450 Z" fill="#34D399" />
      <!-- 奶奶森林木屋 -->
      <g transform="translate(565, 178)">
        <rect x="18" y="65" width="135" height="96" rx="10" fill="#FDE68A" stroke="#92400E" stroke-width="4" />
        <polygon points="4,72 85,12 166,72" fill="#C084FC" stroke="#7E22CE" stroke-width="4" stroke-linejoin="round" />
        <rect x="65" y="102" width="38" height="59" rx="16" fill="#78350F" />
        <rect x="112" y="96" width="26" height="26" rx="6" fill="#FEF08A" stroke="#92400E" stroke-width="3" />
        <rect x="30" y="96" width="24" height="24" rx="6" fill="#FEF08A" stroke="#92400E" stroke-width="3" />
      </g>
      <path d="M0 365 Q300 345 600 375 T800 360 L800 450 L0 450 Z" fill="#10B981" />
    `,

    studio: () => `
      <defs>
        <linearGradient id="skyScroll" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FEFCE8" />
          <stop offset="60%" stop-color="#FEF3C7" />
          <stop offset="100%" stop-color="#E0F2FE" />
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#skyScroll)" />
      <!-- 柔和東方水墨遠山 -->
      <path d="M0 315 Q160 190 310 290 T600 255 T800 305 L800 450 L0 450 Z" fill="#99F6E4" opacity="0.7" />
      <path d="M0 345 Q220 265 440 330 T800 315 L800 450 L0 450 Z" fill="#5EEAD4" opacity="0.55" />
      <!-- 仙氣祥雲 -->
      <g class="stage-cloud-slow" opacity="0.85">
        <ellipse cx="160" cy="84" rx="54" ry="16" fill="#FFFFFF" />
        <circle cx="145" cy="76" r="15" fill="#FFFFFF" />
        <circle cx="176" cy="75" r="18" fill="#FFFFFF" />
      </g>
      <g class="stage-cloud-med" opacity="0.85">
        <ellipse cx="640" cy="76" rx="54" ry="16" fill="#FFFFFF" />
        <circle cx="622" cy="68" r="15" fill="#FFFFFF" />
        <circle cx="655" cy="67" r="18" fill="#FFFFFF" />
      </g>
      <!-- 畫室木地板 / 河岸 -->
      <path d="M0 368 Q400 345 800 372 L800 450 L0 450 Z" fill="#FDE68A" />
      <path d="M0 385 Q200 370 400 386 T800 382 L800 450 L0 450 Z" fill="#BAE6FD" opacity="0.55" />
    `,

    celebration: () => `
      <defs>
        <linearGradient id="skyNight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#312E81" />
          <stop offset="55%" stop-color="#6D28D9" />
          <stop offset="100%" stop-color="#F472B6" />
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#skyNight)" />
      <!-- 閃爍星星 -->
      <g class="stage-twinkle" fill="#FEF08A">
        <circle cx="95" cy="65" r="4" /><circle cx="215" cy="105" r="3.5" />
        <circle cx="350" cy="52" r="5" /><circle cx="515" cy="88" r="4" />
        <circle cx="645" cy="58" r="4.5" /><circle cx="725" cy="120" r="3.5" />
      </g>
      <!-- 慶典彩旗 -->
      <path d="M0 40 Q400 110 800 40" fill="none" stroke="#FEF08A" stroke-width="3" />
      <polygon points="120,62 145,67 130,92" fill="#FB7185" />
      <polygon points="240,76 265,79 252,105" fill="#38BDF8" />
      <polygon points="385,84 415,84 400,112" fill="#FACC15" />
      <polygon points="535,79 560,76 548,105" fill="#4ADE80" />
      <polygon points="655,67 680,62 670,92" fill="#C084FC" />
      <!-- 舞台地面 -->
      <ellipse cx="400" cy="412" rx="450" ry="75" fill="#FDE68A" />
      <ellipse cx="400" cy="412" rx="340" ry="44" fill="#FEF3C7" />
    `,
  };

  /* -------------------------------------------------------------------------
   * 可愛向量角色與互動道具繪製函式（皆以 (0,0) 為中心繪製，方便定位與縮放）
   * ------------------------------------------------------------------------- */
  const ACTORS = {
    turtle: () => `
      <ellipse cx="0" cy="46" rx="44" ry="10" fill="#000" opacity="0.12" />
      <!-- 腳 -->
      <ellipse cx="-24" cy="36" rx="11" ry="8" fill="#4ADE80" stroke="#15803D" stroke-width="3" />
      <ellipse cx="20" cy="36" rx="11" ry="8" fill="#4ADE80" stroke="#15803D" stroke-width="3" />
      <!-- 龜殼 -->
      <path d="M-42 26 C-42 -22 34 -22 34 26 Z" fill="#16A34A" stroke="#14532D" stroke-width="3.5" />
      <path d="M-24 22 C-24 -6 16 -6 16 22 Z" fill="#22C55E" opacity="0.7" />
      <line x1="-40" y1="26" x2="34" y2="26" stroke="#FDE047" stroke-width="6" stroke-linecap="round" />
      <!-- 頭 -->
      <circle cx="42" cy="8" r="22" fill="#86EFAC" stroke="#15803D" stroke-width="3.5" />
      <!-- 小圍巾 -->
      <path d="M22 22 Q36 28 48 22" fill="none" stroke="#F43F5E" stroke-width="7" stroke-linecap="round" />
      <!-- 臉 -->
      <g class="actor-eyes">
        <circle cx="48" cy="4" r="3.6" fill="#1E293B" />
        <circle cx="49.5" cy="2.6" r="1.2" fill="#FFF" />
      </g>
      <circle cx="54" cy="12" r="4" fill="#FDA4AF" opacity="0.75" />
      <path d="M40 14 Q47 20 54 14" fill="none" stroke="#14532D" stroke-width="2.5" stroke-linecap="round" />
    `,

    rabbit: () => `
      <ellipse cx="0" cy="52" rx="34" ry="9" fill="#000" opacity="0.12" />
      <!-- 長耳朵 -->
      <ellipse cx="-12" cy="-46" rx="10" ry="28" transform="rotate(-12 -12 -46)" fill="#FFFFFF" stroke="#94A3B8" stroke-width="3" />
      <ellipse cx="-12" cy="-45" rx="5" ry="18" transform="rotate(-12 -12 -45)" fill="#FBCFE8" />
      <ellipse cx="14" cy="-46" rx="10" ry="28" transform="rotate(14 14 -46)" fill="#FFFFFF" stroke="#94A3B8" stroke-width="3" />
      <ellipse cx="14" cy="-45" rx="5" ry="18" transform="rotate(14 14 -45)" fill="#FBCFE8" />
      <!-- 身體 -->
      <ellipse cx="0" cy="24" rx="26" ry="28" fill="#FFFFFF" stroke="#94A3B8" stroke-width="3" />
      <ellipse cx="0" cy="28" rx="15" ry="18" fill="#FFF1F2" />
      <!-- 運動背心 -->
      <path d="M-21 16 Q0 28 21 16 L18 40 Q0 46 -18 40 Z" fill="#38BDF8" opacity="0.85" />
      <!-- 頭 -->
      <circle cx="0" cy="-12" r="24" fill="#FFFFFF" stroke="#94A3B8" stroke-width="3" />
      <g class="actor-eyes">
        <circle cx="-9" cy="-14" r="3.6" fill="#1E293B" />
        <circle cx="9" cy="-14" r="3.6" fill="#1E293B" />
        <circle cx="-8" cy="-15.5" r="1.2" fill="#FFF" />
        <circle cx="10" cy="-15.5" r="1.2" fill="#FFF" />
      </g>
      <circle cx="-15" cy="-7" r="4.2" fill="#FDA4AF" opacity="0.7" />
      <circle cx="15" cy="-7" r="4.2" fill="#FDA4AF" opacity="0.7" />
      <polygon points="-3,-8 3,-8 0,-4" fill="#FB7185" />
      <path d="M-6 -2 Q0 4 6 -2" fill="none" stroke="#475569" stroke-width="2.2" stroke-linecap="round" />
    `,

    pig1: () => drawPig('#FACC15', 'straw'),
    pig2: () => drawPig('#38BDF8', 'wood'),
    pig3: () => drawPig('#F97316', 'helmet'),

    wolf: () => `
      <ellipse cx="0" cy="54" rx="38" ry="10" fill="#000" opacity="0.14" />
      <!-- 尖耳朵 -->
      <polygon points="-28,-22 -18,-56 -4,-28" fill="#64748B" stroke="#334155" stroke-width="3" stroke-linejoin="round" />
      <polygon points="28,-22 18,-56 4,-28" fill="#64748B" stroke="#334155" stroke-width="3" stroke-linejoin="round" />
      <!-- 身體 -->
      <ellipse cx="0" cy="24" rx="30" ry="30" fill="#64748B" stroke="#334155" stroke-width="3" />
      <ellipse cx="0" cy="28" rx="18" ry="20" fill="#CBD5E1" />
      <!-- 頭 -->
      <circle cx="0" cy="-12" r="27" fill="#64748B" stroke="#334155" stroke-width="3" />
      <ellipse cx="0" cy="-4" rx="18" ry="14" fill="#E2E8F0" />
      <g class="actor-eyes">
        <circle cx="-10" cy="-17" r="4" fill="#FEF08A" stroke="#1E293B" stroke-width="2" />
        <circle cx="10" cy="-17" r="4" fill="#FEF08A" stroke="#1E293B" stroke-width="2" />
        <circle cx="-10" cy="-17" r="1.8" fill="#0F172A" />
        <circle cx="10" cy="-17" r="1.8" fill="#0F172A" />
      </g>
      <!-- 呆萌大鼻子 -->
      <ellipse cx="0" cy="-8" rx="6" ry="4.5" fill="#0F172A" />
      <path d="M-9 2 Q0 7 9 2" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" />
    `,

    redhood: () => `
      <ellipse cx="0" cy="54" rx="34" ry="9" fill="#000" opacity="0.12" />
      <!-- 紅斗篷 -->
      <path d="M-30 48 L-16 -4 L16 -4 L30 48 Z" fill="#EF4444" stroke="#B91C1C" stroke-width="3" stroke-linejoin="round" />
      <!-- 紅頭巾 -->
      <circle cx="0" cy="-14" r="28" fill="#EF4444" stroke="#B91C1C" stroke-width="3" />
      <!-- 臉 -->
      <circle cx="0" cy="-10" r="20" fill="#FFEDD5" />
      <path d="M-19 -14 Q0 -28 19 -14" fill="#78350F" />
      <g class="actor-eyes">
        <circle cx="-7" cy="-10" r="3.2" fill="#1E293B" />
        <circle cx="7" cy="-10" r="3.2" fill="#1E293B" />
        <circle cx="-6" cy="-11.3" r="1.1" fill="#FFF" />
        <circle cx="8" cy="-11.3" r="1.1" fill="#FFF" />
      </g>
      <circle cx="-13" cy="-4" r="3.8" fill="#FDA4AF" opacity="0.75" />
      <circle cx="13" cy="-4" r="3.8" fill="#FDA4AF" opacity="0.75" />
      <path d="M-5 -1 Q0 4 5 -1" fill="none" stroke="#9A3412" stroke-width="2.2" stroke-linecap="round" />
      <!-- 小籃子 -->
      <g transform="translate(28, 28)">
        <path d="M-12 0 Q0 -16 12 0" fill="none" stroke="#92400E" stroke-width="3" />
        <path d="M-14 0 L14 0 L10 16 L-10 16 Z" fill="#F59E0B" stroke="#92400E" stroke-width="2.5" />
        <circle cx="-4" cy="-2" r="4.5" fill="#EF4444" />
        <circle cx="4" cy="-2" r="4.5" fill="#EF4444" />
      </g>
    `,

    grandma: () => `
      <ellipse cx="0" cy="54" rx="34" ry="9" fill="#000" opacity="0.12" />
      <!-- 紫色披肩長裙 -->
      <path d="M-28 48 L-16 0 L16 0 L28 48 Z" fill="#A855F7" stroke="#6B21A8" stroke-width="3" />
      <!-- 銀髮髮髻 -->
      <circle cx="0" cy="-38" r="12" fill="#E2E8F0" stroke="#94A3B8" stroke-width="2.5" />
      <circle cx="0" cy="-14" r="24" fill="#E2E8F0" stroke="#94A3B8" stroke-width="2.5" />
      <!-- 慈祥臉龐 -->
      <circle cx="0" cy="-10" r="19" fill="#FFEDD5" />
      <!-- 圓眼鏡 -->
      <circle cx="-7" cy="-11" r="6" fill="none" stroke="#B45309" stroke-width="2.2" />
      <circle cx="7" cy="-11" r="6" fill="none" stroke="#B45309" stroke-width="2.2" />
      <line x1="-1" y1="-11" x2="1" y2="-11" stroke="#B45309" stroke-width="2" />
      <g class="actor-eyes">
        <circle cx="-7" cy="-11" r="2.2" fill="#1E293B" />
        <circle cx="7" cy="-11" r="2.2" fill="#1E293B" />
      </g>
      <circle cx="-13" cy="-4" r="3.6" fill="#FDA4AF" opacity="0.65" />
      <circle cx="13" cy="-4" r="3.6" fill="#FDA4AF" opacity="0.65" />
      <path d="M-6 -1 Q0 5 6 -1" fill="none" stroke="#9A3412" stroke-width="2.2" stroke-linecap="round" />
    `,

    maliang: () => `
      <ellipse cx="0" cy="54" rx="34" ry="9" fill="#000" opacity="0.12" />
      <!-- 古裝小袍子 -->
      <path d="M-26 48 L-16 2 L16 2 L26 48 Z" fill="#0EA5E9" stroke="#0369A1" stroke-width="3" />
      <path d="M-12 4 L10 34" stroke="#FDE047" stroke-width="4" stroke-linecap="round" />
      <!-- 髮髻 -->
      <circle cx="0" cy="-36" r="10" fill="#1E293B" />
      <rect x="-12" y="-38" width="24" height="5" rx="2.5" fill="#F43F5E" />
      <!-- 頭 -->
      <circle cx="0" cy="-12" r="22" fill="#FFEDD5" stroke="#D97706" stroke-width="2.5" />
      <path d="M-20 -16 Q0 -34 20 -16" fill="#1E293B" />
      <g class="actor-eyes">
        <circle cx="-8" cy="-12" r="3.2" fill="#1E293B" />
        <circle cx="8" cy="-12" r="3.2" fill="#1E293B" />
        <circle cx="-7" cy="-13.2" r="1.1" fill="#FFF" />
        <circle cx="9" cy="-13.2" r="1.1" fill="#FFF" />
      </g>
      <circle cx="-14" cy="-5" r="3.8" fill="#FDA4AF" opacity="0.7" />
      <circle cx="14" cy="-5" r="3.8" fill="#FDA4AF" opacity="0.7" />
      <path d="M-5 -2 Q0 4 5 -2" fill="none" stroke="#9A3412" stroke-width="2.2" stroke-linecap="round" />
      <!-- 閃亮神筆 -->
      <g transform="translate(30, 6) rotate(22)">
        <rect x="-4" y="-36" width="8" height="56" rx="4" fill="#F59E0B" stroke="#92400E" stroke-width="2.5" />
        <path d="M-6 -36 Q0 -56 6 -36 Z" fill="#FEF08A" stroke="#D97706" stroke-width="2" />
        <circle cx="0" cy="-48" r="8" fill="#FDE047" opacity="0.55" />
      </g>
    `,

    signpost: (props = {}) => `
      <rect x="-5" y="0" width="10" height="52" rx="4" fill="#92400E" />
      <rect x="-44" y="-44" width="88" height="54" rx="14" fill="#FFFBEB" stroke="#F59E0B" stroke-width="4" />
      <text x="0" y="-10" text-anchor="middle" font-size="30" font-weight="900" fill="#D97706">${escapeXml(props.label || 'ㄅ')}</text>
      ${props.sub ? `<text x="0" y="4" text-anchor="middle" font-size="11" font-weight="700" fill="#92400E">${escapeXml(props.sub)}</text>` : ''}
    `,

    house_straw: () => `
      <rect x="-42" y="-12" width="84" height="62" rx="6" fill="#FEF08A" stroke="#CA8A04" stroke-width="3.5" />
      <polygon points="-52,-8 0,-56 52,-8" fill="#FACC15" stroke="#A16207" stroke-width="3.5" stroke-linejoin="round" />
      <rect x="-14" y="14" width="28" height="36" rx="10" fill="#A16207" />
    `,

    house_brick: () => `
      <rect x="-48" y="-16" width="96" height="68" rx="6" fill="#FB7185" stroke="#9F1239" stroke-width="3.5" />
      <g stroke="#FFE4E6" stroke-width="2" opacity="0.6">
        <line x1="-46" y1="2" x2="46" y2="2" />
        <line x1="-46" y1="20" x2="46" y2="20" />
        <line x1="-46" y1="36" x2="46" y2="36" />
      </g>
      <polygon points="-58,-12 0,-64 58,-12" fill="#EF4444" stroke="#991B1B" stroke-width="3.5" stroke-linejoin="round" />
      <rect x="24" y="-58" width="14" height="26" rx="3" fill="#B91C1C" />
      <rect x="-15" y="12" width="30" height="40" rx="12" fill="#78350F" />
      <circle cx="28" cy="8" r="10" fill="#FEF08A" stroke="#9F1239" stroke-width="2.5" />
    `,

    mini_clock: (props = {}) => {
      const hour = Number(props.hour || 7);
      const min = Number(props.minute || 0);
      const hourAngle = ((hour % 12) + min / 60) * 30;
      const minAngle = min * 6;
      return `
        <circle cx="0" cy="0" r="54" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="7" />
        <circle cx="0" cy="0" r="46" fill="#FAF5FF" />
        ${[12, 3, 6, 9]
          .map((n, i) => {
            const pos = [
              [0, -31],
              [33, 5],
              [0, 39],
              [-33, 5],
            ][i];
            return `<text x="${pos[0]}" y="${pos[1]}" text-anchor="middle" font-size="14" font-weight="900" fill="#6D28D9">${n}</text>`;
          })
          .join('')}
        <line x1="0" y1="0" x2="0" y2="-24" stroke="#EF4444" stroke-width="5.5" stroke-linecap="round" transform="rotate(${hourAngle})" />
        <line x1="0" y1="0" x2="0" y2="-35" stroke="#2563EB" stroke-width="4" stroke-linecap="round" transform="rotate(${minAngle})" />
        <circle cx="0" cy="0" r="5" fill="#F59E0B" />
      `;
    },

    magic_canvas: (props = {}) => `
      <rect x="-66" y="-52" width="132" height="104" rx="14" fill="#FFFBEB" stroke="#D97706" stroke-width="5" />
      <rect x="-56" y="-42" width="112" height="84" rx="8" fill="#FFFFFF" stroke="#FDE68A" stroke-width="2" />
      <text x="0" y="14" text-anchor="middle" font-size="54" font-weight="900" fill="${props.color || '#0F766E'}">${escapeXml(props.label || '日')}</text>
      ${props.sub ? `<text x="0" y="36" text-anchor="middle" font-size="13" font-weight="700" fill="#B45309">${escapeXml(props.sub)}</text>` : ''}
    `,

    magic_badge: (props = {}) => `
      <circle cx="0" cy="0" r="44" fill="#FEF08A" stroke="#F59E0B" stroke-width="4" />
      <text x="0" y="16" text-anchor="middle" font-size="44">${escapeXml(props.emoji || '✨')}</text>
    `,
  };

  function drawPig(accentColor, hatType) {
    const hat =
      hatType === 'straw'
        ? `<ellipse cx="0" cy="-34" rx="28" ry="6" fill="#FDE047" stroke="#CA8A04" stroke-width="2.5" /><path d="M-15 -34 Q0 -50 15 -34 Z" fill="#FACC15" stroke="#CA8A04" stroke-width="2.5" />`
        : hatType === 'helmet'
          ? `<path d="M-22 -24 C-22 -48 22 -48 22 -24 Z" fill="#F97316" stroke="#C2410C" stroke-width="2.5" /><rect x="-26" y="-26" width="52" height="6" rx="3" fill="#EA580C" />`
          : `<rect x="-18" y="-38" width="36" height="10" rx="5" fill="#38BDF8" stroke="#0369A1" stroke-width="2" />`;

    return `
      <ellipse cx="0" cy="52" rx="34" ry="9" fill="#000" opacity="0.12" />
      <!-- 耳朵 -->
      <circle cx="-20" cy="-28" r="10" fill="#F9A8D4" stroke="#DB2777" stroke-width="2.5" />
      <circle cx="20" cy="-28" r="10" fill="#F9A8D4" stroke="#DB2777" stroke-width="2.5" />
      <!-- 圓滾滾身體 -->
      <ellipse cx="0" cy="24" rx="28" ry="28" fill="#FBCFE8" stroke="#DB2777" stroke-width="3" />
      <path d="M-23 18 Q0 30 23 18 L20 44 Q0 50 -20 44 Z" fill="${accentColor}" opacity="0.9" />
      <!-- 頭 -->
      <circle cx="0" cy="-12" r="24" fill="#FBCFE8" stroke="#DB2777" stroke-width="3" />
      ${hat}
      <g class="actor-eyes">
        <circle cx="-9" cy="-16" r="3.2" fill="#1E293B" />
        <circle cx="9" cy="-16" r="3.2" fill="#1E293B" />
      </g>
      <!-- 可愛豬鼻子 -->
      <ellipse cx="0" cy="-6" rx="10" ry="7" fill="#F472B6" stroke="#DB2777" stroke-width="2" />
      <circle cx="-3.5" cy="-6" r="2" fill="#9D174D" />
      <circle cx="3.5" cy="-6" r="2" fill="#9D174D" />
    `;
  }

  function escapeXml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderScene(containerEl, scene, options = {}) {
    if (!containerEl || !scene) return;
    const { interactive = true, onActorClick = null } = options;

    const bgFn = BACKGROUNDS[scene.bg] || BACKGROUNDS.forest;
    const actorsMarkup = (scene.actors || [])
      .map((actor, idx) => {
        const drawFn = ACTORS[actor.type] || ACTORS.magic_badge;
        const scale = actor.scale || 1;
        const flip = actor.flip ? -1 : 1;
        const animClass = actor.anim ? `actor-anim-${actor.anim}` : 'actor-anim-idle';
        const clickable = interactive && (actor.tapLine || actor.tapAudio);

        return `
          <g class="stage-actor ${clickable ? 'is-clickable' : ''}"
             data-actor-idx="${idx}"
             transform="translate(${actor.x}, ${actor.y})">
            <g class="${animClass}">
              <g transform="scale(${scale * flip}, ${scale})">
                ${clickable ? `<circle cx="0" cy="4" r="56" fill="#FDE047" opacity="0.16" class="actor-halo" />` : ''}
                ${drawFn(actor.props || {})}
              </g>
            </g>
          </g>
        `;
      })
      .join('');

    containerEl.innerHTML = `
      <div class="relative w-full aspect-[16/9] rounded-3xl overflow-hidden shadow-inner border-4 border-amber-200 bg-sky-100 select-none">
        <svg viewBox="0 0 800 450" class="w-full h-full block" role="img" aria-label="${escapeXml(scene.title || '故事舞台')}">
          ${bgFn()}
          <g class="stage-actors-layer">${actorsMarkup}</g>
          <g class="stage-surprise-layer"></g>
        </svg>
        <div class="stage-bubble-layer pointer-events-none absolute inset-0 overflow-hidden"></div>
        <div class="stage-particle-layer pointer-events-none absolute inset-0 overflow-hidden"></div>
      </div>
    `;

    const actorEls = containerEl.querySelectorAll('.stage-actor');
    actorEls.forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.getAttribute('data-actor-idx'));
        const actor = scene.actors[idx];
        if (!actor) return;

        // 彈跳回饋動畫
        el.classList.remove('actor-pop-trigger');
        void el.offsetWidth;
        el.classList.add('actor-pop-trigger');

        spawnParticles(containerEl, (actor.x / 800) * 100, (actor.y / 450) * 100, ['✨', '⭐', '💛']);

        if (actor.tapLine) {
          showBubble(containerEl, (actor.x / 800) * 100, Math.max(12, ((actor.y - 78) / 450) * 100), actor.tapLine);
        }

        if (onActorClick) onActorClick(actor);
      });
    });
  }

  function showBubble(containerEl, leftPct, topPct, text) {
    const layer = containerEl.querySelector('.stage-bubble-layer');
    if (!layer || !text) return;
    layer.innerHTML = '';
    const bubble = document.createElement('div');
    bubble.className =
      'absolute -translate-x-1/2 -translate-y-full px-3.5 py-2 rounded-2xl bg-white/95 border-2 border-amber-300 shadow-lg text-xs sm:text-sm font-black text-amber-950 max-w-[230px] text-center animate-bubble-pop';
    bubble.style.left = `${Math.min(82, Math.max(18, leftPct))}%`;
    bubble.style.top = `${Math.min(72, Math.max(18, topPct))}%`;
    bubble.textContent = text;
    layer.appendChild(bubble);

    setTimeout(() => {
      if (bubble.parentNode) bubble.remove();
    }, 2800);
  }

  function spawnParticles(containerEl, leftPct, topPct, emojis = ['⭐', '✨', '🎉']) {
    const layer = containerEl.querySelector('.stage-particle-layer');
    if (!layer) return;
    for (let i = 0; i < 8; i++) {
      const span = document.createElement('span');
      span.textContent = emojis[i % emojis.length];
      span.className = 'absolute text-lg sm:text-2xl animate-stage-particle';
      const angle = (Math.PI * 2 * i) / 8;
      const dist = 36 + Math.random() * 44;
      span.style.left = `${leftPct}%`;
      span.style.top = `${topPct}%`;
      span.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      span.style.setProperty('--dy', `${Math.sin(angle) * dist - 20}px`);
      layer.appendChild(span);
      setTimeout(() => span.remove(), 950);
    }
  }

  function showSurprise(containerEl, surprise) {
    if (!containerEl || !surprise) return;
    const layer = containerEl.querySelector('.stage-surprise-layer');
    if (!layer) return;
    const drawFn = ACTORS[surprise.type] || ACTORS.magic_badge;
    const scale = surprise.scale || 1.1;
    layer.innerHTML = `
      <g transform="translate(${surprise.x || 400}, ${surprise.y || 225})">
        <g class="actor-surprise-in">
          <g transform="scale(${scale})">
            ${drawFn(surprise.props || {})}
          </g>
        </g>
      </g>
    `;
    spawnParticles(containerEl, ((surprise.x || 400) / 800) * 100, ((surprise.y || 225) / 450) * 100, [
      '🌟',
      '✨',
      '🎉',
      '💫',
    ]);
    if (surprise.caption) {
      showBubble(
        containerEl,
        ((surprise.x || 400) / 800) * 100,
        Math.max(14, (((surprise.y || 225) - 75) / 450) * 100),
        surprise.caption
      );
    }
  }

  window.TheaterStage = {
    renderScene,
    showBubble,
    spawnParticles,
    showSurprise,
    BACKGROUNDS: Object.keys(BACKGROUNDS),
    ACTORS: Object.keys(ACTORS),
  };
})();
