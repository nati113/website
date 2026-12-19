const APPS_DATA = [
  {
    id: "torflow",
    category: "barber",
    categoryLabel: "מספרות וברברשופ",
    name: "תור-פלו (TorFlow)",
    shortBrand: "ברבר-קלאב",
    subtitle: "אפליקציה מלאה לקביעת תורים במספרות ובברברשופ",
    description:
      "הלקוחות בוחרים ספר, סוג תספורת ושעה פנויה תוך שניות. כולל תזכורות אוטומטיות, מחירון מעודכן ומועדון לקוחות.",
    selectValue: "מספרה / ברברשופ (תור-פלו)",
    gradient: "linear-gradient(135deg, #0f172a, #334155)",
    accent: "#2563eb",
    softBg: "#e0ecff",
    badge: "פתוח עכשיו",
    ctaText: "קבע תור עכשיו",
    tags: ["בחירת ספר", "יומן 24/7", "תזכורות"],
    heroChipTop: { title: "תור חדש נקבע", sub: "עומר לוי · מחר 16:30" },
    heroChipBottom: { title: "דירוג 4.9", sub: "מבוסס על 240+ לקוחות" },
    services: [
      { title: "תספורת גבר + זקן", meta: "40 דק׳ · רועי כהן", price: "₪110" },
      { title: "תספורת קלאסית", meta: "30 דק׳ · דניאל לוי", price: "₪80" },
      { title: "עיצוב זקן במגבת חמה", meta: "20 דק׳ · כל הספרים", price: "₪50" },
    ],
    slots: ["14:00", "15:30", "16:30", "17:15", "18:00", "19:30"],
    selectedSlot: "16:30",
    features: [
      "בחירת ספר אישי וצפייה בשעות הפנויות שלו בזמן אמת",
      "תזכורת אוטומטית לפני התור למניעת ביטולים של הרגע האחרון",
      "מנוי חודשי ללקוחות קבועים וכרטיסיית הטבות",
      "גלריית תספורות וקישור ישיר ל-Instagram ו-Waze",
    ],
  },
  {
    id: "beautybook",
    category: "beauty",
    categoryLabel: "יופי ואסתטיקה",
    name: "ביוטי-בוק (BeautyBook)",
    shortBrand: "לונה ביוטי",
    subtitle: "ניהול תורים ותצוגת עבודות למכוני יופי וציפורניים",
    description:
      "מראה יוקרתי ונשי עם גלריית טיפולים, ניהול תורים לפי סוג טיפול, רשימת המתנה חכמה ושוברי מתנה דיגיטליים.",
    selectValue: "יופי ואסתטיקה (ביוטי-בוק)",
    gradient: "linear-gradient(135deg, #be185d, #ec4899)",
    accent: "#db2777",
    softBg: "#fce7f3",
    badge: "קליניקה פעילה",
    ctaText: "שרייני תור לטיפול",
    tags: ["גלריית עבודות", "מניקור/פדיקור", "שוברי מתנה"],
    heroChipTop: { title: "התפנה תור היום", sub: "18:00 · ג׳ל ומבנה אנטומי" },
    heroChipBottom: { title: "92% תפוסה", sub: "בזכות רשימת המתנה" },
    services: [
      { title: "לק ג׳ל + מבנה אנטומי", meta: "60 דק׳ · שירה אברהם", price: "₪150" },
      { title: "עיצוב והרמת גבות", meta: "45 דק׳ · נועה מזרחי", price: "₪220" },
      { title: "טיפול פנים קלאסי", meta: "75 דק׳ · חדר טיפולים 2", price: "₪320" },
    ],
    slots: ["10:00", "11:30", "13:00", "15:00", "17:00", "18:30"],
    selectedSlot: "13:00",
    features: [
      "גלריית תמונות לפני/אחרי לפי סוג טיפול",
      "רשימת המתנה שמודיעה ללקוחות אוטומטית כשמתפנה תור",
      "ניהול חבילות טיפולים, מילויים ומחיר משתנה לכל מטפלת",
      "טופס קבלה דיגיטלי ושוברי מתנה להזמנה מהירה",
    ],
  },
  {
    id: "fitpulse",
    category: "fitness",
    categoryLabel: "כושר ובריאות",
    name: "פיט-פולס (FitPulse)",
    shortBrand: "סטודיו פולס",
    subtitle: "אפליקציה לסטודיו כושר, פילאטיס ומאמנים אישיים",
    description:
      "מערכת שעות חיה לרישום לאימונים, מעקב כרטיסיות ומנויים, רשימת המתנה אוטומטית וצ׳ק-אין מהיר בכניסה לסטודיו.",
    selectValue: "כושר ואימונים (פיט-פולס)",
    gradient: "linear-gradient(135deg, #047857, #10b981)",
    accent: "#059669",
    softBg: "#d1fae5",
    badge: "3 מקומות פנויים",
    ctaText: "שמור מקום באימון",
    tags: ["לוח שיעורים", "ניהול מנויים", "רשימת המתנה"],
    heroChipTop: { title: "אימון פילאטיס מכשירים", sub: "עוד 2 מקומות · 19:00" },
    heroChipBottom: { title: "כרטיסייה פעילה", sub: "נותרו 6 אימונים החודש" },
    services: [
      { title: "אימון כוח פונקציונלי", meta: "18:00 · מאמן: איתי", price: "פתוח" },
      { title: "פילאטיס מכשירים", meta: "19:00 · מאמנת: מאיה", price: "2 נותרו" },
      { title: "אימון אישי 1 על 1", meta: "בתיאום אישי", price: "₪220" },
    ],
    slots: ["07:00", "08:30", "17:30", "18:30", "19:30", "20:30"],
    selectedSlot: "18:30",
    features: [
      "לוח שיעורים שבועי עם הרשמה וביטול בלחיצה אחת",
      "ניהול מנויים חודשיים, כרטיסיות ניקובים והקפאות",
      "קידום אוטומטי מרשימת ההמתנה ברגע שמישהו מבטל",
      "הודעות ועדכונים לכל המתאמנים במקרה של שינוי שעה",
    ],
  },
  {
    id: "bisorder",
    category: "food",
    categoryLabel: "אוכל ובתי קפה",
    name: "ביס-אורדר (BisOrder)",
    shortBrand: "קפה השדרה",
    subtitle: "תפריט דיגיטלי, הזמנה לאיסוף עצמי וכרטיסיית קפה",
    description:
      "הלקוחות מזמינים מראש בדרך לעבודה ואוספים בלי לעמוד בתור. כולל תפריט עשיר, תוספות וצבירת הטבות.",
    selectValue: "בית קפה / מסעדה (ביס-אורדר)",
    gradient: "linear-gradient(135deg, #b45309, #f59e0b)",
    accent: "#d97706",
    softBg: "#fef3c7",
    badge: "מוכן תוך 8 דק׳",
    ctaText: "הזמן לאיסוף עצמי",
    tags: ["תפריט חכם", "איסוף עצמי", "כרטיסיית קפה"],
    heroChipTop: { title: "הזמנה #42 מוכנה", sub: "קפוצ׳ינו + קרואסון שקדים" },
    heroChipBottom: { title: "כרטיסייה", sub: "קפה 7 מתוך 8 חינם" },
    services: [
      { title: "קפוצ׳ינו גדול (שיבולת)", meta: "איסוף תוך 5 דק׳", price: "₪19" },
      { title: "קרואסון חמאה / שקדים", meta: "נאפה הבוקר", price: "₪22" },
      { title: "כריך בריוש אבוקדו", meta: "בתוספת סלט קטן", price: "₪46" },
    ],
    slots: ["מיידי", "08:30", "09:00", "09:30", "10:00", "10:30"],
    selectedSlot: "09:00",
    features: [
      "תפריט דיגיטלי מהיר לפי קטגוריות ותגיות אלרגנים",
      "הזמנה לאיסוף עצמי עם בחירת שעת הגעה",
      "כרטיסיית קפה דיגיטלית לצבירת הטבות ללא צורך בכרטיס נייר",
      "אפשרות להוספת מבצעי בוקר, קומבו ו-WhatsApp לעסק",
    ],
  },
  {
    id: "cliniclight",
    category: "services",
    categoryLabel: "קליניקות וטיפולים",
    name: "קליניק-לייט (ClinicLight)",
    shortBrand: "קליניקת שקט",
    subtitle: "תיאום פגישות וטפסים דיגיטליים למטפלים ויועצים",
    description:
      "פתרון רגוע, מקצועי ומסודר לתיאום פגישות, מילוי שאלון קבלה לפני ההגעה ושליחת הוראות הגעה מסודרות.",
    selectValue: "קליניקה ומטפלים (קליניק-לייט)",
    gradient: "linear-gradient(135deg, #0e7490, #06b6d4)",
    accent: "#0891b2",
    softBg: "#cffafe",
    badge: "קליניקה מאושרת",
    ctaText: "קבע פגישת היכרות",
    tags: ["שאלון דיגיטלי", "ניהול יומן", "הוראות הגעה"],
    heroChipTop: { title: "טופס הצהרה התקבל", sub: "מוכן לפגישה של 11:00" },
    heroChipBottom: { title: "תזכורת נשלחה", sub: "24 שעות לפני המועד" },
    services: [
      { title: "פגישת אבחון ראשונית", meta: "50 דק׳ · פרונטלי / אונליין", price: "₪280" },
      { title: "טיפול המשך אישי", meta: "45 דק׳", price: "₪240" },
      { title: "סדרת 5 מפגשים", meta: "הנחה למנוי", price: "₪1,050" },
    ],
    slots: ["09:30", "11:00", "12:30", "16:00", "17:30", "19:00"],
    selectedSlot: "11:00",
    features: [
      "מילוי טופס קבלה והצהרת בריאות עוד לפני ההגעה",
      "בחירה בין פגישה בקליניקה לשיחה מקוונת",
      "תזכורות ברורות עם כתובת וניווט מהיר ל-Waze",
      "תצוגת תעודות, המלצות והסמכות לבניית אמון מיידי",
    ],
  },
  {
    id: "servicemate",
    category: "services",
    categoryLabel: "בעלי מקצוע ושירותים",
    name: "סרוויס-מייט (ServiceMate)",
    shortBrand: "פרו-פיקס",
    subtitle: "קטלוג שירותים, מחירון והזמנת עבודה מהירה",
    description:
      "מותאם לחשמלאים, אינסטלטורים, דיטיילינג לרכב, צלמים ועסקי שירות — מאפשר ללקוח להבין מיד את השירות ולהזמין.",
    selectValue: "שירותים ובעלי מקצוע (סרוויס-מייט)",
    gradient: "linear-gradient(135deg, #4338ca, #6366f1)",
    accent: "#4f46e5",
    softBg: "#e0e7ff",
    badge: "זמינות מהירה",
    ctaText: "קבל הצעת מחיר",
    tags: ["קטלוג שירותים", "הצעת מחיר", "המלצות"],
    heroChipTop: { title: "פנייה חדשה התקבלה", sub: "דיטיילינג פנימי · רכב פרטי" },
    heroChipBottom: { title: "מענה ממוצע", sub: "פחות מ-15 דקות" },
    services: [
      { title: "ניקוי פנימי יסודי לרכב", meta: "עד הבית · שעתיים", price: "₪390" },
      { title: "פוליש וציפוי ננו", meta: "חבילת פרימיום", price: "₪850" },
      { title: "ייעוץ והצעת מחיר", meta: "ללא עלות", price: "חינם" },
    ],
    slots: ["היום", "מחר 09:00", "מחר 13:00", "רביעי", "חמישי", "שישי"],
    selectedSlot: "מחר 09:00",
    features: [
      "קטלוג שירותים מסודר עם טווחי מחירים שקופים",
      "שליחת בקשה להצעת מחיר ישירות ל-WhatsApp",
      "גלריית פרויקטים שבוצעו וביקורות מאומתות של לקוחות",
      "אזורי שירות וזמינות ברורה בלחיצה אחת",
    ],
  },
];

// Helpers
const appsGrid = document.getElementById("appsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const heroSwitchButtons = document.querySelectorAll("[data-hero-demo]");
const heroPhoneScreen = document.getElementById("heroPhoneScreen");
const heroChipTopTitle = document.getElementById("heroChipTopTitle");
const heroChipTopSub = document.getElementById("heroChipTopSub");
const heroChipBottomTitle = document.getElementById("heroChipBottomTitle");
const heroChipBottomSub = document.getElementById("heroChipBottomSub");
const demoModal = document.getElementById("demoModal");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");
const businessTypeSelect = document.getElementById("businessType");
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const currentYearEl = document.getElementById("currentYear");

if (currentYearEl) {
  currentYearEl.textContent = new Date().getFullYear();
}

function buildPhoneScreenMarkup(app, interactive = false) {
  const servicesHtml = app.services
    .map(
      (s) => `
      <div class="demo-service-row">
        <div>
          <strong>${s.title}</strong>
          <small>${s.meta}</small>
        </div>
        <span class="demo-price" style="color:${app.accent}">${s.price}</span>
      </div>`
    )
    .join("");

  const slotsHtml = app.slots
    .map((slot) => {
      const isSelected = slot === app.selectedSlot;
      return `
        <button
          type="button"
          class="demo-slot ${isSelected ? "selected" : ""}"
          data-slot="${slot}"
          style="${isSelected ? `background:${app.accent}` : ""}"
          ${interactive ? "" : "tabindex='-1'"}
        >
          ${slot}
        </button>`;
    })
    .join("");

  return `
    <div class="demo-phone-header" style="background:${app.gradient}">
      <div class="demo-phone-header-top">
        <span class="demo-brand-name">${app.shortBrand}</span>
        <span class="demo-badge">${app.badge}</span>
      </div>
      <div class="demo-phone-sub">${app.categoryLabel}</div>
    </div>
    <div class="demo-phone-body">
      <p class="demo-section-label">שירותים פופולריים</p>
      ${servicesHtml}
      <p class="demo-section-label">בחר שעה פנויה</p>
      <div class="demo-slots" data-accent="${app.accent}">
        ${slotsHtml}
      </div>
      <div class="demo-cta-bar" style="background:${app.accent}">${app.ctaText}</div>
    </div>
  `;
}

function attachSlotInteractions(container, accent) {
  const slotButtons = container.querySelectorAll(".demo-slot");
  slotButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      slotButtons.forEach((other) => {
        other.classList.remove("selected");
        other.style.background = "";
      });
      btn.classList.add("selected");
      btn.style.background = accent;
    });
  });
}

// Hero Switcher
const HERO_DEMO_MAP = {
  barber: "torflow",
  beauty: "beautybook",
  fitness: "fitpulse",
};

function renderHeroDemo(key) {
  const appId = HERO_DEMO_MAP[key] || "torflow";
  const app = APPS_DATA.find((item) => item.id === appId);
  if (!app) return;

  heroPhoneScreen.innerHTML = buildPhoneScreenMarkup(app, true);
  attachSlotInteractions(heroPhoneScreen, app.accent);
  heroChipTopTitle.textContent = app.heroChipTop.title;
  heroChipTopSub.textContent = app.heroChipTop.sub;
  heroChipBottomTitle.textContent = app.heroChipBottom.title;
  heroChipBottomSub.textContent = app.heroChipBottom.sub;
}

heroSwitchButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    heroSwitchButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderHeroDemo(btn.dataset.heroDemo);
  });
});

// Apps Showcase Cards
function renderAppsGrid(filter = "all") {
  const filtered =
    filter === "all"
      ? APPS_DATA
      : APPS_DATA.filter((app) => app.category === filter);

  appsGrid.innerHTML = filtered
    .map(
      (app) => `
      <article class="app-card">
        <div class="card-preview" style="background:${app.softBg}">
          <div class="mini-phone" aria-hidden="true">
            <div class="mini-phone-screen">
              <div class="mini-top">
                <span class="mini-title">${app.shortBrand}</span>
                <span class="mini-pill" style="background:${app.accent}">${app.badge}</span>
              </div>
              <div class="mini-list">
                ${app.services
                  .slice(0, 2)
                  .map(
                    (s) => `
                  <div class="mini-row">
                    <span>${s.title}</span>
                    <span>${s.price}</span>
                  </div>`
                  )
                  .join("")}
              </div>
              <div class="mini-btn" style="background:${app.accent}">${app.ctaText}</div>
            </div>
          </div>
        </div>

        <div class="card-body">
          <div class="card-meta">
            <span class="card-category">${app.categoryLabel}</span>
          </div>
          <h3>${app.name}</h3>
          <p>${app.description}</p>
          <div class="card-tags">
            ${app.tags.map((t) => `<span>${t}</span>`).join("")}
          </div>
          <div class="card-actions">
            <button type="button" class="btn btn-primary" data-open-demo="${app.id}">
              תצוגת דמו
            </button>
            <button type="button" class="btn btn-secondary" data-select-app="${app.id}">
              רוצה כזו
            </button>
          </div>
        </div>
      </article>`
    )
    .join("");

  appsGrid.querySelectorAll("[data-open-demo]").forEach((btn) => {
    btn.addEventListener("click", () => openDemoModal(btn.dataset.openDemo));
  });

  appsGrid.querySelectorAll("[data-select-app]").forEach((btn) => {
    btn.addEventListener("click", () => chooseAppAndScroll(btn.dataset.selectApp));
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderAppsGrid(btn.dataset.filter);
  });
});

// Modal
function openDemoModal(appId) {
  const app = APPS_DATA.find((item) => item.id === appId);
  if (!app) return;

  modalBody.innerHTML = `
    <div class="modal-grid">
      <div class="modal-info">
        <span class="modal-badge" style="background:${app.accent}">${app.categoryLabel}</span>
        <h3 id="modalTitle">${app.name}</h3>
        <p>${app.description}</p>
        <ul class="modal-features">
          ${app.features.map((f) => `<li><span>✓</span> ${f}</li>`).join("")}
        </ul>
        <button type="button" class="btn btn-primary btn-lg" id="modalChooseBtn">
          אני רוצה אפליקציה בסגנון הזה
        </button>
      </div>

      <div class="modal-phone-wrap">
        <div class="phone-frame">
          <div class="phone-notch" aria-hidden="true"></div>
          <div class="phone-screen" id="modalPhoneScreen">
            ${buildPhoneScreenMarkup(app, true)}
          </div>
        </div>
      </div>
    </div>
  `;

  const modalPhoneScreen = document.getElementById("modalPhoneScreen");
  attachSlotInteractions(modalPhoneScreen, app.accent);

  const modalChooseBtn = document.getElementById("modalChooseBtn");
  modalChooseBtn.addEventListener("click", () => {
    closeDemoModal();
    chooseAppAndScroll(app.id);
  });

  demoModal.hidden = false;
  demoModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeDemoModal() {
  demoModal.hidden = true;
  demoModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeDemoModal);
demoModal.addEventListener("click", (e) => {
  if (e.target === demoModal) {
    closeDemoModal();
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !demoModal.hidden) {
    closeDemoModal();
  }
});

function chooseAppAndScroll(appId) {
  const app = APPS_DATA.find((item) => item.id === appId);
  if (app && businessTypeSelect) {
    businessTypeSelect.value = app.selectValue;
  }
  const contactEl = document.getElementById("contact");
  if (contactEl) {
    contactEl.scrollIntoView({ behavior: "smooth" });
  }
  setTimeout(() => {
    document.getElementById("fullName")?.focus();
  }, 450);
}

// FAQ Accordion
document.querySelectorAll(".faq-question").forEach((btn) => {
  btn.addEventListener("click", () => {
    const isExpanded = btn.getAttribute("aria-expanded") === "true";
    const answer = btn.nextElementSibling;
    btn.setAttribute("aria-expanded", String(!isExpanded));
    answer.hidden = isExpanded;
  });
});

// Mobile Menu
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  mobileMenu.hidden = isOpen;
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    mobileMenu.hidden = true;
  });
});

// Contact Form
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const fullName = document.getElementById("fullName").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const businessType = businessTypeSelect.value;

  formNote.className = "form-note";

  if (!fullName || !phone) {
    formNote.classList.add("error");
    formNote.textContent = "נא למלא שם מלא ומספר טלפון כדי שנוכל לחזור אליך.";
    return;
  }

  formNote.classList.add("success");
  formNote.textContent = `תודה ${fullName}! קיבלנו את הפנייה עבור "${businessType}". (טופס דמו — ניתן לחבר ל-WhatsApp או Formspree בלחיצה).`;
  contactForm.reset();
});

// Initial render
renderHeroDemo("barber");
renderAppsGrid("all");
