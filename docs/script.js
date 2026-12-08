const grades = [
  "رابعة ابتدائي",
  "خامسة ابتدائي",
  "سادسة ابتدائي",
  "أولى إعدادي",
  "تانية إعدادي",
  "تالتة إعدادي",
  "أولى ثانوي"
];

const gradeIcons = ["📘", "📗", "📙", "🏛️", "📜", "🎓", "🏺"];

const homeGrades = document.getElementById("homeGrades");
const allGrades = document.getElementById("allGrades");

const allowedPages = [
  "home", "grades", "grade", "schedule",
  "resources", "tests", "honor", "boards",
  "certificates", "honors-gallery", "about", "contact"
];

// ضبط QR كود الموقع ليشير لرابط الصفحة الحالي الحقيقي تلقائياً
const siteQrImg = document.getElementById("siteQrImg");
if (siteQrImg) {
  const currentUrl = window.location.href.startsWith("http")
    ? window.location.href.split("#")[0]
    : "https://el-ameed.com";
  siteQrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(currentUrl)}`;
}

// فتح وغلق نافذة عرض الصورة منفردة
function openImageModal(src, caption) {
  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("modalImg");
  const modalCaption = document.getElementById("modalCaption");
  if (!modal || !modalImg) return;
  modalImg.src = src;
  if (modalCaption) modalCaption.textContent = caption || "";
  modal.classList.add("open");
}

function closeImageModal(event, forceClose = false) {
  const modal = document.getElementById("imageModal");
  if (!modal) return;
  if (forceClose || event.target === modal) {
    modal.classList.remove("open");
  }
}

function createGradeCards(container) {
  if (!container) return;
  container.innerHTML = grades.map((grade, index) => `
    <article class="grade-card" data-grade="${grade}" tabindex="0">
      <div class="grade-icon">${gradeIcons[index]}</div>
      <h3>${grade}</h3>
      <p>اضغط للدخول إلى الصف ←</p>
    </article>
  `).join("");

  container.querySelectorAll(".grade-card").forEach(card => {
    card.addEventListener("click", () => openGrade(card.dataset.grade));
    card.addEventListener("keydown", event => {
      if (event.key === "Enter") openGrade(card.dataset.grade);
    });
  });
}

createGradeCards(homeGrades);
createGradeCards(allGrades);

function showPage(pageId) {
  const cleanId = allowedPages.includes(pageId) ? pageId : "home";
  const pages = document.querySelectorAll(".page");
  pages.forEach(page => page.classList.remove("active"));

  const target = document.getElementById(cleanId);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav a").forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === `#${cleanId}`);
  });

  const mainNav = document.getElementById("mainNav");
  if (mainNav) mainNav.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (cleanId === "tests") {
    renderAchievements();
    renderTestsList();
  }
}

// ربط جميع روابط الصفحة التي تبدأ بـ # لضمان الانتقال الفوري حتى لو لم يتغير الـ hash
document.addEventListener("click", event => {
  const anchor = event.target.closest('a[href^="#"]');
  if (!anchor) return;
  const href = anchor.getAttribute("href");
  if (!href || href === "#") return;
  const pageId = href.slice(1);
  if (allowedPages.includes(pageId)) {
    event.preventDefault();
    if (window.location.hash !== `#${pageId}`) {
      window.location.hash = pageId;
    }
    showPage(pageId);
  }
});

function openGrade(gradeName) {
  const gradeTitle = document.getElementById("gradeTitle");
  if (gradeTitle) gradeTitle.textContent = gradeName;
  if (window.location.hash !== "#grade") {
    window.location.hash = "grade";
  }
  showPage("grade");
}

function handleNavigation() {
  const page = location.hash.replace("#", "") || "home";
  showPage(allowedPages.includes(page) ? page : "home");
}

window.addEventListener("hashchange", handleNavigation);
handleNavigation();

const backToGrades = document.getElementById("backToGrades");
if (backToGrades) {
  backToGrades.addEventListener("click", () => {
    if (window.location.hash !== "#grades") {
      window.location.hash = "grades";
    }
    showPage("grades");
  });
}

const menuToggle = document.getElementById("menuToggle");
if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    const mainNav = document.getElementById("mainNav");
    if (mainNav) mainNav.classList.toggle("open");
  });
}

// زر وضع التركيز
const focusModeBtn = document.getElementById("focusModeBtn");
const exitFocusBtn = document.getElementById("exitFocusBtn");
const siteHeader = document.getElementById("siteHeader");
const siteFooter = document.getElementById("siteFooter");
const floatingWhatsapp = document.getElementById("floatingWhatsapp");

if (focusModeBtn) {
  focusModeBtn.addEventListener("click", () => {
    if (siteHeader) siteHeader.style.display = "none";
    if (siteFooter) siteFooter.style.display = "none";
    if (floatingWhatsapp) floatingWhatsapp.style.display = "none";
    if (exitFocusBtn) exitFocusBtn.style.display = "block";
    alert("تم تفعيل وضع التركيز! سيتم إخفاء المشتتات لتستمتع بالمذاكرة والحل بهدوء.");
  });
}

if (exitFocusBtn) {
  exitFocusBtn.addEventListener("click", () => {
    if (siteHeader) siteHeader.style.display = "flex";
    if (siteFooter) siteFooter.style.display = "flex";
    if (floatingWhatsapp) floatingWhatsapp.style.display = "grid";
    if (exitFocusBtn) exitFocusBtn.style.display = "none";
  });
}

// إعدادات المظهر
const settingsPanel = document.getElementById("settingsPanel");
const settingsToggle = document.getElementById("settingsToggle");
const closeSettings = document.getElementById("closeSettings");

if (settingsToggle && settingsPanel) {
  settingsToggle.addEventListener("click", () => {
    settingsPanel.classList.toggle("open");
  });
}

if (closeSettings && settingsPanel) {
  closeSettings.addEventListener("click", () => {
    settingsPanel.classList.remove("open");
  });
}

function setTheme(theme) {
  document.body.dataset.theme = theme;
  localStorage.setItem("kingTheme", theme);
}

const savedTheme = localStorage.getItem("kingTheme") || "dark";
setTheme(savedTheme);

document.querySelectorAll("[data-theme]").forEach(button => {
  button.addEventListener("click", () => {
    setTheme(button.dataset.theme);
  });
});

// التحكم في حجم الخط
let fontSize = Number(localStorage.getItem("kingFontSize")) || 100;

function updateFontSize() {
  fontSize = Math.max(85, Math.min(125, fontSize));
  document.documentElement.style.fontSize = `${fontSize}%`;
  const fontSizeLabel = document.getElementById("fontSizeLabel");
  if (fontSizeLabel) fontSizeLabel.textContent = `${fontSize}%`;
  localStorage.setItem("kingFontSize", fontSize);
}

const increaseFont = document.getElementById("increaseFont");
const decreaseFont = document.getElementById("decreaseFont");

if (increaseFont) {
  increaseFont.addEventListener("click", () => {
    fontSize += 5;
    updateFontSize();
  });
}

if (decreaseFont) {
  decreaseFont.addEventListener("click", () => {
    fontSize -= 5;
    updateFontSize();
  });
}

updateFontSize();

const askAI = document.getElementById("askAI");
if (askAI) {
  askAI.addEventListener("click", () => {
    window.open("https://chatgpt.com/", "_blank", "noopener");
  });
}

const lessonSearch = document.getElementById("lessonSearch");
if (lessonSearch) {
  lessonSearch.addEventListener("input", event => {
    const searchText = event.target.value.trim().toLowerCase();
    document.querySelectorAll(".grade-content-grid .feature-card").forEach(card => {
      card.style.display = card.textContent.toLowerCase().includes(searchText)
        ? ""
        : "none";
    });
  });
}

// ==========================================
// امتحانات الترم الأول (15 سؤال: 13 اختر + 2 مقالي مع إملاء صوتي) + محاولة واحدة
// ==========================================

const historyTestsFirstSec = [
  {
    id: "term1_test1",
    title: "امتحان الترم الأول (1): الحضارة ومصادر دراستها (15 سؤالاً)",
    questions: [
      { type: "mcq", q: "1. أي من الآتي يعتبر مصدراً أولياً لدراسة التاريخ؟", options: ["الكتب التاريخية الحديثة", "النقوش والأوستراكا", "المقالات الصحفية", "الروايات الخيالية"], answer: 1 },
      { type: "mcq", q: "2. تعتمد كتابة التاريخ بشكل أساسي على:", options: ["الخيال الشعبي", "الحقائق والمصادر الموثقة", "التوقعات المستقبلية", "القصص غير العاقلة"], answer: 1 },
      { type: "mcq", q: "3. علم التاريخ يساعد الإنسان على:", options: ["نسيان الماضي تماماً", "فهم الحاضر واستشراف المستقبل", "الاهتمام بالمستقبل بلا خبرة", "تكرار أخطاء السابقين"], answer: 1 },
      { type: "mcq", q: "4. تقع مصر في قلب العالم القديم وتلتقي قارات:", options: ["أوروبا وإفريقيا وآسيا", "أمريكا وأستراليا", "أنتاركتيكا", "إفريقيا وحدها"], answer: 0 },
      { type: "mcq", q: "5. تميزت الحضارة المصرية القديمة بـ:", options: ["الاصالة والاستمرارية", "الترحال المستمر", "انعدام الآثار", "غياب القوانين"], answer: 0 },
      { type: "mcq", q: "6. من المصادر الثانوية لدراسة التاريخ:", options: ["البرديات", "النقوش البارزة", "كتابات الفلاسفة والمؤرخين", "المقابر والمعابد"], answer: 2 },
      { type: "mcq", q: "7. الأوستراكا تم استخدامها غالباً بواسطة:", options: ["الملوك للقرارات السياسية الكبرى", "الطبقات المتوسطة والفقيرة لكثرتها ورخص ثمنها", "الجيش فقط في الحروب", "التجار للأموال الخارجية"], answer: 1 },
      { type: "mcq", q: "8. أي العصور التالية يبدأ بفتح القسطنطينية؟", options: ["العصور القديمة", "العصور الوسطى", "العصور الحديثة", "التاريخ المعاصر"], answer: 2 },
      { type: "mcq", q: "9. العصور التاريخية التي ظهر فيها الإسلام وانتشرت الفتوحات هي:", options: ["العصور القديمة", "العصور الوسطى", "العصور الحديثة", "التاريخ المعاصر"], answer: 1 },
      { type: "mcq", q: "10. تهدف دراسة التاريخ إلى إظهار:", options: ["التعصب والعنصرية", "القدوة الصالحة من الشخصيات التاريخية", "نشر الأكاذيب", "تجاهل التراث"], answer: 1 },
      { type: "mcq", q: "11. من عوامل قيام الحضارات:", options: ["المناخ المعتدل والأنهار", "الصحاري القاحلة بلا ماء", "الحروب المستمرة", "العزلة التامة"], answer: 0 },
      { type: "mcq", q: "12. كتاب 'جغرافيا سترابو' يعتبر مصدراً:", options: ["أولياً أثرياً", "ثانوياً (فلسفي وتاريخي)", "حديثاً معاصراً", "خيالياً"], answer: 1 },
      { type: "mcq", q: "13. أي مما يلي يمثل حدثاً في التاريخ المعاصر؟", options: ["بناء الأهرامات", "الحرب العالمية الأولى والثانية", "فتح عمورية", "عصر الهكسوس"], answer: 1 },
      { type: "essay", q: "14. [مقالي - ترم أول] في ضوء دراستك، ما الفرق الأساسي بين المصادر الأولية والمصادر الثانوية؟" },
      { type: "essay", q: "15. [مقالي - ترم أول] برهن على صحة العبارة: 'لعب نهر النيل دوراً رئيسياً في قيام الحضارة المصرية القديمة'." }
    ]
  },
  {
    id: "term1_test2",
    title: "امتحان الترم الأول (2): الدولة القديمة والوسطى (15 سؤالاً)",
    questions: [
      { type: "mcq", q: "1. عصر الدولة القديمة يسمى تاريخياً بـ:", options: ["عصر بناء الأهرامات", "عصر الرخاء الاقتصادي", "عصر المجد الحربي", "العصر التأخري"], answer: 0 },
      { type: "mcq", q: "2. الهرم الأكبر تم بناءه في عهد الملك:", options: ["خفرع", "منقرع", "خوفو", "زوسر"], answer: 2 },
      { type: "mcq", q: "3. صاحب قناة سيزوستريس التاريخية في الدولة الوسطى:", options: ["سنوسرت الثالث", "أمنمحات الأول", "خوفو", "أحمس"], answer: 0 },
      { type: "mcq", q: "4. عصر الدولة الوسطى يُعرف تاريخياً بـ:", options: ["عصر بناء الأهرامات", "عصر الرخاء الاقتصادي", "عصر الاضمحلال", "العصر العتيق"], answer: 1 },
      { type: "mcq", q: "5. طرد الهكسوس من مصر كان على يد الملك البطل:", options: ["أحمس", "سقنن رع", "كامس", "رمسيس الثالث"], answer: 0 },
      { type: "mcq", q: "6. الهرم المدرج في سقارة شيده الملك:", options: ["زوسر", "خوفو", "سنفرو", "أوناس"], answer: 0 },
      { type: "mcq", q: "7. استطاع الملك سنوسرت الثالث تأمين حدود مصر الجنوبية بناء:", options: ["قلاع سمنة وقمة", "سور مجري العيون", "حصن بابليون", "خط بارليف"], answer: 0 },
      { type: "mcq", q: "8. أطلق المصريون القدماء على عصر الاضمحلال الأول اسم:", options: ["عصر العدالة", "عصر الضعف وعدم الاستقرار", "العصر الذهبي", "عصر النهضة"], answer: 1 },
      { type: "mcq", q: "9. من هو صاحب الإنجازات الاقتصادية في الدولة الوسطى وحفر إقليم الفاجوم؟", options: ["أمنمحات الثالث", "تحتمس الأول", "أحمس", "مينا"], answer: 0 },
      { type: "mcq", q: "10. تميزت فنون العمارة في الدولة القديمة بـ:", options: ["ضخامة البناء وقوة الهياكل", "الصغر والزخرفة البسيطة", "القصور الخشبية", "النقوش الحائطية البسيطة"], answer: 0 },
      { type: "mcq", q: "11. نظام الحكم السائد في مصر الفراعنة كان:", options: ["ديمقراطياً برلمانياً", "ملكياً مطلقاً مقدساً", "جمهوريًا اتحادياً", "قبلياً ششورياً"], answer: 1 },
      { type: "mcq", q: "12. الوزير في مصر القديمة كان يرأس:", options: ["الإدارة المركزية والقضاء", "الجيش المعادي فقط", "الرحلات التجارية الأجنبية", "الأسواق المحلية فقط"], answer: 0 },
      { type: "mcq", q: "13. عاصمة مصر في عصر الدولة القديمة كانت:", options: ["منف", "طيبة", "أخت آتون", "الإسكندرية"], answer: 0 },
      { type: "essay", q: "14. [مقالي - ترم أول] ما النتائج المترتبة على حفر قناة سيزوستريس في الدولة الوسطى؟" },
      { type: "essay", q: "15. [مقالي - ترم أول] ما هو دور الملك سنوسرت الثالث في توطيد سلطة المركزية بمصر؟" }
    ]
  }
];

function getStoredResults() {
  try {
    return JSON.parse(localStorage.getItem("kingTestResults")) || {};
  } catch (e) {
    return {};
  }
}

function saveTestResult(testId, score, total) {
  const results = getStoredResults();
  results[testId] = { score, total, date: new Date().toLocaleDateString("ar-EG") };
  localStorage.setItem("kingTestResults", JSON.stringify(results));
  renderAchievements();
}

function renderAchievements() {
  const resultsObj = getStoredResults();
  const results = Object.values(resultsObj);
  const statHighest = document.getElementById("statHighest");
  const statLatest = document.getElementById("statLatest");
  const statAverage = document.getElementById("statAverage");
  const statProgress = document.getElementById("statProgress");

  if (!statHighest) return;

  if (results.length === 0) {
    statHighest.textContent = "0 / 15";
    statLatest.textContent = "0 / 15";
    statAverage.textContent = "0%";
    statProgress.textContent = "🌱 ابدأ أول اختبار";
    return;
  }

  let maxScore = -1;
  let sumPercentages = 0;

  results.forEach(res => {
    const pct = (res.score / res.total) * 100;
    sumPercentages += pct;
    if (res.score >= maxScore) {
      maxScore = res.score;
    }
  });

  const latest = results[results.length - 1];
  const avg = Math.round(sumPercentages / results.length);

  statHighest.textContent = `${maxScore} / 15`;
  statLatest.textContent = `${latest.score} / 15`;
  statAverage.textContent = `${avg}%`;

  if (results.length >= 2) {
    const prev = results[results.length - 2];
    const prevPct = (prev.score / prev.total) * 100;
    const currPct = (latest.score / latest.total) * 100;
    if (currPct > prevPct) statProgress.textContent = "📈 في تطور مستمر";
    else if (currPct < prevPct) statProgress.textContent = "📉 يحتاج مراجعة";
    else statProgress.textContent = "⚖️ مستمر وثابت";
  } else {
    statProgress.textContent = "🌟 بداية ممتازة";
  }
}

function renderTestsList() {
  const testsListGrid = document.getElementById("testsListGrid");
  const testsContainer = document.getElementById("testsContainer");
  const activeTestContainer = document.getElementById("activeTestContainer");
  const storedResults = getStoredResults();

  if (!testsListGrid) return;

  testsContainer.style.display = "block";
  activeTestContainer.style.display = "none";

  testsListGrid.innerHTML = historyTestsFirstSec.map((test) => {
    const isDone = storedResults[test.id] !== undefined;
    return `
      <article class="grade-card" style="${isDone ? 'opacity: 0.8; border-color: #22c55e;' : ''}" ${isDone ? '' : `onclick="startTest('${test.id}')"`} tabindex="0">
        <div class="grade-icon">${isDone ? '✅' : '📜'}</div>
        <h3>${test.title}</h3>
        <p>${isDone ? `تم الحل مسبقاً (الدرجة: ${storedResults[test.id].score}/15)` : '15 سؤالاً (13 اختيار + 2 مقالي) | محاولة واحدة'}</p>
        ${isDone ? '<span style="display:inline-block; margin-top:10px; color:#22c55e; font-weight:bold; font-size:12px;">مستنفذ (محاولة واحدة فقط)</span>' : '<span style="display:inline-block; margin-top:10px; color:var(--primary); font-weight:bold; font-size:12px;">ابدأ الامتحان ←</span>'}
      </article>
    `;
  }).join("");
}

function startTest(testId) {
  const storedResults = getStoredResults();
  if (storedResults[testId]) {
    alert("لقد قمت بإتمام هذا الامتحان مسبقاً، ومحاولتك منتهية.");
    return;
  }

  const test = historyTestsFirstSec.find(t => t.id === testId);
  if (!test) return;

  const testsContainer = document.getElementById("testsContainer");
  const activeTestContainer = document.getElementById("activeTestContainer");
  const activeTestTitle = document.getElementById("activeTestTitle");
  const questionBox = document.getElementById("questionBox");

  testsContainer.style.display = "none";
  activeTestContainer.style.display = "block";
  activeTestTitle.textContent = test.title;

  let currentQIndex = 0;
  let userScore = 0;
  const userAnswers = [];

  function showQuestion() {
    if (currentQIndex >= test.questions.length) {
      let finalScore = userScore;
      test.questions.forEach((q, idx) => {
        if (q.type === 'essay') {
          const ansText = userAnswers[idx] || "";
          if (ansText.trim().length > 3) {
            finalScore++;
          }
        }
      });

      saveTestResult(test.id, finalScore, test.questions.length);
      questionBox.innerHTML = `
        <div style="text-align: center; padding: 30px;">
          <h2 style="color: var(--text); margin-bottom: 15px;">🎉 تم تسليم امتحان الترم الأول بنجاح!</h2>
          <p style="font-size: 18px; margin-bottom: 20px;">درجتك النهائية هي: <strong>${finalScore} من ${test.questions.length}</strong></p>
          <p style="color: var(--muted); margin-bottom: 25px;">تم تسجيل النتيجة في لوحة إنجازاتك الشخصية (محاولة واحدة فقط).</p>
          <button class="btn primary" onclick="renderTestsList()">العودة لقائمة الاختبارات</button>
        </div>
      `;
      return;
    }

    const q = test.questions[currentQIndex];

    if (q.type === 'mcq') {
      questionBox.innerHTML = `
        <div style="margin-bottom: 20px;">
          <span class="eyebrow">السؤال ${currentQIndex + 1} من ${test.questions.length} (اختيار من متعدد)</span>
          <h3 style="color: var(--text); font-size: 20px; margin: 10px 0 20px;">${q.q}</h3>
          <div style="display: grid; gap: 12px;" id="optionsList">
            ${q.options.map((opt, i) => `
              <button class="btn secondary" style="justify-content: flex-start; text-align: right; padding: 15px;" onclick="handleMCQAnswer(${i}, ${q.answer})">${opt}</button>
            `).join("")}
          </div>
        </div>
        <div style="display: flex; gap: 10px; margin-top: 20px;">
          <button class="btn secondary" onclick="readQuestion('${q.q}')">🔊 قراءة السؤال صوتياً</button>
        </div>
      `;
    } else {
      questionBox.innerHTML = `
        <div style="margin-bottom: 20px;">
          <span class="eyebrow">السؤال ${currentQIndex + 1} من ${test.questions.length} (سؤال مقالي)</span>
          <h3 style="color: var(--text); font-size: 20px; margin: 10px 0 20px;">${q.q}</h3>
          
          <div style="position: relative;">
            <textarea id="essayInput" rows="5" placeholder="اكتب إجابتك هنا أو استخدم الإملاء الصوتي..." style="width: 100%; padding: 15px; border-radius: 12px; border: 1px solid var(--border); background: var(--bg); color: var(--text); outline: none; margin-bottom: 15px;"></textarea>
            
            <button type="button" id="micBtn" class="btn secondary" onclick="startSpeechRecognition()" style="margin-bottom: 15px; display: inline-flex; align-items: center; gap: 8px;">
              🎙️ <span id="micStatus">تحدث للإملاء الصوتي</span>
            </button>
          </div>
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <button class="btn secondary" onclick="readQuestion('${q.q}')">🔊 قراءة السؤال</button>
          <button class="btn primary" onclick="handleEssayAnswer()">التالي ←</button>
        </div>
      `;
    }
  }

  window.handleMCQAnswer = function(selectedIndex, correctIndex) {
    const buttons = document.querySelectorAll("#optionsList button");
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === correctIndex) btn.style.background = "#22c55e", btn.style.color = "white";
      else if (idx === selectedIndex) btn.style.background = "#ef4444", btn.style.color = "white";
    });

    if (selectedIndex === correctIndex) {
      userScore++;
    }
    userAnswers[currentQIndex] = selectedIndex;

    setTimeout(() => {
      currentQIndex++;
      showQuestion();
    }, 1200);
  };

  window.handleEssayAnswer = function() {
    const textVal = document.getElementById("essayInput").value;
    userAnswers[currentQIndex] = textVal;
    currentQIndex++;
    showQuestion();
  };

  showQuestion();
}

function startSpeechRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("عذراً، متصفحك لا يدعم خاصية الإملاء الصوتي. يمكنك الكتابة يدويًا.");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "ar-EG";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  const micStatus = document.getElementById("micStatus");
  const essayInput = document.getElementById("essayInput");

  micStatus.textContent = "جاري الاستماع... تتحدث الآن 🔴";

  recognition.onresult = function(event) {
    const speechResult = event.results[0][0].transcript;
    essayInput.value += (essayInput.value ? " " : "") + speechResult;
    micStatus.textContent = "تحدث للإملاء الصوتي";
  };

  recognition.onerror = function(event) {
    console.error("خطأ في الإملاء الصوتي: ", event.error);
    micStatus.textContent = "حدث خطأ، حاول مرة أخرى";
  };

  recognition.onend = function() {
    micStatus.textContent = "تحدث للإملاء الصوتي";
  };

  recognition.start();
}

const backToTestsList = document.getElementById("backToTestsList");
if (backToTestsList) {
  backToTestsList.addEventListener("click", () => {
    renderTestsList();
  });
}

function readQuestion(questionText) {
  if (!("speechSynthesis" in window)) {
    alert("المتصفح لا يدعم قراءة النصوص الصوتية.");
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(questionText);
  utterance.lang = "ar-EG";
  utterance.rate = 0.9;
  utterance.pitch = 1;

  window.speechSynthesis.speak(utterance);
}