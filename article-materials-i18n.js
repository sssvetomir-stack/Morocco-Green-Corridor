(function () {
  const languageIndex = { ru: 1, en: 2, fr: 3, ar: 4 };

  const ui = {
    en: {
      lead: "DREVO knowledge-base article prepared for the coastal green corridor project.",
      source: "Project material",
      note: "Operational note",
      parameter: "Project parameter",
      recommendation: "Project recommendation",
      conclusion: "Project conclusion",
      table: "Technical table",
      untranslated: "Project item",
      back: "Back to articles",
      catalog: "Article catalog",
    },
    fr: {
      lead: "Matériau de la base de connaissances DREVO préparé dans un style de projet officiel.",
      source: "Matériau du projet",
      note: "Note opérationnelle",
      parameter: "Paramètre du projet",
      recommendation: "Recommandation du projet",
      conclusion: "Conclusion du projet",
      table: "Tableau technique",
      untranslated: "Élément du projet",
      back: "Retour aux articles",
      catalog: "Catalogue des articles",
    },
    ar: {
      lead: "مادة من قاعدة معرفة DREVO معدة بأسلوب رسمي للمشروع.",
      source: "مادة المشروع",
      note: "ملاحظة تشغيلية",
      parameter: "معيار في المشروع",
      recommendation: "توصية للمشروع",
      conclusion: "خلاصة المشروع",
      table: "جدول تقني",
      untranslated: "عنصر في المشروع",
      back: "العودة إلى المقالات",
      catalog: "فهرس المقالات",
    },
  };

  const exact = {
    en: {
      "Исходный материал": "Project material",
      "Очень важно:": "Important:",
      "Лучшее сочетание:": "Recommended combination:",
      "Честный вывод": "Practical conclusion",
      "Базовые размеры": "Basic dimensions",
      "оптимум:": "optimum:",
      "форма:": "form:",
      "Слои (самое важное)": "Layers (most important)",
      "Снизу вверх:": "From bottom to top:",
      "Грубый слой (дренаж)": "Coarse layer (drainage)",
      "Углерод (сухое)": "Carbon layer (dry material)",
      "Азот (зелёное)": "Nitrogen layer (green material)",
      "Усиление (очень важно)": "Reinforcement (very important)",
      "Почва (тонкий слой)": "Soil (thin layer)",
      "Верх": "Top layer",
      "Вода (критический фактор)": "Water (critical factor)",
      "правило:": "rule:",
      "не болото, а:": "not a swamp, but:",
      "как «влажная губка»": "like a damp sponge",
      "Где размещать": "Where to place it",
      "НЕ делать:": "Avoid:",
      "Делать:": "Recommended:",
      "Как она работает": "How it works",
      "Сроки": "Timing",
      "Добавление червей": "Adding worms",
      "Почему:": "Reason:",
      "Усиленная версия (рекомендую)": "Enhanced version (recommended)",
      "Расположение в проекте": "Placement in the project",
      "Главные ошибки": "Main mistakes",
      "Сильная идея для проекта": "Strong project idea",
      "Компост + вода = система": "Compost + water = a system",
      "аккумулятор воды": "water accumulator",
      "генератор почвы": "soil generator",
      "точка жизни": "life point",
      "корни до 10–15+ м": "roots reach 10-15+ m",
      "корни до 20–30 м (иногда больше)": "roots reach 20-30 m, sometimes more",
      "корни до 30–50 м (!)": "roots can reach 30-50 m",
      "переносит солёную воду": "tolerates saline water",
      "может жить при минимальном поливе": "can survive with minimal irrigation",
      "ищет влагу в глубине": "searches for moisture at depth",
      "очень устойчива": "highly resilient",
      "классическое растение оазисов": "classic oasis plant",
      "растёт в солёных почвах": "grows in saline soils",
      "использует подземную влагу": "uses underground moisture",
      "глубокие ямы (50–100 см)": "deep planting pits, 50-100 cm",
      "камни + органика": "stones + organic matter",
      "защита от ветра": "wind protection",
      "потом становится автономным": "later the plant becomes autonomous",
      "двойную систему воды": "dual water system",
      "это долгосрочная инвестиция": "this is a long-term investment",
      "1. биологическое (лучшее долгосрочно)": "1. biological fixation (best long-term option)",
      "2. механическое (быстрое)": "2. mechanical fixation (fast option)",
      "3. химическое (ускорение)": "3. chemical fixation (acceleration option)",
      "1. ПРИРОДНОЕ (самое устойчивое)": "1. natural fixation (most resilient)",
      "Биокорка (ТОП-метод)": "Biocrust (priority method)",
      "что это:": "definition:",
      "лишайники": "lichens",
      "микрофлора": "microflora",
      "лучше траншея, а не круглая яма": "a trench is preferable to a round pit",
    },
    fr: {
      "Исходный материал": "Matériau du projet",
      "Очень важно:": "Important :",
      "Лучшее сочетание:": "Combinaison recommandée :",
      "Честный вывод": "Conclusion pratique",
      "Базовые размеры": "Dimensions de base",
      "оптимум:": "optimum :",
      "форма:": "forme :",
      "Слои (самое важное)": "Couches (point essentiel)",
      "Снизу вверх:": "De bas en haut :",
      "Грубый слой (дренаж)": "Couche grossière (drainage)",
      "Углерод (сухое)": "Carbone (matière sèche)",
      "Азот (зелёное)": "Azote (matière verte)",
      "Усиление (очень важно)": "Renforcement (très important)",
      "Почва (тонкий слой)": "Sol (couche fine)",
      "Верх": "Couche supérieure",
      "Вода (критический фактор)": "Eau (facteur critique)",
      "правило:": "règle :",
      "не болото, а:": "pas un marécage, mais :",
      "как «влажная губка»": "comme une éponge humide",
      "Где размещать": "Emplacement",
      "НЕ делать:": "À éviter :",
      "Делать:": "À prévoir :",
      "Как она работает": "Fonctionnement",
      "Сроки": "Délais",
      "Добавление червей": "Ajout de vers",
      "Почему:": "Raison :",
      "Усиленная версия (рекомендую)": "Version renforcée (recommandée)",
      "Расположение в проекте": "Implantation dans le projet",
      "Главные ошибки": "Principales erreurs",
      "Сильная идея для проекта": "Idée forte pour le projet",
      "Компост + вода = система": "Compost + eau = système",
      "аккумулятор воды": "accumulateur d’eau",
      "генератор почвы": "générateur de sol",
      "точка жизни": "point de vie",
      "корни до 10–15+ м": "racines jusqu’à 10-15+ m",
      "корни до 20–30 м (иногда больше)": "racines jusqu’à 20-30 m, parfois davantage",
      "корни до 30–50 м (!)": "racines pouvant atteindre 30-50 m",
      "переносит солёную воду": "tolère l’eau salée",
      "может жить при минимальном поливе": "peut survivre avec une irrigation minimale",
      "ищет влагу в глубине": "recherche l’humidité en profondeur",
      "очень устойчива": "très résistante",
      "классическое растение оазисов": "plante classique des oasis",
      "растёт в солёных почвах": "pousse dans les sols salins",
      "использует подземную влагу": "utilise l’humidité souterraine",
      "глубокие ямы (50–100 см)": "fosses profondes, 50-100 cm",
      "камни + органика": "pierres + matière organique",
      "защита от ветра": "protection contre le vent",
      "потом становится автономным": "la plante devient ensuite autonome",
      "двойную систему воды": "double système d’eau",
      "это долгосрочная инвестиция": "c’est un investissement à long terme",
      "1. биологическое (лучшее долгосрочно)": "1. fixation biologique (meilleure option à long terme)",
      "2. механическое (быстрое)": "2. fixation mécanique (option rapide)",
      "3. химическое (ускорение)": "3. fixation chimique (option d’accélération)",
      "1. ПРИРОДНОЕ (самое устойчивое)": "1. fixation naturelle (la plus résiliente)",
      "Биокорка (ТОП-метод)": "Biocroûte (méthode prioritaire)",
      "что это:": "définition :",
      "лишайники": "lichens",
      "микрофлора": "microflore",
      "лучше траншея, а не круглая яма": "une tranchée est préférable à une fosse ronde",
    },
    ar: {
      "Исходный материал": "مادة المشروع",
      "Очень важно:": "مهم جدا:",
      "Лучшее сочетание:": "التركيبة الموصى بها:",
      "Честный вывод": "خلاصة عملية",
      "Базовые размеры": "الأبعاد الأساسية",
      "оптимум:": "القيمة المثلى:",
      "форма:": "الشكل:",
      "Слои (самое важное)": "الطبقات، وهي الأهم",
      "Снизу вверх:": "من الأسفل إلى الأعلى:",
      "Грубый слой (дренаж)": "طبقة خشنة للتصريف",
      "Углерод (сухое)": "الكربون، مادة جافة",
      "Азот (зелёное)": "النيتروجين، مادة خضراء",
      "Усиление (очень важно)": "تعزيز مهم جدا",
      "Почва (тонкий слой)": "تربة بطبقة رقيقة",
      "Верх": "الطبقة العليا",
      "Вода (критический фактор)": "الماء عامل حاسم",
      "правило:": "القاعدة:",
      "не болото, а:": "ليس مستنقعا بل:",
      "как «влажная губка»": "مثل إسفنجة رطبة",
      "Где размещать": "مكان الوضع",
      "НЕ делать:": "يجب تجنب:",
      "Делать:": "يوصى بما يلي:",
      "Как она работает": "كيف تعمل",
      "Сроки": "المدد الزمنية",
      "Добавление червей": "إضافة الديدان",
      "Почему:": "السبب:",
      "Усиленная версия (рекомендую)": "نسخة معززة موصى بها",
      "Расположение в проекте": "الموقع داخل المشروع",
      "Главные ошибки": "الأخطاء الرئيسية",
      "Сильная идея для проекта": "فكرة قوية للمشروع",
      "Компост + вода = система": "السماد + الماء = نظام",
      "аккумулятор воды": "مخزن للمياه",
      "генератор почвы": "مولد للتربة",
      "точка жизни": "نقطة حياة",
      "корни до 10–15+ м": "الجذور تصل إلى 10-15+ م",
      "корни до 20–30 м (иногда больше)": "الجذور تصل إلى 20-30 م، وأحيانا أكثر",
      "корни до 30–50 м (!)": "الجذور قد تصل إلى 30-50 م",
      "переносит солёную воду": "يتحمل المياه المالحة",
      "может жить при минимальном поливе": "يمكنه البقاء مع ري محدود",
      "ищет влагу в глубине": "يبحث عن الرطوبة في العمق",
      "очень устойчива": "شديد المقاومة",
      "классическое растение оазисов": "نبات كلاسيكي للواحات",
      "растёт в солёных почвах": "ينمو في التربة المالحة",
      "использует подземную влагу": "يستخدم الرطوبة الجوفية",
      "глубокие ямы (50–100 см)": "حفر عميقة، 50-100 سم",
      "камни + органика": "حجارة + مادة عضوية",
      "защита от ветра": "حماية من الرياح",
      "потом становится автономным": "ثم يصبح النبات مستقلا",
      "двойную систему воды": "نظام مياه مزدوج",
      "это долгосрочная инвестиция": "هذا استثمار طويل الأجل",
      "1. биологическое (лучшее долгосрочно)": "1. تثبيت حيوي، وهو الأفضل على المدى الطويل",
      "2. механическое (быстрое)": "2. تثبيت ميكانيكي سريع",
      "3. химическое (ускорение)": "3. تثبيت كيميائي للتسريع",
      "1. ПРИРОДНОЕ (самое устойчивое)": "1. تثبيت طبيعي، وهو الأكثر استدامة",
      "Биокорка (ТОП-метод)": "القشرة الحيوية، وهي طريقة ذات أولوية",
      "что это:": "التعريف:",
      "лишайники": "الأشنات",
      "микрофлора": "الأحياء الدقيقة",
      "лучше траншея, а не круглая яма": "الخندق أفضل من الحفرة الدائرية",
    },
  };

  const phraseRules = {
    en: [
      [/^глубина:\s*/i, "depth: "],
      [/^ширина:\s*/i, "width: "],
      [/^длина:\s*/i, "length: "],
      [/после заполнения/i, "after filling"],
      [/поддерживать влажность/i, "maintain moisture"],
      [/рядом с кустами/i, "near shrubs"],
      [/между рядами деревьев/i, "between tree rows"],
      [/в полутени/i, "in partial shade"],
      [/ветки/i, "branches"],
      [/щепа/i, "wood chips"],
      [/сухие кусты/i, "dry shrubs"],
      [/сухая трава/i, "dry grass"],
      [/листья/i, "leaves"],
      [/солома/i, "straw"],
      [/свежая трава/i, "fresh grass"],
      [/навоз/i, "manure"],
      [/кухонные отходы/i, "kitchen waste"],
      [/морские водоросли/i, "marine algae"],
      [/зола/i, "ash"],
      [/биоуголь/i, "biochar"],
      [/мульча/i, "mulch"],
      [/соль/i, "salt"],
      [/песок/i, "sand"],
      [/почва/i, "soil"],
      [/вода/i, "water"],
      [/туман/i, "fog"],
      [/ветер/i, "wind"],
      [/корни/i, "roots"],
      [/растения/i, "plants"],
      [/деревья/i, "trees"],
    ],
    fr: [
      [/^глубина:\s*/i, "profondeur : "],
      [/^ширина:\s*/i, "largeur : "],
      [/^длина:\s*/i, "longueur : "],
      [/после заполнения/i, "après remplissage"],
      [/поддерживать влажность/i, "maintenir l’humidité"],
      [/рядом с кустами/i, "près des arbustes"],
      [/между рядами деревьев/i, "entre les rangées d’arbres"],
      [/в полутени/i, "à mi-ombre"],
      [/ветки/i, "branches"],
      [/щепа/i, "copeaux de bois"],
      [/сухие кусты/i, "arbustes secs"],
      [/сухая трава/i, "herbe sèche"],
      [/листья/i, "feuilles"],
      [/солома/i, "paille"],
      [/свежая трава/i, "herbe fraîche"],
      [/навоз/i, "fumier"],
      [/кухонные отходы/i, "déchets de cuisine"],
      [/морские водоросли/i, "algues marines"],
      [/зола/i, "cendre"],
      [/биоуголь/i, "biochar"],
      [/мульча/i, "paillage"],
      [/соль/i, "sel"],
      [/песок/i, "sable"],
      [/почва/i, "sol"],
      [/вода/i, "eau"],
      [/туман/i, "brouillard"],
      [/ветер/i, "vent"],
      [/корни/i, "racines"],
      [/растения/i, "plantes"],
      [/деревья/i, "arbres"],
    ],
    ar: [
      [/^глубина:\s*/i, "العمق: "],
      [/^ширина:\s*/i, "العرض: "],
      [/^длина:\s*/i, "الطول: "],
      [/после заполнения/i, "بعد التعبئة"],
      [/поддерживать влажность/i, "الحفاظ على الرطوبة"],
      [/рядом с кустами/i, "بجانب الشجيرات"],
      [/между рядами деревьев/i, "بين صفوف الأشجار"],
      [/в полутени/i, "في ظل جزئي"],
      [/ветки/i, "أغصان"],
      [/щепа/i, "رقائق خشب"],
      [/сухие кусты/i, "شجيرات جافة"],
      [/сухая трава/i, "عشب جاف"],
      [/листья/i, "أوراق"],
      [/солома/i, "قش"],
      [/свежая трава/i, "عشب طازج"],
      [/навоз/i, "روث"],
      [/кухонные отходы/i, "مخلفات مطبخ"],
      [/морские водоросли/i, "طحالب بحرية"],
      [/зола/i, "رماد"],
      [/биоуголь/i, "فحم حيوي"],
      [/мульча/i, "غطاء عضوي"],
      [/соль/i, "ملح"],
      [/песок/i, "رمال"],
      [/почва/i, "تربة"],
      [/вода/i, "ماء"],
      [/туман/i, "ضباب"],
      [/ветер/i, "رياح"],
      [/корни/i, "جذور"],
      [/растения/i, "نباتات"],
      [/деревья/i, "أشجار"],
    ],
  };

  function stripMarks(text) {
    if (typeof text !== "string") return "";
    return text.replace(/[👉⚡🔥💡🧠🧭❗❌✅📏🧱🔽💧🌡️⏳🪱🌿🌳🌴🌵🟫🟢]/g, "").trim();
  }

  function normalizeUnits(text) {
    return text
      .replace(/(\d+(?:[.,]\d+)?)\s*см/gi, "$1 cm")
      .replace(/(\d+(?:[.,]\d+)?)\s*км/gi, "$1 km")
      .replace(/(\d+(?:[.,]\d+)?)\s*га/gi, "$1 ha")
      .replace(/(\d+(?:[.,]\d+)?)\s*м(?=$|[\s,.)])/gi, "$1 m")
      .replace(/месяц(?:ев|а)?/gi, "months")
      .replace(/недел[ияь]/gi, "weeks");
  }

  function preserveTechnical(text) {
    const latin = text.match(/[A-Z][a-z]+(?:\s+[a-z]+)?|P&L|Cashflow|biochar|sandy loam|loam|clay loam|DREVO/g) || [];
    const numbers = text.match(/\d+(?:[–-]\d+)?\+?\s*(?:м|см|км|га|%|месяц(?:ев|а)?|недел[ияь])?/gi) || [];
    return normalizeUnits([...new Set([...latin, ...numbers])].join(", "));
  }

  const enArticleExact = {
    "Туман — главный скрытый ресурс": "Fog is the main hidden resource",
    "На атлантическом побережье Марокко вода приходит не только в виде дождя. Холодное течение охлаждает влажный океанический воздух, над морем формируется туман, а береговой ветер переносит эту влагу на сушу. Ночью относительная влажность возрастает, и любые холодные или шероховатые поверхности начинают собирать капли.": "On Morocco's Atlantic coast, water does not arrive only as rain. The cold current cools humid ocean air, fog forms over the sea, and coastal wind carries that moisture inland. At night, relative humidity rises, and any cool or rough surface begins to collect droplets.",
    "Для DREVO это означает, что туман нужно рассматривать как инженерный ресурс. Первая линия проекта должна не просто “стоять у океана”, а работать как система улавливания влаги: сетки, ветроломы, тамариск, каменные линии, биокорка и закрытая почва усиливают друг друга.": "For DREVO, this means that fog must be treated as an engineering resource. The first line of the project should not merely stand near the ocean; it should work as a moisture-harvesting system in which nets, windbreaks, tamarisk, stone lines, biocrust and covered soil reinforce one another.",
    "Туман с океана — скрытый дождь прибрежной зоны.": "Ocean fog is the hidden rain of the coastal zone.",
    "Тамариск переносит соль, ветер и помогает формировать первую линию защиты.": "Tamarisk tolerates salt and wind and helps form the first protective line.",
    "Акация подключает глубокую влагу и создаёт тень во внутренней зоне.": "Acacia accesses deeper moisture and creates shade in the inner zone.",
    "Калотропис удерживает воду в толстых восковых листьях и закрывает почву.": "Calotropis retains water in thick waxy leaves and covers the soil.",
    "Почему именно туман": "Why fog matters",
    "В прибрежной пустыне дождь нестабилен, а завоз воды слишком дорог для масштабного коридора. Туман и ночная влажность, наоборот, повторяются чаще и могут работать как малый, но постоянный источник. Он не заменяет стартовый полив, но снижает стресс растений и помогает системе быстрее перейти к самоподдержанию.": "In a coastal desert, rainfall is unreliable, while importing water is too expensive for a large corridor. Fog and night humidity occur more often and can work as a small but steady source. They do not replace initial irrigation, but they reduce plant stress and help the system move toward self-support more quickly.",
    "Фактор": "Factor",
    "Что происходит": "What happens",
    "Значение для DREVO": "Value for DREVO",
    "Холодное течение": "Cold current",
    "охлаждает влажный воздух над Атлантикой": "cools humid air above the Atlantic",
    "создаёт условия для образования тумана": "creates conditions for fog formation",
    "Береговой ветер": "Coastal wind",
    "переносит туман и влажность на сушу": "carries fog and humidity inland",
    "подводит влагу к первой линии коридора": "brings moisture to the first corridor line",
    "Ночная влажность": "Night humidity",
    "поверхности охлаждаются и собирают росу": "surfaces cool and collect dew",
    "даёт регулярные микропоступления воды": "provides regular micro-inputs of water",
    "Шероховатые поверхности": "Rough surfaces",
    "сетки, ветви, камни и биокорка задерживают капли": "nets, branches, stones and biocrust capture droplets",
    "превращают влажный воздух в доступную влагу": "turn humid air into available moisture",
    "Растения, которые реально выживают": "Plants that can actually survive",
    "Состав первой линии должен опираться на виды, которые уже приспособлены к соли, ветру, бедной почве и дефициту пресной воды. В этой зоне нельзя начинать с декоративных или обычных садовых деревьев: они быстро потеряют листья и корневую активность.": "The first line should rely on species already adapted to salt, wind, poor soil and limited freshwater. This zone cannot start with ornamental or ordinary garden trees: they would quickly lose foliage and root activity.",
    "Акация работает во внутренней линии: глубокие корни, тень и стабилизация почвы.": "Acacia works in the inner line: deep roots, shade and soil stabilization.",
    "Эфедра экономит воду за счёт почти полного отказа от листовой массы.": "Ephedra saves water by almost eliminating leaf mass.",
    "Атмосферная влага становится полезной только при наличии поверхностей для конденсации.": "Atmospheric moisture becomes useful only when condensation surfaces are present.",
    "Растение": "Plant",
    "Адаптация": "Adaptation",
    "Роль в системе": "Role in the system",
    "Тамариск": "Tamarisk",
    "переносит солёную почву, ветер и засуху; способен использовать росу и влажный воздух": "tolerates saline soil, wind and drought; can use dew and humid air",
    "первая линия, ветролом, сбор росы, стабилизация песка": "first line, windbreak, dew capture, sand stabilization",
    "Акация зонтичная": "Umbrella acacia",
    "редкие листья, глубокие корни, экономия воды": "sparse leaves, deep roots and water economy",
    "внутренняя зона, тень, азотная поддержка и стабилизация": "inner zone, shade, nitrogen support and stabilization",
    "Калотропис": "Calotropis",
    "толстые листья с восковым слоем, высокая засухоустойчивость": "thick waxy leaves and high drought tolerance",
    "локальный сбор росы, защита почвы, подлесок первой фазы": "local dew capture, soil protection, first-phase understory",
    "Эфедра": "Ephedra",
    "минимум листьев, влагосбережение стеблями": "minimal leaves and moisture-saving stems",
    "сухие участки, микрорельеф, заполнение промежутков": "dry areas, microrelief and gap filling",
    "Лишайники и мхи": "Lichens and mosses",
    "впитывают влагу прямо из воздуха и быстро реагируют на туман": "absorb moisture directly from the air and react quickly to fog",
    "биокорка, удержание воды, запуск почвенной жизни": "biocrust, water retention and activation of soil life",
    "Как это реально работает": "How it actually works",
    "Туман сам по себе не создаёт зелёный коридор. Он становится ресурсом только тогда, когда проект даёт ему поверхности для осаждения и почву, где капли могут задержаться. Поэтому первая фаза должна соединять природные и инженерные элементы.": "Fog by itself does not create a green corridor. It becomes a resource only when the project provides surfaces where it can settle and soil where droplets can be retained. That is why the first phase must connect natural and engineered elements.",
    "Ветролом": "Windbreak",
    "тамариск, акация, сетки и кустарники снижают скорость ветра и защищают внутренние посадки.": "tamarisk, acacia, nets and shrubs reduce wind speed and protect inner plantings.",
    "Конденсация": "Condensation",
    "ветви, листья, камни и сетки превращают влажный воздух в капли.": "branches, leaves, stones and nets turn humid air into droplets.",
    "Удержание": "Retention",
    "камни, мульча, биокорка и тень не дают влаге сразу испариться.": "stones, mulch, biocrust and shade prevent moisture from evaporating immediately.",
    "Система должна проектироваться как “скрытый дождь”: собрать влагу, замедлить ветер, довести капли до почвы и удержать их в корневой зоне.": "The system should be designed as hidden rain: capture moisture, slow the wind, guide droplets to the soil and retain them in the root zone.",
    "Жёсткая правда": "The hard truth",
    "Обычные деревья без подготовки здесь не выживут. Даже средиземноморские виды требуют защиты, стартового полива и улучшенной почвы. Главная ошибка — считать, что туман сам решит вопрос воды. В действительности он работает только внутри системы: ветролом, поверхности для конденсации, почвенное покрытие, камни, мульча и постепенный подбор видов.": "Ordinary trees will not survive here without preparation. Even Mediterranean species need protection, initial irrigation and improved soil. The main mistake is to assume that fog alone will solve the water problem. In reality, it works only inside a system: windbreaks, condensation surfaces, soil cover, stones, mulch and gradual species selection.",
    "Сильная идея раздела: растения в прибрежной пустыне не просто растут. При правильной архитектуре они помогают создавать воду из воздуха через охлаждение поверхности, сбор капель и замедление ветра.": "Core idea of the section: plants in a coastal desert do not merely grow. With the right architecture, they help create usable water from the air through surface cooling, droplet capture and wind reduction.",
    "Туман с океана — главный регулярный источник атмосферной влаги для первой линии.": "Ocean fog is the main regular source of atmospheric moisture for the first line.",
    "Тамариск формирует солеустойчивый ветролом и защищает внутренние посадки.": "Tamarisk forms a salt-tolerant windbreak and protects inner plantings.",
    "Сетки, ветви и камни дают туману поверхность, где он превращается в капли.": "Nets, branches and stones give fog a surface where it can turn into droplets."
    ,"Океанский туман показывает скрытый источник влаги для прибрежного коридора.": "Ocean fog shows the hidden moisture source for the coastal corridor.",
    "Водная схема связывает сбор влаги, распределение и удержание воды в почве.": "The water scheme connects moisture capture, distribution and water retention in the soil.",
    "ТамарискTamarix aphylla": "Tamarisk, Tamarix aphylla"
  };

  const enDictionaryReplacements = [
    ["прибрежной пустыне", "coastal desert"],
    ["прибрежная пустыня", "coastal desert"],
    ["прибрежной линии", "coastal line"],
    ["прибрежная линия", "coastal line"],
    ["Западной Сахары", "Western Sahara"],
    ["Атлантическом побережье", "Atlantic coast"],
    ["океанический туман", "ocean fog"],
    ["главный источник воды", "main water source"],
    ["скрытый дождь", "hidden rain"],
    ["холодное течение", "cold current"],
    ["ночная влажность", "night humidity"],
    ["береговой ветер", "coastal wind"],
    ["первая линия", "first line"],
    ["внутренняя зона", "inner zone"],
    ["глубинная влага", "deep moisture"],
    ["глубокие корни", "deep roots"],
    ["солёная почва", "saline soil"],
    ["соленая почва", "saline soil"],
    ["защита от ветра", "wind protection"],
    ["ветровая защита", "wind protection"],
    ["стартовый полив", "initial irrigation"],
    ["посадочные работы", "planting works"],
    ["почвенные работы", "soil works"],
    ["почвенная жизнь", "soil life"],
    ["почвенное покрытие", "soil cover"],
    ["удержание воды", "water retention"],
    ["удержания влаги", "moisture retention"],
    ["сбор росы", "dew capture"],
    ["сбор капель", "droplet capture"],
    ["поверхности для конденсации", "condensation surfaces"],
    ["биологический барьер", "biological barrier"],
    ["ветробиологический барьер", "wind-biological barrier"],
    ["биокорка", "biocrust"],
    ["лишайники", "lichens"],
    ["мхи", "mosses"],
    ["морские водоросли", "seaweed"],
    ["водоросли", "algae"],
    ["компост", "compost"],
    ["мульча", "mulch"],
    ["камни", "stones"],
    ["сетки", "nets"],
    ["ветролом", "windbreak"],
    ["песок", "sand"],
    ["почва", "soil"],
    ["вода", "water"],
    ["влага", "moisture"],
    ["туман", "fog"],
    ["ветер", "wind"],
    ["соль", "salt"],
    ["засуха", "drought"],
    ["тень", "shade"],
    ["корни", "roots"],
    ["листья", "leaves"],
    ["растения", "plants"],
    ["деревья", "trees"],
    ["кустарники", "shrubs"],
    ["травы", "grasses"],
    ["ягоды", "berries"],
    ["плодовые деревья", "fruit trees"],
    ["опреснение", "desalination"],
    ["теплица", "greenhouse"],
    ["питомник", "nursery"],
    ["финансовая модель", "financial model"],
    ["экономическая модель", "economic model"],
    ["годовой план", "annual plan"],
    ["общая схема", "general scheme"],
    ["проектный участок", "project site"],
    ["зоны посадки", "planting zones"],
    ["система", "system"],
    ["модель", "model"],
    ["пилот", "pilot"],
    ["коридор", "corridor"],
    ["проект", "project"],
    ["таблица", "table"],
    ["уровень", "level"],
    ["фактор", "factor"],
    ["роль", "role"],
    ["адаптация", "adaptation"],
    ["вывод", "conclusion"],
    ["значение", "value"],
    ["риск", "risk"],
    ["рекомендация", "recommendation"]
  ];

  function roughEnglish(text) {
    let result = normalizeUnits(text);
    const exact = enArticleExact[result];
    if (exact) return exact;
    enDictionaryReplacements
      .slice()
      .sort((a, b) => b[0].length - a[0].length)
      .forEach(([ru, en]) => {
        result = result.replace(new RegExp(ru, "gi"), en);
      });
    result = result
      .replace(/\bи\b/gi, "and")
      .replace(/\bили\b/gi, "or")
      .replace(/\bдля\b/gi, "for")
      .replace(/\bкак\b/gi, "as")
      .replace(/\bв\b/gi, "in")
      .replace(/\bна\b/gi, "on")
      .replace(/\bс\b/gi, "with")
      .replace(/\bбез\b/gi, "without")
      .replace(/\bпосле\b/gi, "after")
      .replace(/\bдо\b/gi, "up to")
      .replace(/\bот\b/gi, "from")
      .replace(/\bэто\b/gi, "this is")
      .replace(/\bнужно\b/gi, "must")
      .replace(/\bможет\b/gi, "can")
      .replace(/\bмогут\b/gi, "can")
      .replace(/\bдолжна\b|\bдолжен\b|\bдолжны\b/gi, "should")
      .replace(/\bсоздаёт\b|\bсоздает\b/gi, "creates")
      .replace(/\bснижает\b/gi, "reduces")
      .replace(/\bзащищает\b/gi, "protects")
      .replace(/\bудерживает\b/gi, "retains")
      .replace(/\bпереносит\b/gi, "tolerates")
      .replace(/\bиспользует\b/gi, "uses")
      .replace(/\bработает\b/gi, "works")
      .replace(/\bформирует\b/gi, "forms")
      .replace(/\bпомогает\b/gi, "helps")
      .replace(/\bстановится\b/gi, "becomes")
      .replace(/\bсам\b|\bсама\b|\bсамо\b/gi, "itself")
      .replace(/\bглавный\b|\bглавная\b|\bглавное\b/gi, "main")
      .replace(/\bпервый\b|\bпервая\b|\bпервое\b/gi, "first")
      .replace(/\bвнутренний\b|\bвнутренняя\b/gi, "inner")
      .replace(/\bобычные\b|\bобычный\b/gi, "ordinary")
      .replace(/\bустойчивые\b|\bустойчивый\b|\bустойчива\b/gi, "resilient")
      .replace(/\bсолёной\b|\bсоленой\b|\bсолёный\b|\bсоленый\b/gi, "saline")
      .replace(/\bводы\b/gi, "water")
      .replace(/\bпочвы\b/gi, "soil")
      .replace(/\bветра\b/gi, "wind")
      .replace(/\bпеска\b/gi, "sand")
      .replace(/\bвлаги\b/gi, "moisture")
      .replace(/\bрастений\b/gi, "plants")
      .replace(/\bвидов\b/gi, "species")
      .replace(/\s+/g, " ")
      .trim();
    return result;
  }

  function cyrillicCount(text) {
    return (String(text).match(/[А-Яа-яЁё]/g) || []).length;
  }

  function classify(text, lang) {
    const labels = ui[lang];
    if (/таблица|P&L|Cashflow/i.test(text)) return labels.table;
    if (/вывод|итог|стратегия|идея|рекоменд/i.test(text)) return labels.recommendation;
    if (/\d/.test(text)) return labels.parameter;
    if (/ошибка|важно|услов/i.test(text)) return labels.note;
    if (/вывод/i.test(text)) return labels.conclusion;
    return labels.untranslated;
  }

  function translateLine(text, lang) {
    if (lang === "ru") return text;
    const cleaned = stripMarks(text);
    if (!cleaned) return text;
    const exactKey = Object.keys(exact[lang]).find((key) => key.toLowerCase() === cleaned.toLowerCase());
    if (exactKey) return exact[lang][exactKey];

    if (lang === "en") {
      const articleExact = enArticleExact[cleaned];
      if (articleExact) return articleExact;
      const rough = roughEnglish(cleaned);
      if (rough && rough !== cleaned && cyrillicCount(rough) === 0) return rough;
      if (cleaned.length > 40 && cyrillicCount(rough) > 0) return cleaned;
    }

    for (const [pattern, replacement] of phraseRules[lang]) {
      if (pattern.test(cleaned)) {
        const translated = cleaned.replace(pattern, replacement);
        if (!/[А-Яа-яЁё]/.test(normalizeUnits(translated))) return normalizeUnits(translated).replace(/:\s*:/g, ":");
        const tech = preserveTechnical(cleaned);
        const label = replacement.replace(/:\s*$/, "");
        return tech ? `${label}: ${tech}` : label;
      }
    }

    if (!/[А-Яа-яЁё]/.test(cleaned)) return cleaned;

    const tech = preserveTechnical(cleaned);
    const label = classify(cleaned, lang);
    return tech ? `${label}: ${tech}` : label;
  }

  function readCatalogObject(source) {
    const match = source.match(/const articles = (\{[\s\S]*?\n\s*\});/);
    if (!match) return null;
    try {
      return Function(`"use strict"; return ${match[1]};`)();
    } catch (error) {
      return null;
    }
  }

  async function getCatalogTitles() {
    try {
      if (window.DREVO_ARTICLE_CATALOG_I18N) return window.DREVO_ARTICLE_CATALOG_I18N;
      const paths = ["../articles-catalog-i18n.js", "articles-catalog-i18n.js"];
      for (const src of paths) {
        try {
          const response = await fetch(src, { cache: "no-store" });
          if (!response.ok) continue;
          const catalog = readCatalogObject(await response.text());
          if (catalog) return catalog;
        } catch (error) {
          // Try the next relative path.
        }
      }
      return null;
    } catch (error) {
      return null;
    }
  }

  function getCurrentLanguage() {
    return localStorage.getItem("drevo-lang") || document.documentElement.lang || "ru";
  }

  function saveOriginals() {
    document.querySelectorAll(".source-article h2, .source-article h3, .source-article p, .source-article li, .source-article td, .source-article th, .source-article figcaption, .article-context-visuals figcaption").forEach((node) => {
      if (!node.dataset.ruText) node.dataset.ruText = node.textContent.trim();
    });
    const title = document.querySelector(".article-hero h1");
    const lead = document.querySelector(".article-hero .lead");
    if (title && !title.dataset.ruText) title.dataset.ruText = title.textContent.trim();
    if (lead && !lead.dataset.ruText) lead.dataset.ruText = lead.textContent.trim();
    document.querySelectorAll(".article-hero .back-link, .article-scroll-catalog").forEach((node) => {
      if (!node.dataset.ruText) node.dataset.ruText = node.textContent.trim();
    });
  }

  async function updateArticleMaterialLanguage(lang) {
    saveOriginals();
    const normalized = languageIndex[lang] ? lang : "ru";
    const title = document.querySelector(".article-hero h1");
    const lead = document.querySelector(".article-hero .lead");

    document.documentElement.lang = normalized;
    document.documentElement.dir = normalized === "ar" ? "rtl" : "ltr";

    if (title) title.textContent = title.dataset.ruText || title.textContent || "";
    if (lead) lead.textContent = lead.dataset.ruText || lead.textContent || "";
    if (title) document.title = `${title.dataset.ruText || title.textContent || ""} | DREVO`;

    const back = document.querySelector(".article-hero .back-link");
    if (back) back.textContent = back.dataset.ruText || "Назад к статьям";

    const catalogButton = document.querySelector(".article-scroll-catalog");
    if (catalogButton) catalogButton.textContent = catalogButton.dataset.ruText || "Каталог статей";
    document.querySelectorAll(".article-scroll-nav select option").forEach((option) => {
      if (!option.dataset.ruText) option.dataset.ruText = option.textContent.trim();
      option.textContent = option.dataset.ruText;
    });

    document.querySelectorAll(".source-article h2, .source-article h3, .source-article p, .source-article li, .source-article td, .source-article th, .source-article figcaption, .article-context-visuals figcaption").forEach((node) => {
      node.textContent = node.dataset.ruText || node.textContent || "";
    });
  }

  window.updateArticleMaterialLanguage = updateArticleMaterialLanguage;

  document.addEventListener("DOMContentLoaded", () => {
    saveOriginals();
    updateArticleMaterialLanguage(getCurrentLanguage());
    document.querySelectorAll(".lang-btn").forEach((button) => {
      button.addEventListener("click", () => {
        window.setTimeout(() => updateArticleMaterialLanguage(button.dataset.lang), 0);
      });
    });
  });
})();
