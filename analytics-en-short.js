(function () {
  const labels = {
    en: {
      mode: "Document mode",
      title: "Analytical concept version",
      lead: "The full English analytical paper is preserved. The short version can be viewed in English, Russian, French and Arabic.",
      full: "Full document",
      short: "Short version"
    },
    ru: {
      mode: "Режим документа",
      title: "Версия аналитической концепции",
      lead: "Полный английский аналитический документ сохранен. Короткую версию можно открыть на английском, русском, французском и арабском языках.",
      full: "Полный документ",
      short: "Короткая версия"
    },
    fr: {
      mode: "Mode du document",
      title: "Version du concept analytique",
      lead: "Le document analytique complet en anglais est conservé. La version courte est disponible en anglais, russe, français et arabe.",
      full: "Document complet",
      short: "Version courte"
    },
    ar: {
      mode: "وضع الوثيقة",
      title: "نسخة المفهوم التحليلي",
      lead: "تم الحفاظ على الوثيقة التحليلية الإنجليزية الكاملة. ويمكن عرض النسخة المختصرة بالإنجليزية والروسية والفرنسية والعربية.",
      full: "الوثيقة الكاملة",
      short: "نسخة مختصرة"
    }
  };

  const shortDocs = {
    en: `
<h2>Short Analytical Concept</h2>
<p>DREVO Coastal Green Corridor is a modular coastal restoration and infrastructure-protection project for arid Atlantic regions of Morocco. Its purpose is to stabilize sand, reduce wind impact, collect hidden moisture from fog, build soil and gradually introduce resilient vegetation.</p>
<h2>Core Problem</h2>
<p>Coastal desert territories combine wind-driven sand, salt aerosol, weak soils, high evaporation and limited freshwater. Conventional greening is too expensive if it depends only on irrigation. The project therefore treats greening as infrastructure: first protection and soil formation, then productive planting.</p>
<h2>Project Logic</h2>
<ol class="document-next-steps document-compact-steps">
<li>Slow wind and sand movement with mesh, barriers and pioneer vegetation.</li>
<li>Capture fog moisture and retain water through micro-relief, mulch and soil cells.</li>
<li>Build a living soil layer through compost, organic matter, seaweed and microbiology.</li>
<li>Introduce drought- and salt-tolerant trees, shrubs and grasses in phases.</li>
<li>Measure results before scaling the model to longer coastal sections.</li>
</ol>
<h2>Basic Module</h2>
<div class="analytic-table-wrap"><table class="analytic-table"><thead><tr><th>Layer</th><th>Function</th></tr></thead><tbody>
<tr><td>Fog line</td><td>Collects atmospheric moisture and supports start-up irrigation.</td></tr>
<tr><td>Bio-barrier</td><td>Reduces wind speed, traps sand and protects the inner corridor.</td></tr>
<tr><td>Soil engineering</td><td>Uses stones, cells, compost and mulch to retain moisture.</td></tr>
<tr><td>Vegetation layer</td><td>Creates roots, shade, organic matter and long-term stability.</td></tr>
</tbody></table></div>
<h2>Pilot Scale</h2>
<p>The recommended pilot is a 5-15 km coastal section. A basic working module may be 50-100 m long, allowing comparison of different species, soil treatments and water solutions before expansion.</p>
<h2>Water Model</h2>
<p>The project should not rely on one water source. A resilient system combines limited start-up irrigation, fog collectors, possible solar desalination, reservoirs, micro-catchments, mulch and strict water control.</p>
<h2>Ecological Zones</h2>
<p>The corridor is organized from ocean exposure to inner protection: coastal stress zone, sand stabilization zone, soil-building zone, water-management zone, agroforestry zone and desert-protection zone.</p>
<h2>Planting Strategy</h2>
<p>The first phase prioritizes survival: Tamarix, Acacia, Atriplex, Casuarina where appropriate, grasses and salt-tolerant shrubs. Fruit crops are introduced only after the site has shade, soil and a stable water regime.</p>
<h2>Budget and Timeline</h2>
<div class="analytic-table-wrap"><table class="analytic-table"><thead><tr><th>Indicator</th><th>Preliminary value</th></tr></thead><tbody>
<tr><td>Pilot duration</td><td>18-24 months</td></tr>
<tr><td>Budget per 1 km</td><td>EUR 40,000-90,000</td></tr>
<tr><td>Working 5 km water scenario</td><td>25-30 m3/day</td></tr>
<tr><td>Scale-up horizon</td><td>5 km, 10 km, 30 km and beyond after verification</td></tr>
</tbody></table></div>
<h2>Expected Result</h2>
<p>The pilot should produce not only a green strip, but reliable field data: which barriers work, which plants survive, how much fog water can be collected, how soil moisture changes and how maintenance costs can be reduced.</p>
<h2>Conclusion</h2>
<p>DREVO is best presented as a nature-based infrastructure pilot for Morocco: a practical, measurable and scalable method for coastal protection, desertification control, local employment and long-term Atlantic green development.</p>`,
    ru: `
<h2>Короткая аналитическая концепция</h2>
<p>DREVO Coastal Green Corridor — модульный проект восстановления прибрежной полосы и защиты инфраструктуры для засушливых атлантических регионов Марокко. Его задача — стабилизировать песок, снизить воздействие ветра, собирать скрытую влагу из тумана, формировать почву и поэтапно вводить устойчивую растительность.</p>
<h2>Ключевая проблема</h2>
<p>Прибрежная пустыня сочетает переносимый ветром песок, солевой аэрозоль, слабые почвы, высокое испарение и дефицит пресной воды. Обычное озеленение становится слишком дорогим, если держится только на поливе. Поэтому проект рассматривает озеленение как инфраструктуру: сначала защита и почвообразование, затем продуктивные посадки.</p>
<h2>Логика проекта</h2>
<ol class="document-next-steps document-compact-steps">
<li>Замедлить ветер и движение песка с помощью сеток, барьеров и пионерной растительности.</li>
<li>Собирать влагу тумана и удерживать воду через микрорельеф, мульчу и почвенные ячейки.</li>
<li>Создать живой почвенный слой с помощью компоста, органики, водорослей и микробиологии.</li>
<li>Поэтапно вводить засухо- и солеустойчивые деревья, кустарники и травы.</li>
<li>Измерить результаты до масштабирования модели на более длинные участки побережья.</li>
</ol>
<h2>Базовый модуль</h2>
<div class="analytic-table-wrap"><table class="analytic-table"><thead><tr><th>Слой</th><th>Функция</th></tr></thead><tbody>
<tr><td>Линия туманоуловителей</td><td>Собирает атмосферную влагу и поддерживает стартовый полив.</td></tr>
<tr><td>Биобарьер</td><td>Снижает скорость ветра, задерживает песок и защищает внутренний коридор.</td></tr>
<tr><td>Почвенная инженерия</td><td>Использует камни, ячейки, компост и мульчу для удержания влаги.</td></tr>
<tr><td>Растительный слой</td><td>Создает корни, тень, органику и долговременную устойчивость.</td></tr>
</tbody></table></div>
<h2>Масштаб пилота</h2>
<p>Рекомендуемый пилот — прибрежный участок 5-15 км. Базовый рабочий модуль может иметь длину 50-100 м, что позволяет сравнивать виды растений, почвенные решения и водные системы до расширения.</p>
<h2>Водная модель</h2>
<p>Проект не должен зависеть от одного источника воды. Устойчивая система сочетает ограниченный стартовый полив, туманоуловители, возможное солнечное опреснение, резервуары, микроводосборы, мульчу и строгий контроль расхода воды.</p>
<h2>Экологические зоны</h2>
<p>Коридор организуется от океанического воздействия к внутренней защите: прибрежная стрессовая зона, зона закрепления песка, зона почвообразования, зона управления водой, агролесная зона и зона защиты пустыни.</p>
<h2>Стратегия посадок</h2>
<p>Первая фаза ориентирована на выживаемость: тамариск, акация, атриплекс, казуарина при подтверждении пригодности, травы и солеустойчивые кустарники. Плодовые культуры вводятся только после появления тени, почвы и устойчивого водного режима.</p>
<h2>Бюджет и сроки</h2>
<div class="analytic-table-wrap"><table class="analytic-table"><thead><tr><th>Показатель</th><th>Предварительное значение</th></tr></thead><tbody>
<tr><td>Срок пилота</td><td>18-24 месяца</td></tr>
<tr><td>Бюджет на 1 км</td><td>40 000-90 000 евро</td></tr>
<tr><td>Рабочий водный сценарий для 5 км</td><td>25-30 м3/день</td></tr>
<tr><td>Горизонт масштабирования</td><td>на 5 км, 10 км, 30 км и далее после проверки</td></tr>
</tbody></table></div>
<h2>Ожидаемый результат</h2>
<p>Пилот должен дать не только зеленую полосу, но и надежные полевые данные: какие барьеры работают, какие растения выживают, сколько воды дает туман, как меняется влажность почвы и как можно снизить эксплуатационные расходы.</p>
<h2>Вывод</h2>
<p>DREVO следует представлять как природно-инженерный инфраструктурный пилот для Марокко: практичный, измеримый и масштабируемый метод защиты побережья, борьбы с опустыниванием, создания занятости и долгосрочного атлантического зеленого развития.</p>`,
    fr: `
<h2>Concept analytique court</h2>
<p>DREVO Coastal Green Corridor est un projet modulaire de restauration côtière et de protection des infrastructures pour les régions atlantiques arides du Maroc. Il vise à stabiliser le sable, réduire l'impact du vent, capter l'humidité cachée du brouillard, construire le sol et introduire progressivement une végétation résiliente.</p>
<h2>Problème central</h2>
<p>Les territoires désertiques côtiers combinent sable transporté par le vent, aérosols salins, sols faibles, forte évaporation et manque d'eau douce. Le verdissement classique devient trop coûteux s'il dépend uniquement de l'irrigation. Le projet traite donc le verdissement comme une infrastructure: d'abord la protection et la formation du sol, puis les plantations productives.</p>
<h2>Logique du projet</h2>
<ol class="document-next-steps document-compact-steps">
<li>Ralentir le vent et le déplacement du sable par des filets, des barrières et une végétation pionnière.</li>
<li>Capter l'humidité du brouillard et retenir l'eau grâce au microrelief, au paillage et aux cellules de sol.</li>
<li>Créer une couche de sol vivante avec compost, matière organique, algues et microbiologie.</li>
<li>Introduire par étapes des arbres, arbustes et herbacées tolérants à la sécheresse et au sel.</li>
<li>Mesurer les résultats avant d'étendre le modèle à des sections côtières plus longues.</li>
</ol>
<h2>Module de base</h2>
<div class="analytic-table-wrap"><table class="analytic-table"><thead><tr><th>Couche</th><th>Fonction</th></tr></thead><tbody>
<tr><td>Ligne de captage du brouillard</td><td>Collecte l'humidité atmosphérique et soutient l'irrigation de démarrage.</td></tr>
<tr><td>Biobarrière</td><td>Réduit la vitesse du vent, retient le sable et protège le corridor intérieur.</td></tr>
<tr><td>Ingénierie du sol</td><td>Utilise pierres, cellules, compost et paillage pour retenir l'humidité.</td></tr>
<tr><td>Couche végétale</td><td>Crée racines, ombre, matière organique et stabilité à long terme.</td></tr>
</tbody></table></div>
<h2>Échelle pilote</h2>
<p>Le pilote recommandé est une section côtière de 5 à 15 km. Un module de travail peut mesurer 50 à 100 m, afin de comparer les espèces, les traitements du sol et les solutions hydriques avant l'extension.</p>
<h2>Modèle hydrique</h2>
<p>Le projet ne doit pas dépendre d'une seule source d'eau. Un système résilient combine irrigation initiale limitée, capteurs de brouillard, éventuel dessalement solaire, réservoirs, microbassins, paillage et contrôle strict de l'eau.</p>
<h2>Zones écologiques</h2>
<p>Le corridor est organisé depuis l'exposition océanique vers la protection intérieure: zone de stress côtier, stabilisation du sable, construction du sol, gestion de l'eau, agroforesterie et protection du désert.</p>
<h2>Stratégie végétale</h2>
<p>La première phase privilégie la survie: tamaris, acacia, atriplex, casuarina lorsque cela est confirmé, graminées et arbustes tolérants au sel. Les cultures fruitières ne viennent qu'après l'installation de l'ombre, du sol et d'un régime hydrique stable.</p>
<h2>Budget et calendrier</h2>
<div class="analytic-table-wrap"><table class="analytic-table"><thead><tr><th>Indicateur</th><th>Valeur préliminaire</th></tr></thead><tbody>
<tr><td>Durée du pilote</td><td>18-24 mois</td></tr>
<tr><td>Budget par 1 km</td><td>40 000-90 000 EUR</td></tr>
<tr><td>Scénario hydrique de travail pour 5 km</td><td>25-30 m3/jour</td></tr>
<tr><td>Horizon d'extension</td><td>5 km, 10 km, 30 km et au-delà après vérification</td></tr>
</tbody></table></div>
<h2>Résultat attendu</h2>
<p>Le pilote doit produire non seulement une bande verte, mais aussi des données de terrain fiables: barrières efficaces, espèces survivantes, rendement du brouillard, évolution de l'humidité du sol et réduction possible des coûts d'entretien.</p>
<h2>Conclusion</h2>
<p>DREVO doit être présenté comme un pilote d'infrastructure fondée sur la nature pour le Maroc: une méthode pratique, mesurable et extensible pour protéger le littoral, lutter contre la désertification, créer de l'emploi local et soutenir un développement vert atlantique à long terme.</p>`,
    ar: `
<h2>مفهوم تحليلي مختصر</h2>
<p>يمثل مشروع DREVO Coastal Green Corridor نموذجا وحداتيا لاستعادة الشريط الساحلي وحماية البنية التحتية في المناطق الأطلسية الجافة بالمغرب. ويهدف إلى تثبيت الرمال، وتقليل تأثير الرياح، وجمع الرطوبة الخفية من الضباب، وبناء التربة، وإدخال غطاء نباتي قادر على الصمود بشكل تدريجي.</p>
<h2>المشكلة الأساسية</h2>
<p>تجمع الصحراء الساحلية بين الرمال المحمولة بالرياح، والرذاذ الملحي، وضعف التربة، وارتفاع التبخر، ونقص المياه العذبة. لذلك يصبح التشجير التقليدي مكلفا إذا اعتمد فقط على الري. ولهذا يتعامل المشروع مع التخضير كبنية تحتية: أولا الحماية وبناء التربة، ثم الزراعات المنتجة.</p>
<h2>منطق المشروع</h2>
<ol class="document-next-steps document-compact-steps">
<li>إبطاء الرياح وحركة الرمال بواسطة الشبكات والحواجز والنباتات الرائدة.</li>
<li>جمع رطوبة الضباب والاحتفاظ بالمياه من خلال التضاريس الدقيقة والملش وخلايا التربة.</li>
<li>بناء طبقة تربة حية باستخدام السماد العضوي والمواد العضوية والطحالب والكائنات الدقيقة.</li>
<li>إدخال الأشجار والشجيرات والأعشاب المقاومة للجفاف والملوحة على مراحل.</li>
<li>قياس النتائج قبل توسيع النموذج إلى مقاطع ساحلية أطول.</li>
</ol>
<h2>الوحدة الأساسية</h2>
<div class="analytic-table-wrap"><table class="analytic-table"><thead><tr><th>الطبقة</th><th>الوظيفة</th></tr></thead><tbody>
<tr><td>خط التقاط الضباب</td><td>يجمع الرطوبة الجوية ويدعم الري في مرحلة الانطلاق.</td></tr>
<tr><td>الحاجز الحيوي</td><td>يخفض سرعة الرياح، ويحتجز الرمال، ويحمي الممر الداخلي.</td></tr>
<tr><td>هندسة التربة</td><td>تستخدم الأحجار والخلايا والسماد والملش للاحتفاظ بالرطوبة.</td></tr>
<tr><td>الغطاء النباتي</td><td>ينشئ الجذور والظل والمادة العضوية والاستقرار طويل الأمد.</td></tr>
</tbody></table></div>
<h2>نطاق المشروع التجريبي</h2>
<p>النطاق المقترح هو مقطع ساحلي بطول 5-15 كم. ويمكن أن يبلغ طول الوحدة العملية 50-100 م، مما يسمح بمقارنة الأنواع النباتية ومعالجات التربة والحلول المائية قبل التوسع.</p>
<h2>النموذج المائي</h2>
<p>لا ينبغي أن يعتمد المشروع على مصدر واحد للمياه. النظام المرن يجمع بين ري أولي محدود، ومصائد الضباب، وإمكانية التحلية الشمسية، والخزانات، وأحواض التجميع الصغيرة، والملش، والرقابة الصارمة على استهلاك المياه.</p>
<h2>المناطق البيئية</h2>
<p>ينظم الممر من التعرض للمحيط نحو الحماية الداخلية: منطقة ضغط ساحلي، منطقة تثبيت الرمال، منطقة بناء التربة، منطقة إدارة المياه، منطقة زراعية غابوية، ومنطقة حماية الصحراء.</p>
<h2>استراتيجية الغرس</h2>
<p>تركز المرحلة الأولى على البقاء: الأثل، الأكاسيا، الأتريبلكس، الكازوارينا عند تأكيد ملاءمتها، والأعشاب والشجيرات المقاومة للملوحة. ولا تدخل المحاصيل المثمرة إلا بعد توفر الظل والتربة ونظام مائي مستقر.</p>
<h2>الميزانية والجدول الزمني</h2>
<div class="analytic-table-wrap"><table class="analytic-table"><thead><tr><th>المؤشر</th><th>القيمة الأولية</th></tr></thead><tbody>
<tr><td>مدة المشروع التجريبي</td><td>18-24 شهرا</td></tr>
<tr><td>الميزانية لكل 1 كم</td><td>40 000-90 000 يورو</td></tr>
<tr><td>سيناريو المياه العملي لمسافة 5 كم</td><td>25-30 م3/اليوم</td></tr>
<tr><td>أفق التوسع</td><td>5 كم، 10 كم، 30 كم وما بعد ذلك بعد التحقق</td></tr>
</tbody></table></div>
<h2>النتيجة المتوقعة</h2>
<p>ينبغي أن ينتج المشروع التجريبي ليس فقط شريطا أخضر، بل بيانات ميدانية موثوقة: أي الحواجز تعمل، أي النباتات تبقى، كمية مياه الضباب الممكن جمعها، تغير رطوبة التربة، وإمكانية خفض تكاليف الصيانة.</p>
<h2>الخلاصة</h2>
<p>ينبغي تقديم DREVO كبرنامج تجريبي للبنية التحتية القائمة على الطبيعة في المغرب: طريقة عملية وقابلة للقياس والتوسع لحماية الساحل، ومكافحة التصحر، وخلق فرص العمل، ودعم التنمية الأطلسية الخضراء طويلة الأمد.</p>`
  };

  function currentLanguage() {
    const active = document.querySelector(".lang-btn.active");
    return active?.dataset.lang || document.documentElement.lang || "en";
  }

  function updatePanelLabels(lang) {
    const dictionary = labels[lang] || labels.en;
    const panel = document.querySelector(".analytics-version-panel");
    if (!panel) return;
    panel.querySelector(".eyebrow").textContent = dictionary.mode;
    panel.querySelector("h2").textContent = dictionary.title;
    panel.querySelector("p:not(.eyebrow)").textContent = dictionary.lead;
    panel.querySelector('[data-analytics-version="full"]').textContent = dictionary.full;
    panel.querySelector('[data-analytics-version="short"]').textContent = dictionary.short;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const article = document.querySelector(".document-paper");
    const panel = document.querySelector(".analytics-version-panel");
    if (!article || !panel) return;

    const fullHtml = article.innerHTML;
    let version = "full";

    const render = () => {
      const lang = currentLanguage();
      updatePanelLabels(lang);
      article.innerHTML = version === "short" ? (shortDocs[lang] || shortDocs.en) : fullHtml;
      document.body.classList.toggle("analytics-short-mode", version === "short");
      document.querySelectorAll(".analytics-version-btn").forEach((button) => {
        button.classList.toggle("active", button.dataset.analyticsVersion === version);
      });
      if (window.initAnalyticsEnToc) window.initAnalyticsEnToc();
    };

    document.querySelectorAll(".analytics-version-btn").forEach((button) => {
      button.addEventListener("click", () => {
        version = button.dataset.analyticsVersion || "full";
        render();
      });
    });

    document.querySelectorAll(".lang-btn").forEach((button) => {
      button.addEventListener("click", () => {
        window.setTimeout(() => {
          if (version === "full" && currentLanguage() !== "en") {
            version = "short";
          }
          render();
        }, 0);
      });
    });

    render();
  });
}());
