const PLACE_QUESTIONS_100 = [
  // 🟢 أولاً: أسئلة سهلة (1–10)
  { num: 1, level: "سهل", q: "في أي دولة توجد الأهرامات؟", options: ["العراق", "مصر", "المغرب", "السعودية"], answer: null },
  { num: 2, level: "سهل", q: "أين يوجد برج إيفل؟", options: ["إيطاليا", "فرنسا", "ألمانيا", "إسبانيا"], answer: null },
  { num: 3, level: "سهل", q: "في أي مدينة يوجد برج بيزا المائل؟", options: ["روما", "ميلانو", "بيزا", "البندقية"], answer: null },
  { num: 4, level: "سهل", q: "أين توجد ساعة بيج بن؟", options: ["لندن", "باريس", "مدريد", "برلين"], answer: null },
  { num: 5, level: "سهل", q: "في أي دولة يوجد تمثال الحرية؟", options: ["كندا", "الولايات المتحدة", "البرازيل", "المكسيك"], answer: null },
  { num: 6, level: "سهل", q: "أين توجد الكعبة المشرفة؟", options: ["المدينة المنورة", "مكة المكرمة", "الرياض", "جدة"], answer: null },
  { num: 7, level: "سهل", q: "في أي دولة يوجد تاج محل؟", options: ["الهند", "الصين", "اليابان", "باكستان"], answer: null },
  { num: 8, level: "سهل", q: "أين تقع مدينة دبي؟", options: ["قطر", "الإمارات", "البحرين", "الكويت"], answer: null },
  { num: 9, level: "سهل", q: "في أي دولة توجد أهرامات المايا في تشيتشن إيتزا؟", options: ["المكسيك", "مصر", "اليونان", "تركيا"], answer: null },
  { num: 10, level: "سهل", q: "أين يقع برج خليفة؟", options: ["أبو ظبي", "دبي", "الدوحة", "الرياض"], answer: null },

  // 🟡 ثانياً: أسئلة متوسطة (11–70)
  { num: 11, level: "متوسط", q: "في أي دولة تقع مدينة البندقية؟", options: ["فرنسا", "إيطاليا", "إسبانيا", "البرتغال"], answer: null },
  { num: 12, level: "متوسط", q: "أين يوجد سور الصين العظيم؟", options: ["اليابان", "الصين", "كوريا", "الهند"], answer: null },
  { num: 13, level: "متوسط", q: "في أي دولة تقع مدينة إسطنبول؟", options: ["اليونان", "تركيا", "بلغاريا", "رومانيا"], answer: null },
  { num: 14, level: "متوسط", q: "أين تقع شلالات نياجرا؟", options: ["بين كندا والولايات المتحدة", "بين فرنسا وألمانيا", "بين الصين والهند", "بين البرازيل والأرجنتين"], answer: null },
  { num: 15, level: "متوسط", q: "في أي دولة تقع مدينة مراكش؟", options: ["تونس", "الجزائر", "المغرب", "ليبيا"], answer: null },
  { num: 16, level: "متوسط", q: "أين يوجد برج خليفة؟", options: ["السعودية", "الإمارات", "قطر", "الكويت"], answer: null },
  { num: 17, level: "متوسط", q: "في أي دولة تقع مدينة أثينا؟", options: ["اليونان", "إيطاليا", "فرنسا", "ألمانيا"], answer: null },
  { num: 18, level: "متوسط", q: "أين يقع جبل إيفرست؟", options: ["بين نيبال والصين", "في الهند فقط", "في اليابان", "في روسيا"], answer: null },
  { num: 19, level: "متوسط", q: "في أي دولة توجد مدينة البتراء الأثرية؟", options: ["مصر", "الأردن", "العراق", "سوريا"], answer: null },
  { num: 20, level: "متوسط", q: "أين تقع مدينة ريو دي جانيرو؟", options: ["الأرجنتين", "البرازيل", "تشيلي", "بيرو"], answer: null },
  { num: 21, level: "متوسط", q: "في أي دولة توجد دار أوبرا سيدني؟", options: ["نيوزيلندا", "أستراليا", "كندا", "إنجلترا"], answer: null },
  { num: 22, level: "متوسط", q: "أين يقع متحف اللوفر؟", options: ["لندن", "باريس", "روما", "برلين"], answer: null },
  { num: 23, level: "متوسط", q: "في أي دولة تقع مدينة قرطاج الأثرية؟", options: ["تونس", "المغرب", "الجزائر", "مصر"], answer: null },
  { num: 24, level: "متوسط", q: "أين يقع البحر الميت؟", options: ["بين الأردن وفلسطين", "بين مصر والسودان", "بين تركيا واليونان", "بين العراق وإيران"], answer: null },
  { num: 25, level: "متوسط", q: "في أي دولة توجد مدينة كيب تاون؟", options: ["كينيا", "جنوب أفريقيا", "نيجيريا", "المغرب"], answer: null },
  { num: 26, level: "متوسط", q: "أين يقع الكولوسيوم؟", options: ["روما", "باريس", "أثينا", "مدريد"], answer: null },
  { num: 27, level: "متوسط", q: "في أي دولة تقع مدينة كيوتو؟", options: ["الصين", "اليابان", "كوريا الجنوبية", "تايلاند"], answer: null },
  { num: 28, level: "متوسط", q: "أين توجد شلالات فيكتوريا؟", options: ["بين زامبيا وزيمبابوي", "بين مصر والسودان", "بين كندا وأمريكا", "بين الهند ونيبال"], answer: null },
  { num: 29, level: "متوسط", q: "في أي دولة تقع مدينة لاس فيغاس؟", options: ["كندا", "الولايات المتحدة", "المكسيك", "البرازيل"], answer: null },
  { num: 30, level: "متوسط", q: "أين تقع جزيرة بالي؟", options: ["إندونيسيا", "الفلبين", "اليابان", "الهند"], answer: null },
  { num: 31, level: "متوسط", q: "في أي دولة يقع جبل فوجي؟", options: ["الصين", "اليابان", "كوريا", "نيبال"], answer: null },
  { num: 32, level: "متوسط", q: "أين تقع مدينة برشلونة؟", options: ["إيطاليا", "إسبانيا", "فرنسا", "البرتغال"], answer: null },
  { num: 33, level: "متوسط", q: "في أي دولة تقع مدينة إسطنبول القديمة؟", options: ["تركيا", "اليونان", "قبرص", "بلغاريا"], answer: null },
  { num: 34, level: "متوسط", q: "أين يوجد تمثال المسيح الفادي؟", options: ["المكسيك", "البرازيل", "الأرجنتين", "تشيلي"], answer: null },
  { num: 35, level: "متوسط", q: "في أي دولة تقع مدينة زيورخ؟", options: ["النمسا", "سويسرا", "ألمانيا", "بلجيكا"], answer: null },
  { num: 36, level: "متوسط", q: "أين يقع قصر الحمراء؟", options: ["غرناطة بإسبانيا", "باريس بفرنسا", "روما بإيطاليا", "لندن بإنجلترا"], answer: null },
  { num: 37, level: "متوسط", q: "في أي دولة توجد مدينة الأقصر؟", options: ["السودان", "مصر", "الأردن", "العراق"], answer: null },
  { num: 38, level: "متوسط", q: "أين تقع جزيرة مدغشقر؟", options: ["المحيط الأطلسي", "المحيط الهندي", "البحر المتوسط", "المحيط المتجمد الشمالي"], answer: null },
  { num: 39, level: "متوسط", q: "في أي دولة تقع مدينة براغ؟", options: ["التشيك", "بولندا", "المجر", "النمسا"], answer: null },
  { num: 40, level: "متوسط", q: "أين يقع جبل كليمنجارو؟", options: ["كينيا", "تنزانيا", "إثيوبيا", "جنوب أفريقيا"], answer: null },
  { num: 41, level: "متوسط", q: "في أي دولة تقع مدينة الدار البيضاء؟", options: ["الجزائر", "المغرب", "تونس", "ليبيا"], answer: null },
  { num: 42, level: "متوسط", q: "أين يقع نهر الأمازون بشكل أساسي؟", options: ["البرازيل", "مصر", "الهند", "الصين"], answer: null },
  { num: 43, level: "متوسط", q: "في أي دولة تقع مدينة أمستردام؟", options: ["بلجيكا", "هولندا", "ألمانيا", "الدنمارك"], answer: null },
  { num: 44, level: "متوسط", q: "أين توجد ساعة مكة؟", options: ["الرياض", "مكة المكرمة", "جدة", "المدينة المنورة"], answer: null },
  { num: 45, level: "متوسط", q: "في أي دولة تقع مدينة إسطنبول وجزء من أراضيها في قارتين؟", options: ["تركيا", "روسيا", "مصر", "اليونان"], answer: null },
  { num: 46, level: "متوسط", q: "أين تقع صحراء أتاكاما؟", options: ["تشيلي", "مصر", "الصين", "أستراليا"], answer: null },
  { num: 47, level: "متوسط", q: "في أي دولة توجد مدينة مومباي؟", options: ["باكستان", "الهند", "بنغلاديش", "نيبال"], answer: null },
  { num: 48, level: "متوسط", q: "أين يقع مضيق جبل طارق؟", options: ["بين إسبانيا والمغرب", "بين مصر والسعودية", "بين إيطاليا واليونان", "بين الهند وسريلانكا"], answer: null },
  { num: 49, level: "متوسط", q: "في أي دولة توجد مدينة بوينس آيرس؟", options: ["البرازيل", "الأرجنتين", "بيرو", "كولومبيا"], answer: null },
  { num: 50, level: "متوسط", q: "أين يقع قصر باكنغهام؟", options: ["لندن", "باريس", "روما", "فيينا"], answer: null },
  { num: 51, level: "متوسط", q: "في أي دولة تقع مدينة هانوي؟", options: ["تايلاند", "فيتنام", "لاوس", "كمبوديا"], answer: null },
  { num: 52, level: "متوسط", q: "أين تقع جزيرة قبرص؟", options: ["البحر المتوسط", "البحر الأحمر", "المحيط الهادئ", "بحر العرب"], answer: null },
  { num: 53, level: "متوسط", q: "في أي دولة تقع مدينة سالزبورغ؟", options: ["سويسرا", "النمسا", "ألمانيا", "فرنسا"], answer: null },
  { num: 54, level: "متوسط", q: "أين تقع شلالات إجوازو؟", options: ["بين الأرجنتين والبرازيل", "بين مصر والسودان", "بين كندا وأمريكا", "بين الصين وروسيا"], answer: null },
  { num: 55, level: "متوسط", q: "في أي دولة تقع مدينة الدوحة؟", options: ["البحرين", "قطر", "الكويت", "عمان"], answer: null },
  { num: 56, level: "متوسط", q: "أين يقع جبل طارق؟", options: ["جنوب شبه الجزيرة الإيبيرية", "شمال فرنسا", "شرق إيطاليا", "غرب اليونان"], answer: null },
  { num: 57, level: "متوسط", q: "في أي دولة تقع مدينة ليما؟", options: ["بيرو", "تشيلي", "بوليفيا", "الإكوادور"], answer: null },
  { num: 58, level: "متوسط", q: "أين تقع بحيرة بايكال؟", options: ["روسيا", "كندا", "الصين", "الهند"], answer: null },
  { num: 59, level: "متوسط", q: "في أي دولة تقع مدينة كوالالمبور؟", options: ["إندونيسيا", "ماليزيا", "سنغافورة", "الفلبين"], answer: null },
  { num: 60, level: "متوسط", q: "أين يقع جبل ماترهورن الشهير؟", options: ["بين سويسرا وإيطاليا", "بين فرنسا وألمانيا", "بين إسبانيا والبرتغال", "بين النمسا والتشيك"], answer: null },
  { num: 61, level: "متوسط", q: "في أي دولة تقع مدينة سراييفو؟", options: ["صربيا", "البوسنة والهرسك", "كرواتيا", "ألبانيا"], answer: null },
  { num: 62, level: "متوسط", q: "أين تقع جزيرة كريت؟", options: ["اليونان", "إيطاليا", "تركيا", "قبرص"], answer: null },
  { num: 63, level: "متوسط", q: "في أي دولة يقع معبد أنغكور وات؟", options: ["تايلاند", "كمبوديا", "فيتنام", "ميانمار"], answer: null },
  { num: 64, level: "متوسط", q: "أين تقع مدينة ريكيافيك؟", options: ["النرويج", "آيسلندا", "السويد", "فنلندا"], answer: null },
  { num: 65, level: "متوسط", q: "في أي دولة يقع وادي الملوك؟", options: ["العراق", "مصر", "الأردن", "السعودية"], answer: null },
  { num: 66, level: "متوسط", q: "أين تقع مدينة فلورنسا؟", options: ["فرنسا", "إيطاليا", "إسبانيا", "اليونان"], answer: null },
  { num: 67, level: "متوسط", q: "في أي دولة يقع برج سي إن؟", options: ["الولايات المتحدة", "كندا", "أستراليا", "إنجلترا"], answer: null },
  { num: 68, level: "متوسط", q: "أين تقع جزيرة سريلانكا؟", options: ["جنوب الهند", "شمال الصين", "غرب أفريقيا", "شرق اليابان"], answer: null },
  { num: 69, level: "متوسط", q: "في أي دولة تقع مدينة بوخارست؟", options: ["بلغاريا", "رومانيا", "المجر", "صربيا"], answer: null },
  { num: 70, level: "متوسط", q: "أين تقع صحراء جوبي؟", options: ["الصين ومنغوليا", "مصر وليبيا", "الهند وباكستان", "البرازيل والأرجنتين"], answer: null },

  // 🔴 ثالثاً: أسئلة صعبة (71–90)
  { num: 71, level: "صعب", q: "أين يقع جبل تشيمبورازو؟", options: ["الإكوادور", "بيرو", "تشيلي", "بوليفيا"], answer: null },
  { num: 72, level: "صعب", q: "في أي دولة تقع مدينة تيمفو؟", options: ["نيبال", "بوتان", "بنغلاديش", "ميانمار"], answer: null },
  { num: 73, level: "صعب", q: "أين تقع هضبة التبت؟", options: ["الصين", "الهند", "باكستان", "أفغانستان"], answer: null },
  { num: 74, level: "صعب", q: "في أي دولة تقع مدينة تيميشوارا؟", options: ["رومانيا", "المجر", "بولندا", "التشيك"], answer: null },
  { num: 75, level: "صعب", q: "أين يقع مضيق بيرينغ؟", options: ["بين روسيا وألاسكا", "بين إسبانيا والمغرب", "بين الهند وسريلانكا", "بين تركيا واليونان"], answer: null },
  { num: 76, level: "صعب", q: "في أي دولة تقع مدينة كوسكو التاريخية؟", options: ["المكسيك", "بيرو", "البرازيل", "كولومبيا"], answer: null },
  { num: 77, level: "صعب", q: "أين تقع بحيرة تيتيكاكا؟", options: ["بين بيرو وبوليفيا", "بين تشيلي والأرجنتين", "بين الهند ونيبال", "بين كندا وأمريكا"], answer: null },
  { num: 78, level: "صعب", q: "في أي دولة تقع مدينة دوبروفنيك؟", options: ["كرواتيا", "اليونان", "ألبانيا", "سلوفينيا"], answer: null },
  { num: 79, level: "صعب", q: "أين يقع شلال آنجل؟", options: ["البرازيل", "فنزويلا", "الأرجنتين", "كولومبيا"], answer: null },
  { num: 80, level: "صعب", q: "في أي دولة تقع مدينة قرطبة الأندلسية؟", options: ["البرتغال", "إسبانيا", "إيطاليا", "فرنسا"], answer: null },
  { num: 81, level: "صعب", q: "أين تقع صحراء ناميب؟", options: ["ناميبيا", "مصر", "المغرب", "السودان"], answer: null },
  { num: 82, level: "صعب", q: "في أي دولة تقع مدينة مراكايبو؟", options: ["فنزويلا", "بيرو", "تشيلي", "الإكوادور"], answer: null },
  { num: 83, level: "صعب", q: "أين يقع جبل إلبروس؟", options: ["روسيا", "فرنسا", "إيطاليا", "النمسا"], answer: null },
  { num: 84, level: "صعب", q: "في أي دولة تقع مدينة كاتماندو؟", options: ["بوتان", "نيبال", "الهند", "باكستان"], answer: null },
  { num: 85, level: "صعب", q: "أين تقع جزر غالاباغوس؟", options: ["الإكوادور", "البرازيل", "المكسيك", "كوبا"], answer: null },
  { num: 86, level: "صعب", q: "في أي دولة تقع مدينة مابوتو؟", options: ["أنغولا", "موزمبيق", "زامبيا", "تنزانيا"], answer: null },
  { num: 87, level: "صعب", q: "أين يقع مضيق ملقا؟", options: ["بين شبه جزيرة الملايو وجزيرة سومطرة", "بين أفريقيا وأوروبا", "بين اليابان وكوريا", "بين أستراليا ونيوزيلندا"], answer: null },
  { num: 88, level: "صعب", q: "في أي دولة تقع مدينة تبليسي؟", options: ["أرمينيا", "جورجيا", "أذربيجان", "كازاخستان"], answer: null },
  { num: 89, level: "صعب", q: "أين تقع جزيرة بورنيو؟", options: ["جنوب شرق آسيا", "شمال أوروبا", "غرب أفريقيا", "أمريكا الجنوبية"], answer: null },
  { num: 90, level: "صعب", q: "في أي دولة يقع موقع بعلبك الأثري؟", options: ["سوريا", "لبنان", "الأردن", "العراق"], answer: null },

  // ⚫ رابعاً: أسئلة صعبة جداً (91–100)
  { num: 91, level: "صعب جداً", q: "أين يقع منخفض داناكيل؟", options: ["إثيوبيا", "مصر", "المغرب", "جنوب أفريقيا"], answer: null },
  { num: 92, level: "صعب جداً", q: "ما الدولة التي تقع فيها مدينة سمرقند التاريخية؟", options: ["طاجيكستان", "أوزبكستان", "تركمانستان", "كازاخستان"], answer: null },
  { num: 93, level: "صعب جداً", q: "أين يقع خندق ماريانا؟", options: ["المحيط الأطلسي", "المحيط الهندي", "غرب المحيط الهادئ", "المحيط المتجمد الشمالي"], answer: null },
  { num: 94, level: "صعب جداً", q: "في أي دولة تقع مدينة لاليبيلا المشهورة بكنائسها المنحوتة في الصخر؟", options: ["إثيوبيا", "كينيا", "تنزانيا", "أوغندا"], answer: null },
  { num: 95, level: "صعب جداً", q: "أين تقع هضبة ألتبلانو؟", options: ["بوليفيا وبيرو", "مصر والسودان", "الصين ومنغوليا", "فرنسا وإيطاليا"], answer: null },
  { num: 96, level: "صعب جداً", q: "في أي دولة تقع مدينة باغان الأثرية؟", options: ["تايلاند", "ميانمار", "فيتنام", "لاوس"], answer: null },
  { num: 97, level: "صعب جداً", q: "أين تقع جزر فارو؟", options: ["شمال المحيط الأطلسي", "جنوب المحيط الهندي", "البحر المتوسط", "المحيط الهادئ"], answer: null },
  { num: 98, level: "صعب جداً", q: "في أي دولة تقع مدينة أُكْسُم الأثرية؟", options: ["إثيوبيا", "السودان", "الصومال", "تشاد"], answer: null },
  { num: 99, level: "صعب جداً", q: "أين يقع نهر أورينوكو؟", options: ["فنزويلا وكولومبيا", "مصر والسودان", "الصين والهند", "ألمانيا وفرنسا"], answer: null },
  { num: 100, level: "صعب جداً", q: "في أي دولة تقع مدينة ماتشو بيتشو الأثرية؟", options: ["بوليفيا", "بيرو", "تشيلي", "الأرجنتين"], answer: null }
];

const QUESTIONS_DB = PLACE_QUESTIONS_100.map((item) => ({
  id: `place-${item.num}`,
  category: "place",
  catName: "🗺️ أماكن ومعالم",
  level: item.level,
  q: `(${item.level}) ${item.q}`,
  options: item.options,
  answer: item.answer,
  points: item.level === "صعب جداً" ? 20 : 10,
  isHard: item.level === "صعب جداً"
}));

const PUNISHMENTS = [
  "🗺️ اعمل نفسك مرشد سياحي وروّج لمدينة أو معلم سياحي في 30 ثانية كأنك بتقنع سياح يزوروه!",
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