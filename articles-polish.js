(function () {
  const profiles = [
    {
      test: /туман|воздух|oazis|water|влага|fog/i,
      image: "../assets/morocco-fog-corridor-hero.png",
      labels: { ru: "Влага и туман", en: "Fog and moisture", fr: "Brouillard et humidite", ar: "الضباب والرطوبة" },
    },
    {
      test: /дерев|кустар|acacia|tamarix|плод|ягод|tree|shrub/i,
      image: "../assets/morocco-resilient-tree.jpg",
      labels: { ru: "Растительный каркас", en: "Plant framework", fr: "Structure vegetale", ar: "الهيكل النباتي" },
    },
    {
      test: /трава|мхи|лишайн|биокорк|почво|soil|grass|lichen/i,
      image: "../assets/biocrust-soil.jpg",
      labels: { ru: "Почва и биокорка", en: "Soil and biocrust", fr: "Sol et biocroute", ar: "التربة والقشرة الحيوية" },
    },
    {
      test: /водорос|компост|яма|органик|mulch|compost|algae/i,
      image: "../assets/seaweed-sand.png",
      labels: { ru: "Органика и компост", en: "Organic matter and compost", fr: "Matiere organique et compost", ar: "المادة العضوية والسماد" },
    },
    {
      test: /песк|соль|зон|схема|закреп|барьер|sand|salt|zone/i,
      image: "../assets/sand-fixation-strategy.png",
      labels: { ru: "Песок и защита", en: "Sand and protection", fr: "Sable et protection", ar: "الرمال والحماية" },
    },
    {
      test: /финанс|бюджет|эконом|cashflow|p&l|budget/i,
      image: "../assets/one-km-module.png",
      labels: { ru: "Модель и экономика", en: "Model and economics", fr: "Modele et economie", ar: "النموذج والاقتصاد" },
    },
  ];

  const fallback = [
    { image: "../assets/coastal-zones-map.png", labels: { ru: "Зоны коридора", en: "Corridor zones", fr: "Zones du corridor", ar: "مناطق الممر" } },
    { image: "../assets/root-water-system.png", labels: { ru: "Корни и вода", en: "Roots and water", fr: "Racines et eau", ar: "الجذور والمياه" } },
    { image: "../assets/zone-system.png", labels: { ru: "Системная схема", en: "System diagram", fr: "Schema du systeme", ar: "مخطط النظام" } },
  ];

  function currentLang() {
    return localStorage.getItem("drevo-lang") || document.documentElement.lang || "ru";
  }

  function formalize(text) {
    return text
      .replace(/[👉✅❌⚡🔥💡🧠🧭❗📏🧱🔽💧🌡️⏳🪱📍🌿🌳🌴🌵🌱🌫️🏜️🔁🔄✔️]/g, "")
      .replace(/\bтвоего проекта\b/gi, "проекта DREVO")
      .replace(/\bтвоём участке\b/gi, "проектном участке")
      .replace(/\bтвоем участке\b/gi, "проектном участке")
      .replace(/\bтвою дорогу\b/gi, "проектную дорогу")
      .replace(/\bТВОЮ ДОРОГУ\b/g, "ПРОЕКТНУЮ ДОРОГУ")
      .replace(/\bтвоей карты\b/gi, "данной карты")
      .replace(/\bэтой карты\b/gi, "данной карты")
      .replace(/\bрекомендую\b/gi, "рекомендуется")
      .replace(/\bможно заявить\b/gi, "можно представить")
      .replace(/\bВот где большинство ломается\.?/gi, "Критический участок реализации.")
      .replace(/\bжёсткая правда\b/gi, "Практическое ограничение")
      .replace(/\bчестный вывод\b/gi, "Практический вывод")
      .replace(/\bсамая сильная идея\b/gi, "Ключевая проектная идея")
      .replace(/\s+→\s+/g, " -> ")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function polishTextNodes() {
    document.querySelectorAll(".source-article h2, .source-article h3, .source-article p, .source-article li, .article-hero h1, .article-hero .lead").forEach((node) => {
      if (!node.dataset.originalFormalText) node.dataset.originalFormalText = formalize(node.textContent.trim());
      if ((document.documentElement.lang || "ru") === "ru") node.textContent = node.dataset.originalFormalText;
    });
  }

  function classifyParagraphs() {
    document.querySelectorAll(".source-article p").forEach((node) => {
      const text = node.textContent.trim();
      node.classList.remove("article-subhead", "article-step", "article-warning", "article-flow-line");
      if (!text) return;
      if (/^\d+\./.test(text)) node.classList.add("article-step");
      if (/ошибк|не делать|риск|ограничение|критич|avoid|risk/i.test(text)) node.classList.add("article-warning");
      if (/->|→|=/.test(text) && text.length < 160) node.classList.add("article-flow-line");
      if (
        text.length < 96 &&
        (/[:：]$/.test(text) || /размер|слои|вода|сроки|вывод|идея|ошибк|зона|этап|приоритет|модель|логика|бюджет|система|таблица/i.test(text))
      ) {
        node.classList.add("article-subhead");
      }
    });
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

  const tableLabels = {
    ru: {
      title: "Практическая матрица видов",
      note: "Материал исходника был преобразован из последовательного списка в таблицу, чтобы сравнение видов, воды, соли, тени и уровня было читаемым.",
      headers: ["Вид", "Латинское название", "Вода", "Соль", "Тень", "Уровень", "Комментарий"],
      level: "Уровень",
      yes: "да",
      no: "нет",
      partial: "частично",
    },
    en: {
      title: "Practical Species Matrix",
      note: "The source material has been converted from a sequential list into a table so species, water demand, salt tolerance, shade and stage can be compared clearly.",
      headers: ["Species", "Latin name", "Water", "Salt", "Shade", "Stage", "Comment"],
      level: "Stage",
      yes: "yes",
      no: "no",
      partial: "partial",
    },
    fr: {
      title: "Matrice pratique des especes",
      note: "Le materiel source a ete transforme d'une liste sequentielle en tableau afin de comparer clairement les especes, l'eau, le sel, l'ombre et le niveau.",
      headers: ["Espece", "Nom latin", "Eau", "Sel", "Ombre", "Niveau", "Commentaire"],
      level: "Niveau",
      yes: "oui",
      no: "non",
      partial: "partiel",
    },
    ar: {
      title: "مصفوفة عملية للأنواع",
      note: "تم تحويل المادة الأصلية من قائمة متتابعة إلى جدول واضح للمقارنة بين الأنواع واحتياج الماء وتحمل الملح والظل ومرحلة الاستخدام.",
      headers: ["النوع", "الاسم اللاتيني", "الماء", "الملح", "الظل", "المرحلة", "ملاحظة"],
      level: "المرحلة",
      yes: "نعم",
      no: "لا",
      partial: "جزئي",
    },
  };

  const valueTranslations = {
    "средне": { en: "medium", fr: "moyen", ar: "متوسط" },
    "низко": { en: "low", fr: "faible", ar: "منخفض" },
    "очень низко": { en: "very low", fr: "tres faible", ar: "منخفض جدا" },
    "средне-высоко": { en: "medium-high", fr: "moyen-eleve", ar: "متوسط إلى مرتفع" },
    "средне–высоко": { en: "medium-high", fr: "moyen-eleve", ar: "متوسط إلى مرتفع" },
    "высоко": { en: "high", fr: "eleve", ar: "مرتفع" },
    "высокая": { en: "high", fr: "elevee", ar: "مرتفعة" },
    "низко-средне": { en: "low-medium", fr: "faible-moyen", ar: "منخفض إلى متوسط" },
    "низко–средне": { en: "low-medium", fr: "faible-moyen", ar: "منخفض إلى متوسط" },
    "да": { en: "yes", fr: "oui", ar: "نعم" },
    "нет": { en: "no", fr: "non", ar: "لا" },
    "частично": { en: "partial", fr: "partiel", ar: "جزئي" },
    "основа оазиса": { en: "oasis foundation", fr: "base de l'oasis", ar: "أساس الواحة" },
    "один из лучших": { en: "one of the best", fr: "l'un des meilleurs", ar: "من أفضل الخيارات" },
    "устойчив": { en: "resilient", fr: "resistant", ar: "مقاوم" },
    "почти дикое": { en: "almost wild", fr: "presque sauvage", ar: "شبه بري" },
    "экстремум": { en: "extreme conditions", fr: "conditions extremes", ar: "للظروف القصوى" },
    "быстро растёт": { en: "fast growth", fr: "croissance rapide", ar: "نمو سريع" },
    "классика": { en: "classic option", fr: "option classique", ar: "خيار تقليدي" },
    "под тенью": { en: "under shade", fr: "sous ombre", ar: "تحت الظل" },
    "любит сухость": { en: "prefers dry conditions", fr: "prefere la secheresse", ar: "يفضل الجفاف" },
    "требует ухода": { en: "requires care", fr: "demande un suivi", ar: "يتطلب عناية" },
    "чувствителен": { en: "sensitive", fr: "sensible", ar: "حساس" },
    "требует воды": { en: "requires water", fr: "demande de l'eau", ar: "يحتاج إلى ماء" },
    "устойчивее яблони": { en: "more resilient than apple", fr: "plus resistant que le pommier", ar: "أكثر مقاومة من التفاح" },
    "только в микроклимате": { en: "only in a microclimate", fr: "seulement en microclimat", ar: "فقط في مناخ محلي" },
    "контроль соли": { en: "salt control required", fr: "controle du sel requis", ar: "يتطلب ضبط الملوحة" },
    "легче цитрусов": { en: "easier than most citrus", fr: "plus facile que les autres agrumes", ar: "أسهل من معظم الحمضيات" },
    "жаростойкий": { en: "heat tolerant", fr: "resistant a la chaleur", ar: "مقاوم للحرارة" },
    "устойчивее": { en: "more resilient", fr: "plus resistant", ar: "أكثر مقاومة" },
    "адаптивна": { en: "adaptive", fr: "adaptable", ar: "متكيفة" },
    "требует защиты": { en: "requires protection", fr: "demande une protection", ar: "يتطلب حماية" },
    "только в системе": { en: "only within a protected system", fr: "uniquement dans un systeme protege", ar: "فقط داخل نظام محمي" },
    "сложно": { en: "difficult; experimental", fr: "difficile; experimental", ar: "صعب؛ تجريبي" },
    "лиана": { en: "climbing crop", fr: "plante grimpante", ar: "نبات متسلق" },
    "отлично подходит": { en: "well suited", fr: "tres adapte", ar: "مناسب جدا" },
    "требует тепла": { en: "requires heat", fr: "demande de la chaleur", ar: "يتطلب حرارة" },
    "подходит": { en: "suitable", fr: "adapte", ar: "مناسب" },
    "можно": { en: "possible", fr: "possible", ar: "ممكن" },
    "почти дикая": { en: "almost wild", fr: "presque sauvage", ar: "شبه بري" },
  };

  const speciesTranslations = {
    "Финиковая пальма": { en: "Date palm", fr: "Palmier dattier", ar: "نخيل التمر" },
    "Инжир": { en: "Fig", fr: "Figuier", ar: "التين" },
    "Гранат": { en: "Pomegranate", fr: "Grenadier", ar: "الرمان" },
    "Зизифус": { en: "Jujube", fr: "Jujubier", ar: "السدر" },
    "Зизифус Христов": { en: "Christ's thorn jujube", fr: "Jujubier du Christ", ar: "السدر الشوكي" },
    "Шелковица": { en: "Mulberry", fr: "Murier", ar: "التوت" },
    "Олива": { en: "Olive", fr: "Olivier", ar: "الزيتون" },
    "Виноград": { en: "Grape", fr: "Vigne", ar: "العنب" },
    "Миндаль": { en: "Almond", fr: "Amandier", ar: "اللوز" },
    "Рожковое дерево": { en: "Carob", fr: "Caroubier", ar: "الخروب" },
    "Персик": { en: "Peach", fr: "Pecher", ar: "الخوخ" },
    "Абрикос": { en: "Apricot", fr: "Abricotier", ar: "المشمش" },
    "Слива": { en: "Plum", fr: "Prunier", ar: "البرقوق" },
    "Айва": { en: "Quince", fr: "Cognassier", ar: "السفرجل" },
    "Яблоня": { en: "Apple", fr: "Pommier", ar: "التفاح" },
    "Груша": { en: "Pear", fr: "Poirier", ar: "الإجاص" },
    "Апельсин": { en: "Orange", fr: "Oranger", ar: "البرتقال" },
    "Лимон": { en: "Lemon", fr: "Citronnier", ar: "الليمون" },
    "Мандарин": { en: "Mandarin", fr: "Mandarinier", ar: "اليوسفي" },
    "Грейпфрут": { en: "Grapefruit", fr: "Pamplemoussier", ar: "الكريب فروت" },
    "Лайм": { en: "Lime", fr: "Limettier", ar: "الليمون الأخضر" },
    "Гуава": { en: "Guava", fr: "Goyavier", ar: "الجوافة" },
    "Манго": { en: "Mango", fr: "Manguier", ar: "المانجو" },
    "Папайя": { en: "Papaya", fr: "Papayer", ar: "البابايا" },
    "Банан": { en: "Banana", fr: "Bananier", ar: "الموز" },
    "Авокадо": { en: "Avocado", fr: "Avocatier", ar: "الأفوكادو" },
    "Личи": { en: "Lychee", fr: "Litchi", ar: "الليتشي" },
    "Маракуйя": { en: "Passion fruit", fr: "Fruit de la passion", ar: "فاكهة العاطفة" },
    "Драгон фрукт": { en: "Dragon fruit", fr: "Fruit du dragon", ar: "فاكهة التنين" },
    "Тамаринд": { en: "Tamarind", fr: "Tamarinier", ar: "التمر الهندي" },
    "Саподилла": { en: "Sapodilla", fr: "Sapotillier", ar: "السابوديلا" },
    "Джекфрут": { en: "Jackfruit", fr: "Jacquier", ar: "الجاك فروت" },
    "Карамбола": { en: "Star fruit", fr: "Carambolier", ar: "الكرمبولا" },
    "Гранadilla": { en: "Granadilla", fr: "Grenadille", ar: "الجراناديلا" },
    "Фейхоа": { en: "Feijoa", fr: "Feijoa", ar: "الفيجوا" },
    "Хурма": { en: "Persimmon", fr: "Kaki", ar: "الكاكي" },
    "Черимойя": { en: "Cherimoya", fr: "Cherimolier", ar: "الشيريمويا" },
    "Опунция": { en: "Prickly pear", fr: "Figuier de Barbarie", ar: "التين الشوكي" },
    "Каперсы": { en: "Caper", fr: "Caprier", ar: "القبار" },
  };

  function translateValue(value, lang, dict = valueTranslations) {
    const text = String(value || "").trim();
    if (lang === "ru") return text;
    return dict[text]?.[lang] || text;
  }

  function renderSequentialTables() {
    document.querySelectorAll(".source-article section").forEach((section) => {
      if (section.querySelector(".auto-species-table")) {
        updateSequentialTables();
        return;
      }
      const paragraphs = Array.from(section.querySelectorAll(":scope > p"));
      const start = paragraphs.findIndex((p, index) => {
        const next = paragraphs.slice(index, index + 7).map((node) => node.textContent.trim().toLowerCase());
        return next[0] === "вид" && next[1].includes("латин") && next[2] === "вода" && next[3] === "соль";
      });
      if (start < 0) return;
      const isLatinName = (text) => /[A-Z][a-z]+/.test(text || "");
      const isStopLine = (text) => /^уровни:?$/i.test(text || "") || /как использовать таблицу/i.test(text || "");
      const isNextRow = (index) => {
        if (index + 1 >= paragraphs.length) return false;
        const first = paragraphs[index].textContent.trim();
        const second = paragraphs[index + 1].textContent.trim();
        return first && !isStopLine(first) && isLatinName(second);
      };
      const rows = [];
      let cursor = start + 7;
      while (cursor + 1 < paragraphs.length && isNextRow(cursor)) {
        let next = cursor + 2;
        while (next < paragraphs.length && !isStopLine(paragraphs[next].textContent.trim()) && !isNextRow(next)) next += 1;
        const values = paragraphs.slice(cursor, next).map((node) => node.textContent.trim()).filter(Boolean);
        if (values.length < 5) break;
        let stage = values[5] || "";
        let comment = values.slice(6).join(" / ");
        if (values.length === 6 && !/^\d+$/.test(stage)) {
          comment = stage;
          stage = /сложно|эксперимент|требует/i.test(comment) ? "4" : "3";
        }
        rows.push([values[0], values[1], values[2] || "", values[3] || "", values[4] || "", stage, comment]);
        cursor = next;
      }
      if (rows.length < 3) return;

      const labels = tableLabels[currentLang()] || tableLabels.ru;
      const block = document.createElement("div");
      block.className = "auto-species-table";
      block.dataset.rows = JSON.stringify(rows);
      block.innerHTML = `
        <div class="auto-table-head">
          <h3></h3>
          <p></p>
        </div>
        <div class="species-table-wrap">
          <table class="species-table compact-species-table">
            <thead><tr></tr></thead>
            <tbody></tbody>
          </table>
        </div>
      `;
      paragraphs[start].before(block);
      paragraphs.slice(start, cursor).forEach((p) => p.remove());
      updateOneSequentialTable(block, labels);
    });
  }

  function updateSequentialTables() {
    const labels = tableLabels[currentLang()] || tableLabels.ru;
    document.querySelectorAll(".auto-species-table").forEach((block) => updateOneSequentialTable(block, labels));
  }

  function updateOneSequentialTable(block, labels) {
    const lang = currentLang();
    const rows = JSON.parse(block.dataset.rows || "[]");
    block.querySelector(".auto-table-head h3").textContent = labels.title;
    block.querySelector(".auto-table-head p").textContent = labels.note;
    const head = block.querySelector("thead tr");
    head.innerHTML = labels.headers.map((header) => `<th>${header}</th>`).join("");
    const body = block.querySelector("tbody");
    body.innerHTML = rows.map((row) => {
      const cells = row.map((value, index) => {
        let text = value;
        if (index === 0) text = translateValue(value, lang, speciesTranslations);
        if ([2, 3, 4, 6].includes(index)) text = translateValue(value, lang);
        const className = index === 5 ? " class=\"stage-cell\"" : "";
        return `<td${className}>${text}</td>`;
      });
      return `<tr>${cells.join("")}</tr>`;
    }).join("");
  }

  function looksLikeArticleHeading(text) {
    const clean = String(text || "").trim();
    if (!clean) return false;
    return (
      clean.length < 96 &&
      (/[:：]$/.test(clean) ||
        /шаг|суть|что|как|зачем|главн|принцип|реализм|вывод|итог|ошиб|рекоменд|архитектур|логик|приоритет|услов|уровень|зона|этап|модель|бюджет|система|таблиц/i.test(clean) ||
        /^[🔷🌫️🌳🌱🌿💧⚡🔥💡🧠❗🟢🟤🔵]/.test(clean))
    );
  }

  function isListLikeLine(text) {
    const clean = String(text || "").trim();
    if (!clean || clean.length > 90) return false;
    if (looksLikeArticleHeading(clean)) return false;
    return !/[.!?…]$/.test(clean) || /^\d+[.)]/.test(clean);
  }

  function cleanNarrativeText(text) {
    return formalize(String(text || ""))
      .replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, "")
      .replace(/[\uFFFD]/g, "")
      .replace(/^[\s\u25A0-\u25FF]+/u, "")
      .replace(/^[^\p{L}\p{N}]+/u, "")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function enhanceArticleNarrative() {
    const sourceTitleLabels = {
      ru: "Статья DREVO",
      en: "DREVO Article",
      fr: "Article DREVO",
      ar: "مقال DREVO"
    };

    document.querySelectorAll(".source-article section").forEach((section) => {
      const title = section.querySelector(".source-title");
      if (title) {
        title.classList.add("article-kicker-title");
        title.dataset.ruText = sourceTitleLabels.ru;
        title.textContent = sourceTitleLabels[currentLang()] || sourceTitleLabels.en;
      }
      if (section.classList.contains("article-narrative-ready")) return;
      if (section.querySelector(".localized-article")) return;

      const nodes = Array.from(section.children).filter((node) => node.tagName === "P");
      if (nodes.length < 8) {
        section.classList.add("article-narrative-ready");
        return;
      }

      let currentBlock = null;
      const makeBlock = (headingText) => {
        const block = document.createElement("div");
        block.className = "article-editorial-section";
        if (headingText) {
          const h = document.createElement("h3");
          h.textContent = headingText;
          h.dataset.ruText = headingText;
          block.append(h);
        }
        section.append(block);
        return block;
      };

      const appendList = (block, listItems) => {
        if (!listItems.length) return;
        const list = document.createElement("ul");
        list.className = "article-points";
        listItems.forEach((p) => {
          const li = document.createElement("li");
          li.textContent = p.textContent.trim();
          li.dataset.ruText = p.dataset.ruText || p.textContent.trim();
          list.append(li);
          p.remove();
        });
        block.append(list);
      };

      let pendingList = [];
      nodes.forEach((p, index) => {
        const text = cleanNarrativeText(p.textContent);
        if (!text) {
          p.remove();
          return;
        }
        p.textContent = text;
        const heading = looksLikeArticleHeading(text);
        if (heading || !currentBlock) {
          if (currentBlock) appendList(currentBlock, pendingList);
          pendingList = [];
          currentBlock = makeBlock(heading ? text : "");
          if (heading) {
            p.remove();
            return;
          }
        }

        if (isListLikeLine(text)) {
          pendingList.push(p);
          return;
        }

        appendList(currentBlock, pendingList);
        pendingList = [];
        p.classList.add(index === 0 ? "article-lede-paragraph" : "article-copy-paragraph");
        currentBlock.append(p);
      });
      if (currentBlock) appendList(currentBlock, pendingList);

      const blocks = Array.from(section.querySelectorAll(".article-editorial-section"));
      blocks.forEach((block, index) => {
        if (index === 0) block.classList.add("is-opening-section");
        if (/вывод|итог|реализм|огранич|ошиб|риск|прямо|важно/i.test(block.querySelector("h3")?.textContent || "")) {
          block.classList.add("is-key-section");
        }
      });

      section.classList.add("article-narrative-ready");
    });
  }

  const genericTableHeadings = new Set([
    "Вид",
    "Латинское название",
    "Вода",
    "Соль",
    "Тень",
    "Уровень",
    "Комментарий",
    "Тип",
    "Условия",
    "Основная функция",
    "Зона",
    "Роль",
    "Корни",
    "Где",
    "Назначение",
    "Параметр",
    "Значение",
    "Расстояние",
    "Влияние соли",
    "Что происходит",
    "Высота пояса",
    "1.5–2H",
    "3–6H",
    "6–10H",
    "Зона от береговой линии",
    "Что сажать",
  ]);

  const genericTableTitles = {
    ru: "Проектная таблица данных",
    en: "Project data table",
    fr: "Tableau de donnees du projet",
    ar: "جدول بيانات المشروع",
  };

  const contextualTableTitles = [
    {
      test: /плод|fruit|verger|فاكه|ثمار/i,
      labels: {
        ru: "Таблица плодовых деревьев",
        en: "Fruit Tree Matrix",
        fr: "Tableau des arbres fruitiers",
        ar: "جدول أشجار الفاكهة"
      }
    },
    {
      test: /тен|тень|shade|ombre|ظل/i,
      labels: {
        ru: "Таблица растений для тени",
        en: "Shade Planting Matrix",
        fr: "Tableau des plantations d'ombre",
        ar: "جدول نباتات الظل"
      }
    },
    {
      test: /кустар|shrub|arbuste|شجيرات/i,
      labels: {
        ru: "Таблица кустарников и защитных посадок",
        en: "Shrub and Shelter Planting Matrix",
        fr: "Tableau des arbustes et haies de protection",
        ar: "جدول الشجيرات والأحزمة الواقية"
      }
    },
    {
      test: /трава|злак|grass|herbe|graminee|أعشاب/i,
      labels: {
        ru: "Таблица трав и почвопокровных видов",
        en: "Grass and Groundcover Matrix",
        fr: "Tableau des graminees et couvre-sols",
        ar: "جدول الأعشاب والغطاء الأرضي"
      }
    },
    {
      test: /соль|salt|sel|ملح|ملوحة/i,
      labels: {
        ru: "Таблица солеустойчивых видов",
        en: "Salt-Tolerant Species Matrix",
        fr: "Tableau des especes tolerantes au sel",
        ar: "جدول الأنواع المتحملة للملوحة"
      }
    },
    {
      test: /пес|sand|sable|رمل/i,
      labels: {
        ru: "Таблица стабилизации песка",
        en: "Sand Stabilization Matrix",
        fr: "Tableau de stabilisation des sables",
        ar: "جدول تثبيت الرمال"
      }
    },
    {
      test: /биокор|почв|soil|sol|تربة/i,
      labels: {
        ru: "Таблица восстановления почвы",
        en: "Soil Regeneration Matrix",
        fr: "Tableau de regeneration des sols",
        ar: "جدول استصلاح التربة"
      }
    },
    {
      test: /вода|туман|water|fog|eau|brouillard|ماء|ضباب/i,
      labels: {
        ru: "Таблица водной логики проекта",
        en: "Project Water Logic Matrix",
        fr: "Tableau de la logique hydrique",
        ar: "جدول المنطق المائي للمشروع"
      }
    },
  ];

  function contextualTableTitle(headers, lang) {
    const title = document.querySelector(".article-hero h1")?.textContent || "";
    const text = `${title} ${headers.join(" ")}`;
    if (/плод|fruit|verger|فاكه|ثمار/i.test(text) && /тен|тень|shade|ombre|ظل/i.test(text)) {
      const labels = {
        ru: "Таблица плодовых деревьев для тени",
        en: "Shade Fruit Tree Matrix",
        fr: "Tableau des arbres fruitiers d'ombrage",
        ar: "جدول أشجار الفاكهة للظل"
      };
      return labels[lang] || labels.en;
    }
    const matches = contextualTableTitles.filter((item) => item.test.test(text));
    const selected = matches.find((item) => /тен|тень|shade|ombre|ظل/i.test(item.test.source) && /тен|тень|shade|ombre|ظل/i.test(text)) || matches[0];
    return selected?.labels?.[lang] || genericTableTitles[lang] || genericTableTitles.en;
  }

  function isGenericHeader(text) {
    return genericTableHeadings.has(String(text || "").trim());
  }

  function isLikelySectionBreak(text) {
    const clean = String(text || "").trim();
    return (
      !clean ||
      /^[-—]+$/.test(clean) ||
      /^(Уровни|Главный принцип|Как использовать|Вывод|Итог|Что это даёт|Суть|Важно|Важное уточнение|Пример|Как правильно думать|Правильный подход|Практический перевод|Что это значит|Если считать|Моя практическая рекомендация|Ключевая поправка|Рекомендация|Условия):?$/i.test(clean) ||
      /^(Эти диапазоны|Это не универсальная|На побережье|Для пилота|Самая большая ошибка)/i.test(clean) ||
      /^[🟢🟤🔵🔷⚡🔥💡🧠❗]/.test(clean)
    );
  }

  function renderGenericSequentialTables() {
    document.querySelectorAll(".source-article section").forEach((section) => {
      if (section.querySelector(".auto-generic-table")) return;
      if (section.querySelector(".auto-species-table")) return;

      let paragraphs = Array.from(section.querySelectorAll(":scope > p"));
      let guard = 0;
      while (guard < 8) {
        guard += 1;
        paragraphs = Array.from(section.querySelectorAll(":scope > p"));
        const start = paragraphs.findIndex((p, index) => {
          const current = p.textContent.trim();
          const next = paragraphs[index + 1]?.textContent.trim();
          return isGenericHeader(current) && isGenericHeader(next);
        });
        if (start < 0) return;

        const headers = [];
        let cursor = start;
        while (cursor < paragraphs.length && isGenericHeader(paragraphs[cursor].textContent.trim()) && headers.length < 8) {
          headers.push(paragraphs[cursor].textContent.trim());
          cursor += 1;
        }
        if (headers.length < 2) return;

        const values = [];
        while (cursor < paragraphs.length) {
          const text = paragraphs[cursor].textContent.trim();
          if (text === headers[0] || (isGenericHeader(text) && isGenericHeader(paragraphs[cursor + 1]?.textContent.trim()))) break;
          if (isLikelySectionBreak(text)) break;
          values.push(text);
          cursor += 1;
        }
        const rowCount = Math.floor(values.length / headers.length);
        if (rowCount < 2) {
          paragraphs[start].classList.add("article-subhead");
          return;
        }

        const rows = [];
        for (let i = 0; i < rowCount * headers.length; i += headers.length) {
          rows.push(values.slice(i, i + headers.length));
        }
        const lang = currentLang();
        const tableTitle = contextualTableTitle(headers, lang);
        const block = document.createElement("div");
        block.className = "auto-generic-table";
        block.innerHTML = `
          <div class="auto-table-head">
            <h3 data-ru-text="${contextualTableTitle(headers, "ru")}">${tableTitle}</h3>
          </div>
          <div class="species-table-wrap">
            <table class="species-table compact-species-table">
              <thead><tr>${headers.map((header) => `<th>${header}</th>`).join("")}</tr></thead>
              <tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody>
            </table>
          </div>
        `;
        paragraphs[start].before(block);
        paragraphs.slice(start, start + headers.length + rowCount * headers.length).forEach((p) => p.remove());
      }
    });
  }

  const articleVisualAssets = {
      "integrirovannyy-proekt-vosstanovleniya-pribrezhnoy-polosy": [
          "../assets/morocco-master-plan-map.png",
          "../assets/article-source/road-corridor-02-ocean-fog.jpg",
          "../assets/article-source/road-corridor-01-fog-collectors.jpg",
          "../assets/article-source/road-corridor-03-roadside-swales.png"
      ],
      "integrated-coastal-restoration-productive-landscape-project": [
          "../assets/vision-2100-zones-en.png",
          "../assets/six-ecological-zones-fr-en.png",
          "../assets/solar-desalination-plant.png",
          "../assets/seaweed-sand.png"
      ],
      "shema-zon-ot-okeana": [
          "../assets/article-source/travy-ot-okeana-po-zonam-source-01.jpg",
          "../assets/coastal-zones-map.png",
          "../assets/article-source/5-zon-standart-dlya-pribrezhnoy-pustyni-2.png",
          "../assets/article-source/road-corridor-03-roadside-swales.png"
      ],
      "1-bioskreplenie-luchshee-reshenie": [
          "../assets/article-source/1-bioskreplenie-luchshee-reshenie-source-01.jpg",
          "../assets/article-source/1-bioskreplenie-luchshee-reshenie-source-04.jpg",
          "../assets/article-source/1-bioskreplenie-luchshee-reshenie-source-05.jpg",
          "../assets/article-source/1-bioskreplenie-luchshee-reshenie-source-09.jpg"
      ],
      "1-logika-ekonomiki": [
          "../assets/article-source/1-logika-ekonomiki-source-01.jpg",
          "../assets/article-source/godovoy-plan-chatgpt-10-solar-desalination.jpg",
          "../assets/article-source/algae-source-07-seaweed-farm.jpg",
          "../assets/article-source/godovoy-plan-chatgpt-15-shade-nursery.png"
      ],
      "1-obschaya-logika-byudzheta": [
          "../assets/article-source/1-obschaya-logika-byudzheta-1.png",
          "../assets/article-source/1-obschaya-logika-byudzheta-2.png",
          "../assets/article-source/1-obschaya-logika-byudzheta-3.png",
          "../assets/article-source/1-obschaya-logika-byudzheta-4.jpg"
      ],
      "realnyy-masshtab-15-km-sobstvennoe-proizvodstvo-vodorosley": [
          "../assets/article-source/real-scale-15km-01-ulva-rope.jpg",
          "../assets/article-source/real-scale-15km-03-desalination.jpg",
          "../assets/article-source/real-scale-15km-04-nursery.webp",
          "../assets/article-source/real-scale-15km-06-biocrust.jpg"
      ],
      "zelenyy-koridor-vdol-trassy-west-sahara-coastal-road": [
          "../assets/article-source/road-corridor-01-fog-collectors.jpg",
          "../assets/article-source/road-corridor-02-ocean-fog.jpg",
          "../assets/article-source/road-corridor-03-roadside-swales.png",
          "../assets/article-source/road-corridor-04-bunds.jpg"
      ],
      "3-tipa-zakrepleniya-peska": [
          "../assets/article-source/3-tipa-zakrepleniya-peska-source-08.jpg",
          "../assets/article-source/3-tipa-zakrepleniya-peska-source-05.jpg",
          "../assets/article-source/3-tipa-zakrepleniya-peska-source-01.jpg"
      ],
      "raznye-celevye-verhnie-sloi-po-6-zonam": [
          "../assets/article-source/3-tipa-zakrepleniya-peska-source-17.png",
          "../assets/article-source/3-tipa-zakrepleniya-peska-source-01.jpg",
          "../assets/article-source/3-tipa-zakrepleniya-peska-source-05.jpg"
      ],
      "zhestkiy-spisok-nedostayuschih-faktorov": [
          "../assets/article-source/3-tipa-zakrepleniya-peska-source-03.jpg",
          "../assets/article-source/3-tipa-zakrepleniya-peska-source-04.jpg",
          "../assets/article-source/3-tipa-zakrepleniya-peska-source-05.jpg"
      ],
      "inzhenernaya-shema-relefa-po-6-zonam": [
          "../assets/article-source/3-tipa-zakrepleniya-peska-source-10.jpg",
          "../assets/article-source/3-tipa-zakrepleniya-peska-source-13.jpg",
          "../assets/article-source/3-tipa-zakrepleniya-peska-source-19.jpg"
      ],
      "5-zon-standart-dlya-pribrezhnoy-pustyni": [
          "../assets/article-source/5-zon-standart-dlya-pribrezhnoy-pustyni-3.png",
          "../assets/article-source/china-principle-47-wind-fence.jpg",
          "../assets/article-source/1-bioskreplenie-luchshee-reshenie-source-04.jpg",
          "../assets/fruit-source-pomegranate.jpg"
      ],
      "bazovyy-princip-kitaya": [
          "../assets/article-source/china-principle-47-straw-grid-wide.jpg",
          "../assets/article-source/china-principle-47-straw-grid-work.jpg",
          "../assets/article-source/china-principle-47-biocrust.jpg",
          "../assets/article-source/china-principle-47-fog-nets.jpg"
      ],
      "derevya-kotorye-mogut-rabotat-na-glubinnoy-vlage": [
          "../assets/article-source/deep-moisture-date-oasis.jpeg",
          "../assets/article-source/deep-moisture-roots.jpg",
          "../assets/article-source/deep-moisture-acacia.jpg",
          "../assets/article-source/deep-moisture-tamarisk.jpg"
      ],
      "drevo-minimalnyy-oazis-low-budget": [
          "../assets/article-source/drevo-minimalnyy-oazis-low-budget-source-03.png",
          "../assets/article-source/drevo-minimalnyy-oazis-low-budget-source-04.jpg",
          "../assets/article-source/budget-1km-05-zai-pits.png",
          "../assets/article-source/budget-1km-13-morocco-corridor.png"
      ],
      "drevo-oazis-iz-vozduha-west-sahara-model": [
          "../assets/article-source/oasis-air-45-fog-morocco.jpg",
          "../assets/article-source/oasis-air-45-fog-nets.jpg",
          "../assets/article-source/oasis-air-45-swales.png",
          "../assets/article-source/oasis-air-45-desert-tree.jpg"
      ],
      "edinaya-tablica-griby-bakterii-kompost-po-zonam": [
          "../assets/article-source/griby-bakterii-kompost-source-07.jpg",
          "../assets/article-source/griby-bakterii-kompost-source-01.jpg",
          "../assets/article-source/griby-bakterii-kompost-source-05.png",
          "../assets/article-source/griby-bakterii-kompost-source-08.jpg"
      ],
      "edinaya-tablica-mhi-lishayniki-biokorka-po-zonam": [
          "../assets/article-source/mhi-lishayniki-source-05.jpg",
          "../assets/article-source/mhi-lishayniki-source-03.jpg",
          "../assets/article-source/mhi-lishayniki-source-01.jpg",
          "../assets/article-source/mhi-lishayniki-source-06.jpg"
      ],
      "edinaya-tablica-trav-kormovye-sedobnye": [
          "../assets/article-source/sedobnye-i-kormovye-travy-source-5.png",
          "../assets/article-source/sedobnye-i-kormovye-travy-source-2.jpg",
          "../assets/article-source/sedobnye-i-kormovye-travy-2.png"
      ],
      "edinaya-tablica-trav-pochvoobrazuyuschie-kormovye-sedobnye": [
          "../assets/article-source/pochvoobrazuyuschie-travy-source-8.jpg",
          "../assets/article-source/sedobnye-i-kormovye-travy-source-3.jpg",
          "../assets/article-source/sedobnye-i-kormovye-travy-source-4.jpg",
          "../assets/article-source/pochvoobrazuyuschie-travy-source-2.jpg"
      ],
      "finansovaya-tablica-p-l-cashflow-30-km": [
          "../assets/article-source/finansovaya-tablica-p-l-cashflow-30-km-source-01.jpg",
          "../assets/article-source/godovoy-plan-chatgpt-10-solar-desalination.jpg",
          "../assets/article-source/algae-source-07-seaweed-farm.jpg",
          "../assets/article-source/godovoy-plan-chatgpt-15-shade-nursery.png"
      ],
      "glavnyy-istochnik-vody-tuman-s-okeana": [
          "../assets/morocco-fog-corridor-hero.png",
          "../assets/air-ocean-fog.jpg",
          "../assets/air-coastal-fog-dunes.jpg",
          "../assets/air-water-cycle-diagram.jpg"
      ],
      "godovoy-plan-12-mesyacev": [
          "../assets/article-source/godovoy-plan-chatgpt-07-zai-half-moon.png",
          "../assets/article-source/godovoy-plan-chatgpt-05-windbreak-fence.png",
          "../assets/article-source/godovoy-plan-chatgpt-10-solar-desalination.jpg",
          "../assets/article-source/godovoy-plan-chatgpt-13-biocrust.JPG",
          "../assets/article-source/godovoy-plan-chatgpt-15-shade-nursery.png"
      ],
      "how-trees-drink-air": [
          "../assets/air-ocean-fog.jpg",
          "../assets/air-dew-leaves.jpg",
          "../assets/air-tree-water-collection.jpg",
          "../assets/air-biocrust-soil.jpg"
      ],
      "kak-realno-rasprostranyaetsya-sol": [
          "../assets/article-source/kak-realno-rasprostranyaetsya-sol-3.png",
          "../assets/article-source/kak-realno-rasprostranyaetsya-sol-2.png",
          "../assets/article-source/china-principle-47-wind-fence.jpg",
          "../assets/article-source/road-corridor-03-roadside-swales.png"
      ],
      "zony-posadki": [
          "../assets/coastal-zones-map.png",
          "../assets/article-source/china-principle-47-wind-fence.jpg",
          "../assets/fruit-source-pomegranate.jpg",
          "../assets/fruit-source-citrus-tree.jpg"
      ],
      "kuchi-vs-yamy-realnoe-sravnenie": [
          "../assets/article-source/griby-bakterii-kompost-source-05.png",
          "../assets/article-source/griby-bakterii-kompost-source-08.jpg",
          "../assets/article-source/kuchi-vs-yamy-realnoe-sravnenie-3.png",
          "../assets/article-source/griby-bakterii-kompost-source-10.png"
      ],
      "kultivaciya-morskih-vodorosley": [
          "../assets/article-source/algae-source-06-aquaculture.jpg",
          "../assets/article-source/kultivaciya-morskih-vodorosley-source-01.png",
          "../assets/article-source/kultivaciya-morskih-vodorosley-source-02.png"
      ],
      "luchshie-vodorosli-dlya-pochvoobrazovaniya": [
          "../assets/article-source/luchshie-vodorosli-dlya-pochvoobrazovaniya-source-06.png",
          "../assets/article-source/luchshie-vodorosli-dlya-pochvoobrazovaniya-source-04.jpg",
          "../assets/article-source/luchshie-vodorosli-dlya-pochvoobrazovaniya-source-10.jpg"
      ],
      "maksimalnaya-tablica-kustarnikov-zapadnaya-sahara-poberezhe": [
          "../assets/article-source/maksimalnaya-tablica-kustarnikov-zapadnaya-sahara-poberezhe-1.jpg",
          "../assets/article-source/maksimalnaya-tablica-kustarnikov-zapadnaya-sahara-poberezhe-2.jpg",
          "../assets/article-source/maksimalnaya-tablica-kustarnikov-zapadnaya-sahara-poberezhe-3.jpg",
          "../assets/article-source/maksimalnaya-tablica-kustarnikov-zapadnaya-sahara-poberezhe-4.jpg",
          "../assets/article-source/maksimalnaya-tablica-kustarnikov-zapadnaya-sahara-poberezhe-5.jpg",
          "../assets/article-source/maksimalnaya-tablica-kustarnikov-zapadnaya-sahara-poberezhe-6.jpg"
      ],
      "maksimalnaya-tablica-mhov-i-lishaynikov": [
          "../assets/article-source/mhi-lishayniki-source-01.jpg",
          "../assets/article-source/mhi-lishayniki-source-03.jpg",
          "../assets/article-source/mhi-lishayniki-source-05.jpg",
          "../assets/article-source/mhi-lishayniki-source-06.jpg"
      ],
      "maksimalnaya-tablica-plodovyh-kustarnikov": [
          "../assets/article-source/plodovye-kustarniki-source-01-opuntia.jpg",
          "../assets/article-source/plodovye-kustarniki-source-02-lycium.jpg",
          "../assets/article-source/plodovye-kustarniki-source-03-pomegranate.jpg",
          "../assets/article-source/plodovye-kustarniki-source-05-dragon-fruit.jpg"
      ],
      "maksimalnaya-tablica-pochvoobrazuyuschih-trav": [
          "../assets/article-source/pochvoobrazuyuschie-travy-source-2.jpg",
          "../assets/article-source/pochvoobrazuyuschie-travy-source-1.jpg",
          "../assets/article-source/pochvoobrazuyuschie-travy-source-4.jpg",
          "../assets/article-source/pochvoobrazuyuschie-travy-source-6.jpg",
          "../assets/article-source/pochvoobrazuyuschie-travy-source-8.jpg",
          "../assets/biocrust-soil.jpg"
      ],
      "maksimalnaya-tablica-poleznyh-vodorosley": [
          "../assets/article-source/algae-source-01-ulva.png",
          "../assets/article-source/algae-source-02-sargassum.jpg",
          "../assets/article-source/algae-source-03-gracilaria.jpg",
          "../assets/article-source/algae-source-06-aquaculture.jpg"
      ],
      "maksimalnaya-tablica-trav-zapadnaya-sahara-poberezhe": [
          "../assets/article-source/travy-ot-okeana-po-zonam-source-07.jpg",
          "../assets/article-source/travy-ot-okeana-po-zonam-source-02.jpg",
          "../assets/article-source/travy-ot-okeana-po-zonam-source-03.jpg",
          "../assets/article-source/pochvoobrazuyuschie-travy-source-2.jpg",
          "../assets/article-source/travy-ot-okeana-po-zonam-source-11.jpg",
          "../assets/article-source/travy-ot-okeana-po-zonam-source-12.jpg"
      ],
      "maksimalnaya-tablica-yagod-pribrezhnaya-sahara-poliv": [
          "../assets/fruit-source-vine-shade.jpg",
          "../assets/fruit-source-vineyard.jpg",
          "../assets/fruit-source-climbing-vine.jpg",
          "../assets/fruit-source-pomegranate.jpg",
          "../assets/article-source/maksimalnaya-tablica-yagod-pribrezhnaya-sahara-poliv-2.png",
          "../assets/article-source/maksimalnaya-tablica-yagod-pribrezhnaya-sahara-poliv-3.png",
          "../assets/article-source/maksimalnaya-tablica-yagod-pribrezhnaya-sahara-poliv-4.jpg"
      ],
      "nasekomye-pochvennye-zhivotnye-dvigatel-ekosistemy": [
          "../assets/article-source/soil-fauna-source-01-desert-ant.jpg",
          "../assets/article-source/soil-fauna-source-04-red-wigglers.jpg",
          "../assets/article-source/soil-fauna-source-07-bee-pollinator.jpg",
          "../assets/article-source/soil-fauna-source-14-desert-lizard.jpg"
      ],
      "obnovlennaya-sistema-6-zon": [
          "../assets/article-source/obnovlennaya-sistema-6-zon-source-03.png",
          "../assets/article-source/obnovlennaya-sistema-6-zon-source-01.jpg",
          "../assets/article-source/china-principle-47-straw-grid-wide.jpg",
          "../assets/article-source/1-bioskreplenie-luchshee-reshenie-source-04.jpg"
      ],
      "obschaya-shema-proekta-1-km": [
          "../assets/article-source/schema-1km-half-moons.jpg",
          "../assets/article-source/schema-1km-masterplan-overview.png",
          "../assets/article-source/schema-1km-zai-pits.png",
          "../assets/article-source/schema-1km-walipini-section.jpg"
      ],
      "otkuda-beretsya-sol-na-poberezhe": [
          "../assets/article-source/otkuda-beretsya-sol-na-poberezhe-source-01.png",
          "../assets/article-source/otkuda-beretsya-sol-na-poberezhe-source-02.jpg",
          "../assets/article-source/travy-ot-okeana-po-zonam-source-01.jpg",
          "../assets/article-source/china-principle-47-wind-fence.jpg"
      ],
      "p-l-model-30-km-proekt": [
          "../assets/article-source/p-l-model-30-km-proekt-source-01.jpg",
          "../assets/article-source/godovoy-plan-chatgpt-10-solar-desalination.jpg",
          "../assets/article-source/algae-source-07-seaweed-farm.jpg",
          "../assets/article-source/godovoy-plan-chatgpt-15-shade-nursery.png"
      ],
      "plodovye-derevya-dlya-teni-vtoraya-faza-proekta": [
          "../assets/shade-agriculture.png",
          "../assets/fruit-source-date-palms.jpg",
          "../assets/fruit-source-fig.jpg",
          "../assets/fruit-source-pomegranate.jpg"
      ],
      "poluzakopannaya-teplica-yadro-sistemy-razmnozheniya": [
          "../assets/article-source/poluzakopannaya-teplica-yadro-sistemy-razmnozheniya-source-02.jpg",
          "../assets/article-source/poluzakopannaya-teplica-yadro-sistemy-razmnozheniya-source-01.jpg",
          "../assets/article-source/poluzakopannaya-teplica-yadro-sistemy-razmnozheniya-source-03.png"
      ],
      "funkcii-teplic": [
          "../assets/article-source/poluzakopannaya-teplica-yadro-sistemy-razmnozheniya-source-02.jpg",
          "../assets/article-source/poluzakopannaya-teplica-yadro-sistemy-razmnozheniya-source-01.jpg",
          "../assets/article-source/poluzakopannaya-teplica-yadro-sistemy-razmnozheniya-source-03.png"
      ],
      "pravilnaya-kompostnaya-yama-dlya-tvoego-proekta": [
          "../assets/article-source/griby-bakterii-kompost-source-08.jpg",
          "../assets/article-source/griby-bakterii-kompost-source-05.png",
          "../assets/article-source/pravilnaya-kompostnaya-yama-dlya-tvoego-proekta-3.png",
          "../assets/article-source/griby-bakterii-kompost-source-10.png"
      ],
      "prioritety-posle-starta": [
          "../assets/article-source/prioritety-posle-starta-source-01.png",
          "../assets/article-source/prioritety-posle-starta-source-01.jpg",
          "../assets/article-source/prioritety-posle-starta-source-04.jpg",
          "../assets/article-source/prioritety-posle-starta-source-07.png"
      ],
      "sedobnye-i-kormovye-travy": [
          "../assets/article-source/sedobnye-i-kormovye-travy-source-3.jpg",
          "../assets/article-source/sedobnye-i-kormovye-travy-source-1.jpg",
          "../assets/article-source/sedobnye-i-kormovye-travy-source-2.jpg",
          "../assets/article-source/sedobnye-i-kormovye-travy-source-4.jpg",
          "../assets/article-source/sedobnye-i-kormovye-travy-source-5.png",
          "../assets/article-source/sedobnye-i-kormovye-travy-source-6.jpg",
          "../assets/biocrust-soil.jpg",
          "../assets/article-source/sedobnye-i-kormovye-travy-2.png",
          "../assets/article-source/sedobnye-i-kormovye-travy-3.png",
          "../assets/article-source/sedobnye-i-kormovye-travy-4.jpg"
      ],
      "shema-pryamo-na-tvoem-uchastke": [
          "../assets/article-source/shema-pryamo-na-tvoem-uchastke-source-01.jpg",
          "../assets/article-source/schema-1km-half-moons.jpg",
          "../assets/article-source/schema-1km-zai-pits.png",
          "../assets/article-source/schema-1km-walipini-section.jpg"
      ],
      "spisok-vodorosley-dlya-mulchi-i-komposta": [
          "../assets/article-source/mulch-compost-seaweed-source-04-ascophyllum.jpg",
          "../assets/article-source/mulch-compost-seaweed-source-01-ulva.jpg",
          "../assets/article-source/mulch-compost-seaweed-source-06-padina.jpg",
          "../assets/article-source/mulch-compost-seaweed-source-07-gelidium.jpg",
          "../assets/article-source/mulch-compost-seaweed-source-08-hypnea.jpg"
      ],
      "tablica-derevev-dlya-pribrezhnoy-linii-zapadnoy-sahary": [
          "../assets/article-source/deep-moisture-tamarisk.jpg",
          "../assets/article-source/yadro-proverennye-dlya-regiona-analogichnyh-usloviy-tamarisk.jpg",
          "../assets/article-source/deep-moisture-acacia.jpg",
          "../assets/article-source/yadro-atriplex-halimus.jpg"
      ],
      "tablica-kustarnikov-maksimalnyy-spisok": [
          "../assets/article-source/tablica-kustarnikov-maksimalnyy-spisok-1.jpg",
          "../assets/article-source/tablica-kustarnikov-maksimalnyy-spisok-2.png",
          "../assets/article-source/tablica-kustarnikov-maksimalnyy-spisok-3.jpg",
          "../assets/article-source/tablica-kustarnikov-maksimalnyy-spisok-4.jpg",
          "../assets/article-source/tablica-kustarnikov-maksimalnyy-spisok-5.jpg",
          "../assets/article-source/tablica-kustarnikov-maksimalnyy-spisok-6.jpg"
      ],
      "tablica-plodovyh-derevev-maksimalnyy-spisok": [
          "../assets/fruit-source-date-palms.jpg",
          "../assets/fruit-source-fig.jpg",
          "../assets/fruit-source-pomegranate.jpg",
          "../assets/fruit-source-ziziphus-tree.jpg"
      ],
      "travy-otsortirovannye-ot-okeana-po-zonam": [
          "../assets/article-source/travy-ot-okeana-po-zonam-source-01.jpg",
          "../assets/article-source/travy-ot-okeana-po-zonam-source-05.jpg",
          "../assets/article-source/travy-ot-okeana-po-zonam-source-07.jpg",
          "../assets/article-source/travy-ot-okeana-po-zonam-source-11.jpg"
      ],
      "masshtabiruemaya-shema-travyanogo-sloya": [
          "../assets/article-source/travy-ot-okeana-po-zonam-source-11.jpg",
          "../assets/article-source/travy-ot-okeana-po-zonam-source-01.jpg",
          "../assets/article-source/travy-ot-okeana-po-zonam-source-05.jpg",
          "../assets/article-source/travy-ot-okeana-po-zonam-source-07.jpg"
      ],
      "vodorosli-dlya-pischi-lyudi-i-zhivotnye": [
          "../assets/article-source/vodorosli-dlya-pischi-lyudi-i-zhivotnye-source-02.jpg",
          "../assets/article-source/vodorosli-dlya-pischi-lyudi-i-zhivotnye-source-01.jpg",
          "../assets/article-source/vodorosli-dlya-pischi-lyudi-i-zhivotnye-source-07.jpg"
      ],
      "yadro-proverennye-dlya-regiona-analogichnyh-usloviy": [
          "../assets/article-source/yadro-proverennye-dlya-regiona-analogichnyh-usloviy-dune-system.png",
          "../assets/article-source/yadro-proverennye-dlya-regiona-analogichnyh-usloviy-tamarisk.jpg",
          "../assets/article-source/deep-moisture-acacia.jpg",
          "../assets/article-source/yadro-atriplex-halimus.jpg"
      ]
  };

  function profileForPage() {
    const title = document.querySelector(".article-hero h1")?.textContent || "";
    const slug = location.pathname.split("/").pop();
    const slugKey = decodeURIComponent(slug || "").replace(/\.html$/i, "");
    const articleImages = articleVisualAssets[slugKey] || [];
    if (articleImages[0]) {
      return {
        image: articleImages[0],
        labels: { ru: "Заглавная иллюстрация", en: "Lead visual", fr: "Image principale", ar: "الصورة الرئيسية" },
      };
    }
    const pageText = `${title} ${slug}`;
    if (/sol|salt|salin/i.test(pageText)) {
      return {
        image: "../assets/article-source/otkuda-beretsya-sol-na-poberezhe-source-01.png",
        labels: { ru: "Соль на побережье", en: "Coastal salt", fr: "Sel côtier", ar: "ملوحة الساحل" },
      };
    }
    if (/pesk|sand|dune|zakrepl/i.test(pageText)) {
      return {
        image: "../assets/article-source/3-tipa-zakrepleniya-peska-1.png",
        labels: { ru: "Закрепление песка", en: "Sand fixation", fr: "Fixation du sable", ar: "تثبيت الرمال" },
      };
    }
    if (/tuman|fog|vlaga|water|vozduh/i.test(pageText)) {
      return {
        image: "../assets/air-ocean-fog.jpg",
        labels: { ru: "Туман и влага", en: "Fog and moisture", fr: "Brouillard et humidité", ar: "الضباب والرطوبة" },
      };
    }
    if (/derev|tree|acacia|tamarix|plod|fruit|kustarn/i.test(pageText)) {
      return {
        image: "../assets/morocco-resilient-tree.jpg",
        labels: { ru: "Растительный каркас", en: "Plant framework", fr: "Structure végétale", ar: "الهيكل النباتي" },
      };
    }
    if (/travy|grass|mhi|lishayn|biokork|pochv|soil/i.test(pageText)) {
      return {
        image: "../assets/biocrust-soil.jpg",
        labels: { ru: "Почва и биокорка", en: "Soil and biocrust", fr: "Sol et biocroûte", ar: "التربة والقشرة الحيوية" },
      };
    }
    if (/vodoros|algae|seaweed|kompost|compost|mulch/i.test(pageText)) {
      return {
        image: "../assets/seaweed-sand.png",
        labels: { ru: "Органика и компост", en: "Organic matter and compost", fr: "Matière organique et compost", ar: "المادة العضوية والسماد" },
      };
    }
    if (/finans|budget|cashflow|ekonom|p-l|p&l/i.test(pageText)) {
      return {
        image: "../assets/one-km-module.png",
        labels: { ru: "Модель и экономика", en: "Model and economics", fr: "Modèle et économie", ar: "النموذج والاقتصاد" },
      };
    }
    return profiles.find((profile) => profile.test.test(`${title} ${slug}`)) || fallback[0];
  }

  function contextVisualItemsForPage(profile) {
    const title = document.querySelector(".article-hero h1")?.textContent || "";
    const slug = location.pathname.split("/").pop() || "";
    const slugKey = decodeURIComponent(slug || "").replace(/\.html$/i, "");
    const articleImages = articleVisualAssets[slugKey] || [];
    if (slugKey === "integrirovannyy-proekt-vosstanovleniya-pribrezhnoy-polosy") {
      return [
        {
          image: "../assets/morocco-master-plan-map.png",
          labels: {
            ru: "Интегрированная карта показывает коридор как систему, а не как отдельную посадку.",
            en: "The integrated map presents the corridor as a system, not a single planting action.",
            fr: "La carte intégrée présente le corridor comme un système, pas comme une simple plantation.",
            ar: "تعرض الخريطة المتكاملة الممر كنظام كامل لا كعملية غرس منفردة."
          }
        },
        {
          image: "../assets/article-source/road-corridor-02-ocean-fog.jpg",
          labels: {
            ru: "Океанский туман задает водную основу прибрежной полосы.",
            en: "Ocean fog provides the water basis for the coastal strip.",
            fr: "Le brouillard océanique fournit la base hydrique de la bande côtière.",
            ar: "يوفر ضباب المحيط الأساس المائي للشريط الساحلي."
          }
        },
        {
          image: "../assets/article-source/road-corridor-03-roadside-swales.png",
          labels: {
            ru: "Микрорельеф удерживает влагу и связывает воду с растительным модулем.",
            en: "Microrelief retains moisture and links water to the planting module.",
            fr: "Le microrelief retient l'humidité et relie l'eau au module végétal.",
            ar: "تحتفظ التضاريس الدقيقة بالرطوبة وتربط المياه بوحدة الغرس."
          }
        }
      ];
    }
    if (slugKey === "integrated-coastal-restoration-productive-landscape-project") {
      return [
        {
          image: "../assets/vision-2100-zones-en.png",
          labels: {
            ru: "Мастер-план показывает коридор как производительный ландшафт от океана к пустыне.",
            en: "The master plan presents the corridor as a productive landscape from ocean to desert.",
            fr: "Le plan directeur présente le corridor comme un paysage productif de l'océan au désert.",
            ar: "يعرض المخطط الرئيسي الممر كمنظر إنتاجي من المحيط إلى الصحراء."
          }
        },
        {
          image: "../assets/six-ecological-zones-fr-en.png",
          labels: {
            ru: "Шесть зон разделяют соль, песок, почву, воду, производство и внутреннюю защиту.",
            en: "The six zones separate salt, sand, soil, water, production and inland protection.",
            fr: "Les six zones séparent le sel, le sable, le sol, l'eau, la production et la protection intérieure.",
            ar: "تفصل المناطق الست بين الملح والرمال والتربة والمياه والإنتاج والحماية الداخلية."
          }
        },
        {
          image: "../assets/solar-desalination-plant.png",
          labels: {
            ru: "Солнечная опреснительная установка дает стартовую воду для пилота.",
            en: "The solar desalination plant provides the pilot's initial water supply.",
            fr: "L'installation de dessalement solaire fournit l'eau initiale du pilote.",
            ar: "توفر محطة التحلية الشمسية إمداد المياه الأولي للمشروع التجريبي."
          }
        },
        {
          image: "../assets/seaweed-sand.png",
          labels: {
            ru: "Морская биомасса связывает океанический ресурс с восстановлением почвы.",
            en: "Marine biomass links the ocean resource with soil restoration.",
            fr: "La biomasse marine relie la ressource océanique à la restauration des sols.",
            ar: "تربط الكتلة الحيوية البحرية مورد المحيط باستعادة التربة."
          }
        }
      ];
    }
    if (slugKey === "shema-zon-ot-okeana") {
      return [
        {
          image: "../assets/article-source/travy-ot-okeana-po-zonam-source-01.jpg",
          labels: {
            ru: "Схема показывает рабочий градиент от океана к внутренней части полосы.",
            en: "The scheme shows the working gradient from the ocean to the inner strip.",
            fr: "Le schéma montre le gradient de travail de l'océan vers l'intérieur de la bande.",
            ar: "يوضح المخطط التدرج العملي من المحيط إلى داخل الشريط."
          }
        },
        {
          image: "../assets/coastal-zones-map.png",
          labels: {
            ru: "Глубина до 300 м делится на пояса, а не засаживается одинаково.",
            en: "The 300 m depth is divided into belts rather than planted uniformly.",
            fr: "La profondeur de 300 m est divisée en bandes plutôt que plantée uniformément.",
            ar: "ينقسم العمق البالغ 300 متر إلى أحزمة ولا يزرع بشكل موحد."
          }
        },
        {
          image: "../assets/article-source/road-corridor-03-roadside-swales.png",
          labels: {
            ru: "Микрорельеф помогает запускать зоны участками и удерживать воду по градиенту.",
            en: "Microrelief helps launch zones in sections and retain water along the gradient.",
            fr: "Le microrelief aide à lancer les zones par sections et à retenir l'eau selon le gradient.",
            ar: "تساعد التضاريس الدقيقة على إطلاق المناطق على مراحل والاحتفاظ بالمياه وفق التدرج."
          }
        }
      ];
    }
    if (slugKey === "tablica-derevev-dlya-pribrezhnoy-linii-zapadnoy-sahary") {
      return [
        {
          image: "../assets/article-source/yadro-proverennye-dlya-regiona-analogichnyh-usloviy-tamarisk.jpg",
          labels: {
            ru: "Тамариск держит первую линию: соль, ветер и подвижный песок.",
            en: "Tamarisk anchors the first line against salt, wind and moving sand.",
            fr: "Le tamaris tient la première ligne face au sel, au vent et au sable mobile.",
            ar: "يثبت الأثل الخط الأول في مواجهة الملح والرياح والرمال المتحركة.",
          },
        },
        {
          image: "../assets/article-source/deep-moisture-acacia.jpg",
          labels: {
            ru: "Акация формирует внутренний древесный ярус с глубокими корнями.",
            en: "Acacia forms the inner tree layer with deep roots.",
            fr: "L'acacia forme la strate arborée intérieure avec des racines profondes.",
            ar: "يشكل السنط الطبقة الشجرية الداخلية بجذور عميقة.",
          },
        },
        {
          image: "../assets/article-source/yadro-atriplex-halimus.jpg",
          labels: {
            ru: "Atriplex halimus закрывает нижний солевой слой и защищает почву.",
            en: "Atriplex halimus covers the lower salt-tolerant layer and protects the soil.",
            fr: "Atriplex halimus couvre la strate basse tolérante au sel et protège le sol.",
            ar: "يغطي القطف الطبقة السفلية المقاومة للملوحة ويحمي التربة.",
          },
        },
      ];
    }
    if (slugKey === "maksimalnaya-tablica-plodovyh-kustarnikov") {
      return [
        {
          image: "../assets/article-source/plodovye-kustarniki-source-04-mulberry.jpg",
          labels: {
            ru: "Шелковица быстро формирует плодовый слой в менее солёной защищённой зоне.",
            en: "Mulberry quickly forms a productive layer in a less saline protected zone.",
            fr: "Le mûrier forme vite une strate productive dans une zone protégée moins salée.",
            ar: "يشكل التوت طبقة مثمرة بسرعة في منطقة محمية أقل ملوحة.",
          },
        },
        {
          image: "../assets/article-source/plodovye-kustarniki-source-06-passion-fruit.jpg",
          labels: {
            ru: "Маракуйя требует опор, полива и уже созданного микроклимата.",
            en: "Passion fruit needs supports, irrigation and an established microclimate.",
            fr: "Le fruit de la passion demande des supports, de l'irrigation et un microclimat établi.",
            ar: "تحتاج فاكهة العاطفة إلى دعامات وري ومناخ محلي قائم.",
          },
        },
        {
          image: "../assets/article-source/plodovye-kustarniki-source-07-physalis.jpg",
          labels: {
            ru: "Физалис подходит для опытной зоны: быстрый урожай, но нужен уход.",
            en: "Physalis suits a trial zone: quick yield, but it needs care.",
            fr: "Le physalis convient à une zone d'essai : rendement rapide, mais entretien nécessaire.",
            ar: "يناسب الفيصاليس منطقة تجريبية: إنتاج سريع مع حاجة إلى العناية.",
          },
        },
      ];
    }
    if (slugKey === "realnyy-masshtab-15-km-sobstvennoe-proizvodstvo-vodorosley") {
      return [
        {
          image: "../assets/article-source/real-scale-15km-01-ulva-rope.jpg",
          labels: {
            ru: "Выращивание Ulva дает регулярную биомассу для компоста и почвенных смесей.",
            en: "Ulva cultivation provides regular biomass for compost and soil mixes.",
            fr: "La culture d'Ulva fournit une biomasse régulière pour le compost et les mélanges de sol.",
            ar: "تمنح زراعة أولفا كتلة حيوية منتظمة للسماد وخلطات التربة."
          }
        },
        {
          image: "../assets/article-source/real-scale-15km-03-desalination.jpg",
          labels: {
            ru: "Вода и накопители превращают 15 км из посадки в управляемую инфраструктуру.",
            en: "Water production and storage turn 15 km from planting into managed infrastructure.",
            fr: "La production et le stockage de l'eau transforment 15 km en infrastructure pilotable.",
            ar: "إنتاج المياه وتخزينها يحولان مسافة 15 كم إلى بنية تحتية قابلة للإدارة."
          }
        },
        {
          image: "../assets/article-source/real-scale-15km-04-nursery.webp",
          labels: {
            ru: "Питомник снижает стоимость замены растений и поддерживает расширение коридора.",
            en: "A nursery lowers replacement costs and supports corridor expansion.",
            fr: "La pépinière réduit les coûts de remplacement et soutient l'extension du corridor.",
            ar: "يخفض المشتل تكلفة استبدال النباتات ويدعم توسيع الممر."
          }
        }
      ];
    }
    if (slugKey === "zelenyy-koridor-vdol-trassy-west-sahara-coastal-road") {
      return [
        {
          image: "../assets/article-source/road-corridor-01-fog-collectors.jpg",
          labels: {
            ru: "Ловушки тумана формируют первую линию водосбора и снижения ветра.",
            en: "Fog collectors form the first line of water capture and wind reduction.",
            fr: "Les capteurs de brouillard forment la première ligne de collecte d'eau et de réduction du vent.",
            ar: "تشكل مصائد الضباب الخط الأول لجمع المياه وتقليل سرعة الرياح."
          }
        },
        {
          image: "../assets/article-source/road-corridor-03-roadside-swales.png",
          labels: {
            ru: "Придорожные swale-канавы направляют воду без риска для дорожной инфраструктуры.",
            en: "Roadside swales guide water without adding risk to road infrastructure.",
            fr: "Les noues en bord de route guident l'eau sans risque pour l'infrastructure routière.",
            ar: "توجه قنوات السويل الجانبية المياه دون زيادة المخاطر على البنية الطرقية."
          }
        },
        {
          image: "../assets/article-source/road-corridor-04-bunds.jpg",
          labels: {
            ru: "Низкие земляные валы удерживают влагу и снижают поверхностный сток.",
            en: "Low earth bunds retain moisture and reduce surface runoff.",
            fr: "Les petits bourrelets de terre retiennent l'humidité et réduisent le ruissellement.",
            ar: "تحتفظ الحواجز الترابية المنخفضة بالرطوبة وتقلل الجريان السطحي."
          }
        }
      ];
    }
    if (slugKey === "tablica-plodovyh-derevev-maksimalnyy-spisok") {
      return [
        {
          image: "../assets/fruit-source-fig.jpg",
          labels: {
            ru: "Инжир относится к самым надёжным плодовым деревьям для сухого климата.",
            en: "Fig is one of the most reliable fruit trees for dry climates.",
            fr: "Le figuier fait partie des arbres fruitiers les plus fiables en climat sec.",
            ar: "يعد التين من أكثر أشجار الفاكهة موثوقية في المناخ الجاف.",
          },
        },
        {
          image: "../assets/fruit-source-pomegranate.jpg",
          labels: {
            ru: "Гранат хорошо переносит жару и подходит для ранней продуктивной зоны.",
            en: "Pomegranate tolerates heat well and suits the early productive zone.",
            fr: "Le grenadier supporte bien la chaleur et convient à la première zone productive.",
            ar: "يتحمل الرمان الحرارة جيداً ويناسب منطقة الإنتاج المبكرة.",
          },
        },
        {
          image: "../assets/fruit-source-ziziphus-tree.jpg",
          labels: {
            ru: "Зизифус даёт тень и плоды даже при ограниченном уходе.",
            en: "Jujube provides shade and fruit even with limited care.",
            fr: "Le jujubier apporte de l'ombre et des fruits même avec peu d'entretien.",
            ar: "يوفر السدر الظل والثمار حتى مع عناية محدودة.",
          },
        },
      ];
    }
    if (slugKey === "maksimalnaya-tablica-poleznyh-vodorosley") {
      return [
        {
          image: "../assets/article-source/algae-source-02-sargassum.jpg",
          labels: {
            ru: "Саргассум и бурые водоросли дают минеральную массу для компоста.",
            en: "Sargassum and brown algae provide mineral biomass for compost.",
            fr: "Le sargasse et les algues brunes apportent une biomasse minérale au compost.",
            ar: "يوفر السرجسوم والطحالب البنية كتلة معدنية للسماد.",
          },
        },
        {
          image: "../assets/article-source/algae-source-03-gracilaria.jpg",
          labels: {
            ru: "Gracilaria подходит для аквакультуры, агаровой фракции и органики.",
            en: "Gracilaria supports aquaculture, agar production and organic biomass.",
            fr: "La gracilaire convient à l'aquaculture, à l'agar et à la biomasse organique.",
            ar: "تناسب الغراسيلاريا الاستزراع المائي وإنتاج الأجار والكتلة العضوية.",
          },
        },
        {
          image: "../assets/article-source/algae-source-06-aquaculture.jpg",
          labels: {
            ru: "Морская аквакультура позволяет выращивать водоросли без давления на берег.",
            en: "Marine aquaculture makes it possible to grow algae without pressure on the shore.",
            fr: "L'aquaculture marine permet de cultiver les algues sans pression sur le littoral.",
            ar: "تتيح الزراعة المائية البحرية إنتاج الطحالب دون ضغط على الساحل.",
          },
        },
      ];
    }
    if (slugKey === "spisok-vodorosley-dlya-mulchi-i-komposta") {
      return [
        {
          image: "../assets/article-source/mulch-compost-seaweed-source-01-ulva.jpg",
          labels: {
            ru: "Ulva быстро разлагается и подходит для компостной смеси.",
            en: "Ulva decomposes quickly and suits compost mixes.",
            fr: "L'ulve se décompose vite et convient aux mélanges de compost.",
            ar: "تتحلل الألفا بسرعة وتناسب خلطات السماد.",
          },
        },
        {
          image: "../assets/article-source/mulch-compost-seaweed-source-04-ascophyllum.jpg",
          labels: {
            ru: "Сушеный Ascophyllum работает как концентрированная минеральная добавка.",
            en: "Dried Ascophyllum works as a concentrated mineral amendment.",
            fr: "L'ascophyllum séché agit comme un amendement minéral concentré.",
            ar: "يعمل الأسكوفيلوم المجفف كمحسن معدني مركز.",
          },
        },
        {
          image: "../assets/article-source/mulch-compost-seaweed-source-06-padina.jpg",
          labels: {
            ru: "Padina pavonica добавляет минералы и структуру в смесь.",
            en: "Padina pavonica adds minerals and structure to the mix.",
            fr: "Padina pavonica apporte des minéraux et de la structure au mélange.",
            ar: "تضيف بادينا بافونيكا المعادن والبنية إلى الخليط.",
          },
        },
      ];
    }
    if (slugKey === "luchshie-vodorosli-dlya-pochvoobrazovaniya") {
      return [
        {
          image: "../assets/article-source/luchshie-vodorosli-dlya-pochvoobrazovaniya-source-04.jpg",
          labels: {
            ru: "Gracilaria добавляет структуру и помогает компосту удерживать влагу.",
            en: "Gracilaria adds structure and helps compost retain moisture.",
            fr: "La gracilaire apporte de la structure et aide le compost à retenir l'eau.",
            ar: "تضيف الغراسيلاريا بنية وتساعد السماد على حفظ الرطوبة.",
          },
        },
        {
          image: "../assets/article-source/luchshie-vodorosli-dlya-pochvoobrazovaniya-source-10.jpg",
          labels: {
            ru: "Fucus и Ascophyllum работают как минеральные и биостимулирующие добавки.",
            en: "Fucus and Ascophyllum work as mineral and biostimulant amendments.",
            fr: "Le fucus et l'ascophyllum agissent comme amendements minéraux et biostimulants.",
            ar: "يعمل الفوكوس والأسكوفيلوم كمحسنات معدنية ومحفزات حيوية.",
          },
        },
        {
          image: "../assets/article-source/luchshie-vodorosli-dlya-pochvoobrazovaniya-source-01.jpg",
          labels: {
            ru: "Ulva даёт быстрый азот и запускает образование органической массы.",
            en: "Ulva supplies fast nitrogen and starts organic biomass formation.",
            fr: "L'ulve apporte rapidement de l'azote et lance la formation de biomasse organique.",
            ar: "توفر الألفا نيتروجيناً سريعاً وتبدأ تكوين الكتلة العضوية.",
          },
        },
      ];
    }
    if (slugKey === "kultivaciya-morskih-vodorosley") {
      return [
        {
          image: "../assets/article-source/kultivaciya-morskih-vodorosley-source-01.png",
          labels: {
            ru: "Зональная схема показывает, куда направлять органику из водорослей.",
            en: "The zonal scheme shows where seaweed biomass should be directed.",
            fr: "Le schéma par zones montre où orienter la biomasse d'algues.",
            ar: "يوضح مخطط المناطق أين توجه كتلة الطحالب العضوية.",
          },
        },
        {
          image: "../assets/article-source/kultivaciya-morskih-vodorosley-source-02.png",
          labels: {
            ru: "Микрорельеф, вода и компост работают как единая восстановительная система.",
            en: "Microrelief, water and compost work as one restoration system.",
            fr: "Le microrelief, l'eau et le compost forment un système de restauration.",
            ar: "تعمل التضاريس الدقيقة والماء والسماد كنظام استصلاح واحد.",
          },
        },
        {
          image: "../assets/article-source/kultivaciya-morskih-vodorosley-source-01.jpg",
          labels: {
            ru: "Ulva даёт быструю зелёную массу для компоста и жидких удобрений.",
            en: "Ulva provides fast green biomass for compost and liquid fertilizers.",
            fr: "L'ulve fournit rapidement une biomasse verte pour compost et fertilisants liquides.",
            ar: "توفر الألفا كتلة خضراء سريعة للسماد والأسمدة السائلة.",
          },
        },
      ];
    }
    if (slugKey === "3-tipa-zakrepleniya-peska") {
      return [
        {
          image: "../assets/article-source/3-tipa-zakrepleniya-peska-source-01.jpg",
          labels: {
            ru: "Биокорка связывает песок и запускает живой верхний слой.",
            en: "Biocrust binds sand and starts a living surface layer.",
            fr: "La biocroûte fixe le sable et lance une couche vivante en surface.",
            ar: "تثبت القشرة الحيوية الرمال وتبدأ طبقة سطحية حية.",
          },
        },
        {
          image: "../assets/article-source/3-tipa-zakrepleniya-peska-source-05.jpg",
          labels: {
            ru: "Камни, гравий и засухоустойчивые растения уменьшают перенос поверхности.",
            en: "Stone, gravel and drought-resistant plants reduce surface movement.",
            fr: "Les pierres, le gravier et les plantes résistantes réduisent le déplacement de surface.",
            ar: "تقلل الحجارة والحصى والنباتات المقاومة للجفاف حركة السطح.",
          },
        },
        {
          image: "../assets/article-source/3-tipa-zakrepleniya-peska-source-17.png",
          labels: {
            ru: "Инженерный разрез показывает связь корней, воды и несущей конструкции.",
            en: "The engineering section links roots, water and the supporting structure.",
            fr: "La coupe technique relie les racines, l'eau et la structure porteuse.",
            ar: "يوضح المقطع الهندسي ارتباط الجذور والماء والبنية الداعمة.",
          },
        },
      ];
    }
    if (slugKey === "raznye-celevye-verhnie-sloi-po-6-zonam") {
      return [
        {
          image: "../assets/article-source/3-tipa-zakrepleniya-peska-source-17.png",
          labels: {
            ru: "Разрез показывает, как верхний слой связан с водой и корнями.",
            en: "The section shows how the surface layer connects water and roots.",
            fr: "La coupe montre comment la couche supérieure relie l'eau et les racines.",
            ar: "يوضح المقطع كيف تربط الطبقة السطحية الماء بالجذور.",
          },
        },
        {
          image: "../assets/article-source/3-tipa-zakrepleniya-peska-source-01.jpg",
          labels: {
            ru: "Биокорка усиливает легкий песчаный слой без плотной корки.",
            en: "Biocrust strengthens a light sandy layer without a dense crust.",
            fr: "La biocroûte renforce une couche sableuse légère sans croûte dense.",
            ar: "تقوي القشرة الحيوية الطبقة الرملية الخفيفة دون قشرة كثيفة.",
          },
        },
        {
          image: "../assets/article-source/3-tipa-zakrepleniya-peska-source-05.jpg",
          labels: {
            ru: "Камни и мульча помогают удерживать влагу в верхних 10-20 см.",
            en: "Stone and mulch help retain moisture in the top 10-20 cm.",
            fr: "Les pierres et le paillage retiennent l'humidité dans les 10-20 cm supérieurs.",
            ar: "تساعد الحجارة والغطاء العضوي على حفظ الرطوبة في أعلى 10-20 سم.",
          },
        },
      ];
    }
    if (slugKey === "zhestkiy-spisok-nedostayuschih-faktorov") {
      return [
        {
          image: "../assets/article-source/3-tipa-zakrepleniya-peska-source-03.jpg",
          labels: {
            ru: "Ветер является одним из главных рисков для стартового слоя.",
            en: "Wind is one of the main risks for the starting layer.",
            fr: "Le vent est l'un des principaux risques pour la couche de départ.",
            ar: "تعد الرياح من أهم مخاطر الطبقة الأولية.",
          },
        },
        {
          image: "../assets/article-source/3-tipa-zakrepleniya-peska-source-04.jpg",
          labels: {
            ru: "Поверхность должна замедлять песок, воду и перегрев.",
            en: "The surface must slow sand movement, runoff and overheating.",
            fr: "La surface doit ralentir le sable, le ruissellement et la surchauffe.",
            ar: "يجب أن يبطئ السطح حركة الرمال والجريان والسخونة.",
          },
        },
        {
          image: "../assets/article-source/3-tipa-zakrepleniya-peska-source-05.jpg",
          labels: {
            ru: "Камни работают как простой ресурс микроклимата и влаги.",
            en: "Stone is a simple resource for microclimate and moisture.",
            fr: "La pierre est une ressource simple pour le microclimat et l'humidité.",
            ar: "تعد الحجارة مورداً بسيطاً للمناخ المحلي والرطوبة.",
          },
        },
      ];
    }
    if (slugKey === "inzhenernaya-shema-relefa-po-6-zonam") {
      return [
        {
          image: "../assets/article-source/3-tipa-zakrepleniya-peska-source-10.jpg",
          labels: {
            ru: "Зона 3 использует полулунки, zai-ямы и короткие траншеи.",
            en: "Zone 3 uses half-moons, zai pits and short trenches.",
            fr: "La zone 3 utilise demi-lunes, fosses zai et petites tranchées.",
            ar: "تستخدم المنطقة 3 أنصاف الأهلة وحفر الزاي والخنادق القصيرة.",
          },
        },
        {
          image: "../assets/article-source/3-tipa-zakrepleniya-peska-source-13.jpg",
          labels: {
            ru: "Зона 4 распределяет воду через контурные траншеи.",
            en: "Zone 4 distributes water through contour swales.",
            fr: "La zone 4 distribue l'eau par des tranchées de contour.",
            ar: "توزع المنطقة 4 الماء عبر خنادق كنتورية.",
          },
        },
        {
          image: "../assets/article-source/3-tipa-zakrepleniya-peska-source-19.jpg",
          labels: {
            ru: "Зона 6 останавливает песок до входа в основную систему.",
            en: "Zone 6 stops sand before it reaches the main system.",
            fr: "La zone 6 arrête le sable avant le système principal.",
            ar: "توقف المنطقة 6 الرمال قبل دخولها إلى النظام الرئيسي.",
          },
        },
      ];
    }
    if (slugKey === "poluzakopannaya-teplica-yadro-sistemy-razmnozheniya") {
      return [
        {
          image: "../assets/article-source/poluzakopannaya-teplica-yadro-sistemy-razmnozheniya-source-02.jpg",
          labels: {
            ru: "Заглубленная теплица снижает ветер и делает микроклимат стабильнее.",
            en: "A sunken greenhouse reduces wind exposure and stabilizes the microclimate.",
            fr: "Une serre semi-enterrée réduit le vent et stabilise le microclimat.",
            ar: "تقلل الدفيئة شبه المدفونة تعرض الرياح وتثبت المناخ المحلي.",
          },
        },
        {
          image: "../assets/article-source/poluzakopannaya-teplica-yadro-sistemy-razmnozheniya-source-01.jpg",
          labels: {
            ru: "Грунт работает как тепловой буфер и ночной аккумулятор тепла.",
            en: "The ground acts as a thermal buffer and stores heat for the night.",
            fr: "Le sol agit comme tampon thermique et réserve de chaleur nocturne.",
            ar: "تعمل التربة كعازل حراري ومخزن للحرارة ليلاً.",
          },
        },
        {
          image: "../assets/article-source/poluzakopannaya-teplica-yadro-sistemy-razmnozheniya-source-03.png",
          labels: {
            ru: "Вентиляция и грунтовый теплообмен помогают управлять перегревом.",
            en: "Ventilation and ground heat exchange help control overheating.",
            fr: "La ventilation et l'échange thermique du sol aident à contrôler la surchauffe.",
            ar: "تساعد التهوية والتبادل الحراري الأرضي على التحكم في السخونة الزائدة.",
          },
        },
      ];
    }
    if (slugKey === "funkcii-teplic") {
      return [
        {
          image: "../assets/article-source/poluzakopannaya-teplica-yadro-sistemy-razmnozheniya-source-02.jpg",
          labels: {
            ru: "Теплица работает как питомниковый узел, а не как декоративный объект.",
            en: "The greenhouse works as a nursery hub, not as a decorative object.",
            fr: "La serre fonctionne comme un pôle de pépinière, pas comme un objet décoratif.",
            ar: "تعمل الدفيئة كمركز مشتل وليست عنصراً زخرفياً.",
          },
        },
        {
          image: "../assets/article-source/poluzakopannaya-teplica-yadro-sistemy-razmnozheniya-source-01.jpg",
          labels: {
            ru: "Тепловой буфер помогает держать рассаду в стабильном режиме.",
            en: "The thermal buffer keeps seedlings in a more stable regime.",
            fr: "Le tampon thermique maintient les plants dans un régime plus stable.",
            ar: "يساعد العازل الحراري على إبقاء الشتلات في وضع أكثر استقراراً.",
          },
        },
        {
          image: "../assets/article-source/poluzakopannaya-teplica-yadro-sistemy-razmnozheniya-source-03.png",
          labels: {
            ru: "Вентиляция и теплообмен позволяют использовать теплицы циклично.",
            en: "Ventilation and heat exchange allow the greenhouses to work in cycles.",
            fr: "La ventilation et l'échange thermique permettent un fonctionnement par cycles.",
            ar: "تتيح التهوية والتبادل الحراري تشغيل الدفيئات على دورات.",
          },
        },
      ];
    }
    if (slugKey === "masshtabiruemaya-shema-travyanogo-sloya") {
      return [
        {
          image: "../assets/article-source/travy-ot-okeana-po-zonam-source-11.jpg",
          labels: {
            ru: "Биомасса и кормовой слой формируются дальше от океана.",
            en: "Biomass and forage layers form farther from the ocean.",
            fr: "La biomasse et la couche fourragère se forment plus loin de l'océan.",
            ar: "تتشكل الكتلة الحيوية وطبقة العلف بعيداً عن المحيط.",
          },
        },
        {
          image: "../assets/article-source/travy-ot-okeana-po-zonam-source-01.jpg",
          labels: {
            ru: "Первый пояс должен выдерживать соль и морской аэрозоль.",
            en: "The first belt must tolerate salt and marine aerosol.",
            fr: "La première bande doit tolérer le sel et les embruns marins.",
            ar: "يجب أن يتحمل الحزام الأول الملح والرذاذ البحري.",
          },
        },
        {
          image: "../assets/article-source/travy-ot-okeana-po-zonam-source-05.jpg",
          labels: {
            ru: "Корневая сетка трав закрепляет песок до появления древесного яруса.",
            en: "The grass root network fixes sand before the woody layer develops.",
            fr: "Le réseau racinaire des herbes fixe le sable avant la strate ligneuse.",
            ar: "تثبت شبكة جذور الأعشاب الرمال قبل تطور الطبقة الخشبية.",
          },
        },
      ];
    }
    if (slugKey === "godovoy-plan-12-mesyacev") {
      return [
        {
          image: "../assets/article-source/godovoy-plan-chatgpt-07-zai-half-moon.png",
          labels: {
            ru: "Zai-ямы и полулунки концентрируют воду и органику вокруг будущих посадок.",
            en: "Zai pits and half-moons concentrate water and organic matter around future plantings.",
            fr: "Les trous zaï et demi-lunes concentrent l'eau et la matière organique autour des futures plantations.",
            ar: "تركز حفر الزاي وأنصاف الأقمار الماء والمواد العضوية حول مناطق الزراعة المستقبلية.",
          },
        },
        {
          image: "../assets/article-source/godovoy-plan-chatgpt-12-fog-catchers.jpg",
          labels: {
            ru: "Туманоуловители проверяют реальный вклад океанического тумана в водный баланс.",
            en: "Fog collectors test the real contribution of ocean fog to the water balance.",
            fr: "Les capteurs de brouillard testent l'apport réel du brouillard océanique au bilan hydrique.",
            ar: "تختبر مصائد الضباب المساهمة الفعلية لضباب المحيط في الميزان المائي.",
          },
        },
        {
          image: "../assets/article-source/godovoy-plan-chatgpt-15-shade-nursery.png",
          labels: {
            ru: "Теневой питомник помогает закалять рассаду перед высадкой в поле.",
            en: "A shade nursery helps harden seedlings before field planting.",
            fr: "Une pépinière ombragée permet d'endurcir les plants avant la mise en pleine terre.",
            ar: "يساعد المشتل المظلل على تقوية الشتلات قبل نقلها إلى الحقل.",
          },
        },
      ];
    }
    if (slugKey === "prioritety-posle-starta") {
      return [
        {
          image: "../assets/article-source/prioritety-posle-starta-source-01.jpg",
          labels: {
            ru: "Стабилизация ветра и песка должна идти перед массовой посадкой.",
            en: "Wind and sand stabilization must come before mass planting.",
            fr: "La stabilisation du vent et du sable doit précéder les plantations massives.",
            ar: "يجب أن يسبق تثبيت الرياح والرمال الزراعة الواسعة.",
          },
        },
        {
          image: "../assets/article-source/prioritety-posle-starta-source-04.jpg",
          labels: {
            ru: "Микрорельеф удерживает воду и делает посадки менее зависимыми от полива.",
            en: "Microrelief retains water and makes planting less dependent on irrigation.",
            fr: "Le microrelief retient l'eau et réduit la dépendance à l'irrigation.",
            ar: "تحتفظ التضاريس الدقيقة بالماء وتقلل الاعتماد على الري.",
          },
        },
        {
          image: "../assets/article-source/prioritety-posle-starta-source-07.png",
          labels: {
            ru: "Гумус и микробиология превращают участок в живую почвенную систему.",
            en: "Humus and microbiology turn the site into a living soil system.",
            fr: "L'humus et la microbiologie transforment le site en système de sol vivant.",
            ar: "يحول الدبال والميكروبيولوجيا الموقع إلى نظام تربة حي.",
          },
        },
      ];
    }
    if (slugKey === "maksimalnaya-tablica-mhov-i-lishaynikov") {
      return [
        {
          image: "../assets/article-source/mhi-lishayniki-source-03.jpg",
          labels: {
            ru: "Биологическая почвенная корка",
            en: "Biological soil crust",
            fr: "Croûte biologique du sol",
            ar: "القشرة الحيوية للتربة",
          },
        },
        {
          image: "../assets/article-source/mhi-lishayniki-source-05.jpg",
          labels: {
            ru: "Мхи во влажной микрозоне",
            en: "Mosses in a humid micro-zone",
            fr: "Mousses en micro-zone humide",
            ar: "الطحالب في منطقة رطبة دقيقة",
          },
        },
        {
          image: "../assets/article-source/mhi-lishayniki-source-06.jpg",
          labels: {
            ru: "Мох на каменной поверхности",
            en: "Moss on stone surface",
            fr: "Mousse sur surface rocheuse",
            ar: "طحلب على سطح صخري",
          },
        },
      ];
    }
    if (slugKey === "nasekomye-pochvennye-zhivotnye-dvigatel-ekosistemy") {
      return [
        {
          image: "../assets/article-source/soil-fauna-source-01-desert-ant.jpg",
          labels: {
            ru: "Зона 1-2: пустынные муравьи",
            en: "Zone 1-2: desert ants",
            fr: "Zone 1-2 : fourmis du désert",
            ar: "المنطقة 1-2: نمل الصحراء",
          },
        },
        {
          image: "../assets/article-source/soil-fauna-source-04-red-wigglers.jpg",
          labels: {
            ru: "Зона 3: черви и гумус",
            en: "Zone 3: worms and humus",
            fr: "Zone 3 : vers et humus",
            ar: "المنطقة 3: الديدان والدبال",
          },
        },
        {
          image: "../assets/article-source/soil-fauna-source-07-bee-pollinator.jpg",
          labels: {
            ru: "Зона 4-5: опылители",
            en: "Zone 4-5: pollinators",
            fr: "Zone 4-5 : pollinisateurs",
            ar: "المنطقة 4-5: الملقحات",
          },
        },
      ];
    }
    if (slugKey === "drevo-minimalnyy-oazis-low-budget") {
      return [
        {
          image: "../assets/article-source/drevo-minimalnyy-oazis-low-budget-source-04.jpg",
          labels: {
            ru: "Туманоуловитель дает малому модулю первый управляемый источник влаги.",
            en: "A fog collector gives the small module its first controlled moisture source.",
            fr: "Le capteur de brouillard donne au petit module sa première source d'humidité maîtrisée.",
            ar: "يوفر جامع الضباب أول مصدر رطوبة قابل للإدارة داخل الوحدة الصغيرة.",
          },
        },
        {
          image: "../assets/article-source/budget-1km-10-walipini.jpg",
          labels: {
            ru: "Защищенная теплица снижает потери рассады и помогает начать посадки постепенно.",
            en: "A protected greenhouse reduces seedling losses and allows planting to begin gradually.",
            fr: "Une serre protégée réduit les pertes de plants et permet de commencer progressivement.",
            ar: "تقلل الدفيئة المحمية فقدان الشتلات وتسمح ببدء الزراعة تدريجيا.",
          },
        },
        {
          image: "../assets/article-source/budget-1km-06-water-tanks.jpg",
          labels: {
            ru: "Бак и простая подача воды делают low-budget оазис обслуживаемым и измеримым.",
            en: "A tank and simple water delivery make the low-budget oasis serviceable and measurable.",
            fr: "Une cuve et une distribution simple rendent l'oasis économique exploitable et mesurable.",
            ar: "يجعل الخزان وتوزيع المياه البسيط الواحة منخفضة التكلفة قابلة للصيانة والقياس.",
          },
        },
      ];
    }
    if (slugKey === "bazovyy-princip-kitaya") {
      return [
        {
          image: "../assets/article-source/china-principle-47-straw-grid-wide.jpg",
          labels: {
            ru: "Клеточная фиксация песка — первый физический слой восстановления.",
            en: "Cellular sand fixation is the first physical restoration layer.",
            fr: "La fixation cellulaire du sable est la première couche physique de restauration.",
            ar: "تثبيت الرمال بالخلايا هو الطبقة الفيزيائية الأولى للاستعادة.",
          },
        },
        {
          image: "../assets/article-source/china-principle-47-biocrust.jpg",
          labels: {
            ru: "Биокорка связывает подготовленный песок и запускает живую поверхность.",
            en: "Biocrust binds prepared sand and starts a living surface.",
            fr: "La biocroûte lie le sable préparé et amorce une surface vivante.",
            ar: "تربط القشرة الحيوية الرمال المجهزة وتطلق سطحا حيا.",
          },
        },
        {
          image: "../assets/article-source/china-principle-47-fog-nets.jpg",
          labels: {
            ru: "Туман и вода подключаются после того, как поверхность уже удерживает влагу.",
            en: "Fog and water are added after the surface can already retain moisture.",
            fr: "Le brouillard et l'eau sont ajoutés lorsque la surface retient déjà l'humidité.",
            ar: "يضاف الضباب والماء بعد أن يصبح السطح قادرا على حفظ الرطوبة.",
          },
        },
      ];
    }
    function generatedContextLabels(image, index) {
      const cleanTitle = (title || "DREVO").replace(/^[0-9]+\.?\s*/, "").trim();
      const caption = function captionFor(src, title = "статье", index = 0) {
  const name = String(src).toLowerCase();
  if (/fog|tuman|mist|cloud/.test(name)) return "Океанский туман показывает скрытый источник влаги для прибрежного коридора.";
  if (/dew|leaf|leaves|condens|atmospheric-water/.test(name)) return "Конденсация и роса превращают влажный воздух в доступные капли.";
  if (/water-cycle|cycle|irrig|swale|desalin|desalination/.test(name)) return "Водная схема связывает сбор влаги, распределение и удержание воды в почве.";
  if (/tamar/i.test(name)) return "Тамариск работает как первая соле- и ветроустойчивая линия защиты.";
  if (/date-palms/.test(name)) return "Финиковые пальмы формируют верхний ярус и дают тень нижним плодовым культурам.";
  if (/fig/.test(name)) return "Инжир относится к наиболее устойчивым плодовым видам для сухого микроклимата.";
  if (/pomegranate/.test(name)) return "Гранат подходит для жарких условий и раннего продуктивного яруса.";
  if (/acacia|argan|palm|date|ziziph|olive|fruit|tree/.test(name)) return "Древесный ярус создаёт тень, корневую опору и более устойчивый микроклимат.";
  if (/kustarnikov|shrub/.test(name) && /-2\./.test(name)) return "Кустарники подбираются по солеустойчивости, роли в защите и способности закрывать песок.";
  if (/kustarnikov|shrub/.test(name) && /-3\./.test(name)) return "Защитный кустарниковый слой снижает ветер и помогает удерживать органику на поверхности.";
  if (/kustarnikov|shrub/.test(name) && /-4\./.test(name)) return "Солеустойчивые кустарники работают как нижний ярус между дюнами и деревьями.";
  if (/grass|travy|herb|pasture|forage/.test(name)) return "Травяной слой закрывает песок, удерживает органику и запускает почвообразование.";
  if (/lichen|moss|biocrust|soil|compost|bacteria|fungi/.test(name)) return "Биокорка, микроорганизмы и органика превращают песок в живую поверхность.";
  if (/algae|seaweed|vodoros|ulva|gracilaria|fucus|sargass|laminaria|ascophyllum/.test(name)) return "Морские водоросли дают биомассу для компоста, мульчи и восстановления почвы.";
  if (/sand|dune|grid|wind|fence|barrier|corridor|road/.test(name)) return "Защитная геометрия снижает ветер, перенос песка и солевой аэрозоль.";
  if (/budget|finance|cashflow|econom|model|module|km/.test(name)) return "Проектная схема показывает масштабирование, ресурсы и логику реализации.";
  return `Дополнительный визуальный материал к статье «${title}» (${index + 1}).`;
}(image, cleanTitle, index);
      return {
        ru: caption,
        en: caption,
        fr: caption,
        ar: caption,
      };
    }
    if (articleImages.length > 1) {
      const contextImages = articleImages.slice(1, 4);
      return contextImages.map((image, index) => ({
        image,
        labels: generatedContextLabels(image, index),
      }));
    }
    const pageText = `${title} ${slug}`;
    if (slugKey === "obnovlennaya-sistema-6-zon") {
      return [
        { image: "../assets/article-source/obnovlennaya-sistema-6-zon-source-03.png", labels: { ru: "Шесть зон", en: "Six zones", fr: "Six zones", ar: "ست مناطق" } },
        { image: "../assets/article-source/obnovlennaya-sistema-6-zon-source-01.jpg", labels: { ru: "Дюны и ветер", en: "Dunes and wind", fr: "Dunes et vent", ar: "الكثبان والرياح" } },
        { image: "../assets/article-source/china-principle-47-straw-grid-wide.jpg", labels: { ru: "Антидюнная сетка", en: "Anti-dune grid", fr: "Grille anti-dunes", ar: "شبكة مضادة للكثبان" } },
      ];
    }
    if (slugKey === "zony-posadki") {
      return [
        { image: "../assets/coastal-zones-map.png", labels: { ru: "Зоны посадки", en: "Planting zones", fr: "Zones de plantation", ar: "مناطق الزراعة" } },
        { image: "../assets/article-source/china-principle-47-wind-fence.jpg", labels: { ru: "Защитный пояс", en: "Shelterbelt", fr: "Brise-vent", ar: "حزام حماية" } },
        { image: "../assets/fruit-source-pomegranate.jpg", labels: { ru: "Плодовые внутри", en: "Fruit inside", fr: "Fruitiers à l'intérieur", ar: "الفاكهة في الداخل" } },
      ];
    }
    if (slugKey === "5-zon-standart-dlya-pribrezhnoy-pustyni") {
      return [
        { image: "../assets/article-source/5-zon-standart-dlya-pribrezhnoy-pustyni-3.png", labels: { ru: "Пять поясов", en: "Five belts", fr: "Cinq bandes", ar: "خمسة أحزمة" } },
        { image: "../assets/article-source/china-principle-47-wind-fence.jpg", labels: { ru: "Защитный барьер", en: "Protective barrier", fr: "Barrière protectrice", ar: "حاجز حماية" } },
        { image: "../assets/fruit-source-pomegranate.jpg", labels: { ru: "Внутренняя зона", en: "Inner zone", fr: "Zone intérieure", ar: "المنطقة الداخلية" } },
      ];
    }
    if (slugKey === "kak-realno-rasprostranyaetsya-sol") {
      return [
        { image: "../assets/article-source/kak-realno-rasprostranyaetsya-sol-2.png", labels: { ru: "Градиент соли от океана", en: "Salt gradient from the ocean", fr: "Gradient salin depuis l'océan", ar: "تدرج الملوحة من المحيط" } },
        { image: "../assets/article-source/kak-realno-rasprostranyaetsya-sol-3.png", labels: { ru: "Солевой стресс в корневой зоне", en: "Root-zone salt stress", fr: "Stress salin dans la zone racinaire", ar: "الإجهاد الملحي في منطقة الجذور" } },
        { image: "../assets/article-source/road-corridor-03-roadside-swales.png", labels: { ru: "Водоудержание снижает поверхностное накопление соли", en: "Water retention reduces surface salt buildup", fr: "La rétention d'eau réduit l'accumulation du sel en surface", ar: "يساعد احتجاز المياه على تقليل تراكم الملح على السطح" } },
      ];
    }
    if (slugKey === "otkuda-beretsya-sol-na-poberezhe") {
      return [
        { image: "../assets/article-source/otkuda-beretsya-sol-na-poberezhe-source-01.png", labels: { ru: "Солевой стресс", en: "Salt stress", fr: "Stress salin", ar: "الإجهاد الملحي" } },
        { image: "../assets/article-source/otkuda-beretsya-sol-na-poberezhe-source-02.jpg", labels: { ru: "Ожог листьев", en: "Leaf burn", fr: "Brûlure des feuilles", ar: "احتراق حواف الأوراق" } },
        { image: "../assets/article-source/travy-ot-okeana-po-zonam-source-01.jpg", labels: { ru: "Слои защиты", en: "Protection layers", fr: "Couches de protection", ar: "طبقات الحماية" } },
      ];
    }
    if (/sol|salt|salin/i.test(pageText)) {
      return [
        { image: "../assets/article-source/otkuda-beretsya-sol-na-poberezhe-source-01.png", labels: { ru: "Пути распространения соли", en: "Salt pathways", fr: "Voies du sel", ar: "مسارات الملح" } },
        { image: "../assets/article-source/otkuda-beretsya-sol-na-poberezhe-1.png", labels: { ru: "Источники соли", en: "Salt sources", fr: "Sources du sel", ar: "مصادر الملح" } },
        { image: "../assets/air-biocrust-soil.jpg", labels: { ru: "Почва и испарение", en: "Soil and evaporation", fr: "Sol et évaporation", ar: "التربة والتبخر" } },
      ];
    }
    if (/pesk|sand|dune|zakrepl/i.test(pageText)) {
      return [
        { image: "../assets/article-source/3-tipa-zakrepleniya-peska-1.png", labels: { ru: "Закрепление песка", en: "Sand fixation", fr: "Fixation du sable", ar: "تثبيت الرمال" } },
        { image: "../assets/sand-grid.jpg", labels: { ru: "Сетки и микрорельеф", en: "Grids and microrelief", fr: "Grilles et microrelief", ar: "الشبكات والتضاريس الدقيقة" } },
        { image: "../assets/air-tamarix-dune.jpg", labels: { ru: "Живой ветролом", en: "Living windbreak", fr: "Brise-vent vivant", ar: "مصد رياح حي" } },
      ];
    }
    if (/tuman|fog|vlaga|water|vozduh/i.test(pageText)) {
      return [
        { image: "../assets/air-ocean-fog.jpg", labels: { ru: "Океанический туман", en: "Ocean fog", fr: "Brouillard océanique", ar: "ضباب المحيط" } },
        { image: "../assets/air-dew-leaves.jpg", labels: { ru: "Роса на листьях", en: "Dew on leaves", fr: "Rosée sur les feuilles", ar: "ندى على الأوراق" } },
        { image: "../assets/air-water-cycle-diagram.jpg", labels: { ru: "Цикл влаги", en: "Moisture cycle", fr: "Cycle de l'humidité", ar: "دورة الرطوبة" } },
      ];
    }
    if (/derev|tree|acacia|tamarix|plod|fruit|kustarn/i.test(pageText)) {
      return [
        { image: "../assets/air-tamarix-dune.jpg", labels: { ru: "Тамариск и дюны", en: "Tamarix and dunes", fr: "Tamaris et dunes", ar: "الطرفاء والكثبان" } },
        { image: "../assets/air-acacia-canopy.jpg", labels: { ru: "Акация и тень", en: "Acacia and shade", fr: "Acacia et ombre", ar: "الأكاسيا والظل" } },
        { image: "../assets/shade-agriculture.png", labels: { ru: "Продуктивный ярус", en: "Productive layer", fr: "Couche productive", ar: "الطبقة الإنتاجية" } },
      ];
    }
    if (/travy|grass|mhi|lishayn|biokork|pochv|soil/i.test(pageText)) {
      return [
        { image: "../assets/biocrust-soil.jpg", labels: { ru: "Биокорка", en: "Biocrust", fr: "Biocroûte", ar: "القشرة الحيوية" } },
        { image: "../assets/air-lichen-soil.jpg", labels: { ru: "Лишайники", en: "Lichens", fr: "Lichens", ar: "الأشنات" } },
        { image: "../assets/coastal-grass.jpg", labels: { ru: "Травяной слой", en: "Grass layer", fr: "Couche herbacée", ar: "الغطاء العشبي" } },
      ];
    }
    if (/vodoros|algae|seaweed|kompost|compost|mulch/i.test(pageText)) {
      return [
        { image: "../assets/seaweed-sand.png", labels: { ru: "Водоросли и песок", en: "Seaweed and sand", fr: "Algues et sable", ar: "الطحالب والرمال" } },
        { image: "../assets/article-source/edinaya-tablica-griby-bakterii-kompost-po-zonam-1.png", labels: { ru: "Компост и микробиология", en: "Compost and microbiology", fr: "Compost et microbiologie", ar: "السماد والميكروبيولوجيا" } },
        { image: "../assets/air-biocrust-soil.jpg", labels: { ru: "Живая почва", en: "Living soil", fr: "Sol vivant", ar: "تربة حية" } },
      ];
    }
    if (/finans|budget|cashflow|ekonom|p-l|p&l/i.test(pageText)) {
      return [
        { image: "../assets/one-km-module.png", labels: { ru: "Модуль 1 км", en: "1 km module", fr: "Module de 1 km", ar: "وحدة 1 كم" } },
        { image: "../assets/article-source/finansovaya-tablica-p-l-cashflow-30-km-1.png", labels: { ru: "Финансовая структура", en: "Financial structure", fr: "Structure financière", ar: "الهيكل المالي" } },
        { image: "../assets/coastal-zones-map.png", labels: { ru: "Масштабирование", en: "Scaling", fr: "Mise à l'échelle", ar: "التوسع" } },
      ];
    }
    return [profile, ...fallback.filter((item) => item.image !== profile.image)].slice(0, 3);
  }

  function enhanceVisuals() {
    const main = document.querySelector("main");
    const articleBody = document.querySelector(".source-article");
    if (!main || !articleBody) return;
    const lang = currentLang();
    const profile = profileForPage();
    const heroImg = document.querySelector(".article-hero .article-visual img");
    if (heroImg && !heroImg.dataset.manualImage) {
      heroImg.src = profile.image;
      heroImg.dataset.manualImage = "auto";
    }
    let section = document.querySelector(".article-context-visuals");
    const items = contextVisualItemsForPage(profile);
    const signature = items.map((item) => `${item.image}:${item.labels?.ru || ""}`).join("|");
    if (section?.dataset.contextSignature !== signature) {
      section?.remove();
      section = document.createElement("section");
      section.className = "section article-context-visuals";
      section.dataset.contextSignature = signature;
      section.innerHTML = items.map((item) => `
        <figure>
          <img src="${item.image}" alt="">
          <figcaption data-labels="${encodeURIComponent(JSON.stringify(item.labels))}"></figcaption>
        </figure>
      `).join("");
      const layout = articleBody.closest(".article-layout");
      if (layout) layout.after(section);
    }
    section.querySelectorAll("figcaption").forEach((caption) => {
      const rawLabels = caption.dataset.labels || "{}";
      const labels = JSON.parse(rawLabels.startsWith("%") ? decodeURIComponent(rawLabels) : rawLabels);
      caption.textContent = labels[lang] || labels.en || "";
    });
  }

  function addCatalogImages() {
    document.querySelectorAll(".article-row").forEach((row) => {
      if (row.querySelector(".article-row-thumb")) return;
      const href = row.getAttribute("href") || "";
      const slugKey = decodeURIComponent(href.split("/").pop() || "").replace(/\.html(?:[?#].*)?$/i, "");
      const articleImages = articleVisualAssets[slugKey] || [];
      const text = row.textContent;
      const profile = articleImages[0]
        ? { image: articleImages[0] }
        : (profiles.find((item) => item.test.test(text)) || fallback[0]);
      const thumb = document.createElement("span");
      thumb.className = "article-row-thumb";
      thumb.style.backgroundImage = `url("${profile.image}")`;
      row.prepend(thumb);
    });
  }

  function polish() {
    polishTextNodes();
    renderSequentialTables();
    renderGenericSequentialTables();
    enhanceArticleNarrative();
    classifyParagraphs();
    linkifyPlainUrls(document.querySelector("main") || document.body);
    enhanceVisuals();
    addCatalogImages();
  }

  document.addEventListener("DOMContentLoaded", () => {
    polish();
    window.setTimeout(polish, 200);
    window.setTimeout(polish, 700);
    document.querySelectorAll(".lang-btn").forEach((button) => {
      button.addEventListener("click", () => window.setTimeout(polish, 80));
    });
  });
})();

