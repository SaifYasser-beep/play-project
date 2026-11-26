const FOOTBALL_QUESTIONS_100 = [
  // 🟢 أولاً: أسئلة سهلة (1–10)
  { num: 1, level: "سهل", q: "كم عدد اللاعبين في الفريق الواحد داخل الملعب؟", options: ["9", "10", "11", "12"], answer: null },
  { num: 2, level: "سهل", q: "ما لون البطاقة التي تعني الطرد؟", options: ["الأصفر", "الأحمر", "الأزرق", "الأخضر"], answer: null },
  { num: 3, level: "سهل", q: "كم دقيقة تستغرق مباراة كرة القدم في وقتها الأصلي؟", options: ["60", "70", "80", "90"], answer: null },
  { num: 4, level: "سهل", q: "من فاز بكأس العالم 2022؟", options: ["فرنسا", "البرازيل", "الأرجنتين", "ألمانيا"], answer: null },
  { num: 5, level: "سهل", q: "في أي دولة يلعب ريال مدريد؟", options: ["إيطاليا", "إسبانيا", "إنجلترا", "ألمانيا"], answer: null },
  { num: 6, level: "سهل", q: "كم نقطة يحصل عليها الفريق عند الفوز؟", options: ["نقطة", "نقطتان", "3 نقاط", "4 نقاط"], answer: null },
  { num: 7, level: "سهل", q: "من هو اللاعب الأرجنتيني الذي فاز بكأس العالم 2022؟", options: ["دي ماريا", "ميسي", "ديبالا", "أجويرو"], answer: null },
  { num: 8, level: "سهل", q: "ما اسم البطولة الأوروبية الأشهر للأندية؟", options: ["الدوري الأوروبي", "دوري أبطال أوروبا", "دوري الأمم", "كأس العالم للأندية"], answer: null },
  { num: 9, level: "سهل", q: "كم شوطاً في مباراة كرة القدم؟", options: ["شوط واحد", "شوطان", "ثلاثة أشواط", "أربعة أشواط"], answer: null },
  { num: 10, level: "سهل", q: "ما اسم اللاعب الذي يحرس المرمى؟", options: ["المدافع", "المهاجم", "حارس المرمى", "لاعب الوسط"], answer: null },

  // 🟡 ثانياً: أسئلة متوسطة (11–70)
  { num: 11, level: "متوسط", q: "كم مرة فازت البرازيل بكأس العالم؟", options: ["3 مرات", "4 مرات", "5 مرات", "6 مرات"], answer: null },
  { num: 12, level: "متوسط", q: "من فاز بدوري أبطال أوروبا 2023؟", options: ["ريال مدريد", "مانشستر سيتي", "إنتر ميلان", "بايرن ميونخ"], answer: null },
  { num: 13, level: "متوسط", q: "ما النادي المعروف بلقب البلوجرانا؟", options: ["ريال مدريد", "برشلونة", "أتلتيكو مدريد", "إشبيلية"], answer: null },
  { num: 14, level: "متوسط", q: "من أكثر لاعب فاز بالكرة الذهبية؟", options: ["كريستيانو رونالدو", "ميسي", "زيدان", "رونالدينيو"], answer: null },
  { num: 15, level: "متوسط", q: "في أي عام فازت مصر بآخر بطولة أمم أفريقيا؟", options: ["2006", "2008", "2010", "2012"], answer: null },
  { num: 16, level: "متوسط", q: "ما النادي الملقب بالشياطين الحمر؟", options: ["ليفربول", "مانشستر يونايتد", "أرسنال", "تشيلسي"], answer: null },
  { num: 17, level: "متوسط", q: "ما جنسية لوكا مودريتش؟", options: ["صربي", "كرواتي", "ألماني", "إسباني"], answer: null },
  { num: 18, level: "متوسط", q: "من فاز بكأس العالم 2018؟", options: ["كرواتيا", "ألمانيا", "فرنسا", "الأرجنتين"], answer: null },
  { num: 19, level: "متوسط", q: "ما النادي الذي يلعب له محمد صلاح؟", options: ["تشيلسي", "ليفربول", "مانشستر سيتي", "أرسنال"], answer: null },
  { num: 20, level: "متوسط", q: "من كان حارس مرمى إيطاليا في كأس العالم 2006؟", options: ["بوفون", "دوناروما", "ديدا", "كاسياس"], answer: null },
  { num: 21, level: "متوسط", q: "من خسر نهائي كأس العالم 2014؟", options: ["هولندا", "البرازيل", "الأرجنتين", "فرنسا"], answer: null },
  { num: 22, level: "متوسط", q: "كم منتخباً شارك في كأس العالم 2022؟", options: ["24", "28", "32", "36"], answer: null },
  { num: 23, level: "متوسط", q: "من مدرب إسبانيا في كأس العالم 2010؟", options: ["لويس إنريكي", "فيسنتي ديل بوسكي", "بيب جوارديولا", "لويس أراغونيس"], answer: null },
  { num: 24, level: "متوسط", q: "أين لعب رونالدو قبل انتقاله إلى ريال مدريد عام 2009؟", options: ["مانشستر يونايتد", "يوفنتوس", "سبورتنج لشبونة", "إنتر ميلان"], answer: null },
  { num: 25, level: "متوسط", q: "من فاز بدوري أبطال أوروبا 2022؟", options: ["ليفربول", "ريال مدريد", "تشيلسي", "مانشستر سيتي"], answer: null },
  { num: 26, level: "متوسط", q: "ما جنسية إيرلينغ هالاند؟", options: ["سويدي", "دنماركي", "نرويجي", "فنلندي"], answer: null },
  { num: 27, level: "متوسط", q: "ما المنتخب الملقب بالديوك؟", options: ["إيطاليا", "فرنسا", "البرتغال", "بلجيكا"], answer: null },
  { num: 28, level: "متوسط", q: "من هو الهداف التاريخي لكأس العالم؟", options: ["رونالدو البرازيلي", "ميسي", "ميروسلاف كلوزه", "بيليه"], answer: null },
  { num: 29, level: "متوسط", q: "ما النادي الملقب بالسيدة العجوز؟", options: ["ميلان", "يوفنتوس", "روما", "نابولي"], answer: null },
  { num: 30, level: "متوسط", q: "من فاز بكأس أمم أفريقيا 2021؟", options: ["مصر", "السنغال", "الجزائر", "الكاميرون"], answer: null },
  { num: 31, level: "متوسط", q: "أين أقيم كأس العالم 2010؟", options: ["البرازيل", "جنوب أفريقيا", "ألمانيا", "روسيا"], answer: null },
  { num: 32, level: "متوسط", q: "ما اسم ملعب برشلونة السابق الشهير؟", options: ["سان سيرو", "كامب نو", "ويمبلي", "أنفيلد"], answer: null },
  { num: 33, level: "متوسط", q: "من سجل هدف فوز إسبانيا في نهائي كأس العالم 2010؟", options: ["تشافي", "دافيد فيا", "أندريس إنييستا", "توريس"], answer: null },
  { num: 34, level: "متوسط", q: "ما جنسية كريم بنزيما؟", options: ["جزائري", "فرنسي", "مغربي", "تونسي"], answer: null },
  { num: 35, level: "متوسط", q: "من فاز بكأس العالم 2006؟", options: ["فرنسا", "ألمانيا", "إيطاليا", "البرازيل"], answer: null },
  { num: 36, level: "متوسط", q: "ما النادي الذي يلعب له هاري كين حالياً؟", options: ["توتنهام", "بايرن ميونخ", "ريال مدريد", "مانشستر يونايتد"], answer: null },
  { num: 37, level: "متوسط", q: "من مدرب مانشستر سيتي الذي حقق الثلاثية عام 2023؟", options: ["مورينيو", "جوارديولا", "كلوب", "أنشيلوتي"], answer: null },
  { num: 38, level: "متوسط", q: "كم مرة فازت ألمانيا بكأس العالم؟", options: ["مرتان", "3 مرات", "4 مرات", "5 مرات"], answer: null },
  { num: 39, level: "متوسط", q: "من فاز بكأس العالم 1998؟", options: ["البرازيل", "فرنسا", "إيطاليا", "الأرجنتين"], answer: null },
  { num: 40, level: "متوسط", q: "من اللاعب المصري الملقب بالماجيكو؟", options: ["محمد أبو تريكة", "محمد صلاح", "حسام حسن", "أحمد حسن"], answer: null },
  { num: 41, level: "متوسط", q: "ما اسم ملعب ليفربول؟", options: ["أولد ترافورد", "أنفيلد", "الإمارات", "ستامفورد بريدج"], answer: null },
  { num: 42, level: "متوسط", q: "من فاز بدوري أبطال أوروبا 2020؟", options: ["باريس سان جيرمان", "بايرن ميونخ", "برشلونة", "ليفربول"], answer: null },
  { num: 43, level: "متوسط", q: "ما جنسية ساديو ماني؟", options: ["مالي", "سنغالي", "نيجيري", "غاني"], answer: null },
  { num: 44, level: "متوسط", q: "من أول منتخب عربي وصل إلى نصف نهائي كأس العالم؟", options: ["مصر", "السعودية", "المغرب", "تونس"], answer: null },
  { num: 45, level: "متوسط", q: "من فاز بالكرة الذهبية 2018؟", options: ["ميسي", "رونالدو", "مودريتش", "صلاح"], answer: null },
  { num: 46, level: "متوسط", q: "ما النادي الملقب بالمدفعجية؟", options: ["أرسنال", "تشيلسي", "توتنهام", "إيفرتون"], answer: null },
  { num: 47, level: "متوسط", q: "من كان قائد الأرجنتين في كأس العالم 2022؟", options: ["دي ماريا", "ميسي", "أوتاميندي", "ديبالا"], answer: null },
  { num: 48, level: "متوسط", q: "من فاز بكأس أمم أفريقيا 2019؟", options: ["السنغال", "الجزائر", "مصر", "نيجيريا"], answer: null },
  { num: 49, level: "متوسط", q: "من سجل هدف اليد الشهير أمام إنجلترا في 1986؟", options: ["مارادونا", "بيليه", "باتيستوتا", "كانيجيا"], answer: null },
  { num: 50, level: "متوسط", q: "ما جنسية روبرت ليفاندوفسكي؟", options: ["ألماني", "بولندي", "تشيكي", "نمساوي"], answer: null },
  { num: 51, level: "متوسط", q: "من فاز بدوري أبطال أوروبا 2019؟", options: ["توتنهام", "ليفربول", "ريال مدريد", "برشلونة"], answer: null },
  { num: 52, level: "متوسط", q: "ما اسم ملعب مانشستر يونايتد؟", options: ["الاتحاد", "ويمبلي", "أولد ترافورد", "أنفيلد"], answer: null },
  { num: 53, level: "متوسط", q: "كم مرة فازت مصر بكأس أمم أفريقيا؟", options: ["5 مرات", "6 مرات", "7 مرات", "8 مرات"], answer: null },
  { num: 54, level: "متوسط", q: "من اللاعب الملقب بالظاهرة؟", options: ["رونالدينيو", "رونالدو نازاريو", "كاكا", "ريفالدو"], answer: null },
  { num: 55, level: "متوسط", q: "من خسر نهائي كأس العالم 2022؟", options: ["كرواتيا", "فرنسا", "المغرب", "البرازيل"], answer: null },
  { num: 56, level: "متوسط", q: "من الهداف التاريخي لنادي برشلونة؟", options: ["سواريز", "ميسي", "رونالدينيو", "نيمار"], answer: null },
  { num: 57, level: "متوسط", q: "ما جنسية كيفين دي بروين؟", options: ["هولندي", "بلجيكي", "فرنسي", "ألماني"], answer: null },
  { num: 58, level: "متوسط", q: "من فاز بكأس العالم 2014؟", options: ["الأرجنتين", "ألمانيا", "البرازيل", "هولندا"], answer: null },
  { num: 59, level: "متوسط", q: "ما البطولة التي تجمع أبطال القارات؟", options: ["كأس العالم للأندية", "الدوري الأوروبي", "دوري الأمم", "كأس السوبر الأوروبي"], answer: null },
  { num: 60, level: "متوسط", q: "من سجل أسرع هدف في تاريخ كأس العالم؟", options: ["هاكان شوكور", "رونالدو", "ميسي", "كلوزه"], answer: null },
  { num: 61, level: "متوسط", q: "ما النادي الذي لعب له زيدان قبل ريال مدريد؟", options: ["يوفنتوس", "ميلان", "إنتر ميلان", "روما"], answer: null },
  { num: 62, level: "متوسط", q: "من فاز بدوري أبطال أوروبا 2018؟", options: ["ليفربول", "ريال مدريد", "بايرن ميونخ", "يوفنتوس"], answer: null },
  { num: 63, level: "متوسط", q: "ما جنسية أشرف حكيمي؟", options: ["جزائري", "تونسي", "مغربي", "مصري"], answer: null },
  { num: 64, level: "متوسط", q: "من قاد ريال مدريد للفوز بثلاث بطولات دوري أبطال متتالية كمدرب؟", options: ["أنشيلوتي", "زيدان", "مورينيو", "ديل بوسكي"], answer: null },
  { num: 65, level: "متوسط", q: "من فاز بكأس العالم 2002؟", options: ["ألمانيا", "البرازيل", "إيطاليا", "فرنسا"], answer: null },
  { num: 66, level: "متوسط", q: "من سجل هدف ألمانيا في نهائي كأس العالم 2014؟", options: ["مولر", "كلوزه", "ماريو جوتزه", "أوزيل"], answer: null },
  { num: 67, level: "متوسط", q: "ما النادي الملقب بالروسونيري؟", options: ["إنتر ميلان", "ميلان", "روما", "لاتسيو"], answer: null },
  { num: 68, level: "متوسط", q: "من فاز بكأس أمم أفريقيا 2017؟", options: ["الكاميرون", "مصر", "غانا", "كوت ديفوار"], answer: null },
  { num: 69, level: "متوسط", q: "ما اسم ملعب بايرن ميونخ؟", options: ["سيجنال إيدونا بارك", "أليانز أرينا", "سان سيرو", "الأولمبي"], answer: null },
  { num: 70, level: "متوسط", q: "من هو الهداف التاريخي لمنتخب مصر؟", options: ["محمد صلاح", "حسام حسن", "أبو تريكة", "عمرو زكي"], answer: null },

  // 🔴 ثالثاً: أسئلة صعبة (71–90)
  { num: 71, level: "صعب", q: "من أول لاعب فاز بالكرة الذهبية ثلاث مرات؟", options: ["كرويف", "بلاتيني", "بيكنباور", "مارادونا"], answer: null },
  { num: 72, level: "صعب", q: "من أقصى البرازيل من كأس العالم 1982؟", options: ["إيطاليا", "ألمانيا", "الأرجنتين", "فرنسا"], answer: null },
  { num: 73, level: "صعب", q: "من سجل الهدف الذهبي في نهائي يورو 2000؟", options: ["تريزيجيه", "زيدان", "هنري", "فييرا"], answer: null },
  { num: 74, level: "صعب", q: "من فاز بأول نسخة من دوري أبطال أوروبا بالنظام الحديث عام 1993؟", options: ["ميلان", "مارسيليا", "برشلونة", "أياكس"], answer: null },
  { num: 75, level: "صعب", q: "ما أول منتخب أفريقي وصل إلى ربع نهائي كأس العالم؟", options: ["الكاميرون", "السنغال", "غانا", "المغرب"], answer: null },
  { num: 76, level: "صعب", q: "من سجل هاتريك في نهائي كأس العالم 1966؟", options: ["بيليه", "جيوف هيرست", "بوبي تشارلتون", "أوزيبيو"], answer: null },
  { num: 77, level: "صعب", q: "من أصغر لاعب سجل هدفاً في تاريخ كأس العالم؟", options: ["بيليه", "ميسي", "مبابي", "رونالدو"], answer: null },
  { num: 78, level: "صعب", q: "من فاز بأول بطولة أمم أوروبا عام 1960؟", options: ["ألمانيا", "الاتحاد السوفيتي", "إيطاليا", "إسبانيا"], answer: null },
  { num: 79, level: "صعب", q: "من مدرب بورتو الفائز بدوري أبطال أوروبا 2004؟", options: ["مورينيو", "فيرجسون", "أنشيلوتي", "فينجر"], answer: null },
  { num: 80, level: "صعب", q: "من خسر نهائي دوري أبطال أوروبا 2004 أمام بورتو؟", options: ["موناكو", "ميلان", "تشيلسي", "أرسنال"], answer: null },
  { num: 81, level: "صعب", q: "من اللاعب الوحيد الذي فاز بكأس العالم 3 مرات؟", options: ["مارادونا", "بيليه", "رونالدو", "كافو"], answer: null },
  { num: 82, level: "صعب", q: "من هزم الأرجنتين في افتتاح كأس العالم 1990؟", options: ["الكاميرون", "نيجيريا", "إيطاليا", "رومانيا"], answer: null },
  { num: 83, level: "صعب", q: "من سجل هدف مانشستر يونايتد الأول في نهائي دوري الأبطال 1999؟", options: ["شيرينغهام", "سولشاير", "بيكهام", "جيجز"], answer: null },
  { num: 84, level: "صعب", q: "من أول لاعب أفريقي فاز بالكرة الذهبية؟", options: ["صامويل إيتو", "جورج ويا", "ديدييه دروجبا", "يايا توريه"], answer: null },
  { num: 85, level: "صعب", q: "من فاز بكأس أوروبا خمس مرات متتالية من 1956 إلى 1960؟", options: ["بنفيكا", "ريال مدريد", "ميلان", "بايرن ميونخ"], answer: null },
  { num: 86, level: "صعب", q: "من هداف كأس العالم 2002؟", options: ["رونالدو", "ريفالدو", "كلوزه", "هنري"], answer: null },
  { num: 87, level: "صعب", q: "من فاز بكأس أمم أفريقيا 1996؟", options: ["تونس", "جنوب أفريقيا", "نيجيريا", "مصر"], answer: null },
  { num: 88, level: "صعب", q: "من سجل هدف ألمانيا في نهائي كأس العالم 2014؟", options: ["مولر", "ماريو جوتزه", "كلوزه", "شفاينشتايجر"], answer: null },
  { num: 89, level: "صعب", q: "ما أول دولة استضافت نسختين من كأس العالم؟", options: ["إيطاليا", "فرنسا", "المكسيك", "البرازيل"], answer: null },
  { num: 90, level: "صعب", q: "من فاز بجائزة أفضل لاعب في كأس العالم 2002؟", options: ["رونالدو", "أوليفر كان", "ريفالدو", "رونالدينيو"], answer: null },

  // ⚫ رابعاً: أسئلة صعبة جداً (91–100)
  { num: 91, level: "صعب جداً", q: "من أول لاعب سجل في خمس نسخ مختلفة من كأس العالم؟", options: ["ميسي", "كريستيانو رونالدو", "كلوزه", "بيليه"], answer: null },
  { num: 92, level: "صعب جداً", q: "ما المنتخب الذي خسر أكبر عدد من نهائيات كأس العالم؟", options: ["ألمانيا", "الأرجنتين", "البرازيل", "إيطاليا"], answer: null },
  { num: 93, level: "صعب جداً", q: "من سجل أكبر عدد من الأهداف في نسخة واحدة من كأس العالم؟", options: ["فونتين", "رونالدو", "كلوزه", "مولر"], answer: null },
  { num: 94, level: "صعب جداً", q: "من فاز بأول نسخة من كأس العالم للأندية عام 2000؟", options: ["ريال مدريد", "كورينثيانز", "مانشستر يونايتد", "فاسكو دا جاما"], answer: null },
  { num: 95, level: "صعب جداً", q: "من هو الحارس الوحيد الذي فاز بالكرة الذهبية؟", options: ["بوفون", "ياشين", "كان", "كاسياس"], answer: null },
  { num: 96, level: "صعب جداً", q: "من المنتخب الذي فاز بكأس العالم 2006؟", options: ["فرنسا", "إيطاليا", "ألمانيا", "البرازيل"], answer: null },
  { num: 97, level: "صعب جداً", q: "من سجل أسرع هاتريك في تاريخ الدوري الإنجليزي الممتاز؟", options: ["محمد صلاح", "ساديو ماني", "هاري كين", "آلان شيرر"], answer: null },
  { num: 98, level: "صعب جداً", q: "من فاز بكأس أوروبا عام 1986؟", options: ["برشلونة", "ستيوا بوخارست", "ليفربول", "بايرن ميونخ"], answer: null },
  { num: 99, level: "صعب جداً", q: "من أول لاعب عربي سجل في نهائي دوري أبطال أوروبا؟", options: ["رابح ماجر", "محمد صلاح", "أشرف حكيمي", "رياض محرز"], answer: null },
  { num: 100, level: "صعب جداً", q: "ما المنتخب الذي فاز بكوبا أمريكا 3 مرات متتالية أعوام 1945 و1946 و1947؟", options: ["البرازيل", "الأرجنتين", "أوروجواي", "تشيلي"], answer: null }
];

const QUESTIONS_DB = FOOTBALL_QUESTIONS_100.map((item) => ({
  id: `football-${item.num}`,
  category: "football",
  catName: "⚽ كرة القدم",
  level: item.level,
  q: `(${item.level}) ${item.q}`,
  options: item.options,
  answer: item.answer,
  points: item.level === "صعب جداً" ? 20 : 10,
  isHard: item.level === "صعب جداً"
}));

const PUNISHMENTS = [
  "🎙️ علّق على هدف خيالي بصوت معلق كورة حماسي لمدة 30 ثانية بدون توقف!",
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