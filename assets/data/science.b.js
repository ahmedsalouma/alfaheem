/* Science · Grade 6 primary · first term 2026/2027 · chapters 5 to 10.
   Lessons and chapter quizzes for the structure in science.js. The scope and terms follow the new
   Science book; every explanation, activity write-up and question here is written for this demo.
   Format: CONTENT-FORMAT.md */

G6.lessons('science', [
  // ───────────────────────────── Chapter 5 · Photosynthesis ─────────────────────────────
  {
    id: 'u5l1', no: '1',
    title: { en: 'Sunlight and Starch', ar: 'ضوء الشمس والنشا' },
    minutes: 15, ready: true,
    objectives: [
      { en: 'Explain how green plants make their food by photosynthesis', ar: 'أوضّح كيف تصنع النباتات الخضراء غذاءها بعملية البناء الضوئي' },
      { en: 'Name what a plant needs to make food and what it produces', ar: 'أذكر ما يحتاجه النبات لصنع غذائه وما ينتجه' },
      { en: 'Use the iodine test to show that a leaf needs light to make starch', ar: 'أستخدم اختبار اليود لأبيّن أن الورقة تحتاج إلى الضوء لتكوين النشا' },
    ],
    vocab: [
      { en: 'photosynthesis', ar: 'البناء الضوئي' },
      { en: 'starch', ar: 'النشا' },
      { en: 'iodine solution', ar: 'محلول اليود' },
      { en: 'carbon dioxide', ar: 'ثاني أكسيد الكربون' },
      { en: 'oxygen', ar: 'الأكسجين' },
    ],
    slides: [
      { type: 'concept', title: { en: 'Plants make their own food', ar: 'النبات يصنع غذاءه بنفسه' },
        text: { en: 'You eat to get food. A green plant does not eat. It makes its food inside its leaves.', ar: 'أنت تأكل لتحصل على الغذاء. أما النبات الأخضر فلا يأكل، بل يصنع غذاءه داخل أوراقه.' },
        icon: 'assets/icons/science/b-seedling.svg',
        points: [
          { h: { en: 'Light', ar: 'الضوء' }, t: { en: 'The leaves absorb sunlight.', ar: 'تمتص الأوراق ضوء الشمس.' } },
          { h: { en: 'Water', ar: 'الماء' }, t: { en: 'The roots absorb water from the soil.', ar: 'تمتص الجذور الماء من التربة.' } },
          { h: { en: 'Carbon dioxide', ar: 'ثاني أكسيد الكربون' }, t: { en: 'This gas enters the leaves from the air.', ar: 'يدخل هذا الغاز إلى الأوراق من الهواء.' } },
        ],
        note: { en: 'Photosynthesis is the process in which green plants use light to make food in their leaves.', ar: 'البناء الضوئي هو العملية التي تستخدم فيها النباتات الخضراء الضوء لصنع الغذاء في أوراقها.' } },

      { type: 'diagram', title: { en: 'Photosynthesis in one picture', ar: 'البناء الضوئي في صورة واحدة' },
        text: { en: 'Tap each number to see what goes in and what comes out.', ar: 'اضغط على كل رقم لترى ما يدخل إلى النبات وما يخرج منه.' },
        image: 'media/science/b/photosynthesis.svg',
        spots: [
          { x: 13, y: 17, h: { en: 'Sunlight', ar: 'ضوء الشمس' }, t: { en: 'Light gives the energy that the leaf needs to make food.', ar: 'يعطي الضوء الطاقة التي تحتاجها الورقة لصنع الغذاء.' } },
          { x: 90, y: 33, h: { en: 'Carbon dioxide in', ar: 'دخول ثاني أكسيد الكربون' }, t: { en: 'Carbon dioxide (CO2) from the air enters the leaf.', ar: 'يدخل ثاني أكسيد الكربون (CO2) من الهواء إلى الورقة.' } },
          { x: 52, y: 84, h: { en: 'Water in', ar: 'دخول الماء' }, t: { en: 'The roots absorb water (H2O) from the soil. It travels up to the leaves.', ar: 'تمتص الجذور الماء (H2O) من التربة، فيصعد إلى الأوراق.' } },
          { x: 59, y: 42, h: { en: 'Green leaf', ar: 'الورقة الخضراء' }, t: { en: 'The green leaf is the food factory of the plant.', ar: 'الورقة الخضراء هي مصنع الغذاء في النبات.' } },
          { x: 88, y: 13, h: { en: 'Oxygen out', ar: 'خروج الأكسجين' }, t: { en: 'The plant releases oxygen (O2) into the air.', ar: 'يطلق النبات الأكسجين (O2) إلى الهواء.' } },
          { x: 84, y: 64, h: { en: 'Starch store', ar: 'مخزن النشا' }, t: { en: 'The leaf makes sugar. The sugar is stored as starch (the white grains).', ar: 'تصنع الورقة السكر، ويُخزَّن السكر في صورة نشا (الحبيبات البيضاء).' } },
        ] },

      { type: 'sort', title: { en: 'Needs or produces?', ar: 'يحتاجه أم ينتجه؟' },
        text: { en: 'Put each one where it belongs in photosynthesis.', ar: 'ضع كل واحد في مكانه في عملية البناء الضوئي.' },
        groups: [ { en: 'The plant needs it', ar: 'يحتاجه النبات' }, { en: 'The plant produces it', ar: 'ينتجه النبات' } ],
        items: [
          { t: { en: 'sunlight', ar: 'ضوء الشمس' }, g: 0 },
          { t: { en: 'water', ar: 'الماء' }, g: 0 },
          { t: { en: 'carbon dioxide', ar: 'ثاني أكسيد الكربون' }, g: 0 },
          { t: { en: 'oxygen', ar: 'الأكسجين' }, g: 1 },
          { t: { en: 'sugar, stored as starch', ar: 'السكر الذي يُخزَّن في صورة نشا' }, g: 1 },
        ],
        explain: { en: 'Light, water and carbon dioxide go in. Sugar (stored as starch) and oxygen come out.', ar: 'الضوء والماء وثاني أكسيد الكربون تدخل، والسكر (المخزّن في صورة نشا) والأكسجين يخرجان.' } },

      { type: 'reveal', title: { en: 'Four tools for a starch test', ar: 'أربع أدوات لاختبار النشا' },
        text: { en: 'Tap each card to see why we use it.', ar: 'اضغط على كل بطاقة لتعرف سبب استخدامها.' },
        cards: [
          { h: { en: 'Aluminium foil', ar: 'ورق الألومنيوم' }, t: { en: 'It blocks the light from part of a leaf.', ar: 'يحجب الضوء عن جزء من الورقة.' }, icon: 'assets/icons/science/b-sun.svg' },
          { h: { en: 'Hot water', ar: 'الماء الساخن' }, t: { en: 'About 80 °C. It makes the leaf soft.', ar: 'حوالي 80 °س، ويجعل الورقة طرية.' }, icon: 'assets/icons/science/b-droplet.svg' },
          { h: { en: 'Ethanol', ar: 'الإيثانول' }, t: { en: 'It removes the green colour, so we can see the colour change clearly.', ar: 'يزيل اللون الأخضر حتى نرى تغيّر اللون بوضوح.' }, icon: 'assets/icons/science/b-test-tube.svg' },
          { h: { en: 'Iodine solution', ar: 'محلول اليود' }, t: { en: 'A brown liquid. It turns blue-black when there is starch.', ar: 'سائل بني اللون، يتحول إلى اللون الأزرق الداكن عند وجود النشا.' }, icon: 'assets/icons/science/b-magnifier.svg' },
        ] },

      { type: 'example', title: { en: 'Activity: does a leaf need light to make starch?', ar: 'نشاط: هل تحتاج الورقة إلى الضوء لتكوين النشا؟' },
        problem: { en: 'Find out if a leaf can make starch without light.', ar: 'اكتشف هل تستطيع الورقة تكوين النشا بدون ضوء.' },
        steps: [
          { en: 'Cover part of one leaf on both sides with aluminium foil. Leave the plant in the sun for a day or two.', ar: 'غطِّ جزءًا من إحدى الأوراق من الجهتين بورق الألومنيوم، واترك النبات في الشمس يومًا أو يومين.' },
          { en: 'Pick the covered leaf and a leaf that was in the light. Put them in hot water (about 80 °C) for a few minutes.', ar: 'اقطف الورقة المغطاة وورقة كانت في الضوء، وضعهما في ماء ساخن (حوالي 80 °س) بضع دقائق.' },
          { en: 'Put each leaf in a tube of ethanol and stand the tube in the hot water until the green colour comes out.', ar: 'ضع كل ورقة في أنبوبة بها إيثانول، وضع الأنبوبة في الماء الساخن حتى يخرج اللون الأخضر.' },
          { en: 'Rinse the leaves in warm water and spread them in two dishes.', ar: 'اغسل الورقتين بماء دافئ وافردهما في طبقين.' },
          { en: 'Add drops of dilute iodine solution to each leaf. Compare the colours.', ar: 'أضف قطرات من محلول اليود المخفف على كل ورقة، وقارن بين اللونين.' },
        ],
        answer: { en: 'The leaf from the light turns blue-black: it has starch. The covered part stays brown: no light, no starch.', ar: 'الورقة التي كانت في الضوء تتلون بالأزرق الداكن لوجود النشا، أما الجزء المغطى فيبقى بنيًا: لا ضوء، فلا نشا.' },
        tip: { en: 'Safety: ethanol catches fire easily. Never heat it over a flame; warm it only in hot water. Let an adult handle the hot water.', ar: 'الأمان: الإيثانول سريع الاشتعال. لا تسخّنه على اللهب أبدًا، بل في الماء الساخن فقط، ودع شخصًا بالغًا يتعامل مع الماء الساخن.' } },

      { type: 'diagram', title: { en: 'The results', ar: 'النتائج' },
        image: 'media/science/b/leaf-starch-test.svg',
        spots: [
          { x: 19, y: 54, h: { en: 'Foil strip', ar: 'شريط الألومنيوم' }, t: { en: 'No light reaches this part of the leaf.', ar: 'لا يصل الضوء إلى هذا الجزء من الورقة.' } },
          { x: 56, y: 25, h: { en: 'Iodine drops', ar: 'قطرات اليود' }, t: { en: 'Dilute iodine solution is dropped on the pale leaf.', ar: 'تُسقط قطرات من محلول اليود المخفف على الورقة الباهتة.' } },
          { x: 56, y: 66, h: { en: 'Pale leaf', ar: 'ورقة باهتة' }, t: { en: 'Ethanol removed the green colour.', ar: 'أزال الإيثانول اللون الأخضر.' } },
          { x: 79, y: 57, h: { en: 'Blue-black part', ar: 'جزء أزرق داكن' }, t: { en: 'This part was in the light, so it made starch.', ar: 'كان هذا الجزء في الضوء، فكوّن النشا.' } },
          { x: 88, y: 50, h: { en: 'Brown part', ar: 'جزء بني' }, t: { en: 'This part was under the foil. No starch, so the iodine stays brown.', ar: 'كان هذا الجزء تحت ورق الألومنيوم، فلا يوجد نشا ويبقى اليود بنيًا.' } },
        ] },

      { type: 'mcq', title: { en: 'Check', ar: 'تحقَّق' },
        question: { en: 'A leaf was in the sunlight all day. What colour does iodine solution turn on it?', ar: 'ورقة كانت في ضوء الشمس طوال اليوم. إلى أي لون يتحول محلول اليود عليها؟' },
        options: [ { en: 'Brown', ar: 'البني' }, { en: 'Blue-black', ar: 'الأزرق الداكن' }, { en: 'Red', ar: 'الأحمر' }, { en: 'Green', ar: 'الأخضر' } ], answer: 1,
        explain: { en: 'The leaf made starch in the light. Iodine turns blue-black with starch.', ar: 'كوّنت الورقة النشا في الضوء، ومحلول اليود يتحول إلى الأزرق الداكن مع النشا.' } },

      { type: 'truefalse', title: { en: 'True or false?', ar: 'صواب أم خطأ؟' },
        statements: [
          { s: { en: 'Plants take in oxygen from the air to make their food.', ar: 'يأخذ النبات الأكسجين من الهواء ليصنع غذاءه.' }, answer: false,
            explain: { en: 'Plants take in carbon dioxide to make food. They release oxygen.', ar: 'يأخذ النبات ثاني أكسيد الكربون ليصنع غذاءه، ويطلق الأكسجين.' } },
          { s: { en: 'The sugar a leaf makes is stored as starch.', ar: 'السكر الذي تصنعه الورقة يُخزَّن في صورة نشا.' }, answer: true,
            explain: { en: 'That is why we test leaves for starch.', ar: 'لهذا نختبر وجود النشا في الأوراق.' } },
          { s: { en: 'We put the leaf in ethanol to remove its green colour.', ar: 'نضع الورقة في الإيثانول لإزالة لونها الأخضر.' }, answer: true,
            explain: { en: 'Without the green colour, the iodine colour is easy to see.', ar: 'بعد زوال اللون الأخضر يسهل رؤية لون اليود.' } },
          { s: { en: 'A plant kept in the dark can still make a lot of starch.', ar: 'النبات الموضوع في الظلام يستطيع تكوين كمية كبيرة من النشا.' }, answer: false,
            explain: { en: 'Without light there is no photosynthesis, so no new starch.', ar: 'بدون ضوء لا يحدث بناء ضوئي، فلا يتكوّن نشا جديد.' } },
        ] },

      { type: 'input', title: { en: 'Type the answer', ar: 'اكتب الإجابة' },
        question: { en: 'Which gas does a green plant release into the air during photosynthesis?', ar: 'ما الغاز الذي يطلقه النبات الأخضر في الهواء أثناء البناء الضوئي؟' },
        answer: 'oxygen', accept: [ 'oxygen', 'oxygen gas', 'O2', 'الأكسجين', 'أكسجين', 'الاكسجين', 'اكسجين', 'غاز الأكسجين' ],
        explain: { en: 'Plants take in carbon dioxide and release oxygen.', ar: 'يأخذ النبات ثاني أكسيد الكربون ويطلق الأكسجين.' } },
    ],
    recap: [
      { en: 'Photosynthesis: green plants use light, water and carbon dioxide to make food.', ar: 'البناء الضوئي: تستخدم النباتات الخضراء الضوء والماء وثاني أكسيد الكربون لصنع الغذاء.' },
      { en: 'The plant makes sugar, stored as starch, and releases oxygen.', ar: 'يصنع النبات السكر ويخزّنه في صورة نشا، ويطلق الأكسجين.' },
      { en: 'Iodine turns blue-black with starch. A leaf kept from light has no starch.', ar: 'يتحول اليود إلى الأزرق الداكن مع النشا، والورقة المحجوبة عن الضوء لا تحتوي على نشا.' },
    ],
  },

  {
    id: 'u5l2', no: '2',
    title: { en: 'Gas Exchange', ar: 'تبادل الغازات' },
    minutes: 12, ready: true,
    objectives: [
      { en: 'Explain gas exchange between a plant and the air', ar: 'أوضّح تبادل الغازات بين النبات والهواء' },
      { en: 'Compare what a plant does with gases in the day and at night', ar: 'أقارن بين تبادل الغازات في النبات أثناء النهار وأثناء الليل' },
      { en: 'Describe an experiment that shows a plant takes in carbon dioxide and gives out oxygen', ar: 'أصف تجربة تبيّن أن النبات يأخذ ثاني أكسيد الكربون ويطلق الأكسجين' },
    ],
    vocab: [
      { en: 'gas exchange', ar: 'تبادل الغازات' },
      { en: 'respiration', ar: 'التنفس' },
      { en: 'photosynthesis', ar: 'البناء الضوئي' },
      { en: 'gas detector tube', ar: 'أنبوبة الكشف عن الغاز' },
    ],
    slides: [
      { type: 'concept', title: { en: 'Plants need air too', ar: 'النبات يحتاج إلى الهواء أيضًا' },
        icon: 'assets/icons/science/b-leaf.svg',
        points: [
          { h: { en: 'Photosynthesis', ar: 'البناء الضوئي' }, t: { en: 'In light, the plant takes in carbon dioxide and releases oxygen.', ar: 'في الضوء يأخذ النبات ثاني أكسيد الكربون ويطلق الأكسجين.' } },
          { h: { en: 'Respiration', ar: 'التنفس' }, t: { en: 'Like you, a plant uses oxygen to get energy from its food and releases carbon dioxide. It breathes day and night.', ar: 'مثلك تمامًا، يستخدم النبات الأكسجين ليحصل على الطاقة من غذائه ويطلق ثاني أكسيد الكربون، وهو يتنفس ليلًا ونهارًا.' } },
          { h: { en: 'Gas exchange', ar: 'تبادل الغازات' }, t: { en: 'Taking one gas in from the air and giving another gas out.', ar: 'أخذ غاز من الهواء وإطلاق غاز آخر إليه.' } },
        ],
        note: { en: 'A plant needs air for two reasons: to make food and to breathe.', ar: 'يحتاج النبات إلى الهواء لسببين: لصنع الغذاء وللتنفس.' } },

      { type: 'diagram', title: { en: 'Day and night', ar: 'النهار والليل' },
        text: { en: 'Thick arrows mean a lot of gas. Thin arrows mean a little.', ar: 'الأسهم السميكة تعني كمية كبيرة من الغاز، والأسهم الرفيعة تعني كمية قليلة.' },
        image: 'media/science/b/day-night.svg',
        spots: [
          { x: 9, y: 16, h: { en: 'Daytime', ar: 'أثناء النهار' }, t: { en: 'Photosynthesis and respiration both happen. Photosynthesis is faster.', ar: 'يحدث البناء الضوئي والتنفس معًا، لكن البناء الضوئي أسرع.' } },
          { x: 43, y: 38, h: { en: 'Day: CO2 in', ar: 'النهار: دخول CO2' }, t: { en: 'The plant takes in a lot of carbon dioxide.', ar: 'يأخذ النبات كمية كبيرة من ثاني أكسيد الكربون.' } },
          { x: 9, y: 59, h: { en: 'Day: O2 out', ar: 'النهار: خروج O2' }, t: { en: 'The plant releases more oxygen than it uses.', ar: 'يطلق النبات أكسجينًا أكثر مما يستهلك.' } },
          { x: 91, y: 16, h: { en: 'Night', ar: 'أثناء الليل' }, t: { en: 'No light, so photosynthesis stops. Respiration goes on.', ar: 'لا يوجد ضوء فيتوقف البناء الضوئي، ويستمر التنفس.' } },
          { x: 94, y: 46, h: { en: 'Night: O2 in', ar: 'الليل: دخول O2' }, t: { en: 'The plant takes in oxygen to breathe.', ar: 'يأخذ النبات الأكسجين ليتنفس.' } },
          { x: 58, y: 61, h: { en: 'Night: CO2 out', ar: 'الليل: خروج CO2' }, t: { en: 'The plant releases carbon dioxide.', ar: 'يطلق النبات ثاني أكسيد الكربون.' } },
        ] },

      { type: 'table', title: { en: 'Day or night?', ar: 'نهارًا أم ليلًا؟' },
        head: [ '', { en: 'Day (light)', ar: 'النهار (يوجد ضوء)' }, { en: 'Night (no light)', ar: 'الليل (لا يوجد ضوء)' } ],
        rows: [
          [ { en: 'Photosynthesis', ar: 'البناء الضوئي' }, { en: 'Yes, and it is fast', ar: 'يحدث بسرعة' }, { en: 'Stops', ar: 'يتوقف' } ],
          [ { en: 'Respiration', ar: 'التنفس' }, { en: 'Yes', ar: 'يحدث' }, { en: 'Yes', ar: 'يحدث' } ],
          [ { en: 'Gas taken in most', ar: 'الغاز الذي يأخذه أكثر' }, { en: 'Carbon dioxide', ar: 'ثاني أكسيد الكربون' }, { en: 'Oxygen', ar: 'الأكسجين' } ],
          [ { en: 'Gas given out most', ar: 'الغاز الذي يطلقه أكثر' }, { en: 'Oxygen', ar: 'الأكسجين' }, { en: 'Carbon dioxide', ar: 'ثاني أكسيد الكربون' } ],
        ],
        note: { en: 'In the day, gas exchange in plants is the opposite of respiration.', ar: 'أثناء النهار يكون تبادل الغازات في النبات عكس ما يحدث في التنفس.' } },

      { type: 'example', title: { en: 'Activity: the plant in a bag', ar: 'نشاط: نبات داخل كيس' },
        problem: { en: 'Which gas does a plant use, and which gas does it give out, in sunlight?', ar: 'ما الغاز الذي يستخدمه النبات، وما الغاز الذي يطلقه في ضوء الشمس؟' },
        steps: [
          { en: 'On a sunny day, put a clear plastic bag over a potted plant. Blow into the bag through a straw, then tie it with a twist tie.', ar: 'في يوم مشمس، ضع كيسًا بلاستيكيًا شفافًا فوق نبات في أصيص، وانفخ في الكيس بماصة ثم اربطه بسلك ربط.' },
          { en: 'Make a small hole. Use one gas detector tube for oxygen and one for carbon dioxide to measure each gas in the bag.', ar: 'اصنع ثقبًا صغيرًا، واستخدم أنبوبة كشف للأكسجين وأخرى لثاني أكسيد الكربون لقياس كل غاز في الكيس.' },
          { en: 'Leave the plant in the bag in the sunlight for one hour.', ar: 'اترك النبات داخل الكيس في ضوء الشمس ساعة واحدة.' },
          { en: 'Measure the two gases again and compare.', ar: 'قِس الغازين مرة أخرى وقارن.' },
        ],
        answer: { en: 'Your breath added carbon dioxide. After one hour in the sun, carbon dioxide went down and oxygen went up: the plant took in CO2 and gave out O2.', ar: 'أضاف نَفَسك ثاني أكسيد الكربون. بعد ساعة في الشمس قلّ ثاني أكسيد الكربون وزاد الأكسجين: أخذ النبات CO2 وأطلق O2.' },
        tip: { en: 'Safety: a plastic bag is only for the plant. Never put one over a person\'s head.', ar: 'الأمان: الكيس البلاستيكي للنبات فقط. لا تضعه أبدًا على رأس أي شخص.' } },

      { type: 'order', title: { en: 'Put the steps in order', ar: 'رتّب الخطوات' },
        text: { en: 'The plant-in-a-bag activity, from first to last.', ar: 'نشاط النبات داخل الكيس، من الأول إلى الأخير.' },
        items: [
          { en: 'Cover the plant with a clear bag and blow into it', ar: 'غطِّ النبات بكيس شفاف وانفخ فيه' },
          { en: 'Tie the bag', ar: 'اربط الكيس' },
          { en: 'Measure the oxygen and carbon dioxide', ar: 'قِس الأكسجين وثاني أكسيد الكربون' },
          { en: 'Leave it in the sunlight for one hour', ar: 'اتركه في ضوء الشمس ساعة' },
          { en: 'Measure the two gases again', ar: 'قِس الغازين مرة أخرى' },
        ],
        explain: { en: 'Measure first, wait in the sun, then measure again to see the change.', ar: 'نقيس أولًا، ثم ننتظر في الشمس، ثم نقيس مرة أخرى لنرى التغيّر.' } },

      { type: 'mcq', title: { en: 'Check', ar: 'تحقَّق' },
        question: { en: 'Why did we blow into the bag at the start?', ar: 'لماذا نفخنا في الكيس في بداية النشاط؟' },
        options: [
          { en: 'To add carbon dioxide from our breath', ar: 'لإضافة ثاني أكسيد الكربون من هواء الزفير' },
          { en: 'To give the plant water', ar: 'لإعطاء النبات الماء' },
          { en: 'To cool the plant', ar: 'لتبريد النبات' },
          { en: 'To add more light', ar: 'لإضافة مزيد من الضوء' },
        ], answer: 0,
        explain: { en: 'Breathed-out air has more carbon dioxide. Then we can see the plant use it.', ar: 'هواء الزفير يحتوي على كمية أكبر من ثاني أكسيد الكربون، فنستطيع أن نرى النبات يستخدمه.' } },

      { type: 'truefalse', title: { en: 'True or false?', ar: 'صواب أم خطأ؟' },
        statements: [
          { s: { en: 'Plants breathe only at night.', ar: 'يتنفس النبات أثناء الليل فقط.' }, answer: false,
            explain: { en: 'Plants breathe all the time, day and night.', ar: 'يتنفس النبات طوال الوقت، ليلًا ونهارًا.' } },
          { s: { en: 'At night, photosynthesis stops.', ar: 'أثناء الليل يتوقف البناء الضوئي.' }, answer: true,
            explain: { en: 'Photosynthesis needs light.', ar: 'البناء الضوئي يحتاج إلى الضوء.' } },
          { s: { en: 'In daylight, a plant gives out more oxygen than it uses.', ar: 'في ضوء النهار يطلق النبات أكسجينًا أكثر مما يستهلك.' }, answer: true,
            explain: { en: 'In light, photosynthesis is faster than respiration.', ar: 'في الضوء يكون البناء الضوئي أسرع من التنفس.' } },
        ] },

      { type: 'blanks', title: { en: 'Fill the gaps', ar: 'أكمل الفراغات' },
        text: { en: 'Use the words in the box.', ar: 'استخدم الكلمات الموجودة في الصندوق.' },
        sentence: {
          en: 'In daylight, a plant takes in [[carbon dioxide]] and gives out [[oxygen]].\nAt night, [[photosynthesis]] stops, but [[respiration]] goes on.',
          ar: 'في ضوء النهار يأخذ النبات [[ثاني أكسيد الكربون]] ويطلق [[الأكسجين]].\nأثناء الليل يتوقف [[البناء الضوئي]] لكن يستمر [[التنفس]].',
        },
        bank: [
          { en: 'carbon dioxide', ar: 'ثاني أكسيد الكربون' }, { en: 'oxygen', ar: 'الأكسجين' },
          { en: 'photosynthesis', ar: 'البناء الضوئي' }, { en: 'respiration', ar: 'التنفس' }, { en: 'nitrogen', ar: 'النيتروجين' },
        ],
        explain: { en: 'Photosynthesis needs light; respiration never stops.', ar: 'البناء الضوئي يحتاج إلى الضوء، أما التنفس فلا يتوقف.' } },
    ],
    recap: [
      { en: 'Gas exchange: a plant takes in one gas and gives out another.', ar: 'تبادل الغازات: يأخذ النبات غازًا ويطلق غازًا آخر.' },
      { en: 'Day: more CO2 in and O2 out (photosynthesis is faster).', ar: 'النهار: يدخل CO2 ويخرج O2 بكمية أكبر (البناء الضوئي أسرع).' },
      { en: 'Night: photosynthesis stops; the plant only breathes (O2 in, CO2 out).', ar: 'الليل: يتوقف البناء الضوئي ويتنفس النبات فقط (يدخل O2 ويخرج CO2).' },
    ],
  },

  // ───────────────────────────── Chapter 6 · Transportation of Water in Plants ─────────────────────────────
  {
    id: 'u6l1', no: '1',
    title: { en: 'Transpiration', ar: 'النتح' },
    minutes: 12, ready: true,
    objectives: [
      { en: 'Explain what transpiration is', ar: 'أوضّح المقصود بالنتح' },
      { en: 'Describe the role of stomata in transpiration', ar: 'أصف دور الثغور في عملية النتح' },
      { en: 'Use an experiment to show that leaves give out water vapour', ar: 'أستخدم تجربة لأبيّن أن الأوراق تطلق بخار الماء' },
    ],
    vocab: [
      { en: 'transpiration', ar: 'النتح' },
      { en: 'stomata', ar: 'الثغور' },
      { en: 'water vapour', ar: 'بخار الماء' },
      { en: 'excess water', ar: 'الماء الزائد' },
    ],
    slides: [
      { type: 'concept', title: { en: 'Where does the extra water go?', ar: 'أين يذهب الماء الزائد؟' },
        icon: 'assets/icons/science/b-droplet.svg',
        points: [
          { h: { en: 'A lot in', ar: 'يدخل كثير' }, t: { en: 'The roots absorb a lot of water from the soil.', ar: 'تمتص الجذور كمية كبيرة من الماء من التربة.' } },
          { h: { en: 'A little used', ar: 'يُستخدم قليل' }, t: { en: 'The plant uses only a small part of it in photosynthesis.', ar: 'يستخدم النبات جزءًا صغيرًا منه فقط في البناء الضوئي.' } },
          { h: { en: 'The rest goes out', ar: 'الباقي يخرج' }, t: { en: 'The extra water leaves the leaves as water vapour.', ar: 'يخرج الماء الزائد من الأوراق في صورة بخار ماء.' } },
        ],
        note: { en: 'Transpiration is the process in which a plant loses water as vapour to the air.', ar: 'النتح هو العملية التي يفقد فيها النبات الماء في صورة بخار إلى الهواء.' } },

      { type: 'concept', title: { en: 'Stomata: tiny doors in a leaf', ar: 'الثغور: أبواب صغيرة في الورقة' },
        text: { en: 'This is one stoma on a tomato leaf, seen with an electron microscope (colour added).', ar: 'هذا ثغر واحد على ورقة طماطم كما يظهر بالمجهر الإلكتروني (اللون مضاف).' },
        image: 'media/science/b/stomata.webp',
        points: [
          { h: { en: 'Tiny pores', ar: 'فتحات دقيقة' }, t: { en: 'Stomata are very small openings in the leaf.', ar: 'الثغور فتحات صغيرة جدًا في الورقة.' } },
          { h: { en: 'Mostly underneath', ar: 'معظمها في السطح السفلي' }, t: { en: 'Most stomata are on the lower surface of the leaf.', ar: 'توجد معظم الثغور في السطح السفلي للورقة.' } },
          { h: { en: 'Exits for water vapour', ar: 'مخارج لبخار الماء' }, t: { en: 'Water vapour leaves through them. Carbon dioxide and oxygen pass through them too.', ar: 'يخرج منها بخار الماء، ويمر منها أيضًا ثاني أكسيد الكربون والأكسجين.' } },
          { h: { en: 'Open and close', ar: 'تُفتح وتُغلق' }, t: { en: 'Two guard cells around each stoma open and close it.', ar: 'تفتح خليتان حارستان حول كل ثغر وتغلقانه.' } },
        ] },

      { type: 'example', title: { en: 'Activity: plants in bags', ar: 'نشاط: نباتات داخل أكياس' },
        problem: { en: 'Do the leaves give out water?', ar: 'هل تطلق الأوراق الماء؟' },
        steps: [
          { en: 'Take two potted plants: plant 1 with its leaves, plant 2 with all its leaves removed.', ar: 'خذ نباتين في أصيصين: النبات 1 بأوراقه، والنبات 2 بعد نزع جميع أوراقه.' },
          { en: 'Cover each plant with a clear plastic bag. Tie it tightly around the stem with a twist tie.', ar: 'غطِّ كل نبات بكيس بلاستيكي شفاف، واربطه جيدًا حول الساق بسلك ربط.' },
          { en: 'Leave both plants in a sunny place for a few hours.', ar: 'اترك النباتين في مكان مشمس بضع ساعات.' },
          { en: 'Look for water drops on the inside of each bag.', ar: 'ابحث عن قطرات ماء على السطح الداخلي لكل كيس.' },
        ],
        answer: { en: 'Drops form only in bag 1. The leaves gave out water vapour through their stomata, and it condensed on the cool bag.', ar: 'تتكون القطرات في الكيس 1 فقط؛ فقد أطلقت الأوراق بخار الماء من ثغورها، فتكثّف على الكيس.' },
        tip: { en: 'Tie the bag around the stem, not around the pot, so water from the soil cannot get into the bag.', ar: 'اربط الكيس حول الساق وليس حول الأصيص، حتى لا يدخل ماء التربة إلى الكيس.' } },

      { type: 'diagram', title: { en: 'What we see', ar: 'ماذا نلاحظ' },
        image: 'media/science/b/bag-transpiration.svg',
        spots: [
          { x: 50, y: 16, h: { en: 'Sunlight', ar: 'ضوء الشمس' }, t: { en: 'Warmth from the sun speeds up transpiration.', ar: 'حرارة الشمس تزيد سرعة النتح.' } },
          { x: 26, y: 54, h: { en: 'Plant 1 (with leaves)', ar: 'النبات 1 (بأوراقه)' }, t: { en: 'Water drops form inside the bag.', ar: 'تتكون قطرات ماء داخل الكيس.' } },
          { x: 74, y: 54, h: { en: 'Plant 2 (no leaves)', ar: 'النبات 2 (بلا أوراق)' }, t: { en: 'No drops form. Without leaves there is almost no transpiration.', ar: 'لا تتكون قطرات؛ فبدون أوراق لا يكاد يحدث نتح.' } },
        ] },

      { type: 'mcq', title: { en: 'Check', ar: 'تحقَّق' },
        question: { en: 'Why did water drops form only in the bag of plant 1?', ar: 'لماذا تكونت قطرات الماء في كيس النبات 1 فقط؟' },
        options: [
          { en: 'Water vapour came out of the leaves', ar: 'خرج بخار الماء من الأوراق' },
          { en: 'It rained outside', ar: 'سقط المطر في الخارج' },
          { en: 'The plant gave out carbon dioxide', ar: 'أطلق النبات ثاني أكسيد الكربون' },
          { en: 'Water came up from the soil into the bag', ar: 'صعد الماء من التربة إلى الكيس' },
        ], answer: 0,
        explain: { en: 'Only plant 1 had leaves with stomata, so only it lost water vapour.', ar: 'النبات 1 وحده كانت له أوراق بها ثغور، فهو وحده فقد بخار الماء.' } },

      { type: 'reveal', title: { en: 'Why transpiration helps', ar: 'فوائد النتح' },
        text: { en: 'Tap each card.', ar: 'اضغط على كل بطاقة.' },
        cards: [
          { h: { en: 'Pulls water up', ar: 'يسحب الماء لأعلى' }, t: { en: 'As leaves lose water, more water is pulled up from the roots, like drinking through a straw.', ar: 'كلما فقدت الأوراق الماء سُحب ماء جديد من الجذور، كما تشرب بالماصة.' }, icon: 'assets/icons/science/b-droplet.svg' },
          { h: { en: 'Cools the plant', ar: 'يبرّد النبات' }, t: { en: 'Evaporating water cools the leaves on hot days, and the air around them too.', ar: 'تبخر الماء يبرّد الأوراق في الأيام الحارة، ويبرّد الهواء من حولها أيضًا.' }, icon: 'assets/icons/science/b-sun.svg' },
          { h: { en: 'Feeds the water cycle', ar: 'يغذي دورة الماء' }, t: { en: 'The water vapour goes back into the air and can become clouds and rain.', ar: 'يعود بخار الماء إلى الهواء، وقد يصبح سحبًا ومطرًا.' }, icon: 'assets/icons/science/b-cloud-rain.svg' },
        ] },

      { type: 'truefalse', title: { en: 'True or false?', ar: 'صواب أم خطأ؟' },
        statements: [
          { s: { en: 'A plant uses all the water it absorbs in photosynthesis.', ar: 'يستخدم النبات كل الماء الذي يمتصه في البناء الضوئي.' }, answer: false,
            explain: { en: 'It uses only a small part. The rest is lost by transpiration.', ar: 'يستخدم جزءًا صغيرًا فقط، ويُفقد الباقي بالنتح.' } },
          { s: { en: 'Most stomata are on the lower surface of the leaf.', ar: 'توجد معظم الثغور في السطح السفلي للورقة.' }, answer: true,
            explain: { en: 'The underside of the leaf has the most stomata.', ar: 'السطح السفلي للورقة به أكبر عدد من الثغور.' } },
          { s: { en: 'In transpiration, a plant loses water as liquid drops.', ar: 'في النتح يفقد النبات الماء في صورة قطرات سائلة.' }, answer: false,
            explain: { en: 'It loses water as vapour (a gas). The vapour became drops only on the cool bag.', ar: 'يفقد الماء في صورة بخار (غاز)، ولم يتحول البخار إلى قطرات إلا على الكيس.' } },
        ] },

      { type: 'input', title: { en: 'Type the answer', ar: 'اكتب الإجابة' },
        question: { en: 'What do we call the tiny pores in a leaf that let water vapour out?', ar: 'ماذا نسمي الفتحات الدقيقة في الورقة التي يخرج منها بخار الماء؟' },
        answer: 'stomata', accept: [ 'stomata', 'stoma', 'the stomata', 'stomas', 'الثغور', 'ثغور', 'الثغر', 'ثغر' ],
        explain: { en: 'Stomata are tiny pores, mostly on the lower surface of the leaf.', ar: 'الثغور فتحات دقيقة توجد غالبًا في السطح السفلي للورقة.' } },
    ],
    recap: [
      { en: 'Transpiration: a plant loses its extra water as vapour to the air.', ar: 'النتح: يفقد النبات الماء الزائد في صورة بخار إلى الهواء.' },
      { en: 'Water vapour leaves through stomata, mostly on the lower surface of leaves.', ar: 'يخرج بخار الماء من الثغور، ومعظمها في السطح السفلي للأوراق.' },
      { en: 'Transpiration pulls water up and cools the plant.', ar: 'يسحب النتح الماء لأعلى ويبرّد النبات.' },
    ],
  },

  {
    id: 'u6l2', no: '2',
    title: { en: 'The Path of Water', ar: 'مسار الماء' },
    minutes: 13, ready: true,
    objectives: [
      { en: 'Trace the path of water inside a plant from the roots to the leaves', ar: 'أتتبّع مسار الماء داخل النبات من الجذور إلى الأوراق' },
      { en: 'Explain the role of the transport vessels', ar: 'أوضّح دور أوعية النقل' },
      { en: 'Use coloured water to show how water moves in a plant', ar: 'أستخدم ماءً ملوّنًا لأبيّن كيف ينتقل الماء في النبات' },
    ],
    vocab: [
      { en: 'roots', ar: 'الجذور' },
      { en: 'stem', ar: 'الساق' },
      { en: 'xylem vessels', ar: 'الأوعية الخشبية' },
      { en: 'wilted plant', ar: 'نبات ذابل' },
    ],
    slides: [
      { type: 'concept', title: { en: 'A thirsty plant', ar: 'نبات عطشان' },
        text: { en: 'A plant without water wilts: its leaves droop. Water it, and after a while the leaves stand up again.', ar: 'النبات الذي لا يحصل على الماء يذبل وتتدلى أوراقه. إذا رويته عادت أوراقه إلى حالتها بعد فترة.' },
        icon: 'assets/icons/science/b-seedling.svg',
        points: [
          { h: { en: '1. Roots', ar: '1. الجذور' }, t: { en: 'They absorb water from the soil.', ar: 'تمتص الماء من التربة.' } },
          { h: { en: '2. Stem', ar: '2. الساق' }, t: { en: 'It carries the water up.', ar: 'تنقل الماء لأعلى.' } },
          { h: { en: '3. Leaves', ar: '3. الأوراق' }, t: { en: 'They use some water and lose the rest by transpiration.', ar: 'تستخدم جزءًا من الماء وتفقد الباقي بالنتح.' } },
        ],
        note: { en: 'Water moves inside a plant in this order: roots, then stem, then leaves.', ar: 'ينتقل الماء داخل النبات بهذا الترتيب: الجذور، ثم الساق، ثم الأوراق.' } },

      { type: 'example', title: { en: 'Activity: follow the red water', ar: 'نشاط: تتبّع الماء الأحمر' },
        problem: { en: 'Which way does water travel inside a plant?', ar: 'في أي طريق ينتقل الماء داخل النبات؟' },
        steps: [
          { en: 'Gently pull a small plant out of the soil and wash its roots.', ar: 'اخلع نباتًا صغيرًا من التربة برفق، واغسل جذوره.' },
          { en: 'Dry the roots with absorbent cotton.', ar: 'جفف الجذور بقطن ماص.' },
          { en: 'Stand the roots in a flask of red-coloured water and wait a few hours.', ar: 'ضع الجذور في دورق به ماء ملوّن بالأحمر، وانتظر بضع ساعات.' },
          { en: 'The teacher cuts thin slices of the root, the stem and a leaf.', ar: 'يقطع المعلم شرائح رقيقة من الجذر والساق والورقة.' },
          { en: 'Look at the slices with a magnifying glass or a microscope.', ar: 'افحص الشرائح بعدسة مكبرة أو بالمجهر.' },
        ],
        answer: { en: 'Only some parts of the root and the stem turn red, and the leaf veins turn red. Water travels up in special tubes.', ar: 'تتلون أجزاء معينة فقط من الجذر والساق بالأحمر، وتتلون عروق الورقة بالأحمر؛ فالماء يصعد في أنابيب خاصة.' },
        tip: { en: 'Safety: only the teacher uses the cutter knife. Food colouring stains, so keep it off your clothes.', ar: 'الأمان: المعلم وحده يستخدم المشرط. والصبغة تترك بقعًا، فأبعدها عن ملابسك.' } },

      { type: 'diagram', title: { en: 'Where did the red go?', ar: 'أين ذهب اللون الأحمر؟' },
        image: 'media/science/b/water-path.svg',
        spots: [
          { x: 28, y: 90, h: { en: 'Red water', ar: 'الماء الأحمر' }, t: { en: 'The roots stand in coloured water.', ar: 'الجذور موضوعة في الماء الملوّن.' } },
          { x: 76, y: 81, h: { en: 'Root slice', ar: 'شريحة الجذر' }, t: { en: 'The red is in the centre of the root.', ar: 'يظهر اللون الأحمر في وسط الجذر.' } },
          { x: 76, y: 52, h: { en: 'Stem slice', ar: 'شريحة الساق' }, t: { en: 'The red spots form a ring. These are the water tubes.', ar: 'تظهر بقع حمراء على شكل حلقة، وهي أنابيب نقل الماء.' } },
          { x: 76, y: 23, h: { en: 'Leaf', ar: 'الورقة' }, t: { en: 'The veins of the leaf turn red. The water reached the leaves.', ar: 'تتلون عروق الورقة بالأحمر؛ فقد وصل الماء إلى الأوراق.' } },
          { x: 21, y: 18, h: { en: 'Leaves of the plant', ar: 'أوراق النبات' }, t: { en: 'From the leaves, extra water leaves as vapour through the stomata.', ar: 'من الأوراق يخرج الماء الزائد في صورة بخار عبر الثغور.' } },
        ] },

      { type: 'concept', title: { en: 'Xylem vessels: the water pipes', ar: 'الأوعية الخشبية: أنابيب الماء' },
        text: { en: 'Papyrus grows tall beside the Nile. Its strong, straight stem is full of water tubes.', ar: 'ينمو نبات البردي طويلًا على ضفاف النيل، وساقه القوية المستقيمة مليئة بأنابيب الماء.' },
        image: 'media/science/b/papyrus.webp',
        points: [
          { h: { en: 'One long path', ar: 'طريق واحد طويل' }, t: { en: 'Xylem vessels are thin tubes joined from the roots up to the tips of the leaves.', ar: 'الأوعية الخشبية أنابيب رفيعة متصلة من الجذور حتى أطراف الأوراق.' } },
          { h: { en: 'Water goes up', ar: 'الماء يصعد' }, t: { en: 'They carry water and the minerals dissolved in it upwards.', ar: 'تنقل الماء والأملاح الذائبة فيه إلى أعلى.' } },
          { h: { en: 'Food goes everywhere', ar: 'الغذاء ينتقل إلى كل مكان' }, t: { en: 'Other tubes (phloem) carry the food made in the leaves to all parts of the plant.', ar: 'وأنابيب أخرى (اللحاء) تنقل الغذاء المصنوع في الأوراق إلى جميع أجزاء النبات.' } },
        ] },

      { type: 'order', title: { en: 'The journey of water', ar: 'رحلة الماء' },
        text: { en: 'Put the places in order, from start to end.', ar: 'رتّب الأماكن من البداية إلى النهاية.' },
        items: [
          { en: 'Water in the soil', ar: 'الماء في التربة' },
          { en: 'Roots', ar: 'الجذور' },
          { en: 'Stem', ar: 'الساق' },
          { en: 'Leaves', ar: 'الأوراق' },
          { en: 'Air, as water vapour', ar: 'الهواء في صورة بخار ماء' },
        ],
        explain: { en: 'Roots absorb, the stem carries, the leaves lose water vapour by transpiration.', ar: 'الجذور تمتص، والساق تنقل، والأوراق تفقد بخار الماء بالنتح.' } },

      { type: 'match', title: { en: 'Who does what?', ar: 'من يقوم بماذا؟' },
        pairs: [
          { a: { en: 'Roots', ar: 'الجذور' }, b: { en: 'absorb water from the soil', ar: 'تمتص الماء من التربة' } },
          { a: { en: 'Stem', ar: 'الساق' }, b: { en: 'carries water up to the leaves', ar: 'تنقل الماء إلى الأوراق' } },
          { a: { en: 'Stomata', ar: 'الثغور' }, b: { en: 'let water vapour out', ar: 'يخرج منها بخار الماء' } },
          { a: { en: 'Xylem vessels', ar: 'الأوعية الخشبية' }, b: { en: 'thin tubes that carry water', ar: 'أنابيب رفيعة تنقل الماء' } },
        ] },

      { type: 'mcq', title: { en: 'Check', ar: 'تحقَّق' },
        question: { en: 'A wilted plant is watered and its leaves recover. How did the water reach the leaves?', ar: 'رُوي نبات ذابل فاستعادت أوراقه حالتها. كيف وصل الماء إلى الأوراق؟' },
        options: [
          { en: 'From the stem to the roots', ar: 'من الساق إلى الجذور' },
          { en: 'From the roots through the stem to the leaves', ar: 'من الجذور عبر الساق إلى الأوراق' },
          { en: 'From the leaves to the roots', ar: 'من الأوراق إلى الجذور' },
          { en: 'Straight from the soil into the leaves', ar: 'من التربة إلى الأوراق مباشرة' },
        ], answer: 1,
        explain: { en: 'Water goes roots → stem → leaves, inside the xylem vessels.', ar: 'ينتقل الماء من الجذور إلى الساق إلى الأوراق داخل الأوعية الخشبية.' } },

      { type: 'truefalse', title: { en: 'True or false?', ar: 'صواب أم خطأ؟' },
        statements: [
          { s: { en: 'There are water tubes only in the roots.', ar: 'توجد أنابيب نقل الماء في الجذور فقط.' }, answer: false,
            explain: { en: 'The tubes are in the roots, the stem and the leaves.', ar: 'توجد الأنابيب في الجذور والساق والأوراق.' } },
          { s: { en: 'Red leaf veins show that the coloured water reached the leaves.', ar: 'العروق الحمراء في الورقة تدل على وصول الماء الملوّن إلى الأوراق.' }, answer: true,
            explain: { en: 'The water climbed all the way up the plant.', ar: 'صعد الماء حتى أعلى النبات.' } },
          { s: { en: 'Water flows freely everywhere inside the stem.', ar: 'يتدفق الماء بحرية في كل مكان داخل الساق.' }, answer: false,
            explain: { en: 'Only some parts of the stem turned red: water moves in special tubes.', ar: 'تلونت أجزاء معينة فقط من الساق؛ فالماء ينتقل في أنابيب خاصة.' } },
        ] },
    ],
    recap: [
      { en: 'Water moves roots → stem → leaves.', ar: 'ينتقل الماء من الجذور إلى الساق إلى الأوراق.' },
      { en: 'Xylem vessels are thin tubes from the roots to the leaf tips.', ar: 'الأوعية الخشبية أنابيب رفيعة تمتد من الجذور حتى أطراف الأوراق.' },
      { en: 'Coloured water shows the path: the tubes and the leaf veins turn red.', ar: 'الماء الملوّن يكشف المسار: تتلون الأنابيب وعروق الورقة بالأحمر.' },
    ],
  },

  // ───────────────────────────── Chapter 7 · Food Chain ─────────────────────────────
  {
    id: 'u7l1', no: '1',
    title: { en: 'Food Chain', ar: 'السلسلة الغذائية' },
    minutes: 14, ready: true,
    objectives: [
      { en: 'Explain what a food chain is', ar: 'أوضّح المقصود بالسلسلة الغذائية' },
      { en: 'Trace the transfer of energy along a food chain', ar: 'أتتبّع انتقال الطاقة في السلسلة الغذائية' },
      { en: 'Classify animals into herbivores and carnivores', ar: 'أصنّف الحيوانات إلى آكلات أعشاب وآكلات لحوم' },
    ],
    vocab: [
      { en: 'food chain', ar: 'السلسلة الغذائية' },
      { en: 'herbivore', ar: 'آكل أعشاب' },
      { en: 'carnivore', ar: 'آكل لحوم' },
      { en: 'energy', ar: 'الطاقة' },
      { en: 'algae', ar: 'الطحالب' },
    ],
    slides: [
      { type: 'concept', title: { en: 'Who eats whom?', ar: 'من يأكل من؟' },
        text: { en: 'Plants make their own food by photosynthesis. Animals cannot, so they depend on other living things for food.', ar: 'تصنع النباتات غذاءها بالبناء الضوئي، أما الحيوانات فلا تستطيع، لذلك تعتمد على كائنات حية أخرى في غذائها.' },
        icon: 'assets/icons/science/b-rabbit.svg',
        points: [
          { h: { en: 'Feeding relationships', ar: 'علاقات غذائية' }, t: { en: 'Living things are linked by who eats whom.', ar: 'ترتبط الكائنات الحية بعلاقات «الآكل والمأكول».' } },
          { h: { en: 'Arrows', ar: 'الأسهم' }, t: { en: 'An arrow points from the living thing that is eaten to the one that eats it.', ar: 'يتجه السهم من الكائن المأكول إلى الكائن الذي يأكله.' } },
        ],
        note: { en: 'A food chain shows how energy passes from one living thing to another.', ar: 'السلسلة الغذائية توضّح انتقال الطاقة من كائن حي إلى آخر.' } },

      { type: 'diagram', title: { en: 'A food chain in a field', ar: 'سلسلة غذائية في حقل' },
        text: { en: 'Tap each living thing. Follow the arrows: they show the energy moving.', ar: 'اضغط على كل كائن، وتتبّع الأسهم: إنها توضّح انتقال الطاقة.' },
        image: 'media/science/b/chain-grass-owl.svg',
        spots: [
          { x: 10, y: 53, h: { en: 'Grass', ar: 'الحشائش' }, t: { en: 'Uses sunlight to make its own food.', ar: 'تستخدم ضوء الشمس لتصنع غذاءها.' } },
          { x: 30, y: 53, h: { en: 'Grasshopper', ar: 'الجرادة' }, t: { en: 'Eats the grass. It is a herbivore.', ar: 'تأكل الحشائش، فهي من آكلات الأعشاب.' } },
          { x: 50, y: 53, h: { en: 'Frog', ar: 'الضفدع' }, t: { en: 'Eats the grasshopper. It is a carnivore.', ar: 'يأكل الجرادة، فهو من آكلات اللحوم.' } },
          { x: 70, y: 53, h: { en: 'Snake', ar: 'الثعبان' }, t: { en: 'Eats the frog.', ar: 'يأكل الضفدع.' } },
          { x: 90, y: 53, h: { en: 'Owl', ar: 'البومة' }, t: { en: 'Eats the snake. It is at the end of this chain.', ar: 'تأكل الثعبان، وهي في نهاية هذه السلسلة.' } },
        ],
        tip: { en: 'Did you know? When plants and animals die, decomposers such as fungi and bacteria break them down and return nutrients to the soil.', ar: 'هل تعلم؟ عندما تموت النباتات والحيوانات تحللها المحللات مثل الفطريات والبكتيريا، فتعود المواد الغذائية إلى التربة.' } },

      { type: 'reveal', title: { en: 'The parts of a food chain', ar: 'مكونات السلسلة الغذائية' },
        text: { en: 'Tap each card.', ar: 'اضغط على كل بطاقة.' },
        cards: [
          { h: { en: 'First: plants', ar: 'أولًا: النباتات' }, t: { en: 'They make their own food. On land: grass, wheat, maize, trees. In water: water plants and algae.', ar: 'تصنع غذاءها بنفسها. على اليابسة: الحشائش والقمح والذرة والأشجار، وفي الماء: النباتات المائية والطحالب.' }, icon: 'assets/icons/science/b-seedling.svg' },
          { h: { en: 'Second: herbivores', ar: 'ثانيًا: آكلات الأعشاب' }, t: { en: 'Animals that eat plants, such as gazelles, rabbits and grasshoppers.', ar: 'حيوانات تتغذى على النباتات، مثل الغزال والأرنب والجرادة.' }, icon: 'assets/icons/science/b-rabbit.svg' },
          { h: { en: 'Third: carnivores', ar: 'ثالثًا: آكلات اللحوم' }, t: { en: 'Animals that eat other animals, such as eagles, snakes and frogs.', ar: 'حيوانات تتغذى على حيوانات أخرى، مثل النسر والثعبان والضفدع.' }, icon: 'assets/icons/science/b-owl.svg' },
          { h: { en: 'Algae', ar: 'الطحالب' }, t: { en: 'Plant-like living things that live mostly in water. They make their own food using sunlight.', ar: 'كائنات تشبه النباتات تعيش غالبًا في الماء، وتصنع غذاءها باستخدام ضوء الشمس.' }, icon: 'assets/icons/science/b-droplet.svg' },
        ] },

      { type: 'sort', title: { en: 'Herbivore or carnivore?', ar: 'آكل أعشاب أم آكل لحوم؟' },
        groups: [ { en: 'Herbivore', ar: 'آكل أعشاب' }, { en: 'Carnivore', ar: 'آكل لحوم' } ],
        items: [
          { t: { en: 'rabbit', ar: 'الأرنب' }, g: 0 },
          { t: { en: 'gazelle', ar: 'الغزال' }, g: 0 },
          { t: { en: 'grasshopper', ar: 'الجرادة' }, g: 0 },
          { t: { en: 'camel', ar: 'الجمل' }, g: 0 },
          { t: { en: 'eagle', ar: 'النسر' }, g: 1 },
          { t: { en: 'snake', ar: 'الثعبان' }, g: 1 },
          { t: { en: 'frog', ar: 'الضفدع' }, g: 1 },
          { t: { en: 'lion', ar: 'الأسد' }, g: 1 },
        ],
        explain: { en: 'Herbivores eat plants. Carnivores eat other animals.', ar: 'آكلات الأعشاب تتغذى على النباتات، وآكلات اللحوم تتغذى على حيوانات أخرى.' } },

      { type: 'concept', title: { en: 'Energy moves along the chain', ar: 'الطاقة تنتقل عبر السلسلة' },
        image: 'media/science/b/chain-plant-eagle.svg',
        points: [
          { h: { en: 'It starts with the sun', ar: 'البداية من الشمس' }, t: { en: 'Plants store energy from sunlight in their food.', ar: 'تخزّن النباتات طاقة ضوء الشمس في غذائها.' } },
          { h: { en: 'Plant → rabbit → fox → eagle', ar: 'نبات ← أرنب ← ثعلب ← نسر' }, t: { en: 'When an animal eats, it takes in the energy stored in its food.', ar: 'عندما يأكل الحيوان يحصل على الطاقة المخزنة في غذائه.' } },
          { h: { en: 'Always a plant first', ar: 'النبات أولًا دائمًا' }, t: { en: 'Every food chain begins with a plant or with algae.', ar: 'تبدأ كل سلسلة غذائية بنبات أو بطحالب.' } },
        ] },

      { type: 'order', title: { en: 'Build a food chain', ar: 'كوّن سلسلة غذائية' },
        text: { en: 'Start with the living thing that makes its own food.', ar: 'ابدأ بالكائن الذي يصنع غذاءه بنفسه.' },
        items: [ { en: 'Wheat', ar: 'القمح' }, { en: 'Grasshopper', ar: 'الجرادة' }, { en: 'Frog', ar: 'الضفدع' }, { en: 'Eagle', ar: 'النسر' } ],
        explain: { en: 'Wheat → grasshopper → frog → eagle. Each one is eaten by the next.', ar: 'القمح ← الجرادة ← الضفدع ← النسر، وكل كائن يأكله الكائن الذي يليه.' } },

      { type: 'mcq', title: { en: 'Check', ar: 'تحقَّق' },
        question: { en: 'Grass → grasshopper → frog. Which one gets its energy directly from the grasshopper?', ar: 'الحشائش ← الجرادة ← الضفدع. أي الكائنات يحصل على طاقته من الجرادة مباشرة؟' },
        options: [ { en: 'The grass', ar: 'الحشائش' }, { en: 'The frog', ar: 'الضفدع' }, { en: 'The sun', ar: 'الشمس' } ], answer: 1,
        explain: { en: 'The arrow goes from the grasshopper to the frog, so the frog eats the grasshopper.', ar: 'يتجه السهم من الجرادة إلى الضفدع، فالضفدع يأكل الجرادة.' } },

      { type: 'truefalse', title: { en: 'True or false?', ar: 'صواب أم خطأ؟' },
        statements: [
          { s: { en: 'A food chain begins with a herbivore.', ar: 'تبدأ السلسلة الغذائية بآكل أعشاب.' }, answer: false,
            explain: { en: 'It begins with a plant (or algae).', ar: 'تبدأ بنبات (أو طحالب).' } },
          { s: { en: 'In a food chain, the arrow points from the eater to the eaten.', ar: 'في السلسلة الغذائية يتجه السهم من الآكل إلى المأكول.' }, answer: false,
            explain: { en: 'The arrow points from the eaten to the eater, the way energy moves.', ar: 'يتجه السهم من المأكول إلى الآكل، أي في اتجاه انتقال الطاقة.' } },
          { s: { en: 'Algae can make their own food using sunlight.', ar: 'تستطيع الطحالب صنع غذائها باستخدام ضوء الشمس.' }, answer: true,
            explain: { en: 'Algae are plant-like and carry out photosynthesis.', ar: 'الطحالب تشبه النباتات وتقوم بالبناء الضوئي.' } },
          { s: { en: 'Snakes are carnivores.', ar: 'الثعابين من آكلات اللحوم.' }, answer: true,
            explain: { en: 'Snakes eat other animals, such as frogs and mice.', ar: 'تتغذى الثعابين على حيوانات أخرى مثل الضفادع والفئران.' } },
        ] },

      { type: 'input', title: { en: 'Type the answer', ar: 'اكتب الإجابة' },
        question: { en: 'Animals that eat only plants are called …', ar: 'الحيوانات التي تتغذى على النباتات فقط تُسمّى …' },
        answer: 'herbivores', accept: [ 'herbivores', 'herbivore', 'آكلات الأعشاب', 'آكلات أعشاب', 'آكل الأعشاب', 'آكل أعشاب', 'اكلات الاعشاب', 'اكلات اعشاب' ],
        explain: { en: 'Rabbits, gazelles and grasshoppers are herbivores.', ar: 'الأرنب والغزال والجرادة من آكلات الأعشاب.' } },
    ],
    recap: [
      { en: 'A food chain shows how energy passes from one living thing to another.', ar: 'السلسلة الغذائية توضّح انتقال الطاقة من كائن حي إلى آخر.' },
      { en: 'Order: plants → herbivores → carnivores.', ar: 'الترتيب: النباتات ← آكلات الأعشاب ← آكلات اللحوم.' },
      { en: 'Arrows point from the eaten to the eater.', ar: 'تتجه الأسهم من المأكول إلى الآكل.' },
    ],
  },

  {
    id: 'u7l2', no: '2',
    title: { en: 'Living Organisms, Air, and Water', ar: 'الكائنات الحية والهواء والماء' },
    minutes: 13, ready: true,
    objectives: [
      { en: 'Explain how plants and animals are linked through oxygen and carbon dioxide', ar: 'أوضّح كيف ترتبط النباتات والحيوانات من خلال الأكسجين وثاني أكسيد الكربون' },
      { en: 'Describe the role of plants in the water cycle', ar: 'أصف دور النباتات في دورة الماء' },
      { en: 'Predict what would happen if plants disappeared from a place', ar: 'أتوقّع ما يحدث إذا اختفت النباتات من مكان ما' },
    ],
    vocab: [
      { en: 'water cycle', ar: 'دورة الماء' },
      { en: 'transpiration', ar: 'النتح' },
      { en: 'evaporation', ar: 'التبخر' },
      { en: 'respiration', ar: 'التنفس' },
    ],
    slides: [
      { type: 'concept', title: { en: 'Linked by air', ar: 'ترابط عن طريق الهواء' },
        image: 'media/science/b/gas-exchange.svg',
        points: [
          { h: { en: 'Oxygen (O2)', ar: 'الأكسجين (O2)' }, t: { en: 'Plants produce it in photosynthesis. Animals use it when they breathe.', ar: 'تنتجه النباتات في البناء الضوئي، وتستخدمه الحيوانات في التنفس.' } },
          { h: { en: 'Carbon dioxide (CO2)', ar: 'ثاني أكسيد الكربون (CO2)' }, t: { en: 'Animals breathe it out. Plants use it to make food.', ar: 'تطلقه الحيوانات في الزفير، وتستخدمه النباتات لصنع الغذاء.' } },
        ],
        note: { en: 'Each group gives the air what the other group needs.', ar: 'كل مجموعة تعطي الهواء ما تحتاجه المجموعة الأخرى.' } },

      { type: 'example', title: { en: 'Think: a place with no plants', ar: 'فكّر: مكان بلا نباتات' },
        problem: { en: 'What would happen to the air in a place if all its plants disappeared?', ar: 'ماذا يحدث للهواء في مكان ما إذا اختفت كل نباتاته؟' },
        steps: [
          { en: 'No plants means no photosynthesis.', ar: 'عدم وجود نباتات يعني عدم حدوث بناء ضوئي.' },
          { en: 'No new oxygen is made, but animals keep breathing.', ar: 'لا يتكوّن أكسجين جديد، لكن الحيوانات تستمر في التنفس.' },
          { en: 'So oxygen goes down and carbon dioxide goes up.', ar: 'فتقل كمية الأكسجين وتزيد كمية ثاني أكسيد الكربون.' },
          { en: 'Herbivores also lose their food, and then carnivores lose theirs.', ar: 'وتفقد آكلات الأعشاب غذاءها، ثم تفقد آكلات اللحوم غذاءها.' },
        ],
        answer: { en: 'Less oxygen, more carbon dioxide, and less food for every animal in the chain.', ar: 'أكسجين أقل، وثاني أكسيد كربون أكثر، وغذاء أقل لكل الحيوانات في السلسلة.' } },

      { type: 'diagram', title: { en: 'Linked by water: the water cycle', ar: 'ترابط عن طريق الماء: دورة الماء' },
        text: { en: 'Water moves round and round. Tap each number.', ar: 'ينتقل الماء في دورة مستمرة. اضغط على كل رقم.' },
        image: 'media/science/b/water-cycle.svg',
        spots: [
          { x: 19.5, y: 89, h: { en: '1. Absorption', ar: '1. الامتصاص' }, t: { en: 'Roots absorb water from the moist soil.', ar: 'تمتص الجذور الماء من التربة الرطبة.' } },
          { x: 38, y: 23, h: { en: '2. Transpiration', ar: '2. النتح' }, t: { en: 'Leaves release water vapour into the air.', ar: 'تطلق الأوراق بخار الماء إلى الهواء.' } },
          { x: 70, y: 55, h: { en: 'Evaporation', ar: 'التبخر' }, t: { en: 'Water also evaporates from rivers, lakes and seas.', ar: 'يتبخر الماء أيضًا من الأنهار والبحيرات والبحار.' } },
          { x: 56, y: 17, h: { en: '3. Clouds form', ar: '3. تكوّن السحب' }, t: { en: 'Water vapour rises, cools and forms clouds.', ar: 'يصعد بخار الماء ويبرد فتتكوّن السحب.' } },
          { x: 80, y: 34, h: { en: '4. Rain', ar: '4. سقوط المطر' }, t: { en: 'Rain falls back to the soil and the rivers. The cycle starts again.', ar: 'يسقط المطر على التربة والأنهار، وتبدأ الدورة من جديد.' } },
        ] },

      { type: 'order', title: { en: 'Plants in the water cycle', ar: 'النباتات في دورة الماء' },
        text: { en: 'Put the steps in order.', ar: 'رتّب الخطوات.' },
        items: [
          { en: 'Roots absorb water from the soil', ar: 'تمتص الجذور الماء من التربة' },
          { en: 'Leaves release water vapour (transpiration)', ar: 'تطلق الأوراق بخار الماء (النتح)' },
          { en: 'Water vapour rises and forms clouds', ar: 'يصعد بخار الماء وتتكوّن السحب' },
          { en: 'Rain falls back to the soil', ar: 'يسقط المطر على التربة' },
        ],
        explain: { en: 'Then the roots absorb the rain water, and the cycle goes on.', ar: 'ثم تمتص الجذور ماء المطر وتستمر الدورة.' } },

      { type: 'mcq', title: { en: 'Check', ar: 'تحقَّق' },
        question: { en: 'Which process adds water vapour to the air from the leaves of plants?', ar: 'ما العملية التي تضيف بخار الماء إلى الهواء من أوراق النباتات؟' },
        options: [ { en: 'Transpiration', ar: 'النتح' }, { en: 'Absorption', ar: 'الامتصاص' }, { en: 'Photosynthesis', ar: 'البناء الضوئي' }, { en: 'Rainfall', ar: 'سقوط المطر' } ], answer: 0,
        explain: { en: 'In transpiration, leaves lose water vapour through their stomata.', ar: 'في النتح تفقد الأوراق بخار الماء من ثغورها.' } },

      { type: 'truefalse', title: { en: 'True or false?', ar: 'صواب أم خطأ؟' },
        statements: [
          { s: { en: 'Animals release oxygen when they breathe.', ar: 'تطلق الحيوانات الأكسجين عندما تتنفس.' }, answer: false,
            explain: { en: 'Animals take in oxygen and release carbon dioxide.', ar: 'تأخذ الحيوانات الأكسجين وتطلق ثاني أكسيد الكربون.' } },
          { s: { en: 'Transpiration increases the water vapour in the air.', ar: 'النتح يزيد كمية بخار الماء في الهواء.' }, answer: true,
            explain: { en: 'Leaves give water vapour to the air.', ar: 'تعطي الأوراق بخار الماء للهواء.' } },
          { s: { en: 'The water on Earth is used again and again by living things.', ar: 'الماء على الأرض تستخدمه الكائنات الحية مرة بعد مرة.' }, answer: true,
            explain: { en: 'The water cycle keeps the same water moving round.', ar: 'دورة الماء تجعل الماء نفسه يتحرك في دورة مستمرة.' } },
        ] },

      { type: 'blanks', title: { en: 'Fill the gaps', ar: 'أكمل الفراغات' },
        text: { en: 'Use the words in the box.', ar: 'استخدم الكلمات الموجودة في الصندوق.' },
        sentence: {
          en: 'Plants give out [[oxygen]] in photosynthesis.\nAnimals give out [[carbon dioxide]] when they breathe.\nLeaves lose water vapour by [[transpiration]].\nWater comes back to the soil as [[rain]].',
          ar: 'تطلق النباتات [[الأكسجين]] في البناء الضوئي.\nتطلق الحيوانات [[ثاني أكسيد الكربون]] عندما تتنفس.\nتفقد الأوراق بخار الماء بعملية [[النتح]].\nيعود الماء إلى التربة في صورة [[مطر]].',
        },
        bank: [
          { en: 'oxygen', ar: 'الأكسجين' }, { en: 'carbon dioxide', ar: 'ثاني أكسيد الكربون' },
          { en: 'transpiration', ar: 'النتح' }, { en: 'rain', ar: 'مطر' }, { en: 'starch', ar: 'النشا' },
        ],
        explain: { en: 'Living things are linked by air (O2 and CO2) and by water (the water cycle).', ar: 'ترتبط الكائنات الحية عن طريق الهواء (O2 وCO2) وعن طريق الماء (دورة الماء).' } },
    ],
    recap: [
      { en: 'Plants give oxygen to animals; animals give carbon dioxide to plants.', ar: 'النباتات تعطي الأكسجين للحيوانات، والحيوانات تعطي ثاني أكسيد الكربون للنباتات.' },
      { en: 'Water cycle: absorption → transpiration → clouds → rain.', ar: 'دورة الماء: الامتصاص ← النتح ← تكوّن السحب ← المطر.' },
      { en: 'Without plants, oxygen would decrease and carbon dioxide would increase.', ar: 'بدون النباتات تقل كمية الأكسجين وتزيد كمية ثاني أكسيد الكربون.' },
    ],
  },

  // ───────────────────────────── Chapter 8 · Food Chains in Egypt ─────────────────────────────
  {
    id: 'u8l1', no: '1',
    title: { en: 'Desert and Nile Food Chains', ar: 'السلاسل الغذائية في الصحراء ونهر النيل' },
    minutes: 16, ready: true,
    objectives: [
      { en: 'Name the living things in food chains of the desert and the Nile', ar: 'أذكر الكائنات الحية في السلاسل الغذائية في الصحراء ونهر النيل' },
      { en: 'Compare food chains in the desert and in the Nile River', ar: 'أقارن بين السلاسل الغذائية في البيئة الصحراوية وبيئة نهر النيل' },
      { en: 'Explain why we must protect living things to keep food chains in balance', ar: 'أوضّح أهمية الحفاظ على الكائنات الحية لحفظ توازن السلاسل الغذائية' },
    ],
    vocab: [
      { en: 'aquatic environment', ar: 'بيئة مائية' },
      { en: 'desert environment', ar: 'بيئة صحراوية' },
      { en: 'producer', ar: 'كائن منتج' },
      { en: 'consumer', ar: 'كائن مستهلك' },
      { en: 'top carnivore', ar: 'آكل لحوم في قمة السلسلة' },
      { en: 'imbalance', ar: 'خلل في التوازن' },
    ],
    slides: [
      { type: 'concept', title: { en: 'Different places, different chains', ar: 'بيئات مختلفة وسلاسل مختلفة' },
        icon: 'assets/icons/science/b-crocodile.svg',
        points: [
          { h: { en: 'Egypt has many environments', ar: 'في مصر بيئات كثيرة' }, t: { en: 'Aquatic environments such as the Nile River, and desert environments.', ar: 'بيئات مائية مثل نهر النيل، وبيئات صحراوية.' } },
          { h: { en: 'The same rule', ar: 'القاعدة نفسها' }, t: { en: 'Every chain starts with plants or algae, then herbivores, then carnivores.', ar: 'تبدأ كل سلسلة بالنباتات أو الطحالب، ثم آكلات الأعشاب، ثم آكلات اللحوم.' } },
          { h: { en: 'Different members', ar: 'أفراد مختلفون' }, t: { en: 'The living things in each chain depend on where they live.', ar: 'تختلف الكائنات الحية في كل سلسلة حسب البيئة التي تعيش فيها.' } },
        ] },

      { type: 'diagram', title: { en: 'A food chain in the Nile', ar: 'سلسلة غذائية في نهر النيل' },
        image: 'media/science/b/chain-nile.svg',
        spots: [
          { x: 12.5, y: 53, h: { en: 'Algae and water plants', ar: 'الطحالب والنباتات المائية' }, t: { en: 'They make their own food. The chain starts here.', ar: 'تصنع غذاءها بنفسها، ومنها تبدأ السلسلة.' } },
          { x: 37.5, y: 53, h: { en: 'Nile tilapia (herbivore)', ar: 'سمك البلطي (آكل أعشاب)' }, t: { en: 'A fish that feeds on algae and water plants.', ar: 'سمكة تتغذى على الطحالب والنباتات المائية.' } },
          { x: 62.5, y: 53, h: { en: 'Nile perch (carnivore)', ar: 'سمك قشر البياض (آكل لحوم)' }, t: { en: 'A big fish that eats smaller fish such as tilapia.', ar: 'سمكة كبيرة تأكل الأسماك الأصغر مثل البلطي.' } },
          { x: 87.5, y: 53, h: { en: 'Nile crocodile (top carnivore)', ar: 'تمساح النيل (في قمة السلسلة)' }, t: { en: 'A huge reptile at the top of the chain.', ar: 'زاحف ضخم يقع في قمة السلسلة.' } },
        ] },

      { type: 'diagram', title: { en: 'A food chain in the desert', ar: 'سلسلة غذائية في الصحراء' },
        image: 'media/science/b/chain-desert.svg',
        spots: [
          { x: 12.5, y: 53, h: { en: 'Shrubs and desert grasses', ar: 'الشجيرات والحشائش الصحراوية' }, t: { en: 'Few plants grow in the desert, but every chain still starts with them.', ar: 'النباتات قليلة في الصحراء، لكن كل سلسلة تبدأ بها.' } },
          { x: 37.5, y: 53, h: { en: 'Jerboa (herbivore)', ar: 'الجربوع (آكل أعشاب)' }, t: { en: 'A small jumping rodent that eats shrubs and seeds.', ar: 'قارض صغير يقفز، ويتغذى على الشجيرات والبذور.' } },
          { x: 62.5, y: 53, h: { en: 'Snake (carnivore)', ar: 'الثعبان (آكل لحوم)' }, t: { en: 'It hunts small animals such as the jerboa.', ar: 'يصطاد الحيوانات الصغيرة مثل الجربوع.' } },
          { x: 87.5, y: 53, h: { en: 'Fennec fox (top carnivore)', ar: 'ثعلب الفنك (في قمة السلسلة)' }, t: { en: 'A small desert fox at the top of this chain.', ar: 'ثعلب صحراوي صغير في قمة هذه السلسلة.' } },
        ] },

      { type: 'cards', title: { en: 'Meet the animals and plants', ar: 'تعرّف على الحيوانات والنباتات' },
        text: { en: 'Tap a card to turn it over.', ar: 'اضغط على البطاقة لتقلبها.' },
        cards: [
          { front: { en: 'Nile tilapia', ar: 'سمك البلطي' }, back: { en: 'A Nile fish that eats algae and water plants: a herbivore.', ar: 'سمكة نيلية تأكل الطحالب والنباتات المائية، فهي من آكلات الأعشاب.' }, image: 'media/science/b/nile-tilapia.webp' },
          { front: { en: 'Nile perch', ar: 'سمك قشر البياض' }, back: { en: 'A large fish that hunts other fish: a carnivore.', ar: 'سمكة كبيرة تصطاد الأسماك الأخرى، فهي من آكلات اللحوم.' }, image: 'media/science/b/nile-perch.webp' },
          { front: { en: 'Nile crocodile', ar: 'تمساح النيل' }, back: { en: 'The top carnivore of the Nile food chain.', ar: 'آكل اللحوم الذي يقع في قمة سلسلة غذاء نهر النيل.' }, image: 'media/science/b/nile-crocodile.webp' },
          { front: { en: 'Papyrus', ar: 'نبات البردي' }, back: { en: 'A tall water plant on the Nile banks. Ancient Egyptians made paper from it.', ar: 'نبات مائي طويل على ضفاف النيل، صنع منه المصريون القدماء الورق.' }, image: 'media/science/b/papyrus.webp' },
          { front: { en: 'Jerboa', ar: 'الجربوع' }, back: { en: 'A small desert rodent with long back legs. It eats shrubs and seeds.', ar: 'قارض صحراوي صغير له رجلان خلفيتان طويلتان، يتغذى على الشجيرات والبذور.' }, image: 'media/science/b/jerboa.webp' },
          { front: { en: 'Horned viper', ar: 'الأفعى المقرنة' }, back: { en: 'A desert snake that hides in the sand and hunts small animals.', ar: 'ثعبان صحراوي يختبئ في الرمال ويصطاد الحيوانات الصغيرة.' }, image: 'media/science/b/horned-viper.webp' },
          { front: { en: 'Fennec fox', ar: 'ثعلب الفنك' }, back: { en: 'The smallest fox. Its huge ears help it lose heat and hear prey at night.', ar: 'أصغر الثعالب، وأذناه الكبيرتان تساعدانه على التخلص من الحرارة وسماع فريسته ليلًا.' }, image: 'media/science/b/fennec-fox.webp' },
          { front: { en: 'Egyptian vulture', ar: 'الرخمة المصرية' }, back: { en: 'A desert bird that eats dead animals, eggs and small animals.', ar: 'طائر صحراوي يتغذى على الحيوانات الميتة والبيض والحيوانات الصغيرة.' }, image: 'media/science/b/egyptian-vulture.webp' },
        ] },

      { type: 'table', title: { en: 'Nile or desert?', ar: 'النيل أم الصحراء؟' },
        head: [ '', { en: 'Nile River', ar: 'نهر النيل' }, { en: 'Desert', ar: 'الصحراء' } ],
        rows: [
          [ { en: 'Starts with', ar: 'تبدأ بـ' }, { en: 'algae and water plants', ar: 'الطحالب والنباتات المائية' }, { en: 'shrubs and desert grasses', ar: 'الشجيرات والحشائش الصحراوية' } ],
          [ { en: 'Herbivores', ar: 'آكلات الأعشاب' }, { en: 'Nile tilapia', ar: 'سمك البلطي' }, { en: 'jerboas, grasshoppers', ar: 'الجرابيع والجراد' } ],
          [ { en: 'Carnivores', ar: 'آكلات اللحوم' }, { en: 'Nile perch', ar: 'سمك قشر البياض' }, { en: 'snakes', ar: 'الثعابين' } ],
          [ { en: 'Top carnivores', ar: 'في قمة السلسلة' }, { en: 'Nile crocodile', ar: 'تمساح النيل' }, { en: 'fennec fox, Egyptian vulture', ar: 'ثعلب الفنك والرخمة المصرية' } ],
        ],
        note: { en: 'Same pattern, different living things.', ar: 'النمط نفسه، لكن الكائنات الحية مختلفة.' } },

      { type: 'diagram', title: { en: 'Producers and consumers', ar: 'المنتجات والمستهلكات' },
        text: { en: 'A chain on the Nile bank: papyrus → grasshopper → frog → heron.', ar: 'سلسلة على ضفة النيل: البردي ← الجرادة ← الضفدع ← مالك الحزين.' },
        image: 'media/science/b/chain-papyrus.svg',
        spots: [
          { x: 12.5, y: 53, h: { en: 'Producer', ar: 'كائن منتج' }, t: { en: 'Papyrus makes its own food, so it is a producer.', ar: 'البردي يصنع غذاءه بنفسه، فهو كائن منتج.' } },
          { x: 37.5, y: 53, h: { en: 'Primary consumer', ar: 'مستهلك أول' }, t: { en: 'The grasshopper eats the producer.', ar: 'الجرادة تتغذى على الكائن المنتج.' } },
          { x: 62.5, y: 53, h: { en: 'Secondary consumer', ar: 'مستهلك ثانٍ' }, t: { en: 'The frog eats the primary consumer.', ar: 'الضفدع يتغذى على المستهلك الأول.' } },
          { x: 87.5, y: 53, h: { en: 'Tertiary consumer', ar: 'مستهلك ثالث' }, t: { en: 'The heron eats the secondary consumer. It is the top carnivore here.', ar: 'مالك الحزين يتغذى على المستهلك الثاني، وهو في قمة هذه السلسلة.' } },
        ],
        tip: { en: 'Producers make their own food. Consumers cannot, so they eat other living things.', ar: 'المنتجات تصنع غذاءها بنفسها، أما المستهلكات فلا تستطيع، لذلك تتغذى على كائنات أخرى.' } },

      { type: 'sort', title: { en: 'Where does it live?', ar: 'أين يعيش؟' },
        groups: [ { en: 'Nile River', ar: 'نهر النيل' }, { en: 'Desert', ar: 'الصحراء' } ],
        items: [
          { t: { en: 'Nile tilapia', ar: 'سمك البلطي' }, g: 0 },
          { t: { en: 'Nile perch', ar: 'سمك قشر البياض' }, g: 0 },
          { t: { en: 'algae', ar: 'الطحالب' }, g: 0 },
          { t: { en: 'crocodile', ar: 'التمساح' }, g: 0 },
          { t: { en: 'jerboa', ar: 'الجربوع' }, g: 1 },
          { t: { en: 'fennec fox', ar: 'ثعلب الفنك' }, g: 1 },
          { t: { en: 'shrubs', ar: 'الشجيرات' }, g: 1 },
          { t: { en: 'horned viper', ar: 'الأفعى المقرنة' }, g: 1 },
        ],
        explain: { en: 'Fish, algae and crocodiles need water. Jerboas, fennec foxes and vipers are desert animals.', ar: 'الأسماك والطحالب والتماسيح تحتاج إلى الماء، أما الجربوع وثعلب الفنك والأفعى المقرنة فحيوانات صحراوية.' } },

      { type: 'example', title: { en: 'Think: a missing link', ar: 'فكّر: حلقة مفقودة' },
        problem: { en: 'What would happen if the Nile tilapia disappeared from the river?', ar: 'ماذا يحدث إذا اختفى سمك البلطي من النهر؟' },
        steps: [
          { en: 'The Nile perch eats tilapia, so it loses its food.', ar: 'سمك قشر البياض يأكل البلطي، فيفقد غذاءه.' },
          { en: 'The number of Nile perch goes down.', ar: 'يقل عدد أسماك قشر البياض.' },
          { en: 'Crocodiles find less food too.', ar: 'وتجد التماسيح غذاءً أقل أيضًا.' },
          { en: 'Algae are not eaten, so they can grow too much.', ar: 'لا يأكل أحد الطحالب، فقد تنمو بكثرة زائدة.' },
        ],
        answer: { en: 'The whole chain is upset. We call this an imbalance in the environment.', ar: 'تضطرب السلسلة كلها، ونسمي ذلك خللًا في التوازن البيئي.' },
        tip: { en: 'Every living thing matters. Do not overfish, hunt wild animals or throw rubbish in the Nile.', ar: 'كل كائن حي مهم. لا تُفرط في الصيد، ولا تصطد الحيوانات البرية، ولا تُلقِ المخلفات في النيل.' } },

      { type: 'mcq', title: { en: 'Check', ar: 'تحقَّق' },
        question: { en: 'Which is the correct order of a desert food chain?', ar: 'ما الترتيب الصحيح لسلسلة غذائية في الصحراء؟' },
        options: [
          { en: 'Jerboa → fennec fox → shrubs → snake', ar: 'الجربوع ← ثعلب الفنك ← الشجيرات ← الثعبان' },
          { en: 'Shrubs → jerboa → snake → fennec fox', ar: 'الشجيرات ← الجربوع ← الثعبان ← ثعلب الفنك' },
          { en: 'Snake → shrubs → jerboa → fennec fox', ar: 'الثعبان ← الشجيرات ← الجربوع ← ثعلب الفنك' },
          { en: 'Algae → crocodile → tilapia → Nile perch', ar: 'الطحالب ← التمساح ← البلطي ← قشر البياض' },
        ], answer: 1,
        explain: { en: 'Start with the plant, then the herbivore, then the carnivores.', ar: 'نبدأ بالنبات، ثم آكل الأعشاب، ثم آكلات اللحوم.' } },

      { type: 'truefalse', title: { en: 'True or false?', ar: 'صواب أم خطأ؟' },
        statements: [
          { s: { en: 'A food chain begins with a top carnivore.', ar: 'تبدأ السلسلة الغذائية بآكل لحوم في القمة.' }, answer: false,
            explain: { en: 'It begins with plants or algae. Top carnivores are at the end.', ar: 'تبدأ بالنباتات أو الطحالب، وآكلات اللحوم التي في القمة تكون في نهايتها.' } },
          { s: { en: 'Tilapia fish are herbivores in the Nile food chain.', ar: 'سمك البلطي من آكلات الأعشاب في سلسلة غذاء النيل.' }, answer: true,
            explain: { en: 'Tilapia feed on algae and water plants.', ar: 'يتغذى البلطي على الطحالب والنباتات المائية.' } },
          { s: { en: 'If one living thing disappears, the other living things are not affected.', ar: 'إذا اختفى كائن حي لا تتأثر الكائنات الأخرى.' }, answer: false,
            explain: { en: 'Living things depend on each other, so the chain becomes unbalanced.', ar: 'الكائنات الحية يعتمد بعضها على بعض، فيختل توازن السلسلة.' } },
        ] },
    ],
    recap: [
      { en: 'Nile: algae → Nile tilapia → Nile perch → Nile crocodile.', ar: 'النيل: الطحالب ← البلطي ← قشر البياض ← تمساح النيل.' },
      { en: 'Desert: shrubs → jerboa → snake → fennec fox or Egyptian vulture.', ar: 'الصحراء: الشجيرات ← الجربوع ← الثعبان ← ثعلب الفنك أو الرخمة المصرية.' },
      { en: 'Producers make food; consumers eat others. If one link is lost, the balance is upset.', ar: 'المنتجات تصنع الغذاء والمستهلكات تتغذى على غيرها، وإذا فُقدت حلقة اختل التوازن.' },
    ],
  },

  // ───────────────────────────── Chapter 9 · Properties of Solutions ─────────────────────────────
  {
    id: 'u9l1', no: '1',
    title: { en: 'Grouping Solutions', ar: 'تصنيف المحاليل' },
    minutes: 15, ready: true,
    objectives: [
      { en: 'Explain what a solution is', ar: 'أوضّح المقصود بالمحلول' },
      { en: 'Group solutions into acidic, neutral and alkaline', ar: 'أصنّف المحاليل إلى حمضية ومتعادلة وقلوية' },
      { en: 'Use red and blue litmus paper to test a solution', ar: 'أستخدم ورق عباد الشمس الأحمر والأزرق لاختبار المحلول' },
    ],
    vocab: [
      { en: 'solution', ar: 'محلول' },
      { en: 'acidic solution', ar: 'محلول حمضي' },
      { en: 'neutral solution', ar: 'محلول متعادل' },
      { en: 'alkaline solution', ar: 'محلول قلوي' },
      { en: 'litmus paper', ar: 'ورق عباد الشمس' },
    ],
    slides: [
      { type: 'concept', title: { en: 'What is a solution?', ar: 'ما المحلول؟' },
        text: { en: 'Add a spoon of sugar to a glass of water and stir. The sugar spreads out and disappears from sight.', ar: 'أضف ملعقة سكر إلى كوب ماء وقلّب. ينتشر السكر ويختفي عن النظر.' },
        icon: 'assets/icons/science/b-test-tube.svg',
        points: [
          { h: { en: 'Dissolving', ar: 'الذوبان' }, t: { en: 'The sugar dissolved completely in the water.', ar: 'ذاب السكر ذوبانًا تامًا في الماء.' } },
          { h: { en: 'A new mixture', ar: 'مخلوط جديد' }, t: { en: 'The mixture is called sugar solution.', ar: 'يُسمّى المخلوط الناتج محلول السكر.' } },
          { h: { en: 'They look alike', ar: 'متشابهة في الشكل' }, t: { en: 'Many clear solutions look just like water, but they have different properties.', ar: 'كثير من المحاليل الشفافة تشبه الماء تمامًا، لكن خواصها مختلفة.' } },
        ],
        note: { en: 'A solution is a mixture formed by dissolving a substance completely in another substance.', ar: 'المحلول مخلوط يتكوّن من ذوبان مادة ذوبانًا تامًا في مادة أخرى.' } },

      { type: 'reveal', title: { en: 'Three groups of solutions', ar: 'ثلاث مجموعات من المحاليل' },
        text: { en: 'Tap each card.', ar: 'اضغط على كل بطاقة.' },
        cards: [
          { h: { en: 'Acidic', ar: 'محاليل حمضية' }, t: { en: 'Lemon juice, vinegar, hydrochloric acid, carbonated (soda) water.', ar: 'عصير الليمون، والخل، وحمض الهيدروكلوريك، والمياه الغازية.' }, icon: 'assets/icons/science/b-lemon.svg' },
          { h: { en: 'Neutral', ar: 'محاليل متعادلة' }, t: { en: 'Salt water, sugar water, distilled water.', ar: 'الماء والملح، والماء والسكر، والماء المقطر.' }, icon: 'assets/icons/science/b-salt.svg' },
          { h: { en: 'Alkaline', ar: 'محاليل قلوية' }, t: { en: 'Soapy water, limewater, baking soda solution, ammonia solution.', ar: 'ماء الصابون، وماء الجير، ومحلول صودا الخبز، ومحلول النشادر.' }, icon: 'assets/icons/science/b-soap.svg' },
        ] },

      { type: 'concept', title: { en: 'Litmus paper', ar: 'ورق عباد الشمس' },
        text: { en: 'Litmus strips after testing: some turned red, some turned blue.', ar: 'شرائط عباد الشمس بعد الاختبار: بعضها تحوّل إلى الأحمر وبعضها إلى الأزرق.' },
        image: 'media/science/b/litmus-paper.webp',
        points: [
          { h: { en: 'A detection tool', ar: 'أداة كشف' }, t: { en: 'It tells us if a solution is acidic, alkaline or neutral.', ar: 'تحدد ما إذا كان المحلول حمضيًا أم قلويًا أم متعادلًا.' } },
          { h: { en: 'Two colours', ar: 'لونان' }, t: { en: 'It comes as red litmus paper and blue litmus paper.', ar: 'يوجد منه ورق عباد شمس أحمر وورق عباد شمس أزرق.' } },
          { h: { en: 'Watch the change', ar: 'راقب التغيّر' }, t: { en: 'The colour changes according to the type of solution.', ar: 'يتغيّر لونه حسب نوع المحلول.' } },
        ],
        note: { en: 'Never taste or smell a solution to find out what it is. Use litmus paper.', ar: 'لا تتذوق أي محلول ولا تشمّه لتعرف نوعه، بل استخدم ورق عباد الشمس.' } },

      { type: 'table', title: { en: 'Reading litmus paper', ar: 'قراءة ورق عباد الشمس' },
        head: [ '', { en: 'Acidic', ar: 'حمضي' }, { en: 'Neutral', ar: 'متعادل' }, { en: 'Alkaline', ar: 'قلوي' } ],
        rows: [
          [ { en: 'Blue litmus', ar: 'ورق أزرق' }, { en: 'turns red', ar: 'يتحول إلى الأحمر' }, { en: 'no change', ar: 'لا يتغيّر' }, { en: 'no change', ar: 'لا يتغيّر' } ],
          [ { en: 'Red litmus', ar: 'ورق أحمر' }, { en: 'no change', ar: 'لا يتغيّر' }, { en: 'no change', ar: 'لا يتغيّر' }, { en: 'turns blue', ar: 'يتحول إلى الأزرق' } ],
        ],
        note: { en: 'Acid: red. Alkali: blue. Neutral: nothing changes.', ar: 'الحمض: أحمر، والقلوي: أزرق، والمتعادل: لا يتغير شيء.' } },

      { type: 'diagram', title: { en: 'Three beakers, three results', ar: 'ثلاث كؤوس وثلاث نتائج' },
        text: { en: 'Each beaker has a red strip and a blue strip. The top of each strip shows its first colour.', ar: 'في كل كأس شريط أحمر وشريط أزرق، والجزء العلوي من كل شريط يبيّن لونه الأصلي.' },
        image: 'media/science/b/litmus-results.svg',
        spots: [
          { x: 20, y: 68, h: { en: 'Acidic (lemon juice)', ar: 'حمضي (عصير ليمون)' }, t: { en: 'The blue strip turned red. The red strip stayed red.', ar: 'تحوّل الشريط الأزرق إلى الأحمر، وبقي الأحمر أحمر.' } },
          { x: 51, y: 68, h: { en: 'Neutral (salt water)', ar: 'متعادل (ماء وملح)' }, t: { en: 'Neither strip changed.', ar: 'لم يتغير لون أي من الشريطين.' } },
          { x: 82, y: 68, h: { en: 'Alkaline (soapy water)', ar: 'قلوي (ماء الصابون)' }, t: { en: 'The red strip turned blue. The blue strip stayed blue.', ar: 'تحوّل الشريط الأحمر إلى الأزرق، وبقي الأزرق أزرق.' } },
        ] },

      { type: 'example', title: { en: 'Activity: sort five solutions', ar: 'نشاط: صنّف خمسة محاليل' },
        problem: { en: 'Five tubes hold salt water, carbonated water, dilute hydrochloric acid, baking soda solution and dilute ammonia solution. Which is which type?', ar: 'خمس أنابيب بها: ماء وملح، ومياه غازية، وحمض هيدروكلوريك مخفف، ومحلول صودا الخبز، ومحلول نشادر مخفف. ما نوع كل منها؟' },
        steps: [
          { en: 'Lay five pairs of strips on a table: one red and one blue in each pair.', ar: 'ضع خمس مجموعات من الشرائط على المنضدة، في كل مجموعة شريط أحمر وشريط أزرق.' },
          { en: 'With a glass rod, put one drop of the first solution on both strips of the first pair.', ar: 'بساق زجاجية، ضع قطرة من المحلول الأول على شريطي المجموعة الأولى.' },
          { en: 'Wash the rod with water and dry it. Repeat with the next solution.', ar: 'اغسل الساق بالماء وجففها، ثم كرر مع المحلول التالي.' },
          { en: 'Record the colour of every strip.', ar: 'سجّل لون كل شريط.' },
        ],
        answer: { en: 'Acidic: carbonated water, hydrochloric acid. Neutral: salt water. Alkaline: baking soda solution, ammonia solution.', ar: 'حمضية: المياه الغازية وحمض الهيدروكلوريك. متعادل: الماء والملح. قلوية: محلول صودا الخبز ومحلول النشادر.' },
        tip: { en: 'Safety: wear safety goggles, keep the room well ventilated, and wash the glass rod every time you change the solution.', ar: 'الأمان: ارتدِ النظارة الواقية، وتأكد من تهوية الغرفة جيدًا، واغسل الساق الزجاجية كلما غيّرت المحلول.' } },

      { type: 'sort', title: { en: 'Acidic, neutral or alkaline?', ar: 'حمضي أم متعادل أم قلوي؟' },
        groups: [ { en: 'Acidic', ar: 'حمضي' }, { en: 'Neutral', ar: 'متعادل' }, { en: 'Alkaline', ar: 'قلوي' } ],
        items: [
          { t: { en: 'lemon juice', ar: 'عصير الليمون' }, g: 0 },
          { t: { en: 'vinegar', ar: 'الخل' }, g: 0 },
          { t: { en: 'carbonated water', ar: 'المياه الغازية' }, g: 0 },
          { t: { en: 'salt water', ar: 'الماء والملح' }, g: 1 },
          { t: { en: 'sugar water', ar: 'الماء والسكر' }, g: 1 },
          { t: { en: 'distilled water', ar: 'الماء المقطر' }, g: 1 },
          { t: { en: 'soapy water', ar: 'ماء الصابون' }, g: 2 },
          { t: { en: 'limewater', ar: 'ماء الجير' }, g: 2 },
          { t: { en: 'baking soda solution', ar: 'محلول صودا الخبز' }, g: 2 },
        ],
        explain: { en: 'Sour things such as lemon and vinegar are acidic. Soap and baking soda are alkaline.', ar: 'الأشياء الحامضة الطعم مثل الليمون والخل حمضية، والصابون وصودا الخبز قلوية.' } },

      { type: 'mcq', title: { en: 'Check', ar: 'تحقَّق' },
        question: { en: 'A solution turns red litmus blue and does not change blue litmus. What type is it?', ar: 'محلول يحوّل ورق عباد الشمس الأحمر إلى الأزرق، ولا يغيّر الأزرق. ما نوعه؟' },
        options: [ { en: 'Acidic', ar: 'حمضي' }, { en: 'Neutral', ar: 'متعادل' }, { en: 'Alkaline', ar: 'قلوي' } ], answer: 2,
        explain: { en: 'Turning red litmus blue is the sign of an alkaline solution.', ar: 'تحويل الورق الأحمر إلى الأزرق علامة المحلول القلوي.' } },

      { type: 'truefalse', title: { en: 'True or false?', ar: 'صواب أم خطأ؟' },
        statements: [
          { s: { en: 'A neutral solution changes the colour of both litmus papers.', ar: 'المحلول المتعادل يغيّر لون ورقتي عباد الشمس.' }, answer: false,
            explain: { en: 'A neutral solution changes neither of them.', ar: 'المحلول المتعادل لا يغيّر لون أي منهما.' } },
          { s: { en: 'Vinegar turns blue litmus paper red.', ar: 'الخل يحوّل ورق عباد الشمس الأزرق إلى الأحمر.' }, answer: true,
            explain: { en: 'Vinegar is acidic.', ar: 'الخل محلول حمضي.' } },
          { s: { en: 'It is safe to taste a solution to find out if it is acidic.', ar: 'من الآمن تذوق المحلول لمعرفة هل هو حمضي.' }, answer: false,
            explain: { en: 'Never taste lab solutions. Use litmus paper.', ar: 'لا تتذوق محاليل المعمل أبدًا، واستخدم ورق عباد الشمس.' } },
        ] },
    ],
    recap: [
      { en: 'A solution forms when a substance dissolves completely in another.', ar: 'يتكوّن المحلول عندما تذوب مادة ذوبانًا تامًا في مادة أخرى.' },
      { en: 'Solutions are acidic, neutral or alkaline.', ar: 'المحاليل حمضية أو متعادلة أو قلوية.' },
      { en: 'Litmus: acid turns blue paper red; alkali turns red paper blue; neutral changes nothing.', ar: 'عباد الشمس: الحمض يحوّل الأزرق إلى أحمر، والقلوي يحوّل الأحمر إلى أزرق، والمتعادل لا يغيّر شيئًا.' },
    ],
  },

  {
    id: 'u9l2', no: '2',
    title: { en: 'What Is Dissolved in Solutions', ar: 'ما الذي يذوب في المحاليل' },
    minutes: 14, ready: true,
    objectives: [
      { en: 'Explain that a dissolved substance is still in the solution', ar: 'أوضّح أن المادة الذائبة ما زالت موجودة في المحلول' },
      { en: 'Separate a dissolved solid from a solution by evaporation', ar: 'أفصل المادة الصلبة الذائبة عن المحلول بالتبخير' },
      { en: 'Predict what is left after evaporation when the dissolved substance is a solid or a gas', ar: 'أتوقّع ما يتبقى بعد التبخير إذا كانت المادة الذائبة صلبة أو غازية' },
    ],
    vocab: [
      { en: 'dissolved substance', ar: 'المادة الذائبة' },
      { en: 'evaporation', ar: 'التبخير' },
      { en: 'evaporating dish', ar: 'جفنة التبخير' },
      { en: 'wire gauze', ar: 'شبكة سلكية' },
      { en: 'pungent smell', ar: 'رائحة نفاذة' },
    ],
    slides: [
      { type: 'concept', title: { en: 'Where did the sugar go?', ar: 'أين ذهب السكر؟' },
        icon: 'assets/icons/science/b-salt.svg',
        points: [
          { h: { en: 'Only out of sight', ar: 'اختفى عن النظر فقط' }, t: { en: 'The sugar did not vanish. It broke into pieces far too small to see.', ar: 'لم يختفِ السكر، بل انقسم إلى أجزاء صغيرة جدًا لا تُرى.' } },
          { h: { en: 'Still there', ar: 'ما زال موجودًا' }, t: { en: 'Sugar water from your kitchen tastes sweet, so the sugar is still in it.', ar: 'الماء المحلّى في مطبخكم طعمه حلو، إذن السكر ما زال فيه.' } },
          { h: { en: 'Get it back', ar: 'استرجعه' }, t: { en: 'We can separate a dissolved substance from the solution by evaporation.', ar: 'نستطيع فصل المادة الذائبة عن المحلول بالتبخير.' } },
        ],
        note: { en: 'Evaporation: heating a solution until its water turns into vapour that rises into the air.', ar: 'التبخير: تسخين المحلول حتى يتحول الماء إلى بخار يتصاعد في الهواء.' } },

      { type: 'reveal', title: { en: 'What is dissolved in it?', ar: 'ما الذي ذاب فيه؟' },
        text: { en: 'Some solutions hide a solid. Others hide a gas. Tap each card.', ar: 'بعض المحاليل بها مادة صلبة ذائبة، وبعضها به غاز ذائب. اضغط على كل بطاقة.' },
        cards: [
          { h: { en: 'Carbonated water', ar: 'المياه الغازية' }, t: { en: 'Carbon dioxide gas dissolved in water.', ar: 'غاز ثاني أكسيد الكربون ذائب في الماء.' }, icon: 'assets/icons/science/b-bubbles.svg' },
          { h: { en: 'Hydrochloric acid', ar: 'حمض الهيدروكلوريك' }, t: { en: 'Hydrogen chloride gas dissolved in water.', ar: 'غاز كلوريد الهيدروجين ذائب في الماء.' }, icon: 'assets/icons/science/b-test-tube.svg' },
          { h: { en: 'Ammonia solution', ar: 'محلول النشادر' }, t: { en: 'Ammonia gas dissolved in water. It has a pungent smell.', ar: 'غاز النشادر ذائب في الماء، وله رائحة نفاذة.' }, icon: 'assets/icons/science/b-dash.svg' },
          { h: { en: 'Salt water', ar: 'الماء والملح' }, t: { en: 'Table salt, a solid, dissolved in water.', ar: 'ملح الطعام، وهو مادة صلبة، ذائب في الماء.' }, icon: 'assets/icons/science/b-salt.svg' },
        ] },

      { type: 'example', title: { en: 'Activity: evaporate two solutions', ar: 'نشاط: تبخير محلولين' },
        problem: { en: 'What is left in the dish after we evaporate salt water, and after we evaporate carbonated water?', ar: 'ماذا يتبقى في الجفنة بعد تبخير الماء والملح، وبعد تبخير المياه الغازية؟' },
        steps: [
          { en: 'Use a pipette to put some salt water into an evaporating dish.', ar: 'استخدم ماصة لنقل قليل من الماء والملح إلى جفنة التبخير.' },
          { en: 'Heat it gently on a wire gauze over a small gas stove until the water starts to evaporate.', ar: 'سخّنه بهدوء على شبكة سلكية فوق موقد غاز صغير حتى يبدأ الماء في التبخر.' },
          { en: 'Turn off the flame while a little liquid is still left. The heat left in the dish dries it.', ar: 'أطفئ اللهب وما زال قليل من السائل متبقيًا، فتجففه الحرارة المتبقية في الجفنة.' },
          { en: 'Repeat with carbonated water in a clean dish and compare.', ar: 'كرر التجربة مع المياه الغازية في جفنة نظيفة وقارن.' },
        ],
        answer: { en: 'Salt water leaves white salt in the dish. Carbonated water leaves nothing: the gas escaped into the air with the water vapour.', ar: 'الماء والملح يترك ملحًا أبيض في الجفنة، أما المياه الغازية فلا تترك شيئًا؛ لأن الغاز تصاعد في الهواء مع بخار الماء.' },
        tip: { en: 'Safety: wear goggles. Do not put your face over the dish or breathe the vapour. Do not touch the dish until it has cooled.', ar: 'الأمان: ارتدِ النظارة الواقية، ولا تقرّب وجهك من الجفنة ولا تستنشق البخار، ولا تلمس الجفنة حتى تبرد.' } },

      { type: 'diagram', title: { en: 'Solid or gas?', ar: 'صلب أم غاز؟' },
        image: 'media/science/b/evaporation-dishes.svg',
        spots: [
          { x: 26, y: 53, h: { en: 'Salt water dish', ar: 'جفنة الماء والملح' }, t: { en: 'The dissolved substance is a solid, so it stays at the bottom.', ar: 'المادة الذائبة صلبة، فتبقى في قاع الجفنة.' } },
          { x: 26, y: 13, h: { en: 'Water vapour', ar: 'بخار الماء' }, t: { en: 'Only the water leaves as vapour.', ar: 'الماء وحده يتصاعد في صورة بخار.' } },
          { x: 74, y: 53, h: { en: 'Carbonated water dish', ar: 'جفنة المياه الغازية' }, t: { en: 'The dish ends up empty.', ar: 'تصبح الجفنة فارغة في النهاية.' } },
          { x: 69, y: 13, h: { en: 'Gas escapes', ar: 'الغاز يتصاعد' }, t: { en: 'Carbon dioxide escapes into the air with the water vapour.', ar: 'يتصاعد ثاني أكسيد الكربون في الهواء مع بخار الماء.' } },
          { x: 26, y: 87, h: { en: 'Gentle heat', ar: 'تسخين هادئ' }, t: { en: 'A small flame under a wire gauze heats the dish slowly.', ar: 'لهب صغير تحت شبكة سلكية يسخّن الجفنة ببطء.' } },
        ] },

      { type: 'table', title: { en: 'What remains?', ar: 'ماذا يتبقى؟' },
        head: [ { en: 'Dissolved substance', ar: 'المادة الذائبة' }, { en: 'Examples', ar: 'أمثلة' }, { en: 'After evaporation', ar: 'بعد التبخير' } ],
        rows: [
          [ { en: 'A solid', ar: 'مادة صلبة' }, { en: 'table salt, baking soda, sugar', ar: 'ملح الطعام، صودا الخبز، السكر' }, { en: 'It stays at the bottom of the dish.', ar: 'تبقى في قاع الجفنة.' } ],
          [ { en: 'A gas', ar: 'غاز' }, { en: 'carbon dioxide, hydrogen chloride, ammonia', ar: 'ثاني أكسيد الكربون، كلوريد الهيدروجين، النشادر' }, { en: 'Nothing is left. The gas escapes with the water vapour.', ar: 'لا يتبقى شيء؛ يتصاعد الغاز مع بخار الماء.' } ],
        ] },

      { type: 'sort', title: { en: 'Something left or nothing left?', ar: 'يتبقى شيء أم لا يتبقى شيء؟' },
        text: { en: 'Each solution is evaporated in a dish.', ar: 'يُبخَّر كل محلول في جفنة.' },
        groups: [ { en: 'A solid is left', ar: 'تتبقى مادة صلبة' }, { en: 'Nothing is left', ar: 'لا يتبقى شيء' } ],
        items: [
          { t: { en: 'salt water', ar: 'الماء والملح' }, g: 0 },
          { t: { en: 'baking soda solution', ar: 'محلول صودا الخبز' }, g: 0 },
          { t: { en: 'sugar water', ar: 'الماء والسكر' }, g: 0 },
          { t: { en: 'carbonated water', ar: 'المياه الغازية' }, g: 1 },
          { t: { en: 'dilute hydrochloric acid', ar: 'حمض الهيدروكلوريك المخفف' }, g: 1 },
          { t: { en: 'dilute ammonia solution', ar: 'محلول النشادر المخفف' }, g: 1 },
        ],
        explain: { en: 'Dissolved solids stay behind. Dissolved gases escape.', ar: 'المواد الصلبة الذائبة تتبقى، والغازات الذائبة تتصاعد.' } },

      { type: 'mcq', title: { en: 'Check', ar: 'تحقَّق' },
        question: { en: 'Why is the dish empty after we evaporate dilute hydrochloric acid?', ar: 'لماذا تصبح الجفنة فارغة بعد تبخير حمض الهيدروكلوريك المخفف؟' },
        options: [
          { en: 'Nothing was dissolved in it', ar: 'لأنه لم تكن به مادة ذائبة' },
          { en: 'The dissolved substance was a gas that escaped', ar: 'لأن المادة الذائبة غاز تصاعد في الهواء' },
          { en: 'The dish melted', ar: 'لأن الجفنة انصهرت' },
        ], answer: 1,
        explain: { en: 'Hydrochloric acid is hydrogen chloride gas in water. The gas escapes with the vapour.', ar: 'حمض الهيدروكلوريك هو غاز كلوريد الهيدروجين ذائب في الماء، ويتصاعد الغاز مع البخار.' } },

      { type: 'truefalse', title: { en: 'True or false?', ar: 'صواب أم خطأ؟' },
        statements: [
          { s: { en: 'We turn off the flame while a little liquid is still left in the dish.', ar: 'نطفئ اللهب وما زال قليل من السائل في الجفنة.' }, answer: true,
            explain: { en: 'The heat left in the dish finishes the job safely.', ar: 'الحرارة المتبقية في الجفنة تكمل التجفيف بأمان.' } },
          { s: { en: 'When sugar dissolves, it is gone forever.', ar: 'عندما يذوب السكر يختفي إلى الأبد.' }, answer: false,
            explain: { en: 'It is only out of sight. Evaporation can get it back.', ar: 'إنه مختفٍ عن النظر فقط، ويمكن استرجاعه بالتبخير.' } },
          { s: { en: 'To smell the vapour, put your nose close to the hot dish.', ar: 'لتشم البخار، قرّب أنفك من الجفنة الساخنة.' }, answer: false,
            explain: { en: 'Never do this. Keep your face away and never breathe the vapour.', ar: 'لا تفعل ذلك أبدًا؛ أبعد وجهك ولا تستنشق البخار.' } },
        ] },

      { type: 'input', title: { en: 'Type the answer', ar: 'اكتب الإجابة' },
        question: { en: 'What solid is left in the dish when salt water is evaporated?', ar: 'ما المادة الصلبة التي تتبقى في الجفنة عند تبخير الماء والملح؟' },
        answer: 'salt', accept: [ 'salt', 'table salt', 'the salt', 'ملح', 'الملح', 'ملح الطعام' ],
        explain: { en: 'Salt is a dissolved solid, so it stays behind.', ar: 'الملح مادة صلبة ذائبة، فيتبقى في الجفنة.' } },
    ],
    recap: [
      { en: 'A dissolved substance is still in the solution, just too small to see.', ar: 'المادة الذائبة ما زالت في المحلول، لكنها صغيرة جدًا فلا تُرى.' },
      { en: 'Evaporation separates a dissolved solid: it stays in the dish.', ar: 'التبخير يفصل المادة الصلبة الذائبة، فتبقى في الجفنة.' },
      { en: 'A dissolved gas escapes with the water vapour, so nothing is left.', ar: 'الغاز الذائب يتصاعد مع بخار الماء، فلا يتبقى شيء.' },
    ],
  },

  // ───────────────────────────── Chapter 10 · Reaction Between Solutions and Metals ─────────────────────────────
  {
    id: 'u10l1', no: '1',
    title: { en: 'Aqueous Solutions and Metals', ar: 'المحاليل المائية والفلزات' },
    minutes: 14, ready: true,
    objectives: [
      { en: 'Describe metals and give examples', ar: 'أصف الفلزات وأذكر أمثلة لها' },
      { en: 'Describe the effect of dilute hydrochloric acid on aluminium and iron', ar: 'أصف تأثير حمض الهيدروكلوريك المخفف على الألومنيوم والحديد' },
      { en: 'Infer that a chemical reaction happens when gas bubbles rise', ar: 'أستنتج حدوث تفاعل كيميائي من تصاعد فقاعات الغاز' },
    ],
    vocab: [
      { en: 'metal', ar: 'فلز' },
      { en: 'aqueous solution', ar: 'محلول مائي' },
      { en: 'dilute hydrochloric acid', ar: 'حمض الهيدروكلوريك المخفف' },
      { en: 'gas bubbles', ar: 'فقاعات غازية' },
      { en: 'steel wool', ar: 'سلك المواعين (صوف الصلب)' },
    ],
    slides: [
      { type: 'concept', title: { en: 'Metals around us', ar: 'الفلزات من حولنا' },
        text: { en: 'A piece of pure aluminium. Look how it shines.', ar: 'قطعة من الألومنيوم النقي. لاحظ لمعانها.' },
        image: 'media/science/b/aluminium.webp',
        points: [
          { h: { en: 'Examples', ar: 'أمثلة' }, t: { en: 'Iron, aluminium and gold are metals we use every day.', ar: 'الحديد والألومنيوم والذهب فلزات نستخدمها كل يوم.' } },
          { h: { en: 'Shiny and strong', ar: 'لامعة وقوية' }, t: { en: 'Metals shine and are very strong.', ar: 'الفلزات لامعة وقوية جدًا.' } },
          { h: { en: 'Mostly solid', ar: 'معظمها صلب' }, t: { en: 'Most metals are solid at room temperature.', ar: 'معظم الفلزات صلبة في درجة حرارة الغرفة.' } },
        ],
        note: { en: 'Metals are shiny, very strong materials, and most of them are solids.', ar: 'الفلزات مواد لامعة وقوية جدًا، ومعظمها صلب.' } },

      { type: 'reveal', title: { en: 'Three metals', ar: 'ثلاثة فلزات' },
        text: { en: 'Tap each card.', ar: 'اضغط على كل بطاقة.' },
        cards: [
          { h: { en: 'Iron', ar: 'الحديد' }, t: { en: 'Very strong. Used in buildings, bridges, tools and steel wool.', ar: 'قوي جدًا، يُستخدم في المباني والكباري والأدوات وسلك المواعين.' }, icon: 'assets/icons/science/b-nut-bolt.svg' },
          { h: { en: 'Aluminium', ar: 'الألومنيوم' }, t: { en: 'Light and shiny. Used in foil, cans, pots and window frames.', ar: 'خفيف ولامع، يُستخدم في ورق التغليف والعلب والأواني وإطارات النوافذ.' }, image: 'media/science/b/aluminium.webp' },
          { h: { en: 'Gold', ar: 'الذهب' }, t: { en: 'Keeps its shine for thousands of years. Used in jewellery.', ar: 'يحتفظ بلمعانه آلاف السنين، ويُستخدم في الحُلي.' }, image: 'media/science/b/gold.webp' },
        ] },

      { type: 'concept', title: { en: 'Aqueous solutions and metals', ar: 'المحاليل المائية والفلزات' },
        icon: 'assets/icons/science/b-test-tube.svg',
        points: [
          { h: { en: 'Aqueous solution', ar: 'المحلول المائي' }, t: { en: 'A solution that contains water.', ar: 'محلول يحتوي على الماء.' } },
          { h: { en: 'Some can react', ar: 'بعضها يتفاعل' }, t: { en: 'Some aqueous solutions react with certain metals.', ar: 'بعض المحاليل المائية تتفاعل مع فلزات معينة.' } },
          { h: { en: 'Acid and metal', ar: 'الحمض والفلز' }, t: { en: 'Dilute hydrochloric acid reacts with aluminium and iron. Gas bubbles appear.', ar: 'حمض الهيدروكلوريك المخفف يتفاعل مع الألومنيوم والحديد، وتظهر فقاعات غازية.' } },
        ] },

      { type: 'example', title: { en: 'Activity: acid or water?', ar: 'نشاط: حمض أم ماء؟' },
        problem: { en: 'What happens to aluminium and iron in dilute hydrochloric acid, and in water?', ar: 'ماذا يحدث للألومنيوم والحديد في حمض الهيدروكلوريك المخفف، وفي الماء؟' },
        steps: [
          { en: 'Put two equal pieces of aluminium in two test tubes.', ar: 'ضع قطعتين متساويتين من الألومنيوم في أنبوبتي اختبار.' },
          { en: 'Divide some steel wool (iron) into two balls and put them in two more tubes.', ar: 'قسّم قليلًا من سلك المواعين (حديد) إلى كرتين، وضعهما في أنبوبتين أخريين.' },
          { en: 'With a pipette, add dilute hydrochloric acid to one aluminium tube and one steel wool tube.', ar: 'بالماصة، أضف حمض الهيدروكلوريك المخفف إلى أنبوبة ألومنيوم وأنبوبة سلك مواعين.' },
          { en: 'Add water to the other two tubes. Watch all four tubes for a few minutes.', ar: 'أضف الماء إلى الأنبوبتين الأخريين، وراقب الأنابيب الأربع بضع دقائق.' },
        ],
        answer: { en: 'Gas bubbles rise from both metals in the acid. Nothing happens in the water.', ar: 'تتصاعد فقاعات غازية من الفلزين في الحمض، ولا يحدث شيء في الماء.' },
        tip: { en: 'Safety: wear goggles and work in a well-ventilated room. If acid touches your skin, wash it at once with plenty of water. Keep flames away: the gas burns.', ar: 'الأمان: ارتدِ النظارة الواقية واعمل في غرفة جيدة التهوية. إذا لامس الحمض جلدك فاغسله فورًا بكمية كبيرة من الماء، وأبعد اللهب لأن الغاز يشتعل.' } },

      { type: 'diagram', title: { en: 'Four test tubes', ar: 'أربع أنابيب اختبار' },
        text: { en: 'Left: dilute hydrochloric acid. Right: water.', ar: 'يسارًا: حمض الهيدروكلوريك المخفف، ويمينًا: الماء.' },
        image: 'media/science/b/metal-acid-tubes.svg',
        spots: [
          { x: 20, y: 62, h: { en: 'Aluminium in acid', ar: 'ألومنيوم في الحمض' }, t: { en: 'Bubbles rise. Aluminium may need a few minutes to start.', ar: 'تتصاعد فقاعات، وقد يحتاج الألومنيوم بضع دقائق ليبدأ التفاعل.' } },
          { x: 40, y: 62, h: { en: 'Iron in acid', ar: 'حديد في الحمض' }, t: { en: 'Bubbles rise from the steel wool.', ar: 'تتصاعد فقاعات من سلك المواعين.' } },
          { x: 60, y: 62, h: { en: 'Aluminium in water', ar: 'ألومنيوم في الماء' }, t: { en: 'No change.', ar: 'لا يحدث تغيّر.' } },
          { x: 80, y: 62, h: { en: 'Iron in water', ar: 'حديد في الماء' }, t: { en: 'No change.', ar: 'لا يحدث تغيّر.' } },
        ] },

      { type: 'concept', title: { en: 'Bubbles are a clue', ar: 'الفقاعات دليل' },
        icon: 'assets/icons/science/b-bubbles.svg',
        points: [
          { h: { en: 'Hydrogen', ar: 'الهيدروجين' }, t: { en: 'The bubbles are hydrogen gas.', ar: 'الفقاعات هي غاز الهيدروجين.' } },
          { h: { en: 'Something new', ar: 'شيء جديد' }, t: { en: 'The hydrogen was not there before. The metal and the acid changed into new substances.', ar: 'لم يكن الهيدروجين موجودًا من قبل؛ فقد تحوّل الفلز والحمض إلى مواد جديدة.' } },
          { h: { en: 'Chemical reaction', ar: 'تفاعل كيميائي' }, t: { en: 'Rising bubbles or new substances tell us a chemical reaction is happening.', ar: 'تصاعد الفقاعات أو تكوّن مواد جديدة يدل على حدوث تفاعل كيميائي.' } },
        ],
        note: { en: 'Some metals, such as aluminium and iron, react with dilute hydrochloric acid. They do not react with water.', ar: 'بعض الفلزات، مثل الألومنيوم والحديد، تتفاعل مع حمض الهيدروكلوريك المخفف، ولا تتفاعل مع الماء.' } },

      { type: 'mcq', title: { en: 'Check', ar: 'تحقَّق' },
        question: { en: 'What happens when we pour water on steel wool?', ar: 'ماذا يحدث عندما نصب الماء على سلك المواعين؟' },
        options: [
          { en: 'Many gas bubbles appear', ar: 'تظهر فقاعات غازية كثيرة' },
          { en: 'No change happens', ar: 'لا يحدث أي تغيّر' },
          { en: 'The steel wool turns into gold', ar: 'يتحول سلك المواعين إلى ذهب' },
        ], answer: 1,
        explain: { en: 'Iron does not react with water in this activity. It reacts with dilute hydrochloric acid.', ar: 'الحديد لا يتفاعل مع الماء في هذا النشاط، بل يتفاعل مع حمض الهيدروكلوريك المخفف.' } },

      { type: 'truefalse', title: { en: 'True or false?', ar: 'صواب أم خطأ؟' },
        statements: [
          { s: { en: 'Most metals are liquids.', ar: 'معظم الفلزات سوائل.' }, answer: false,
            explain: { en: 'Most metals are solid at room temperature.', ar: 'معظم الفلزات صلبة في درجة حرارة الغرفة.' } },
          { s: { en: 'The bubbles from iron in dilute hydrochloric acid are hydrogen.', ar: 'الفقاعات الناتجة من الحديد في حمض الهيدروكلوريك المخفف هي الهيدروجين.' }, answer: true,
            explain: { en: 'The reaction produces hydrogen gas.', ar: 'ينتج من التفاعل غاز الهيدروجين.' } },
          { s: { en: 'Gold reacts with dilute hydrochloric acid and gives bubbles.', ar: 'الذهب يتفاعل مع حمض الهيدروكلوريك المخفف وتتصاعد فقاعات.' }, answer: false,
            explain: { en: 'Gold does not react with it. That is why gold keeps its shine.', ar: 'الذهب لا يتفاعل معه، ولهذا يحتفظ الذهب بلمعانه.' } },
        ] },

      { type: 'input', title: { en: 'Type the answer', ar: 'اكتب الإجابة' },
        question: { en: 'Which gas makes the bubbles when aluminium reacts with dilute hydrochloric acid?', ar: 'ما الغاز الذي يكوّن الفقاعات عند تفاعل الألومنيوم مع حمض الهيدروكلوريك المخفف؟' },
        answer: 'hydrogen', accept: [ 'hydrogen', 'hydrogen gas', 'H2', 'الهيدروجين', 'هيدروجين', 'غاز الهيدروجين' ],
        explain: { en: 'Metals such as aluminium and iron give hydrogen gas with dilute hydrochloric acid.', ar: 'الفلزات مثل الألومنيوم والحديد تعطي غاز الهيدروجين مع حمض الهيدروكلوريك المخفف.' } },
    ],
    recap: [
      { en: 'Metals are shiny, very strong, and most are solid.', ar: 'الفلزات لامعة وقوية جدًا ومعظمها صلب.' },
      { en: 'Aluminium and iron react with dilute hydrochloric acid, giving hydrogen bubbles. Not with water.', ar: 'يتفاعل الألومنيوم والحديد مع حمض الهيدروكلوريك المخفف وتتصاعد فقاعات الهيدروجين، ولا يتفاعلان مع الماء.' },
      { en: 'Rising bubbles are a sign of a chemical reaction.', ar: 'تصاعد الفقاعات علامة على حدوث تفاعل كيميائي.' },
    ],
  },

  {
    id: 'u10l2', no: '2',
    title: { en: 'What Is Left After Evaporation', ar: 'ما الذي يتبقى بعد التبخير' },
    minutes: 13, ready: true,
    objectives: [
      { en: 'Compare the original metal with the substance left after its reaction with acid', ar: 'أقارن بين الفلز الأصلي والمادة المتبقية بعد تفاعله مع الحمض' },
      { en: 'Deduce that chemical reactions make new substances with different properties', ar: 'أستنتج أن التفاعلات الكيميائية تنتج مواد جديدة تختلف خواصها عن المواد الأصلية' },
    ],
    vocab: [
      { en: 'new substance', ar: 'مادة جديدة' },
      { en: 'property', ar: 'خاصية' },
      { en: 'white powder', ar: 'مسحوق أبيض' },
      { en: 'chemical reaction', ar: 'تفاعل كيميائي' },
    ],
    slides: [
      { type: 'concept', title: { en: 'Salt comes back. Does the metal?', ar: 'الملح يعود، فهل يعود الفلز؟' },
        icon: 'assets/icons/science/b-magnifier.svg',
        points: [
          { h: { en: 'Remember', ar: 'تذكّر' }, t: { en: 'When we evaporate salt water, the same salt is left behind.', ar: 'عندما نبخّر الماء والملح يتبقى الملح نفسه.' } },
          { h: { en: 'The question', ar: 'السؤال' }, t: { en: 'Aluminium reacted with dilute hydrochloric acid and seemed to disappear. If we evaporate the liquid, will the shiny metal come back?', ar: 'تفاعل الألومنيوم مع حمض الهيدروكلوريك المخفف وبدا كأنه اختفى. إذا بخّرنا السائل، هل يعود الفلز اللامع؟' } },
        ] },

      { type: 'example', title: { en: 'Activity: invisible changes in a metal', ar: 'نشاط: تغيّرات غير مرئية في الفلز' },
        problem: { en: 'What is left after we evaporate the liquid in which aluminium reacted with acid?', ar: 'ماذا يتبقى بعد تبخير السائل الذي تفاعل فيه الألومنيوم مع الحمض؟' },
        steps: [
          { en: 'Leave a small piece of aluminium in dilute hydrochloric acid until it has completely reacted.', ar: 'اترك قطعة صغيرة من الألومنيوم في حمض الهيدروكلوريك المخفف حتى يتم تفاعلها.' },
          { en: 'Use a pipette to move the liquid into an evaporating dish.', ar: 'انقل السائل بالماصة إلى جفنة التبخير.' },
          { en: 'Heat gently on a wire gauze. Stop heating while a little liquid is left and let it dry.', ar: 'سخّن بهدوء على شبكة سلكية، وتوقف عن التسخين وما زال قليل من السائل متبقيًا، واتركه يجف.' },
          { en: 'Move some of the white powder into a test tube of dilute hydrochloric acid and watch.', ar: 'انقل قليلًا من المسحوق الأبيض إلى أنبوبة بها حمض الهيدروكلوريك المخفف وراقب.' },
        ],
        answer: { en: 'A dry white powder is left, not shiny aluminium. In acid it gives no bubbles. It is a new substance.', ar: 'يتبقى مسحوق أبيض جاف وليس ألومنيوم لامعًا، ولا يعطي فقاعات في الحمض؛ إنه مادة جديدة.' },
        tip: { en: 'Safety: wear goggles, keep your face away from the dish and do not breathe the fumes. Never touch the powder with your hands, and wait for everything to cool.', ar: 'الأمان: ارتدِ النظارة الواقية، وأبعد وجهك عن الجفنة ولا تستنشق الأبخرة، ولا تلمس المسحوق بيديك، وانتظر حتى يبرد كل شيء.' } },

      { type: 'diagram', title: { en: 'From shiny metal to white powder', ar: 'من فلز لامع إلى مسحوق أبيض' },
        image: 'media/science/b/aluminium-powder.svg',
        spots: [
          { x: 19.5, y: 61, h: { en: 'Aluminium', ar: 'الألومنيوم' }, t: { en: 'A shiny metal that reacts with dilute hydrochloric acid.', ar: 'فلز لامع يتفاعل مع حمض الهيدروكلوريك المخفف.' } },
          { x: 56, y: 62, h: { en: 'White powder', ar: 'مسحوق أبيض' }, t: { en: 'What is left in the dish after evaporation.', ar: 'ما يتبقى في الجفنة بعد التبخير.' } },
          { x: 88, y: 58, h: { en: 'Powder in acid', ar: 'المسحوق في الحمض' }, t: { en: 'No bubbles: the powder does not react like aluminium.', ar: 'لا تتصاعد فقاعات؛ فالمسحوق لا يتفاعل كما يتفاعل الألومنيوم.' } },
        ] },

      { type: 'table', title: { en: 'Metal or new substance?', ar: 'فلز أم مادة جديدة؟' },
        head: [ '', { en: 'Original aluminium', ar: 'الألومنيوم الأصلي' }, { en: 'Powder left after evaporation', ar: 'المسحوق المتبقي بعد التبخير' } ],
        rows: [
          [ { en: 'Looks', ar: 'المظهر' }, { en: 'shiny, silver-grey', ar: 'لامع، رمادي فضي' }, { en: 'dull and white', ar: 'باهت وأبيض' } ],
          [ { en: 'Form', ar: 'الشكل' }, { en: 'a solid piece', ar: 'قطعة صلبة' }, { en: 'a dry powder', ar: 'مسحوق جاف' } ],
          [ { en: 'With dilute hydrochloric acid', ar: 'مع حمض الهيدروكلوريك المخفف' }, { en: 'reacts, gas bubbles', ar: 'يتفاعل وتتصاعد فقاعات' }, { en: 'no bubbles', ar: 'لا تتصاعد فقاعات' } ],
        ],
        note: { en: 'Different properties mean a different substance.', ar: 'اختلاف الخواص يعني أنها مادة مختلفة.' } },

      { type: 'concept', title: { en: 'Not lost, but changed', ar: 'لم يُفقد بل تغيّر' },
        icon: 'assets/icons/science/b-test-tube.svg',
        points: [
          { h: { en: 'Dissolving salt', ar: 'ذوبان الملح' }, t: { en: 'The salt comes back unchanged. No new substance forms.', ar: 'يعود الملح كما هو، ولا تتكوّن مادة جديدة.' } },
          { h: { en: 'Metal in acid', ar: 'الفلز في الحمض' }, t: { en: 'The aluminium did not disappear. It reacted and became a new substance.', ar: 'لم يختفِ الألومنيوم، بل تفاعل وتحوّل إلى مادة جديدة.' } },
        ],
        note: { en: 'When a metal reacts with an acid, it changes into a new substance with different properties.', ar: 'عندما يتفاعل الفلز مع الحمض يتحول إلى مادة جديدة لها خواص مختلفة.' } },

      { type: 'sort', title: { en: 'Does a new substance form?', ar: 'هل تتكوّن مادة جديدة؟' },
        groups: [ { en: 'A new substance forms', ar: 'تتكوّن مادة جديدة' }, { en: 'No new substance', ar: 'لا تتكوّن مادة جديدة' } ],
        items: [
          { t: { en: 'aluminium in dilute hydrochloric acid', ar: 'الألومنيوم في حمض الهيدروكلوريك المخفف' }, g: 0 },
          { t: { en: 'steel wool in dilute hydrochloric acid', ar: 'سلك المواعين في حمض الهيدروكلوريك المخفف' }, g: 0 },
          { t: { en: 'salt dissolving in water', ar: 'ذوبان الملح في الماء' }, g: 1 },
          { t: { en: 'sugar dissolving in water', ar: 'ذوبان السكر في الماء' }, g: 1 },
          { t: { en: 'aluminium in water', ar: 'الألومنيوم في الماء' }, g: 1 },
        ],
        explain: { en: 'Only the metals in acid reacted. Dissolving salt or sugar makes nothing new.', ar: 'الفلزات في الحمض فقط هي التي تفاعلت، أما ذوبان الملح أو السكر فلا ينتج مادة جديدة.' } },

      { type: 'mcq', title: { en: 'Check', ar: 'تحقَّق' },
        question: { en: 'Aluminium reacted with dilute hydrochloric acid, and the liquid was evaporated. What is left in the dish?', ar: 'تفاعل الألومنيوم مع حمض الهيدروكلوريك المخفف، ثم بُخّر السائل. ماذا يتبقى في الجفنة؟' },
        options: [
          { en: 'Shiny aluminium', ar: 'ألومنيوم لامع' },
          { en: 'A dry white powder', ar: 'مسحوق أبيض جاف' },
          { en: 'A blue solid', ar: 'مادة صلبة زرقاء' },
          { en: 'Nothing at all', ar: 'لا شيء على الإطلاق' },
        ], answer: 1,
        explain: { en: 'A white powder is left. It is a new substance, not aluminium.', ar: 'يتبقى مسحوق أبيض، وهو مادة جديدة وليس ألومنيوم.' } },

      { type: 'truefalse', title: { en: 'True or false?', ar: 'صواب أم خطأ؟' },
        statements: [
          { s: { en: 'The shiny aluminium comes back after evaporation.', ar: 'يعود الألومنيوم اللامع بعد التبخير.' }, answer: false,
            explain: { en: 'A white powder is left instead.', ar: 'يتبقى بدلًا منه مسحوق أبيض.' } },
          { s: { en: 'The white powder gives bubbles in acid, just like aluminium.', ar: 'المسحوق الأبيض تتصاعد منه فقاعات في الحمض مثل الألومنيوم.' }, answer: false,
            explain: { en: 'It gives no bubbles. Its properties are different.', ar: 'لا تتصاعد منه فقاعات، فخواصه مختلفة.' } },
          { s: { en: 'A chemical reaction makes new substances with new properties.', ar: 'التفاعل الكيميائي ينتج مواد جديدة لها خواص جديدة.' }, answer: true,
            explain: { en: 'That is how we know a reaction happened.', ar: 'وهكذا نعرف أن تفاعلًا قد حدث.' } },
        ] },

      { type: 'blanks', title: { en: 'Fill the gaps', ar: 'أكمل الفراغات' },
        text: { en: 'Use the words in the box.', ar: 'استخدم الكلمات الموجودة في الصندوق.' },
        sentence: {
          en: 'When aluminium reacts with dilute hydrochloric acid, gas [[bubbles]] rise.\nAfter evaporation, a white [[powder]] is left.\nIt is a [[new]] substance with different [[properties]].',
          ar: 'عندما يتفاعل الألومنيوم مع حمض الهيدروكلوريك المخفف تتصاعد [[فقاعات]] غازية.\nبعد التبخير يتبقى [[مسحوق]] أبيض.\nإنه مادة [[جديدة]] لها [[خواص]] مختلفة.',
        },
        bank: [
          { en: 'bubbles', ar: 'فقاعات' }, { en: 'powder', ar: 'مسحوق' }, { en: 'new', ar: 'جديدة' },
          { en: 'properties', ar: 'خواص' }, { en: 'shiny', ar: 'لامعة' },
        ],
        explain: { en: 'Bubbles and a new substance with new properties: a chemical reaction.', ar: 'فقاعات ومادة جديدة لها خواص جديدة: هذا تفاعل كيميائي.' } },
    ],
    recap: [
      { en: 'After aluminium reacts with acid, evaporation leaves a white powder, not the metal.', ar: 'بعد تفاعل الألومنيوم مع الحمض يترك التبخير مسحوقًا أبيض وليس الفلز.' },
      { en: 'The powder looks different and does not react with acid: it is a new substance.', ar: 'المسحوق مختلف في مظهره ولا يتفاعل مع الحمض؛ فهو مادة جديدة.' },
      { en: 'Chemical reactions make new substances with different properties.', ar: 'التفاعلات الكيميائية تنتج مواد جديدة لها خواص مختلفة.' },
    ],
  },
]);

/* Chapter covers and one-line summaries for chapters 5 to 10 (the units themselves are defined in science.js). */
(function () {
  var info = {
    u5: { image: 'media/science/b/photosynthesis.svg', summary: { en: 'How green plants use light to make food, and how they exchange gases with the air.', ar: 'كيف تستخدم النباتات الخضراء الضوء لصنع غذائها، وكيف تتبادل الغازات مع الهواء.' } },
    u6: { image: 'media/science/b/water-path.svg', summary: { en: 'The journey of water: from the roots, up the stem, and out of the leaves.', ar: 'رحلة الماء: من الجذور عبر الساق ثم خروجه من الأوراق.' } },
    u7: { image: 'media/science/b/chain-grass-owl.svg', summary: { en: 'Who eats whom, and how living things are linked by air and water.', ar: 'من يأكل من، وكيف ترتبط الكائنات الحية عن طريق الهواء والماء.' } },
    u8: { image: 'media/science/b/nile-crocodile.webp', summary: { en: 'Food chains in the Egyptian desert and in the Nile, and why balance matters.', ar: 'السلاسل الغذائية في الصحراء المصرية وفي نهر النيل، وأهمية التوازن.' } },
    u9: { image: 'media/science/b/litmus-paper.webp', summary: { en: 'Acidic, neutral and alkaline solutions, and what evaporation leaves behind.', ar: 'المحاليل الحمضية والمتعادلة والقلوية، وما يتبقى بعد التبخير.' } },
    u10: { image: 'media/science/b/metal-acid-tubes.svg', summary: { en: 'How some metals react with acid to make bubbles and new substances.', ar: 'كيف تتفاعل بعض الفلزات مع الحمض فتتكوّن فقاعات ومواد جديدة.' } }
  };
  G6.find('science').units.forEach(function (u) { if (info[u.id]) { u.image = info[u.id].image; u.summary = info[u.id].summary; } });
})();

// ───────────────────────────── Chapter quizzes ─────────────────────────────

G6.quiz('science', 'u5', [
  { type: 'mcq', q: { en: 'What is photosynthesis?', ar: 'ما المقصود بالبناء الضوئي؟' },
    options: [
      { en: 'Green plants using light to make food in their leaves', ar: 'استخدام النباتات الخضراء للضوء لصنع الغذاء في أوراقها' },
      { en: 'Plants losing water vapour from their leaves', ar: 'فقد النباتات بخار الماء من أوراقها' },
      { en: 'Animals eating plants', ar: 'تغذّي الحيوانات على النباتات' },
      { en: 'Roots absorbing water', ar: 'امتصاص الجذور للماء' },
    ], answer: 0, explain: { en: 'Photosynthesis is how green plants make their food using light.', ar: 'البناء الضوئي هو طريقة صنع النباتات الخضراء غذاءها باستخدام الضوء.' }, lesson: 'u5l1' },
  { type: 'mcq', q: { en: 'Which three things does a plant need for photosynthesis?', ar: 'ما الأشياء الثلاثة التي يحتاجها النبات في البناء الضوئي؟' },
    options: [
      { en: 'Light, water and carbon dioxide', ar: 'الضوء والماء وثاني أكسيد الكربون' },
      { en: 'Light, oxygen and starch', ar: 'الضوء والأكسجين والنشا' },
      { en: 'Water, sugar and nitrogen', ar: 'الماء والسكر والنيتروجين' },
      { en: 'Soil, oxygen and darkness', ar: 'التربة والأكسجين والظلام' },
    ], answer: 0, explain: { en: 'Light, water and carbon dioxide go in; sugar and oxygen come out.', ar: 'يدخل الضوء والماء وثاني أكسيد الكربون، ويخرج السكر والأكسجين.' }, lesson: 'u5l1' },
  { type: 'mcq', q: { en: 'A leaf with starch is tested with iodine solution. What colour appears?', ar: 'اختُبرت ورقة بها نشا بمحلول اليود. ما اللون الذي يظهر؟' },
    options: [ { en: 'Blue-black', ar: 'الأزرق الداكن' }, { en: 'Brown', ar: 'البني' }, { en: 'Red', ar: 'الأحمر' }, { en: 'Yellow', ar: 'الأصفر' } ],
    answer: 0, explain: { en: 'Iodine turns blue-black with starch.', ar: 'يتحول اليود إلى الأزرق الداكن مع النشا.' }, lesson: 'u5l1' },
  { type: 'truefalse', q: { en: 'In the starch test, ethanol removes the green colour from the leaf.', ar: 'في اختبار النشا يزيل الإيثانول اللون الأخضر من الورقة.' },
    answer: true, explain: { en: 'Then the iodine colour change is easy to see.', ar: 'وبذلك يسهل رؤية تغيّر لون اليود.' }, lesson: 'u5l1' },
  { type: 'truefalse', q: { en: 'It is safe to heat ethanol directly over a flame.', ar: 'من الآمن تسخين الإيثانول على اللهب مباشرة.' },
    answer: false, explain: { en: 'Ethanol catches fire easily. Warm it only in hot water.', ar: 'الإيثانول سريع الاشتعال، فيُسخَّن في الماء الساخن فقط.' }, lesson: 'u5l1' },
  { type: 'input', q: { en: 'The sugar a leaf makes is stored as …', ar: 'السكر الذي تصنعه الورقة يُخزَّن في صورة …' },
    answer: 'starch', accept: [ 'starch', 'النشا', 'نشا' ], explain: { en: 'Leaves store their sugar as starch.', ar: 'تخزّن الأوراق السكر في صورة نشا.' }, lesson: 'u5l1' },
  { type: 'mcq', q: { en: 'What does a plant give out in the daytime, in sunlight?', ar: 'ماذا يطلق النبات أثناء النهار في ضوء الشمس؟' },
    options: [ { en: 'More oxygen', ar: 'أكسجين أكثر' }, { en: 'More carbon dioxide', ar: 'ثاني أكسيد كربون أكثر' }, { en: 'Starch', ar: 'النشا' } ],
    answer: 0, explain: { en: 'In light, photosynthesis is faster than respiration, so the plant releases oxygen.', ar: 'في الضوء يكون البناء الضوئي أسرع من التنفس، فيطلق النبات الأكسجين.' }, lesson: 'u5l2' },
  { type: 'truefalse', q: { en: 'At night, a plant stops photosynthesis but keeps breathing.', ar: 'أثناء الليل يتوقف النبات عن البناء الضوئي لكنه يستمر في التنفس.' },
    answer: true, explain: { en: 'There is no light at night, but respiration never stops.', ar: 'لا يوجد ضوء ليلًا، لكن التنفس لا يتوقف.' }, lesson: 'u5l2' },
  { type: 'mcq', q: { en: 'In the plant-in-a-bag activity, what happened after one hour in the sun?', ar: 'في نشاط النبات داخل الكيس، ماذا حدث بعد ساعة في الشمس؟' },
    options: [
      { en: 'Oxygen went up and carbon dioxide went down', ar: 'زاد الأكسجين وقلّ ثاني أكسيد الكربون' },
      { en: 'Oxygen went down and carbon dioxide went up', ar: 'قلّ الأكسجين وزاد ثاني أكسيد الكربون' },
      { en: 'Nothing changed', ar: 'لم يتغير شيء' },
    ], answer: 0, explain: { en: 'The plant took in carbon dioxide and gave out oxygen.', ar: 'أخذ النبات ثاني أكسيد الكربون وأطلق الأكسجين.' }, lesson: 'u5l2' },
  { type: 'input', q: { en: 'Which gas does a plant take in from the air to make food?', ar: 'ما الغاز الذي يأخذه النبات من الهواء ليصنع غذاءه؟' },
    answer: 'carbon dioxide', accept: [ 'carbon dioxide', 'CO2', 'ثاني أكسيد الكربون', 'ثانى أكسيد الكربون', 'ثاني اكسيد الكربون', 'غاز ثاني أكسيد الكربون' ],
    explain: { en: 'Carbon dioxide enters the leaves from the air.', ar: 'يدخل ثاني أكسيد الكربون إلى الأوراق من الهواء.' }, lesson: 'u5l2' },
]);

G6.quiz('science', 'u6', [
  { type: 'mcq', q: { en: 'What is transpiration?', ar: 'ما المقصود بالنتح؟' },
    options: [
      { en: 'A plant losing water as vapour to the air', ar: 'فقد النبات للماء في صورة بخار إلى الهواء' },
      { en: 'A plant making food', ar: 'صنع النبات لغذائه' },
      { en: 'Roots growing in the soil', ar: 'نمو الجذور في التربة' },
      { en: 'Rain falling on leaves', ar: 'سقوط المطر على الأوراق' },
    ], answer: 0, explain: { en: 'Transpiration: the plant loses its extra water as vapour.', ar: 'النتح: يفقد النبات الماء الزائد في صورة بخار.' }, lesson: 'u6l1' },
  { type: 'input', q: { en: 'What are the tiny pores in leaves that let water vapour out called?', ar: 'ماذا تُسمّى الفتحات الدقيقة في الأوراق التي يخرج منها بخار الماء؟' },
    answer: 'stomata', accept: [ 'stomata', 'stoma', 'the stomata', 'الثغور', 'ثغور', 'الثغر' ], explain: { en: 'Stomata act as exits for water vapour.', ar: 'الثغور مخارج لبخار الماء.' }, lesson: 'u6l1' },
  { type: 'truefalse', q: { en: 'Most stomata are on the upper surface of the leaf.', ar: 'توجد معظم الثغور في السطح العلوي للورقة.' },
    answer: false, explain: { en: 'Most stomata are on the lower surface.', ar: 'توجد معظم الثغور في السطح السفلي.' }, lesson: 'u6l1' },
  { type: 'truefalse', q: { en: 'A plant uses only a small part of the water it absorbs in photosynthesis.', ar: 'يستخدم النبات جزءًا صغيرًا فقط من الماء الذي يمتصه في البناء الضوئي.' },
    answer: true, explain: { en: 'The rest is lost by transpiration.', ar: 'ويُفقد الباقي بالنتح.' }, lesson: 'u6l1' },
  { type: 'mcq', q: { en: 'A leafy plant covered with a clear bag stands in the sun for a few hours. What do you see?', ar: 'نبات بأوراقه مغطى بكيس شفاف ووُضع في الشمس بضع ساعات. ماذا تلاحظ؟' },
    options: [
      { en: 'Water drops inside the bag', ar: 'قطرات ماء داخل الكيس' },
      { en: 'The bag fills with smoke', ar: 'يمتلئ الكيس بالدخان' },
      { en: 'Nothing at all', ar: 'لا شيء على الإطلاق' },
    ], answer: 0, explain: { en: 'Water vapour from the leaves condenses on the bag.', ar: 'يتكثف بخار الماء الخارج من الأوراق على الكيس.' }, lesson: 'u6l1' },
  { type: 'mcq', q: { en: 'In which order does water move inside a plant?', ar: 'بأي ترتيب ينتقل الماء داخل النبات؟' },
    options: [
      { en: 'Roots → stem → leaves', ar: 'الجذور ← الساق ← الأوراق' },
      { en: 'Leaves → stem → roots', ar: 'الأوراق ← الساق ← الجذور' },
      { en: 'Stem → roots → leaves', ar: 'الساق ← الجذور ← الأوراق' },
      { en: 'Leaves → roots → stem', ar: 'الأوراق ← الجذور ← الساق' },
    ], answer: 0, explain: { en: 'Roots absorb, the stem carries, the leaves receive.', ar: 'الجذور تمتص، والساق تنقل، والأوراق تستقبل.' }, lesson: 'u6l2' },
  { type: 'mcq', q: { en: 'What carries water from the roots up to the leaves?', ar: 'ما الذي ينقل الماء من الجذور إلى الأوراق؟' },
    options: [ { en: 'Xylem vessels', ar: 'الأوعية الخشبية' }, { en: 'Stomata', ar: 'الثغور' }, { en: 'Flowers', ar: 'الأزهار' } ],
    answer: 0, explain: { en: 'Xylem vessels are thin tubes from the roots to the leaf tips.', ar: 'الأوعية الخشبية أنابيب رفيعة من الجذور حتى أطراف الأوراق.' }, lesson: 'u6l2' },
  { type: 'truefalse', q: { en: 'A plant with its roots in red water gets red veins in its leaves.', ar: 'النبات الموضوعة جذوره في ماء أحمر تتلون عروق أوراقه بالأحمر.' },
    answer: true, explain: { en: 'The coloured water travels all the way up to the leaves.', ar: 'ينتقل الماء الملوّن حتى يصل إلى الأوراق.' }, lesson: 'u6l2' },
  { type: 'truefalse', q: { en: 'The water tubes are found only in the roots.', ar: 'توجد أنابيب نقل الماء في الجذور فقط.' },
    answer: false, explain: { en: 'They run through the roots, the stem and the leaves.', ar: 'تمتد في الجذور والساق والأوراق.' }, lesson: 'u6l2' },
  { type: 'mcq', q: { en: 'A wilted plant is watered. What happens after a while?', ar: 'رُوي نبات ذابل. ماذا يحدث بعد فترة؟' },
    options: [
      { en: 'Its leaves recover and stand up', ar: 'تستعيد أوراقه حالتها' },
      { en: 'Its roots turn into leaves', ar: 'تتحول جذوره إلى أوراق' },
      { en: 'It stops transpiration forever', ar: 'يتوقف عن النتح إلى الأبد' },
    ], answer: 0, explain: { en: 'Water travels up to the leaves, so they recover.', ar: 'ينتقل الماء إلى الأوراق فتستعيد حالتها.' }, lesson: 'u6l2' },
]);

G6.quiz('science', 'u7', [
  { type: 'mcq', q: { en: 'What does a food chain show?', ar: 'ماذا توضّح السلسلة الغذائية؟' },
    options: [
      { en: 'How energy passes from one living thing to another', ar: 'انتقال الطاقة من كائن حي إلى آخر' },
      { en: 'How water moves in a plant', ar: 'انتقال الماء في النبات' },
      { en: 'How rain forms', ar: 'كيف يتكوّن المطر' },
    ], answer: 0, explain: { en: 'A food chain shows the transfer of energy by feeding.', ar: 'السلسلة الغذائية توضّح انتقال الطاقة عن طريق التغذية.' }, lesson: 'u7l1' },
  { type: 'mcq', q: { en: 'Every food chain begins with …', ar: 'تبدأ كل سلسلة غذائية بـ …' },
    options: [ { en: 'a plant or algae', ar: 'نبات أو طحالب' }, { en: 'a herbivore', ar: 'آكل أعشاب' }, { en: 'a carnivore', ar: 'آكل لحوم' }, { en: 'an eagle', ar: 'نسر' } ],
    answer: 0, explain: { en: 'Plants and algae make their own food, so they come first.', ar: 'النباتات والطحالب تصنع غذاءها بنفسها، لذلك تأتي أولًا.' }, lesson: 'u7l1' },
  { type: 'mcq', q: { en: 'Which animal is a herbivore?', ar: 'أي الحيوانات الآتية آكل أعشاب؟' },
    options: [ { en: 'Gazelle', ar: 'الغزال' }, { en: 'Eagle', ar: 'النسر' }, { en: 'Snake', ar: 'الثعبان' }, { en: 'Frog', ar: 'الضفدع' } ],
    answer: 0, explain: { en: 'Gazelles eat plants.', ar: 'الغزال يتغذى على النباتات.' }, lesson: 'u7l1' },
  { type: 'mcq', q: { en: 'Which is a correct food chain?', ar: 'أيٌّ مما يلي سلسلة غذائية صحيحة؟' },
    options: [
      { en: 'Grass → grasshopper → frog', ar: 'الحشائش ← الجرادة ← الضفدع' },
      { en: 'Frog → grasshopper → grass', ar: 'الضفدع ← الجرادة ← الحشائش' },
      { en: 'Grasshopper → grass → frog', ar: 'الجرادة ← الحشائش ← الضفدع' },
    ], answer: 0, explain: { en: 'Plant first, then the herbivore, then the carnivore.', ar: 'النبات أولًا، ثم آكل الأعشاب، ثم آكل اللحوم.' }, lesson: 'u7l1' },
  { type: 'truefalse', q: { en: 'In a food chain, the arrow points from the eaten to the eater.', ar: 'في السلسلة الغذائية يتجه السهم من المأكول إلى الآكل.' },
    answer: true, explain: { en: 'The arrow shows the way energy moves.', ar: 'يوضّح السهم اتجاه انتقال الطاقة.' }, lesson: 'u7l1' },
  { type: 'input', q: { en: 'Animals that eat other animals are called …', ar: 'الحيوانات التي تتغذى على حيوانات أخرى تُسمّى …' },
    answer: 'carnivores', accept: [ 'carnivores', 'carnivore', 'آكلات اللحوم', 'آكلات لحوم', 'آكل اللحوم', 'آكل لحوم', 'اكلات اللحوم' ],
    explain: { en: 'Eagles, snakes and frogs are carnivores.', ar: 'النسر والثعبان والضفدع من آكلات اللحوم.' }, lesson: 'u7l1' },
  { type: 'mcq', q: { en: 'Which gas do plants produce that animals use in respiration?', ar: 'ما الغاز الذي تنتجه النباتات وتستخدمه الحيوانات في التنفس؟' },
    options: [ { en: 'Oxygen', ar: 'الأكسجين' }, { en: 'Carbon dioxide', ar: 'ثاني أكسيد الكربون' }, { en: 'Water vapour', ar: 'بخار الماء' } ],
    answer: 0, explain: { en: 'Plants give out oxygen; animals breathe it in.', ar: 'تطلق النباتات الأكسجين وتستنشقه الحيوانات.' }, lesson: 'u7l2' },
  { type: 'truefalse', q: { en: 'If all plants disappeared from a place, the oxygen there would increase.', ar: 'إذا اختفت كل النباتات من مكان ما تزيد كمية الأكسجين فيه.' },
    answer: false, explain: { en: 'Oxygen would decrease and carbon dioxide would increase.', ar: 'تقل كمية الأكسجين وتزيد كمية ثاني أكسيد الكربون.' }, lesson: 'u7l2' },
  { type: 'mcq', q: { en: 'How do plants take part in the water cycle?', ar: 'كيف تشارك النباتات في دورة الماء؟' },
    options: [
      { en: 'Roots absorb water and leaves release water vapour', ar: 'تمتص الجذور الماء وتطلق الأوراق بخار الماء' },
      { en: 'Leaves make rain', ar: 'تصنع الأوراق المطر' },
      { en: 'Plants do not take part', ar: 'لا تشارك النباتات فيها' },
    ], answer: 0, explain: { en: 'Absorption and transpiration move water from the soil to the air.', ar: 'الامتصاص والنتح ينقلان الماء من التربة إلى الهواء.' }, lesson: 'u7l2' },
  { type: 'truefalse', q: { en: 'Transpiration increases the amount of water vapour in the air.', ar: 'النتح يزيد كمية بخار الماء في الهواء.' },
    answer: true, explain: { en: 'Leaves release water vapour into the air.', ar: 'تطلق الأوراق بخار الماء إلى الهواء.' }, lesson: 'u7l2' },
]);

G6.quiz('science', 'u8', [
  { type: 'mcq', q: { en: 'Which is the Nile River food chain?', ar: 'أيٌّ مما يلي سلسلة غذائية في نهر النيل؟' },
    options: [
      { en: 'Algae → Nile tilapia → Nile perch → Nile crocodile', ar: 'الطحالب ← البلطي ← قشر البياض ← تمساح النيل' },
      { en: 'Nile crocodile → Nile perch → Nile tilapia → algae', ar: 'تمساح النيل ← قشر البياض ← البلطي ← الطحالب' },
      { en: 'Shrubs → jerboa → snake → fennec fox', ar: 'الشجيرات ← الجربوع ← الثعبان ← ثعلب الفنك' },
      { en: 'Nile tilapia → algae → crocodile → Nile perch', ar: 'البلطي ← الطحالب ← التمساح ← قشر البياض' },
    ], answer: 0, explain: { en: 'It starts with algae and ends with the crocodile.', ar: 'تبدأ بالطحالب وتنتهي بالتمساح.' }, lesson: 'u8l1' },
  { type: 'mcq', q: { en: 'In the Nile food chain, the Nile tilapia is a …', ar: 'في سلسلة غذاء النيل، سمك البلطي …' },
    options: [ { en: 'herbivore', ar: 'آكل أعشاب' }, { en: 'top carnivore', ar: 'آكل لحوم في القمة' }, { en: 'producer', ar: 'كائن منتج' } ],
    answer: 0, explain: { en: 'Tilapia eat algae and water plants.', ar: 'يتغذى البلطي على الطحالب والنباتات المائية.' }, lesson: 'u8l1' },
  { type: 'mcq', q: { en: 'Which animal is at the top of a desert food chain?', ar: 'أي الحيوانات الآتية في قمة سلسلة غذائية صحراوية؟' },
    options: [ { en: 'Fennec fox', ar: 'ثعلب الفنك' }, { en: 'Jerboa', ar: 'الجربوع' }, { en: 'Grasshopper', ar: 'الجرادة' }, { en: 'Nile tilapia', ar: 'سمك البلطي' } ],
    answer: 0, explain: { en: 'Fennec foxes and Egyptian vultures are top carnivores in the desert.', ar: 'ثعلب الفنك والرخمة المصرية في قمة السلسلة الصحراوية.' }, lesson: 'u8l1' },
  { type: 'mcq', q: { en: 'A small desert rodent that eats shrubs and is eaten by snakes is the …', ar: 'قارض صحراوي صغير يتغذى على الشجيرات وتأكله الثعابين هو …' },
    options: [ { en: 'jerboa', ar: 'الجربوع' }, { en: 'heron', ar: 'مالك الحزين' }, { en: 'Nile perch', ar: 'قشر البياض' } ],
    answer: 0, explain: { en: 'The jerboa is a desert herbivore.', ar: 'الجربوع من آكلات الأعشاب في الصحراء.' }, lesson: 'u8l1' },
  { type: 'truefalse', q: { en: 'Desert food chains and Nile food chains both begin with plants or algae.', ar: 'تبدأ السلاسل الغذائية في الصحراء وفي النيل كلتاهما بالنباتات أو الطحالب.' },
    answer: true, explain: { en: 'Every food chain begins with a producer.', ar: 'تبدأ كل سلسلة غذائية بكائن منتج.' }, lesson: 'u8l1' },
  { type: 'truefalse', q: { en: 'If the Nile tilapia disappeared, the Nile perch would not be affected.', ar: 'إذا اختفى سمك البلطي فلن يتأثر سمك قشر البياض.' },
    answer: false, explain: { en: 'The Nile perch eats tilapia, so it would lose its food.', ar: 'قشر البياض يأكل البلطي، فسيفقد غذاءه.' }, lesson: 'u8l1' },
  { type: 'mcq', q: { en: 'Papyrus → grasshopper → frog → heron. Which one is the producer?', ar: 'البردي ← الجرادة ← الضفدع ← مالك الحزين. أيها الكائن المنتج؟' },
    options: [ { en: 'Papyrus', ar: 'البردي' }, { en: 'Grasshopper', ar: 'الجرادة' }, { en: 'Heron', ar: 'مالك الحزين' } ],
    answer: 0, explain: { en: 'Papyrus is a plant: it makes its own food.', ar: 'البردي نبات يصنع غذاءه بنفسه.' }, lesson: 'u8l1' },
  { type: 'mcq', q: { en: 'Why must we protect living things in Egypt\'s environments?', ar: 'لماذا يجب أن نحافظ على الكائنات الحية في البيئات المصرية؟' },
    options: [
      { en: 'To keep the food chains in balance', ar: 'للحفاظ على توازن السلاسل الغذائية' },
      { en: 'So that all animals become carnivores', ar: 'حتى تصبح كل الحيوانات آكلات لحوم' },
      { en: 'Because plants do not need animals', ar: 'لأن النباتات لا تحتاج إلى الحيوانات' },
    ], answer: 0, explain: { en: 'Losing one living thing upsets the whole chain.', ar: 'فقد كائن حي واحد يُخل بتوازن السلسلة كلها.' }, lesson: 'u8l1' },
]);

G6.quiz('science', 'u9', [
  { type: 'mcq', q: { en: 'What is a solution?', ar: 'ما المحلول؟' },
    options: [
      { en: 'A mixture formed by dissolving a substance completely in another', ar: 'مخلوط يتكوّن من ذوبان مادة ذوبانًا تامًا في مادة أخرى' },
      { en: 'A solid that does not dissolve', ar: 'مادة صلبة لا تذوب' },
      { en: 'Any liquid with a colour', ar: 'أي سائل ملوّن' },
    ], answer: 0, explain: { en: 'Sugar water is an example of a solution.', ar: 'الماء والسكر مثال على المحلول.' }, lesson: 'u9l1' },
  { type: 'mcq', q: { en: 'What does an acidic solution do to blue litmus paper?', ar: 'ماذا يفعل المحلول الحمضي بورق عباد الشمس الأزرق؟' },
    options: [ { en: 'Turns it red', ar: 'يحوّله إلى الأحمر' }, { en: 'Keeps it blue', ar: 'يبقيه أزرق' }, { en: 'Turns it green', ar: 'يحوّله إلى الأخضر' } ],
    answer: 0, explain: { en: 'Acids turn blue litmus red.', ar: 'الأحماض تحوّل ورق عباد الشمس الأزرق إلى الأحمر.' }, lesson: 'u9l1' },
  { type: 'mcq', q: { en: 'Which solution is alkaline?', ar: 'أي المحاليل الآتية قلوي؟' },
    options: [ { en: 'Soapy water', ar: 'ماء الصابون' }, { en: 'Lemon juice', ar: 'عصير الليمون' }, { en: 'Salt water', ar: 'الماء والملح' }, { en: 'Vinegar', ar: 'الخل' } ],
    answer: 0, explain: { en: 'Soapy water turns red litmus blue.', ar: 'ماء الصابون يحوّل ورق عباد الشمس الأحمر إلى الأزرق.' }, lesson: 'u9l1' },
  { type: 'truefalse', q: { en: 'Salt water does not change the colour of red or blue litmus paper.', ar: 'الماء والملح لا يغيّر لون ورق عباد الشمس الأحمر أو الأزرق.' },
    answer: true, explain: { en: 'Salt water is neutral.', ar: 'الماء والملح محلول متعادل.' }, lesson: 'u9l1' },
  { type: 'input', q: { en: 'Which tool tells us whether a solution is acidic, alkaline or neutral?', ar: 'ما الأداة التي تحدد ما إذا كان المحلول حمضيًا أم قلويًا أم متعادلًا؟' },
    answer: 'litmus paper', accept: [ 'litmus paper', 'litmus', 'litmus papers', 'ورق عباد الشمس', 'عباد الشمس', 'ورقة عباد الشمس', 'ورق تباع الشمس' ],
    explain: { en: 'Litmus paper changes colour according to the type of solution.', ar: 'يتغير لون ورق عباد الشمس حسب نوع المحلول.' }, lesson: 'u9l1' },
  { type: 'truefalse', q: { en: 'We should wash the glass rod every time we test a new solution.', ar: 'يجب غسل الساق الزجاجية في كل مرة نختبر فيها محلولًا جديدًا.' },
    answer: true, explain: { en: 'This stops one solution from mixing with the next.', ar: 'حتى لا يختلط محلول بالمحلول التالي.' }, lesson: 'u9l1' },
  { type: 'mcq', q: { en: 'Salt water is evaporated in a dish. What is left?', ar: 'بُخّر الماء والملح في جفنة. ماذا يتبقى؟' },
    options: [ { en: 'White salt', ar: 'ملح أبيض' }, { en: 'Nothing', ar: 'لا شيء' }, { en: 'Water', ar: 'الماء' } ],
    answer: 0, explain: { en: 'Salt is a dissolved solid, so it stays in the dish.', ar: 'الملح مادة صلبة ذائبة، فيبقى في الجفنة.' }, lesson: 'u9l2' },
  { type: 'mcq', q: { en: 'What is dissolved in carbonated (soda) water?', ar: 'ما الذي يذوب في المياه الغازية؟' },
    options: [ { en: 'Carbon dioxide gas', ar: 'غاز ثاني أكسيد الكربون' }, { en: 'Salt', ar: 'الملح' }, { en: 'Oxygen gas', ar: 'غاز الأكسجين' } ],
    answer: 0, explain: { en: 'Carbonated water is carbon dioxide gas dissolved in water.', ar: 'المياه الغازية هي غاز ثاني أكسيد الكربون ذائب في الماء.' }, lesson: 'u9l2' },
  { type: 'truefalse', q: { en: 'When the dissolved substance is a gas, nothing is left after evaporation.', ar: 'إذا كانت المادة الذائبة غازًا لا يتبقى شيء بعد التبخير.' },
    answer: true, explain: { en: 'The gas escapes into the air with the water vapour.', ar: 'يتصاعد الغاز في الهواء مع بخار الماء.' }, lesson: 'u9l2' },
  { type: 'mcq', q: { en: 'Which is a safe way to work when you evaporate a solution?', ar: 'أي مما يلي طريقة آمنة للعمل عند تبخير محلول؟' },
    options: [
      { en: 'Turn off the flame while a little liquid is still left', ar: 'إطفاء اللهب وما زال قليل من السائل متبقيًا' },
      { en: 'Keep heating strongly until the dish is very hot', ar: 'الاستمرار في التسخين الشديد حتى تسخن الجفنة جدًا' },
      { en: 'Breathe in the vapour to smell it', ar: 'استنشاق البخار لشمّه' },
    ], answer: 0, explain: { en: 'The heat left in the dish finishes drying safely. Never breathe the vapour.', ar: 'الحرارة المتبقية في الجفنة تكمل التجفيف بأمان، ولا تستنشق البخار أبدًا.' }, lesson: 'u9l2' },
]);

G6.quiz('science', 'u10', [
  { type: 'mcq', q: { en: 'Which of these is a metal?', ar: 'أي مما يلي فلز؟' },
    options: [ { en: 'Aluminium', ar: 'الألومنيوم' }, { en: 'Oxygen', ar: 'الأكسجين' }, { en: 'Hydrogen', ar: 'الهيدروجين' }, { en: 'Nitrogen', ar: 'النيتروجين' } ],
    answer: 0, explain: { en: 'Aluminium is a shiny, strong, solid metal. The others are gases.', ar: 'الألومنيوم فلز لامع قوي صلب، أما البقية فغازات.' }, lesson: 'u10l1' },
  { type: 'mcq', q: { en: 'Which sentence describes metals?', ar: 'أي جملة تصف الفلزات؟' },
    options: [
      { en: 'Most of them are solid', ar: 'معظمها صلب' },
      { en: 'Most of them are liquid', ar: 'معظمها سائل' },
      { en: 'All of them react with water', ar: 'جميعها تتفاعل مع الماء' },
    ], answer: 0, explain: { en: 'Metals are shiny, strong, and most are solid.', ar: 'الفلزات لامعة وقوية ومعظمها صلب.' }, lesson: 'u10l1' },
  { type: 'mcq', q: { en: 'Gas bubbles rise when dilute hydrochloric acid is added to …', ar: 'تتصاعد فقاعات غازية عند إضافة حمض الهيدروكلوريك المخفف إلى …' },
    options: [ { en: 'iron', ar: 'الحديد' }, { en: 'gold', ar: 'الذهب' }, { en: 'water', ar: 'الماء' } ],
    answer: 0, explain: { en: 'Iron (and aluminium) react with the acid.', ar: 'الحديد (والألومنيوم) يتفاعل مع الحمض.' }, lesson: 'u10l1' },
  { type: 'input', q: { en: 'Which gas forms the bubbles when iron reacts with dilute hydrochloric acid?', ar: 'ما الغاز الذي يكوّن الفقاعات عند تفاعل الحديد مع حمض الهيدروكلوريك المخفف؟' },
    answer: 'hydrogen', accept: [ 'hydrogen', 'hydrogen gas', 'H2', 'الهيدروجين', 'هيدروجين', 'غاز الهيدروجين' ],
    explain: { en: 'The bubbles are hydrogen gas.', ar: 'الفقاعات هي غاز الهيدروجين.' }, lesson: 'u10l1' },
  { type: 'truefalse', q: { en: 'Aluminium reacts with water and gives many bubbles.', ar: 'يتفاعل الألومنيوم مع الماء وتتصاعد فقاعات كثيرة.' },
    answer: false, explain: { en: 'In the activity, nothing happened in the water tubes.', ar: 'في النشاط لم يحدث شيء في أنابيب الماء.' }, lesson: 'u10l1' },
  { type: 'truefalse', q: { en: 'Rising gas bubbles are a sign that a chemical reaction is happening.', ar: 'تصاعد الفقاعات الغازية علامة على حدوث تفاعل كيميائي.' },
    answer: true, explain: { en: 'A new substance (hydrogen) forms.', ar: 'تتكوّن مادة جديدة (الهيدروجين).' }, lesson: 'u10l1' },
  { type: 'mcq', q: { en: 'What is left after evaporating the liquid in which aluminium reacted with dilute hydrochloric acid?', ar: 'ماذا يتبقى بعد تبخير السائل الذي تفاعل فيه الألومنيوم مع حمض الهيدروكلوريك المخفف؟' },
    options: [ { en: 'A dry white powder', ar: 'مسحوق أبيض جاف' }, { en: 'Shiny aluminium', ar: 'ألومنيوم لامع' }, { en: 'A blue solid', ar: 'مادة صلبة زرقاء' }, { en: 'Gas bubbles', ar: 'فقاعات غازية' } ],
    answer: 0, explain: { en: 'A white powder is left. It is a new substance.', ar: 'يتبقى مسحوق أبيض، وهو مادة جديدة.' }, lesson: 'u10l2' },
  { type: 'mcq', q: { en: 'The white powder is put in dilute hydrochloric acid. What happens?', ar: 'وُضع المسحوق الأبيض في حمض الهيدروكلوريك المخفف. ماذا يحدث؟' },
    options: [ { en: 'No bubbles are produced', ar: 'لا تتصاعد فقاعات' }, { en: 'It reacts like aluminium', ar: 'يتفاعل مثل الألومنيوم' }, { en: 'It explodes', ar: 'ينفجر' } ],
    answer: 0, explain: { en: 'The powder has different properties from aluminium.', ar: 'خواص المسحوق تختلف عن خواص الألومنيوم.' }, lesson: 'u10l2' },
  { type: 'truefalse', q: { en: 'When a metal reacts with an acid, it changes into a new substance with different properties.', ar: 'عندما يتفاعل الفلز مع الحمض يتحول إلى مادة جديدة لها خواص مختلفة.' },
    answer: true, explain: { en: 'That is what a chemical reaction does.', ar: 'هذا ما يحدث في التفاعل الكيميائي.' }, lesson: 'u10l2' },
  { type: 'mcq', q: { en: 'Which change makes a new substance?', ar: 'أي التغيّرات الآتية ينتج مادة جديدة؟' },
    options: [
      { en: 'Aluminium in dilute hydrochloric acid', ar: 'الألومنيوم في حمض الهيدروكلوريك المخفف' },
      { en: 'Salt dissolving in water', ar: 'ذوبان الملح في الماء' },
      { en: 'Sugar dissolving in water', ar: 'ذوبان السكر في الماء' },
    ], answer: 0, explain: { en: 'Dissolved salt or sugar comes back unchanged; the metal does not.', ar: 'الملح أو السكر الذائب يعود كما هو، أما الفلز فلا يعود.' }, lesson: 'u10l2' },
]);
