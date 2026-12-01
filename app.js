// 榮譽牆作品資料：新增作品時，可複製一筆資料並修改標題、作者、年份、分類、關鍵字與色彩。
// 分類請使用：視覺設計、品牌企劃、地方創生、影像敘事。
const works = [
  { title: "島嶼餐桌：澎湖的季節風味", author: "陳以安・林子晴", year: 2026, category: "地方創生", keywords: "地方創生 飲食 旅行 澎湖 包裝", word: "島嶼\n餐桌", colors: ["#668679", "#d3a478"], ink: "#fff4d9", award: "跨域共創獎" },
  { title: "山海有信：地方書信計畫", author: "黃品蓁", year: 2026, category: "品牌企劃", keywords: "品牌 旅行 書信 花蓮 地方", word: "山海\n有信", colors: ["#516e6b", "#94aaa0"], ink: "#f6e5bf", award: "年度精選" },
  { title: "廟埕裡的小日子", author: "許宥甯・張凱翔", year: 2026, category: "影像敘事", keywords: "影像 紀錄 廟宇 文化 台南 故事", word: "廟埕\n日子", colors: ["#9a5541", "#e5aa6c"], ink: "#fff0c9", award: "敘事影像獎" },
  { title: "日常採集：城市的植物圖鑑", author: "林珮瑜", year: 2025, category: "視覺設計", keywords: "植物 插畫 出版 城市 台北 生態", word: "日常\n採集", colors: ["#63734e", "#b1b186"], ink: "#faf0d6", award: "視覺設計獎" },
  { title: "老窗花新聲：街區品牌提案", author: "吳冠廷・李雨澄", year: 2025, category: "品牌企劃", keywords: "品牌 地方創生 建築 老屋 街區 台中", word: "窗花\n新聲", colors: ["#b57150", "#e3c399"], ink: "#fff1da", award: "品牌識別優選" },
  { title: "再見，市場：一段聲音散步", author: "周靜妤", year: 2025, category: "影像敘事", keywords: "影像 聲音 市場 故事 田野 台北", word: "聲音\n散步", colors: ["#4e6163", "#a4afb0"], ink: "#fff0cc", award: "敘事企劃優選" },
  { title: "好好生活所：社區共創地圖", author: "陳思妤・張允文", year: 2024, category: "地方創生", keywords: "地方創生 社區 參與 地圖 高雄 共創", word: "好好\n生活", colors: ["#e69c65", "#ead1a2"], ink: "#315340", award: "社會實踐獎" },
  { title: "字裡有光：台灣老招牌採集", author: "蔡宇恩", year: 2024, category: "視覺設計", keywords: "字體 平面設計 出版 招牌 文字 台灣", word: "字裡\n有光", colors: ["#454f77", "#8c91ac"], ink: "#f8e7c7", award: "年度精選" },
  { title: "旬味便當：產地到餐桌的提案", author: "林若晴・陳伯宇", year: 2023, category: "品牌企劃", keywords: "品牌 食物 食農 包裝 農業 產地", word: "旬味\n便當", colors: ["#798752", "#c8ad6d"], ink: "#ffefd0", award: "永續創意獎" },
  { title: "河流記得：淡水人的記憶採集", author: "江品萱", year: 2023, category: "影像敘事", keywords: "影像 紀錄 河流 淡水 記憶 文化", word: "河流\n記得", colors: ["#507c87", "#a4c0b7"], ink: "#f6e6bc", award: "年度精選" },
  { title: "陪你練習：一個友善共學品牌", author: "鄭予心", year: 2022, category: "品牌企劃", keywords: "品牌 共學 教育 兒童 陪伴", word: "陪你\n練習", colors: ["#bf795b", "#e9c69c"], ink: "#fff0da", award: "跨域共創獎" },
  { title: "海口日記：漁村的四季", author: "王珮綺・林家禾", year: 2022, category: "地方創生", keywords: "地方創生 海洋 漁村 影像 紀錄 台東", word: "海口\n日記", colors: ["#376c74", "#97b8a8"], ink: "#f8e9cc", award: "地方文化獎" }
];

const grid = document.querySelector("#works-grid");
const input = document.querySelector("#search-input");
const resultCount = document.querySelector("#result-count");
const empty = document.querySelector("#empty-state");
const totalCount = document.querySelector("#total-count");
let activeCategory = "全部";
totalCount.textContent = String(works.length).padStart(2, "0");

function renderWorks() {
  const query = input.value.trim().toLocaleLowerCase("zh-Hant");
  const matches = works.filter(work => {
    const matchesCategory = activeCategory === "全部" || work.category === activeCategory;
    const searchable = `${work.title} ${work.author} ${work.year} ${work.category} ${work.keywords} ${work.award}`.toLocaleLowerCase("zh-Hant");
    return matchesCategory && (!query || searchable.includes(query));
  }).sort((a, b) => b.year - a.year || a.title.localeCompare(b.title, "zh-Hant"));

  grid.innerHTML = matches.map((work, i) => {
    const safeWord = work.word.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
    const safeTitle = work.title.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
    const safeAuthor = work.author.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
    return `<article class="work-card"><div class="work-image" style="--c1:${work.colors[0]};--c2:${work.colors[1]};--word:${work.ink}"><span class="work-index">NO. ${String(i + 1).padStart(2, "0")}</span><span class="work-year">${work.year}</span><span class="work-word">${safeWord.replaceAll("\n", "<br>")}</span><span class="work-tag">${work.award}</span></div><div class="work-info"><div><h3>${safeTitle}</h3><p>${safeAuthor}　/　${work.category}</p></div><a href="mailto:hello@example.edu.tw?subject=${encodeURIComponent(`詢問作品：${work.title}`)}" aria-label="詢問作品：${safeTitle}">↗</a></div></article>`;
  }).join("");

  empty.hidden = matches.length !== 0;
  grid.hidden = matches.length === 0;
  resultCount.textContent = `SHOWING ${String(matches.length).padStart(2, "0")} / ${String(works.length).padStart(2, "0")} WORKS`;
}

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.filter;
    document.querySelectorAll(".filter").forEach(filter => {
      const selected = filter === button;
      filter.classList.toggle("active", selected);
      filter.setAttribute("aria-pressed", String(selected));
    });
    renderWorks();
  });
});
input.addEventListener("input", renderWorks);
document.querySelector("#clear-search").addEventListener("click", () => {
  input.value = "";
  activeCategory = "全部";
  document.querySelectorAll(".filter").forEach(filter => {
    const selected = filter.dataset.filter === "全部";
    filter.classList.toggle("active", selected);
    filter.setAttribute("aria-pressed", String(selected));
  });
  renderWorks();
  input.focus();
});
document.addEventListener("keydown", event => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    input.focus();
  }
  if (event.key === "Escape") input.blur();
});
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "關閉導覽選單" : "開啟導覽選單");
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
renderWorks();
