(function () {
  const ui = {
    ru: {
      title: "Каталог статей DREVO",
      eyebrow: "База знаний",
      lead: "Материалы DREVO собраны как последовательная база знаний: от общей концепции и водной логики до растений, почвы, инженерных решений, экономики и масштабирования коридора.",
      footer: "Главная",
      pageTitle: "Каталог статей | DREVO Coastal Green Corridor",
      meta: "Каталог статей DREVO Coastal Green Corridor."
    },
    en: {
      title: "DREVO Article Catalog",
      eyebrow: "Knowledge Base",
      lead: "DREVO materials are organized as a sequential knowledge base: from the general concept and water logic to plants, soil, engineering solutions, economics and corridor scaling.",
      footer: "Home",
      pageTitle: "Article Catalog | DREVO Coastal Green Corridor",
      meta: "Article catalog for the DREVO Coastal Green Corridor."
    },
    fr: {
      title: "Catalogue des articles DREVO",
      eyebrow: "Base de connaissances",
      lead: "Les matériaux DREVO sont organisés comme une base de connaissances progressive : de la conception générale et de la logique de l'eau aux plantes, aux sols, aux solutions d'ingénierie, à l'économie et au changement d'échelle du corridor.",
      footer: "Accueil",
      pageTitle: "Catalogue des articles | DREVO Coastal Green Corridor",
      meta: "Catalogue des articles du DREVO Coastal Green Corridor."
    },
    ar: {
      title: "فهرس مقالات DREVO",
      eyebrow: "قاعدة المعرفة",
      lead: "تجمع مواد DREVO في قاعدة معرفة متسلسلة: من المفهوم العام ومنطق المياه إلى النباتات والتربة والحلول الهندسية والاقتصاد وتوسيع نطاق الممر.",
      footer: "الرئيسية",
      pageTitle: "فهرس المقالات | DREVO Coastal Green Corridor",
      meta: "فهرس مقالات مشروع DREVO Coastal Green Corridor."
    }
  };

  const articles = {
    "integrirovannyy-proekt-vosstanovleniya-pribrezhnoy-polosy.html": {
      en: ["Integrated Coastal Strip Restoration Project", "Introductory DREVO logic: fog, barrier, soil, living cover, water and modular expansion."],
      fr: ["Projet intégré de restauration de la bande côtière", "Logique introductive de DREVO : brouillard, barrière, sol, couvert vivant, eau et extension modulaire."],
      ar: ["مشروع متكامل لاستعادة الشريط الساحلي", "المنطق التمهيدي لمشروع DREVO: الضباب، الحاجز، التربة، الغطاء الحي، المياه والتوسع المعياري."]
    },
    "how-trees-drink-air.html": {
      en: ["How Trees “Drink” from the Air", "Fog condensation, leaf moisture uptake and water retention in the soil."],
      fr: ["Comment les arbres « boivent » l'air", "Condensation du brouillard, absorption de l'humidité par les feuilles et rétention de l'eau dans le sol."],
      ar: ["كيف «تشرب» الأشجار من الهواء", "تكاثف الضباب، امتصاص الرطوبة عبر الأوراق واحتفاظ التربة بالمياه."]
    },
    "glavnyy-istochnik-vody-tuman-s-okeana.html": {
      en: ["The Main Water Source: Ocean Fog", "Ocean fog as the hidden rain of the coastal corridor."],
      fr: ["La principale source d'eau : le brouillard océanique", "Le brouillard océanique comme pluie cachée du corridor côtier."],
      ar: ["المصدر الرئيسي للمياه: ضباب المحيط", "ضباب المحيط بوصفه مطرا خفيا للممر الساحلي."]
    },
    "derevya-kotorye-mogut-rabotat-na-glubinnoy-vlage.html": {
      en: ["Trees That Can Use Deep Moisture", "Species with deep roots and the role of deep moisture in the system."],
      fr: ["Arbres capables d'utiliser l'humidité profonde", "Espèces à racines profondes et rôle de l'humidité profonde dans le système."],
      ar: ["أشجار قادرة على الاستفادة من الرطوبة العميقة", "أنواع ذات جذور عميقة ودور الرطوبة الجوفية في المنظومة."]
    },
    "yadro-proverennye-dlya-regiona-analogichnyh-usloviy.html": {
      en: ["Core Species for the Starter Corridor", "A proven core of species for the first corridor stage."],
      fr: ["Noyau d'espèces pour le corridor initial", "Noyau d'espèces éprouvées pour la première étape du corridor."],
      ar: ["النواة النباتية للممر الأولي", "مجموعة أنواع مثبتة للمرحلة الأولى من الممر."]
    },
    "tablica-derevev-dlya-pribrezhnoy-linii-zapadnoy-sahary.html": {
      en: ["Tree Table for the Western Sahara Coastal Line", "A matrix of trees and large shrubs for the first coastal line."],
      fr: ["Tableau des arbres pour la ligne côtière du Sahara occidental", "Matrice d'arbres et de grands arbustes pour la première ligne côtière."],
      ar: ["جدول الأشجار للخط الساحلي للصحراء الغربية", "مصفوفة للأشجار والشجيرات الكبيرة للخط الساحلي الأول."]
    },
    "plodovye-derevya-dlya-teni-vtoraya-faza-proekta.html": {
      en: ["Fruit Trees for Shade: Second Project Phase", "Fruit trees for the second phase after shade, water and protection are established."],
      fr: ["Arbres fruitiers pour l'ombre : deuxième phase du projet", "Arbres fruitiers pour la deuxième phase, après l'ombre, l'eau et la protection."],
      ar: ["أشجار مثمرة للظل: المرحلة الثانية من المشروع", "أشجار مثمرة للمرحلة الثانية بعد توفير الظل والمياه والحماية."]
    },
    "maksimalnyy-spisok-plodovyh-derevev-po-urovnyam-ustoychivosti.html": {
      en: ["Maximum List of Fruit Trees by Resilience Level", "A source-based article on resilience levels and planting order for fruit trees."],
      fr: ["Liste maximale des arbres fruitiers par niveau de résistance", "Article issu de la source sur les niveaux de résistance et l'ordre de plantation des fruitiers."],
      ar: ["القائمة القصوى للأشجار المثمرة حسب مستوى التحمل", "مقال من المصدر عن مستويات التحمل وترتيب زراعة الأشجار المثمرة."]
    },
    "tablica-plodovyh-derevev-maksimalnyy-spisok.html": {
      en: ["Fruit Tree Table: Maximum List", "A consolidated table of fruit trees: water, salt, shade, level and comments."],
      fr: ["Tableau des arbres fruitiers : liste maximale", "Tableau de synthèse des fruitiers : eau, sel, ombre, niveau et commentaire."],
      ar: ["جدول الأشجار المثمرة: القائمة القصوى", "جدول موحد للأشجار المثمرة: المياه، الملوحة، الظل، المستوى والملاحظات."]
    },
    "tablica-kustarnikov-maksimalnyy-spisok.html": {
      en: ["Shrub Table: Maximum List", "Shrubs as the lower protective layer and the basis of the microclimate."],
      fr: ["Tableau des arbustes : liste maximale", "Les arbustes comme couche basse de protection et base du microclimat."],
      ar: ["جدول الشجيرات: القائمة القصوى", "الشجيرات كطبقة حماية منخفضة وأساس للمناخ المحلي."]
    },
    "maksimalnaya-tablica-kustarnikov-zapadnaya-sahara-poberezhe.html": {
      en: ["Maximum Shrub Table: Western Sahara Coast", "An expanded shrub table for the coast of Western Sahara."],
      fr: ["Tableau maximal des arbustes : côte du Sahara occidental", "Tableau élargi des arbustes pour la côte du Sahara occidental."],
      ar: ["الجدول الموسع للشجيرات: ساحل الصحراء الغربية", "جدول موسع للشجيرات الملائمة لساحل الصحراء الغربية."]
    },
    "maksimalnaya-tablica-plodovyh-kustarnikov.html": {
      en: ["Maximum Table of Fruit Shrubs", "Fruit shrubs for the protected productive zone."],
      fr: ["Tableau maximal des arbustes fruitiers", "Arbustes fruitiers pour la zone productive protégée."],
      ar: ["الجدول الموسع للشجيرات المثمرة", "شجيرات مثمرة للمنطقة الإنتاجية المحمية."]
    },
    "maksimalnaya-tablica-trav-zapadnaya-sahara-poberezhe.html": {
      en: ["Maximum Grass Table: Western Sahara Coast", "Grasses and groundcovers for sand fixation and soil activation."],
      fr: ["Tableau maximal des herbes : côte du Sahara occidental", "Herbacées et couvre-sols pour fixer le sable et lancer la formation du sol."],
      ar: ["الجدول الموسع للأعشاب: ساحل الصحراء الغربية", "أعشاب وغطاءات أرضية لتثبيت الرمال وبدء تكوين التربة."]
    },
    "maksimalnaya-tablica-yagod-pribrezhnaya-sahara-poliv.html": {
      en: ["Maximum Berry Table: Coastal Sahara + Irrigation", "Berries for the coastal Sahara under protection, shade and irrigation."],
      fr: ["Tableau maximal des baies : Sahara côtier + irrigation", "Baies adaptées au Sahara côtier avec protection, ombre et irrigation."],
      ar: ["الجدول الموسع للتوت: الصحراء الساحلية والري", "محاصيل التوت للصحراء الساحلية مع الحماية والظل والري."]
    },
    "sedobnye-i-kormovye-travy.html": {
      en: ["Edible and Forage Grasses", "Basic forage, salt-tolerant and edible grasses for protected project zones."],
      fr: ["Herbes comestibles et fourragères", "Herbes fourragères, tolérantes au sel et comestibles pour les zones protégées du projet."],
      ar: ["أعشاب صالحة للأكل وللرعي", "أعشاب علفية ومقاومة للملوحة وصالحة للأكل للمناطق المحمية في المشروع."]
    },
    "edinaya-tablica-trav-kormovye-sedobnye.html": {
      en: ["Unified Grass Table: Forage + Edible", "A unified matrix of forage, technical and edible grasses for the DREVO system."],
      fr: ["Tableau unifié des herbes : fourragères + comestibles", "Matrice unifiée d'herbes fourragères, techniques et comestibles pour le système DREVO."],
      ar: ["جدول موحد للأعشاب: علفية وصالحة للأكل", "مصفوفة موحدة للأعشاب العلفية والتقنية والصالحة للأكل في منظومة DREVO."]
    },
    "maksimalnaya-tablica-pochvoobrazuyuschih-trav.html": {
      en: ["Maximum Table of Soil-Building Grasses", "Soil-building grasses: sand fixation, nitrogen, cover and deep roots."],
      fr: ["Tableau maximal des herbes formatrices de sol", "Herbes formatrices de sol : fixation du sable, azote, couvert et racines profondes."],
      ar: ["الجدول الموسع للأعشاب المكونة للتربة", "أعشاب بناء التربة: تثبيت الرمال، النيتروجين، الغطاء والجذور العميقة."]
    },
    "edinaya-tablica-trav-pochvoobrazuyuschie-kormovye-sedobnye.html": {
      en: ["Unified Grass Table: Soil-Building → Forage → Edible", "The phased logic of the grass layer: soil, forage and edible crops without mixing roles."],
      fr: ["Tableau unifié des herbes : sol → fourrage → comestible", "Logique par phases de la strate herbacée : sol, fourrage et cultures comestibles sans confusion des rôles."],
      ar: ["جدول موحد للأعشاب: بناء التربة ثم العلف ثم الغذاء", "منطق مرحلي للطبقة العشبية: تربة، علف ومحاصيل غذائية دون خلط الأدوار."]
    },
    "travy-otsortirovannye-ot-okeana-po-zonam.html": {
      en: ["Grasses Sorted from the Ocean by Zone", "The ecological gradient from the ocean: salt, sand fixation, soil, forage, food and microclimate."],
      fr: ["Herbes classées depuis l'océan par zones", "Gradient écologique depuis l'océan : sel, fixation du sable, sol, fourrage, alimentation et microclimat."],
      ar: ["الأعشاب مرتبة من المحيط حسب المناطق", "تدرج بيئي من المحيط: الملوحة، تثبيت الرمال، التربة، العلف، الغذاء والمناخ المحلي."]
    },
    "masshtabiruemaya-shema-travyanogo-sloya.html": {
      en: ["Scalable Grass-Layer Scheme", "The grass layer from ocean edge inward: zones, 3-5 km areas and first-stage seeding."],
      fr: ["Schéma évolutif de la strate herbacée", "Strate herbacée du bord de l'océan vers l'intérieur : zones, surfaces de 3 à 5 km et premier semis."],
      ar: ["مخطط قابل للتوسع للطبقة العشبية", "الطبقة العشبية من حافة المحيط إلى الداخل: مناطق ومساحات 3-5 كم ومرحلة البذر الأولى."]
    },
    "maksimalnaya-tablica-mhov-i-lishaynikov.html": {
      en: ["Maximum Table of Mosses and Lichens", "Biological soil crust: lichens, mosses and cyanobacteria as the foundation for surface recovery."],
      fr: ["Tableau maximal des mousses et lichens", "Croûte biologique du sol : lichens, mousses et cyanobactéries comme base de restauration de surface."],
      ar: ["الجدول الموسع للطحالب والأشنات", "القشرة الحيوية للتربة: الأشنات والطحالب والسيانوبكتيريا كأساس لاستعادة السطح."]
    },
    "edinaya-tablica-mhi-lishayniki-biokorka-po-zonam.html": {
      en: ["Unified Table: Mosses, Lichens and Biocrust by Zone", "A zonal biocrust map from the salt front to microclimate and the protective desert zone."],
      fr: ["Tableau unifié : mousses, lichens et biocroûte par zones", "Carte zonale de la biocroûte : du front salin au microclimat et à la zone désertique protectrice."],
      ar: ["جدول موحد: الطحالب والأشنات والقشرة الحيوية حسب المناطق", "خريطة قشرية حيوية من جبهة الملح إلى المناخ المحلي ومنطقة الحماية الصحراوية."]
    },
    "edinaya-tablica-griby-bakterii-kompost-po-zonam.html": {
      en: ["Unified Table: Fungi, Bacteria and Compost by Zone", "Soil microbiology: fungi, bacteria and compost nodes by project zone."],
      fr: ["Tableau unifié : champignons, bactéries et compost par zones", "Microbiologie du sol : champignons, bactéries et nœuds de compost par zone du projet."],
      ar: ["جدول موحد: الفطريات والبكتيريا والكمبوست حسب المناطق", "ميكروبيولوجيا التربة: الفطريات والبكتيريا وعقد الكمبوست حسب مناطق المشروع."]
    },
    "pravilnaya-kompostnaya-yama-dlya-tvoego-proekta.html": {
      en: ["The Right Compost Pit for the DREVO Project", "A practical compost-pit scheme: size, layers, moisture, placement and typical mistakes in dry zones."],
      fr: ["La bonne fosse à compost pour le projet DREVO", "Schéma pratique de fosse à compost : dimensions, couches, humidité, emplacement et erreurs courantes en zone sèche."],
      ar: ["حفرة الكمبوست الصحيحة لمشروع DREVO", "مخطط عملي لحفرة الكمبوست: الأبعاد، الطبقات، الرطوبة، الموقع والأخطاء الشائعة في المناطق الجافة."]
    },
    "kuchi-vs-yamy-realnoe-sravnenie.html": {
      en: ["Piles vs Pits: Practical Comparison", "A comparison of open compost piles and buried pits for dry climate, moisture and soil building."],
      fr: ["Tas ou fosses : comparaison pratique", "Comparaison des tas de compost ouverts et des fosses enterrées pour climat sec, humidité et formation du sol."],
      ar: ["الأكوام مقابل الحفر: مقارنة عملية", "مقارنة بين أكوام الكمبوست المفتوحة والحفر المدفونة في المناخ الجاف والرطوبة وبناء التربة."]
    },
    "nasekomye-pochvennye-zhivotnye-dvigatel-ekosistemy.html": {
      en: ["Insects and Soil Animals as the Engine of the Ecosystem", "A zonal table of useful fauna: decomposers, structure builders, defenders and pollinators for living DREVO soil."],
      fr: ["Insectes et faune du sol comme moteur de l'écosystème", "Tableau zonal de la faune utile : décomposeurs, bâtisseurs de structure, protecteurs et pollinisateurs pour un sol vivant DREVO."],
      ar: ["الحشرات وكائنات التربة كمحرك للنظام البيئي", "جدول مناطقي للكائنات النافعة: محللات وبناة بنية وحماة وملقحات لتربة DREVO الحية."]
    },
    "maksimalnaya-tablica-poleznyh-vodorosley.html": {
      en: ["Maximum Table of Useful Seaweeds", "Marine bioresources for compost, mulch, liquid fertilizers, aquaculture and soil restoration."],
      fr: ["Tableau maximal des algues utiles", "Biorressources marines pour compost, paillage, engrais liquides, aquaculture et restauration des sols."],
      ar: ["الجدول الموسع للطحالب البحرية النافعة", "موارد بحرية حيوية للكمبوست والملش والأسمدة السائلة وتربية الأحياء المائية واستعادة التربة."]
    },
    "spisok-vodorosley-dlya-mulchi-i-komposta.html": {
      en: ["Seaweed List for Mulch and Compost", "A practical species list for compost mix, mulch, soil building and salt control."],
      fr: ["Liste d'algues pour paillage et compost", "Liste pratique d'espèces pour mélange de compost, paillage, formation du sol et contrôle du sel."],
      ar: ["قائمة الطحالب للملش والكمبوست", "قائمة عملية للأنواع المستخدمة في خلطات الكمبوست والملش وبناء التربة وضبط الملوحة."]
    },
    "vodorosli-dlya-pischi-lyudi-i-zhivotnye.html": {
      en: ["Seaweeds for Food: People and Animals", "Food, feed and compost roles of marine algae in the closed DREVO cycle."],
      fr: ["Algues alimentaires : humains et animaux", "Rôles alimentaires, fourragers et compostables des algues marines dans le cycle fermé DREVO."],
      ar: ["الطحالب للغذاء: الإنسان والحيوان", "أدوار غذائية وعلفية وكمبوستية للطحالب البحرية في دورة DREVO المغلقة."]
    },
    "luchshie-vodorosli-dlya-pochvoobrazovaniya.html": {
      en: ["Best Seaweeds for Soil Formation", "Ulva, Gracilaria, Sargassum and Fucus as a mix for compost, trenches and soil activation."],
      fr: ["Meilleures algues pour la formation du sol", "Ulva, Gracilaria, Sargassum et Fucus comme mélange pour compost, tranchées et activation du sol."],
      ar: ["أفضل الطحالب لبناء التربة", "Ulva وGracilaria وSargassum وFucus كخليط للكمبوست والخنادق وتنشيط التربة."]
    },
    "kultivaciya-morskih-vodorosley.html": {
      en: ["Marine Seaweed Cultivation", "A model for growing, collecting and processing seaweed into organic matter for soil restoration."],
      fr: ["Culture des algues marines", "Modèle de culture, collecte et transformation des algues en matière organique pour restaurer les sols."],
      ar: ["زراعة الطحالب البحرية", "نموذج لزراعة وجمع ومعالجة الطحالب وتحويلها إلى مادة عضوية لاستعادة التربة."]
    },
    "3-tipa-zakrepleniya-peska.html": {
      en: ["Three Types of Sand Fixation", "Biocrust, mechanical barriers and soil amendments as one anti-sand system."],
      fr: ["Trois types de fixation du sable", "Biocroûte, barrières mécaniques et amendements du sol comme système anti-sable intégré."],
      ar: ["ثلاثة أنواع لتثبيت الرمال", "القشرة الحيوية والحواجز الميكانيكية ومحسنات التربة كنظام واحد لمقاومة الرمال."]
    },
    "raznye-celevye-verhnie-sloi-po-6-zonam.html": {
      en: ["Target Top Layers Across Six Zones", "The balance of sand, clay and organic matter for six zones: from ocean salt to the anti-dune belt."],
      fr: ["Couches supérieures cibles dans six zones", "Équilibre sable-argile-matière organique pour six zones : du sel océanique à la bande anti-dunes."],
      ar: ["الطبقات السطحية المستهدفة عبر ست مناطق", "توازن الرمل والطين والمادة العضوية في ست مناطق: من ملوحة المحيط إلى حزام مقاومة الكثبان."]
    },
    "zhestkiy-spisok-nedostayuschih-faktorov.html": {
      en: ["Strict List of Missing Factors", "Water, wind, microrelief, stones, fog, logistics and the social layer as required system elements."],
      fr: ["Liste stricte des facteurs manquants", "Eau, vent, microrelief, pierres, brouillard, logistique et couche sociale comme éléments indispensables du système."],
      ar: ["قائمة صارمة بالعوامل الناقصة", "المياه والرياح والتضاريس الدقيقة والحجارة والضباب واللوجستيات والبعد الاجتماعي كعناصر إلزامية للنظام."]
    },
    "otkuda-beretsya-sol-na-poberezhe.html": {
      en: ["Where Coastal Salt Comes From", "Marine aerosol, salty fog, soil and wind as the main stress sources."],
      fr: ["D'où vient le sel sur le littoral", "Aérosol marin, brouillard salé, sol et vent comme principales sources de stress."],
      ar: ["من أين تأتي الملوحة على الساحل", "الرذاذ البحري والضباب المالح والتربة والرياح كمصادر رئيسية للإجهاد."]
    },
    "kak-realno-rasprostranyaetsya-sol.html": {
      en: ["How Salt Really Spreads", "Salt weakens along a gradient: distance, wind, barriers, relief and height of the protective line."],
      fr: ["Comment le sel se propage réellement", "Le sel diminue selon un gradient : distance, vent, barrières, relief et hauteur de la ligne protectrice."],
      ar: ["كيف تنتشر الملوحة فعليا", "تضعف الملوحة على طول تدرج: المسافة، الرياح، الحواجز، التضاريس وارتفاع خط الحماية."]
    },
    "drevo-oazis-iz-vozduha-west-sahara-model.html": {
      en: ["DREVO: Oasis from Air", "Western Sahara model: fog, nets, barriers, soil and gradual microclimate activation."],
      fr: ["DREVO : une oasis née de l'air", "Modèle du Sahara occidental : brouillard, filets, barrières, sol et activation progressive du microclimat."],
      ar: ["DREVO: واحة من الهواء", "نموذج الصحراء الغربية: الضباب، الشباك، الحواجز، التربة والتفعيل التدريجي للمناخ المحلي."]
    },
    "drevo-minimalnyy-oazis-low-budget.html": {
      en: ["DREVO: Minimal Oasis", "A low-budget module: water, protection, soil, resilient plants and testing before scaling."],
      fr: ["DREVO : oasis minimale", "Module à faible budget : eau, protection, sol, plantes résistantes et vérification avant extension."],
      ar: ["DREVO: واحة مصغرة", "وحدة منخفضة التكلفة: مياه، حماية، تربة، نباتات مقاومة واختبار قبل التوسع."]
    },
    "bazovyy-princip-kitaya.html": {
      en: ["The Basic Chinese Principle", "First sand fixation and a living surface, then water, shrubs and trees."],
      fr: ["Le principe de base chinois", "D'abord la fixation du sable et une surface vivante, puis l'eau, les arbustes et les arbres."],
      ar: ["المبدأ الصيني الأساسي", "أولا تثبيت الرمال والسطح الحي، ثم المياه والشجيرات والأشجار."]
    },
    "1-bioskreplenie-luchshee-reshenie.html": {
      en: ["Bio-Fixation: The Best Solution", "Biocrust, formed blocks, stone lines and roots as a starter sand-fixation system."],
      fr: ["Biofixation : la meilleure solution", "Biocroûte, blocs formés, lignes de pierre et racines comme système initial de fixation du sable."],
      ar: ["التثبيت الحيوي: أفضل حل", "القشرة الحيوية والكتل المشكلة وخطوط الحجارة والجذور كنظام أولي لتثبيت الرمال."]
    },
    "zelenyy-koridor-vdol-trassy-west-sahara-coastal-road.html": {
      en: ["Green Corridor along the West Sahara Coastal Road", "Linear road protection: ocean fog, moisture traps, wind barrier, living cover and a 50-100 m module."],
      fr: ["Corridor vert le long de la West Sahara Coastal Road", "Protection linéaire de la route : brouillard océanique, pièges à humidité, barrière au vent, couvert vivant et module de 50 à 100 m."],
      ar: ["ممر أخضر على طول طريق الساحل بالصحراء الغربية", "حماية خطية للطريق: ضباب المحيط، مصائد الرطوبة، حاجز الرياح، الغطاء الحي ووحدة 50-100 م."]
    },
    "zony-posadki.html": {
      en: ["Planting Zones", "How to place fruit crops behind a salt-tolerant barrier: H distances, wind protection and crop groups."],
      fr: ["Zones de plantation", "Comment placer les fruitiers derrière une barrière tolérante au sel : distances H, protection au vent et groupes de cultures."],
      ar: ["مناطق الزراعة", "كيفية وضع المحاصيل المثمرة خلف حاجز مقاوم للملوحة: مسافات H، حماية من الرياح ومجموعات المحاصيل."]
    },
    "shema-zon-ot-okeana.html": {
      en: ["Zone Scheme from the Ocean", "A working strip up to 300 m: five belts, grasses by lines, 3-5 km area and water logic by gradient."],
      fr: ["Schéma des zones depuis l'océan", "Bande de travail jusqu'à 300 m : cinq ceintures, herbes par lignes, surface de 3 à 5 km et logique de l'eau par gradient."],
      ar: ["مخطط المناطق من المحيط", "شريط عمل حتى 300 م: خمسة أحزمة، أعشاب حسب الخطوط، مساحة 3-5 كم ومنطق المياه حسب التدرج."]
    },
    "5-zon-standart-dlya-pribrezhnoy-pustyni.html": {
      en: ["Five Zones for the Coastal Desert", "Five transition zones: from salt impact and sand fixation to soil, production and garden."],
      fr: ["Cinq zones pour le désert côtier", "Cinq zones de transition : de l'impact salin et de la fixation du sable au sol, à la production et au jardin."],
      ar: ["خمس مناطق للصحراء الساحلية", "خمس مناطق انتقالية: من صدمة الملح وتثبيت الرمال إلى التربة والإنتاج والبستان."]
    },
    "obnovlennaya-sistema-6-zon.html": {
      en: ["Updated System: Six Zones", "The sixth zone as an internal anti-dune barrier protecting the project from ocean and desert."],
      fr: ["Système mis à jour : six zones", "La sixième zone comme barrière anti-dunes interne protégeant le projet de l'océan et du désert."],
      ar: ["النظام المحدث: ست مناطق", "المنطقة السادسة كحاجز داخلي مضاد للكثبان يحمي المشروع من المحيط والصحراء."]
    },
    "inzhenernaya-shema-relefa-po-6-zonam.html": {
      en: ["Engineering Relief Scheme across Six Zones", "Half-moons, zai pits, trenches, swales, terraces and anti-dune grids for the six project zones."],
      fr: ["Schéma d'ingénierie du relief sur six zones", "Demi-lunes, fosses zaï, tranchées, noues, terrasses et grilles anti-dunes pour les six zones du projet."],
      ar: ["مخطط هندسي للتضاريس عبر ست مناطق", "أنصاف أقمار، حفر زاي، خنادق، قنوات مائية، مصاطب وشبكات مضادة للكثبان للمناطق الست."]
    },
    "poluzakopannaya-teplica-yadro-sistemy-razmnozheniya.html": {
      en: ["Semi-Buried Greenhouse: Core of the Propagation System", "A stable nursery unit for seedlings, shrub rooting and plant hardening."],
      fr: ["Serre semi-enterrée : noyau du système de multiplication", "Unité de pépinière stable pour semis, enracinement des arbustes et acclimatation des plantes."],
      ar: ["بيت زجاجي نصف مدفون: نواة نظام الإكثار", "وحدة مشتل مستقرة للشتلات وتجذير الشجيرات وتقسية النباتات."]
    },
    "funkcii-teplic.html": {
      en: ["Greenhouse Functions", "Nursery units, greenhouse quantity per kilometer and the role of hardening before planting."],
      fr: ["Fonctions des serres", "Unités de pépinière, nombre de serres par kilomètre et rôle de l'acclimatation avant plantation."],
      ar: ["وظائف البيوت الزجاجية", "وحدات المشاتل، عدد البيوت لكل كيلومتر ودور التقسية قبل الزراعة."]
    },
    "prioritety-posle-starta.html": {
      en: ["Priorities after Launch", "Work order after pilot launch: protection, water, soil, plants, nurseries and scaling."],
      fr: ["Priorités après le démarrage", "Ordre des travaux après le lancement du pilote : protection, eau, sol, plantes, pépinières et extension."],
      ar: ["الأولويات بعد الانطلاق", "ترتيب العمل بعد إطلاق التجربة: الحماية، المياه، التربة، النباتات، المشاتل والتوسع."]
    },
    "godovoy-plan-12-mesyacev.html": {
      en: ["Annual Plan: 12 Months", "Monthly pilot launch: survey, wind, water, soil, greenhouses, planting and system closure."],
      fr: ["Plan annuel : 12 mois", "Lancement mensuel du pilote : reconnaissance, vent, eau, sol, serres, plantations et bouclage du système."],
      ar: ["الخطة السنوية: 12 شهرا", "إطلاق التجربة شهريا: المسح، الرياح، المياه، التربة، البيوت الزجاجية، الزراعة وإغلاق الدورة."]
    },
    "1-obschaya-logika-byudzheta.html": {
      en: ["General Budget Logic", "Real resources and costs for 1 km of pilot: water, sand protection, microrelief, soil, greenhouses and people."],
      fr: ["Logique générale du budget", "Ressources et coûts réels pour 1 km de pilote : eau, protection contre le sable, microrelief, sol, serres et main-d'œuvre."],
      ar: ["المنطق العام للميزانية", "الموارد والتكاليف الحقيقية لكيلومتر واحد من التجربة: المياه، حماية الرمال، التضاريس الدقيقة، التربة، البيوت الزجاجية والعمال."]
    },
    "realnyy-masshtab-15-km-sobstvennoe-proizvodstvo-vodorosley.html": {
      en: ["Real Scale: 15 km + Own Seaweed Production", "Project scaling: water, seaweed, compost, nursery, equipment and the economics of a long corridor."],
      fr: ["Échelle réelle : 15 km + production propre d'algues", "Changement d'échelle : eau, algues, compost, pépinière, équipement et économie d'un long corridor."],
      ar: ["المقياس الحقيقي: 15 كم مع إنتاج ذاتي للطحالب", "توسيع المشروع: المياه، الطحالب، الكمبوست، المشتل، المعدات واقتصاد الممر الطويل."]
    },
    "1-logika-ekonomiki.html": {
      en: ["Economic Model for a 30 km Project", "Investments, revenue streams, OPEX, risks and payback logic for the DREVO green corridor."],
      fr: ["Modèle économique du projet de 30 km", "Investissements, revenus, OPEX, risques et logique de retour sur investissement du corridor vert DREVO."],
      ar: ["النموذج الاقتصادي لمشروع 30 كم", "الاستثمارات، تدفقات الإيرادات، النفقات التشغيلية، المخاطر ومنطق الاسترداد للممر الأخضر DREVO."]
    },
    "p-l-model-30-km-proekt.html": {
      en: ["P&L Model: 30 km Project", "CAPEX, OPEX, annual revenues, net profit, break-even and ROI for DREVO scaling."],
      fr: ["Modèle P&L : projet de 30 km", "CAPEX, OPEX, revenus annuels, bénéfice net, seuil de rentabilité et ROI pour l'extension de DREVO."],
      ar: ["نموذج الأرباح والخسائر: مشروع 30 كم", "النفقات الرأسمالية والتشغيلية، الإيرادات السنوية، الربح الصافي، نقطة التعادل والعائد على الاستثمار لتوسيع DREVO."]
    },
    "finansovaya-tablica-p-l-cashflow-30-km.html": {
      en: ["Financial Table: P&L + Cashflow, 30 km", "Revenue, OPEX, net profit, cashflow, accumulated flow and key payback indicators."],
      fr: ["Table financière : P&L + trésorerie, 30 km", "Revenus, OPEX, bénéfice net, trésorerie, flux cumulé et indicateurs clés de retour."],
      ar: ["جدول مالي: الأرباح والخسائر والتدفق النقدي، 30 كم", "الإيرادات، النفقات التشغيلية، الربح الصافي، التدفق النقدي، التدفق المتراكم ومؤشرات الاسترداد الرئيسية."]
    },
    "obschaya-shema-proekta-1-km.html": {
      en: ["General Project Scheme: 1 km Corridor", "Six zones, 250 m module, water scheme, microrelief and logic for starting a living surface."],
      fr: ["Schéma général du projet : corridor de 1 km", "Six zones, module de 250 m, schéma de l'eau, microrelief et logique de démarrage d'une surface vivante."],
      ar: ["المخطط العام للمشروع: ممر بطول 1 كم", "ست مناطق، وحدة 250 م، مخطط المياه، التضاريس الدقيقة ومنطق إطلاق سطح حي."]
    },
    "shema-pryamo-na-tvoem-uchastke.html": {
      en: ["Scheme on the Project Site", "Linking zones to road, wind, 250 m module, desalination, greenhouses and water network."],
      fr: ["Schéma sur le site du projet", "Connexion des zones à la route, au vent, au module de 250 m, au dessalement, aux serres et au réseau d'eau."],
      ar: ["مخطط على موقع المشروع", "ربط المناطق بالطريق والرياح ووحدة 250 م والتحلية والبيوت الزجاجية وشبكة المياه."]
    },
    "integrated-coastal-restoration-productive-landscape-project.html": {
      en: ["DREVO Coastal Regeneration Corridor", "Integrated coastal restoration project: 5-30 km, six zones, water, soil, seaweed and productive landscape."],
      fr: ["Corridor côtier de régénération DREVO", "Projet intégré de restauration côtière : 5 à 30 km, six zones, eau, sol, algues et paysage productif."],
      ar: ["ممر DREVO للتجديد الساحلي", "مشروع متكامل لاستعادة الساحل: 5-30 كم، ست مناطق، مياه، تربة، طحالب ومنظر إنتاجي."]
    }
  };

  window.DREVO_ARTICLE_CATALOG_I18N = articles;

  const currentFile = location.pathname.split("/").pop();
  const isCatalogPage = currentFile === "index.html" && /\/articles\/index\.html$/i.test(location.pathname);

  function normHref(href) {
    return (href || "").split("/").pop().split("#")[0].split("?")[0];
  }

  function applyCatalogLanguage(lang) {
    const normalized = ["ru", "en", "fr", "ar"].includes(lang) ? lang : "ru";
    const dict = ui[normalized] || ui.ru;

    document.documentElement.lang = normalized;
    document.documentElement.dir = normalized === "ar" ? "rtl" : "ltr";
    document.body.classList.toggle("is-rtl", normalized === "ar");

    const hero = document.querySelector(".catalog-hero");
    if (hero) {
      const eyebrow = hero.querySelector(".eyebrow");
      const title = hero.querySelector("h1");
      const lead = hero.querySelector(".lead");
      if (eyebrow) eyebrow.textContent = dict.eyebrow;
      if (title) title.textContent = dict.title;
      if (lead) lead.textContent = dict.lead;
    }

    document.title = dict.pageTitle;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", dict.meta);

    document.querySelectorAll(".article-row").forEach((row) => {
      const item = articles[normHref(row.getAttribute("href"))];
      if (!item) return;
      if (!row.dataset.ruTitle) row.dataset.ruTitle = row.querySelector("strong")?.textContent || "";
      if (!row.dataset.ruText) row.dataset.ruText = row.querySelector("em")?.textContent || "";

      const title = row.querySelector("strong");
      const text = row.querySelector("em");
      const translated = normalized === "ru" ? [row.dataset.ruTitle, row.dataset.ruText] : item[normalized];
      if (!translated) return;
      if (title) title.textContent = translated[0];
      if (text) text.textContent = translated[1];
    });

    const footerHome = document.querySelector(".site-footer a");
    if (footerHome) footerHome.textContent = dict.footer;
  }

  const originalSetLanguage = window.setLanguage;
  if (isCatalogPage && typeof originalSetLanguage === "function") {
    window.setLanguage = function (lang) {
      originalSetLanguage(lang);
      applyCatalogLanguage(lang);
    };
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (!isCatalogPage) return;
    let lang = document.documentElement.lang || "ru";
    try {
      lang = localStorage.getItem("drevo-language") || lang;
    } catch (error) {
      lang = document.documentElement.lang || "ru";
    }
    document.querySelectorAll(".lang-btn").forEach((button) => {
      button.addEventListener("click", () => {
        window.setTimeout(() => applyCatalogLanguage(button.dataset.lang), 0);
      });
    });
    window.setTimeout(() => applyCatalogLanguage(lang), 0);
  });

  window.applyCatalogLanguage = applyCatalogLanguage;
})();
