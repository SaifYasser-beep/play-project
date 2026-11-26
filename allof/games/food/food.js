const KITCHEN_QUESTIONS_100 = [
  // 🟢 أولاً: أسئلة سهلة (1–10)
  { num: 1, level: "سهل", q: "إيه المكون الأساسي في العجة؟", options: ["الدقيق", "البيض", "الأرز", "البطاطس"], answer: null },
  { num: 2, level: "سهل", q: "بنستخدم إيه عشان نحلي الشاي؟", options: ["الملح", "الخل", "السكر", "الفلفل"], answer: null },
  { num: 3, level: "سهل", q: "البطاطس المقلية بتتعمل غالباً في إيه؟", options: ["الزيت", "اللبن", "الماء", "العسل"], answer: null },
  { num: 4, level: "سهل", q: "أنهي مكون أساسي في سلطة الطحينة؟", options: ["الكاكاو", "الطحينة", "المربى", "النشا"], answer: null },
  { num: 5, level: "سهل", q: "بنستخدم إيه عشان نعمل الفشار؟", options: ["الذرة", "القمح", "الأرز", "العدس"], answer: null },
  { num: 6, level: "سهل", q: "أنهي نوع من الأكل بيتعمل من الدقيق والخميرة؟", options: ["الخبز", "السلطة", "المخلل", "العصير"], answer: null },
  { num: 7, level: "سهل", q: "إيه المكون الأساسي في المكرونة؟", options: ["الدقيق", "السكر", "الكريمة", "البطاطس"], answer: null },
  { num: 8, level: "سهل", q: "بنحط الأكل فين عشان يتسلق؟", options: ["الفرن", "الحلة", "الفريزر", "الشواية"], answer: null },
  { num: 9, level: "سهل", q: "أنهي من دول من التوابل؟", options: ["الكمون", "اللبن", "الزبادي", "الجبن"], answer: null },
  { num: 10, level: "سهل", q: "إيه الأداة المستخدمة لتقطيع الخضار؟", options: ["الملعقة", "السكينة", "الكوباية", "المصفاة"], answer: null },

  // 🟡 ثانياً: أسئلة متوسطة (11–70)
  { num: 11, level: "متوسط", q: "إيه المكون الأساسي في البشاميل؟", options: ["الدقيق واللبن والزبدة", "الطماطم والثوم", "السكر والماء", "الأرز والمرقة"], answer: null },
  { num: 12, level: "متوسط", q: "إيه نوع الجبن المستخدم غالباً في البيتزا؟", options: ["الموزاريلا", "القريش", "الرومي", "الفيتا"], answer: null },
  { num: 13, level: "متوسط", q: "إيه البهار المعروف بلونه الأصفر؟", options: ["الفلفل الأسود", "الكركم", "القرفة", "الحبهان"], answer: null },
  { num: 14, level: "متوسط", q: "إيه المكون الأساسي في الحمص بالطحينة؟", options: ["الفول", "الحمص", "العدس", "الفاصوليا"], answer: null },
  { num: 15, level: "متوسط", q: "إيه اسم طريقة طهي الطعام باستخدام البخار؟", options: ["القلي", "الشوي", "التبخير", "التحميص"], answer: null },
  { num: 16, level: "متوسط", q: "أنهي نوع من الأرز بيستخدم غالباً في السوشي؟", options: ["الأرز قصير الحبة", "الأرز البسمتي", "الأرز البني طويل الحبة", "الأرز المصري المفلفل"], answer: null },
  { num: 17, level: "متوسط", q: "إيه المكون الأساسي في الجواكامولي؟", options: ["الأفوكادو", "الخيار", "البطاطس", "الكوسة"], answer: null },
  { num: 18, level: "متوسط", q: "إيه اللي بيخلي العجين يختمر؟", options: ["الخميرة", "الملح", "الزيت", "السكر البودرة"], answer: null },
  { num: 19, level: "متوسط", q: "إيه المكون الأساسي في شوربة العدس؟", options: ["الفاصوليا", "العدس", "الحمص", "الذرة"], answer: null },
  { num: 20, level: "متوسط", q: "إيه اسم الصوص المصنوع من الطماطم والريحان غالباً؟", options: ["البيستو", "المارينارا", "البشاميل", "التارتار"], answer: null },
  { num: 21, level: "متوسط", q: "أنهي مكون بيُستخدم لتكثيف الصوص؟", options: ["النشا", "الخل", "الليمون", "الماء"], answer: null },
  { num: 22, level: "متوسط", q: "إيه المكون الأساسي في الكشري المصري؟", options: ["الأرز والمكرونة والعدس", "البطاطس واللحمة", "الفول والبيض", "الدجاج والذرة"], answer: null },
  { num: 23, level: "متوسط", q: "إيه اسم الأداة المستخدمة لهرس البطاطس؟", options: ["مضرب البيض", "هراسة البطاطس", "فتاحة العلب", "المبشرة"], answer: null },
  { num: 24, level: "متوسط", q: "إيه المكون اللي بيدي الكيك قوامه الهش غالباً؟", options: ["البيكنج باودر", "الملح", "الخل", "الفلفل"], answer: null },
  { num: 25, level: "متوسط", q: "أنهي نوع من الدهون بيكون صلباً غالباً في درجة حرارة الغرفة؟", options: ["زيت الزيتون", "الزبدة", "زيت الذرة", "زيت عباد الشمس"], answer: null },
  { num: 26, level: "متوسط", q: "إيه المكون الأساسي في الفلافل المصرية؟", options: ["الفول المدشوش", "البطاطس", "الحمص فقط", "الأرز"], answer: null },
  { num: 27, level: "متوسط", q: "إيه اسم الطبق الإيطالي المصنوع من طبقات المكرونة والصوص والجبن؟", options: ["الريزوتو", "اللازانيا", "البولنتا", "الجنوكي"], answer: null },
  { num: 28, level: "متوسط", q: "إيه التوابل اللي بتدي الكبسة نكهة مميزة؟", options: ["الهيل والقرنفل والقرفة", "النعناع والريحان", "الشبت والبقدونس", "الكاكاو والفانيليا"], answer: null },
  { num: 29, level: "متوسط", q: "إيه المكون الأساسي في التومية؟", options: ["الثوم", "البصل", "الخيار", "الجزر"], answer: null },
  { num: 30, level: "متوسط", q: "إيه اسم طريقة طهي الطعام في كمية قليلة من الزيت مع التقليب؟", options: ["السلق", "التشويح", "التجميد", "التخمير"], answer: null },
  { num: 31, level: "متوسط", q: "إيه نوع المكرونة اللي شكلها زي الأصداف؟", options: ["بيني", "فارفالي", "كونكيلي", "سباجيتي"], answer: null },
  { num: 32, level: "متوسط", q: "إيه المكون الأساسي في صوص البيستو الأخضر؟", options: ["الريحان", "الكزبرة", "النعناع", "الشبت"], answer: null },
  { num: 33, level: "متوسط", q: "إيه اسم الطبق الياباني اللي بيتكون غالباً من أرز وسمك أو مكونات تانية؟", options: ["السوشي", "التاكو", "الباييلا", "الفاهيتا"], answer: null },
  { num: 34, level: "متوسط", q: "إيه المكون اللي بيساعد على استحلاب المايونيز؟", options: ["صفار البيض", "السكر", "الدقيق", "الملح"], answer: null },
  { num: 35, level: "متوسط", q: "إيه اسم العجين المستخدم في الكرواسون؟", options: ["العجين المورق", "عجين البيتزا", "عجين البسكويت", "عجين القطايف"], answer: null },
  { num: 36, level: "متوسط", q: "إيه نوع الجبن المشهور في السلطة اليونانية؟", options: ["الفيتا", "الشيدر", "الموزاريلا", "الجودا"], answer: null },
  { num: 37, level: "متوسط", q: "إيه المكون الأساسي في الملوخية؟", options: ["أوراق الملوخية", "السبانخ", "الكرنب", "الخس"], answer: null },
  { num: 38, level: "متوسط", q: "إيه اسم الأداة المستخدمة لبشر الجبن؟", options: ["المبشرة", "المصفاة", "النشابة", "المغرفة"], answer: null },
  { num: 39, level: "متوسط", q: "إيه نوع الفلفل المستخدم غالباً في البابريكا؟", options: ["الفلفل الحلو المجفف", "الفلفل الأسود", "الفلفل الأبيض", "الفلفل الأخضر الطازج"], answer: null },
  { num: 40, level: "متوسط", q: "إيه المكون الأساسي في التبولة؟", options: ["البرغل والبقدونس", "الأرز والعدس", "البطاطس والجزر", "المكرونة والجبن"], answer: null },
  { num: 41, level: "متوسط", q: "إيه اسم الطبق الهندي المعروف باستخدام الأرز والتوابل واللحوم أو الخضار؟", options: ["البرياني", "اللازانيا", "الكريب", "الجولاش"], answer: null },
  { num: 42, level: "متوسط", q: "إيه المكون الأساسي في الكراميل؟", options: ["السكر", "الدقيق", "الملح", "اللبن فقط"], answer: null },
  { num: 43, level: "متوسط", q: "إيه اسم طريقة طهي الطعام داخل كيس مفرغ من الهواء في حمام مائي مضبوط الحرارة؟", options: ["سوتيه", "سو فيد", "تمبورا", "فلَمبيه"], answer: null },
  { num: 44, level: "متوسط", q: "إيه المكون الأساسي في شوربة الميسو اليابانية؟", options: ["معجون فول الصويا المخمر", "معجون الطماطم", "كريمة الطبخ", "زبدة الفول السوداني"], answer: null },
  { num: 45, level: "متوسط", q: "إيه نوع الأرز المستخدم غالباً في الريزوتو؟", options: ["أربوريو", "بسمتي", "ياسمين", "أرز طويل الحبة"], answer: null },
  { num: 46, level: "متوسط", q: "إيه المكون الأساسي في صوص الهولنديز؟", options: ["صفار البيض والزبدة", "الطماطم والثوم", "اللبن والدقيق", "الخل والسكر"], answer: null },
  { num: 47, level: "متوسط", q: "إيه اسم الحلوى الفرنسية المصنوعة من طبقات عجين الشو والكريمة؟", options: ["الإكلير", "البقلاوة", "التشيز كيك", "التيراميسو"], answer: null },
  { num: 48, level: "متوسط", q: "إيه نوع المرق المستخدم غالباً في شوربة الدجاج؟", options: ["مرقة الدجاج", "مرقة السمك", "مرقة الخضار فقط", "مرقة اللحم دائماً"], answer: null },
  { num: 49, level: "متوسط", q: "إيه المكون الأساسي في التيراميسو؟", options: ["جبن الماسكاربوني", "جبن الشيدر", "الجبن القريش", "جبن الحلوم"], answer: null },
  { num: 50, level: "متوسط", q: "إيه اسم طريقة تقطيع الخضار لمكعبات صغيرة جداً؟", options: ["جوليان", "برونواز", "شيفوناد", "باتونيه"], answer: null },
  { num: 51, level: "متوسط", q: "إيه المكون الأساسي في طبق الفاهيتا؟", options: ["شرائح اللحم أو الدجاج مع الفلفل", "الأرز بالحليب", "السمك المقلي", "البطاطس المهروسة"], answer: null },
  { num: 52, level: "متوسط", q: "إيه اسم الصوص الفرنسي المصنوع من الزبدة والطحين واللبن؟", options: ["البشاميل", "البيستو", "الصويا", "المارينارا"], answer: null },
  { num: 53, level: "متوسط", q: "إيه نوع العجين المستخدم في القطايف؟", options: ["عجين سائل مختمر", "عجين مورق", "عجين بسكويت", "عجين خبز يابس"], answer: null },
  { num: 54, level: "متوسط", q: "إيه المكون الأساسي في الحلاوة الطحينية؟", options: ["الطحينة", "الكريمة", "النشا", "جوز الهند"], answer: null },
  { num: 55, level: "متوسط", q: "إيه اسم الأداة المستخدمة لفصل صفار البيض عن البياض؟", options: ["فاصل البيض", "النشابة", "المصفاة الكبيرة", "المبشرة"], answer: null },
  { num: 56, level: "متوسط", q: "إيه المكون اللي بيدي المخللات طعمها الحامض غالباً؟", options: ["الخل", "السكر", "الزبدة", "الكريمة"], answer: null },
  { num: 57, level: "متوسط", q: "إيه اسم الطبق الإسباني الشهير المعتمد على الأرز والزعفران؟", options: ["الباييلا", "الريزوتو", "الرامن", "الفتوش"], answer: null },
  { num: 58, level: "متوسط", q: "إيه نوع الجبن المستخدم عادةً في التشيز كيك؟", options: ["الكريم تشيز", "الحلوم", "الرومي", "البارميزان"], answer: null },
  { num: 59, level: "متوسط", q: "إيه اسم تقنية خفق البيض والسكر لزيادة حجمهما وإدخال الهواء؟", options: ["التخمير", "التهوية", "التجميد", "التحمير"], answer: null },
  { num: 60, level: "متوسط", q: "إيه المكون الأساسي في صوص الصويا؟", options: ["فول الصويا", "الحمص", "الذرة فقط", "البطاطس"], answer: null },
  { num: 61, level: "متوسط", q: "إيه اسم الطبق المغربي الشهير اللي بيتطبخ في إناء فخاري مخروطي؟", options: ["الطاجين", "السوشي", "الباستا", "الفلافل"], answer: null },
  { num: 62, level: "متوسط", q: "إيه نوع التوابل اللي بيتعمل من لحاء شجرة؟", options: ["القرفة", "الكمون", "الكزبرة", "الشمر"], answer: null },
  { num: 63, level: "متوسط", q: "إيه اسم المكرونة الإيطالية المحشوة غالباً بالجبن أو السبانخ؟", options: ["رافيولي", "فيتوتشيني", "لينجويني", "سباجيتي"], answer: null },
  { num: 64, level: "متوسط", q: "إيه المكون الأساسي في شوربة البصل الفرنسية؟", options: ["البصل", "الجزر", "الكرنب", "البطاطس"], answer: null },
  { num: 65, level: "متوسط", q: "إيه اسم طريقة حفظ الطعام باستخدام الملح؟", options: ["التمليح", "التبخير", "التحميص", "السلق"], answer: null },
  { num: 66, level: "متوسط", q: "إيه المكون الأساسي في حلوى البانا كوتا؟", options: ["الكريمة", "الدقيق", "الأرز", "الخميرة"], answer: null },
  { num: 67, level: "متوسط", q: "إيه نوع الخل المستخدم غالباً في السوشي؟", options: ["خل الأرز", "خل التفاح فقط", "الخل البلسمي", "خل الشعير"], answer: null },
  { num: 68, level: "متوسط", q: "إيه اسم الطبق التركي المصنوع من عجين رقيق ومحشو غالباً بالجبن أو اللحم؟", options: ["البوريك", "التاكو", "النودلز", "الكريب"], answer: null },
  { num: 69, level: "متوسط", q: "إيه المكون الأساسي في الجيلي؟", options: ["الجيلاتين", "الدقيق", "الزبدة", "الخميرة"], answer: null },
  { num: 70, level: "متوسط", q: "إيه اسم طريقة طهي الطعام ببطء في سائل داخل وعاء مغلق؟", options: ["الطهي بالبريز", "القلي العميق", "الشوي المباشر", "التحمير السريع"], answer: null },

  // 🔥 ثالثاً: صعب (71–90)
  { num: 71, level: "صعب", q: "إيه اسم الصوص الفرنسي الأساسي المصنوع من مرقة بيضاء؟", options: ["إسبانيول", "فيلوتيه", "هولنديز", "بيستو"], answer: null },
  { num: 72, level: "صعب", q: "إيه درجة الحرارة التقريبية اللي بيبدأ عندها السكر في التحول للكراميل؟", options: ["100 درجة مئوية", "120 درجة مئوية", "160 درجة مئوية", "220 درجة مئوية"], answer: null },
  { num: 73, level: "صعب", q: "إيه اسم تقنية طهي الخضار بسرعة في ماء مغلي ثم تبريده في ماء مثلج؟", options: ["بلانشينج", "برايزينج", "فلَمبيه", "كونفيت"], answer: null },
  { num: 74, level: "صعب", q: "إيه نوع الفطر المستخدم تقليدياً في طبق بيف ويلينغتون؟", options: ["شيتاكي", "بورشيني", "فطر أبيض أو كستناء", "موريل فقط"], answer: null },
  { num: 75, level: "صعب", q: "إيه اسم الصوص المصنوع من صفار البيض والزبدة والليمون؟", options: ["بيرنيز", "هولنديز", "مارينارا", "روميسكو"], answer: null },
  { num: 76, level: "صعب", q: "إيه اسم خليط الخضار المقطع لمكعبات صغيرة ويستخدم كأساس للصلصات والشوربات الفرنسية؟", options: ["ميربوا", "راتاتوي", "كونفيت", "جريمولاتا"], answer: null },
  { num: 77, level: "صعب", q: "إيه نوع الجبن الإيطالي المستخدم تقليدياً في طبق كاربونارا؟", options: ["بيكورينو رومانو", "ريكوتا", "ماسكاربوني", "غورغونزولا"], answer: null },
  { num: 78, level: "صعب", q: "إيه اسم تقنية الطهي اللي بتستخدم دهون بدرجة حرارة منخفضة لطهي الطعام ببطء؟", options: ["كونفيت", "تمبورا", "سوتيه", "جراتان"], answer: null },
  { num: 79, level: "صعب", q: "إيه المادة المسؤولة عن تماسك الجيلاتين في الحلويات؟", options: ["البروتين", "النشا", "السكر", "الدهون"], answer: null },
  { num: 80, level: "صعب", q: "إيه اسم العجين الفرنسي المستخدم في صنع الإكلير والبروفيترول؟", options: ["بريزيه", "شو", "فيلو", "سابليه"], answer: null },
  { num: 81, level: "صعب", q: "إيه اسم التفاعل الكيميائي المسؤول عن تحمير سطح اللحوم والخبز؟", options: ["تفاعل ميلارد", "التخمير اللبني", "الأكسدة فقط", "التحلل المائي"], answer: null },
  { num: 82, level: "صعب", q: "إيه اسم الأداة المستخدمة لقياس درجة حرارة السكر أثناء صنع الحلوى؟", options: ["ميزان حرارة الحلويات", "ميزان المطبخ", "مقياس الرطوبة", "المؤقت"], answer: null },
  { num: 83, level: "صعب", q: "إيه اسم الصوص الإيطالي التقليدي المصنوع من الجوز أو الريحان أو مكونات مهروسة مع الزيت؟", options: ["بيستو", "ألفريدو", "كاتشب", "ترياكي"], answer: null },
  { num: 84, level: "صعب", q: "إيه نوع الأرز المستخدم تقليدياً في الباييلا الإسبانية؟", options: ["بومبا", "أربوريو", "بسمتي", "ياسمين"], answer: null },
  { num: 85, level: "صعب", q: "إيه اسم تقنية فصل الدهون عن السوائل بعد الطهي؟", options: ["إزالة الدهن", "الاستحلاب", "التخمير", "التبلور"], answer: null },
  { num: 86, level: "صعب", q: "إيه المكون الأساسي في صوص بيرنيز؟", options: ["الزبدة وصفار البيض والطرخون", "الطماطم والثوم", "اللبن والدقيق", "الصويا والزنجبيل"], answer: null },
  { num: 87, level: "صعب", q: "إيه اسم التقطيع الفرنسي للخضار إلى شرائح رفيعة وطويلة؟", options: ["برونواز", "جوليان", "ماكدونواز", "شيفوناد"], answer: null },
  { num: 88, level: "صعب", q: "إيه نوع الشوكولاتة اللي بيحتوي على نسبة عالية من زبدة الكاكاو ولا يحتوي عادةً على مواد الكاكاو الصلبة؟", options: ["الشوكولاتة الداكنة", "الشوكولاتة بالحليب", "الشوكولاتة البيضاء", "شوكولاتة التغطية الداكنة"], answer: null },
  { num: 89, level: "صعب", q: "إيه اسم الطبق الفرنسي المصنوع من الخضار المطهوة زي الباذنجان والكوسة والطماطم؟", options: ["راتاتوي", "كيش", "سوفليه", "كاسوليه"], answer: null },
  { num: 90, level: "صعب", q: "إيه اسم عملية تحويل النشا إلى سكريات أبسط بفعل الإنزيمات؟", options: ["الجلتنة", "التحلل السكري للنشا", "الكرملة", "الاستحلاب"], answer: null },

  // 👑 رابعاً: صعب جداً (91–100)
  { num: 91, level: "صعب جداً", q: "إيه اسم الصوص الفرنسي المعروف بأنه أحد الصوصات الأم الخمسة، وبيُصنع من مرقة بنية؟", options: ["فيلوتيه", "إسبانيول", "بشاميل", "هولنديز"], answer: null },
  { num: 92, level: "صعب جداً", q: "إيه اسم المركب المسؤول بشكل أساسي عن رائحة الفانيليا؟", options: ["الكابسيسين", "الفانيلين", "الليمونين", "الأليسين"], answer: null },
  { num: 93, level: "صعب جداً", q: "إيه اسم التقنية اللي بتُستخدم لتحويل السوائل إلى رغوة باستخدام مادة مثبتة؟", options: ["فوم", "كونفيت", "بلانشينج", "كراملة"], answer: null },
  { num: 94, level: "صعب جداً", q: "إيه اسم السكر الموجود طبيعياً في اللبن؟", options: ["الفركتوز", "اللاكتوز", "المالتوز", "السكروز"], answer: null },
  { num: 95, level: "صعب جداً", q: "إيه اسم البروتين الموجود في القمح والمسؤول عن مرونة العجين؟", options: ["الكازين", "الجلوتين", "الألبومين", "الكولاجين"], answer: null },
  { num: 96, level: "صعب جداً", q: "إيه اسم تقنية الطهي الفرنسية اللي بتعتمد على صب سائل كحولي على الطعام ثم إشعاله بشكل متحكم فيه؟", options: ["فلَمبيه", "سو فيد", "كونفيت", "سوتيه"], answer: null },
  { num: 97, level: "صعب جداً", q: "إيه اسم الإنزيم الموجود في الأناناس واللي بيساعد على تكسير البروتين؟", options: ["باباين", "بروميلين", "أميليز", "ليباز"], answer: null },
  { num: 98, level: "صعب جداً", q: "إيه اسم المرحلة اللي بيوصل فيها السكر لدرجة صلبة وهشة عند التبريد؟", options: ["مرحلة الكرة اللينة", "مرحلة الكرة الصلبة", "مرحلة الكراك الصلب", "مرحلة الخيط"], answer: null },
  { num: 99, level: "صعب جداً", q: "إيه اسم تقنية الطهي اللي بتستخدم حرارة الفرن مع كمية قليلة من السائل وغطاء محكم؟", options: ["برايزينج", "ديب فراي", "جريلينج", "بلانشينج"], answer: null },
  { num: 100, level: "صعب جداً", q: "إيه اسم المادة الطبيعية اللي بتساعد على تكوين الجل في المربى، وبتوجد في الفواكه؟", options: ["البكتين", "الجلوتين", "الكازين", "الكولاجين"], answer: null }
];

const QUESTIONS_DB = KITCHEN_QUESTIONS_100.map((item) => ({
  id: `kitchen-${item.num}`,
  category: "kitchen",
  catName: "👨‍🍳 الطبخ والمطبخ",
  level: item.level,
  q: `(${item.level}) ${item.q}`,
  options: item.options,
  answer: item.answer,
  points: item.level === "صعب جداً" ? 20 : 10,
  isHard: item.level === "صعب جداً"
}));

const PUNISHMENTS = [
  "👨‍🍳 قدّم وصفة أكلة غريبة من خيالك كأنك شيف في برنامج طبخ لمدة 30 ثانية!",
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