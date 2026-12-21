/* ==========================================================
   Sriram D — Interactive Portfolio Script
   Zero external dependencies · Static-host friendly
   ========================================================== */

// 1) Role Flip-Pad Data
const ROLES = [
  { title: "ML & Analytics Dev", sub: "Ex-Factorized Tech · Anomaly Ensemble" },
  { title: "Python Developer", sub: "FastAPI · XGBoost · Automation" },
  { title: "SQL & DB Builder", sub: "MySQL · MongoDB · Cassandra" },
  { title: "BI & Finance Analyst", sub: "Tableau · Excel · Finlatics" }
];

// 2) Four Architectural Door Rooms (with Sriram's real projects)
const DOOR_ROOMS = {
  ml: {
    eyebrow: "Room 01 · Predictive ML",
    title: "Predictive ML & Smart Apps",
    lead: "Production-style machine learning pipelines, anomaly ensembles, explainable risk scoring, and full-stack AI web applications.",
    accent: "#4b699e",
    sub: "XGBoost · Isolation Forest · Groq LLM",
    desc: "Predicting failures and surfacing production anomalies before they happen.",
    bullets: [
      "Smart Manufacturing Analytics Platform (OEE & RBAC)",
      "3-algorithm anomaly ensemble (Z-Score + IQR + Isolation Forest)",
      "GUARDIAN XGBoost failure predictor (95%+ confidence)",
      "Telco Customer Churn Prediction ML pipeline",
      "SHAP explainability & automated PDF reporting"
    ],
    projects: [
      {
        name: "Smart Manufacturing Analytics Platform (Internship)",
        desc: "Full-stack AI-powered web app (React, FastAPI, MySQL) built at Factorized Technology Solutions with real-time OEE monitoring, role-based access, PDF report generation, CSV exports, and a 3-algorithm anomaly detection ensemble.",
        tech: ["React", "FastAPI", "MySQL", "Isolation Forest"]
      },
      {
        name: "GUARDIAN — Smart Maintenance System",
        desc: "End-to-end ML pipeline predicting industrial machine failures with 95%+ confidence using XGBoost, handling 99:1 class imbalance via scale_pos_weight tuning. Deployed with real-time risk scoring, SHAP explainability, fleet dashboard, and PDF report generation.",
        tech: ["Python", "XGBoost", "Streamlit", "SHAP"],
        url: "https://github.com/Sriii27/Guardian"
      },
      {
        name: "Telco Customer Churn Prediction",
        desc: "Machine learning project predicting telecom customer churn based on demographic details, account information, and usage behavior to surface at-risk subscribers and retention insights.",
        tech: ["Python", "Pandas", "Machine Learning", "EDA"],
        url: "https://github.com/Sriii27/telco-churn-prediction-ml-project-"
      }
    ]
  },
  agentic: {
    eyebrow: "Room 02 · Agentic AI & LLMs",
    title: "Agentic AI & LLM Systems",
    lead: "Multi-role agentic workflows, Model Context Protocol (MCP) tool integrations, and LLM-powered natural language analytics interfaces.",
    accent: "#8c6479",
    sub: "MCP · Groq LLM · Multi-Role Workflows",
    desc: "Building AI systems that reason over rules, data, and live tool calls.",
    bullets: [
      "Guardian — Care Mediator (Hospital, Patient & Insurer views)",
      "Shared case record with CGHS-style rate checks",
      "Automated policy rule verification via MCP tools",
      "VERA — natural language production chat assistant",
      "Powered by Groq LLM over live manufacturing data"
    ],
    projects: [
      {
        name: "Guardian — Care Mediator (Agentic AI Hackathon)",
        desc: "Healthcare insurance mediator platform uniting role-scoped views for Hospitals, Patients, and Insurers over a single shared case record, featuring CGHS-style rate checks, policy rule verification, and MCP agent tools.",
        tech: ["TypeScript", "Agentic AI", "MCP", "Healthcare"],
        url: "https://github.com/Sriii27/care-mediator-platform"
      },
      {
        name: "VERA — AI Production Chat Assistant",
        desc: "LLM-powered assistant built with Groq LLM inside the Smart Manufacturing Analytics Platform at Factorized Technology Solutions, enabling natural language queries over live production data.",
        tech: ["Groq LLM", "FastAPI", "React", "MySQL"]
      }
    ]
  },
  data: {
    eyebrow: "Room 03 · DB & NLP",
    title: "Databases & Text Pipelines",
    lead: "Relational and NoSQL data modeling, cloud database starters, and unstructured text preprocessing workflows.",
    accent: "#8b9e7e",
    sub: "MySQL · MongoDB · Cassandra · NLP",
    desc: "Connecting structured warehouses, document stores, and unstructured text.",
    bullets: [
      "MongoDB & Cassandra NoSQL schema modeling",
      "Python–MySQL relational connectors & queries",
      "AWS database starter integrations",
      "Text preprocessing & tokenization workflows",
      "Sentiment analysis & spam detection pipelines"
    ],
    projects: [
      {
        name: "Databases & Text Pipelines",
        desc: "Hands-on labs covering MongoDB and Cassandra NoSQL modeling, Python–MySQL & AWS database starters, and unstructured text preprocessing for sentiment analysis and spam detection.",
        tech: ["MongoDB", "Cassandra", "MySQL", "AWS", "NLP"]
      }
    ]
  },
  finance: {
    eyebrow: "Room 04 · Analytics & Finance",
    title: "Analytics, Viz & Finance",
    lead: "Exploratory regression modeling, spreadsheet analytics, dashboard storytelling, and Finlatics equity & investment banking training.",
    accent: "#c57247",
    sub: "Regression · Excel · Tableau · Finlatics",
    desc: "Translating statistical findings into clear financial and business narratives.",
    bullets: [
      "Insurance Charges Regression (R² & MSE evaluation)",
      "British Airways Data Science & Deloitte Data Analytics sims",
      "Finlatics Equity Markets & Investment Banking (83.33 rating)",
      "Founder's Letter of Recommendation (Finlatics)",
      "Data Analytics Using MS Excel — Amrita CIR certified"
    ],
    projects: [
      {
        name: "Insurance Charges Prediction",
        desc: "Built a regression model to predict insurance charges using age, BMI, and smoking status, evaluated with R² score and MSE. Paired with exploratory data analysis and visualization using Pandas and Excel.",
        tech: ["Python", "Pandas", "Excel", "Regression"]
      },
      {
        name: "Finlatics Equity Markets & Investment Banking (LOR)",
        desc: "Completed both Experience Programs (Nov 2025 – Feb 2026) with an 83.33 FM Project Rating across Porter's 5 Forces (81.82), Portfolio Restructuring (86.36), and Fund Positioning (81.82), plus a Founder's Letter of Recommendation.",
        tech: ["Equity Markets", "Valuation", "Portfolio Strategy", "LOR"],
        url: "assets/certificates/finlatics-project-report.pdf",
        linkLabel: "View Report PDF ↗"
      },
      {
        name: "British Airways, Deloitte & EY Job Simulations",
        desc: "Forage simulations covering lounge eligibility & customer buying behaviour modeling (British Airways), data analysis & forensic technology (Deloitte), and technology risk analysis (EY).",
        tech: ["Data Science", "Data Analytics", "Tech Risk", "Forage"],
        url: "assets/certificates/british-airways-data-science.pdf",
        linkLabel: "View BA PDF ↗"
      }
    ]
  }
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

// ==========================================================
// Live IST Clock
// ==========================================================
function updateClock() {
  const now = new Date();
  const timeEl = document.getElementById("local-time");
  const dateEl = document.getElementById("local-date");
  const footEl = document.getElementById("footer-time");
  try {
    const t = now.toLocaleTimeString("en-US", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      minute: "2-digit",
      hour12: true
    }).toLowerCase().replace(" ", "");
    const d = now.toLocaleDateString("en-GB", {
      timeZone: "Asia/Kolkata",
      day: "numeric",
      month: "long",
      year: "numeric"
    });
    if (timeEl) timeEl.textContent = t;
    if (dateEl) dateEl.textContent = d;
    if (footEl) footEl.textContent = `Local time ${t} · IST`;
  } catch {
    if (timeEl) timeEl.textContent = now.toTimeString().slice(0, 5);
  }
}
updateClock();
setInterval(updateClock, 30000);

// ==========================================================
// Header Scroll State + Mobile Nav + Back-to-Top
// ==========================================================
const header = document.getElementById("site-header");
const fabTop = document.getElementById("fab-top");
const navLinksAll = document.querySelectorAll(".hdr__nav a");

function onScrollUI() {
  const y = window.scrollY;
  if (header) header.classList.toggle("stuck", y > 24);
  if (fabTop) fabTop.classList.toggle("is-visible", y > 480);

  // Highlight active nav link
  let current = "home";
  ["home", "works", "about", "skills", "contact-footer"].forEach((id) => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= 200) {
      current = id;
    }
  });
  navLinksAll.forEach((a) => {
    a.classList.toggle("is-active", a.dataset.nav === current);
  });
}
window.addEventListener("scroll", onScrollUI, { passive: true });
onScrollUI();

if (fabTop) {
  fabTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

const navToggle = document.querySelector(".nav-toggle");
const primaryNav = document.getElementById("primary-nav");
if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => {
    const open = primaryNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ==========================================================
// Pull-Cord Physics Dark/Light Mode Switch
// ==========================================================
const cordBtn = document.getElementById("cord-toggle");
const cordLine = document.getElementById("cord-line");
const cordKnob = document.getElementById("cord-knob");

function toggleTheme() {
  const root = document.documentElement;
  const next = root.getAttribute("data-mode") === "dark" ? "light" : "dark";
  root.setAttribute("data-mode", next);
  try { localStorage.setItem("sriram_theme", next); } catch {}
}

try {
  const saved = localStorage.getItem("sriram_theme");
  if (saved === "light" || saved === "dark") {
    document.documentElement.setAttribute("data-mode", saved);
  }
} catch {}

if (cordBtn && cordLine && cordKnob) {
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let pullX = 0;
  let pullY = 0;
  let velX = 0;
  let velY = 0;
  let animId = null;

  function renderCord() {
    const endX = 40 + pullX;
    const endY = 132 + pullY;
    const ctrlX = 40 + pullX * 0.45;
    const ctrlY = 66 + pullY * 0.35;
    cordLine.setAttribute("d", `M 40 3 Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`);
    const tilt = (-pullX * 0.45).toFixed(1);
    cordKnob.setAttribute("transform", `translate(${endX.toFixed(1)}, ${endY.toFixed(1)}) rotate(${tilt})`);
  }

  function springBack() {
    const k = 0.16;
    const d = 0.76;
    velX = (velX - pullX * k) * d;
    velY = (velY - pullY * k) * d;
    pullX += velX;
    pullY += velY;
    renderCord();
    if (Math.abs(pullX) > 0.25 || Math.abs(pullY) > 0.25 || Math.abs(velX) > 0.2 || Math.abs(velY) > 0.2) {
      animId = requestAnimationFrame(springBack);
    } else {
      pullX = 0;
      pullY = 0;
      velX = 0;
      velY = 0;
      renderCord();
      animId = null;
    }
  }

  cordBtn.addEventListener("pointerdown", (e) => {
    dragging = true;
    if (animId) { cancelAnimationFrame(animId); animId = null; }
    startX = e.clientX;
    startY = e.clientY;
    cordBtn.setPointerCapture(e.pointerId);
  });

  cordBtn.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    pullX = Math.max(-28, Math.min(28, (e.clientX - startX) * 0.65));
    pullY = Math.max(0, Math.min(48, (e.clientY - startY) * 0.75));
    renderCord();
  });

  function releaseCord() {
    if (!dragging) return;
    dragging = false;
    toggleTheme();
    if (pullY < 8) {
      // Quick click bounce
      pullY = 26;
    }
    springBack();
  }

  cordBtn.addEventListener("pointerup", releaseCord);
  cordBtn.addEventListener("pointercancel", releaseCord);
}

// ==========================================================
// Signature Spiral Flip-Pad Role Switcher
// ==========================================================
const flippad = document.getElementById("flippad");
const flipSheet = document.getElementById("flippad-sheet");
const flipRole = document.getElementById("flippad-role");
const flipSub = document.getElementById("flippad-sub");
const flipCount = document.getElementById("flippad-count");
let roleIdx = 0;
let flipTimer = null;

function advanceRole() {
  if (!flipSheet) return;
  flipSheet.classList.add("is-flipping");
  setTimeout(() => {
    roleIdx = (roleIdx + 1) % ROLES.length;
    const item = ROLES[roleIdx];
    flipRole.textContent = item.title;
    flipSub.textContent = item.sub;
    flipCount.textContent = `${String(roleIdx + 1).padStart(2, "0")} / ${String(ROLES.length).padStart(2, "0")}`;
    flipSheet.classList.remove("is-flipping");
  }, 190);
}

function restartFlipTimer() {
  clearInterval(flipTimer);
  flipTimer = setInterval(advanceRole, 3400);
}

if (flippad) {
  flippad.addEventListener("click", () => {
    advanceRole();
    restartFlipTimer();
  });
  restartFlipTimer();
}

// ==========================================================
// Four Doors Hover Reveal, Cursor Pill & Room Modal
// ==========================================================
const doorsRow = document.getElementById("doors-row");
const doorFrames = document.querySelectorAll(".door-frame");
const doorPreview = document.getElementById("door-preview");
const dpSub = document.getElementById("dp-sub");
const dpTitle = document.getElementById("dp-title");
const dpDesc = document.getElementById("dp-desc");
const dpList = document.getElementById("dp-list");
const cursorPill = document.getElementById("cursor-pill");

doorFrames.forEach((door, index) => {
  const key = door.dataset.door;
  const info = DOOR_ROOMS[key];

  door.addEventListener("mouseenter", () => {
    if (!info) return;
    doorsRow.classList.add("has-hover");
    door.classList.add("is-hovered");

    dpSub.textContent = info.sub;
    dpTitle.textContent = info.title;
    dpDesc.textContent = info.desc;
    dpList.innerHTML = info.bullets
      .map((b) => `<li><span class="dp-check">✓</span><span>${escapeHtml(b)}</span></li>`)
      .join("");

    doorPreview.classList.remove("align-left", "align-right");
    doorPreview.classList.add(index < 2 ? "align-right" : "align-left");
    doorPreview.classList.add("is-visible");
    if (cursorPill) cursorPill.classList.add("is-visible");
  });

  door.addEventListener("mousemove", (e) => {
    if (cursorPill) {
      cursorPill.style.left = `${e.clientX}px`;
      cursorPill.style.top = `${e.clientY}px`;
    }
  });

  door.addEventListener("mouseleave", () => {
    doorsRow.classList.remove("has-hover");
    door.classList.remove("is-hovered");
    doorPreview.classList.remove("is-visible");
    if (cursorPill) cursorPill.classList.remove("is-visible");
  });

  door.addEventListener("click", () => enterDoor(key, door));
});

const DOOR_ORDER = ["ml", "agentic", "data", "finance"];
const doorPortal = document.getElementById("door-portal");
const nextRoomBtn = document.getElementById("next-room-btn");
let currentRoomKey = "ml";
let enteringDoor = false;

function enterDoor(key, doorEl) {
  if (enteringDoor) return;
  const info = DOOR_ROOMS[key];
  if (!info) return;

  // Skip zoom animation for reduced-motion users
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !doorEl || !doorPortal) {
    openRoom(key);
    return;
  }

  enteringDoor = true;
  if (cursorPill) cursorPill.classList.remove("is-visible");
  doorPreview.classList.remove("is-visible");

  // 1) Swing the clicked door wide open and flood out warm light
  doorsRow.classList.add("is-entering");
  doorEl.classList.add("is-entering");

  const r = doorEl.getBoundingClientRect();
  const originX = `${((r.left + r.width * 0.5) / window.innerWidth) * 100}%`;
  const originY = `${((r.top + r.height * 0.45) / window.innerHeight) * 100}%`;
  doorPortal.style.transformOrigin = `${originX} ${originY}`;
  doorPortal.style.setProperty("--portal-accent", info.accent);

  // 2) Zoom into the glowing doorway
  setTimeout(() => {
    doorPortal.classList.add("is-active");
  }, 190);

  // 3) Reveal the full-screen room inside
  setTimeout(() => {
    openRoom(key);
    doorPortal.classList.remove("is-active");
    doorEl.classList.remove("is-entering");
    doorsRow.classList.remove("is-entering");
    enteringDoor = false;
  }, 620);
}

function openRoom(key) {
  const info = DOOR_ROOMS[key];
  const modal = document.getElementById("room-modal");
  if (!info || !modal) return;

  currentRoomKey = key;
  const roomIdx = Math.max(0, DOOR_ORDER.indexOf(key));
  modal.style.setProperty("--room-accent", `${info.accent}55`);

  document.getElementById("room-eyebrow").innerHTML = `<span class="dot-ind"></span>${escapeHtml(info.eyebrow)}`;
  document.getElementById("room-pos").textContent = `ROOM ${String(roomIdx + 1).padStart(2, "0")} OF ${String(DOOR_ORDER.length).padStart(2, "0")}`;
  document.getElementById("room-title").textContent = info.title;
  document.getElementById("room-lead").textContent = info.lead;
  document.getElementById("room-accent-dot").style.background = info.accent;
  document.getElementById("room-count").textContent = `${info.projects.length} featured item${info.projects.length > 1 ? "s" : ""} inside this room`;

  const highlightsEl = document.getElementById("room-highlights");
  if (highlightsEl) {
    highlightsEl.innerHTML = info.bullets
      .map((b) => `<li><span class="dp-check">✓</span><span>${escapeHtml(b)}</span></li>`)
      .join("");
  }

  document.getElementById("room-projects").innerHTML = info.projects
    .map(
      (p, idx) => `<div class="room-item" style="transition-delay:${(idx * 85 + 80)}ms">
        <div class="room-item__head">
          <h4>${escapeHtml(p.name)}</h4>
          <span class="room-item__num">${String(idx + 1).padStart(2, "0")}</span>
        </div>
        <p>${escapeHtml(p.desc)}</p>
        <div class="p-card__foot">
          <ul class="tech-chips">${p.tech.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>
          ${p.url ? `<a class="p-link" href="${p.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.linkLabel || "GitHub ↗")}</a>` : ""}
        </div>
      </div>`
    )
    .join("");

  modal.scrollTop = 0;
  rememberFocusAndShow(modal);
  requestAnimationFrame(() => modal.classList.add("is-open"));
}

if (nextRoomBtn) {
  nextRoomBtn.addEventListener("click", () => {
    const nextIdx = (DOOR_ORDER.indexOf(currentRoomKey) + 1) % DOOR_ORDER.length;
    const modal = document.getElementById("room-modal");
    if (modal) modal.classList.remove("is-open");
    setTimeout(() => openRoom(DOOR_ORDER[nextIdx]), 180);
  });
}

document.querySelectorAll("[data-open-door]").forEach((btn) => {
  btn.addEventListener("click", () => openRoom(btn.dataset.openDoor));
});

// ==========================================================
// Project Index Filter Pills
// ==========================================================
document.querySelectorAll(".pill-filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    document.querySelectorAll(".pill-filter").forEach((b) => {
      b.classList.toggle("is-active", b === btn);
      b.setAttribute("aria-selected", String(b === btn));
    });
    document.querySelectorAll(".p-card").forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !show);
    });
  });
});

// ==========================================================
// Story Timeline: Concentric Dial Ticks + Kinetic Year + Spine
// ==========================================================
const dialTicks = document.getElementById("dial-ticks");
if (dialTicks) {
  const ns = "http://www.w3.org/2000/svg";
  for (let i = 0; i < 60; i++) {
    const angle = (i * 6 * Math.PI) / 180;
    const isMajor = i % 5 === 0;
    const r1 = isMajor ? 176 : 185;
    const r2 = 196;
    const line = document.createElementNS(ns, "line");
    line.setAttribute("x1", String(210 + Math.cos(angle) * r1));
    line.setAttribute("y1", String(210 + Math.sin(angle) * r1));
    line.setAttribute("x2", String(210 + Math.cos(angle) * r2));
    line.setAttribute("y2", String(210 + Math.sin(angle) * r2));
    line.setAttribute("stroke", "currentColor");
    line.setAttribute("stroke-opacity", isMajor ? "0.22" : "0.09");
    line.setAttribute("stroke-width", isMajor ? "1.4" : "1");
    dialTicks.appendChild(line);
  }
}

const chapters = Array.from(document.querySelectorAll(".ch"));
const storyStream = document.getElementById("story-stream");
const spineFill = document.getElementById("spine-fill");
const spineNode = document.getElementById("spine-node");
const yearCounter = document.getElementById("year-counter");
const yearRange = document.getElementById("year-range");
const chapterCounter = document.getElementById("chapter-counter");
const chapterBar = document.getElementById("chapter-bar");
const storyDial = document.getElementById("story-dial");

function updateTimeline() {
  if (!storyStream || !chapters.length) return;
  const rect = storyStream.getBoundingClientRect();
  const focusY = window.innerHeight * 0.46;

  // Spine progress
  const rawPct = (focusY - rect.top) / Math.max(rect.height, 1);
  const clamped = Math.max(0.05, Math.min(0.98, rawPct));
  const pctStr = `${(clamped * 100).toFixed(1)}%`;
  if (spineFill) spineFill.style.height = pctStr;
  if (spineNode) spineNode.style.top = pctStr;
  if (storyDial) storyDial.style.transform = `translateY(-50%) rotate(${(clamped * -75).toFixed(1)}deg)`;

  // Nearest active chapter
  let activeIdx = 0;
  let bestDist = Infinity;
  chapters.forEach((ch, idx) => {
    const r = ch.getBoundingClientRect();
    const center = r.top + r.height * 0.35;
    const dist = Math.abs(center - focusY);
    if (dist < bestDist) {
      bestDist = dist;
      activeIdx = idx;
    }
  });

  chapters.forEach((ch, idx) => ch.classList.toggle("is-active", idx === activeIdx));
  const active = chapters[activeIdx];
  if (active) {
    if (yearCounter) yearCounter.textContent = active.dataset.year;
    if (yearRange) yearRange.textContent = active.dataset.range;
    if (chapterCounter) chapterCounter.textContent = active.dataset.index;
    if (chapterBar) chapterBar.style.width = `${((activeIdx + 1) / chapters.length) * 100}%`;
  }
}

window.addEventListener("scroll", updateTimeline, { passive: true });
updateTimeline();

// ==========================================================
// Modal Focus Management + Trap + Close Handlers
// ==========================================================
let lastFocusedEl = null;

function rememberFocusAndShow(modal) {
  lastFocusedEl = document.activeElement;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  const focusable = modal.querySelector("button, [href], input, textarea, [tabindex]:not([tabindex='-1'])");
  if (focusable) focusable.focus();
}

function restoreFocus() {
  if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
    lastFocusedEl.focus();
    lastFocusedEl = null;
  }
}

function closeModalById(id) {
  const modal = document.getElementById(id);
  if (modal && !modal.hidden) {
    modal.classList.remove("is-open");
    modal.hidden = true;
    document.body.style.overflow = "";
    restoreFocus();
  }
}

document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", () => closeModalById(btn.dataset.closeModal));
});

document.querySelectorAll(".modal-scrim").forEach((scrim) => {
  scrim.addEventListener("click", (e) => {
    if (e.target === scrim) closeModalById(scrim.id);
  });
});

// ==========================================================
// Multi-Step Contact Modal
// ==========================================================
const contactModal = document.getElementById("contact-modal");
const contactForm = document.getElementById("contact-form");
const prevBtn = document.getElementById("prev-step");
const nextBtn = document.getElementById("next-step");
const stepLabel = document.getElementById("step-label");
const stepFill = document.getElementById("step-fill");
const summaryBox = document.getElementById("contact-summary");
const mailtoLaunch = document.getElementById("mailto-launch");
const copyEmailBtn = document.getElementById("copy-email-btn");
let currentStep = 1;
const totalSteps = 4;

function showStep(n) {
  currentStep = Math.max(1, Math.min(totalSteps, n));
  document.querySelectorAll(".form-step").forEach((el) => {
    el.classList.toggle("is-active", Number(el.dataset.step) === currentStep);
  });
  if (stepLabel) stepLabel.textContent = `${currentStep} of ${totalSteps}`;
  if (stepFill) stepFill.style.width = `${(currentStep / totalSteps) * 100}%`;
  if (prevBtn) prevBtn.hidden = currentStep === 1;
  if (nextBtn) nextBtn.hidden = currentStep === totalSteps;

  if (currentStep === totalSteps && contactForm) {
    const fd = new FormData(contactForm);
    const reason = fd.get("reason") || "Opportunity";
    const focus = fd.get("focus") || "Data Science";
    const name = (fd.get("sender_name") || "").toString().trim() || "Someone from your portfolio";
    const email = (fd.get("sender_email") || "").toString().trim();
    const msg = (fd.get("sender_msg") || "").toString().trim() || "Hi Sriram, I'd love to connect!";

    summaryBox.innerHTML = `
      <div><strong>Reason:</strong> ${escapeHtml(reason)}</div>
      <div><strong>Focus:</strong> ${escapeHtml(focus)}</div>
      <div><strong>From:</strong> ${escapeHtml(name)}${email ? ` (${escapeHtml(email)})` : ""}</div>
      <div><strong>Note:</strong> ${escapeHtml(msg)}</div>
    `;
    const subject = encodeURIComponent(`[Portfolio] ${reason} — ${focus}`);
    const body = encodeURIComponent(`${msg}\n\nFrom: ${name}${email ? `\nReply to: ${email}` : ""}`);
    mailtoLaunch.href = `mailto:mrsriram2k05@gmail.com?subject=${subject}&body=${body}`;
  }
}

document.querySelectorAll("[data-open-contact]").forEach((btn) => {
  btn.addEventListener("click", () => {
    showStep(1);
    rememberFocusAndShow(contactModal);
  });
});

if (prevBtn) prevBtn.addEventListener("click", () => showStep(currentStep - 1));
if (nextBtn) nextBtn.addEventListener("click", () => showStep(currentStep + 1));

if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("mrsriram2k05@gmail.com");
      copyEmailBtn.textContent = "Copied ✓";
      setTimeout(() => { copyEmailBtn.textContent = "Copy mrsriram2k05@gmail.com"; }, 1800);
    } catch {
      copyEmailBtn.textContent = "mrsriram2k05@gmail.com";
    }
  });
}

// ==========================================================
// 3D Holographic Ability Card Dialog + Golden Embers
// ==========================================================
const abilityModal = document.getElementById("ability-modal");
const openAbilityBtn = document.getElementById("open-ability");
const closeAbilityBtn = document.getElementById("close-ability");
const tcgCard = document.getElementById("tcg-card");
const tcgStage = document.getElementById("tcg-stage");
const tcgGlare = document.getElementById("tcg-glare");
const flipCardBtn = document.getElementById("flip-card-btn");
const emberCanvas = document.getElementById("ember-canvas");

let rotX = 0;
let rotY = 0;
let isFlipped = false;
let cardDragging = false;
let dragStartX = 0;
let dragStartY = 0;
let baseRotX = 0;
let baseRotY = 0;
let emberRaf = null;

function applyCardTransform() {
  if (!tcgCard) return;
  const flipY = isFlipped ? 180 : 0;
  tcgCard.style.transform = `rotateX(${rotX.toFixed(1)}deg) rotateY(${(rotY + flipY).toFixed(1)}deg)`;
}

function flipAbilityCard() {
  isFlipped = !isFlipped;
  tcgCard.classList.add("is-smooth");
  applyCardTransform();
  setTimeout(() => tcgCard.classList.remove("is-smooth"), 720);
}

function startEmbers() {
  if (!emberCanvas) return;
  const ctx = emberCanvas.getContext("2d");
  const resize = () => {
    emberCanvas.width = window.innerWidth;
    emberCanvas.height = window.innerHeight;
  };
  resize();
  const particles = Array.from({ length: 34 }, () => ({
    x: Math.random() * emberCanvas.width,
    y: Math.random() * emberCanvas.height,
    r: Math.random() * 2.2 + 0.8,
    vy: Math.random() * 0.45 + 0.2,
    vx: (Math.random() - 0.5) * 0.35,
    a: Math.random() * 0.55 + 0.18
  }));

  function tick() {
    ctx.clearRect(0, 0, emberCanvas.width, emberCanvas.height);
    particles.forEach((p) => {
      p.y -= p.vy;
      p.x += p.vx;
      if (p.y < -10) {
        p.y = emberCanvas.height + 10;
        p.x = Math.random() * emberCanvas.width;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(232, 195, 130, ${p.a})`;
      ctx.fill();
    });
    emberRaf = requestAnimationFrame(tick);
  }
  tick();
}

function stopEmbers() {
  if (emberRaf) { cancelAnimationFrame(emberRaf); emberRaf = null; }
}

if (openAbilityBtn && abilityModal) {
  openAbilityBtn.addEventListener("click", () => {
    rememberFocusAndShow(abilityModal);
    rotX = 4;
    rotY = -6;
    isFlipped = false;
    applyCardTransform();
    startEmbers();
  });
}

function closeAbility() {
  if (!abilityModal || abilityModal.hidden) return;
  abilityModal.hidden = true;
  document.body.style.overflow = "";
  stopEmbers();
  restoreFocus();
}

if (closeAbilityBtn) closeAbilityBtn.addEventListener("click", closeAbility);
if (abilityModal) {
  abilityModal.addEventListener("click", (e) => {
    if (e.target === abilityModal || e.target === emberCanvas) closeAbility();
  });
}

if (flipCardBtn) flipCardBtn.addEventListener("click", flipAbilityCard);

if (tcgStage && tcgCard) {
  tcgStage.addEventListener("dblclick", flipAbilityCard);

  tcgStage.addEventListener("pointermove", (e) => {
    const r = tcgStage.getBoundingClientRect();
    if (cardDragging) {
      rotY = baseRotY + (e.clientX - dragStartX) * 0.45;
      rotX = Math.max(-35, Math.min(35, baseRotX - (e.clientY - dragStartY) * 0.35));
      applyCardTransform();
      return;
    }
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    rotY = (px - 0.5) * 24;
    rotX = (0.5 - py) * 20;
    applyCardTransform();
    if (tcgGlare) {
      tcgGlare.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255, 244, 210, 0.38), transparent 55%)`;
    }
  });

  tcgStage.addEventListener("pointerdown", (e) => {
    cardDragging = true;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    baseRotX = rotX;
    baseRotY = rotY;
  });

  window.addEventListener("pointerup", () => { cardDragging = false; });

  tcgStage.addEventListener("pointerleave", () => {
    if (cardDragging) return;
    rotX = 0;
    rotY = 0;
    tcgCard.classList.add("is-smooth");
    applyCardTransform();
    setTimeout(() => tcgCard.classList.remove("is-smooth"), 600);
  });
}

// Escape key closes active overlay + Tab trap inside open modal
window.addEventListener("keydown", (e) => {
  const openDialog = [abilityModal, contactModal, document.getElementById("room-modal")].find(
    (el) => el && !el.hidden
  );
  if (!openDialog) return;

  if (e.key === "Escape") {
    if (openDialog === abilityModal) closeAbility();
    else closeModalById(openDialog.id);
    return;
  }

  if (e.key === "Tab") {
    const focusables = Array.from(
      openDialog.querySelectorAll("button:not([hidden]):not([disabled]), [href], input:not([disabled]), textarea:not([disabled])")
    ).filter((el) => el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

// ==========================================================
// Certificate Filter Pills
// ==========================================================
document.querySelectorAll(".cert-filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.certFilter;
    document.querySelectorAll(".cert-filter").forEach((b) => {
      b.classList.toggle("is-active", b === btn);
      b.setAttribute("aria-selected", String(b === btn));
    });
    document.querySelectorAll(".c-card").forEach((card) => {
      const show = filter === "all" || card.dataset.cert === filter;
      card.classList.toggle("hidden", !show);
    });
  });
});

// ==========================================================
// Subtle Scroll Reveal Animations (IntersectionObserver)
// ==========================================================
const revealTargets = document.querySelectorAll(
  ".door-frame, .p-card, .c-card, .info-card, .section-bar"
);
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  revealTargets.forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          setTimeout(() => entry.target.classList.remove("reveal", "is-revealed"), 700);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
  );
  revealTargets.forEach((el) => io.observe(el));
}

// ==========================================================
// Miniature Easter-Egg Companions: Spider-Man, Iron Man & Harry Potter
// ==========================================================
const funStage = document.getElementById("fun-stage");
const funToggle = document.getElementById("fun-toggle");
const funToggleLabel = document.getElementById("fun-toggle-label");
const funParticles = document.getElementById("fun-particles");
const spideyWeb = document.getElementById("spidey-web");
const spideyBtn = document.getElementById("spidey-btn");
const spideyBubble = document.getElementById("spidey-bubble");
const ironmanRig = document.getElementById("ironman-rig");
const ironmanBtn = document.getElementById("ironman-btn");
const ironmanBubble = document.getElementById("ironman-bubble");
const potterRig = document.getElementById("potter-rig");
const potterBtn = document.getElementById("potter-btn");
const potterBubble = document.getElementById("potter-bubble");

let funEnabled = true;
try {
  const savedFun = localStorage.getItem("sriram_fun_mode");
  if (savedFun === "off") funEnabled = false;
} catch {}

function applyFunState() {
  if (!funStage || !funToggle || !funToggleLabel) return;
  funStage.classList.toggle("is-off", !funEnabled);
  funToggle.setAttribute("aria-pressed", String(funEnabled));
  funToggleLabel.textContent = funEnabled ? "Fun mode: ON" : "Fun mode: OFF";
}
applyFunState();

if (funToggle) {
  funToggle.addEventListener("click", () => {
    funEnabled = !funEnabled;
    try { localStorage.setItem("sriram_fun_mode", funEnabled ? "on" : "off"); } catch {}
    applyFunState();
  });
}

function showQuip(el, list) {
  if (!el) return;
  const line = list[Math.floor(Math.random() * list.length)];
  el.textContent = line;
  el.classList.add("is-shown");
  clearTimeout(el._quipTimer);
  el._quipTimer = setTimeout(() => el.classList.remove("is-shown"), 2100);
}

function spawnSpark(x, y, color, size = 5) {
  if (!funParticles || !funEnabled) return;
  const dot = document.createElement("span");
  dot.className = "fun-spark";
  dot.style.left = `${x}px`;
  dot.style.top = `${y}px`;
  dot.style.width = `${size}px`;
  dot.style.height = `${size}px`;
  dot.style.background = color;
  dot.style.boxShadow = `0 0 8px ${color}`;
  funParticles.appendChild(dot);
  setTimeout(() => dot.remove(), 880);
}

// Visual FX helpers: sparks, repulsor/spell ring, Spider-Man web shot
function spawnRing(x, y, color) {
  if (!funParticles || !funEnabled) return;
  const ring = document.createElement("span");
  ring.className = "fx-ring";
  ring.style.left = `${x}px`;
  ring.style.top = `${y}px`;
  ring.style.borderColor = color;
  ring.style.boxShadow = `0 0 14px ${color}`;
  funParticles.appendChild(ring);
  setTimeout(() => ring.remove(), 680);
}

function shootWeb(x1, y1, x2, y2) {
  if (!funParticles || !funEnabled) return;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy);
  const angle = Math.atan2(dy, dx) * (180 / Math.PI);
  const line = document.createElement("span");
  line.className = "web-shot";
  line.style.left = `${x1}px`;
  line.style.top = `${y1}px`;
  line.style.width = `${dist}px`;
  line.style.transform = `rotate(${angle}deg)`;
  funParticles.appendChild(line);
  spawnSpark(x2, y2, "#f7f5f2", 7);
  setTimeout(() => line.remove(), 580);
}

function sparkBurst(x, y, color, count = 10) {
  for (let i = 0; i < count; i++) {
    const a = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const r = 10 + Math.random() * 28;
    setTimeout(() => spawnSpark(x + Math.cos(a) * r, y + Math.sin(a) * r, color, 5), i * 18);
  }
}

// Track cursor for playful reactions
let pointerX = window.innerWidth * 0.5;
let pointerY = window.innerHeight * 0.4;
window.addEventListener("pointermove", (e) => {
  pointerX = e.clientX;
  pointerY = e.clientY;
}, { passive: true });

// 1) Spider-Man: drag-and-release pendulum swing + click web-shoot + flip
const spideyRig = document.getElementById("spidey-rig");
if (spideyRig && spideyBtn && spideyWeb) {
  const spideyLines = [
    "Thwip! 🕸",
    "With great data comes great insight!",
    "Friendly neighborhood Data Scientist",
    "Caught a bug in the dataset!"
  ];

  let spideyDragging = false;
  let spideyMoved = false;
  let spideyAngle = 0;
  let spideyVel = 0;
  let spideyBaseH = window.innerWidth <= 780 ? 78 : 112;
  let spideyH = spideyBaseH;
  let spideyAnchorX = 0;
  let spideyStartX = 0;
  let spideyStartY = 0;

  spideyBtn.addEventListener("pointerdown", (e) => {
    spideyDragging = true;
    spideyMoved = false;
    spideyRig.style.animation = "none";
    const rigRect = spideyRig.getBoundingClientRect();
    spideyAnchorX = rigRect.left + rigRect.width * 0.5;
    spideyStartX = e.clientX;
    spideyStartY = e.clientY;
    spideyVel = 0;
    spideyBtn.setPointerCapture(e.pointerId);
  });

  spideyBtn.addEventListener("pointermove", (e) => {
    if (!spideyDragging) return;
    const dx = e.clientX - spideyStartX;
    const dy = e.clientY - spideyStartY;
    if (Math.hypot(dx, dy) > 5) spideyMoved = true;
    spideyAngle = Math.max(-52, Math.min(52, -(e.clientX - spideyAnchorX) * 0.35));
    spideyH = Math.max(48, Math.min(260, spideyBaseH + dy * 0.85));
    spideyWeb.style.height = `${spideyH}px`;
    spideyRig.style.transform = `rotate(${spideyAngle.toFixed(1)}deg)`;
  });

  function releaseSpidey() {
    if (!spideyDragging) return;
    spideyDragging = false;
    if (!spideyMoved) {
      spideyBtn.classList.remove("is-flipping");
      void spideyBtn.offsetWidth;
      spideyBtn.classList.add("is-flipping");
      const r = spideyBtn.getBoundingClientRect();
      const targetX = ironmanRig ? ironmanRig.getBoundingClientRect().left + 26 : pointerX;
      const targetY = ironmanRig ? ironmanRig.getBoundingClientRect().top + 16 : pointerY;
      shootWeb(r.left + r.width * 0.65, r.top + r.height * 0.3, targetX, targetY);
      showQuip(spideyBubble, spideyLines);
      spideyRig.style.animation = "";
      return;
    }

    // Damped spring-back pendulum
    const targetH = spideyBaseH + Math.min(72, window.scrollY * 0.055);
    function swingBack() {
      if (spideyDragging) return;
      spideyVel = (spideyVel - spideyAngle * 0.09) * 0.89;
      spideyAngle += spideyVel;
      spideyH += (targetH - spideyH) * 0.12;
      spideyWeb.style.height = `${spideyH.toFixed(1)}px`;
      spideyRig.style.transform = `rotate(${spideyAngle.toFixed(1)}deg)`;
      if (Math.abs(spideyAngle) > 0.35 || Math.abs(spideyVel) > 0.12 || Math.abs(targetH - spideyH) > 0.8) {
        requestAnimationFrame(swingBack);
      } else {
        spideyRig.style.transform = "";
        spideyRig.style.animation = "";
      }
    }
    requestAnimationFrame(swingBack);
  }

  spideyBtn.addEventListener("pointerup", releaseSpidey);
  spideyBtn.addEventListener("pointercancel", releaseSpidey);

  window.addEventListener("scroll", () => {
    if (spideyDragging) return;
    spideyBaseH = window.innerWidth <= 780 ? 78 : 112;
    const drop = Math.min(72, window.scrollY * 0.055);
    spideyWeb.style.height = `${spideyBaseH + drop}px`;
  }, { passive: true });
}

// 2) Iron Man & Harry Potter: grab-and-throw / glide, hover banking, click bursts, catchable Snitch
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let ironBoost = 0;
let ironX = 90;
let ironY = 120;
let ironVx = 1.3;
let ironVy = 0;
let ironDragging = false;
let ironMoved = false;
let ironLastX = 0;
let ironLastY = 0;

let potterX = Math.max(120, window.innerWidth - 180);
let potterY = Math.min(window.innerHeight - 140, window.innerHeight * 0.72);
let potterVx = -0.9;
let potterVy = 0;
let potterDragging = false;
let potterMoved = false;
let potterLastX = 0;
let potterLastY = 0;
let snitchScore = 0;

let tFlight = 0;
let trailTick = 0;

if (ironmanBtn && ironmanRig) {
  const ironLines = [
    "Jarvis: hire Sriram ⚡",
    "Suit power: 100%",
    "I am Iron Man.",
    "Repulsor blast!"
  ];
  ironmanBtn.addEventListener("pointerdown", (e) => {
    ironDragging = true;
    ironMoved = false;
    ironLastX = e.clientX;
    ironLastY = e.clientY;
    ironmanBtn.setPointerCapture(e.pointerId);
  });
  ironmanBtn.addEventListener("pointermove", (e) => {
    if (!ironDragging) return;
    const dx = e.clientX - ironLastX;
    const dy = e.clientY - ironLastY;
    if (Math.hypot(dx, dy) > 3) ironMoved = true;
    ironX = e.clientX - 41;
    ironY = e.clientY - 22;
    ironVx = dx * 0.85;
    ironVy = dy * 0.85;
    ironLastX = e.clientX;
    ironLastY = e.clientY;
    spawnSpark(ironX + 12, ironY + 30, "#7ee8ff", 5);
  });
  function releaseIron() {
    if (!ironDragging) return;
    ironDragging = false;
    if (!ironMoved) {
      ironBoost = 1;
      ironmanBtn.classList.add("is-boosting");
      spawnRing(ironX + 56, ironY + 17, "#7ee8ff");
      sparkBurst(ironX + 56, ironY + 17, "#7ee8ff", 8);
      setTimeout(() => ironmanBtn.classList.remove("is-boosting"), 900);
      showQuip(ironmanBubble, ironLines);
    }
  }
  ironmanBtn.addEventListener("pointerup", releaseIron);
  ironmanBtn.addEventListener("pointercancel", releaseIron);
}

if (potterBtn && potterRig) {
  const potterLines = [
    "Lumos! ✨",
    "Wingardium Data-osa!",
    "Expecto Python-um!",
    "Mischief managed."
  ];
  potterBtn.addEventListener("pointerdown", (e) => {
    potterDragging = true;
    potterMoved = false;
    potterLastX = e.clientX;
    potterLastY = e.clientY;
    potterBtn.setPointerCapture(e.pointerId);
  });
  potterBtn.addEventListener("pointermove", (e) => {
    if (!potterDragging) return;
    const dx = e.clientX - potterLastX;
    const dy = e.clientY - potterLastY;
    if (Math.hypot(dx, dy) > 3) potterMoved = true;
    potterX = e.clientX - 32;
    potterY = e.clientY - 22;
    potterVx = dx * 0.65;
    potterVy = dy * 0.65;
    potterLastX = e.clientX;
    potterLastY = e.clientY;
    spawnSpark(potterX + 52, potterY + 26, "#f3d79e", 5);
  });
  function releasePotter() {
    if (!potterDragging) return;
    potterDragging = false;
    if (!potterMoved) {
      potterBtn.classList.add("is-lumos");
      spawnRing(potterX + 20, potterY + 18, "#ffe7a6");
      sparkBurst(potterX + 20, potterY + 18, "#f3d79e", 10);
      setTimeout(() => potterBtn.classList.remove("is-lumos"), 1200);
      showQuip(potterBubble, potterLines);
    }
  }
  potterBtn.addEventListener("pointerup", releasePotter);
  potterBtn.addEventListener("pointercancel", releasePotter);
}

const snitchBtn = document.getElementById("snitch-btn");
if (snitchBtn) {
  snitchBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    snitchScore += 150;
    snitchBtn.classList.remove("is-caught");
    void snitchBtn.offsetWidth;
    snitchBtn.classList.add("is-caught");
    const r = snitchBtn.getBoundingClientRect();
    sparkBurst(r.left + r.width / 2, r.top + r.height / 2, "#ffe7a6", 12);
    spawnRing(r.left + r.width / 2, r.top + r.height / 2, "#f3d79e");
    showQuip(potterBubble, [`Caught the Snitch! ${snitchScore} pts 🏆`]);
  });
}

function animateCompanions() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  tFlight += 0.016;
  trailTick += 1;

  if (funEnabled && !reducedMotion) {
    // --- Iron Man ---
    if (!ironDragging) {
      ironBoost = Math.max(0, ironBoost - 0.018);
      // Softly steer back toward cruising speed & upper band wave
      const targetVx = 1.25 + ironBoost * 3.4;
      ironVx += (targetVx - ironVx) * 0.02;
      const cruiseY = Math.max(76, Math.min(h * 0.24, 130)) + Math.sin(tFlight * 1.6) * 28;
      // Playful slight pull toward cursor when close
      const distIron = Math.hypot(pointerX - ironX, pointerY - ironY);
      const steerY = distIron < 220 ? (pointerY - ironY) * 0.012 : (cruiseY - ironY) * 0.018;
      ironVy = ironVy * 0.94 + steerY;

      ironX += ironVx;
      ironY += ironVy;

      // Soft bounce off top/bottom when thrown
      if (ironY < 56) { ironY = 56; ironVy = Math.abs(ironVy) * 0.7; sparkBurst(ironX + 24, 56, "#7ee8ff", 4); }
      if (ironY > h - 60) { ironY = h - 60; ironVy = -Math.abs(ironVy) * 0.7; sparkBurst(ironX + 24, h - 60, "#7ee8ff", 4); }
      if (ironX > w + 100) ironX = -95;
      if (ironX < -105) ironX = w + 90;
    }
    const ironTilt = Math.max(-24, Math.min(24, ironVy * 3.2 + Math.cos(tFlight * 1.6) * 4));
    const ironFacing = ironVx < -0.5 ? -1 : 1;
    if (ironmanRig) {
      ironmanRig.classList.toggle("is-facing-left", ironFacing < 0);
      ironmanRig.style.transform = `translate3d(${ironX.toFixed(1)}px, ${ironY.toFixed(1)}px, 0) scaleX(${ironFacing}) rotate(${(ironTilt * ironFacing).toFixed(1)}deg)`;
    }
    if (trailTick % (ironBoost > 0.1 || ironDragging ? 2 : 5) === 0 && ironX > 10 && ironX < w - 10) {
      spawnSpark(ironX + (ironFacing > 0 ? 10 : 72), ironY + 31 + (Math.random() - 0.5) * 6, "#7ee8ff", ironBoost > 0.1 ? 6 : 4);
    }

    // --- Harry Potter ---
    if (!potterDragging) {
      potterVx += (-0.88 - potterVx) * 0.022;
      const cruisePY = Math.min(h - 140, h * 0.72) + Math.cos(tFlight * 1.15) * 32;
      potterVy = potterVy * 0.94 + (cruisePY - potterY) * 0.016;
      potterX += potterVx;
      potterY += potterVy;

      if (potterY < 56) { potterY = 56; potterVy = Math.abs(potterVy) * 0.6; }
      if (potterY > h - 64) { potterY = h - 64; potterVy = -Math.abs(potterVy) * 0.6; }
      if (potterX < -120) potterX = w + 100;
      if (potterX > w + 120) potterX = -100;
    }
    const potterTilt = Math.max(-18, Math.min(18, -potterVy * 2.5 + Math.sin(tFlight * 1.15) * 5));
    if (potterRig) {
      potterRig.style.transform = `translate3d(${potterX.toFixed(1)}px, ${potterY.toFixed(1)}px, 0) scaleX(-1) rotate(${potterTilt.toFixed(1)}deg)`;
    }
    if (trailTick % 6 === 0 && potterX > 10 && potterX < w - 10) {
      spawnSpark(potterX + 54, potterY + 26 + (Math.random() - 0.5) * 8, "#f3d79e", 4);
    }
  } else if (ironmanRig && potterRig) {
    ironmanRig.style.transform = `translate3d(${Math.max(80, w - 140)}px, 110px, 0)`;
    potterRig.style.transform = `translate3d(${Math.max(80, w - 160)}px, ${h - 150}px, 0) scaleX(-1)`;
  }

  requestAnimationFrame(animateCompanions);
}
if (ironmanRig || potterRig) {
  requestAnimationFrame(animateCompanions);
}

// ==========================================================
// Interactive Hero Portrait: Hover Tilt + Scroll Disintegration & Firework Blast
// ==========================================================
const portraitCard = document.getElementById("hero-portrait-card");
const portraitImg = document.getElementById("hero-portrait-img");
const fxCanvas = document.getElementById("portrait-fx-canvas");

if (portraitCard && portraitImg && fxCanvas) {
  const ctx = fxCanvas.getContext("2d");
  const FALLBACK_COLORS = ["#f49752", "#ffe08a", "#e8e4e0", "#d49e3a", "#e04338", "#3d3632", "#7ee8ff"];

  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let shards = [];
  let fireworks = [];
  let sampleCache = [];
  let lastCardRect = null;
  let blastedForScroll = false;
  let lastScrollY = window.scrollY;
  let rafId = null;

  function resizeFxCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    fxCanvas.width = Math.floor(window.innerWidth * dpr);
    fxCanvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeFxCanvas();
  window.addEventListener("resize", () => {
    resizeFxCanvas();
    samplePortrait();
  }, { passive: true });

  // Sample crisp colors from the actual portrait pixels (fallback if tainted via file://)
  function samplePortrait() {
    const cols = 26;
    const rows = 34;
    const off = document.createElement("canvas");
    off.width = cols;
    off.height = rows;
    const octx = off.getContext("2d");
    let pixels = null;
    try {
      octx.drawImage(portraitImg, 0, 0, cols, rows);
      pixels = octx.getImageData(0, 0, cols, rows).data;
    } catch {
      pixels = null;
    }

    sampleCache = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        let color = FALLBACK_COLORS[Math.floor(Math.random() * FALLBACK_COLORS.length)];
        if (pixels) {
          const i = (r * cols + c) * 4;
          color = `rgb(${pixels[i]}, ${pixels[i + 1]}, ${pixels[i + 2]})`;
        }
        // Precompute radial scatter & random delay for organic disintegration
        const nx = (c + 0.5) / cols;
        const ny = (r + 0.5) / rows;
        const dx = nx - 0.5;
        const dy = ny - 0.45;
        const dist = Math.hypot(dx, dy) + 0.05;
        const angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.65;
        const speed = 130 + Math.random() * 280 + dist * 210;
        sampleCache.push({
          nx,
          ny,
          color,
          size: 4 + Math.random() * 5.5,
          delay: (1 - Math.min(1, dist * 1.45)) * 0.28 + Math.random() * 0.16,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (60 + Math.random() * 140),
          rot: (Math.random() - 0.5) * 14
        });
      }
    }
  }

  if (portraitImg.complete && portraitImg.naturalWidth > 0) samplePortrait();
  else portraitImg.addEventListener("load", samplePortrait, { once: true });

  // Multi-burst firework explosion!
  function spawnFireworkBurst(cx, cy, count = 72, power = 1) {
    if (reducedMotion || !funEnabled) return;
    const palettes = [
      ["#ffe08a", "#f49752", "#ffffff"],
      ["#ff6b57", "#ffd27a", "#e8e4e0"],
      ["#7ee8ff", "#ffe08a", "#f5f1ec"]
    ];
    const palette = palettes[Math.floor(Math.random() * palettes.length)];
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.22;
      const spd = (2.6 + Math.random() * 6.4) * power;
      fireworks.push({
        x: cx,
        y: cy,
        px: cx,
        py: cy,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 0.8,
        alpha: 1,
        decay: 0.012 + Math.random() * 0.012,
        size: 1.8 + Math.random() * 2.6,
        color: palette[Math.floor(Math.random() * palette.length)]
      });
    }
    ensureLoop();
  }

  function triggerGrandBlast(rect) {
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.44;
    spawnFireworkBurst(cx, cy, 85, 1.25);
    setTimeout(() => spawnFireworkBurst(cx - 95, cy - 60, 58, 0.95), 110);
    setTimeout(() => spawnFireworkBurst(cx + 100, cy - 40, 58, 0.95), 210);
    setTimeout(() => spawnFireworkBurst(cx, cy - 110, 52, 0.9), 310);
  }

  // Subtle 3D tilt on hover + instant mini firework on click (ignore button click!)
  portraitCard.addEventListener("pointermove", (e) => {
    if (window.scrollY > 140 || reducedMotion) return;
    const r = portraitCard.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    portraitCard.style.transform = `perspective(900px) rotateY(${(px * 10).toFixed(1)}deg) rotateX(${(-py * 8).toFixed(1)}deg) scale(1.015)`;
  });

  portraitCard.addEventListener("pointerleave", () => {
    if (window.scrollY <= 140) portraitCard.style.transform = "";
  });

  portraitCard.addEventListener("click", (e) => {
    if (e.target.closest("#open-ability") || !funEnabled || reducedMotion) return;
    spawnFireworkBurst(e.clientX, e.clientY, 54, 0.9);
  });

  // Main render loop for shards + fireworks
  function renderPortraitFx() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    const scrollY = window.scrollY;
    // Disintegration progress: 0 at scrollY=40, 1 at scrollY=340
    const rawProgress = (scrollY - 40) / 300;
    const progress = reducedMotion || !funEnabled ? 0 : Math.max(0, Math.min(1, rawProgress));

    if (progress > 0 && sampleCache.length) {
      const rect = portraitCard.getBoundingClientRect();
      lastCardRect = rect;
      // Fade the actual card smoothly as it turns into glowing shards
      const cardOpacity = Math.max(0, 1 - progress * 1.45);
      portraitCard.style.opacity = cardOpacity.toFixed(3);
      portraitCard.classList.toggle("is-dissolving", cardOpacity < 0.25);

      // Draw pixel shards sampled from Sriram's portrait
      const shardFade = progress < 0.85 ? 1 : Math.max(0, 1 - (progress - 0.85) / 0.15);
      for (let i = 0; i < sampleCache.length; i++) {
        const s = sampleCache[i];
        const local = Math.max(0, Math.min(1, (progress - s.delay) / 0.62));
        if (local <= 0 && cardOpacity > 0.7) continue;
        const ease = local * local;
        const sx = rect.left + s.nx * rect.width + s.vx * ease;
        const sy = rect.top + s.ny * rect.height + s.vy * ease + ease * ease * 190;
        const alpha = (1 - ease * 0.96) * shardFade;
        if (alpha <= 0.02) continue;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(sx, sy);
        ctx.rotate(s.rot * ease);
        ctx.fillStyle = local > 0.68 ? "#ffe08a" : s.color;
        const sz = s.size * (1 - ease * 0.35);
        ctx.fillRect(-sz / 2, -sz / 2, sz, sz);
        ctx.restore();
      }
    } else {
      portraitCard.style.opacity = "1";
      portraitCard.classList.remove("is-dissolving");
      if (scrollY <= 40) lastCardRect = portraitCard.getBoundingClientRect();
    }

    // Update & draw firework trails
    if (fireworks.length) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = fireworks.length - 1; i >= 0; i--) {
        const f = fireworks[i];
        f.px = f.x;
        f.py = f.y;
        f.vx *= 0.965;
        f.vy = f.vy * 0.965 + 0.14;
        f.x += f.vx;
        f.y += f.vy;
        f.alpha -= f.decay;
        if (f.alpha <= 0.02) {
          fireworks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = f.alpha;
        ctx.strokeStyle = f.color;
        ctx.lineWidth = f.size;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(f.px, f.py);
        ctx.lineTo(f.x, f.y);
        ctx.stroke();

        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.size * 0.52, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if ((progress > 0 && progress < 1) || fireworks.length > 0) {
      rafId = requestAnimationFrame(renderPortraitFx);
    } else {
      rafId = null;
    }
  }

  function ensureLoop() {
    if (!rafId) rafId = requestAnimationFrame(renderPortraitFx);
  }

  window.addEventListener("scroll", () => {
    const sy = window.scrollY;
    const scrollingDown = sy > lastScrollY;
    lastScrollY = sy;

    if (sy > 40 && sy < 420) {
      ensureLoop();
    } else if (sy <= 40) {
      ensureLoop();
      blastedForScroll = false;
    }

    // Trigger grand firework blast once when crossing the threshold scrolling down!
    if (scrollingDown && sy >= 200 && !blastedForScroll && funEnabled && !reducedMotion) {
      blastedForScroll = true;
      const rect = lastCardRect || portraitCard.getBoundingClientRect();
      triggerGrandBlast(rect);
    }
    // Reset when scrolled back near top so you can blast it again anytime!
    if (sy < 120) {
      blastedForScroll = false;
    }
  }, { passive: true });
}
