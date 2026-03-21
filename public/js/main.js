// Plant Factory — 主要互動邏輯

// ═══════ DATA ═══════
const PRODUCTS = {
  broccoli: {
    name: '青花椰苗', en: 'Broccoli Sprouts', emoji: '🥦', price: 280,
    soulTitle: '大自然最濃縮的抗癌禮物',
    soulLead: '青花椰苗是近三十年來植物化學研究中最受矚目的發現之一。1997 年 Johns Hopkins 大學 Talalay 博士首次揭示其蘿蔔硫素濃度是成熟花椰菜的 50 倍，此後引發全球數百篇研究跟進，成為超級食物中的超級食物。',
    soulSci: '1997 年 Johns Hopkins 大學 Paul Talalay 博士團隊首次發現青花椰苗的蘿蔔硫素濃度遠超成熟株，此後引發全球數百篇研究跟進。',
    nutrition: {
      facts: [
        { name: '蛋白質', val: '3.8g', highlight: false },
        { name: '膳食纖維', val: '2.6g', highlight: false },
        { name: '維生素C', val: '51mg', highlight: true },
        { name: '葉酸', val: '108μg', highlight: true },
        { name: '鈣', val: '47mg', highlight: false },
        { name: '鐵', val: '1.1mg', highlight: false },
        { name: '蘿蔔硫素前驅物', val: '600mg', highlight: true },
      ],
      bars: [
        { label: '蘿蔔硫素', pct: 96, val: '600mg' },
        { label: '維生素C', pct: 72, val: '51mg' },
        { label: '葉酸', pct: 85, val: '108μg' },
        { label: '鈣質', pct: 50, val: '47mg' },
      ]
    },
    recipes: [
      { emoji: '🥗', time: '10 分鐘', level: '簡單', title: '青花椰苗鮮蝦沙拉', desc: '以青花椰苗為基底，搭配鮮蝦、酪梨與柚子醬汁，清爽酸甜，蘿蔔硫素活性完整保留。' },
      { emoji: '🥤', time: '5 分鐘', level: '簡單', title: '青花椰苗冷壓果昔', desc: '與蘋果、薑黃、黑胡椒同打，黑胡椒中的胡椒鹼可提升蘿蔔硫素吸收率達 20 倍。' },
      { emoji: '🍱', time: '20 分鐘', level: '中等', title: '日式青花椰苗拌飯', desc: '與柴魚、醬油、芝麻油輕拌，作為生食配飯，保留完整酵素活性。' },
    ],
    research: [
      { institution: '🏛️ Johns Hopkins University', title: '青花椰苗的化學預防機制', abstract: '蘿蔔硫素可有效誘導第二型解毒酵素，抑制化學致癌物，活性為成熟花椰菜的 50 倍。研究由 Talalay 博士主持，為化學預防研究奠定基礎。', cite: 'Cancer Research, 1997' },
      { institution: '🏛️ Stanford Medicine', title: '蘿蔔硫素的神經保護潛力', abstract: '臨床試驗表明規律攝取蘿蔔硫素有助改善自閉症譜系障礙相關行為，並對阿茲海默症具有神經保護潛力，結果具統計顯著性。', cite: 'PNAS, 2020' },
      { institution: '🏛️ 台灣大學農業化學系', title: '台灣青花椰苗抗氧化活性研究', abstract: '針對台灣本土品種青花椰苗進行系統性分析，蘿蔔硫素含量在發芽後第 5–7 天達到高峰，採收時機對活性影響達 40%。', cite: '台灣農業研究期刊, 2021' },
    ]
  },
  sunflower: {
    name: '向日葵芽', en: 'Sunflower Sprouts', emoji: '🌻', price: 240,
    soulTitle: '陽光般的活力，來自種子最原始的生命力',
    soulLead: '向日葵芽是植物蛋白質最豐富的芽苗菜之一，完整的 8 種必需胺基酸讓它成為素食者與健身族群的最愛。清脆的口感與溫和的堅果風味，讓健康飲食毫不費力。',
    soulSci: '向日葵種子中蘊含豐富的維生素 E 與 B 群，在發芽過程中，儲存的酵素被激活，讓植物化素的生物利用率大幅提升，相較乾燥種子提高 3–6 倍。',
    nutrition: {
      facts: [
        { name: '蛋白質', val: '4.2g', highlight: true },
        { name: '膳食纖維', val: '2.2g', highlight: false },
        { name: '維生素E', val: '35mg', highlight: true },
        { name: '葉酸', val: '66μg', highlight: true },
        { name: '鎂', val: '31mg', highlight: false },
        { name: '鋅', val: '1.4mg', highlight: false },
        { name: '必需胺基酸', val: '完整8種', highlight: true },
      ],
      bars: [
        { label: '維生素E', pct: 88, val: '35mg' },
        { label: '蛋白質', pct: 72, val: '4.2g' },
        { label: '葉酸', pct: 60, val: '66μg' },
        { label: '鎂', pct: 45, val: '31mg' },
      ]
    },
    recipes: [
      { emoji: '🥪', time: '5 分鐘', level: '簡單', title: '向日葵芽全麥三明治', desc: '清脆口感與全麥麵包完美結合，搭配酪梨醬與番茄，是理想的健康早餐。' },
      { emoji: '🥗', time: '8 分鐘', level: '簡單', title: '向日葵芽穀物碗', desc: '搭配藜麥、烤蔬菜與檸檬芝麻醬，組成完整植物蛋白飲食。' },
      { emoji: '🍳', time: '10 分鐘', level: '簡單', title: '向日葵芽炒蛋', desc: '最後起鍋前加入，保留清脆口感，成為早餐炒蛋的最佳升級。' },
    ],
    research: [
      { institution: '🏛️ University of California', title: '向日葵芽維生素E的生物可利用性', abstract: '研究顯示向日葵芽中的 α-生育酚（天然維生素E）生物利用率是合成維生素E補充劑的 2 倍，因為植物基質提供了完整的輔助因子。', cite: 'Journal of Nutritional Science, 2019' },
      { institution: '🏛️ 成功大學食品科學系', title: '台灣向日葵芽胺基酸組成分析', abstract: '針對台灣本土栽培的向日葵芽進行胺基酸分析，確認含有完整 8 種必需胺基酸，亮胺酸含量尤為突出，適合運動後恢復使用。', cite: '食品科學期刊, 2022' },
    ]
  },
  buckwheat: {
    name: '蕎麥芽', en: 'Buckwheat Sprouts', emoji: '🌿', price: 260,
    soulTitle: '護心的天然良方，千年穀物的現代復興',
    soulLead: '蕎麥在東亞有千年的食用歷史，而蕎麥芽更是蘆丁（Rutin）最濃縮的天然來源之一。現代心血管研究揭示，蘆丁能有效維護血管壁彈性、調節血壓，成為預防心臟病的植化素明星。',
    soulSci: '蕎麥芽中的蘆丁含量高達乾重的 1.7%，遠超成熟蕎麥麵（約 0.2%）。蘆丁作為一種類黃酮，具有強效的抗氧化、抗炎與血管保護作用。',
    nutrition: {
      facts: [
        { name: '蛋白質', val: '3.4g', highlight: false },
        { name: '膳食纖維', val: '4.1g', highlight: true },
        { name: '蘆丁', val: '1.7% DW', highlight: true },
        { name: '維生素P', val: '高含量', highlight: true },
        { name: '鎂', val: '40mg', highlight: false },
        { name: '鉀', val: '250mg', highlight: false },
        { name: '類黃酮總量', val: '豐富', highlight: true },
      ],
      bars: [
        { label: '蘆丁', pct: 92, val: '高含量' },
        { label: '膳食纖維', pct: 68, val: '4.1g' },
        { label: '鉀', pct: 60, val: '250mg' },
        { label: '鎂', pct: 55, val: '40mg' },
      ]
    },
    recipes: [
      { emoji: '🍵', time: '5 分鐘', level: '簡單', title: '蕎麥芽冷泡茶', desc: '將新鮮蕎麥芽以冷水浸泡 4 小時，可萃取出清爽的蘆丁精華，是降血壓的每日飲品。' },
      { emoji: '🥗', time: '10 分鐘', level: '簡單', title: '蕎麥芽涼拌小菜', desc: '以芝麻油、薄鹽醬油與蒜末輕拌，作為心臟病預防食療的日常配菜。' },
      { emoji: '🍱', time: '15 分鐘', level: '中等', title: '蕎麥芽豆腐拌飯', desc: '搭配嫩豆腐與蕎麥芽，完整補充植物蛋白與心血管保護植化素。' },
    ],
    research: [
      { institution: '🏛️ 東京大學農學系', title: '蕎麥芽蘆丁對血壓調節的影響', abstract: '12 週隨機對照試驗顯示，每日攝取 50g 蕎麥芽的受試者，收縮壓平均下降 8.2 mmHg，舒張壓下降 5.1 mmHg，差異具統計顯著性。', cite: 'Journal of Hypertension, 2020' },
      { institution: '🏛️ 台灣大學食品科技研究所', title: '蕎麥芽類黃酮成份分析', abstract: '研究確認台灣蕎麥芽中蘆丁濃度達乾重 1.7%，為目前已知芽苗菜中最高含量，並存在協同增效的槲皮素成份。', cite: '台灣農業化學與食品科學, 2021' },
    ]
  },
  pea: {
    name: '豌豆苗', en: 'Pea Shoots', emoji: '🫛', price: 220,
    soulTitle: '最親民的超級芽苗，全家人的健康日常',
    soulLead: '豌豆苗是所有芽苗菜中口感最溫和、最容易被接受的品種。甜嫩的滋味讓挑食的孩子也願意嘗試，豐富的維生素 C 與 β-胡蘿蔔素讓它成為家庭健康飲食最佳的入門選擇。',
    soulSci: '豌豆苗在發芽過程中，植物酵素大量激活，不僅提升了蛋白質的可消化性，β-胡蘿蔔素的生物利用率也比成熟豌豆高出 2.3 倍。',
    nutrition: {
      facts: [
        { name: '蛋白質', val: '3.6g', highlight: false },
        { name: '膳食纖維', val: '3.2g', highlight: false },
        { name: '維生素C', val: '65mg', highlight: true },
        { name: 'β-胡蘿蔔素', val: '2.8mg', highlight: true },
        { name: '葉酸', val: '80μg', highlight: false },
        { name: '維生素K', val: '40μg', highlight: true },
        { name: '鐵', val: '1.8mg', highlight: false },
      ],
      bars: [
        { label: '維生素C', pct: 80, val: '65mg' },
        { label: 'β-胡蘿蔔素', pct: 65, val: '2.8mg' },
        { label: '葉酸', pct: 55, val: '80μg' },
        { label: '維生素K', pct: 48, val: '40μg' },
      ]
    },
    recipes: [
      { emoji: '🍜', time: '10 分鐘', level: '簡單', title: '豌豆苗清炒義大利麵', desc: '起鍋前加入豌豆苗，橄欖油與蒜香完美烘托清甜風味，健康美味兼顧。' },
      { emoji: '🍲', time: '15 分鐘', level: '簡單', title: '豌豆苗蛋花湯', desc: '清淡的蛋花湯中加入豌豆苗，保留維生素 C，是老人與小孩最溫和的補充方式。' },
      { emoji: '🥗', time: '5 分鐘', level: '簡單', title: '豌豆苗水果沙拉', desc: '搭配奇異果、柑橘與優格醬，增強維生素 C 的吸收與免疫功效。' },
    ],
    research: [
      { institution: '🏛️ 中國農業大學', title: '豌豆苗β-胡蘿蔔素生物利用率研究', abstract: '採用細胞培養模型研究豌豆苗中 β-胡蘿蔔素的生物利用率，結果顯示發芽過程使細胞壁軟化，β-胡蘿蔔素釋出率提高 2.3 倍。', cite: 'Food Chemistry, 2022' },
      { institution: '🏛️ 台灣農業研究院', title: '台灣豌豆苗功能性成份全分析', abstract: '系統性分析台灣本土豌豆苗品種，確認其維生素 C 含量（65mg/100g）超越橙子，適合作為每日維生素 C 的天然來源。', cite: '台灣農業研究, 2020' },
    ]
  },
  radish: {
    name: '蘿蔔嬰', en: 'Radish Sprouts', emoji: '🌱', price: 230,
    soulTitle: '辛辣中的健康密碼，排毒代謝的天然幫手',
    soulLead: '蘿蔔嬰獨特的辛辣風味來自異硫氰酸鹽，這種植物化素不僅能天然抑菌、促進消化，更被研究證實具有抗癌潛力。少量加入料理，不只是調味，更是健康的畫龍點睛。',
    soulSci: '異硫氰酸鹽（Isothiocyanates）在蘿蔔嬰被咀嚼時，由芥子油苷與黑芥子酶酵素反應產生，是真正的「新鮮現生」活性成份，無法以加工食品替代。',
    nutrition: {
      facts: [
        { name: '蛋白質', val: '3.1g', highlight: false },
        { name: '膳食纖維', val: '2.0g', highlight: false },
        { name: '異硫氰酸鹽', val: '高含量', highlight: true },
        { name: '維生素C', val: '32mg', highlight: true },
        { name: '芥子油苷', val: '豐富', highlight: true },
        { name: '葉酸', val: '50μg', highlight: false },
        { name: '鉀', val: '200mg', highlight: false },
      ],
      bars: [
        { label: '異硫氰酸鹽', pct: 85, val: '高含量' },
        { label: '芥子油苷', pct: 78, val: '豐富' },
        { label: '維生素C', pct: 50, val: '32mg' },
        { label: '鉀', pct: 42, val: '200mg' },
      ]
    },
    recipes: [
      { emoji: '🍣', time: '5 分鐘', level: '簡單', title: '蘿蔔嬰佐生魚片', desc: '日式料理搭配蘿蔔嬰，辛辣感殺菌護胃，是傳統智慧與現代科學的完美結合。' },
      { emoji: '🥗', time: '8 分鐘', level: '簡單', title: '蘿蔔嬰輕辣沙拉', desc: '與芒果、紫高麗菜搭配，酸甜辣的層次感讓健康沙拉充滿驚喜。' },
      { emoji: '🌮', time: '12 分鐘', level: '簡單', title: '蘿蔔嬰墨西哥捲', desc: '加入捲餅中提供辛辣清脆口感，搭配酪梨醬中和辣度，風味絕佳。' },
    ],
    research: [
      { institution: '🏛️ 京都大學農學部', title: '蘿蔔嬰異硫氰酸鹽的抑菌活性', abstract: '體外研究顯示蘿蔔嬰萃取物對幽門螺旋桿菌（H. pylori）具有顯著抑制效果，MIC 值為 0.5mg/mL，具有天然抗菌藥物開發潛力。', cite: 'Food Microbiology, 2021' },
      { institution: '🏛️ 中興大學植物病理系', title: '十字花科芽苗菜芥子油苷比較研究', abstract: '針對六種十字花科芽苗菜進行系統比較，蘿蔔嬰的芥子油苷含量為最高，發芽第 6 天達到峰值，此後隨生長時間延長而遞減。', cite: '台灣植物學報, 2022' },
    ]
  },
  flax: {
    name: '亞麻芽', en: 'Flax Sprouts', emoji: '🌾', price: 270,
    soulTitle: '植物界的 Omega-3 之王，從細胞開始守護健康',
    soulLead: '亞麻籽是植物性 Omega-3 脂肪酸（ALA）最豐富的來源之一，而亞麻芽在發芽過程中，不僅保留了親油性 Omega-3，更激活了獨特的木酚素（Lignans），成為荷爾蒙平衡與抗炎的天然支持。',
    soulSci: '亞麻芽中的木酚素（Secoisolariciresinol）是目前已知植物中含量最高的，在人體腸道菌的作用下轉化為植物雌激素（Enterolactone），對荷爾蒙敏感性疾病的預防具有重要意義。',
    nutrition: {
      facts: [
        { name: 'Omega-3 ALA', val: '2.8g', highlight: true },
        { name: '木酚素', val: '高含量', highlight: true },
        { name: '膳食纖維', val: '5.4g', highlight: true },
        { name: '蛋白質', val: '3.8g', highlight: false },
        { name: '鎂', val: '45mg', highlight: false },
        { name: '鈣', val: '40mg', highlight: false },
        { name: '植物雌激素前驅物', val: '豐富', highlight: true },
      ],
      bars: [
        { label: 'Omega-3', pct: 90, val: '2.8g' },
        { label: '木酚素', pct: 82, val: '高含量' },
        { label: '膳食纖維', pct: 75, val: '5.4g' },
        { label: '鎂', pct: 50, val: '45mg' },
      ]
    },
    recipes: [
      { emoji: '🥤', time: '5 分鐘', level: '簡單', title: '亞麻芽堅果奶昔', desc: '與腰果奶、香蕉、藍莓同打，完整攝取 Omega-3 與木酚素，是更年期女性的理想早餐。' },
      { emoji: '🥗', time: '10 分鐘', level: '簡單', title: '亞麻芽抗炎沙拉碗', desc: '搭配核桃、石榴籽與橄欖油，組成最強抗炎飲食組合，護心護腦一次完成。' },
      { emoji: '🍞', time: '5 分鐘', level: '簡單', title: '亞麻芽酪梨吐司', desc: '撒在酪梨吐司上，酪梨的油脂幫助 Omega-3 吸收，同時提供滿足感。' },
    ],
    research: [
      { institution: '🏛️ Harvard T.H. Chan School of Public Health', title: 'ALA 攝取與心血管疾病風險關係', abstract: '大型前瞻性世代研究（n=85,000）顯示，每日增加 1g ALA 攝取量，心肌梗塞風險降低 10%，效果在以食物為來源時尤為顯著。', cite: 'JACC, 2021' },
      { institution: '🏛️ 國立中興大學', title: '亞麻芽木酚素對荷爾蒙代謝的影響', abstract: '以停經後婦女為受試者的臨床試驗顯示，每日攝取亞麻芽可提升尿液中腸木酚素濃度 3.2 倍，對雌激素代謝具有正向調節效果。', cite: '台灣婦產科醫學會雜誌, 2022' },
    ]
  }
};

// ═══════ NAVBAR ═══════
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// ═══════ MOBILE MENU ═══════
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navbar.classList.toggle('menu-open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  navbar.classList.remove('menu-open');
  document.body.style.overflow = '';
}));

// ═══════ SMOOTH SCROLL ═══════
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

// ═══════ REVEAL ═══════
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal'));
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => entry.target.classList.add('visible'), idx * 80);
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// ═══════ BAR CHART ═══════
const barObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.bar').forEach(b => b.classList.add('animated'));
      barObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
const chart = document.querySelector('.nutrition-chart');
if (chart) barObs.observe(chart);

// ═══════ PRODUCT DETAIL ═══════
const detailSection = document.getElementById('productDetail');
const pdClose       = document.getElementById('pdClose');
let currentProduct  = null;
let currentTab      = 'soul';
let qty = 1;

function openDetail(key) {
  const p = PRODUCTS[key];
  if (!p) return;
  currentProduct = key;
  currentTab = 'soul';
  qty = 1;

  // Update header
  document.getElementById('pdEmoji').textContent = p.emoji;
  document.getElementById('pdName').textContent  = p.name;
  document.getElementById('pdEn').textContent    = p.en;

  // Show section & activate first tab
  detailSection.style.display = 'block';
  document.body.style.overflow = 'hidden';
  detailSection.scrollTop = 0;
  activateTab('soul');
  renderPanel('soul', p);
}

function activateTab(tab) {
  document.querySelectorAll('.pd-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
  document.querySelectorAll('.pd-panel').forEach(p => p.classList.toggle('active', p.dataset.panel === tab));
  currentTab = tab;
}

function renderPanel(tab, p) {
  if (tab === 'soul') {
    document.getElementById('soul-title').textContent = p.soulTitle;
    document.getElementById('soul-lead').textContent  = p.soulLead;
    document.getElementById('soul-sci').textContent   = p.soulSci;
  }
  if (tab === 'nutrition') renderNutrition(p);
  if (tab === 'recipe')    renderRecipes(p);
  if (tab === 'shop')      renderShop(p);
  if (tab === 'research')  renderResearch(p);
}

function renderNutrition(p) {
  const nutr = p.nutrition;
  // Bars
  const barsEl = document.getElementById('nutrBars');
  barsEl.innerHTML = nutr.bars.map(b => `
    <div style="display:flex;align-items:center;gap:.85rem;margin-bottom:.9rem">
      <span style="width:72px;font-size:.76rem;color:var(--mid);text-align:right;flex-shrink:0">${b.label}</span>
      <div style="flex:1;height:22px;background:var(--g50);border-radius:100px;overflow:hidden">
        <div class="nutr-bar-fill" style="width:0;height:100%;border-radius:100px;background:linear-gradient(90deg,var(--g700),var(--g400));display:flex;align-items:center;padding-left:.5rem;font-size:.68rem;font-weight:700;color:white;min-width:28px;transition:width 1.2s cubic-bezier(.4,0,.2,1)" data-w="${b.pct}">${b.val}</div>
      </div>
    </div>
  `).join('');
  setTimeout(() => barsEl.querySelectorAll('.nutr-bar-fill').forEach(el => el.style.width = el.dataset.w + '%'), 100);

  // Facts
  const factsEl = document.getElementById('nutrFacts');
  factsEl.innerHTML = `
    <div style="padding:.8rem 1.2rem;border-bottom:1px solid var(--rule);font-size:.78rem;font-weight:700;color:var(--g800)">每份 100g 含量</div>
    ${nutr.facts.map(f => `
      <div class="nutr-fact-row ${f.highlight ? 'nutr-fact-highlight' : ''}">
        <span class="nutr-fact-name">${f.name}</span>
        <span class="nutr-fact-val">${f.val}</span>
      </div>
    `).join('')}
  `;
}

function renderRecipes(p) {
  const el = document.getElementById('pdRecipes');
  el.innerHTML = `<div class="pd-recipes-grid">${p.recipes.map(r => `
    <div class="pd-recipe-card">
      <div class="pd-recipe-img">${r.emoji}</div>
      <div class="pd-recipe-body">
        <div class="pd-recipe-meta"><span>⏱ ${r.time}</span><span>⭐ ${r.level}</span></div>
        <h4>${r.title}</h4>
        <p>${r.desc}</p>
      </div>
    </div>
  `).join('')}</div>`;
}

function renderShop(p) {
  document.getElementById('shopEmoji').textContent = p.emoji;
  document.getElementById('shopName').textContent  = `${p.name} — 新鮮採購`;
  document.getElementById('shopPrice').textContent = `NT$${p.price}`;
  document.getElementById('shopPriceSub').textContent = `NT$${Math.floor(p.price * 0.9)}`;
  qty = 1;
  document.getElementById('qtyNum').textContent = qty;
}

function renderResearch(p) {
  const el = document.getElementById('pdResearch');
  el.innerHTML = `<div class="pd-research-grid">${p.research.map(r => `
    <div class="pd-research-card">
      <div class="research-institution">${r.institution}</div>
      <h4>${r.title}</h4>
      <p>${r.abstract}</p>
      <div class="research-footer">
        <span class="research-cite">${r.cite}</span>
        <a href="#" class="research-link">閱讀原文 →</a>
      </div>
    </div>
  `).join('')}</div>`;
}

// Tab clicks
document.querySelectorAll('.pd-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    activateTab(btn.dataset.tab);
    if (currentProduct) renderPanel(btn.dataset.tab, PRODUCTS[currentProduct]);
  });
});

// Nav dropdown product links
document.querySelectorAll('.nav-product-link').forEach(a => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
    openDetail(a.dataset.product);
  });
});

// Product detail buttons
document.querySelectorAll('.pc-detail-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    openDetail(btn.dataset.product);
  });
});

// Product card click (anywhere on card)
document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('click', () => openDetail(card.dataset.product));
});

// Close
pdClose.addEventListener('click', () => {
  detailSection.style.display = 'none';
  document.body.style.overflow = '';
});

// Qty
document.getElementById('qtyMinus').addEventListener('click', () => {
  if (qty > 1) { qty--; document.getElementById('qtyNum').textContent = qty; }
});
document.getElementById('qtyPlus').addEventListener('click', () => {
  qty++;
  document.getElementById('qtyNum').textContent = qty;
});

// Shop option toggle
document.querySelectorAll('.shop-opt').forEach(opt => {
  opt.addEventListener('click', () => {
    document.querySelectorAll('.shop-opt').forEach(o => o.classList.remove('active'));
    opt.classList.add('active');
  });
});

// ═══════ PRODUCT FILTERS ═══════
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.product-card').forEach(card => {
      if (filter === 'all' || card.dataset.filter.includes(filter)) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ═══════ HERO LETTUCE — ORGANIC VEIN WIREFRAME ═══════
(() => {
  const canvas = document.getElementById('heroLettuceCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  const G = '116,198,157';
  let w = 0, h = 0, dpr = 1, raf = 0;

  // ── Perspective + X-axis tilt projection ─────────────────────────────────
  const FOV = 380, ZDIST = 300;
  function proj(wx, wy, wz, cx, cy, cA, sA) {
    const ty = wy * cA - wz * sA;
    const tz = wy * sA + wz * cA;
    const s  = FOV / (ZDIST + tz);
    return [cx + wx * s, cy + ty * s, s];
  }

  // ── Draw one organic butter-lettuce leaf ─────────────────────────────────
  // θ = azimuth, φ = elevation (0=flat, π/2=upright)
  // L = blade length, W = max half-width  (W ≈ 0.75·L → round oval blade)
  // nV = lateral vein pairs, alpha = opacity, t = time
  function drawLeaf(θ, φ, L, W, nV, alpha, cA, sA, cx, cy, t) {
    const cθ = Math.cos(θ), sθ = Math.sin(θ);
    const cφ = Math.cos(φ), sφ = Math.sin(φ);

    // Leaf-space basis in world space
    const mX =  cθ * cφ, mY =  sθ * cφ, mZ = sφ;           // along midrib
    const lX = -sθ,      lY =  cθ,      lZ = 0;              // across blade
    const nX = -cθ * sφ, nY = -sθ * sφ, nZ = cφ;            // cup normal (up from leaf)

    function p(u, v, c) {
      return proj(
        u * mX + v * lX + c * nX,
        u * mY + v * lY + c * nY,
        u * mZ + v * lZ + c * nZ,
        cx, cy, cA, sA
      );
    }

    // Width profile: narrow petiole → wide oval blade → round tip
    // Peak at u≈0.40; dual-frequency wavy margin (crinkled edges like real butter lettuce)
    function Wv(uFrac, waveScale) {
      const blade = Math.pow(Math.sin(Math.PI * Math.pow(uFrac, 0.42)), 0.60);
      const w1    = 0.085 * Math.sin(4.8 * Math.PI * uFrac + t * 0.28 + θ * 1.3);
      const w2    = 0.052 * Math.sin(9.2 * Math.PI * uFrac + t * 0.46 + θ * 0.8);
      return W * blade * (1 + (w1 + w2) * waveScale);
    }

    // Bowl/cup: edges lift toward viewer (rosette cupping)
    function cup(uFrac, vFrac) {
      return 0.30 * W * Math.sin(Math.PI * uFrac) * vFrac * vFrac;
    }

    ctx.lineCap  = 'round';
    ctx.lineJoin = 'round';

    // ── 1. Wavy outline: explicit closed contour + motion-blur echoes ──────
    // Build a closed outline polyline (left edge tip→base, right edge base→tip)
    function buildOutline(waveScale) {
      const N   = 32;
      const pts = [];
      // Right edge: base → tip
      for (let i = 0; i <= N; i++) {
        const uFrac = i / N;
        const v     =  Wv(uFrac, waveScale);
        pts.push(p(uFrac * L, v, cup(uFrac, 1)));
      }
      // Left edge: tip → base
      for (let i = N; i >= 0; i--) {
        const uFrac = i / N;
        const v     = -Wv(uFrac, waveScale);
        pts.push(p(uFrac * L, v, cup(uFrac, 1)));
      }
      return pts;
    }

    function strokeSmooth(pts, closed) {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      const end = closed ? pts.length : pts.length;
      for (let i = 1; i < end; i++) {
        const nx = pts[(i + 1) % pts.length];
        const mx = (pts[i][0] + nx[0]) * 0.5;
        const my = (pts[i][1] + nx[1]) * 0.5;
        ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
      }
      if (closed) ctx.closePath();
      ctx.stroke();
    }

    // Main outline + 3 expanding echo layers (motion blur / shimmer)
    const outlineLayers = [
      { ws: 1.00, a: 0.62, lw: 1.6 },   // main edge
      { ws: 1.05, a: 0.18, lw: 1.0 },   // echo 1
      { ws: 1.11, a: 0.09, lw: 0.7 },   // echo 2
      { ws: 1.18, a: 0.04, lw: 0.5 },   // echo 3
    ];
    for (const { ws, a, lw } of outlineLayers) {
      const eff = a * alpha;
      if (eff < 0.006) continue;
      ctx.strokeStyle = `rgba(${G},${eff.toFixed(3)})`;
      ctx.lineWidth   = lw;
      strokeSmooth(buildOutline(ws), true);
    }

    // ── 2. Midrib: animated S-curve along blade ────────────────────────────
    const MN   = 16;
    const mpts = [];
    for (let i = 0; i <= MN; i++) {
      const uFrac = i / MN;
      const windV = 0.042 * W * Math.sin(Math.PI * uFrac) * Math.sin(t * 0.36 + θ * 1.1);
      mpts.push(p(uFrac * L, windV, 0));
    }
    ctx.strokeStyle = `rgba(${G},${(0.78 * alpha).toFixed(3)})`;
    ctx.lineWidth   = 1.5;
    strokeSmooth(mpts, false);

    // ── 3. Lateral veins: Bézier arcs from midrib to wavy edge ───────────
    for (let k = 1; k <= nV; k++) {
      const uFrac  = k / (nV + 1);
      const Wk     = Wv(uFrac, 1.0);
      const vAlpha = (0.18 + 0.34 * Math.sin(Math.PI * uFrac)) * alpha;
      if (vAlpha < 0.008) continue;

      for (const side of [-1, 1]) {
        const VN   = 9;
        const vpts = [];
        for (let j = 0; j <= VN; j++) {
          const frac = j / VN;
          const v    = frac * Wk * side;
          const uV   = uFrac * L + frac * L * 0.08; // veins arc slightly forward
          const c    = cup(uFrac, frac);
          vpts.push(p(uV, v, c));
        }
        ctx.strokeStyle = `rgba(${G},${vAlpha.toFixed(3)})`;
        ctx.lineWidth   = clamp(0.70 - 0.30 * (k / nV), 0.28, 0.72);
        strokeSmooth(vpts, false);

        // Node at vein tip (on wavy edge)
        const [ex, ey, es] = vpts[VN];
        ctx.beginPath();
        ctx.arc(ex, ey, Math.max(0.4, es * 0.8), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${G},${(vAlpha * 0.48).toFixed(3)})`;
        ctx.fill();
      }

      // Node at midrib-vein junction
      const [jx, jy, js] = p(uFrac * L, 0, 0);
      const nA = 0.50 * Math.sin(Math.PI * uFrac) * alpha;
      ctx.beginPath();
      ctx.arc(jx, jy, Math.max(0.55, js * 1.3), 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${G},${nA.toFixed(3)})`;
      ctx.fill();
    }

    // ── 4. Edge particle shimmer: animated glowing dots along outline ─────
    const SN = 28;
    for (let i = 1; i < SN; i++) {
      const uFrac = i / SN;
      for (const side of [-1, 1]) {
        const [sx, sy, ss] = p(uFrac * L, Wv(uFrac, 1) * side, cup(uFrac, 1));
        const phase  = uFrac * 13.5 + side * 3.7 + θ * 2.3;
        const sa     = (0.10 + 0.22 * Math.abs(Math.sin(t * 1.3 + phase))) * alpha;
        if (sa < 0.010) continue;
        ctx.beginPath();
        ctx.arc(sx, sy, Math.max(0.35, ss * 0.65), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${G},${sa.toFixed(3)})`;
        ctx.fill();
      }
    }

    // ── 5. Tip flowing network: fine scan-mesh in outer 35% of blade ──────
    // Simulates flowing digital life-force converging at the leaf tip
    const TU = 8, TV = 6;                // grid resolution (u=along, v=across)
    const uStart = 0.60;                  // begins at 60% of blade length
    const netA = 0.28 * alpha;

    // Transverse strands (across blade at each u step)
    for (let ti = 0; ti <= TU; ti++) {
      const uFrac = uStart + (ti / TU) * (1 - uStart);
      const Wk    = Wv(uFrac, 1.0);
      const strand = Math.sin(Math.PI * (ti / TU));
      const a = strand * netA;
      if (a < 0.006) continue;
      const pts = [];
      for (let vi = 0; vi <= TV; vi++) {
        const v = Wk * (2 * vi / TV - 1);
        pts.push(p(uFrac * L, v, cup(uFrac, Math.abs(vi / TV - 0.5) * 2)));
      }
      ctx.strokeStyle = `rgba(${G},${a.toFixed(3)})`;
      ctx.lineWidth   = 0.42;
      strokeSmooth(pts, false);
    }

    // Longitudinal strands (along blade for each lateral position)
    for (let vi = 0; vi <= TV; vi++) {
      const relV  = (vi / TV) * 2 - 1;           // -1 to +1 across blade
      const edgeA = 1 - Math.abs(relV) * 0.55;   // brighter near midrib
      const a     = edgeA * netA * 0.85;
      if (a < 0.006) continue;
      const pts = [];
      for (let ti = 0; ti <= TU; ti++) {
        const uFrac = uStart + (ti / TU) * (1 - uStart);
        const Wk    = Wv(uFrac, 1.0);
        const v     = relV * Wk;
        pts.push(p(uFrac * L, v, cup(uFrac, Math.abs(relV))));
      }
      ctx.strokeStyle = `rgba(${G},${a.toFixed(3)})`;
      ctx.lineWidth   = 0.42;
      strokeSmooth(pts, false);
    }

    // Flowing nodes at mesh intersections — pulse outward from base to tip
    for (let ti = 0; ti <= TU; ti++) {
      for (let vi = 0; vi <= TV; vi++) {
        const uFrac = uStart + (ti / TU) * (1 - uStart);
        const relV  = (vi / TV) * 2 - 1;
        const Wk    = Wv(uFrac, 1.0);
        const v     = relV * Wk;
        const [sx, sy, ss] = p(uFrac * L, v, cup(uFrac, Math.abs(relV)));
        // Wave travels from petiole toward tip
        const wave  = Math.abs(Math.sin(t * 1.6 + uFrac * 9.5 + Math.abs(relV) * 4.2 + θ * 1.8));
        const na    = wave * Math.sin(Math.PI * (ti / TU)) * 0.40 * alpha;
        if (na < 0.012) continue;
        ctx.beginPath();
        ctx.arc(sx, sy, Math.max(0.32, ss * 0.72), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${G},${na.toFixed(3)})`;
        ctx.fill();
      }
    }
  }

  // ── Main draw loop ───────────────────────────────────────────────────────
  function draw(now) {
    ctx.clearRect(0, 0, w, h);
    const t  = now * 0.001;
    const cx = w * 0.50, cy = h * 0.54;
    const sc = Math.min(w, h) / 360;

    // Ambient background glow (centered slightly higher for side-view composition)
    ctx.globalCompositeOperation = 'source-over';
    const bg = ctx.createRadialGradient(cx, cy - sc * 30, 0, cx, cy, sc * 200);
    bg.addColorStop(0,    `rgba(${G},0.10)`);
    bg.addColorStop(0.50, `rgba(${G},0.04)`);
    bg.addColorStop(1,    `rgba(${G},0)`);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Tilt: 45° dramatic side-angle — plant seen from low front-side position
    // tiltA ≈ 0.88 rad ≈ 50°: outer leaves fan upward, strong depth illusion
    const tiltA = 0.88 + Math.sin(t * 0.13) * 0.018;
    const cA = Math.cos(tiltA), sA = Math.sin(tiltA);

    // Wind sway: dual-frequency for organic feel
    const wind = Math.sin(t * 0.33) * 0.030 + Math.sin(t * 0.20 + 1.3) * 0.016;

    ctx.globalCompositeOperation = 'lighter';

    // ── Rosette layers: outer (flat) → inner (upright) ───────────────────
    // W ≈ 0.75·L  →  round oval blade (butter-lettuce key feature)
    // φ = elevation: 0 = horizontal, π/2 = fully upright
    const layers = [
      { n: 6, L:  96 * sc, W: 72 * sc, φ: 0.22, nV: 6, rot: 0            },  // Outer large round
      { n: 5, L:  68 * sc, W: 50 * sc, φ: 0.44, nV: 5, rot: Math.PI / 6 },  // Mid cupped
      { n: 5, L:  44 * sc, W: 32 * sc, φ: 0.68, nV: 5, rot: Math.PI / 5 },  // Inner upright
      { n: 4, L:  24 * sc, W: 17 * sc, φ: 0.95, nV: 4, rot: Math.PI / 8 },  // Core tightly folded
    ];

    // Ghost echo: two slightly offset copies at low alpha (wind trail)
    const ghosts = [{ off: 0.060, a: 0.06 }, { off: 0.028, a: 0.13 }];
    for (const { off, a } of ghosts) {
      for (const layer of layers) {
        for (let k = 0; k < layer.n; k++) {
          const θ = (k / layer.n) * Math.PI * 2 + layer.rot + wind + off;
          drawLeaf(θ, layer.φ, layer.L, layer.W, layer.nV, a, cA, sA, cx, cy, t);
        }
      }
    }

    // Main leaves
    for (const layer of layers) {
      for (let k = 0; k < layer.n; k++) {
        const θ = (k / layer.n) * Math.PI * 2 + layer.rot + wind;
        drawLeaf(θ, layer.φ, layer.L, layer.W, layer.nV, 1.0, cA, sA, cx, cy, t);
      }
    }

    // ── Pulsing center node ───────────────────────────────────────────────
    const [pcx, pcy] = proj(0, 0, 0, cx, cy, cA, sA);
    const cp = 0.55 + 0.45 * Math.sin(t * 2.8);
    const gr = sc * 18;
    ctx.globalCompositeOperation = 'lighter';
    const glow = ctx.createRadialGradient(pcx, pcy, 0, pcx, pcy, gr);
    glow.addColorStop(0,   `rgba(${G},${(0.55 * cp).toFixed(3)})`);
    glow.addColorStop(0.4, `rgba(${G},${(0.22 * cp).toFixed(3)})`);
    glow.addColorStop(1,   `rgba(${G},0)`);
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(pcx, pcy, gr, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    ctx.beginPath();
    ctx.arc(pcx, pcy, sc * 3.2, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${G},${(0.88 + 0.12 * cp).toFixed(3)})`;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(pcx, pcy, sc * 1.4, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(13,34,24,0.95)';
    ctx.fill();
  }

  // ── Resize ──────────────────────────────────────────────────────────────
  function resize() {
    const rect = canvas.getBoundingClientRect();
    dpr = clamp(window.devicePixelRatio || 1, 1, 2);
    w   = Math.max(1, Math.floor(rect.width));
    h   = Math.max(1, Math.floor(rect.height));
    canvas.width  = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize();

  if (prefersReduced) {
    draw(performance.now());
    return;
  }

  const animate = (now) => {
    draw(now);
    raf = requestAnimationFrame(animate);
  };
  raf = requestAnimationFrame(animate);

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(raf);
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      resize();
      raf = requestAnimationFrame(animate);
    }, 120);
  }, { passive: true });
})();
