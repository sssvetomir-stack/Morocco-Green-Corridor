(function () {
  const mdSources = {
    en: "analytics-translations/analytical-en.md",
    fr: "analytics-translations/analytical-fr.md",
    ar: "analytics-translations/analytical-ar.md",
  };

  const paperTitles = {
    ru: "DREVO Coastal Green Corridor: аналитическая концепция создания прибрежного зеленого коридора в Марокко",
    en: "DREVO Coastal Green Corridor: Analytical Concept for a Coastal Green Corridor in Morocco",
    fr: "DREVO Coastal Green Corridor : concept analytique pour la création d’un corridor vert côtier au Maroc",
    ar: "ممر DREVO الأخضر الساحلي: تصور تحليلي لإنشاء ممر أخضر ساحلي بالمغرب",
  };

  const paperLeads = {
    ru: "Структурированная версия аналитического DOCX: проблема, архитектура модуля, водная модель, зонирование, растительная стратегия, пилот, метрики, финансы и риски.",
    en: "Structured from the Russian analytical concept: problem, module architecture, water model, zoning, planting strategy, pilot, metrics, finance and risks.",
    fr: "Version traduite à partir de la structure analytique russe : problème, architecture du module, modèle hydrique, zonage, stratégie végétale, pilote, indicateurs, finances et risques.",
    ar: "نسخة مترجمة وفق بنية النص التحليلي الروسي: المشكلة، هندسة الوحدة، نموذج المياه، التقسيم، استراتيجية النباتات، التجربة، المؤشرات، التمويل والمخاطر.",
  };

  const headingIds = [
    "abstract",
    "introduction",
    "relevance",
    "goal",
    "methodology",
    "concept",
    "module",
    "water",
    "zoning",
    "plants",
    "soil",
    "pilot-plan",
    "metrics",
    "finance",
    "organization",
    "risks",
    "results",
  ];

  let ruPaper = "";
  const cache = {};

  function escapeHtml(text) {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function inlineMarkdown(text) {
    return escapeHtml(text)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*]+)\*/g, "<em>$1</em>");
  }

  function linkifyPlainUrls(root) {
    const urlPattern = /https?:\/\/[^\s<>"']+/g;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!urlPattern.test(node.nodeValue)) return NodeFilter.FILTER_REJECT;
        urlPattern.lastIndex = 0;
        return node.parentElement?.closest("a") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      },
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach((node) => {
      const fragment = document.createDocumentFragment();
      let lastIndex = 0;
      node.nodeValue.replace(urlPattern, (match, index) => {
        const cleanUrl = match.replace(/[.,;:)]+$/, "");
        const trailing = match.slice(cleanUrl.length);
        if (index > lastIndex) fragment.append(document.createTextNode(node.nodeValue.slice(lastIndex, index)));
        const link = document.createElement("a");
        link.href = cleanUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = cleanUrl;
        fragment.append(link);
        if (trailing) fragment.append(document.createTextNode(trailing));
        lastIndex = index + match.length;
      });
      if (lastIndex < node.nodeValue.length) fragment.append(document.createTextNode(node.nodeValue.slice(lastIndex)));
      node.replaceWith(fragment);
    });
  }

  function markdownToHtml(markdown) {
    const lines = markdown.replace(/\r\n/g, "\n").split("\n");
    const out = [];
    let paragraph = [];
    let list = [];
    let listType = "ul";
    let table = [];

    function flushParagraph() {
      if (!paragraph.length) return;
      out.push(`<p>${inlineMarkdown(paragraph.join(" "))}</p>`);
      paragraph = [];
    }

    function flushList() {
      if (!list.length) return;
      out.push(`<${listType}>`);
      list.forEach((item) => {
        const text = item.replace(/^[-*]\s+/, "").replace(/^\d+\.\s+/, "");
        out.push(`<li>${inlineMarkdown(text)}</li>`);
      });
      out.push(`</${listType}>`);
      list = [];
      listType = "ul";
    }

    function isTableLine(line) {
      return /^\|.+\|$/.test(line);
    }

    function isTableDivider(line) {
      return /^\|[\s:|.-]+\|$/.test(line);
    }

    function splitTableLine(line) {
      return line
        .replace(/^\|/, "")
        .replace(/\|$/, "")
        .split("|")
        .map((cell) => cell.trim());
    }

    function flushTable() {
      if (!table.length) return;
      const rows = table.filter((line) => !isTableDivider(line)).map(splitTableLine);
      if (rows.length) {
        const [head, ...body] = rows;
        out.push('<div class="analytic-table-wrap"><table class="analytic-table">');
        out.push("<thead><tr>");
        head.forEach((cell) => out.push(`<th>${inlineMarkdown(cell)}</th>`));
        out.push("</tr></thead>");
        out.push("<tbody>");
        body.forEach((row) => {
          out.push("<tr>");
          row.forEach((cell) => out.push(`<td>${inlineMarkdown(cell)}</td>`));
          out.push("</tr>");
        });
        out.push("</tbody></table></div>");
      }
      table = [];
    }

    lines.forEach((raw) => {
      const line = raw.trim();
      if (!line) {
        flushParagraph();
        flushList();
        flushTable();
        return;
      }

      if (isTableLine(line)) {
        flushParagraph();
        flushList();
        table.push(line);
        return;
      }

      const heading = line.match(/^(#{1,4})\s+(.+)$/);
      if (heading) {
        flushParagraph();
        flushList();
        flushTable();
        const level = heading[1].length;
        const text = heading[2].trim();
        if (level === 1) return;
        out.push(level === 2 ? `<h2>${inlineMarkdown(text)}</h2>` : `<h3>${inlineMarkdown(text)}</h3>`);
        return;
      }

      const bullet = line.match(/^[-*]\s+(.+)$/);
      const numbered = line.match(/^\d+\.\s+(.+)$/);
      if (bullet || numbered) {
        flushParagraph();
        flushTable();
        const nextType = numbered ? "ol" : "ul";
        if (list.length && listType !== nextType) flushList();
        listType = nextType;
        list.push(line);
        return;
      }

      flushList();
      flushTable();
      paragraph.push(line);
    });

    flushParagraph();
    flushList();
    flushTable();
    return out.join("\n");
  }

  function alignToRussianStructure(html) {
    const holder = document.createElement("div");
    holder.innerHTML = html;

    const firstH2 = holder.querySelector("h2");
    if (firstH2 && /abstract|résumé|ملخص/i.test(firstH2.textContent)) {
      const p = document.createElement("p");
      p.id = "abstract";
      p.innerHTML = `<strong>${firstH2.innerHTML}</strong>`;
      firstH2.replaceWith(p);
    }

    [...holder.querySelectorAll("h2")].forEach((h2) => {
      const text = h2.textContent.trim();
      const number = text.match(/^(\d+)\./);
      if (/^Introduction|^مقدمة/i.test(text)) h2.id = "introduction";
      else if (/^Conclusion|^خاتمة|^Conclusion/i.test(text)) return;
      else if (/Risk|Risques|المخاطر|إدارة المخاطر/i.test(text)) {
        h2.id = "risks";
        h2.innerHTML = h2.innerHTML.replace(/^\s*\d+\./, "14.");
      } else if (/Expected|Résultats attendus|النتائج المتوقعة/i.test(text)) {
        h2.id = "results";
        h2.innerHTML = h2.innerHTML.replace(/^\s*\d+\./, "15.");
      } else if (number) {
        const map = {
          1: "relevance",
          2: "goal",
          3: "methodology",
          4: "concept",
          5: "module",
          6: "water",
          7: "zoning",
          8: "plants",
          9: "soil",
          10: "pilot-plan",
          11: "metrics",
          12: "finance",
          13: "organization",
          14: "",
          15: "",
        };
        h2.id = map[number[1]] || "";
      }
      if (!h2.id && /^(\d+\.|Recommendations|Sources|Document Status|Vision|Conclusion|Recommandations|Sources|Note|الرؤية|التوصيات|المصادر|ملاحظة)/i.test(text)) {
        const h3 = document.createElement("h3");
        h3.innerHTML = h2.innerHTML;
        h2.replaceWith(h3);
      }
    });

    holder.querySelectorAll("[id]").forEach((node) => {
      node.style.scrollMarginTop = "104px";
    });

    if (!holder.querySelector("#results")) {
      const conclusion = [...holder.querySelectorAll("h2, h3")].find((node) => /^Conclusion|^خاتمة|^Conclusion/i.test(node.textContent.trim()));
      if (conclusion) {
        conclusion.id = "results";
        if (/^خاتمة/i.test(conclusion.textContent.trim())) conclusion.textContent = "15. النتائج المتوقعة والخاتمة";
        else conclusion.textContent = conclusion.textContent.replace(/^\s*/, "15. ");
      }
    }

    return holder.innerHTML;
  }

  async function loadPaper(lang) {
    if (lang === "ru") return ruPaper;
    if (cache[lang]) return cache[lang];
    let markdown = window.DREVO_ANALYTICS_TRANSLATIONS?.[lang] || "";
    if (!markdown) {
      const embedded = document.getElementById(`analytics-translation-${lang}`);
      if (embedded?.textContent) {
        try {
          markdown = JSON.parse(embedded.textContent);
        } catch (error) {}
      }
    }
    if (!markdown && mdSources[lang]) {
      const response = await fetch(mdSources[lang], { cache: "no-store" });
      markdown = await response.text();
    }
    if (!markdown) return ruPaper;
    markdown = markdown
      .replace(/1-3 km/g, "5-15 km")
      .replace(/1-3 km/g, "5-15 km")
      .replace(/minimum 1-3 km format/g, "minimum 5-15 km format")
      .replace(/1 à 3 km/g, "5 à 15 km")
      .replace(/1 à 3 km/g, "5 à 15 km")
      .replace(/1-3 km/g, lang === "fr" ? "5-15 km" : "5-15 km")
      .replace(/1 إلى 3/g, "5 إلى 15")
      .replace(/1 إلى 3/g, "5 إلى 15")
      .replace(/1 إلى 3 كيلومترات/g, "5 إلى 15 كيلومترا")
      .replace(/1 إلى 3 كيلومتر/g, "5 إلى 15 كيلومترا");
    cache[lang] = alignToRussianStructure(markdownToHtml(markdown));
    return cache[lang];
  }

  async function updateAnalyticsPaper(lang) {
    const normalized = ["ru", "en", "fr", "ar"].includes(lang) ? lang : "ru";
    const article = document.querySelector(".analytic-paper");
    const title = document.querySelector(".analytic-hero h1");
    const lead = document.querySelector(".analytic-hero .lead");
    if (!article) return;

    if (!ruPaper) ruPaper = article.innerHTML;
    if (title) title.textContent = paperTitles[normalized];
    if (lead) lead.textContent = paperLeads[normalized];
    article.innerHTML = await loadPaper(normalized);
    linkifyPlainUrls(article);
    document.documentElement.lang = normalized;
    document.documentElement.dir = normalized === "ar" ? "rtl" : "ltr";
  }

  window.updateAnalyticsPaper = updateAnalyticsPaper;

  document.addEventListener("DOMContentLoaded", () => {
    const current = localStorage.getItem("drevo-language") || localStorage.getItem("drevo-lang") || document.documentElement.lang || "ru";
    updateAnalyticsPaper(current);
    document.querySelectorAll(".lang-btn").forEach((button) => {
      button.addEventListener("click", () => {
        try {
          localStorage.setItem("drevo-language", button.dataset.lang);
        } catch (error) {}
        window.setTimeout(() => updateAnalyticsPaper(button.dataset.lang), 0);
      });
    });
  });
})();
