(function () {
  const labels = {
    ru: { title: "\u041e\u0433\u043b\u0430\u0432\u043b\u0435\u043d\u0438\u0435", hide: "\u0421\u043a\u0440\u044b\u0442\u044c", show: "\u041f\u043e\u043a\u0430\u0437\u0430\u0442\u044c" },
    en: { title: "Text navigation", hide: "Hide", show: "Show" },
    fr: { title: "Navigation", hide: "Masquer", show: "Afficher" },
    ar: { title: "\u0641\u0647\u0631\u0633 \u0627\u0644\u0646\u0635", hide: "\u0625\u062e\u0641\u0627\u0621", show: "\u0625\u0638\u0647\u0627\u0631" }
  };

  const frSourceToc = [
    "\u0631\u0633\u0627\u0644\u0629 \u0631\u0633\u0645\u064a\u0629 \u0644\u0644\u062a\u0639\u0631\u064a\u0641 \u0628\u0627\u0644\u0645\u0628\u0627\u062f\u0631\u0629 \u0648\u0637\u0644\u0628 \u0627\u0644\u062a\u0639\u0627\u0648\u0646 \u0627\u0644\u0645\u0624\u0633\u0633\u064a \u0648\u0627\u0644\u0639\u0644\u0645\u064a",
    "Lettre officielle de pr\u00e9sentation et de demande de coop\u00e9ration institutionnelle et scientifique",
    "Vision Strat\u00e9gique et Cadre National de D\u00e9veloppement",
    "Cadre d'\u00c9tude Scientifique de R\u00e9f\u00e9rence",
    "Protocole de Coop\u00e9ration Scientifique et Institutionnelle",
    "Lettre d'Invitation aux Universit\u00e9s et Instituts de Recherche du Royaume du Maroc",
    "\u00c9VALUATION DES B\u00c9N\u00c9FICES NATIONAUX",
    "\u00c9TUDE DE FAISABILIT\u00c9 PR\u00c9LIMINAIRE",
    "ROYAL INVESTMENT MEMORANDUM",
    "ROYAL PRESENTATION DECK",
    "MASTER PLAN DIRECTEUR 2027\u20132050",
    "FINANCIAL MODEL 2027\u20132050 (Mod\u00e8le Financier Pr\u00e9liminaire)",
    "MOD\u00c8LE FINANCIER 2027\u20132050 (Cadre Financier Strat\u00e9gique Pr\u00e9liminaire)",
    "LEGAL & REGULATORY ASSESSMENT",
    "PILOT CORRIDOR MASTER PLAN",
    "PILOT CORRIDOR ENGINEERING LAYOUT",
    "SPATIAL PLANNING ATLAS",
    "ENVIRONMENTAL IMPACT FRAMEWORK",
    "RISK ASSESSMENT & GOVERNANCE FRAMEWORK",
    "REGULATORY COMPLIANCE & PERMITTING ROADMAP",
    "CLIMATE ADAPTATION & RESILIENCE ASSESSMENT",
    "CADRE DE D\u00c9VELOPPEMENT \u00c9CONOMIQUE",
    "INTERNATIONAL INVESTMENT PROSPECTUS",
    "PUBLIC-PRIVATE PARTNERSHIP FRAMEWORK",
    "Potential Strategic Partners",
    "PRIORITY PARTNERS AND FIRST CONTACT ROADMAP",
    "WHITE PAPER (eng.)",
    "GOVERNMENT SUBMISSION DOSSIER (eng.)"
  ];

  const frTargetIds = new Map([
    ["رسالة رسمية للتعريف بالمبادرة وطلب التعاون المؤسسي والعلمي", "arabic-official-letter"],
    ["Protocole de Coopération Scientifique et Institutionnelle", "protocole-de-cooperation-scientifique-et-institutionnelle"],
    ["Lettre d'Invitation aux Universités et Instituts de Recherche du Royaume du Maroc", "lettre-invitation-universites-instituts-recherche-royaume-maroc"],
    ["ÉVALUATION DES BÉNÉFICES NATIONAUX", "evaluation-des-benefices-nationaux"],
    ["LEGAL & REGULATORY ASSESSMENT", "fr-legal-regulatory-assessment"],
    ["PILOT CORRIDOR MASTER PLAN", "fr-pilot-corridor-master-plan"],
    ["PILOT CORRIDOR ENGINEERING LAYOUT", "fr-pilot-corridor-engineering-layout"],
    ["SPATIAL PLANNING ATLAS", "fr-spatial-planning-atlas"],
    ["ENVIRONMENTAL IMPACT FRAMEWORK", "fr-environmental-impact-framework"],
    ["RISK ASSESSMENT & GOVERNANCE FRAMEWORK", "fr-risk-assessment-governance-framework"],
    ["REGULATORY COMPLIANCE & PERMITTING ROADMAP", "fr-regulatory-compliance-permitting-roadmap"],
    ["CLIMATE ADAPTATION & RESILIENCE ASSESSMENT", "fr-climate-adaptation-resilience-assessment"],
    ["CADRE DE DÉVELOPPEMENT ÉCONOMIQUE", "fr-cadre-de-developpement-economique"],
    ["INTERNATIONAL INVESTMENT PROSPECTUS", "fr-international-investment-prospectus"],
    ["PUBLIC-PRIVATE PARTNERSHIP FRAMEWORK", "fr-public-private-partnership-framework"],
    ["Potential Strategic Partners", "fr-potential-strategic-partners"],
    ["PRIORITY PARTNERS AND FIRST CONTACT ROADMAP", "fr-priority-partners-first-contact-roadmap"],
    ["WHITE PAPER", "fr-white-paper"],
    ["WHITE PAPER (eng.)", "fr-white-paper"],
    ["GOVERNMENT SUBMISSION DOSSIER", "fr-government-submission-dossier"],
    ["GOVERNMENT SUBMISSION DOSSIER (eng.)", "fr-government-submission-dossier"]
  ]);

  const normalize = (text) => text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{Letter}\p{Number}]+/gu, "-")
    .replace(/^-+|-+$/g, "");

  const compactText = (text) => text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, "and")
    .replace(/[^\p{Letter}\p{Number}]+/gu, "");

  const stripParen = (text) => text.replace(/\s*\([^)]*\)\s*/g, " ").trim();
  const isGenericSourceHeading = (text) => compactText(text) === "moroccangreenline";

  let observer = null;

  function labelSet() {
    const lang = document.documentElement.lang || "ru";
    return labels[lang] || labels.ru;
  }

  function ensureHeadingId(heading, index) {
    if (heading.id) return heading.id;
    const base = normalize(heading.textContent.trim()) || `sources-section-${index + 1}`;
    let id = base;
    let counter = 2;
    while (document.getElementById(id)) {
      id = `${base}-${counter}`;
      counter += 1;
    }
    heading.id = id;
    return id;
  }

  function setupToggle(sectionIndex, toggle) {
    if (!sectionIndex || !toggle || toggle.dataset.sourcesTocToggleReady) return;
    toggle.dataset.sourcesTocToggleReady = "true";
    toggle.addEventListener("click", () => {
      const collapsed = sectionIndex.classList.toggle("is-collapsed");
      toggle.setAttribute("aria-expanded", String(!collapsed));
      toggle.textContent = collapsed ? labelSet().show : labelSet().hide;
    });
  }

  function refreshLabels() {
    const l = labelSet();
    const title = document.querySelector(".sources-section-index .document-index-head p");
    const toggle = document.querySelector(".sources-section-index .document-index-toggle");
    const collapsed = document.querySelector(".sources-section-index")?.classList.contains("is-collapsed");
    if (title) title.textContent = l.title;
    if (toggle) toggle.textContent = collapsed ? l.show : l.hide;
  }

  function findFrenchTarget(paper, label, used) {
    const labelKey = compactText(stripParen(label));
    const isArabicLabel = /[\u0600-\u06FF]/.test(label);
    const explicitId = frTargetIds.get(label);
    if (explicitId) {
      const explicitTarget = paper.querySelector(`#${explicitId}`);
      if (explicitTarget && !used.has(explicitTarget)) return explicitTarget;
    }
    const candidates = Array.from(paper.querySelectorAll("h1, h2, .source-subhead, p"))
      .filter((candidate) => isArabicLabel || !candidate.closest("[data-toc-skip]"));
    let fallback = null;

    for (const candidate of candidates) {
      const text = candidate.textContent.trim().replace(/\s+/g, " ");
      if (!text || used.has(candidate)) continue;
      if (isGenericSourceHeading(text) && labelKey !== "moroccangreenline") continue;
      const key = compactText(text);
      if (!fallback && key.includes("lettreofficielle") && labelKey.includes("lettreofficielle")) fallback = candidate;
      if (key === labelKey || key.includes(labelKey) || labelKey.includes(key)) return candidate;
    }

    if (fallback) return fallback;
    const shortKey = labelKey.replace(/moroccangreenline/g, "");
    if (shortKey.length < 8) return null;

    return candidates.find((candidate) => {
      const text = candidate.textContent.trim();
      if (!text || used.has(candidate)) return false;
      if (isGenericSourceHeading(text) && labelKey !== "moroccangreenline") return false;
      const key = compactText(text);
      return key.includes(shortKey) || shortKey.includes(key);
    }) || null;
  }

  function buildFrenchSourceToc(paper, toc) {
    const used = new Set();
    const links = [];

    frSourceToc.forEach((label, index) => {
      const heading = findFrenchTarget(paper, label, used);
      if (!heading) return;
      used.add(heading);
      const id = ensureHeadingId(heading, index);
      const link = document.createElement("a");
      link.href = "#" + id;
      link.textContent = label;
      link.className = "toc-major";
      toc.appendChild(link);
      links.push({ heading, link });
    });

    return links;
  }

  function initSourcesToc() {
    const sectionIndex = document.querySelector(".sources-section-index");
    const toc = document.querySelector("#sources-toc");
    const toggle = document.querySelector(".sources-section-index .document-index-toggle");
    const paper = document.querySelector(".sources-paper:not([hidden])");
    if (!sectionIndex || !toc || !paper) return;

    if (observer) {
      observer.disconnect();
      observer = null;
    }

    setupToggle(sectionIndex, toggle);
    refreshLabels();
    toc.innerHTML = "";

    let links = [];

    if ((document.documentElement.lang || "ru") === "fr") {
      links = buildFrenchSourceToc(paper, toc);
    } else {
      const headings = Array.from(paper.querySelectorAll("h1, h2"))
        .filter((heading) => heading.textContent.trim() && !heading.closest("[data-toc-skip]"));

      headings.forEach((heading, index) => {
        const id = ensureHeadingId(heading, index);
        const link = document.createElement("a");
        link.href = "#" + id;
        link.textContent = heading.textContent.trim().replace(/\s+/g, " ");
        link.className = "toc-major";
        toc.appendChild(link);
        links.push({ heading, link });
      });
    }

    if (!links.length) return;

    const setActive = (target) => {
      const active = links.find(({ link }) => link.hash === `#${target.id}`);
      links.forEach(({ link }) => link.classList.toggle("is-active", link === active?.link));
    };

    observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (visible) setActive(visible.target);
    }, {
      rootMargin: "-18% 0px -72% 0px",
      threshold: 0.01
    });

    links.forEach(({ heading }) => observer.observe(heading));
    setActive(links[0].heading);
  }

  window.initSourcesToc = initSourcesToc;
  document.addEventListener("DOMContentLoaded", initSourcesToc);
}());

