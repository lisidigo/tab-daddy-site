/* Tab Daddy Website i18n — auto-detects browser language & supports manual switching across all pages (7 languages) */
(function () {
  const STORAGE_KEY = 'tabDaddySiteLang';

  const LANGUAGES = [
    { code: 'en', label: 'English' },
    { code: 'zh-TW', label: '繁體中文' },
    { code: 'zh-CN', label: '简体中文' },
    { code: 'ja', label: '日本語' },
    { code: 'ko', label: '한국어' },
    { code: 'es', label: 'Español' },
    { code: 'vi', label: 'Tiếng Việt' },
  ];

  const I18N = {
    en: {
      /* Shared Nav & Footer */
      navHome: 'Home',
      navFeatures: 'Features',
      navTips: 'Pro Tips',
      navLite: 'Lite',
      navFullTabDaddy: 'Full Tab Daddy',
      navPrivacy: 'Privacy Policy',
      navSupport: 'Support',
      navDisclaimer: 'Disclaimer',
      footerCopy: '© 2027 Tab Daddy',

      /* Page Titles */
      pageTitleIndex: 'Tab Daddy — Zero Duplicate Tabs, Effortless Tab Groups',
      pageTitleTips: 'Tab Daddy — Pro Tips & Chrome Setup Guide',
      pageTitleLite: 'No Duplicate Tabs by Tab Daddy — Simple, Fast & 100% Local',
      pageTitlePrivacy: 'Tab Daddy — Privacy Policy',

      /* index.html */
      idxHeroTitle: 'Keep Chrome calm. Zero duplicate tabs.',
      idxHeroLead:
        'Tab Daddy automatically focuses existing tabs when you click duplicate links, organizes your workspace with native Chrome Tab Groups, and merges idle duplicates while protecting half-typed drafts — 100% locally in your browser.',
      idxBtnAdd: 'Add to Chrome',
      idxBtnPrivacy: 'Read Privacy Policy',
      idxMetaNote: 'Manifest V3 · 100% Local Execution · Zero Analytics or Tracking',
      idxFeaturesTitle: 'Designed for focused browser workspaces',
      idxFeaturesIntro:
        'Built to stay out of your way while keeping dozens of open docs, chats, and tabs tidy.',
      idxFeat1Title: 'Instant Duplicate Focus',
      idxFeat1DescHtml:
        'Clicking a link that is already open switches straight to your existing tab and window—stripping tracking parameters like <code>utm_*</code> and forwarding specific headings, sheet tabs, or slide anchors.',
      idxFeat2Title: 'Smart Cloud Document Matching',
      idxFeat2DescHtml:
        'Recognizes Google Docs, Sheets, Slides, Drive, Figma, and Notion by document ID while leaving action links like <code>/copy</code>, <code>/export</code>, and <code>/present</code> untouched.',
      idxFeat3Title: 'Pinned Groups & Auto-Collapse',
      idxFeat3Desc:
        'Keeps pinned groups organized first, auto-groups sites with 2+ tabs alphabetically, collapses inactive groups to save space, and caps spare blank New Tabs to one.',
      idxFeat4Title: 'Draft-Safe Auto-Merge',
      idxFeat4Desc:
        'Before closing an idle duplicate tab, Tab Daddy runs a local boolean-only check for unsaved textareas, modified inputs, or active reply composers—never closing a tab with an active draft.',
      idxPrivacyTitle: 'Privacy by Design',
      idxPrivacyLeadHtml:
        'Tab Daddy runs 100% locally inside Chrome using <code>chrome.storage.local</code> and <code>chrome.storage.session</code>.',
      idxPrivacyLi1: 'Zero external servers, zero analytics, and zero telemetry.',
      idxPrivacyLi2: 'Never reads, logs, or transmits your form text, passwords, or browsing history.',
      idxPrivacyLi3Html: 'Full details are available in our <a href="privacy.html">Privacy Policy</a>.',
      idxSupportTitle: 'Support & Feedback',
      idxSupportLead:
        'Need help with Tab Daddy, want to report a bug, or have a feature request? Reach out via the support tab on the Tab Daddy Chrome Web Store listing or email:',
      idxSupportLabel: 'Support Contact:',
      idxDisclaimerTitle: 'Legal Disclaimer',
      idxDisclaimerBody:
        'Tab Daddy is provided “as is” and “as available” without warranties of any kind, express or implied. To the fullest extent permitted by applicable law, the developer shall not be liable for any direct, indirect, incidental, consequential, or special damages—including any lost tabs, unsaved form data, or interruption of work—arising out of your use of the extension.',

      /* lite.html */
      liteHeroTitle: 'One tab per URL. Zero clutter.',
      liteHeroLeadHtml:
        '<strong>No Duplicate Tabs by Tab Daddy</strong> keeps Chrome simple: whenever you open a URL that is already open, it closes the duplicate and bounces you straight back to the original tab. It also merges duplicate tabs automatically—using only <code>tabs</code> and <code>storage</code> permissions.',
      liteBtnExplore: 'Explore Full Tab Daddy',
      liteBtnPrivacy: 'Read Privacy Policy',
      liteMetaNote: 'Manifest V3 · Zero Host Permissions · 100% Local Execution',
      liteFeaturesTitle: 'Minimal by design',
      liteFeaturesIntro:
        'Built for people who just want duplicate tabs gone without extra complexity.',
      liteFeat1Title: 'Instant Bounce-Back',
      liteFeat1Desc:
        'Opening a link that is already open closes the duplicate and focuses the original tab—across the current window or all Chrome windows.',
      liteFeat2Title: 'One-Click & Auto Merge',
      liteFeat2Desc:
        'Automatically merges duplicate tabs and tracks your total merged count locally. Never closes active tabs or tabs marked as drafts.',
      liteFeat3Title: 'Smart URL Matching',
      liteFeat3DescHtml:
        'Strips tracking parameters like <code>utm_*</code> and <code>fbclid</code>, ignores standard <code>#anchors</code>, and preserves SPA routes like <code>#/</code>.',
      liteFeat4Title: 'Want More Power?',
      liteFeat4DescHtml:
        'Upgrade anytime to the full <a href="https://chromewebstore.google.com/detail/tab-daddy/ilaonichadikmmihmcapgpanjnjjlcbd?hl=en-US&utm_source=ext_sidebar" target="_blank" rel="noopener noreferrer">Tab Daddy</a> extension for auto-grouping, sorting, auto-collapse, and pinned groups.',
      liteDisclaimerTitle: 'Legal Disclaimer',
      liteDisclaimerBody:
        'No Duplicate Tabs by Tab Daddy is provided “as is” without warranties of any kind. To the fullest extent permitted by law, the developer is not liable for any lost tabs, unsaved data, or other damages arising from its use.',

      /* privacy.html */
      privTitle: 'Tab Daddy Privacy Policy',
      privUpdated: 'Last updated: December 21, 2026',
      privHighlight:
        'Tab Daddy operates 100% locally inside your Chrome browser. It collects zero personal data, makes zero external network requests, uses zero analytics or telemetry, and never sells or shares any information with third parties.',
      privS1Title: '1. Data We Access Locally (and Why)',
      privS1Li1Html:
        '<strong>Open tab URLs and titles (<code>tabs</code> permission):</strong> Used solely in memory to detect duplicate URLs, forward deep-link anchors, sort tabs inside groups, and cap spare blank New Tabs.',
      privS1Li2Html:
        '<strong>Tab group metadata (<code>tabGroups</code> permission):</strong> Used to create, name, color, pin, reorder, and collapse Chrome native tab groups.',
      privS1Li3Html:
        '<strong>Local settings &amp; counters (<code>storage</code> permission):</strong> Your preferences, pinned group list, domain allowlist, and prevented-duplicate counter are saved exclusively in <code>chrome.storage.local</code>. Temporary session exemptions (for “Open anyway” tabs and click-to-peek group state) are stored in <code>chrome.storage.session</code> and cleared automatically when Chrome closes.',
      privS1Li4Html:
        '<strong>On-demand draft detection (<code>scripting</code> &amp; optional host permissions):</strong> Before closing an idle duplicate tab during merge, Tab Daddy can run a minimal, self-contained check to detect whether the page has unsaved user input in non-sensitive form fields (<code>&lt;textarea&gt;</code>, modified non-password/non-hidden <code>&lt;input&gt;</code>, or focused/dialog-scoped composer elements). The check <strong>never reads, logs, stores, or transmits your typed text</strong>; it returns only a boolean flag (<code>hasDraft: true | false</code>).',
      privS1Li5Html:
        '<strong>Context menu (<code>contextMenus</code> permission):</strong> Adds a single right-click menu entry to pin or unpin the current tab’s group.',
      privS2Title: '2. Data Never Collected or Transmitted',
      privS2Li1: 'No browsing history is uploaded or stored persistently.',
      privS2Li2: 'No form contents, passwords, cookies, or page text are read or exported.',
      privS2Li3: 'No remote scripts, analytics SDKs, advertising identifiers, or external APIs are used.',
      privS3Title: '3. User Control & Deletion',
      privS3Body:
        'You can pause Tab Daddy, reset counters, or edit pinned groups and allowlisted domains at any time from the extension popup. Uninstalling Tab Daddy permanently deletes all locally stored preferences from your browser.',
      privS4Title: '4. Legal Disclaimer & Limitation of Liability',
      privS4P1:
        'Tab Daddy is provided on an “AS IS” and “AS AVAILABLE” basis, without warranties of any kind, whether express, implied, or statutory, including but not limited to implied warranties of merchantability, fitness for a particular purpose, or non-infringement.',
      privS4P2:
        'To the maximum extent permitted by applicable law, the developer and publisher of Tab Daddy shall not be liable for any direct, indirect, incidental, special, consequential, or exemplary damages—including without limitation any loss of open tabs, unsaved form data, work product, or browser session state—arising out of or in connection with your use of or inability to use the extension. You use Tab Daddy at your own discretion and risk.',
      privS5Title: '5. Contact',
      privS5Body:
        'If you have questions about this privacy policy or disclaimer, please contact the publisher via the support link listed on the Tab Daddy Chrome Web Store page.',

      /* tips.html */
      tipsEyebrow: 'PRO TIPS GUIDE',
      tipsHeroTitle: 'Get the most out of Tab Daddy',
      tipsHeroLead:
        'A few built-in Chrome settings make Tab Daddy feel even cleaner, calmer, and faster. Follow these quick visual guides.',
      tipsBtnAdd: 'Add Tab Daddy to Chrome',
      tipsBtnLite: 'Try Simple Lite Version',
      tipPinTabTag: 'Tip 1 · Start Here',
      tipPinTabTitle: 'Pin Your Important, Daily Tabs',
      tipPinTabDesc:
        'For tabs you visit constantly (like Gmail, Calendar, or Slack), pin them directly in Chrome so they stay visible at the far left and never get buried inside a group.',
      tipPinTabS1: 'Right-click any important tab you want always within reach.',
      tipPinTabS2: 'Select “Pin” so Chrome locks it as a compact icon on the far left.',
      tipPinTabS3: 'Tab Daddy never groups, moves, or collapses Chrome’s native pinned tabs.',
      tip1Tag: 'Tip 2 · Recommended',
      tip1Title: 'Turn on Vertical Tabs in Chrome',
      tip1Desc:
        'Switch Chrome’s tab strip to the left sidebar so collapsed and expanded groups stack neatly with full, readable labels.',
      tip1S1: 'Right-click an empty spot on Chrome’s tab bar and select “Turn on vertical tabs”.',
      tip1S2: 'Or open Chrome Settings → Appearance → Tab position → Vertical.',
      tip1S3: 'Tab Daddy’s auto-group and auto-collapse keep the sidebar tidy automatically.',
      tip2Tag: 'Tip 3 · Clean Bookmarks',
      tip2Title: 'Hide Tab Groups from the Bookmarks Bar',
      tip2Desc:
        'Tab Daddy never edits your bookmarks. Those group chips on the bookmarks bar are added by Chrome itself—you can hide them in one click.',
      tip2S1: 'Right-click an empty space on your bookmarks bar.',
      tip2S2: 'Uncheck “Show tab groups”.',
      tip2S3: 'Or open Chrome Settings → Appearance and toggle off “Show tab groups in bookmarks bar”.',
      tip3Tag: 'Tip 4 · Fast Pinning',
      tip3Title: '3 Ways to Pin or Unpin Any Group',
      tip3Desc:
        'Pinned groups stay ordered first right after Chrome’s native pinned tabs, even with a single tab open.',
      tip3S1: 'Click Pin / Pinned next to any group inside the Tab Daddy popup.',
      tip3S2: 'Rename a group in Chrome with a leading “!” (for example: !Design → 📌 Design).',
      tip3S3: 'Press Alt+Shift+P on any active tab to pin or unpin its group instantly.',
      tip4Tag: 'Tip 5 · Power Features',
      tip4Title: 'Use Click-to-Peek & Domain Allowlist',
      tip4Desc:
        'Inspect collapsed groups without losing your place, and keep multiple tabs open side by side on sites you need.',
      tip4S1:
        'Click-to-Peek: Click a collapsed group header to peek inside; it stays open until you switch to another tab.',
      tip4S2:
        'Domain Allowlist: Add domains like docs.google.com or github.com to allow multiple copies without auto-merging.',
      tip4S3: 'Draft-safe merging: Tabs with unsaved text or draft title markers are never closed.',
      tipsCtaTitle: 'Want something even simpler?',
      tipsCtaDesc:
        'If you only want duplicate tabs bounced back to the original tab with zero grouping complexity, try No Duplicate Tabs by Tab Daddy.',
      tipsCtaBtn: 'Explore Lite Version →',
    },

    'zh-TW': {
      navHome: '首頁',
      navFeatures: '功能特色',
      navTips: '使用技巧',
      navLite: '極簡版',
      navFullTabDaddy: '完整版 Tab Daddy',
      navPrivacy: '隱私權政策',
      navSupport: '支援',
      navDisclaimer: '免責聲明',
      footerCopy: '© 2027 Tab Daddy',

      pageTitleIndex: 'Tab Daddy — 告別重複分頁，輕鬆自動分組',
      pageTitleTips: 'Tab Daddy — 進階使用技巧與 Chrome 設定指南',
      pageTitleLite: 'No Duplicate Tabs by Tab Daddy — 極簡、快速、100% 本機運作',
      pageTitlePrivacy: 'Tab Daddy — 隱私權政策',

      idxHeroTitle: '讓 Chrome 保持清爽，零重複分頁。',
      idxHeroLead:
        '當你點擊已經開啟的連結時，Tab Daddy 會自動跳回原分頁，並用 Chrome 原生群組幫你自動整理、自動合併閒置重複分頁，同時保護尚未儲存的草稿——全程 100% 在本機瀏覽器執行。',
      idxBtnAdd: '免費安裝到 Chrome',
      idxBtnPrivacy: '閱讀隱私權政策',
      idxMetaNote: 'Manifest V3 · 100% 本機執行 · 零追蹤分析',
      idxFeaturesTitle: '為專注工作而設計的瀏覽器空間',
      idxFeaturesIntro: '默默在背景運作，讓數十個文件、聊天視窗與分頁保持井然有序。',
      idxFeat1Title: '瞬間跳回已開啟分頁',
      idxFeat1DescHtml:
        '點擊已開啟的連結會直接切換回原本的分頁與視窗，並自動移除 <code>utm_*</code> 等追蹤參數，同時保留特定標題、試算表分頁或簡報頁碼錨點。',
      idxFeat2Title: '智慧雲端文件辨識',
      idxFeat2DescHtml:
        '透過文件 ID 精準辨識 Google Docs、Sheets、Slides、Drive、Figma 與 Notion，並避開 <code>/copy</code>、<code>/export</code> 與 <code>/present</code> 等動作連結。',
      idxFeat3Title: '釘選群組與自動摺疊',
      idxFeat3Desc:
        '將釘選群組固定排在最前面，滿 2 個分頁的網站自動依字母分組並摺疊非使用中的群組，同時將多餘的空白新分頁限制為 1 個。',
      idxFeat4Title: '草稿保護安全合併',
      idxFeat4Desc:
        '關閉閒置重複分頁前，Tab Daddy 會在本地執行布林值草稿檢查（未儲存的輸入框或回覆視窗），絕不會誤關正在編輯的草稿分頁。',
      idxPrivacyTitle: '從設計就重視隱私',
      idxPrivacyLeadHtml:
        'Tab Daddy 100% 在 Chrome 本地執行，僅使用 <code>chrome.storage.local</code> 與 <code>chrome.storage.session</code>。',
      idxPrivacyLi1: '零外部伺服器、零數據分析、零遙測紀錄。',
      idxPrivacyLi2: '絕不讀取、紀錄或傳送你的表單內容、密碼或瀏覽紀錄。',
      idxPrivacyLi3Html: '完整說明請參閱我們的<a href="privacy.html">隱私權政策</a>。',
      idxSupportTitle: '支援與意見回饋',
      idxSupportLead:
        '使用 Tab Daddy 需要協助、想回報問題或提出新功能建議嗎？歡迎透過 Chrome 線上應用程式商店的支援分頁或以下信箱聯絡我們：',
      idxSupportLabel: '支援信箱：',
      idxDisclaimerTitle: '免責聲明',
      idxDisclaimerBody:
        'Tab Daddy 係依「現況」及「可用狀態」提供，不提供任何明示或默示之擔保。在適用法律允許的最大範圍內，開發者對因使用本擴充功能所引起的任何直接、間接、附帶、衍生或特殊損害（包括但不限於遺失分頁、未儲存的表單資料或工作中斷）均不負任何法律責任。',

      liteHeroTitle: '每個網址只留一個分頁，零雜亂。',
      liteHeroLeadHtml:
        '<strong>No Duplicate Tabs by Tab Daddy</strong> 讓 Chrome 維持極致簡單：每當你打開已經開啟的網址，它會關閉重複分頁並直接跳回原本的分頁，也支援自動合併重複分頁——僅需 <code>tabs</code> 與 <code>storage</code> 權限。',
      liteBtnExplore: '探索完整版 Tab Daddy',
      liteBtnPrivacy: '閱讀隱私權政策',
      liteMetaNote: 'Manifest V3 · 零主機權限 · 100% 本機執行',
      liteFeaturesTitle: '極簡設計',
      liteFeaturesIntro: '專為只想清除重複分頁、不需要複雜設定的使用者打造。',
      liteFeat1Title: '瞬間彈回原分頁',
      liteFeat1Desc:
        '打開已存在的連結時，會立即關閉重複分頁並聚焦原分頁——可選擇僅限目前視窗或跨所有 Chrome 視窗。',
      liteFeat2Title: '一鍵與自動合併',
      liteFeat2Desc:
        '自動合併重複分頁並在本機記錄累計合併次數，絕不關閉使用中的分頁或標記為草稿的分頁。',
      liteFeat3Title: '智慧網址比對',
      liteFeat3DescHtml:
        '自動過濾 <code>utm_*</code> 與 <code>fbclid</code> 等追蹤參數，忽略一般 <code>#anchors</code>，並完整保留 <code>#/</code> 等 SPA 路由。',
      liteFeat4Title: '想要更多強大功能？',
      liteFeat4DescHtml:
        '隨時升級至完整版 <a href="https://chromewebstore.google.com/detail/tab-daddy/ilaonichadikmmihmcapgpanjnjjlcbd?hl=en-US&utm_source=ext_sidebar" target="_blank" rel="noopener noreferrer">Tab Daddy</a>，享受自動分組、排序、自動摺疊與釘選群組功能。',
      liteDisclaimerTitle: '免責聲明',
      liteDisclaimerBody:
        'No Duplicate Tabs by Tab Daddy 係依「現況」提供，不附帶任何形式之擔保。在法律允許的最大範圍內，開發者對因使用本擴充功能所造成之分頁遺失、未儲存資料或其他任何損害均不負賠償責任。',

      privTitle: 'Tab Daddy 隱私權政策',
      privUpdated: '最後更新：2026 年 12 月 21 日',
      privHighlight:
        'Tab Daddy 100% 在你的 Chrome 瀏覽器本地運作。它收集零個人資料、不發送任何外部網路請求、不使用分析或遙測工具，也絕不會向第三方出售或分享任何資訊。',
      privS1Title: '1. 我們在本機存取的資料與用途',
      privS1Li1Html:
        '<strong>已開啟分頁的網址與標題（<code>tabs</code> 權限）：</strong>僅在記憶體中用來偵測重複網址、轉跳深層連結錨點、排序群組內分頁，以及限制多餘的空白新分頁數量。',
      privS1Li2Html:
        '<strong>分頁群組中繼資料（<code>tabGroups</code> 權限）：</strong>用來建立、命名、上色、釘選、排序與摺疊 Chrome 原生分頁群組。',
      privS1Li3Html:
        '<strong>本機設定與統計次數（<code>storage</code> 權限）：</strong>你的偏好設定、釘選群組清單、允許清單與防止重複次數僅保存在 <code>chrome.storage.local</code>。暫時性的工作階段豁免（例如「仍然開啟」分頁與點擊偷看狀態）存放在 <code>chrome.storage.session</code>，關閉 Chrome 後自動清除。',
      privS1Li4Html:
        '<strong>隨選草稿偵測（<code>scripting</code> 與選用主機權限）：</strong>合併關閉閒置重複分頁前，Tab Daddy 可執行輕量且獨立的檢查，判斷頁面在非敏感表單欄位（<code>&lt;textarea&gt;</code>、已修改的非密碼/非隱藏 <code>&lt;input&gt;</code> 或聚焦中的回覆框）中是否有未儲存內容。此檢查<strong>絕不會讀取、紀錄、儲存或傳送你輸入的文字</strong>，僅回傳布林值（<code>hasDraft: true | false</code>）。',
      privS1Li5Html:
        '<strong>右鍵選單（<code>contextMenus</code> 權限）：</strong>僅新增單一右鍵選項，讓你快速釘選或取消釘選目前分頁所屬群組。',
      privS2Title: '2. 我們絕不收集或傳送的資料',
      privS2Li1: '不上傳、不永久儲存任何瀏覽紀錄。',
      privS2Li2: '不讀取或匯出任何表單內容、密碼、Cookie 或頁面文字。',
      privS2Li3: '不使用遠端指令碼、分析 SDK、廣告識別碼或外部 API。',
      privS3Title: '3. 使用者控制權與資料刪除',
      privS3Body:
        '你可以隨時在擴充功能視窗中暫停 Tab Daddy、重設統計次數，或編輯釘選群組與允許清單。移除安裝 Tab Daddy 後，所有本機偏好設定將會永久刪除。',
      privS4Title: '4. 免責聲明與責任限制',
      privS4P1:
        'Tab Daddy 係依「現況」與「可用狀態」提供，不附帶任何明示、默示或法定之擔保，包括但不限於適售性、特定用途適用性及未侵害他人權利之默示擔保。',
      privS4P2:
        '在適用法律允許的最大範圍內，Tab Daddy 之開發者與發布者對因使用或無法使用本擴充功能所引起的任何直接、間接、附帶、特殊、衍生或懲罰性損害（包括但不限於任何已開啟分頁遺失、未儲存表單資料遺失、工作成果或瀏覽器狀態遺失）均不負任何責任。請自行評估並承擔使用風險。',
      privS5Title: '5. 聯絡方式',
      privS5Body:
        '如對本隱私權政策或免責聲明有任何疑問，請透過 Tab Daddy 的 Chrome 線上應用程式商店頁面所列的支援連結聯絡發布者。',

      tipsEyebrow: '進階使用指南',
      tipsHeroTitle: '讓 Tab Daddy 更好用的 Chrome 設定',
      tipsHeroLead: '搭配這幾個 Chrome 內建設定，可以讓分頁列更乾淨、更省空間、更好找。跟著以下圖解 1 分鐘完成！',
      tipsBtnAdd: '免費安裝 Tab Daddy',
      tipsBtnLite: '試試極簡版',
      tipPinTabTag: '技巧 1 · 第一步',
      tipPinTabTitle: '先把常用重要分頁 Pin 起來',
      tipPinTabDesc: '像 Gmail、行事曆、Slack 這類每天常開的重要分頁，建議直接在 Chrome 把它「釘選（Pin）」，會固定顯示在最左側，永遠不會淹沒在群組裡面。',
      tipPinTabS1: '在常用重要分頁上按滑鼠右鍵。',
      tipPinTabS2: '點選「釘選（Pin）」，Chrome 會將它縮小固定在最左側。',
      tipPinTabS3: 'Tab Daddy 會完全避開 Chrome 原生釘選分頁，絕不將它們分組或摺疊。',
      tip1Tag: '技巧 2 · 強烈推薦',
      tip1Title: '開啟 Chrome 垂直分頁（Vertical Tabs）',
      tip1Desc: '把分頁列改到左側邊欄，Tab Daddy 自動建立與摺疊的群組會垂直整齊排列，群組名稱完整好讀。',
      tip1S1: '在 Chrome 分頁列空白處按右鍵，選取「開啟垂直分頁（Turn on vertical tabs）」。',
      tip1S2: '或前往 Chrome 設定 → 外觀 → 分頁位置 → 垂直。',
      tip1S3: '搭配 Tab Daddy 自動分組與自動摺疊，同時開再多分頁也不混亂。',
      tip2Tag: '技巧 3 · 乾淨書籤列',
      tip2Title: '關閉書籤列上的 Tab Groups 顯示',
      tip2Desc: 'Tab Daddy 沒有書籤權限也不會改書籤列。書籤列左邊多出來的群組標籤是 Chrome 內建同步顯示，只要取消勾選就能隱藏。',
      tip2S1: '在書籤列空白處按滑鼠右鍵。',
      tip2S2: '取消勾選「顯示分頁群組（Show tab groups）」。',
      tip2S3: '或前往 Chrome 設定 → 外觀，關閉「在書籤列顯示分頁群組」。',
      tip3Tag: '技巧 4 · 快速釘選',
      tip3Title: '3 種方法快速 Pin / Unpin 群組',
      tip3Desc: '被釘選的群組會自動排在最前面（Chrome 內建釘選分頁右側），而且只要 1 個分頁就會維持群組。',
      tip3S1: '打開 Tab Daddy 視窗，直接點群組旁邊的 Pin / Pinned 按鈕。',
      tip3S2: '直接在 Chrome 改群組名稱時在最前面加「!」（例如：!Design → 📌 Design）。',
      tip3S3: '在任何分頁按下快捷鍵 Alt+Shift+P 即可立刻切換釘選狀態。',
      tip4Tag: '技巧 5 · 進階好用',
      tip4Title: '善用點擊偷看（Click-to-Peek）與允許清單',
      tip4Desc: '快速查看已摺疊的群組又不打斷目前工作，也能指定特定網站允許同時開啟多個相同分頁。',
      tip4S1: 'Click-to-Peek：點擊已摺疊群組的標題即可暫時展開瀏覽，切換到其他分頁後會自動收合。',
      tip4S2: '允許清單（Allowlist）：加入像 docs.google.com 或 github.com，就能安心並排開多個分頁。',
      tip4S3: '草稿保護：偵測到未儲存草稿或 * / draft / 草稿 標記的分頁永遠不會被自動關閉。',
      tipsCtaTitle: '想要更極簡的版本嗎？',
      tipsCtaDesc: '如果你只想單純防止重複分頁、自動跳回原分頁，不需要分組與排序，歡迎試試極簡版 No Duplicate Tabs by Tab Daddy。',
      tipsCtaBtn: '查看極簡版 →',
    },

    'zh-CN': {
      navHome: '首页',
      navFeatures: '功能特色',
      navTips: '使用技巧',
      navLite: '极简版',
      navFullTabDaddy: '完整版 Tab Daddy',
      navPrivacy: '隐私政策',
      navSupport: '支持',
      navDisclaimer: '免责声明',
      footerCopy: '© 2027 Tab Daddy',

      pageTitleIndex: 'Tab Daddy — 告别重复标签页，轻松自动分组',
      pageTitleTips: 'Tab Daddy — 进阶使用技巧与 Chrome 设置指南',
      pageTitleLite: 'No Duplicate Tabs by Tab Daddy — 极简、快速、100% 本地运行',
      pageTitlePrivacy: 'Tab Daddy — 隐私政策',

      idxHeroTitle: '让 Chrome 保持清爽，零重复标签页。',
      idxHeroLead:
        '当你点击已经打开的链接时，Tab Daddy 会自动跳回原标签页，并用 Chrome 原生分组帮你自动整理、自动合并闲置重复标签页，同时保护未保存的草稿——全程 100% 在本地浏览器运行。',
      idxBtnAdd: '免费安装到 Chrome',
      idxBtnPrivacy: '阅读隐私政策',
      idxMetaNote: 'Manifest V3 · 100% 本地运行 · 零追踪分析',
      idxFeaturesTitle: '为专注工作而设计的浏览器空间',
      idxFeaturesIntro: '默默在后台运行，让数十个文档、聊天窗口和标签页保持井然有序。',
      idxFeat1Title: '瞬间跳回已打开标签页',
      idxFeat1DescHtml:
        '点击已打开的链接会直接切换回原来的标签页和窗口，自动移除 <code>utm_*</code> 等追踪参数，并保留特定标题、表格分页或幻灯片页码锚点。',
      idxFeat2Title: '智能云端文档识别',
      idxFeat2DescHtml:
        '通过文档 ID 精准识别 Google Docs、Sheets、Slides、Drive、Figma 与 Notion，并保留 <code>/copy</code>、<code>/export</code> 和 <code>/present</code> 等操作链接。',
      idxFeat3Title: '固定分组与自动折叠',
      idxFeat3Desc:
        '将固定分组排在最前面，满 2 个标签页的网站自动按字母分组并折叠非当前分组，同时将多余的空白新标签页限制为 1 个。',
      idxFeat4Title: '草稿保护安全合并',
      idxFeat4Desc:
        '关闭闲置重复标签页前，Tab Daddy 会在本地执行布尔值草稿检查（未保存的文本框或回复框），绝不会误关正在编辑的草稿标签页。',
      idxPrivacyTitle: '从设计就重视隐私',
      idxPrivacyLeadHtml:
        'Tab Daddy 100% 在 Chrome 本地运行，仅使用 <code>chrome.storage.local</code> 和 <code>chrome.storage.session</code>。',
      idxPrivacyLi1: '零外部服务器、零数据分析、零遥测记录。',
      idxPrivacyLi2: '绝不读取、记录或传输你的表单内容、密码或浏览记录。',
      idxPrivacyLi3Html: '完整说明请参阅我们的<a href="privacy.html">隐私政策</a>。',
      idxSupportTitle: '支持与反馈',
      idxSupportLead:
        '使用 Tab Daddy 需要帮助、想反馈问题或提出功能建议吗？欢迎通过 Chrome 应用商店的支持标签页或以下邮箱联系我们：',
      idxSupportLabel: '支持邮箱：',
      idxDisclaimerTitle: '免责声明',
      idxDisclaimerBody:
        'Tab Daddy 按“现状”和“可用状态”提供，不提供任何明示或默示的担保。在适用法律允许的最大范围内，开发者对因使用本扩展程序引起的任何直接、间接、附带、衍生或特殊损害（包括但不限于标签页丢失、未保存的表单数据或工作中断）均不承担任何责任。',

      liteHeroTitle: '每个网址只留一个标签页，零杂乱。',
      liteHeroLeadHtml:
        '<strong>No Duplicate Tabs by Tab Daddy</strong> 让 Chrome 保持极简：每当你打开已存在的网址，它会自动关闭重复标签页并直接跳回原标签页，也支持自动合并重复标签页——仅需 <code>tabs</code> 和 <code>storage</code> 权限。',
      liteBtnExplore: '探索完整版 Tab Daddy',
      liteBtnPrivacy: '阅读隐私政策',
      liteMetaNote: 'Manifest V3 · 零主机权限 · 100% 本地运行',
      liteFeaturesTitle: '极简设计',
      liteFeaturesIntro: '专为只想清除重复标签页、不需要复杂设置的用户打造。',
      liteFeat1Title: '瞬间弹回原标签页',
      liteFeat1Desc:
        '打开已存在的链接时，立即关闭重复标签页并聚焦原标签页——可选仅限当前窗口或跨所有 Chrome 窗口。',
      liteFeat2Title: '一键与自动合并',
      liteFeat2Desc:
        '自动合并重复标签页并在本地记录累计合并次数，绝不关闭当前活动标签页或标记为草稿的标签页。',
      liteFeat3Title: '智能网址匹配',
      liteFeat3DescHtml:
        '自动过滤 <code>utm_*</code> 与 <code>fbclid</code> 等追踪参数，忽略普通 <code>#anchors</code>，并完整保留 <code>#/</code> 等 SPA 路由。',
      liteFeat4Title: '想要更多强大功能？',
      liteFeat4DescHtml:
        '随时升级到完整版 <a href="https://chromewebstore.google.com/detail/tab-daddy/ilaonichadikmmihmcapgpanjnjjlcbd?hl=en-US&utm_source=ext_sidebar" target="_blank" rel="noopener noreferrer">Tab Daddy</a>，享受自动分组、排序、自动折叠与固定分组功能。',
      liteDisclaimerTitle: '免责声明',
      liteDisclaimerBody:
        'No Duplicate Tabs by Tab Daddy 按“现状”提供，不附带任何形式的担保。在法律允许的最大范围内，开发者对因使用本扩展程序造成的标签页丢失、未保存数据或其他任何损害均不承担责任。',

      privTitle: 'Tab Daddy 隐私政策',
      privUpdated: '最后更新：2026 年 12 月 21 日',
      privHighlight:
        'Tab Daddy 100% 在你的 Chrome 浏览器本地运行。它收集零个人数据、不发送任何外部网络请求、不使用分析或遥测工具，也绝不会向第三方出售或分享任何信息。',
      privS1Title: '1. 我们在本地访问的数据与用途',
      privS1Li1Html:
        '<strong>已打开标签页的网址与标题（<code>tabs</code> 权限）：</strong>仅在内存中用于检测重复网址、跳转深层链接锚点、排序分组内标签页，以及限制多余的空白新标签页数量。',
      privS1Li2Html:
        '<strong>标签页分组元数据（<code>tabGroups</code> 权限）：</strong>用于创建、命名、上色、固定、排序和折叠 Chrome 原生标签页分组。',
      privS1Li3Html:
        '<strong>本地设置与统计次数（<code>storage</code> 权限）：</strong>你的偏好设置、固定分组列表、允许列表和防止重复次数仅保存在 <code>chrome.storage.local</code>。临时会话豁免（如“仍然打开”标签页与点击预览状态）存放在 <code>chrome.storage.session</code>，关闭 Chrome 后自动清除。',
      privS1Li4Html:
        '<strong>按需草稿检测（<code>scripting</code> 与可选主机权限）：</strong>合并关闭闲置重复标签页前，Tab Daddy 可运行轻量且独立的检查，判断页面在非敏感表单字段（<code>&lt;textarea&gt;</code>、已修改的非密码/非隐藏 <code>&lt;input&gt;</code> 或聚焦中的回复框）中是否有未保存内容。该检查<strong>绝不会读取、记录、存储或传输你输入的文字</strong>，仅返回布尔值（<code>hasDraft: true | false</code>）。',
      privS1Li5Html:
        '<strong>右键菜单（<code>contextMenus</code> 权限）：</strong>仅添加单个右键选项，让你快速固定或取消固定当前标签页所属分组。',
      privS2Title: '2. 我们绝不收集或传输的数据',
      privS2Li1: '不上传、不永久存储任何浏览记录。',
      privS2Li2: '不读取或导出任何表单内容、密码、Cookie 或页面文本。',
      privS2Li3: '不使用远程脚本、分析 SDK、广告标识符或外部 API。',
      privS3Title: '3. 用户控制权与数据删除',
      privS3Body:
        '你可以随时在扩展弹窗中暂停 Tab Daddy、重置统计次数，或编辑固定分组与允许列表。卸载 Tab Daddy 后，所有本地偏好设置将永久删除。',
      privS4Title: '4. 免责声明与责任限制',
      privS4P1:
        'Tab Daddy 按“现状”与“可用状态”提供，不附带任何明示、默示或法定的担保，包括但不限于适销性、特定用途适用性及不侵权的默示担保。',
      privS4P2:
        '在适用法律允许的最大范围内，Tab Daddy 的开发者与发布者对因使用或无法使用本扩展程序引起的任何直接、间接、附带、特殊、衍生或惩罚性损害（包括但不限于标签页丢失、未保存表单数据丢失、工作成果或浏览器状态丢失）均不承担任何责任。请自行评估并承担使用风险。',
      privS5Title: '5. 联系方式',
      privS5Body:
        '如对本隐私政策或免责声明有任何疑问，请通过 Tab Daddy 的 Chrome 应用商店页面上的支持链接联系发布者。',

      tipsEyebrow: '进阶使用指南',
      tipsHeroTitle: '让 Tab Daddy 更好用的 Chrome 设置',
      tipsHeroLead: '搭配这几个 Chrome 内置设置，可以让标签页栏更干净、更省空间、更好找。跟着以下图解 1 分钟搞定！',
      tipsBtnAdd: '免费安装 Tab Daddy',
      tipsBtnLite: '试试极简版',
      tipPinTabTag: '技巧 1 · 第一步',
      tipPinTabTitle: '先把常用重要标签页 Pin 起来',
      tipPinTabDesc: '像 Gmail、日历、Slack 这类每天常开的重要标签页，建议直接在 Chrome 里“固定（Pin）”，会固定在最左侧，永远不会被埋没在分组里面。',
      tipPinTabS1: '在常用重要标签页上点击鼠标右键。',
      tipPinTabS2: '选择“固定（Pin）”，Chrome 会把它缩小固定在最左侧。',
      tipPinTabS3: 'Tab Daddy 会完全避开 Chrome 原生固定标签页，绝不分组或折叠它们。',
      tip1Tag: '技巧 2 · 强烈推荐',
      tip1Title: '开启 Chrome 垂直标签页（Vertical Tabs）',
      tip1Desc: '把标签页栏移到左侧边栏，Tab Daddy 自动创建和折叠的分组会垂直整齐排列，名称完整好读。',
      tip1S1: '在 Chrome 标签页栏空白处右键，选择“开启垂直标签页（Turn on vertical tabs）”。',
      tip1S2: '或打开 Chrome 设置 → 外观 → 标签页位置 → 垂直。',
      tip1S3: '搭配 Tab Daddy 自动分组与自动折叠，开再多标签页也井然有序。',
      tip2Tag: '技巧 3 · 干净书签栏',
      tip2Title: '隐藏书签栏上的 Tab Groups 按钮',
      tip2Desc: 'Tab Daddy 没有书签权限，也不会修改书签栏。书签栏左侧出现的分组图标是 Chrome 内置功能，取消勾选即可隐藏。',
      tip2S1: '在书签栏空白处点击鼠标右键。',
      tip2S2: '取消勾选“显示标签页分组（Show tab groups）”。',
      tip2S3: '或打开 Chrome 设置 → 外观，关闭“在书签栏显示标签页分组”。',
      tip3Tag: '技巧 4 · 快速固定',
      tip3Title: '3 种方法快速 Pin / Unpin 分组',
      tip3Desc: '被固定的分组会自动排在最前面（Chrome 原生固定标签页右侧），只要 1 个标签页就会保持分组。',
      tip3S1: '打开 Tab Daddy 弹窗，直接点击分组旁的 Pin / Pinned 按钮。',
      tip3S2: '在 Chrome 里重命名分组时，在开头加“!”（例如：!Design → 📌 Design）。',
      tip3S3: '在任意标签页按快捷键 Alt+Shift+P 即可立即切换固定状态。',
      tip4Tag: '技巧 5 · 进阶技巧',
      tip4Title: '善用点击预览（Click-to-Peek）与允许列表',
      tip4Desc: '快速查看已折叠分组又不打断当前页面，也能指定特定网站允许同时打开多个相同标签页。',
      tip4S1: 'Click-to-Peek：点击已折叠分组标题即可临时展开浏览，切换到其他标签页后自动收起。',
      tip4S2: '允许列表（Allowlist）：添加 docs.google.com 或 github.com 等域名，即可安心并排打开多个标签页。',
      tip4S3: '草稿保护：含未保存草稿或 * / draft / 草稿 标记的标签页永远不会被自动关闭。',
      tipsCtaTitle: '想要更极简的版本吗？',
      tipsCtaDesc: '如果你只想单纯防止重复标签页、自动跳回原标签页，不需要分组与排序，欢迎试试极简版 No Duplicate Tabs by Tab Daddy。',
      tipsCtaBtn: '查看极简版 →',
    },

    ja: {
      navHome: 'ホーム',
      navFeatures: '機能',
      navTips: '便利な使い方',
      navLite: 'ライト版',
      navFullTabDaddy: 'Tab Daddy 本体',
      navPrivacy: 'プライバシー',
      navSupport: 'サポート',
      navDisclaimer: '免責事項',
      footerCopy: '© 2027 Tab Daddy',

      pageTitleIndex: 'Tab Daddy — 重複タブゼロ、快適なタブグループ整理',
      pageTitleTips: 'Tab Daddy — 便利な使い方 & Chrome 設定ガイド',
      pageTitleLite: 'No Duplicate Tabs by Tab Daddy — シンプル・高速・100% ローカル',
      pageTitlePrivacy: 'Tab Daddy — プライバシーポリシー',

      idxHeroTitle: 'Chrome をすっきり。重複タブゼロ。',
      idxHeroLead:
        'すでに開いているリンクをクリックすると元のタブに自動フォーカス。Chrome 標準のタブグループで整理・統合しながら、未保存の下書きをしっかり保護します。すべてブラウザ内で 100% ローカル動作。',
      idxBtnAdd: 'Chrome に追加',
      idxBtnPrivacy: 'プライバシーポリシーを読む',
      idxMetaNote: 'Manifest V3 · 100% ローカル実行 · 分析や追跡ゼロ',
      idxFeaturesTitle: '集中できるブラウザ環境のために',
      idxFeaturesIntro: '作業を邪魔せず、たくさんのドキュメントやチャットタブを自動で整頓します。',
      idxFeat1Title: '重複タブを瞬時にフォーカス',
      idxFeat1DescHtml:
        'すでに開いているリンクをクリックすると元のタブへ切り替え、<code>utm_*</code> などの追跡パラメータを取り除きつつ、見出し・シート・スライドのアンカーを維持します。',
      idxFeat2Title: 'クラウド文書のスマート判定',
      idxFeat2DescHtml:
        'Google Docs、Sheets、Slides、Drive、Figma、Notion を文書 ID で識別。<code>/copy</code>、<code>/export</code>、<code>/present</code> などの操作リンクはそのまま残します。',
      idxFeat3Title: 'ピン留めグループ & 自動折りたたみ',
      idxFeat3Desc:
        'ピン留めグループを先頭に固定し、2 つ以上のタブがあるサイトを自動でアルファベット順にグループ化。非アクティブなグループは折りたたんで省スペースに。',
      idxFeat4Title: '下書き保護つき自動統合',
      idxFeat4Desc:
        'アイドル状態の重複タブを閉じる前に、未保存の入力欄や返信エディタがないかローカルで真偽値のみ確認します。',
      idxPrivacyTitle: 'プライバシー・バイ・デザイン',
      idxPrivacyLeadHtml:
        'Tab Daddy は <code>chrome.storage.local</code> と <code>chrome.storage.session</code> を使い、Chrome 内で 100% ローカル動作します。',
      idxPrivacyLi1: '外部サーバーゼロ、アナリティクスゼロ、テレメトリゼロ。',
      idxPrivacyLi2: 'フォーム内容・パスワード・閲覧履歴の読み取りや送信は一切行いません。',
      idxPrivacyLi3Html: '詳細は<a href="privacy.html">プライバシーポリシー</a>をご覧ください。',
      idxSupportTitle: 'サポート & フィードバック',
      idxSupportLead:
        'ご質問・不具合報告・機能リクエストは Chrome ウェブストアのサポートタブ、または下記メールアドレスまでご連絡ください：',
      idxSupportLabel: 'サポート連絡先：',
      idxDisclaimerTitle: '免責事項',
      idxDisclaimerBody:
        'Tab Daddy は「現状有姿」で提供され、明示・黙示を問わず一切の保証を行いません。適用法で許可される最大限の範囲において、タブの消失、未保存データの喪失、業務中断その他の損害について開発者は責任を負いません。',

      liteHeroTitle: '1 つの URL に 1 タブ。スッキリ快適。',
      liteHeroLeadHtml:
        '<strong>No Duplicate Tabs by Tab Daddy</strong> はとてもシンプル。すでに開いている URL を開くと重複タブを閉じて元のタブに戻り、重複タブの自動統合も行います。必要な権限は <code>tabs</code> と <code>storage</code> のみです。',
      liteBtnExplore: 'Tab Daddy 本体を見る',
      liteBtnPrivacy: 'プライバシーポリシーを読む',
      liteMetaNote: 'Manifest V3 · ホスト権限ゼロ · 100% ローカル実行',
      liteFeaturesTitle: 'ミニマル設計',
      liteFeaturesIntro: '複雑な設定なしで重複タブだけを無くしたい方向けです。',
      liteFeat1Title: '即座に元のタブへ戻る',
      liteFeat1Desc:
        'すでに開いているリンクを開くと重複タブを閉じて元のタブにフォーカスします（現在のウィンドウまたは全ウィンドウ）。',
      liteFeat2Title: 'ワンクリック & 自動統合',
      liteFeat2Desc:
        '重複タブを自動統合し、統合数をローカルに記録。アクティブなタブや下書きタブは決して閉じません。',
      liteFeat3Title: 'スマート URL 照合',
      liteFeat3DescHtml:
        '<code>utm_*</code> や <code>fbclid</code> を除去し、通常の <code>#anchors</code> を無視しつつ <code>#/</code> などの SPA ルートは保持します。',
      liteFeat4Title: 'さらに高機能が必要ですか？',
      liteFeat4DescHtml:
        '自動グループ化・並び替え・自動折りたたみ・ピン留めグループが必要なら、いつでも <a href="https://chromewebstore.google.com/detail/tab-daddy/ilaonichadikmmihmcapgpanjnjjlcbd?hl=en-US&utm_source=ext_sidebar" target="_blank" rel="noopener noreferrer">Tab Daddy</a> 本体にアップグレードできます。',
      liteDisclaimerTitle: '免責事項',
      liteDisclaimerBody:
        'No Duplicate Tabs by Tab Daddy は「現状有姿」で提供され、いかなる保証も行いません。本拡張機能の利用によるタブやデータの消失等の損害について開発者は責任を負いません。',

      privTitle: 'Tab Daddy プライバシーポリシー',
      privUpdated: '最終更新日：2026 年 12 月 21 日',
      privHighlight:
        'Tab Daddy は Chrome ブラウザ内で 100% ローカル動作します。個人データの収集、外部通信、アナリティクス、第三者へのデータ提供は一切ありません。',
      privS1Title: '1. ローカルでアクセスするデータと目的',
      privS1Li1Html:
        '<strong>開いているタブの URL とタイトル（<code>tabs</code> 権限）：</strong>重複 URL の検出、アンカー転送、グループ内の並び替え、空白の新規タブ上限管理のためにメモリ上でのみ使用します。',
      privS1Li2Html:
        '<strong>タブグループのメタデータ（<code>tabGroups</code> 権限）：</strong>Chrome 標準タブグループの作成・名前変更・配色・ピン留め・並び替え・折りたたみに使用します。',
      privS1Li3Html:
        '<strong>ローカル設定とカウンター（<code>storage</code> 権限）：</strong>設定・ピン留めグループ・許可リスト・統合数は <code>chrome.storage.local</code> のみに保存されます。一時的な例外状態は <code>chrome.storage.session</code> に保存され、Chrome 終了時に自動消去されます。',
      privS1Li4Html:
        '<strong>オンデマンド下書き検出（<code>scripting</code> と任意のホスト権限）：</strong>統合でタブを閉じる前に、非機密フォーム欄に未保存入力があるか最小限のチェックを実行できます。入力文字は<strong>一切読み取り・保存・送信せず</strong>、真偽値（<code>hasDraft: true | false</code>）のみ返します。',
      privS1Li5Html:
        '<strong>コンテキストメニュー（<code>contextMenus</code> 権限）：</strong>現在のタブのグループをピン留め / 解除する右クリック項目を 1 つ追加します。',
      privS2Title: '2. 収集・送信しないデータ',
      privS2Li1: '閲覧履歴のアップロードや永続保存は行いません。',
      privS2Li2: 'フォーム内容、パスワード、Cookie、ページ本文の読み取り・書き出しは行いません。',
      privS2Li3: 'リモートスクリプト、分析 SDK、広告 ID、外部 API は一切使用しません。',
      privS3Title: '3. ユーザーによる管理と削除',
      privS3Body:
        'ポップアップからいつでも一時停止・カウンターのリセット・ピン留めや許可リストの編集ができます。アンインストールするとローカル設定はすべて削除されます。',
      privS4Title: '4. 免責事項と責任の制限',
      privS4P1:
        'Tab Daddy は「現状有姿」かつ「提供可能な状態」で提供され、商品性・特定目的適合性・非侵害性を含むいかなる保証も行いません。',
      privS4P2:
        '適用法で許可される最大限の範囲において、開発者および発行者は、本拡張機能の利用または利用不能から生じるいかなる直接・間接・付随・特別・結果的損害についても責任を負いません。ご自身の判断と責任でご利用ください。',
      privS5Title: '5. お問い合わせ',
      privS5Body:
        '本プライバシーポリシーまたは免責事項に関するご質問は、Chrome ウェブストアのサポートリンクからご連絡ください。',

      tipsEyebrow: 'PRO TIPS ガイド',
      tipsHeroTitle: 'Tab Daddy をもっと快適に使う Chrome 設定',
      tipsHeroLead: 'Chrome の標準設定を少し調整するだけで、タブバーがさらに見やすくスッキリします。',
      tipsBtnAdd: 'Tab Daddy を追加',
      tipsBtnLite: 'ライト版を試す',
      tipPinTabTag: 'ヒント 1 · まずここから',
      tipPinTabTitle: 'よく使う重要なタブをピン留めする',
      tipPinTabDesc: 'Gmail、カレンダー、Slack のように毎日開く重要なタブは、Chrome で直接ピン留めしておくと左端に常時表示され、グループ内に埋もれません。',
      tipPinTabS1: 'よく使う重要なタブを右クリックします。',
      tipPinTabS2: '「固定（Pin）」を選ぶと左端にコンパクトなアイコンとして固定されます。',
      tipPinTabS3: 'Tab Daddy は Chrome の固定タブをグループ化・折りたたみしません。',
      tip1Tag: 'ヒント 2 · おすすめ',
      tip1Title: 'Chrome の垂直タブを有効にする',
      tip1Desc: 'タブを左サイドバーに配置すると、Tab Daddy のグループ名が省略されず縦にきれいに並びます。',
      tip1S1: 'タブバーの空きスペースを右クリックし「垂直タブをオンにする」を選択します。',
      tip1S2: 'または Chrome 設定 → デザイン → タブの位置 → 垂直。',
      tip1S3: '自動グループ化と折りたたみと組み合わせると非常に快適です。',
      tip2Tag: 'ヒント 3 · ブックマーク整理',
      tip2Title: 'ブックマークバーのタブグループを非表示にする',
      tip2Desc: 'Tab Daddy はブックマークを変更しません。表示されるチップは Chrome の標準機能なので簡単に非表示にできます。',
      tip2S1: 'ブックマークバーの空白部分を右クリックします。',
      tip2S2: '「タブグループを表示」のチェックを外します。',
      tip2S3: 'または Chrome 設定 → デザイン からオフにできます。',
      tip3Tag: 'ヒント 4 · ピン留め',
      tip3Title: 'グループをピン留め / 解除する 3 つの方法',
      tip3Desc: 'ピン留めしたグループは常に先頭に配置され、タブが 1 つだけでもグループを維持します。',
      tip3S1: 'Tab Daddy ポップアップ内の Pin / Pinned ボタンをクリック。',
      tip3S2: 'Chrome でグループ名の先頭に「!」（例: !Design → 📌 Design）を付けてリネーム。',
      tip3S3: 'ショートカット Alt+Shift+P で即座に切り替え。',
      tip4Tag: 'ヒント 5 · 便利機能',
      tip4Title: 'クリック確認（Peek）と許可リストを活用',
      tip4Desc: '折りたたまれたグループを一時的に覗いたり、複数タブを開きたいドメインを許可できます。',
      tip4S1: 'Click-to-Peek: 折りたたみ中のグループ見出しをクリックすると一時展開し、別タブに移ると自動で閉じます。',
      tip4S2: '許可リスト: docs.google.com などを追加すると自動統合の対象外にできます。',
      tip4S3: '下書き保護: 未保存の下書きがあるタブは自動で閉じられません。',
      tipsCtaTitle: 'もっとシンプルな拡張機能をお探しですか？',
      tipsCtaDesc: '重複タブ防止と統合だけが必要な方は、極簡版 No Duplicate Tabs by Tab Daddy をどうぞ。',
      tipsCtaBtn: 'ライト版を見る →',
    },

    ko: {
      navHome: '홈',
      navFeatures: '기능',
      navTips: '활용 팁',
      navLite: '라이트',
      navFullTabDaddy: 'Tab Daddy 전체 버전',
      navPrivacy: '개인정보 처리방침',
      navSupport: '지원',
      navDisclaimer: '면책 조항',
      footerCopy: '© 2027 Tab Daddy',

      pageTitleIndex: 'Tab Daddy — 중복 탭 제로, 스마트 탭 그룹 정리',
      pageTitleTips: 'Tab Daddy — 활용 팁 & Chrome 설정 가이드',
      pageTitleLite: 'No Duplicate Tabs by Tab Daddy — 심플, 빠름, 100% 로컬',
      pageTitlePrivacy: 'Tab Daddy — 개인정보 처리방침',

      idxHeroTitle: '깔끔한 Chrome. 중복 탭 제로.',
      idxHeroLead:
        '이미 열린 링크를 클릭하면 기존 탭으로 자동 이동하고, Chrome 기본 탭 그룹으로 자동 정리·병합하며, 작성 중인 초안은 안전하게 보호합니다. 모든 작업은 브라우저 내부에서 100% 로컬로 실행됩니다.',
      idxBtnAdd: 'Chrome에 추가',
      idxBtnPrivacy: '개인정보 처리방침 보기',
      idxMetaNote: 'Manifest V3 · 100% 로컬 실행 · 분석/추적 없음',
      idxFeaturesTitle: '집중할 수 있는 브라우저 작업 환경',
      idxFeaturesIntro: '방해하지 않고 수많은 문서, 채팅, 탭을 깔끔하게 유지합니다.',
      idxFeat1Title: '즉시 중복 탭 포커스',
      idxFeat1DescHtml:
        '이미 열린 링크를 클릭하면 기존 탭과 창으로 바로 전환하며, <code>utm_*</code> 같은 추적 매개변수를 제거하고 제목·시트·슬라이드 앵커는 유지합니다.',
      idxFeat2Title: '스마트 클라우드 문서 인식',
      idxFeat2DescHtml:
        'Google Docs, Sheets, Slides, Drive, Figma, Notion을 문서 ID로 인식하며 <code>/copy</code>, <code>/export</code>, <code>/present</code> 같은 동작 링크는 유지합니다.',
      idxFeat3Title: '고정 그룹 & 자동 접기',
      idxFeat3Desc:
        '고정된 그룹을 맨 앞에 유지하고, 탭이 2개 이상인 사이트를 알파벳순으로 자동 그룹화하며, 비활성 그룹을 접어 공간을 절약합니다.',
      idxFeat4Title: '초안 보호 자동 병합',
      idxFeat4Desc:
        '유휴 중복 탭을 닫기 전 저장되지 않은 입력이나 작성 중인 댓글 창이 있는지 로컬에서 불리언 값으로만 확인해 초안 탭을 절대 닫지 않습니다.',
      idxPrivacyTitle: '설계부터 지키는 개인정보',
      idxPrivacyLeadHtml:
        'Tab Daddy는 <code>chrome.storage.local</code>과 <code>chrome.storage.session</code>을 사용해 Chrome 안에서 100% 로컬로 작동합니다.',
      idxPrivacyLi1: '외부 서버 없음, 애널리틱스 없음, 텔레메트리 없음.',
      idxPrivacyLi2: '폼 텍스트, 비밀번호, 방문 기록을 읽거나 전송하지 않습니다.',
      idxPrivacyLi3Html: '자세한 내용은 <a href="privacy.html">개인정보 처리방침</a>을 확인하세요.',
      idxSupportTitle: '지원 및 피드백',
      idxSupportLead:
        '도움이 필요하거나 버그 신고, 기능 제안이 있다면 Chrome 웹 스토어 지원 탭 또는 아래 이메일로 연락해 주세요:',
      idxSupportLabel: '지원 이메일:',
      idxDisclaimerTitle: '면책 조항',
      idxDisclaimerBody:
        'Tab Daddy는 어떠한 보증도 없이 “있는 그대로” 제공됩니다. 관련 법령이 허용하는 최대 범위 내에서 개발자는 탭 손실, 미저장 데이터 손실 또는 업무 중단 등 사용으로 인해 발생하는 모든 손해에 대해 책임을 지지 않습니다.',

      liteHeroTitle: 'URL당 하나의 탭. 깔끔함 그 자체.',
      liteHeroLeadHtml:
        '<strong>No Duplicate Tabs by Tab Daddy</strong>는 Chrome을 단순하게 유지합니다. 이미 열린 URL을 열면 중복 탭을 닫고 원래 탭으로 돌아가며, 중복 탭을 자동 병합합니다. 필요한 권한은 <code>tabs</code>와 <code>storage</code>뿐입니다.',
      liteBtnExplore: 'Tab Daddy 전체 버전 보기',
      liteBtnPrivacy: '개인정보 처리방침 보기',
      liteMetaNote: 'Manifest V3 · 호스트 권한 제로 · 100% 로컬 실행',
      liteFeaturesTitle: '미니멀한 설계',
      liteFeaturesIntro: '복잡한 기능 없이 중복 탭만 없애고 싶은 분들을 위해 만들었습니다.',
      liteFeat1Title: '즉시 원래 탭으로 복귀',
      liteFeat1Desc:
        '이미 열린 링크를 열면 중복 탭을 닫고 원래 탭에 포커스합니다(현재 창 또는 모든 Chrome 창 선택 가능).',
      liteFeat2Title: '원클릭 & 자동 병합',
      liteFeat2Desc:
        '중복 탭을 자동으로 병합하고 총 병합 횟수를 로컬에 저장합니다. 활성 탭이나 초안 탭은 절대 닫지 않습니다.',
      liteFeat3Title: '스마트 URL 매칭',
      liteFeat3DescHtml:
        '<code>utm_*</code> 및 <code>fbclid</code> 추적 매개변수를 제거하고 일반 <code>#anchors</code>는 무시하며 <code>#/</code> 같은 SPA 라우트는 보존합니다.',
      liteFeat4Title: '더 많은 기능이 필요하신가요?',
      liteFeat4DescHtml:
        '언제든지 <a href="https://chromewebstore.google.com/detail/tab-daddy/ilaonichadikmmihmcapgpanjnjjlcbd?hl=en-US&utm_source=ext_sidebar" target="_blank" rel="noopener noreferrer">Tab Daddy</a> 전체 버전으로 업그레이드해 자동 그룹화, 정렬, 자동 접기, 고정 그룹을 사용해 보세요.',
      liteDisclaimerTitle: '면책 조항',
      liteDisclaimerBody:
        'No Duplicate Tabs by Tab Daddy는 어떠한 보증도 없이 “있는 그대로” 제공됩니다. 사용 중 발생하는 탭 또는 데이터 손실 등에 대해 개발자는 법적 책임을 지지 않습니다.',

      privTitle: 'Tab Daddy 개인정보 처리방침',
      privUpdated: '최종 업데이트: 2026년 12월 21일',
      privHighlight:
        'Tab Daddy는 Chrome 브라우저 내에서 100% 로컬로 작동합니다. 개인정보를 수집하지 않으며 외부 네트워크 요청, 분석, 제3자 공유가 전혀 없습니다.',
      privS1Title: '1. 로컬에서 접근하는 데이터와 목적',
      privS1Li1Html:
        '<strong>열린 탭 URL 및 제목(<code>tabs</code> 권한):</strong> 중복 URL 감지, 앵커 전달, 그룹 내 정렬, 빈 새 탭 수 제한을 위해 메모리에서만 사용합니다.',
      privS1Li2Html:
        '<strong>탭 그룹 메타데이터(<code>tabGroups</code> 권한):</strong> Chrome 기본 탭 그룹 생성, 이름 지정, 색상, 고정, 정렬, 접기에 사용합니다.',
      privS1Li3Html:
        '<strong>로컬 설정 및 카운터(<code>storage</code> 권한):</strong> 환경설정, 고정 그룹, 허용 목록, 중복 방지 횟수는 <code>chrome.storage.local</code>에만 저장됩니다. 임시 예외 상태는 <code>chrome.storage.session</code>에 저장되며 Chrome 종료 시 자동 삭제됩니다.',
      privS1Li4Html:
        '<strong>온디맨드 초안 감지(<code>scripting</code> 및 선택적 호스트 권한):</strong> 병합 전 비민감 폼 필드에 저장되지 않은 입력이 있는지 최소한의 체크를 실행할 수 있습니다. 입력한 텍스트는 <strong>절대 읽거나 저장·전송하지 않으며</strong> 불리언 값(<code>hasDraft: true | false</code>)만 반환합니다.',
      privS1Li5Html:
        '<strong>컨텍스트 메뉴(<code>contextMenus</code> 권한):</strong> 현재 탭의 그룹을 고정/해제하는 우클릭 메뉴 항목 하나를 추가합니다.',
      privS2Title: '2. 수집하거나 전송하지 않는 데이터',
      privS2Li1: '방문 기록을 업로드하거나 영구 저장하지 않습니다.',
      privS2Li2: '폼 내용, 비밀번호, 쿠키, 페이지 텍스트를 읽거나 내보내지 않습니다.',
      privS2Li3: '원격 스크립트, 분석 SDK, 광고 식별자, 외부 API를 사용하지 않습니다.',
      privS3Title: '3. 사용자 제어 및 삭제',
      privS3Body:
        '팝업에서 언제든 일시 중지, 카운터 초기화, 고정 그룹 및 허용 목록 편집이 가능합니다. 확장 프로그램을 삭제하면 모든 로컬 설정이 영구 삭제됩니다.',
      privS4Title: '4. 면책 조항 및 책임 제한',
      privS4P1:
        'Tab Daddy는 상품성, 특정 목적 적합성 및 비침해성에 대한 묵시적 보증을 포함하여 어떠한 보증도 없이 “있는 그대로” 제공됩니다.',
      privS4P2:
        '관련 법령이 허용하는 최대 범위 내에서 개발자는 본 확장 프로그램의 사용 또는 사용 불가로 인해 발생하는 모든 직접·간접·부수적·특별·결과적 손해에 대해 책임을 지지 않습니다.',
      privS5Title: '5. 문의처',
      privS5Body:
        '본 개인정보 처리방침 또는 면책 조항에 대한 문의는 Chrome 웹 스토어 페이지의 지원 링크를 통해 연락해 주세요.',

      tipsEyebrow: '프로 팁 가이드',
      tipsHeroTitle: 'Tab Daddy를 더 잘 쓰는 Chrome 설정',
      tipsHeroLead: '몇 가지 Chrome 기본 설정만으로 탭 표시줄을 훨씬 깔끔하고 빠르게 관리할 수 있습니다.',
      tipsBtnAdd: 'Chrome에 Tab Daddy 추가',
      tipsBtnLite: '라이트 버전 보기',
      tipPinTabTag: '팁 1 · 첫 단계',
      tipPinTabTitle: '자주 쓰는 중요 탭을 먼저 고정하세요',
      tipPinTabDesc: 'Gmail, 캘린더, Slack처럼 매일 열어두는 중요 탭은 Chrome에서 직접 고정(Pin)하면 맨 왼쪽에 고정되어 그룹 안에 묻히지 않습니다.',
      tipPinTabS1: '자주 방문하는 중요 탭을 마우스 오른쪽 버튼으로 클릭하세요.',
      tipPinTabS2: '“고정(Pin)”을 선택하면 맨 왼쪽에 작은 아이콘으로 고정됩니다.',
      tipPinTabS3: 'Tab Daddy는 Chrome 기본 고정 탭을 그룹화하거나 접지 않습니다.',
      tip1Tag: '팁 2 · 추천',
      tip1Title: 'Chrome 세로 탭(Vertical Tabs) 켜기',
      tip1Desc: '탭 표시줄을 왼쪽 사이드바로 옮기면 Tab Daddy 그룹이 전체 이름과 함께 세로로 깔끔하게 정렬됩니다.',
      tip1S1: 'Chrome 탭 표시줄 빈 공간을 마우스 오른쪽 버튼으로 클릭하고 “세로 탭 켜기”를 선택하세요.',
      tip1S2: '또는 Chrome 설정 → 모양 → 탭 위치 → 세로.',
      tip1S3: '자동 그룹화 및 자동 접기와 함께 쓰면 최고의 집중 환경을 만들 수 있습니다.',
      tip2Tag: '팁 3 · 깔끔한 북마크 바',
      tip2Title: '북마크 바에서 탭 그룹 숨기기',
      tip2Desc: 'Tab Daddy는 북마크를 수정하지 않습니다. 북마크 바에 보이는 그룹 항목은 Chrome 기본 기능으로, 한 번에 숨길 수 있습니다.',
      tip2S1: '북마크 바의 빈 공간을 마우스 오른쪽 버튼으로 클릭합니다.',
      tip2S2: '“탭 그룹 표시” 체크를 해제합니다.',
      tip2S3: '또는 Chrome 설정 → 모양에서 “북마크 바에 탭 그룹 표시”를 끄세요.',
      tip3Tag: '팁 4 · 빠른 고정',
      tip3Title: '탭 그룹을 고정 / 해제하는 3가지 방법',
      tip3Desc: '고정된 그룹은 항상 맨 앞에 정렬되며, 탭이 1개만 있어도 그룹이 유지됩니다.',
      tip3S1: 'Tab Daddy 팝업에서 그룹 옆의 Pin / Pinned 버튼을 클릭.',
      tip3S2: 'Chrome에서 그룹 이름 앞에 “!”를 붙여 이름 변경 (예: !Design → 📌 Design).',
      tip3S3: '단축키 Alt+Shift+P로 현재 탭의 그룹을 즉시 고정/해제.',
      tip4Tag: '팁 5 · 파워 기능',
      tip4Title: '클릭하여 미리보기 & 허용 목록 활용',
      tip4Desc: '접힌 그룹을 간편하게 확인하고, 여러 탭을 나란히 띄워야 하는 사이트를 허용 목록에 추가하세요.',
      tip4S1: 'Click-to-Peek: 접힌 그룹 제목을 클릭하면 내용을 미리 볼 수 있으며, 다른 탭으로 이동하면 자동 접힘.',
      tip4S2: '허용 목록: docs.google.com 같은 도메인을 추가해 자동 병합에서 제외.',
      tip4S3: '초안 보호: 저장되지 않은 초안이 있는 탭은 자동으로 닫히지 않습니다.',
      tipsCtaTitle: '더 간단한 버전을 원하시나요?',
      tipsCtaDesc: '중복 탭 방지와 병합만 필요하다면 No Duplicate Tabs by Tab Daddy를 사용해 보세요.',
      tipsCtaBtn: '라이트 버전 보기 →',
    },

    es: {
      navHome: 'Inicio',
      navFeatures: 'Funciones',
      navTips: 'Consejos',
      navLite: 'Lite',
      navFullTabDaddy: 'Tab Daddy completo',
      navPrivacy: 'Privacidad',
      navSupport: 'Soporte',
      navDisclaimer: 'Aviso legal',
      footerCopy: '© 2027 Tab Daddy',

      pageTitleIndex: 'Tab Daddy — Cero pestañas duplicadas y grupos sin esfuerzo',
      pageTitleTips: 'Tab Daddy — Consejos y guía de configuración en Chrome',
      pageTitleLite: 'No Duplicate Tabs by Tab Daddy — Simple, rápido y 100% local',
      pageTitlePrivacy: 'Tab Daddy — Política de privacidad',

      idxHeroTitle: 'Mantén Chrome en calma. Cero pestañas duplicadas.',
      idxHeroLead:
        'Tab Daddy enfoca automáticamente la pestaña existente cuando abres un enlace duplicado, organiza tu espacio con grupos nativos de Chrome y fusiona duplicados inactivos protegiendo tus borradores — 100% local en tu navegador.',
      idxBtnAdd: 'Añadir a Chrome',
      idxBtnPrivacy: 'Leer política de privacidad',
      idxMetaNote: 'Manifest V3 · Ejecución 100% local · Sin análisis ni rastreo',
      idxFeaturesTitle: 'Diseñado para espacios de trabajo enfocados',
      idxFeaturesIntro: 'Se mantiene fuera de tu camino mientras ordena decenas de documentos, chats y pestañas.',
      idxFeat1Title: 'Enfoque instantáneo de duplicados',
      idxFeat1DescHtml:
        'Hacer clic en un enlace ya abierto cambia directamente a esa pestaña y ventana, eliminando parámetros como <code>utm_*</code> y conservando anclas de títulos, hojas o diapositivas.',
      idxFeat2Title: 'Detección inteligente de documentos',
      idxFeat2DescHtml:
        'Reconoce Google Docs, Sheets, Slides, Drive, Figma y Notion por su ID de documento y deja intactos enlaces como <code>/copy</code>, <code>/export</code> y <code>/present</code>.',
      idxFeat3Title: 'Grupos fijados y contracción automática',
      idxFeat3Desc:
        'Mantiene los grupos fijados primero, agrupa automáticamente sitios con 2 o más pestañas por orden alfabético y contrae los grupos inactivos.',
      idxFeat4Title: 'Fusión segura para borradores',
      idxFeat4Desc:
        'Antes de cerrar un duplicado inactivo, Tab Daddy comprueba localmente (solo booleano) si hay texto sin guardar para nunca cerrar un borrador activo.',
      idxPrivacyTitle: 'Privacidad desde el diseño',
      idxPrivacyLeadHtml:
        'Tab Daddy funciona 100% localmente en Chrome usando <code>chrome.storage.local</code> y <code>chrome.storage.session</code>.',
      idxPrivacyLi1: 'Cero servidores externos, cero análisis y cero telemetría.',
      idxPrivacyLi2: 'Nunca lee, registra ni transmite formularios, contraseñas ni historial.',
      idxPrivacyLi3Html: 'Consulta todos los detalles en nuestra <a href="privacy.html">Política de privacidad</a>.',
      idxSupportTitle: 'Soporte y comentarios',
      idxSupportLead:
        '¿Necesitas ayuda, quieres informar un error o sugerir una función? Escríbenos desde la pestaña de soporte de Chrome Web Store o a:',
      idxSupportLabel: 'Contacto de soporte:',
      idxDisclaimerTitle: 'Aviso legal',
      idxDisclaimerBody:
        'Tab Daddy se proporciona “tal cual” y “según disponibilidad”, sin garantías de ningún tipo. En la máxima medida permitida por la ley, el desarrollador no será responsable de ningún daño directo o indirecto, incluida la pérdida de pestañas o datos sin guardar.',

      liteHeroTitle: 'Una pestaña por URL. Cero desorden.',
      liteHeroLeadHtml:
        '<strong>No Duplicate Tabs by Tab Daddy</strong> mantiene Chrome simple: cuando abres una URL ya abierta, cierra el duplicado y vuelve a la pestaña original. También fusiona duplicados automáticamente usando solo los permisos <code>tabs</code> y <code>storage</code>.',
      liteBtnExplore: 'Explorar Tab Daddy completo',
      liteBtnPrivacy: 'Leer política de privacidad',
      liteMetaNote: 'Manifest V3 · Sin permisos de host · Ejecución 100% local',
      liteFeaturesTitle: 'Minimalista por diseño',
      liteFeaturesIntro: 'Ideal si solo quieres eliminar pestañas duplicadas sin complicaciones.',
      liteFeat1Title: 'Retorno instantáneo',
      liteFeat1Desc:
        'Abrir un enlace que ya está abierto cierra el duplicado y enfoca la pestaña original en la ventana actual o en todas las ventanas.',
      liteFeat2Title: 'Fusión automática y en un clic',
      liteFeat2Desc:
        'Fusiona duplicados automáticamente y guarda el contador localmente. Nunca cierra pestañas activas ni borradores.',
      liteFeat3Title: 'Coincidencia inteligente de URL',
      liteFeat3DescHtml:
        'Elimina parámetros como <code>utm_*</code> y <code>fbclid</code>, ignora <code>#anclas</code> normales y conserva rutas SPA como <code>#/</code>.',
      liteFeat4Title: '¿Quieres más funciones?',
      liteFeat4DescHtml:
        'Actualiza en cualquier momento a <a href="https://chromewebstore.google.com/detail/tab-daddy/ilaonichadikmmihmcapgpanjnjjlcbd?hl=en-US&utm_source=ext_sidebar" target="_blank" rel="noopener noreferrer">Tab Daddy</a> para agrupación automática, ordenación, contracción y grupos fijados.',
      liteDisclaimerTitle: 'Aviso legal',
      liteDisclaimerBody:
        'No Duplicate Tabs by Tab Daddy se proporciona “tal cual” sin garantías. En la máxima medida permitida por la ley, el desarrollador no responde por pestañas perdidas o datos sin guardar.',

      privTitle: 'Política de privacidad de Tab Daddy',
      privUpdated: 'Última actualización: 21 de diciembre de 2026',
      privHighlight:
        'Tab Daddy funciona 100% localmente en tu navegador Chrome. No recopila datos personales, no realiza peticiones externas ni utiliza análisis o telemetría.',
      privS1Title: '1. Datos a los que accedemos localmente',
      privS1Li1Html:
        '<strong>URL y títulos de pestañas (permiso <code>tabs</code>):</strong> Solo en memoria para detectar duplicados, reenviar anclas, ordenar pestañas y limitar pestañas nuevas vacías.',
      privS1Li2Html:
        '<strong>Metadatos de grupos (permiso <code>tabGroups</code>):</strong> Para crear, nombrar, colorear, fijar, ordenar y contraer grupos nativos de Chrome.',
      privS1Li3Html:
        '<strong>Ajustes y contadores (permiso <code>storage</code>):</strong> Tus preferencias y listas se guardan únicamente en <code>chrome.storage.local</code>. Las excepciones temporales van en <code>chrome.storage.session</code> y se borran al cerrar Chrome.',
      privS1Li4Html:
        '<strong>Detección de borradores (<code>scripting</code> y permisos opcionales):</strong> Antes de cerrar un duplicado inactivo, puede comprobar localmente si hay texto sin guardar. <strong>Nunca lee, guarda ni envía tu texto</strong>; solo devuelve un booleano (<code>hasDraft: true | false</code>).',
      privS1Li5Html:
        '<strong>Menú contextual (permiso <code>contextMenus</code>):</strong> Añade una opción de clic derecho para fijar o desfijar el grupo actual.',
      privS2Title: '2. Datos que nunca se recopilan',
      privS2Li1: 'No se sube ni guarda el historial de navegación.',
      privS2Li2: 'No se leen ni exportan formularios, contraseñas, cookies ni contenido de páginas.',
      privS2Li3: 'No se utilizan scripts remotos, SDK de análisis ni API externas.',
      privS3Title: '3. Control del usuario y eliminación',
      privS3Body:
        'Puedes pausar Tab Daddy, restablecer contadores o editar listas en cualquier momento. Al desinstalar la extensión se eliminan todos los datos locales.',
      privS4Title: '4. Aviso legal y limitación de responsabilidad',
      privS4P1:
        'Tab Daddy se proporciona “TAL CUAL” y “SEGÚN DISPONIBILIDAD”, sin garantías expresas ni implícitas.',
      privS4P2:
        'En la máxima medida permitida por la ley, el desarrollador no será responsable de ningún daño directo, indirecto o consecuente derivado del uso de la extensión.',
      privS5Title: '5. Contacto',
      privS5Body:
        'Si tienes dudas sobre esta política, contacta al desarrollador mediante el enlace de soporte en Chrome Web Store.',

      tipsEyebrow: 'GUÍA DE CONSEJOS',
      tipsHeroTitle: 'Saca el máximo provecho a Tab Daddy',
      tipsHeroLead: 'Con unos pocos ajustes integrados de Chrome, tu espacio de trabajo se verá aún más limpio y rápido.',
      tipsBtnAdd: 'Añadir Tab Daddy a Chrome',
      tipsBtnLite: 'Probar versión Lite',
      tipPinTabTag: 'Consejo 1 · Empieza aquí',
      tipPinTabTitle: 'Fija tus pestañas importantes de uso diario',
      tipPinTabDesc: 'Para las pestañas que visitas todo el día (Gmail, Calendar, Slack), fíjalas directamente en Chrome para que queden siempre a la izquierda y nunca se pierdan dentro de un grupo.',
      tipPinTabS1: 'Haz clic derecho en cualquier pestaña importante que quieras tener siempre a mano.',
      tipPinTabS2: 'Selecciona “Fijar” (Pin) para convertirla en un icono compacto a la izquierda.',
      tipPinTabS3: 'Tab Daddy nunca agrupa, mueve ni contrae las pestañas fijadas nativas de Chrome.',
      tip1Tag: 'Consejo 2 · Recomendado',
      tip1Title: 'Activa las pestañas verticales en Chrome',
      tip1Desc: 'Mueve las pestañas a la barra lateral izquierda para que los grupos se apilen ordenadamente con sus títulos completos.',
      tip1S1: 'Haz clic derecho en la barra de pestañas de Chrome y elige “Activar pestañas verticales”.',
      tip1S2: 'O ve a Configuración de Chrome → Aspecto → Posición de pestañas → Vertical.',
      tip1S3: 'Combina genial con la agrupación y contracción automática de Tab Daddy.',
      tip2Tag: 'Consejo 3 · Marcadores limpios',
      tip2Title: 'Oculta los grupos de la barra de marcadores',
      tip2Desc: 'Tab Daddy nunca modifica tus marcadores. Esos botones los añade Chrome y puedes ocultarlos en un clic.',
      tip2S1: 'Haz clic derecho en un espacio vacío de la barra de marcadores.',
      tip2S2: 'Desmarca “Mostrar grupos de pestañas”.',
      tip2S3: 'O desactívalo en Configuración de Chrome → Aspecto.',
      tip3Tag: 'Consejo 4 · Fijado rápido',
      tip3Title: '3 formas de fijar o desfijar un grupo',
      tip3Desc: 'Los grupos fijados siempre aparecen primero y se mantienen agrupados incluso con una sola pestaña.',
      tip3S1: 'Haz clic en Pin / Pinned junto al grupo en el menú de Tab Daddy.',
      tip3S2: 'Renombra un grupo en Chrome añadiendo “!” delante (ej.: !Design → 📌 Design).',
      tip3S3: 'Pulsa Alt+Shift+P en cualquier pestaña para fijar o desfijar su grupo.',
      tip4Tag: 'Consejo 5 · Funciones extra',
      tip4Title: 'Usa Vista rápida (Peek) y la lista permitida',
      tip4Desc: 'Inspecciona grupos contraídos sin cambiar de pestaña y permite múltiples copias en los dominios que necesites.',
      tip4S1: 'Click-to-Peek: pulsa en un grupo contraído para mirar dentro; se cerrará al cambiar de pestaña.',
      tip4S2: 'Lista permitida: añade dominios como docs.google.com para evitar que se fusionen.',
      tip4S3: 'Protección de borradores: nunca se cierran pestañas con cambios sin guardar.',
      tipsCtaTitle: '¿Buscas algo todavía más simple?',
      tipsCtaDesc: 'Si solo quieres evitar pestañas duplicadas sin grupos ni ordenación, prueba No Duplicate Tabs by Tab Daddy.',
      tipsCtaBtn: 'Ver versión Lite →',
    },

    vi: {
      navHome: 'Trang chủ',
      navFeatures: 'Tính năng',
      navTips: 'Mẹo hay',
      navLite: 'Bản gọn nhẹ',
      navFullTabDaddy: 'Tab Daddy đầy đủ',
      navPrivacy: 'Bảo mật',
      navSupport: 'Hỗ trợ',
      navDisclaimer: 'Miễn trừ',
      footerCopy: '© 2027 Tab Daddy',

      pageTitleIndex: 'Tab Daddy — Không còn tab trùng lặp, nhóm tab tự động',
      pageTitleTips: 'Tab Daddy — Mẹo hay & Hướng dẫn thiết lập Chrome',
      pageTitleLite: 'No Duplicate Tabs by Tab Daddy — Đơn giản, nhanh & 100% cục bộ',
      pageTitlePrivacy: 'Tab Daddy — Chính sách bảo mật',

      idxHeroTitle: 'Giữ Chrome gọn gàng. Không còn tab trùng lặp.',
      idxHeroLead:
        'Tab Daddy tự động chuyển về tab đã mở khi bạn nhấp liên kết trùng lặp, sắp xếp bằng Nhóm tab gốc của Chrome và gộp tab thừa mà vẫn bảo vệ bản nháp chưa lưu — 100% cục bộ trên trình duyệt.',
      idxBtnAdd: 'Thêm vào Chrome',
      idxBtnPrivacy: 'Đọc chính sách bảo mật',
      idxMetaNote: 'Manifest V3 · Chạy 100% cục bộ · Không theo dõi hay phân tích',
      idxFeaturesTitle: 'Thiết kế cho không gian làm việc tập trung',
      idxFeaturesIntro: 'Âm thầm hoạt động giúp hàng chục tài liệu, khung chat và tab luôn ngăn nắp.',
      idxFeat1Title: 'Chuyển ngay về tab đã mở',
      idxFeat1DescHtml:
        'Nhấp vào liên kết đã mở sẽ chuyển thẳng về tab và cửa sổ cũ, tự loại bỏ tham số theo dõi như <code>utm_*</code> và giữ nguyên vị trí tiêu đề, trang tính hoặc slide.',
      idxFeat2Title: 'Nhận diện tài liệu đám mây thông minh',
      idxFeat2DescHtml:
        'Nhận diện Google Docs, Sheets, Slides, Drive, Figma và Notion theo ID tài liệu, đồng thời giữ nguyên liên kết như <code>/copy</code>, <code>/export</code> và <code>/present</code>.',
      idxFeat3Title: 'Nhóm đã ghim & Tự động thu gọn',
      idxFeat3Desc:
        'Giữ nhóm đã ghim lên đầu tiên, tự nhóm trang có từ 2 tab trở lên theo bảng chữ cái và thu gọn nhóm không dùng để tiết kiệm không gian.',
      idxFeat4Title: 'Gộp tab an toàn cho bản nháp',
      idxFeat4Desc:
        'Trước khi đóng tab trùng lặp, Tab Daddy kiểm tra cục bộ (chỉ trả về đúng/sai) xem có văn bản chưa lưu hay không để không bao giờ đóng nhầm bản nháp.',
      idxPrivacyTitle: 'Bảo mật ngay từ thiết kế',
      idxPrivacyLeadHtml:
        'Tab Daddy chạy 100% cục bộ trong Chrome bằng <code>chrome.storage.local</code> và <code>chrome.storage.session</code>.',
      idxPrivacyLi1: 'Không máy chủ ngoài, không phân tích, không thu thập dữ liệu.',
      idxPrivacyLi2: 'Không đọc, ghi lại hay gửi nội dung biểu mẫu, mật khẩu hay lịch sử duyệt web.',
      idxPrivacyLi3Html: 'Xem chi tiết trong <a href="privacy.html">Chính sách bảo mật</a> của chúng tôi.',
      idxSupportTitle: 'Hỗ trợ & Phản hồi',
      idxSupportLead:
        'Cần trợ giúp, báo lỗi hoặc đề xuất tính năng? Liên hệ qua mục hỗ trợ trên Chrome Web Store hoặc email:',
      idxSupportLabel: 'Email hỗ trợ:',
      idxDisclaimerTitle: 'Tuyên bố miễn trừ trách nhiệm',
      idxDisclaimerBody:
        'Tab Daddy được cung cấp “nguyên trạng” và “theo khả năng sẵn có” không kèm bất kỳ bảo đảm nào. Trong phạm vi tối đa pháp luật cho phép, nhà phát triển không chịu trách nhiệm đối với bất kỳ thiệt hại nào bao gồm mất tab hoặc dữ liệu chưa lưu.',

      liteHeroTitle: 'Mỗi URL một tab. Không còn lộn xộn.',
      liteHeroLeadHtml:
        '<strong>No Duplicate Tabs by Tab Daddy</strong> giữ Chrome thật đơn giản: mỗi khi mở URL đã tồn tại, nó đóng tab trùng và quay về tab gốc. Tiện ích cũng tự động gộp tab trùng lặp chỉ với quyền <code>tabs</code> và <code>storage</code>.',
      liteBtnExplore: 'Khám phá Tab Daddy đầy đủ',
      liteBtnPrivacy: 'Đọc chính sách bảo mật',
      liteMetaNote: 'Manifest V3 · Không cần quyền host · Chạy 100% cục bộ',
      liteFeaturesTitle: 'Tối giản từ thiết kế',
      liteFeaturesIntro: 'Dành cho người chỉ muốn loại bỏ tab trùng lặp mà không cần thiết lập phức tạp.',
      liteFeat1Title: 'Quay lại tab gốc ngay lập tức',
      liteFeat1Desc:
        'Mở liên kết đã có sẽ đóng tab trùng và chuyển sang tab gốc trên cửa sổ hiện tại hoặc mọi cửa sổ Chrome.',
      liteFeat2Title: 'Gộp một chạm & tự động',
      liteFeat2Desc:
        'Tự động gộp tab trùng lặp và lưu số lần gộp cục bộ. Không bao giờ đóng tab đang dùng hoặc bản nháp.',
      liteFeat3Title: 'So khớp URL thông minh',
      liteFeat3DescHtml:
        'Loại bỏ <code>utm_*</code> và <code>fbclid</code>, bỏ qua <code>#anchor</code> thông thường và giữ nguyên đường dẫn SPA như <code>#/</code>.',
      liteFeat4Title: 'Cần nhiều tính năng hơn?',
      liteFeat4DescHtml:
        'Nâng cấp bất kỳ lúc nào lên <a href="https://chromewebstore.google.com/detail/tab-daddy/ilaonichadikmmihmcapgpanjnjjlcbd?hl=en-US&utm_source=ext_sidebar" target="_blank" rel="noopener noreferrer">Tab Daddy</a> để có tự động nhóm, sắp xếp, thu gọn và ghim nhóm.',
      liteDisclaimerTitle: 'Tuyên bố miễn trừ trách nhiệm',
      liteDisclaimerBody:
        'No Duplicate Tabs by Tab Daddy được cung cấp “nguyên trạng” không kèm bảo đảm. Trong phạm vi pháp luật cho phép, nhà phát triển không chịu trách nhiệm đối với mất tab hay dữ liệu chưa lưu.',

      privTitle: 'Chính sách bảo mật Tab Daddy',
      privUpdated: 'Cập nhật lần cuối: 21 tháng 12, 2026',
      privHighlight:
        'Tab Daddy hoạt động 100% cục bộ trong trình duyệt Chrome. Không thu thập dữ liệu cá nhân, không gửi yêu cầu mạng bên ngoài và không chia sẻ dữ liệu với bên thứ ba.',
      privS1Title: '1. Dữ liệu truy cập cục bộ (và mục đích)',
      privS1Li1Html:
        '<strong>URL và tiêu đề tab (quyền <code>tabs</code>):</strong> Chỉ dùng trong bộ nhớ để phát hiện URL trùng, chuyển tiếp anchor, sắp xếp tab và giới hạn tab mới trống.',
      privS1Li2Html:
        '<strong>Thông tin nhóm tab (quyền <code>tabGroups</code>):</strong> Dùng để tạo, đặt tên, tô màu, ghim, sắp xếp và thu gọn nhóm tab gốc của Chrome.',
      privS1Li3Html:
        '<strong>Cài đặt &amp; bộ đếm (quyền <code>storage</code>):</strong> Lưu hoàn toàn trong <code>chrome.storage.local</code>. Ngoại lệ tạm thời lưu trong <code>chrome.storage.session</code> và tự xóa khi đóng Chrome.',
      privS1Li4Html:
        '<strong>Phát hiện bản nháp (<code>scripting</code> &amp; quyền host tùy chọn):</strong> Trước khi đóng tab trùng, tiện ích có thể kiểm tra cục bộ xem có văn bản chưa lưu hay không. <strong>Không bao giờ đọc, lưu hay gửi chữ bạn gõ</strong>; chỉ trả về đúng/sai (<code>hasDraft: true | false</code>).',
      privS1Li5Html:
        '<strong>Menu chuột phải (quyền <code>contextMenus</code>):</strong> Thêm một mục menu để ghim hoặc bỏ ghim nhóm hiện tại.',
      privS2Title: '2. Dữ liệu không bao giờ thu thập',
      privS2Li1: 'Không tải lên hoặc lưu trữ lâu dài lịch sử duyệt web.',
      privS2Li2: 'Không đọc hoặc xuất nội dung biểu mẫu, mật khẩu, cookie hay văn bản trang.',
      privS2Li3: 'Không sử dụng mã từ xa, SDK phân tích, mã quảng cáo hay API bên ngoài.',
      privS3Title: '3. Quyền kiểm soát của người dùng',
      privS3Body:
        'Bạn có thể tạm dừng Tab Daddy, đặt lại bộ đếm hoặc chỉnh sửa danh sách bất kỳ lúc nào. Gỡ cài đặt sẽ xóa vĩnh viễn toàn bộ dữ liệu cục bộ.',
      privS4Title: '4. Miễn trừ & Giới hạn trách nhiệm',
      privS4P1:
        'Tab Daddy được cung cấp “NGUYÊN TRẠNG” và “SẴN CÓ” không kèm bất kỳ bảo đảm rõ ràng hay ngụ ý nào.',
      privS4P2:
        'Trong phạm vi tối đa pháp luật cho phép, nhà phát triển không chịu trách nhiệm cho bất kỳ thiệt hại trực tiếp, gián tiếp hay phát sinh nào từ việc sử dụng tiện ích.',
      privS5Title: '5. Liên hệ',
      privS5Body:
        'Nếu bạn có câu hỏi về chính sách này, vui lòng liên hệ qua mục hỗ trợ trên trang Chrome Web Store của Tab Daddy.',

      tipsEyebrow: 'HƯỚNG DẪN MẸO HAY',
      tipsHeroTitle: 'Cài đặt Chrome giúp dùng Tab Daddy tốt hơn',
      tipsHeroLead: 'Chỉ cần vài thiết lập có sẵn của Chrome, thanh tab của bạn sẽ gọn gàng và dễ nhìn hơn rất nhiều.',
      tipsBtnAdd: 'Thêm Tab Daddy vào Chrome',
      tipsBtnLite: 'Thử bản Lite gọn nhẹ',
      tipPinTabTag: 'Mẹo 1 · Bắt đầu tại đây',
      tipPinTabTitle: 'Ghim các tab quan trọng hay dùng hàng ngày',
      tipPinTabDesc: 'Với những tab bạn mở thường xuyên (như Gmail, Lịch, Slack), hãy ghim trực tiếp trên Chrome để luôn hiển thị ngoài cùng bên trái và không bị chìm trong nhóm.',
      tipPinTabS1: 'Nhấp chuột phải vào tab quan trọng bạn muốn giữ luôn trong tầm tay.',
      tipPinTabS2: 'Chọn “Ghim” (Pin) để Chrome thu gọn thành biểu tượng cố định bên trái.',
      tipPinTabS3: 'Tab Daddy không bao giờ nhóm, di chuyển hay thu gọn các tab ghim gốc của Chrome.',
      tip1Tag: 'Mẹo 2 · Khuyên dùng',
      tip1Title: 'Bật Tab dọc (Vertical Tabs) trên Chrome',
      tip1Desc: 'Chuyển thanh tab sang cột bên trái để các nhóm của Tab Daddy xếp dọc gọn gàng với đầy đủ tên.',
      tip1S1: 'Nhấp chuột phải vào vùng trống trên thanh tab Chrome và chọn “Bật tab dọc”.',
      tip1S2: 'Hoặc vào Cài đặt Chrome → Giao diện → Vị trí tab → Dọc.',
      tip1S3: 'Kết hợp tuyệt vời với tính năng tự động nhóm và thu gọn.',
      tip2Tag: 'Mẹo 3 · Thanh dấu trang sạch sẽ',
      tip2Title: 'Ẩn Nhóm tab khỏi thanh dấu trang',
      tip2Desc: 'Tab Daddy không sửa dấu trang của bạn. Các nút nhóm đó do Chrome tự hiển thị—bạn có thể ẩn chỉ với một lần nhấp.',
      tip2S1: 'Nhấp chuột phải vào vùng trống trên thanh dấu trang.',
      tip2S2: 'Bỏ chọn “Hiển thị nhóm tab” (Show tab groups).',
      tip2S3: 'Hoặc tắt trong Cài đặt Chrome → Giao diện.',
      tip3Tag: 'Mẹo 4 · Ghim nhanh',
      tip3Title: '3 cách ghim hoặc bỏ ghim nhóm tab',
      tip3Desc: 'Nhóm đã ghim luôn đứng đầu tiên và giữ nguyên nhóm kể cả khi chỉ có 1 tab.',
      tip3S1: 'Nhấn nút Pin / Pinned cạnh nhóm trong cửa sổ Tab Daddy.',
      tip3S2: 'Đổi tên nhóm trong Chrome bằng dấu “!” ở đầu (ví dụ: !Design → 📌 Design).',
      tip3S3: 'Nhấn phím tắt Alt+Shift+P để ghim/bỏ ghim nhóm hiện tại.',
      tip4Tag: 'Mẹo 5 · Nâng cao',
      tip4Title: 'Dùng Click-to-Peek & Danh sách cho phép',
      tip4Desc: 'Xem nhanh nhóm đang thu gọn và cho phép mở nhiều tab giống nhau trên những trang bạn cần.',
      tip4S1: 'Click-to-Peek: Nhấp vào tiêu đề nhóm thu gọn để xem nhanh; tự thu gọn khi bạn chuyển sang tab khác.',
      tip4S2: 'Danh sách cho phép: Thêm tên miền như docs.google.com để không tự động gộp.',
      tip4S3: 'Bảo vệ bản nháp: Không bao giờ đóng tab có nội dung chưa lưu.',
      tipsCtaTitle: 'Cần phiên bản đơn giản hơn nữa?',
      tipsCtaDesc: 'Nếu bạn chỉ muốn chống mở tab trùng lặp mà không cần nhóm hay sắp xếp, hãy thử No Duplicate Tabs by Tab Daddy.',
      tipsCtaBtn: 'Xem bản Lite →',
    },
  };

  function detectLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && I18N[saved]) return saved;
    } catch (_) {}

    const nav = (navigator.language || 'en').toLowerCase();
    if (nav.startsWith('zh-tw') || nav.startsWith('zh-hk') || nav.startsWith('zh-hant')) return 'zh-TW';
    if (nav.startsWith('zh')) return 'zh-CN';
    if (nav.startsWith('ja')) return 'ja';
    if (nav.startsWith('ko')) return 'ko';
    if (nav.startsWith('es')) return 'es';
    if (nav.startsWith('vi')) return 'vi';
    return 'en';
  }

  function applyLang(code) {
    const lang = I18N[code] ? code : 'en';
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}

    const titleKey = document.body && document.body.getAttribute('data-page-title-key');
    if (titleKey && dict[titleKey]) {
      document.title = dict[titleKey];
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (key && dict[key]) el.innerHTML = dict[key];
    });

    const select = document.getElementById('langSelect');
    if (select && select.value !== lang) select.value = lang;
  }

  function mountSwitcher() {
    const select = document.getElementById('langSelect');
    if (!select) return;
    select.innerHTML = '';
    LANGUAGES.forEach(({ code, label }) => {
      const opt = document.createElement('option');
      opt.value = code;
      opt.textContent = label;
      select.appendChild(opt);
    });
    select.addEventListener('change', (e) => {
      applyLang(e.target.value);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    mountSwitcher();
    applyLang(detectLang());
  });
})();
