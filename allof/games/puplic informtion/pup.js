const PUP_QUESTIONS_100 = [
  // 🟢 أولاً: أسئلة سهلة (1–10)
  { num: 1, level: "سهل", q: "ما عاصمة مصر؟", options: ["الإسكندرية", "القاهرة", "الأقصر", "أسوان"], answer: null },
  { num: 2, level: "سهل", q: "كم عدد أيام الأسبوع؟", options: ["5", "6", "7", "8"], answer: null },
  { num: 3, level: "سهل", q: "ما أكبر كوكب في المجموعة الشمسية؟", options: ["الأرض", "المريخ", "المشتري", "الزهرة"], answer: null },
  { num: 4, level: "سهل", q: "ما الحيوان المعروف بلقب ملك الغابة؟", options: ["النمر", "الأسد", "الفيل", "الذئب"], answer: null },
  { num: 5, level: "سهل", q: "ما اللغة الرسمية في البرازيل؟", options: ["الإسبانية", "الإنجليزية", "البرتغالية", "الفرنسية"], answer: null },
  { num: 6, level: "سهل", q: "كم عدد ألوان قوس قزح؟", options: ["5", "6", "7", "8"], answer: null },
  { num: 7, level: "سهل", q: "ما أسرع حيوان بري؟", options: ["الأسد", "الفهد", "الحصان", "النمر"], answer: null },
  { num: 8, level: "سهل", q: "ما الكوكب المعروف بالكوكب الأحمر؟", options: ["الزهرة", "المريخ", "زحل", "عطارد"], answer: null },
  { num: 9, level: "سهل", q: "ما أكبر قارة في العالم؟", options: ["أفريقيا", "أوروبا", "آسيا", "أستراليا"], answer: null },
  { num: 10, level: "سهل", q: "كم عدد حروف اللغة الإنجليزية؟", options: ["24", "25", "26", "28"], answer: null },

  // 🟡 ثانياً: أسئلة متوسطة (11–70)
  { num: 11, level: "متوسط", q: "ما عاصمة أستراليا؟", options: ["سيدني", "ملبورن", "كانبرا", "بيرث"], answer: null },
  { num: 12, level: "متوسط", q: "ما العنصر الكيميائي الذي رمزه O؟", options: ["الذهب", "الأكسجين", "الحديد", "الهيدروجين"], answer: null },
  { num: 13, level: "متوسط", q: "من رسم لوحة الموناليزا؟", options: ["بيكاسو", "فان جوخ", "ليوناردو دافنشي", "مايكل أنجلو"], answer: null },
  { num: 14, level: "متوسط", q: "ما أطول نهر في أفريقيا؟", options: ["نهر الكونغو", "نهر النيل", "نهر النيجر", "نهر الزامبيزي"], answer: null },
  { num: 15, level: "متوسط", q: "كم عدد عظام جسم الإنسان البالغ تقريباً؟", options: ["186", "206", "226", "246"], answer: null },
  { num: 16, level: "متوسط", q: "ما عاصمة اليابان؟", options: ["بكين", "سيول", "طوكيو", "بانكوك"], answer: null },
  { num: 17, level: "متوسط", q: "ما الغاز الذي تمتصه النباتات في عملية البناء الضوئي؟", options: ["الأكسجين", "النيتروجين", "ثاني أكسيد الكربون", "الهيدروجين"], answer: null },
  { num: 18, level: "متوسط", q: "في أي دولة توجد أهرامات الجيزة؟", options: ["السودان", "مصر", "العراق", "المغرب"], answer: null },
  { num: 19, level: "متوسط", q: "ما أكبر محيط في العالم؟", options: ["المحيط الأطلسي", "المحيط الهندي", "المحيط الهادئ", "المحيط المتجمد الشمالي"], answer: null },
  { num: 20, level: "متوسط", q: "من مؤلف رواية البؤساء؟", options: ["فيكتور هوجو", "شكسبير", "تشارلز ديكنز", "تولستوي"], answer: null },
  { num: 21, level: "متوسط", q: "ما العملة الرسمية لليابان؟", options: ["اليوان", "الين", "الوون", "الدولار"], answer: null },
  { num: 22, level: "متوسط", q: "كم عدد الكواكب في المجموعة الشمسية؟", options: ["7", "8", "9", "10"], answer: null },
  { num: 23, level: "متوسط", q: "ما الحيوان الذي يُلقب بسفينة الصحراء؟", options: ["الحصان", "الجمل", "الفيل", "الغزال"], answer: null },
  { num: 24, level: "متوسط", q: "في أي عام انتهت الحرب العالمية الثانية؟", options: ["1943", "1944", "1945", "1946"], answer: null },
  { num: 25, level: "متوسط", q: "ما عاصمة كندا؟", options: ["تورونتو", "فانكوفر", "أوتاوا", "مونتريال"], answer: null },
  { num: 26, level: "متوسط", q: "ما العضو المسؤول عن ضخ الدم في جسم الإنسان؟", options: ["الكبد", "القلب", "الرئة", "الكلى"], answer: null },
  { num: 27, level: "متوسط", q: "ما أكبر دولة في العالم من حيث المساحة؟", options: ["الصين", "كندا", "روسيا", "الولايات المتحدة"], answer: null },
  { num: 28, level: "متوسط", q: "ما المعدن السائل في درجة حرارة الغرفة؟", options: ["الحديد", "الزئبق", "النحاس", "الألومنيوم"], answer: null },
  { num: 29, level: "متوسط", q: "من أول إنسان صعد إلى الفضاء؟", options: ["نيل أرمسترونج", "يوري جاجارين", "باز ألدرين", "جون جلين"], answer: null },
  { num: 30, level: "متوسط", q: "ما عاصمة تركيا؟", options: ["إسطنبول", "أنقرة", "إزمير", "أنطاليا"], answer: null },
  { num: 31, level: "متوسط", q: "ما اسم العملية التي يتحول فيها الماء إلى بخار؟", options: ["التكثف", "التجمد", "التبخر", "الانصهار"], answer: null },
  { num: 32, level: "متوسط", q: "كم عدد قلوب الأخطبوط؟", options: ["قلب واحد", "قلبان", "ثلاثة قلوب", "أربعة قلوب"], answer: null },
  { num: 33, level: "متوسط", q: "ما الدولة المعروفة ببلاد الشمس المشرقة؟", options: ["الصين", "اليابان", "الهند", "كوريا"], answer: null },
  { num: 34, level: "متوسط", q: "ما عاصمة إيطاليا؟", options: ["ميلانو", "روما", "البندقية", "فلورنسا"], answer: null },
  { num: 35, level: "متوسط", q: "ما الكوكب الذي يمتلك حلقات واضحة ومشهورة؟", options: ["المريخ", "زحل", "عطارد", "الزهرة"], answer: null },
  { num: 36, level: "متوسط", q: "من مؤلف مسرحية روميو وجولييت؟", options: ["شكسبير", "ديكنز", "دانتي", "فيكتور هوجو"], answer: null },
  { num: 37, level: "متوسط", q: "ما أصغر قارة في العالم؟", options: ["أوروبا", "أستراليا", "أفريقيا", "أمريكا الجنوبية"], answer: null },
  { num: 38, level: "متوسط", q: "ما العنصر الكيميائي الذي رمزه Au؟", options: ["الفضة", "الذهب", "النحاس", "الألومنيوم"], answer: null },
  { num: 39, level: "متوسط", q: "ما عاصمة المملكة العربية السعودية؟", options: ["جدة", "مكة", "الرياض", "المدينة المنورة"], answer: null },
  { num: 40, level: "متوسط", q: "ما اسم الجهاز الذي يقيس درجة الحرارة؟", options: ["البارومتر", "الترمومتر", "البوصلة", "التلسكوب"], answer: null },
  { num: 41, level: "متوسط", q: "ما أكبر عضو في جسم الإنسان؟", options: ["القلب", "الكبد", "الجلد", "الرئة"], answer: null },
  { num: 42, level: "متوسط", q: "في أي دولة يقع برج بيزا المائل؟", options: ["فرنسا", "إيطاليا", "إسبانيا", "ألمانيا"], answer: null },
  { num: 43, level: "متوسط", q: "ما عاصمة ألمانيا؟", options: ["ميونخ", "فرانكفورت", "برلين", "هامبورج"], answer: null },
  { num: 44, level: "متوسط", q: "كم عدد أسنان الإنسان البالغ عادةً إذا اكتملت أضراس العقل؟", options: ["28", "30", "32", "34"], answer: null },
  { num: 45, level: "متوسط", q: "ما الحيوان الذي يستطيع تغيير لون جلده للتمويه؟", options: ["الزرافة", "الحرباء", "الحمار الوحشي", "الكنغر"], answer: null },
  { num: 46, level: "متوسط", q: "ما أكبر صحراء حارة في العالم؟", options: ["صحراء جوبي", "الصحراء الكبرى", "صحراء الربع الخالي", "صحراء كالاهاري"], answer: null },
  { num: 47, level: "متوسط", q: "ما عاصمة إسبانيا؟", options: ["برشلونة", "مدريد", "إشبيلية", "فالنسيا"], answer: null },
  { num: 48, level: "متوسط", q: "ما اسم أقرب نجم إلى الأرض؟", options: ["القمر", "الشمس", "الشعرى اليمانية", "نجم القطب"], answer: null },
  { num: 49, level: "متوسط", q: "ما الدولة التي اخترعت البيتزا بشكلها الحديث؟", options: ["فرنسا", "إيطاليا", "اليونان", "ألمانيا"], answer: null },
  { num: 50, level: "متوسط", q: "ما العضو المسؤول بشكل أساسي عن تنقية الدم من الفضلات وإنتاج البول؟", options: ["المعدة", "الكلى", "القلب", "البنكرياس"], answer: null },
  { num: 51, level: "متوسط", q: "ما عاصمة اليونان؟", options: ["أثينا", "روما", "صوفيا", "لشبونة"], answer: null },
  { num: 52, level: "متوسط", q: "ما اسم العلم الذي يدرس الزلازل؟", options: ["علم الفلك", "علم الزلازل", "علم النبات", "علم الوراثة"], answer: null },
  { num: 53, level: "متوسط", q: "من مكتشف قانون الجاذبية الكونية؟", options: ["ألبرت أينشتاين", "إسحاق نيوتن", "جاليليو", "توماس إديسون"], answer: null },
  { num: 54, level: "متوسط", q: "ما الدولة التي يوجد بها سور الصين العظيم؟", options: ["اليابان", "الصين", "الهند", "منغوليا"], answer: null },
  { num: 55, level: "متوسط", q: "ما عاصمة المغرب؟", options: ["الدار البيضاء", "مراكش", "الرباط", "فاس"], answer: null },
  { num: 56, level: "متوسط", q: "ما اسم أكبر حيوان على وجه الأرض؟", options: ["الفيل الأفريقي", "الحوت الأزرق", "القرش الأبيض", "الزرافة"], answer: null },
  { num: 57, level: "متوسط", q: "كم عدد اللاعبين في فريق كرة السلة داخل الملعب؟", options: ["4", "5", "6", "7"], answer: null },
  { num: 58, level: "متوسط", q: "ما اللغة الأكثر انتشاراً من حيث عدد المتحدثين الأصليين؟", options: ["الإنجليزية", "الإسبانية", "الصينية المندرينية", "الفرنسية"], answer: null },
  { num: 59, level: "متوسط", q: "ما عاصمة البرازيل؟", options: ["ريو دي جانيرو", "ساو باولو", "برازيليا", "سالفادور"], answer: null },
  { num: 60, level: "متوسط", q: "ما الفيتامين الذي ينتجه الجسم عند التعرض لأشعة الشمس؟", options: ["فيتامين A", "فيتامين B12", "فيتامين C", "فيتامين D"], answer: null },
  { num: 61, level: "متوسط", q: "ما اسم المجرة التي تقع فيها المجموعة الشمسية؟", options: ["أندروميدا", "درب التبانة", "مجرة المثلث", "مجرة العين السوداء"], answer: null },
  { num: 62, level: "متوسط", q: "ما عاصمة النرويج؟", options: ["أوسلو", "ستوكهولم", "كوبنهاجن", "هلسنكي"], answer: null },
  { num: 63, level: "متوسط", q: "كم عدد أضلاع الشكل السداسي؟", options: ["5", "6", "7", "8"], answer: null },
  { num: 64, level: "متوسط", q: "من العالم الذي وضع النظرية النسبية؟", options: ["نيوتن", "أينشتاين", "داروين", "باستير"], answer: null },
  { num: 65, level: "متوسط", q: "ما البحر الذي يفصل بين قارتي أفريقيا وأوروبا؟", options: ["البحر الأحمر", "البحر المتوسط", "بحر العرب", "بحر قزوين"], answer: null },
  { num: 66, level: "متوسط", q: "ما عاصمة سويسرا؟", options: ["زيورخ", "جنيف", "برن", "لوزان"], answer: null },
  { num: 67, level: "متوسط", q: "ما اسم أول عنصر في الجدول الدوري؟", options: ["الأكسجين", "الهيدروجين", "الهيليوم", "الكربون"], answer: null },
  { num: 68, level: "متوسط", q: "أي حيوان يُعرف بأنه يمتلك أطول رقبة؟", options: ["الفيل", "الزرافة", "الجمل", "النعامة"], answer: null },
  { num: 69, level: "متوسط", q: "في أي قارة تقع دولة الأرجنتين؟", options: ["أفريقيا", "أوروبا", "أمريكا الجنوبية", "آسيا"], answer: null },
  { num: 70, level: "متوسط", q: "ما عاصمة البرتغال؟", options: ["مدريد", "لشبونة", "بورتو", "باريس"], answer: null },

  // 🔴 ثالثاً: أسئلة صعبة (71–90)
  { num: 71, level: "صعب", q: "ما العنصر الكيميائي الذي رمزه W؟", options: ["الفضة", "التنغستن", "القصدير", "الرصاص"], answer: null },
  { num: 72, level: "صعب", q: "ما أعمق نقطة معروفة في محيطات العالم؟", options: ["خندق بورتوريكو", "تشالنجر ديب", "خندق بيرو", "بحر سارجاسو"], answer: null },
  { num: 73, level: "صعب", q: "من العالم الذي اكتشف البنسلين؟", options: ["لويس باستير", "ألكسندر فليمنج", "روبرت كوخ", "جوزيف ليستر"], answer: null },
  { num: 74, level: "صعب", q: "ما عاصمة كازاخستان؟", options: ["ألماتي", "أستانا", "طشقند", "دوشنبه"], answer: null },
  { num: 75, level: "صعب", q: "كم عدد الكروموسومات في الخلية الجسدية البشرية الطبيعية؟", options: ["44", "46", "48", "50"], answer: null },
  { num: 76, level: "صعب", q: "ما اسم المضيق الذي يفصل بين آسيا وأمريكا الشمالية؟", options: ["مضيق جبل طارق", "مضيق بيرينغ", "مضيق هرمز", "مضيق ملقا"], answer: null },
  { num: 77, level: "صعب", q: "من مؤلف كتاب «الأمير»؟", options: ["أفلاطون", "نيكولو مكيافيلي", "أرسطو", "سقراط"], answer: null },
  { num: 78, level: "صعب", q: "ما أصغر عظمة في جسم الإنسان؟", options: ["عظمة الركاب", "عظمة الفخذ", "عظمة العضد", "عظمة الترقوة"], answer: null },
  { num: 79, level: "صعب", q: "ما الدولة التي كانت تُعرف قديماً باسم بلاد فارس؟", options: ["العراق", "إيران", "تركيا", "أفغانستان"], answer: null },
  { num: 80, level: "صعب", q: "ما اسم الوحدة الأساسية لقياس شدة التيار الكهربائي؟", options: ["الفولت", "الواط", "الأمبير", "الأوم"], answer: null },
  { num: 81, level: "صعب", q: "ما أكبر جزيرة في العالم ليست قارة؟", options: ["مدغشقر", "جرينلاند", "بورنيو", "غينيا الجديدة"], answer: null },
  { num: 82, level: "صعب", q: "من العالم الذي اكتشف الدورة الدموية الصغرى؟", options: ["ابن النفيس", "ابن سينا", "الرازي", "الخوارزمي"], answer: null },
  { num: 83, level: "صعب", q: "ما اسم المعاهدة التي أنهت الحرب العالمية الأولى رسمياً مع ألمانيا؟", options: ["معاهدة باريس", "معاهدة فرساي", "معاهدة روما", "معاهدة فيينا"], answer: null },
  { num: 84, level: "صعب", q: "ما الغاز الأكثر وجوداً في الغلاف الجوي للأرض؟", options: ["الأكسجين", "ثاني أكسيد الكربون", "النيتروجين", "الهيدروجين"], answer: null },
  { num: 85, level: "صعب", q: "ما عاصمة منغوليا؟", options: ["أولان باتور", "بيشكيك", "طشقند", "كابول"], answer: null },
  { num: 86, level: "صعب", q: "من مؤسس علم الاجتماع الحديث الذي ارتبط بوضع مصطلح علم الاجتماع؟", options: ["أوغست كونت", "كارل ماركس", "ماكس فيبر", "إميل دوركايم"], answer: null },
  { num: 87, level: "صعب", q: "ما اسم الطبقة الخارجية الصلبة للأرض؟", options: ["اللب الداخلي", "القشرة الأرضية", "اللب الخارجي", "الوشاح السفلي"], answer: null },
  { num: 88, level: "صعب", q: "ما الدولة التي تضم مدينة ماتشو بيتشو الأثرية؟", options: ["المكسيك", "بيرو", "تشيلي", "البرازيل"], answer: null },
  { num: 89, level: "صعب", q: "ما اسم أول قمر صناعي أُطلق إلى الفضاء؟", options: ["أبولو 11", "سبوتنيك 1", "فوستوك 1", "إكسبلورر 1"], answer: null },
  { num: 90, level: "صعب", q: "ما البحر الذي لا تحده سواحل برية مباشرة ويُعرف بحدوده التيارات المحيطية؟", options: ["بحر العرب", "بحر سارجاسو", "البحر الأسود", "بحر البلطيق"], answer: null },

  // ⚫ رابعاً: أسئلة صعبة جداً (91–100)
  { num: 91, level: "صعب جداً", q: "ما اسم العالم الذي صاغ مبدأ عدم اليقين في الفيزياء؟", options: ["نيلز بور", "فيرنر هايزنبرج", "ماكس بلانك", "إرفين شرودنجر"], answer: null },
  { num: 92, level: "صعب جداً", q: "ما العنصر الكيميائي الذي عدده الذري 74؟", options: ["التنغستن", "الرينيوم", "الأوزميوم", "الإيريديوم"], answer: null },
  { num: 93, level: "صعب جداً", q: "ما الحضارة التي طورت الكتابة المسمارية لأول مرة؟", options: ["الحضارة المصرية", "الحضارة السومرية", "الحضارة الرومانية", "الحضارة الإغريقية"], answer: null },
  { num: 94, level: "صعب جداً", q: "ما اسم أكبر قمر لكوكب زحل؟", options: ["أوروبا", "تيتان", "جانيميد", "آيو"], answer: null },
  { num: 95, level: "صعب جداً", q: "في أي عام سقطت القسطنطينية على يد العثمانيين؟", options: ["1258", "1453", "1492", "1517"], answer: null },
  { num: 96, level: "صعب جداً", q: "ما اسم العالم المسلم الذي يُلقب بأبي البصريات؟", options: ["الخوارزمي", "ابن الهيثم", "جابر بن حيان", "البيروني"], answer: null },
  { num: 97, level: "صعب جداً", q: "ما أقدم جامعة لا تزال تعمل بشكل مستمر وفقاً للتصنيف الشائع للمؤسسات التعليمية القديمة؟", options: ["جامعة أكسفورد", "جامعة القرويين", "جامعة بولونيا", "جامعة القاهرة"], answer: null },
  { num: 98, level: "صعب جداً", q: "ما اسم العملية التي تتحول فيها المادة من الحالة الصلبة إلى الغازية مباشرةً؟", options: ["التكثف", "التسامي", "الانصهار", "التبخر"], answer: null },
  { num: 99, level: "صعب جداً", q: "ما اسم أعمق بحيرة في العالم؟", options: ["بحيرة فيكتوريا", "بحيرة بايكال", "بحيرة تنجانيقا", "بحيرة سوبيريور"], answer: null },
  { num: 100, level: "صعب جداً", q: "من العالم الذي وضع قوانين الوراثة الأساسية من خلال تجاربه على نبات البازلاء؟", options: ["تشارلز داروين", "جريجور مندل", "لويس باستير", "جيمس واتسون"], answer: null }
];

const QUESTIONS_DB = PUP_QUESTIONS_100.map((item) => ({
  id: `pup-${item.num}`,
  category: "pup",
  catName: "🧠 معلومات عامة",
  level: item.level,
  q: `(${item.level}) ${item.q}`,
  options: item.options,
  answer: item.answer,
  points: item.level === "صعب جداً" ? 20 : 10,
  isHard: item.level === "صعب جداً"
}));

const PUNISHMENTS = [
  "🧠 اشرح قانون الجاذبية أو البناء الضوئي في 20 ثانية كأنك بتشرح لطفل في أولى ابتدائي!",
  "🎭 اوصف أكلة مشهورة بالإشارة فقط من غير ما تتكلم، والباقي يخمّنها!",
  "🥤 اشرب كوباية مية كاملة دفعة واحدة دلوقتي!",
  "😂 احكي أكتر موقف محرج حصلك في المدرسة أو الشارع!",
  "🧊 اتكلم باللغة العربية الفصحى فقط لمدة 3 دقائق كاملة!",
  "📸 اعمل أغرب تعبير وش ممكن واللاعبين ياخدوا لقطة تذكارية!",
  "🎶 غنّي أول 3 سطور من أغنية يختارها صاحب المركز الأول!"
];

let players = [];
let questionsPerPlayer = 3;
let gameQuestions = [];
let currentQuestionIndex = 0;
let currentPlayerIndex = 0;
let activeResponderIndex = 0;
let isPassedQuestion = false;
let timerInterval = null;
let timeLeft = 20;
let canAnswer = true;
const seenQuestionIds = new Set();

function initSetup() {
  const container = document.getElementById("players-container");
  container.innerHTML = "";
  addPlayerInput("لاعب 1");
  addPlayerInput("لاعب 2");

  setupOptionGroup("rounds-options", (val) => (questionsPerPlayer = parseInt(val, 10)));
}

function setupOptionGroup(groupId, callback) {
  const cards = document.querySelectorAll(`#${groupId} .option-card`);
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      cards.forEach((c) => c.classList.remove("selected"));
      card.classList.add("selected");
      callback(card.dataset.val);
    });
  });
}

function addPlayerInput(defaultName = "") {
  const container = document.getElementById("players-container");
  if (container.children.length >= 6) return;

  const idx = container.children.length + 1;
  const row = document.createElement("div");
  row.className = "player-input-row";
  row.innerHTML = `
    <input type="text" placeholder="اسم اللاعب ${idx}" value="${defaultName}" maxlength="15" />
    ${idx > 2 ? `<button type="button" class="btn btn-danger" onclick="removePlayerInput(this)">✕</button>` : ""}
  `;
  container.appendChild(row);
  document.getElementById("add-player-btn").disabled = container.children.length >= 6;
}

function removePlayerInput(btn) {
  btn.parentElement.remove();
  document.getElementById("add-player-btn").disabled = false;
}

function pickFreshQuestions(pool, count) {
  let unseen = shuffleArray(pool.filter((q) => !seenQuestionIds.has(q.id)));

  if (unseen.length < count) {
    seenQuestionIds.clear();
    unseen = shuffleArray([...pool]);
  }

  const picked = unseen.slice(0, count);
  picked.forEach((q) => seenQuestionIds.add(q.id));
  return { picked, remaining: unseen.slice(count) };
}

function startGame() {
  const inputs = document.querySelectorAll("#players-container input");
  players = [];
  inputs.forEach((inp, i) => {
    const name = inp.value.trim() || `لاعب ${i + 1}`;
    players.push({
      name,
      score: 0,
      used5050: false,
      usedSwap: false,
      usedPass: false
    });
  });

  if (players.length < 2) {
    alert("لازم يكون في لاعبين على الأقل!");
    return;
  }

  const hardPool = QUESTIONS_DB.filter((q) => q.isHard);
  const regularPool = QUESTIONS_DB.filter((q) => !q.isHard);

  const totalNeeded = players.length * questionsPerPlayer;
  const { picked, remaining } = pickFreshQuestions(regularPool, Math.max(totalNeeded - 1, 0));

  if (hardPool.length > 0 && totalNeeded > 0) {
    const chosenHard = hardPool[Math.floor(Math.random() * hardPool.length)];
    const insertAt = Math.min(picked.length, Math.max(1, totalNeeded - 1));
    picked.splice(insertAt, 0, chosenHard);
  }

  gameQuestions = [...picked, ...remaining];
  currentQuestionIndex = 0;
  currentPlayerIndex = 0;

  switchScreen("game-screen");
  loadTurn();
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function loadTurn() {
  const totalTurns = players.length * questionsPerPlayer;
  if (currentQuestionIndex >= totalTurns) {
    endGame();
    return;
  }

  canAnswer = true;
  isPassedQuestion = false;
  activeResponderIndex = currentPlayerIndex;

  renderScoreboard();
  updateTurnUI();
  renderQuestion(gameQuestions[currentQuestionIndex]);
  startTimer();
}

function renderScoreboard() {
  const sb = document.getElementById("scoreboard");
  sb.innerHTML = players
    .map(
      (p, idx) => `
    <div class="score-pill ${idx === activeResponderIndex ? "active-turn" : ""}">
      <span>${p.name}</span>
      <span class="pts">${p.score}</span>
    </div>
  `
    )
    .join("");
}

function updateTurnUI() {
  const totalTurns = players.length * questionsPerPlayer;
  const responder = players[activeResponderIndex];
  const originalPlayer = players[currentPlayerIndex];

  document.getElementById("turn-indicator").textContent = isPassedQuestion
    ? `👉 محوّل إلى: ${responder.name}`
    : `🎯 دور: ${responder.name}`;

  document.getElementById("round-indicator").textContent = `سؤال ${currentQuestionIndex + 1} من ${totalTurns}`;

  document.getElementById("btn-5050").disabled = originalPlayer.used5050 || isPassedQuestion;
  document.getElementById("btn-swap").disabled = originalPlayer.usedSwap || isPassedQuestion;
  document.getElementById("btn-pass").disabled = originalPlayer.usedPass || isPassedQuestion;

  document.getElementById("feedback-bar").textContent = "";
  renderScoreboard();
}

function renderQuestion(qObj) {
  const box = document.querySelector(".question-box");
  const ptsEl = document.getElementById("question-points");

  document.getElementById("question-category").textContent = qObj.catName;
  document.getElementById("question-text").textContent = qObj.q;

  if (box && ptsEl) {
    if (qObj.isHard) {
      box.classList.add("hard-mode");
      ptsEl.textContent = "🔥 سؤال صعب جداً • 20 نقطة";
      ptsEl.classList.add("hard-pts");
    } else {
      box.classList.remove("hard-mode");
      ptsEl.textContent = `${qObj.points || 10} نقاط`;
      ptsEl.classList.remove("hard-pts");
    }
  }

  const ansContainer = document.getElementById("answers-container");
  ansContainer.innerHTML = qObj.options
    .map(
      (opt, idx) =>
        `<button type="button" class="answer-btn" data-idx="${idx}" onclick="handleAnswer(${idx})">${opt}</button>`
    )
    .join("");
}

function startTimer() {
  clearInterval(timerInterval);
  timeLeft = 20;
  const timerEl = document.getElementById("timer-display");
  timerEl.textContent = `${timeLeft} ث`;
  timerEl.classList.remove("warning");

  timerInterval = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `${timeLeft} ث`;
    if (timeLeft <= 5) timerEl.classList.add("warning");

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      handleTimeout();
    }
  }, 1000);
}

function handleTimeout() {
  if (!canAnswer) return;
  canAnswer = false;
  const qObj = gameQuestions[currentQuestionIndex];
  const buttons = document.querySelectorAll(".answer-btn");
  buttons.forEach((b) => (b.disabled = true));
  if (typeof qObj.answer === "number" && buttons[qObj.answer]) {
    buttons[qObj.answer].classList.add("correct");
  }

  if (isPassedQuestion) {
    players[activeResponderIndex].score -= 5;
    showFeedback(`⏰ انتهى الوقت! خُصم 5 نقاط من ${players[activeResponderIndex].name}`, "#f87171");
  } else {
    showFeedback(`⏰ انتهى الوقت!`, "#fbbf24");
  }

  renderScoreboard();
  nextTurnDelay();
}

function handleAnswer(selectedIdx) {
  if (!canAnswer) return;
  canAnswer = false;
  clearInterval(timerInterval);

  const qObj = gameQuestions[currentQuestionIndex];
  const buttons = document.querySelectorAll(".answer-btn");
  buttons.forEach((b) => (b.disabled = true));

  const responder = players[activeResponderIndex];
  const basePoints = qObj.points || 10;

  if (typeof qObj.answer !== "number") {
    buttons[selectedIdx].classList.add("correct");
    showFeedback(`📝 تم تسجيل إجابة ${responder.name} (لم تُحدَّد الإجابة الصحيحة بعد في الكود).`, "#93c5fd");
    renderScoreboard();
    nextTurnDelay();
    return;
  }

  if (selectedIdx === qObj.answer) {
    buttons[selectedIdx].classList.add("correct");
    const bonus = timeLeft >= 13 ? 5 : 0;
    const gained = basePoints + bonus;
    responder.score += gained;
    showFeedback(`✅ إجابة صحيحة يا ${responder.name}! (+${gained} نقطة)`, "#34d399");
  } else {
    buttons[selectedIdx].classList.add("wrong");
    buttons[qObj.answer].classList.add("correct");
    if (isPassedQuestion) {
      responder.score -= 5;
      showFeedback(`❌ إجابة خاطئة! خُصم 5 نقاط من ${responder.name}`, "#f87171");
    } else {
      showFeedback(`❌ إجابة خاطئة! حظ أوفر المرة الجاية.`, "#f87171");
    }
  }

  renderScoreboard();
  nextTurnDelay();
}

function showFeedback(msg, color) {
  const fb = document.getElementById("feedback-bar");
  fb.textContent = msg;
  fb.style.color = color;
}

function nextTurnDelay() {
  setTimeout(() => {
    currentQuestionIndex++;
    currentPlayerIndex = (currentPlayerIndex + 1) % players.length;
    loadTurn();
  }, 2200);
}

function useFiftyFifty() {
  const p = players[currentPlayerIndex];
  if (p.used5050 || !canAnswer) return;
  p.used5050 = true;
  document.getElementById("btn-5050").disabled = true;

  const qObj = gameQuestions[currentQuestionIndex];
  const wrongIndices = [0, 1, 2, 3].filter((i) => i !== qObj.answer);
  const toHide = shuffleArray(wrongIndices).slice(0, 2);

  const buttons = document.querySelectorAll(".answer-btn");
  toHide.forEach((idx) => buttons[idx].classList.add("hidden-opt"));
}

function useSwapQuestion() {
  const p = players[currentPlayerIndex];
  if (p.usedSwap || !canAnswer) return;
  p.usedSwap = true;
  document.getElementById("btn-swap").disabled = true;

  const replacement = gameQuestions.pop();
  if (!replacement) return;
  seenQuestionIds.add(replacement.id);
  gameQuestions[currentQuestionIndex] = replacement;
  renderQuestion(replacement);
  startTimer();
  showFeedback("🔄 تم تبديل السؤال!", "#60a5fa");
}

function openPassModal() {
  const p = players[currentPlayerIndex];
  if (p.usedPass || !canAnswer) return;

  const targetsContainer = document.getElementById("pass-targets");
  targetsContainer.innerHTML = "";

  players.forEach((target, idx) => {
    if (idx !== currentPlayerIndex) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-primary";
      btn.textContent = `تحويل إلى ${target.name}`;
      btn.onclick = () => confirmPassQuestion(idx);
      targetsContainer.appendChild(btn);
    }
  });

  document.getElementById("pass-modal").classList.add("active");
}

function closePassModal() {
  document.getElementById("pass-modal").classList.remove("active");
}

function confirmPassQuestion(targetIdx) {
  closePassModal();
  players[currentPlayerIndex].usedPass = true;
  activeResponderIndex = targetIdx;
  isPassedQuestion = true;
  updateTurnUI();
  startTimer();
  showFeedback(`👉 السؤال اتحوّل إلى ${players[targetIdx].name}!`, "#fbbf24");
}

function endGame() {
  clearInterval(timerInterval);
  switchScreen("end-screen");

  const sorted = [...players].sort((a, b) => b.score - a.score);
  const minScore = sorted[sorted.length - 1].score;
  const losers = sorted.filter((p) => p.score === minScore);

  const rankingList = document.getElementById("ranking-list");
  rankingList.innerHTML = sorted
    .map(
      (p, idx) => `
      <div class="rank-item ${idx === 0 && p.score !== minScore ? "winner" : ""} ${p.score === minScore ? "loser" : ""}">
        <span>${idx === 0 && p.score !== minScore ? "👑" : p.score === minScore ? "💀" : `#${idx + 1}`} ${p.name}</span>
        <span>${p.score} نقطة</span>
      </div>
    `
    )
    .join("");

  const loserNames = losers.map((l) => l.name).join(" و ");
  document.getElementById("loser-title").textContent =
    losers.length > 1
      ? `😱 المتعادلون في أقل نقاط (${loserNames}):`
      : `😱 صاحب أقل نقاط (${loserNames}):`;

  pickRandomPunishment();
}

function pickRandomPunishment() {
  const randomP = PUNISHMENTS[Math.floor(Math.random() * PUNISHMENTS.length)];
  document.getElementById("punishment-text").textContent = randomP;
}

function resetToSetup() {
  switchScreen("setup-screen");
}

function switchScreen(screenId) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  document.getElementById(screenId).classList.add("active");
}

initSetup();