const MAKEUP_QUESTIONS_100 = [
  // 🟢 أولاً: أسئلة سهلة (1–10)
  { num: 1, level: "سهل", q: "ما اسم المنتج المستخدم لتوحيد لون البشرة؟", options: ["Mascara", "Foundation", "Lipstick", "Blush"], answer: null },
  { num: 2, level: "سهل", q: "ما المنتج المستخدم لتكثيف وإبراز الرموش؟", options: ["Concealer", "Bronzer", "Mascara", "Highlighter"], answer: null },
  { num: 3, level: "سهل", q: "ما اسم المنتج المستخدم لإضافة لون للخدود؟", options: ["Blush", "Primer", "Powder", "Eyeliner"], answer: null },
  { num: 4, level: "سهل", q: "ما المنتج المستخدم لإبراز الشفاه وإعطائها لوناً؟", options: ["Foundation", "Lipstick", "Setting Powder", "Contour"], answer: null },
  { num: 5, level: "سهل", q: "ما اسم المنتج الذي يُستخدم قبل الفاونديشن لتحضير البشرة؟", options: ["Primer", "Mascara", "Lip Gloss", "Blush"], answer: null },
  { num: 6, level: "سهل", q: "ما الأداة المستخدمة لوضع الفاونديشن؟", options: ["Eyelash Curler", "Foundation Brush", "Tweezers", "Lip Brush"], answer: null },
  { num: 7, level: "سهل", q: "ما المنتج المستخدم لتثبيت المكياج؟", options: ["Setting Spray", "Lip Balm", "Highlighter", "Eyeliner"], answer: null },
  { num: 8, level: "سهل", q: "ما اسم المنتج الذي يعطي البشرة لمعة وإضاءة؟", options: ["Concealer", "Highlighter", "Bronzer", "Mascara"], answer: null },
  { num: 9, level: "سهل", q: "ما المنتج المستخدم لرسم خط حول العين؟", options: ["Eyeliner", "Lip Liner", "Blush", "Primer"], answer: null },
  { num: 10, level: "سهل", q: "ما الأداة المستخدمة لثني الرموش؟", options: ["Beauty Blender", "Eyelash Curler", "Powder Brush", "Spoolie"], answer: null },

  // 🟡 ثانياً: أسئلة متوسطة (11–70)
  { num: 11, level: "متوسط", q: "ما وظيفة الـ Concealer؟", options: ["تكثيف الرموش", "إخفاء العيوب والهالات", "ترطيب الشفاه", "تحديد الحواجب"], answer: null },
  { num: 12, level: "متوسط", q: "ما الفرق الأساسي بين الـ Bronzer والـ Contour؟", options: ["لا يوجد فرق", "البرونزر يعطي دفئاً والكونتور يحدد ملامح الوجه", "الكونتور للشفاه فقط", "البرونزر لتغطية الهالات"], answer: null },
  { num: 13, level: "متوسط", q: "ما وظيفة الـ Setting Powder؟", options: ["ترطيب البشرة", "تثبيت المكياج وتقليل اللمعان", "تكبير الشفاه", "تطويل الرموش"], answer: null },
  { num: 14, level: "متوسط", q: "ما الأداة المعروفة باسم Beauty Blender؟", options: ["فرشاة حواجب", "إسفنجة مكياج", "أداة ثني رموش", "فرشاة شفاه"], answer: null },
  { num: 15, level: "متوسط", q: "ما المقصود بـ Full Coverage Foundation؟", options: ["تغطية خفيفة", "تغطية عالية", "كريم مرطب فقط", "كريم واقي شمس"], answer: null },
  { num: 16, level: "متوسط", q: "ما وظيفة الـ Lip Liner؟", options: ["تحديد الشفاه", "تحديد العين", "تثبيت الفاونديشن", "تكثيف الرموش"], answer: null },
  { num: 17, level: "متوسط", q: "أي منتج يُستخدم لإضافة لون برونزي للبشرة؟", options: ["Concealer", "Bronzer", "Primer", "Mascara"], answer: null },
  { num: 18, level: "متوسط", q: "ما المقصود بـ Smokey Eyes؟", options: ["مكياج شفاه لامع", "مكياج عيون بتدرجات داكنة ومدمجة", "مكياج حواجب طبيعي", "مكياج خدود وردي"], answer: null },
  { num: 19, level: "متوسط", q: "ما وظيفة الـ Brow Gel؟", options: ["تثبيت الحواجب", "إزالة المكياج", "ترطيب الشفاه", "تحديد الأنف"], answer: null },
  { num: 20, level: "متوسط", q: "ما المقصود بـ Matte Finish؟", options: ["لمعة قوية", "مظهر غير لامع", "مظهر مبلل", "تغطية شفافة"], answer: null },
  { num: 21, level: "متوسط", q: "ما وظيفة الـ Color Corrector؟", options: ["تغيير لون الرموش", "معادلة اختلافات الألوان في البشرة", "تكبير الشفاه", "تثبيت الحواجب"], answer: null },
  { num: 22, level: "متوسط", q: "أي لون Corrector يُستخدم غالباً لمعادلة الاحمرار؟", options: ["أخضر", "أصفر", "بنفسجي", "أزرق"], answer: null },
  { num: 23, level: "متوسط", q: "أي لون يُستخدم غالباً لمعادلة الهالات ذات اللون البنفسجي أو الأزرق؟", options: ["أخضر", "خوخي أو برتقالي", "أزرق", "بنفسجي"], answer: null },
  { num: 24, level: "متوسط", q: "ما المقصود بـ Cut Crease؟", options: ["تحديد واضح لفاصل الجفن", "تحديد الشفاه", "رسم الحواجب", "وضع البلاشر"], answer: null },
  { num: 25, level: "متوسط", q: "ما وظيفة الـ Eyebrow Pencil؟", options: ["تحديد وملء فراغات الحواجب", "رسم الشفاه", "تحديد الأنف", "تثبيت الفاونديشن"], answer: null },
  { num: 26, level: "متوسط", q: "ما المقصود بـ Dewy Finish؟", options: ["مظهر مطفي", "مظهر ندي ومشرق", "مظهر جاف", "مظهر داكن"], answer: null },
  { num: 27, level: "متوسط", q: "ما وظيفة الـ Translucent Powder؟", options: ["إضافة لون قوي للبشرة", "تثبيت المكياج دون إضافة تغطية لونية واضحة", "تكثيف الرموش", "ترطيب الوجه"], answer: null },
  { num: 28, level: "متوسط", q: "ما اسم الفرشاة المستخدمة غالباً لدمج ظلال العيون؟", options: ["Blending Brush", "Lip Brush", "Fan Brush", "Foundation Brush"], answer: null },
  { num: 29, level: "متوسط", q: "ما المقصود بـ Nude Makeup؟", options: ["مكياج بألوان طبيعية وهادئة", "مكياج بألوان نيون", "مكياج مسرحي", "مكياج بألوان داكنة فقط"], answer: null },
  { num: 30, level: "متوسط", q: "ما وظيفة الـ Waterline Pencil؟", options: ["تحديد خط الماء داخل العين", "تحديد الشفاه", "رسم الحواجب", "تحديد الخدود"], answer: null },
  { num: 31, level: "متوسط", q: "ما المقصود بـ Winged Eyeliner؟", options: ["آيلاينر بجناح ممتد عند زاوية العين", "ماسكارا ملونة", "ظلال عيون لامعة", "قلم تحديد الشفاه"], answer: null },
  { num: 32, level: "متوسط", q: "ما وظيفة الـ Makeup Setting Spray؟", options: ["إزالة المكياج", "المساعدة في تثبيت المكياج", "تقشير البشرة", "تنظيف الفرش"], answer: null },
  { num: 33, level: "متوسط", q: "أي نوع من الفاونديشن يكون مناسباً غالباً للحصول على مظهر خفيف؟", options: ["Full Coverage", "Skin Tint", "Camouflage", "Stage Foundation"], answer: null },
  { num: 34, level: "متوسط", q: "ما وظيفة الـ Highlighter على عظمة الخد؟", options: ["إخفاء الحبوب", "إبراز المنطقة وإضافة الإضاءة", "تغطية الهالات", "تثبيت البلاشر"], answer: null },
  { num: 35, level: "متوسط", q: "ما المقصود بـ Baking في المكياج؟", options: ["وضع كمية من البودرة وتركها فترة قبل إزالة الزائد", "غسل الوجه بالماء", "وضع الماسكارا", "إزالة الفاونديشن"], answer: null },
  { num: 36, level: "متوسط", q: "ما الأداة المستخدمة لتمشيط الحواجب والرموش؟", options: ["Spoolie", "Fan Brush", "Powder Puff", "Beauty Blender"], answer: null },
  { num: 37, level: "متوسط", q: "ما وظيفة الـ Lip Gloss؟", options: ["إعطاء الشفاه لمعاناً", "تثبيت الحواجب", "إخفاء الهالات", "تحديد الأنف"], answer: null },
  { num: 38, level: "متوسط", q: "ما المقصود بـ Monochromatic Makeup؟", options: ["استخدام لون واحد أو درجات متقاربة في المكياج", "استخدام ألوان متضادة فقط", "مكياج بدون فاونديشن", "مكياج العيون فقط"], answer: null },
  { num: 39, level: "متوسط", q: "أي منتج يُستخدم غالباً لتحديد الأنف؟", options: ["Contour", "Mascara", "Lip Gloss", "Primer"], answer: null },
  { num: 40, level: "متوسط", q: "ما المقصود بـ Pigmentation في ظلال العيون؟", options: ["درجة ثبات العبوة", "قوة ظهور اللون عند وضعه", "حجم الفرشاة", "ملمس الإسفنجة"], answer: null },
  { num: 41, level: "متوسط", q: "أي نوع من ظلال العيون يعطي لمعة واضحة؟", options: ["Matte", "Shimmer", "Powder Matte", "Neutral"], answer: null },
  { num: 42, level: "متوسط", q: "ما المقصود بـ Primer؟", options: ["منتج تحضيري يُستخدم قبل المكياج", "منتج لإزالة الماسكارا", "قلم شفاه", "بودرة للخدود"], answer: null },
  { num: 43, level: "متوسط", q: "ما وظيفة الـ Makeup Remover؟", options: ["تثبيت المكياج", "إزالة المكياج", "تحديد الوجه", "تكثيف الرموش"], answer: null },
  { num: 44, level: "متوسط", q: "أي منتج يُستخدم غالباً لتغطية الحبوب؟", options: ["Concealer", "Lipstick", "Bronzer", "Mascara"], answer: null },
  { num: 45, level: "متوسط", q: "ما المقصود بـ Gradient Lips؟", options: ["شفاه بلون واحد", "شفاه بتدرج لوني", "شفاه بدون لون", "شفاه بلمعة فقط"], answer: null },
  { num: 46, level: "متوسط", q: "ما وظيفة الـ Lash Glue؟", options: ["تثبيت الرموش الصناعية", "تثبيت الحواجب", "تثبيت الفاونديشن", "تثبيت أحمر الشفاه"], answer: null },
  { num: 47, level: "متوسط", q: "ما المقصود بـ False Lashes؟", options: ["رموش صناعية", "حواجب صناعية", "أظافر صناعية", "عدسات ملونة"], answer: null },
  { num: 48, level: "متوسط", q: "أي فرشاة تُستخدم غالباً لوضع البلاشر؟", options: ["Blush Brush", "Eyeliner Brush", "Lip Brush", "Brow Brush"], answer: null },
  { num: 49, level: "متوسط", q: "ما المقصود بـ Undertone؟", options: ["اللون السطحي للمكياج", "النغمة اللونية الأساسية للبشرة", "درجة لمعان الفاونديشن", "لون أحمر الشفاه"], answer: null },
  { num: 50, level: "متوسط", q: "ما الألوان التي ترتبط غالباً بالـ Warm Undertone؟", options: ["الذهبي والخوخي", "الفضي والوردي البارد", "الأزرق والبنفسجي فقط", "الرمادي والأبيض"], answer: null },
  { num: 51, level: "متوسط", q: "ما المقصود بـ Cool Undertone؟", options: ["نغمة أساسية باردة تميل للوردي أو الأزرق", "نغمة ذهبية", "نغمة برتقالية", "نغمة صفراء فقط"], answer: null },
  { num: 52, level: "متوسط", q: "ما وظيفة الـ Fan Brush؟", options: ["وضع الهايلايتر بخفة", "رسم الحواجب", "وضع الماسكارا", "تحديد الشفاه"], answer: null },
  { num: 53, level: "متوسط", q: "ما المقصود بـ Water-Based Foundation؟", options: ["فاونديشن ذو أساس مائي", "فاونديشن زيتي فقط", "بودرة مضغوطة", "كونسيلر كريمي"], answer: null },
  { num: 54, level: "متوسط", q: "ما المقصود بـ Oil-Free Foundation؟", options: ["فاونديشن خالٍ من الزيوت المضافة", "فاونديشن يحتوي على زيوت كثيرة", "فاونديشن لامع", "فاونديشن مخصص للشفاه"], answer: null },
  { num: 55, level: "متوسط", q: "ما وظيفة الـ Compact Powder؟", options: ["تثبيت المكياج وتقليل اللمعان", "إزالة المكياج", "ترطيب الشفاه", "تكثيف الرموش"], answer: null },
  { num: 56, level: "متوسط", q: "ما المقصود بـ Halo Eyes؟", options: ["إضاءة منتصف الجفن مع تدرجات أغمق حوله", "رسم خط أسود فقط", "مكياج شفاه متدرج", "تحديد الحواجب"], answer: null },
  { num: 57, level: "متوسط", q: "أي منتج يُستخدم لتحديد خط الرموش؟", options: ["Eyeliner", "Bronzer", "Blush", "Lip Gloss"], answer: null },
  { num: 58, level: "متوسط", q: "ما وظيفة الـ Concealer Brush؟", options: ["توزيع الكونسيلر بدقة", "تمشيط الحواجب", "ثني الرموش", "وضع أحمر الشفاه"], answer: null },
  { num: 59, level: "متوسط", q: "ما المقصود بـ Soft Glam؟", options: ["مكياج ناعم وأنيق مع إبراز الملامح", "مكياج مسرحي ثقيل جداً", "مكياج بدون ألوان", "مكياج عيون فقط"], answer: null },
  { num: 60, level: "متوسط", q: "ما المقصود بـ Glitter Eyeshadow؟", options: ["ظلال عيون تحتوي على جليتر", "ظلال مطفية", "قلم حواجب", "بودرة تثبيت"], answer: null },
  { num: 61, level: "متوسط", q: "ما وظيفة الـ Lip Balm؟", options: ["ترطيب الشفاه", "تكثيف الرموش", "تحديد الأنف", "تثبيت الآيلاينر"], answer: null },
  { num: 62, level: "متوسط", q: "ما المقصود بـ Smudging في مكياج العيون؟", options: ["دمج وتنعيم الخطوط", "إزالة الحواجب", "تثبيت الفاونديشن", "وضع أحمر الشفاه"], answer: null },
  { num: 63, level: "متوسط", q: "أي منتج يستخدم غالباً لإعطاء الحواجب مظهراً ممتلئاً؟", options: ["Brow Powder", "Lip Powder", "Setting Spray", "Bronzer"], answer: null },
  { num: 64, level: "متوسط", q: "ما وظيفة الـ Eye Primer؟", options: ["تحضير الجفن لمكياج العيون والمساعدة على ثباته", "إزالة ظلال العيون", "ترطيب الشفاه", "تثبيت البلاشر"], answer: null },
  { num: 65, level: "متوسط", q: "ما المقصود بـ Satin Finish؟", options: ["لمسة نهائية بين المات واللامع", "لمعة جليتر قوية", "مظهر جاف تماماً", "تغطية شفافة فقط"], answer: null },
  { num: 66, level: "متوسط", q: "أي منتج يستخدم لإضافة لون دافئ للبشرة دون تحديد حاد؟", options: ["Bronzer", "Concealer", "Primer", "Eyeliner"], answer: null },
  { num: 67, level: "متوسط", q: "ما وظيفة الـ Cleansing Balm؟", options: ["المساعدة في إذابة وإزالة المكياج", "تثبيت المكياج", "تكثيف الرموش", "تلوين الخدود"], answer: null },
  { num: 68, level: "متوسط", q: "ما المقصود بـ Tightlining؟", options: ["وضع الآيلاينر على خط الرموش الداخلي", "تحديد الشفاه", "رسم الحواجب", "وضع الهايلايتر"], answer: null },
  { num: 69, level: "متوسط", q: "ما وظيفة الـ Lip Stain؟", options: ["إعطاء الشفاه لوناً يدوم بعد جفاف المنتج", "تكبير الرموش", "إخفاء الهالات", "تثبيت الفاونديشن"], answer: null },
  { num: 70, level: "متوسط", q: "ما المقصود بـ Blending؟", options: ["دمج المنتجات والألوان لتقليل الخطوط الواضحة", "إزالة المكياج", "تجفيف البشرة", "تثبيت الرموش"], answer: null },

  // 🔴 ثالثاً: أسئلة صعبة (71–90)
  { num: 71, level: "صعب", q: "في عجلة الألوان، ما اللون المقابل للأحمر؟", options: ["الأخضر", "الأزرق", "الأصفر", "البرتقالي"], answer: null },
  { num: 72, level: "صعب", q: "ما اسم التقنية التي تعتمد على تفتيح مناطق وإبرازها باستخدام الكونسيلر؟", options: ["Contouring", "Highlighting", "Color Blocking", "Tightlining"], answer: null },
  { num: 73, level: "صعب", q: "ما المقصود بـ Oxidation في الفاونديشن؟", options: ["تغير لون الفاونديشن بعد وضعه", "اختفاء الفاونديشن تماماً", "زيادة لمعان البشرة", "تجمد المنتج داخل العبوة"], answer: null },
  { num: 74, level: "صعب", q: "أي نوع من الفرش يُستخدم غالباً لرسم تفاصيل دقيقة في الآيلاينر؟", options: ["Flat Foundation Brush", "Fine Liner Brush", "Powder Brush", "Kabuki Brush"], answer: null },
  { num: 75, level: "صعب", q: "ما المقصود بـ Flashback في المكياج؟", options: ["ظهور انعكاس أبيض في الصور مع الفلاش", "اختفاء أحمر الشفاه", "تغير لون الماسكارا", "جفاف البلاشر"], answer: null },
  { num: 76, level: "صعب", q: "أي مكون قد يرتبط بظهور Flashback في بعض أنواع البودرة؟", options: ["Silica", "Glycerin", "Aloe Vera", "Shea Butter"], answer: null },
  { num: 77, level: "صعب", q: "ما المقصود بـ Draping في المكياج؟", options: ["استخدام البلاشر لتحديد وإبراز ملامح الوجه", "استخدام الكونسيلر للشفاه", "رسم الحواجب بالماسكارا", "وضع البودرة على الرموش"], answer: null },
  { num: 78, level: "صعب", q: "ما المقصود بـ Strobing؟", options: ["إبراز ملامح الوجه باستخدام الهايلايتر", "تحديد الوجه بالكونتور الداكن", "رسم العيون بالأسود", "تثبيت المكياج بالبودرة"], answer: null },
  { num: 79, level: "صعب", q: "أي لون Corrector يناسب غالباً التصبغات ذات اللون البنفسجي؟", options: ["أصفر", "أخضر", "أزرق", "وردي"], answer: null },
  { num: 80, level: "صعب", q: "ما المقصود بـ Waterline في العين؟", options: ["خط الماء داخل الجفن", "عظمة الحاجب", "زاوية العين الخارجية", "منتصف الجفن"], answer: null },
  { num: 81, level: "صعب", q: "ما الفرق بين Loose Powder وPressed Powder؟", options: ["الأولى سائبة والثانية مضغوطة", "الأولى كريم والثانية سائل", "الأولى للشفاه والثانية للعين", "لا يوجد أي فرق"], answer: null },
  { num: 82, level: "صعب", q: "ما المقصود بـ Airbrush Makeup؟", options: ["تطبيق المكياج باستخدام جهاز رش مخصص", "تطبيق المكياج بالإسفنجة فقط", "مكياج بدون فاونديشن", "استخدام الفرشاة الجافة"], answer: null },
  { num: 83, level: "صعب", q: "ما المقصود بـ Negative Space Eyeliner؟", options: ["تصميم آيلاينر يترك أجزاء من المساحة بدون تعبئة", "آيلاينر أسود كامل", "استخدام الماسكارا فقط", "تحديد الجفن بالكونسيلر فقط"], answer: null },
  { num: 84, level: "صعب", q: "ما المقصود بـ Underpainting؟", options: ["وضع بعض منتجات تحديد وإبراز الوجه قبل الفاونديشن", "وضع الماسكارا قبل الكونسيلر", "رسم الشفاه قبل ترطيبها", "وضع البودرة قبل غسل الوجه"], answer: null },
  { num: 85, level: "صعب", q: "ما وظيفة الـ Mixing Medium؟", options: ["خلطه مع بعض منتجات المكياج لتغيير قوامها أو تحسين تطبيقها", "إزالة المكياج", "تنظيف الفرش فقط", "ترطيب الشفاه"], answer: null },
  { num: 86, level: "صعب", q: "ما المقصود بـ Foiled Eyeshadow؟", options: ["ظلال عيون بلمعة معدنية قوية", "ظلال عيون مطفية تماماً", "ظلال عيون شفافة", "قلم تحديد الحواجب"], answer: null },
  { num: 87, level: "صعب", q: "ما المقصود بـ Duochrome Eyeshadow؟", options: ["ظلال يتغير مظهر لونها حسب زاوية الضوء", "ظلال بلون أسود فقط", "ظلال بدون لمعان", "ظلال بلون واحد ثابت فقط"], answer: null },
  { num: 88, level: "صعب", q: "ما المقصود بـ Color Theory في المكياج؟", options: ["دراسة تناغم الألوان وتأثيرها", "طريقة تنظيف الفرش", "طريقة وضع الماسكارا", "معرفة أنواع الفاونديشن فقط"], answer: null },
  { num: 89, level: "صعب", q: "ما المقصود بـ Creasing في الكونسيلر؟", options: ["تجمع المنتج داخل خطوط البشرة", "اختفاء المنتج", "تغير رائحة المنتج", "زيادة تغطية المنتج"], answer: null },
  { num: 90, level: "صعب", q: "ما المقصود بـ Monolid Eyes؟", options: ["جفن لا يظهر فيه ثنية واضحة", "عين ذات رموش طويلة", "عين ذات جفن مزدوج واضح", "عين ذات زاوية خارجية منخفضة"], answer: null },

  // ⚫ رابعاً: أسئلة صعبة جداً (91–100)
  { num: 91, level: "صعب جداً", q: "ما اسم التقنية التي تعتمد على استخدام درجات مختلفة من اللون نفسه لخلق عمق في مكياج العيون؟", options: ["Monochromatic Blending", "Baking", "Strobing", "Draping"], answer: null },
  { num: 92, level: "صعب جداً", q: "ما المقصود بـ Chiaroscuro في فن المكياج؟", options: ["استخدام التباين بين الضوء والظل لإظهار الأبعاد", "استخدام الجليتر فقط", "دمج ألوان الشفاه", "تثبيت المكياج بالبودرة"], answer: null },
  { num: 93, level: "صعب جداً", q: "ما المقصود بـ MUA؟", options: ["Makeup Under Artist", "Makeup Artist", "Modern Unique Appearance", "Makeup Uniform Application"], answer: null },
  { num: 94, level: "صعب جداً", q: "أي من هذه المكونات يُستخدم كمادة مرطبة جاذبة للماء (Humectant) في بعض مستحضرات المكياج؟", options: ["Glycerin", "Talc", "Iron Oxides", "Mica"], answer: null },
  { num: 95, level: "صعب جداً", q: "ما وظيفة مادة الـ Dimethicone في بعض مستحضرات المكياج؟", options: ["إعطاء ملمس ناعم وتحسين انزلاق المنتج", "إضافة لون أحمر", "تكثيف الرموش", "إزالة المكياج"], answer: null },
  { num: 96, level: "صعب جداً", q: "ما المقصود بـ Emulsion في تركيبات مستحضرات التجميل؟", options: ["مزيج من سائلين غير ممتزجين عادةً، مثل الزيت والماء", "نوع من الماسكارا", "فرشاة دمج", "نوع من أحمر الشفاه"], answer: null },
  { num: 97, level: "صعب جداً", q: "ما المقصود بـ Photographic Makeup؟", options: ["مكياج مُصمم ليظهر بشكل مناسب أمام الكاميرا والإضاءة", "مكياج مخصص للسباحة", "مكياج بدون ألوان", "مكياج خاص بالأظافر"], answer: null },
  { num: 98, level: "صعب جداً", q: "ما اسم التقنية التي تعتمد على وضع لون فاتح في منتصف الجفن وألوان أغمق على الجانبين؟", options: ["Halo Eye", "Fox Eye", "Cat Eye", "Graphic Liner"], answer: null },
  { num: 99, level: "صعب جداً", q: "ما المقصود بـ Skin Prep قبل المكياج؟", options: ["تجهيز البشرة وتنظيفها وترطيبها قبل وضع المنتجات", "وضع الماسكارا", "رسم الحواجب", "تثبيت أحمر الشفاه"], answer: null },
  { num: 100, level: "صعب جداً", q: "ما المقصود بـ Color Payoff في مستحضرات المكياج؟", options: ["مدى وضوح وقوة اللون عند تطبيق المنتج", "مدة صلاحية المنتج", "حجم العبوة", "سرعة جفاف المنتج"], answer: null }
];

const QUESTIONS_DB = MAKEUP_QUESTIONS_100.map((item) => ({
  id: `makeup-${item.num}`,
  category: "makeup",
  catName: "💄 ميك أب وجمال",
  level: item.level,
  q: `(${item.level}) ${item.q}`,
  options: item.options,
  answer: item.answer,
  points: item.level === "صعب جداً" ? 20 : 10,
  isHard: item.level === "صعب جداً"
}));

const PUNISHMENTS = [
  "💄 اعمل ميك أب لوك سريع في خيالك واشرح الخطوات بالترتيب في 30 ثانية!",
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
  addPlayerInput("لاعبة 1");
  addPlayerInput("لاعبة 2");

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