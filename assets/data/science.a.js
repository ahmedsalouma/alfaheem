/* Science, chapters 1 to 4 (loaded after science.js): Conditions for Burning, Respiration, Digestion,
   Blood Circulation and Excretion. G6.lessons() replaces each lesson stub with the same id; G6.quiz() fills
   each chapter quiz. All explanations, activities, examples and questions are written for this demo.
   Example data (pulse counts and so on) is marked as an example. */

G6.lessons('science', [

  /* ======================= Chapter 1 · Conditions for Burning ======================= */
  {
    id: 'u1l1', no: '1', ready: true, minutes: 12,
    title: { en: 'How Things Burn and Air', ar: 'الاحتراق والهواء' },
    objectives: [
      { en: 'Say what burning (combustion) is', ar: 'توضّح المقصود بالاحتراق' },
      { en: 'Show with an activity that air has a role in burning', ar: 'تستنتج من نشاط أن للهواء دورًا في الاحتراق' },
      { en: 'Explain why a flame needs fresh air to keep burning', ar: 'تفسّر لماذا يحتاج اللهب إلى هواء متجدد ليستمر في الاحتراق' }
    ],
    vocab: [
      { en: 'burning (combustion)', ar: 'الاحتراق' },
      { en: 'atmospheric air', ar: 'الهواء الجوي' },
      { en: 'flame', ar: 'اللهب' },
      { en: 'fresh air', ar: 'هواء متجدد' }
    ],
    slides: [
      {
        type: 'concept',
        title: { en: 'Air is everywhere', ar: 'الهواء في كل مكان' },
        text: { en: 'Air is all around you, but you cannot see it. It has a big job in many things that happen, like burning.', ar: 'الهواء الجوي يحيط بك في كل مكان، لكنك لا تراه. وله دور كبير في عمليات كثيرة، مثل الاحتراق.' },
        image: 'media/science/a/campfire.webp',
        points: [
          { h: { en: 'A fuel', ar: 'مادة تحترق' }, t: { en: 'Something that can burn: wood, candle wax, gas or paper.', ar: 'شيء قابل للاشتعال: الخشب أو شمع الشمعة أو الغاز أو الورق.' } },
          { h: { en: 'Oxygen', ar: 'الأكسجين' }, t: { en: 'A gas in the air. The fuel joins with oxygen when it burns.', ar: 'غاز موجود في الهواء، تتحد معه المادة عندما تحترق.' } },
          { h: { en: 'Heat and light', ar: 'حرارة وضوء' }, t: { en: 'Burning gives out heat and light. That is why a fire is hot and bright.', ar: 'ينتج عن الاحتراق حرارة وضوء، ولهذا تكون النار ساخنة ومضيئة.' } }
        ],
        note: { en: '**Burning (combustion)** is a reaction between oxygen and a substance that gives out heat and light.', ar: '**الاحتراق** تفاعل (اتحاد) بين الأكسجين ومادة ما، ينتج عنه حرارة وضوء.' }
      },
      {
        type: 'example',
        title: { en: 'Activity: a candle under a jar', ar: 'نشاط: شمعة تحت ناقوس' },
        problem: { en: 'You need: a short candle, a glass jar with no bottom, a metal lid, modelling clay and a wooden board. What happens to the flame when the air around it cannot change?', ar: 'تحتاج إلى: شمعة قصيرة، ومخبار زجاجي مفتوح الطرفين، وغطاء معدني، وصلصال، ولوح خشبي. ماذا يحدث للهب عندما لا يتجدد الهواء حوله؟' },
        steps: [
          { en: 'Fix the candle on the board with a little clay. Your teacher lights it.', ar: 'ثبّت الشمعة على اللوح الخشبي بقليل من الصلصال، ويشعلها معلمك.' },
          { en: 'Put the jar over the candle and press its bottom edge into clay so no air gets in from below. Leave the top open: the candle keeps burning.', ar: 'ضع المخبار فوق الشمعة واضغط حافته السفلية في الصلصال حتى لا يدخل الهواء من أسفل، واترك فتحته العلوية مفتوحة: تظل الشمعة مشتعلة.' },
          { en: 'Close the top with the metal lid. The flame gets weaker and soon goes out.', ar: 'أغلق الفتحة العلوية بالغطاء المعدني: يضعف اللهب تدريجيًا ثم ينطفئ بعد فترة قصيرة.' },
          { en: 'Light it again. Leave a small gap in the clay at the bottom and close the top. The flame lasts a little longer, then goes out.', ar: 'أشعل الشمعة مرة أخرى، واترك فتحة صغيرة في الصلصال أسفل المخبار وأغلق الفتحة العلوية: يستمر اللهب مدة أطول قليلًا ثم ينطفئ.' },
          { en: 'Now take the lid off, keeping the gap at the bottom. Air flows in at the bottom and out at the top.', ar: 'ارفع الغطاء مع ترك الفتحة السفلية: يدخل الهواء من أسفل ويخرج من أعلى.' }
        ],
        answer: { en: 'With a gap at the bottom and an open top, the candle keeps burning. Air has a role in burning, and the flame needs fresh air.', ar: 'عند وجود فتحة في الأسفل وفتحة في الأعلى تستمر الشمعة في الاحتراق. للهواء دور في الاحتراق، واللهب يحتاج إلى هواء متجدد.' },
        tip: { en: 'Safety: only your teacher lights the candle. Tie back long hair and never touch the hot jar.', ar: 'للأمان: المعلم فقط هو من يشعل الشمعة. اربط شعرك الطويل، ولا تلمس المخبار الساخن.' }
      },
      {
        type: 'diagram',
        title: { en: 'Three jars, three results', ar: 'ثلاثة مخابير وثلاث نتائج' },
        text: { en: 'Tap each number to see what happens to the flame.', ar: 'اضغط على كل رقم لترى ماذا يحدث للهب.' },
        image: 'media/science/a/candle-jars.webp',
        spots: [
          { x: 16.7, y: 45, h: { en: 'Jar 1: closed', ar: 'المخبار 1: مغلق' }, t: { en: 'No gap and a lid on top. The air inside is used up and the candle goes out soon.', ar: 'لا توجد فتحات والغطاء مغلق. يُستهلك الهواء داخله فتنطفئ الشمعة سريعًا.' } },
          { x: 50, y: 45, h: { en: 'Jar 2: a small gap', ar: 'المخبار 2: فتحة صغيرة' }, t: { en: 'A little air gets in at the bottom, but it cannot flow out at the top. The flame is weak and goes out a bit later.', ar: 'يدخل قليل من الهواء من أسفل لكنه لا يجد مخرجًا من أعلى، فيضعف اللهب وينطفئ بعد وقت أطول قليلًا.' } },
          { x: 83.3, y: 45, h: { en: 'Jar 3: open at both ends', ar: 'المخبار 3: مفتوح من الطرفين' }, t: { en: 'Air keeps flowing through the jar, so the candle keeps burning.', ar: 'يتجدد الهواء باستمرار داخل المخبار، فتستمر الشمعة في الاحتراق.' } },
          { x: 37, y: 76, h: { en: 'Fresh air in', ar: 'دخول هواء متجدد' }, t: { en: 'Fresh air enters through the gap at the bottom.', ar: 'يدخل الهواء المتجدد من الفتحة السفلية.' } },
          { x: 83.3, y: 13, h: { en: 'Used air out', ar: 'خروج الهواء' }, t: { en: 'Hot air rises and leaves through the open top. This makes room for fresh air.', ar: 'يرتفع الهواء الساخن ويخرج من الفتحة العلوية، فيسمح بدخول هواء متجدد.' } }
        ]
      },
      {
        type: 'mcq',
        title: { en: 'Predict', ar: 'توقّع' },
        question: { en: 'Which candle keeps burning the longest?', ar: 'أي شمعة تستمر في الاحتراق أطول مدة؟' },
        options: [
          { en: 'In a jar closed at the top and bottom', ar: 'داخل مخبار مغلق من أعلى ومن أسفل' },
          { en: 'In a jar with a lid and a small gap at the bottom', ar: 'داخل مخبار مغطى وبه فتحة صغيرة من أسفل' },
          { en: 'In a jar open at the top with a gap at the bottom', ar: 'داخل مخبار مفتوح من أعلى وبه فتحة من أسفل' },
          { en: 'They all burn for the same time', ar: 'تحترق جميعها المدة نفسها' }
        ],
        answer: 2,
        explain: { en: 'With two openings, fresh air keeps flowing in and out, so the flame always has the air it needs.', ar: 'مع وجود فتحتين يدخل الهواء المتجدد ويخرج باستمرار، فيجد اللهب دائمًا الهواء الذي يحتاجه.' }
      },
      {
        type: 'concept',
        title: { en: 'Why did the flame go out?', ar: 'لماذا انطفأ اللهب؟' },
        icon: 'assets/icons/science/a-candle.svg',
        points: [
          { h: { en: 'In the closed jar', ar: 'في المخبار المغلق' }, t: { en: 'The flame uses up the air inside. When that air is used, the candle goes out.', ar: 'يستهلك اللهب الهواء الموجود داخل المخبار، وعندما يُستهلك تنطفئ الشمعة.' } },
          { h: { en: 'In the open jar', ar: 'في المخبار المفتوح' }, t: { en: 'Used air leaves and fresh air takes its place all the time, so the candle keeps burning.', ar: 'يخرج الهواء المستهلك ويحل محله هواء متجدد باستمرار، فتستمر الشمعة في الاحتراق.' } }
        ],
        note: { en: 'For things to keep burning, fresh air must keep flowing in and out. Where air is not renewed, things cannot keep burning.', ar: 'لكي تستمر الأشياء في الاحتراق يجب أن يتجدد الهواء باستمرار. وفي المكان الذي لا يتجدد فيه الهواء لا تستمر الأشياء في الاحتراق.' },
        tip: { en: 'The jar did not run out of "air" completely: it ran short of the part of air that burning needs. You will meet it in the next lesson.', ar: 'لم ينفد كل الهواء داخل المخبار، بل نقص الجزء من الهواء الذي يحتاجه الاحتراق. ستتعرف عليه في الدرس القادم.' }
      },
      {
        type: 'sort',
        title: { en: 'Keeps burning or goes out?', ar: 'يستمر في الاحتراق أم ينطفئ؟' },
        groups: [{ en: 'Keeps burning', ar: 'يستمر في الاحتراق' }, { en: 'Goes out', ar: 'ينطفئ' }],
        items: [
          { t: { en: 'A candle on an open table', ar: 'شمعة على طاولة مكشوفة' }, g: 0 },
          { t: { en: 'A campfire in the open air', ar: 'نار مخيم في الهواء الطلق' }, g: 0 },
          { t: { en: 'A candle in a jar open at both ends', ar: 'شمعة في مخبار مفتوح من الطرفين' }, g: 0 },
          { t: { en: 'A candle under a closed glass jar', ar: 'شمعة تحت ناقوس زجاجي مغلق' }, g: 1 },
          { t: { en: 'A small flame covered with a metal lid', ar: 'لهب صغير مغطى بغطاء معدني' }, g: 1 },
          { t: { en: 'A candle in a closed bottle', ar: 'شمعة داخل زجاجة مغلقة' }, g: 1 }
        ],
        explain: { en: 'Flames keep burning only where fresh air can reach them. Covering a flame stops fresh air, so it goes out.', ar: 'يستمر اللهب في الاحتراق فقط حيث يصل إليه هواء متجدد، وتغطيته تمنع وصول الهواء فينطفئ.' }
      },
      {
        type: 'truefalse',
        title: { en: 'True or false?', ar: 'صواب أم خطأ؟' },
        statements: [
          { s: { en: 'Burning gives out heat and light.', ar: 'ينتج عن الاحتراق حرارة وضوء.' }, answer: true, explain: { en: 'That is why a fire warms you and lights up the dark.', ar: 'ولهذا تدفئك النار وتضيء الظلام.' } },
          { s: { en: 'A flame burns brighter in a closed bottle than in the open air.', ar: 'يشتعل اللهب في زجاجة مغلقة أقوى من اشتعاله في الهواء الطلق.' }, answer: false, explain: { en: 'In a closed bottle the air is used up and is not renewed, so the flame gets weaker and goes out.', ar: 'في الزجاجة المغلقة يُستهلك الهواء ولا يتجدد، فيضعف اللهب ثم ينطفئ.' } },
          { s: { en: 'Gaps at the top and bottom of a jar let air flow through it.', ar: 'الفتحات في أعلى المخبار وأسفله تسمح بمرور تيار من الهواء خلاله.' }, answer: true, explain: { en: 'Air comes in at the bottom and leaves at the top, so the candle keeps burning.', ar: 'يدخل الهواء من أسفل ويخرج من أعلى، فتستمر الشمعة في الاحتراق.' } }
        ]
      },
      {
        type: 'blanks',
        title: { en: 'Complete', ar: 'أكمل' },
        text: { en: 'Use the words in the box.', ar: 'استخدم الكلمات في الصندوق.' },
        sentence: {
          en: 'Burning is a reaction between [[oxygen]] and a substance.\nIt gives out heat and [[light]].\nFor things to keep burning, [[fresh]] air must flow in and out.',
          ar: 'الاحتراق تفاعل بين [[الأكسجين]] ومادة ما.\nينتج عنه حرارة و[[ضوء]].\nلكي تستمر الأشياء في الاحتراق يجب أن يدخل ويخرج هواء [[متجدد]].'
        },
        bank: [{ en: 'oxygen', ar: 'الأكسجين' }, { en: 'light', ar: 'ضوء' }, { en: 'fresh', ar: 'متجدد' }, { en: 'water', ar: 'الماء' }],
        explain: { en: 'Burning needs oxygen from fresh air, and it gives out heat and light.', ar: 'يحتاج الاحتراق إلى الأكسجين من الهواء المتجدد، وينتج عنه حرارة وضوء.' }
      }
    ],
    recap: [
      { en: 'Burning (combustion) is a reaction between oxygen and a substance that gives out heat and light.', ar: 'الاحتراق تفاعل بين الأكسجين ومادة ما ينتج عنه حرارة وضوء.' },
      { en: 'Air has a role in burning: a candle in a closed jar soon goes out.', ar: 'للهواء دور في الاحتراق: الشمعة في المخبار المغلق تنطفئ سريعًا.' },
      { en: 'For things to keep burning, fresh air must keep flowing in and out.', ar: 'لكي تستمر الأشياء في الاحتراق يجب أن يتجدد الهواء باستمرار.' }
    ]
  },

  {
    id: 'u1l2', no: '2', ready: true, minutes: 13,
    title: { en: 'The Role of Oxygen', ar: 'دور الأكسجين' },
    objectives: [
      { en: 'Name the main gases in atmospheric air and their amounts', ar: 'تذكر المكونات الرئيسية للهواء الجوي ونسبها' },
      { en: 'Compare the effects of oxygen, nitrogen and carbon dioxide on burning', ar: 'تقارن بين تأثير الأكسجين والنيتروجين وثاني أكسيد الكربون على الاحتراق' },
      { en: 'Conclude that oxygen is needed for burning to continue', ar: 'تستنتج أن الأكسجين ضروري لاستمرار الاحتراق' }
    ],
    vocab: [
      { en: 'oxygen', ar: 'الأكسجين' },
      { en: 'nitrogen', ar: 'النيتروجين' },
      { en: 'carbon dioxide', ar: 'ثاني أكسيد الكربون' },
      { en: 'mixture', ar: 'خليط' }
    ],
    slides: [
      {
        type: 'chart',
        title: { en: 'What is air made of?', ar: 'مِمَّ يتكون الهواء الجوي؟' },
        text: { en: 'Atmospheric air is a mixture of gases. Each gas has its own share.', ar: 'الهواء الجوي خليط من عدة غازات، ولكل غاز نسبة خاصة به.' },
        kind: 'bar',
        labels: [{ en: 'Nitrogen', ar: 'النيتروجين' }, { en: 'Oxygen', ar: 'الأكسجين' }, { en: 'Other gases', ar: 'غازات أخرى' }, { en: 'Carbon dioxide', ar: 'ثاني أكسيد الكربون' }],
        values: [78, 21, 0.96, 0.04],
        axis: { en: 'Percentage in the air (%)', ar: 'النسبة في الهواء (%)' },
        note: { en: 'About 78% nitrogen and 21% oxygen. Carbon dioxide is only about 0.04%, too small to see on the chart.', ar: 'نحو 78% نيتروجين و21% أكسجين. أما ثاني أكسيد الكربون فنسبته نحو 0.04% فقط، وهي صغيرة جدًا فلا تظهر في الرسم.' }
      },
      {
        type: 'example',
        title: { en: 'Activity: three jars of gas', ar: 'نشاط: ثلاث زجاجات غاز' },
        problem: { en: 'Your teacher has three closed glass jars: one full of oxygen, one of nitrogen and one of carbon dioxide. What happens to a small burning candle in each jar?', ar: 'لدى معلمك ثلاث زجاجات مغلقة: الأولى مملوءة بالأكسجين، والثانية بالنيتروجين، والثالثة بثاني أكسيد الكربون. ماذا يحدث لشمعة صغيرة مشتعلة داخل كل زجاجة؟' },
        steps: [
          { en: 'Your teacher puts a small candle on a combustion spoon and lights it.', ar: 'يضع المعلم شمعة صغيرة على ملعقة احتراق ويشعلها.' },
          { en: 'Jar 1, oxygen: the flame quickly grows bigger and brighter and burns for a long time.', ar: 'الزجاجة 1 (أكسجين): يزداد اللهب ويشتد توهجه بسرعة ويستمر مدة طويلة.' },
          { en: 'Jar 2, nitrogen: the flame gets weaker little by little and then goes out.', ar: 'الزجاجة 2 (نيتروجين): يضعف اللهب تدريجيًا ثم ينطفئ.' },
          { en: 'Jar 3, carbon dioxide: the flame goes out quickly.', ar: 'الزجاجة 3 (ثاني أكسيد الكربون): ينطفئ اللهب سريعًا.' }
        ],
        answer: { en: 'Gases have different effects on burning. Oxygen helps things burn. Nitrogen and carbon dioxide do not help burning.', ar: 'تختلف الغازات في تأثيرها على الاحتراق: الأكسجين يساعد على الاحتراق، أما النيتروجين وثاني أكسيد الكربون فلا يساعدان عليه.' },
        tip: { en: 'Safety: watch from a safe distance and wear safety goggles. Only your teacher handles the flame and the jars.', ar: 'للأمان: شاهد من مسافة آمنة وارتدِ نظارة الأمان. المعلم وحده يتعامل مع اللهب والزجاجات.' }
      },
      {
        type: 'diagram',
        title: { en: 'Look at the three flames', ar: 'انظر إلى اللهب في الزجاجات الثلاث' },
        text: { en: 'Each cap shows the gas inside the jar. Tap each number.', ar: 'يوضح الغطاء الملوّن الغاز الموجود داخل كل زجاجة. اضغط على كل رقم.' },
        image: 'media/science/a/gas-jars.webp',
        spots: [
          { x: 16.7, y: 62, h: { en: 'Oxygen (O₂)', ar: 'الأكسجين' }, t: { en: 'The flame gets bigger and brighter. Oxygen helps burning.', ar: 'يزداد اللهب ويشتد توهجه. الأكسجين يساعد على الاحتراق.' } },
          { x: 50, y: 62, h: { en: 'Nitrogen (N₂)', ar: 'النيتروجين' }, t: { en: 'The flame gets weaker and then goes out. Nitrogen does not help burning.', ar: 'يضعف اللهب ثم ينطفئ. النيتروجين لا يساعد على الاحتراق.' } },
          { x: 83.3, y: 62, h: { en: 'Carbon dioxide (CO₂)', ar: 'ثاني أكسيد الكربون' }, t: { en: 'The flame goes out quickly. Carbon dioxide does not help burning.', ar: 'ينطفئ اللهب سريعًا. ثاني أكسيد الكربون لا يساعد على الاحتراق.' } }
        ]
      },
      {
        type: 'table',
        title: { en: 'Three gases of the air', ar: 'ثلاثة غازات في الهواء' },
        head: [{ en: 'Gas', ar: 'الغاز' }, { en: 'Share of the air', ar: 'نسبته في الهواء' }, { en: 'Effect on burning', ar: 'تأثيره على الاحتراق' }],
        rows: [
          [{ en: 'Oxygen', ar: 'الأكسجين' }, { en: 'about 21%', ar: 'نحو 21%' }, { en: 'Helps things keep burning', ar: 'يساعد على استمرار الاحتراق' }],
          [{ en: 'Nitrogen', ar: 'النيتروجين' }, { en: 'about 78%', ar: 'نحو 78%' }, { en: 'Does not help burning', ar: 'لا يساعد على الاحتراق' }],
          [{ en: 'Carbon dioxide', ar: 'ثاني أكسيد الكربون' }, { en: 'about 0.04%', ar: 'نحو 0.04%' }, { en: 'Does not help burning', ar: 'لا يساعد على الاحتراق' }]
        ],
        note: { en: 'Oxygen is needed to keep burning going.', ar: 'الأكسجين ضروري لاستمرار الاحتراق.' }
      },
      {
        type: 'match',
        title: { en: 'Match the gas to the flame', ar: 'صِل الغاز بما يحدث للهب' },
        pairs: [
          { a: { en: 'Oxygen', ar: 'الأكسجين' }, b: { en: 'The flame grows bigger and brighter', ar: 'يزداد اللهب ويشتد توهجه' } },
          { a: { en: 'Nitrogen', ar: 'النيتروجين' }, b: { en: 'The flame weakens slowly, then goes out', ar: 'يضعف اللهب تدريجيًا ثم ينطفئ' } },
          { a: { en: 'Carbon dioxide', ar: 'ثاني أكسيد الكربون' }, b: { en: 'The flame goes out quickly', ar: 'ينطفئ اللهب سريعًا' } }
        ],
        explain: { en: 'Only oxygen helps burning. Nitrogen and carbon dioxide put the flame out, carbon dioxide faster.', ar: 'الأكسجين وحده يساعد على الاحتراق، أما النيتروجين وثاني أكسيد الكربون فيطفئان اللهب، وثاني أكسيد الكربون أسرع.' }
      },
      {
        type: 'input',
        title: { en: 'How much oxygen?', ar: 'ما نسبة الأكسجين؟' },
        question: { en: 'About what percentage of atmospheric air is oxygen?', ar: 'ما النسبة التقريبية للأكسجين في الهواء الجوي؟' },
        answer: '21', accept: ['21%'],
        unit: '%',
        explain: { en: 'Oxygen is about 21% of the air. Nitrogen is about 78%.', ar: 'نسبة الأكسجين في الهواء نحو 21%، ونسبة النيتروجين نحو 78%.' }
      },
      {
        type: 'reveal',
        title: { en: 'Oxygen in real life', ar: 'الأكسجين في حياتنا' },
        text: { en: 'Open each card.', ar: 'افتح كل بطاقة.' },
        cards: [
          { h: { en: 'Blowing on a fire', ar: 'النفخ في النار' }, t: { en: 'Ancient Egyptian craftsmen used bellows to push more air into a fire. More oxygen made it hot enough to melt gold.', ar: 'استخدم الصناع المصريون القدماء المنفاخ لدفع مزيد من الهواء إلى النار، فالأكسجين الزائد جعلها ساخنة بدرجة تكفي لصهر الذهب.' }, icon: 'assets/icons/science/a-fire.svg' },
          { h: { en: 'Fire extinguishers', ar: 'طفايات الحريق' }, t: { en: 'Some fire extinguishers spray carbon dioxide. It covers the fire and keeps oxygen away, so the fire goes out.', ar: 'بعض طفايات الحريق تطلق غاز ثاني أكسيد الكربون، فيغطي النار ويمنع وصول الأكسجين إليها فتنطفئ.' }, icon: 'assets/icons/science/a-warning.svg' },
          { h: { en: 'A lid on a pan', ar: 'غطاء على مقلاة' }, t: { en: 'If oil in a pan catches fire, an adult covers it with a lid. No oxygen reaches it, so it goes out. Never pour water on burning oil.', ar: 'إذا اشتعل الزيت في مقلاة يغطيها شخص كبير بغطاء، فلا يصل إليها الأكسجين فتنطفئ. لا تصب الماء أبدًا على زيت مشتعل.' }, icon: 'assets/icons/science/a-candle.svg' }
        ]
      },
      {
        type: 'mcq',
        title: { en: 'Think about it', ar: 'فكّر' },
        question: { en: 'Nitrogen is the biggest part of the air. Why do things still burn in air?', ar: 'النيتروجين هو أكبر مكونات الهواء، فلماذا تحترق الأشياء في الهواء؟' },
        options: [
          { en: 'Because nitrogen helps things burn', ar: 'لأن النيتروجين يساعد على الاحتراق' },
          { en: 'Because air also has about 21% oxygen', ar: 'لأن الهواء يحتوي أيضًا على نحو 21% أكسجين' },
          { en: 'Because carbon dioxide helps things burn', ar: 'لأن ثاني أكسيد الكربون يساعد على الاحتراق' }
        ],
        answer: 1,
        explain: { en: 'Nitrogen and carbon dioxide do not help burning. The oxygen in air is what keeps a flame going.', ar: 'النيتروجين وثاني أكسيد الكربون لا يساعدان على الاحتراق، والأكسجين الموجود في الهواء هو الذي يجعل اللهب يستمر.' }
      }
    ],
    recap: [
      { en: 'Air is a mixture: about 78% nitrogen, 21% oxygen and 0.04% carbon dioxide.', ar: 'الهواء خليط: نحو 78% نيتروجين و21% أكسجين و0.04% ثاني أكسيد الكربون.' },
      { en: 'Oxygen helps things burn; nitrogen and carbon dioxide do not.', ar: 'الأكسجين يساعد على الاحتراق، أما النيتروجين وثاني أكسيد الكربون فلا يساعدان عليه.' },
      { en: 'Oxygen is needed for burning to continue.', ar: 'الأكسجين ضروري لاستمرار الاحتراق.' }
    ]
  },

  {
    id: 'u1l3', no: '3', ready: true, minutes: 12,
    title: { en: 'Air After Burning', ar: 'الهواء بعد الاحتراق' },
    objectives: [
      { en: 'Explain how burning changes the amounts of gases in the air', ar: 'توضّح كيف يغيّر الاحتراق نسب الغازات في الهواء' },
      { en: 'Use clear limewater to detect carbon dioxide', ar: 'تستخدم ماء الجير الرائق للكشف عن غاز ثاني أكسيد الكربون' },
      { en: 'Name tools that measure gases in the air', ar: 'تذكر أدوات تقيس الغازات في الهواء' }
    ],
    vocab: [
      { en: 'limewater', ar: 'ماء الجير' },
      { en: 'milky (turbid)', ar: 'متعكّر (لبني)' },
      { en: 'gas detector tube', ar: 'أنبوبة كاشف الغاز' },
      { en: 'gas monitor', ar: 'جهاز رصد الغاز' }
    ],
    slides: [
      {
        type: 'concept',
        title: { en: 'Burning changes the air', ar: 'الاحتراق يغيّر الهواء' },
        text: { en: 'After something burns, the air around it still has the same gases, but their amounts change.', ar: 'بعد احتراق شيء ما يبقى الهواء المحيط به مكونًا من الغازات نفسها، لكن نسبها تتغير.' },
        image: 'media/science/a/candle-flame.webp',
        points: [
          { h: { en: 'Oxygen goes down', ar: 'الأكسجين يقل' }, t: { en: 'Part of the oxygen in the air is used up by the flame.', ar: 'يستهلك اللهب جزءًا من الأكسجين الموجود في الهواء.' } },
          { h: { en: 'Carbon dioxide goes up', ar: 'ثاني أكسيد الكربون يزيد' }, t: { en: 'Burning makes carbon dioxide, so there is more of it in the air.', ar: 'ينتج عن الاحتراق غاز ثاني أكسيد الكربون، فتزيد نسبته في الهواء.' } }
        ]
      },
      {
        type: 'cards',
        title: { en: 'Tools to check gases', ar: 'أدوات للكشف عن الغازات' },
        text: { en: 'Tap each card to turn it over.', ar: 'اضغط على كل بطاقة لتقلبها.' },
        cards: [
          { front: { en: 'limewater', ar: 'ماء الجير' }, back: { en: 'A clear, colourless liquid that turns milky white when it meets carbon dioxide.', ar: 'سائل رائق عديم اللون يتعكّر ويصبح أبيض كاللبن عندما يتفاعل مع ثاني أكسيد الكربون.' } },
          { front: { en: 'gas detector tube', ar: 'أنبوبة كاشف الغاز' }, back: { en: 'A glass tube with a chemical inside that changes colour with one gas. A scale shows how much of the gas there is.', ar: 'أنبوبة زجاجية بها مادة كيميائية يتغير لونها مع غاز معين، وتوضح عليها تدريجات نسبة هذا الغاز.' } },
          { front: { en: 'gas monitor', ar: 'جهاز رصد الغاز' }, back: { en: 'A device with a sensor. It shows the percentage of a gas as numbers on a screen.', ar: 'جهاز به مستشعر يعرض نسبة الغاز في صورة أرقام على شاشة.' } }
        ]
      },
      {
        type: 'example',
        title: { en: 'Activity: the limewater test', ar: 'نشاط: اختبار ماء الجير' },
        problem: { en: 'You need: two glass jars with lids (1 and 2), clear limewater, a candle on a holder and safety goggles. Does burning add carbon dioxide to the air in a jar?', ar: 'تحتاج إلى: زجاجتين بغطاءين (1 و2)، وماء جير رائق، وشمعة على حامل، ونظارة أمان. هل يضيف الاحتراق غاز ثاني أكسيد الكربون إلى الهواء داخل الزجاجة؟' },
        steps: [
          { en: 'Put on safety goggles. Pour the same amount of limewater into jar 1 and jar 2.', ar: 'ارتدِ نظارة الأمان، وضع كمية متساوية من ماء الجير في الزجاجتين 1 و2.' },
          { en: 'Your teacher lowers a burning candle into jar 1 and closes the lid. Wait until the flame goes out.', ar: 'يُدخل المعلم شمعة مشتعلة في الزجاجة 1 ويغلقها، وننتظر حتى ينطفئ اللهب.' },
          { en: 'Take out the candle, close both jars and shake them gently.', ar: 'أخرج الشمعة، وأغلق الزجاجتين، ثم رجّهما برفق.' },
          { en: 'Jar 1 (after burning): the limewater turns milky. Jar 2: the limewater stays clear.', ar: 'الزجاجة 1 (بعد الاحتراق): يتعكّر ماء الجير. الزجاجة 2: يظل ماء الجير رائقًا.' }
        ],
        answer: { en: 'Burning makes carbon dioxide. It increases in the air around the flame and turns clear limewater milky.', ar: 'ينتج عن الاحتراق غاز ثاني أكسيد الكربون، فتزيد نسبته في الهواء المحيط باللهب، ويعكّر ماء الجير الرائق.' },
        tip: { en: 'Safety: wear goggles, because limewater hurts the eyes. Never taste it, and wash your hands afterwards.', ar: 'للأمان: ارتدِ النظارة لأن ماء الجير يؤذي العين، ولا تتذوقه أبدًا، واغسل يديك بعد النشاط.' }
      },
      {
        type: 'diagram',
        title: { en: 'Two jars of limewater', ar: 'زجاجتان بهما ماء جير' },
        text: { en: 'Tap each number.', ar: 'اضغط على كل رقم.' },
        image: 'media/science/a/limewater-jars.webp',
        spots: [
          { x: 28, y: 76, h: { en: 'Jar 1: milky', ar: 'الزجاجة 1: متعكّرة' }, t: { en: 'A candle burned here. The carbon dioxide it made turned the limewater milky white.', ar: 'احترقت شمعة في هذه الزجاجة، وثاني أكسيد الكربون الناتج عكّر ماء الجير فأصبح أبيض كاللبن.' } },
          { x: 28, y: 52, h: { en: 'The candle went out', ar: 'انطفأت الشمعة' }, t: { en: 'The flame used part of the oxygen in the closed jar, so it went out.', ar: 'استهلك اللهب جزءًا من الأكسجين داخل الزجاجة المغلقة فانطفأ.' } },
          { x: 72, y: 76, h: { en: 'Jar 2: clear', ar: 'الزجاجة 2: رائقة' }, t: { en: 'Nothing burned here. Ordinary air has very little carbon dioxide, so the limewater stays clear.', ar: 'لم يحترق شيء هنا. الهواء العادي به قليل جدًا من ثاني أكسيد الكربون، فيظل ماء الجير رائقًا.' } }
        ]
      },
      {
        type: 'video',
        title: { en: 'Watch: inside the jar', ar: 'شاهد: داخل الزجاجة' },
        text: { en: 'A short animation. The green bar is oxygen and the grey bar is carbon dioxide. Turn on the captions.', ar: 'رسوم متحركة قصيرة: العمود الأخضر للأكسجين والعمود الرمادي لثاني أكسيد الكربون. شغّل الترجمة.' },
        src: 'media/science/a/candle-jar.mp4', poster: 'media/science/a/candle-jar.webp',
        chapters: [
          { at: '0:00', h: { en: 'A closed jar', ar: 'زجاجة مغلقة' } },
          { at: '0:13', h: { en: 'A jar with two openings', ar: 'مخبار له فتحتان' } },
          { at: '0:25', h: { en: 'The limewater test', ar: 'اختبار ماء الجير' } }
        ],
        transcript: [
          { at: '0:00', t: { en: 'A candle burns under a closed jar.', ar: 'شمعة تحترق تحت ناقوس مغلق.' } },
          { at: '0:03', t: { en: 'Watch the bars: oxygen goes down and carbon dioxide goes up.', ar: 'راقب العمودين: الأكسجين يقل، وثاني أكسيد الكربون يزيد.' } },
          { at: '0:09', t: { en: 'The flame gets weaker and goes out. The air in the jar is not renewed.', ar: 'يضعف اللهب ثم ينطفئ، لأن الهواء داخل الناقوس لا يتجدد.' } },
          { at: '0:13', t: { en: 'Now the jar is open at the top, with a gap at the bottom.', ar: 'الآن المخبار مفتوح من أعلى وبه فتحة من أسفل.' } },
          { at: '0:17', t: { en: 'Fresh air flows in at the bottom and out at the top, so the candle keeps burning.', ar: 'يدخل الهواء المتجدد من أسفل ويخرج من أعلى، فتستمر الشمعة في الاحتراق.' } },
          { at: '0:25', t: { en: 'Jar 1 held a burning candle. Jar 2 holds only ordinary air.', ar: 'احترقت شمعة في الزجاجة 1، أما الزجاجة 2 فبها هواء عادي فقط.' } },
          { at: '0:28', t: { en: 'We shake both jars with limewater. Jar 1 turns milky: burning made carbon dioxide.', ar: 'نرجّ الزجاجتين بماء الجير: تتعكّر الزجاجة 1 لأن الاحتراق أنتج ثاني أكسيد الكربون.' } }
        ]
      },
      {
        type: 'table',
        title: { en: 'Before and after burning', ar: 'قبل الاحتراق وبعده' },
        head: [{ en: '', ar: '' }, { en: 'Air before burning', ar: 'الهواء قبل الاحتراق' }, { en: 'Air after burning', ar: 'الهواء بعد الاحتراق' }],
        rows: [
          [{ en: 'Oxygen', ar: 'الأكسجين' }, { en: 'More', ar: 'أكثر' }, { en: 'Less', ar: 'أقل' }],
          [{ en: 'Carbon dioxide', ar: 'ثاني أكسيد الكربون' }, { en: 'Very little', ar: 'قليل جدًا' }, { en: 'More', ar: 'أكثر' }],
          [{ en: 'Clear limewater', ar: 'ماء الجير الرائق' }, { en: 'Stays clear', ar: 'يظل رائقًا' }, { en: 'Turns milky', ar: 'يتعكّر' }]
        ]
      },
      {
        type: 'sort',
        title: { en: 'Goes up or goes down?', ar: 'يزيد أم يقل؟' },
        text: { en: 'A candle burns in a closed jar. What happens to each thing?', ar: 'شمعة تحترق في زجاجة مغلقة. ماذا يحدث لكل مما يلي؟' },
        groups: [{ en: 'Goes up', ar: 'يزيد' }, { en: 'Goes down', ar: 'يقل' }],
        items: [
          { t: { en: 'Carbon dioxide in the jar', ar: 'ثاني أكسيد الكربون في الزجاجة' }, g: 0 },
          { t: { en: 'How milky limewater gets when shaken in the jar', ar: 'درجة تعكّر ماء الجير عند رجّه في الزجاجة' }, g: 0 },
          { t: { en: 'Oxygen in the jar', ar: 'الأكسجين في الزجاجة' }, g: 1 },
          { t: { en: 'The wax of the candle', ar: 'شمع الشمعة' }, g: 1 },
          { t: { en: 'The size of the flame', ar: 'حجم اللهب' }, g: 1 }
        ],
        explain: { en: 'The flame uses oxygen and wax and makes carbon dioxide. More carbon dioxide makes limewater more milky.', ar: 'يستهلك اللهب الأكسجين والشمع وينتج ثاني أكسيد الكربون، وكلما زاد ثاني أكسيد الكربون زاد تعكّر ماء الجير.' }
      },
      {
        type: 'mcq',
        title: { en: 'Check', ar: 'تحقّق' },
        question: { en: 'What is limewater used for?', ar: 'فيمَ يُستخدم ماء الجير؟' },
        options: [
          { en: 'To detect carbon dioxide', ar: 'للكشف عن غاز ثاني أكسيد الكربون' },
          { en: 'To detect oxygen', ar: 'للكشف عن غاز الأكسجين' },
          { en: 'To put out a fire', ar: 'لإطفاء الحريق' },
          { en: 'To light a candle', ar: 'لإشعال الشمعة' }
        ],
        answer: 0,
        explain: { en: 'Clear limewater turns milky white when it reacts with carbon dioxide.', ar: 'يتعكّر ماء الجير الرائق ويصبح أبيض كاللبن عندما يتفاعل مع ثاني أكسيد الكربون.' }
      }
    ],
    recap: [
      { en: 'After burning, oxygen in the air goes down and carbon dioxide goes up.', ar: 'بعد الاحتراق تقل نسبة الأكسجين في الهواء وتزيد نسبة ثاني أكسيد الكربون.' },
      { en: 'Clear limewater turns milky white with carbon dioxide.', ar: 'يتعكّر ماء الجير الرائق مع غاز ثاني أكسيد الكربون.' },
      { en: 'Gas detector tubes and gas monitors measure how much of a gas is in the air.', ar: 'أنابيب كاشف الغاز وأجهزة رصد الغاز تقيس نسبة الغاز في الهواء.' }
    ]
  },

  /* ======================= Chapter 2 · Respiration ======================= */
  {
    id: 'u2l1', no: '1', ready: true, minutes: 13,
    title: { en: 'How Breathing Works', ar: 'كيف نتنفس' },
    objectives: [
      { en: 'Explain why living things need oxygen to get energy', ar: 'توضّح أهمية الأكسجين للكائنات الحية ودوره في إنتاج الطاقة' },
      { en: 'Describe breathing in and breathing out', ar: 'تصف عمليتي الشهيق والزفير' },
      { en: 'Compare breathed-in air and breathed-out air', ar: 'تقارن بين هواء الشهيق وهواء الزفير' }
    ],
    vocab: [
      { en: 'breathing (respiration)', ar: 'التنفس' },
      { en: 'breathing in (inhalation)', ar: 'الشهيق' },
      { en: 'breathing out (exhalation)', ar: 'الزفير' },
      { en: 'energy', ar: 'الطاقة' }
    ],
    slides: [
      {
        type: 'concept',
        title: { en: 'Why do you breathe?', ar: 'لماذا تتنفس؟' },
        text: { en: 'Your body needs energy to move, grow and even think. It gets this energy from food, and it needs oxygen to release it.', ar: 'يحتاج جسمك إلى الطاقة ليتحرك وينمو بل ويفكر. يحصل على هذه الطاقة من الغذاء، ويحتاج إلى الأكسجين لإطلاقها.' },
        icon: 'assets/icons/science/a-lungs.svg',
        points: [
          { h: { en: 'Like a slow fire', ar: 'مثل احتراق هادئ' }, t: { en: 'Inside your body, food and oxygen react to release energy, with no flames. Carbon dioxide is made too.', ar: 'داخل جسمك يتفاعل الغذاء مع الأكسجين فتنطلق الطاقة دون لهب، وينتج أيضًا ثاني أكسيد الكربون.' } },
          { h: { en: 'All living things', ar: 'كل الكائنات الحية' }, t: { en: 'People, animals and plants all need oxygen to live.', ar: 'الإنسان والحيوان والنبات جميعها تحتاج إلى الأكسجين لتعيش.' } }
        ],
        note: { en: '**Breathing (respiration)** is the process by which the body takes in oxygen and gets rid of carbon dioxide.', ar: '**التنفس** عملية يحصل بها الجسم على الأكسجين ويتخلص من ثاني أكسيد الكربون.' }
      },
      {
        type: 'table',
        title: { en: 'Breathing in and breathing out', ar: 'الشهيق والزفير' },
        head: [{ en: '', ar: '' }, { en: 'Breathing in (inhalation)', ar: 'الشهيق' }, { en: 'Breathing out (exhalation)', ar: 'الزفير' }],
        rows: [
          [{ en: 'What happens', ar: 'ماذا يحدث' }, { en: 'Air rich in oxygen enters the body', ar: 'يدخل إلى الجسم هواء غني بالأكسجين' }, { en: 'Air rich in carbon dioxide leaves the body', ar: 'يخرج من الجسم هواء غني بثاني أكسيد الكربون' }],
          [{ en: 'Oxygen', ar: 'الأكسجين' }, { en: 'A large amount', ar: 'كمية كبيرة' }, { en: 'A smaller amount', ar: 'كمية أقل' }],
          [{ en: 'Carbon dioxide', ar: 'ثاني أكسيد الكربون' }, { en: 'A small amount', ar: 'كمية صغيرة' }, { en: 'A larger amount', ar: 'كمية أكبر' }],
          [{ en: 'Your chest', ar: 'صدرك' }, { en: 'Moves up and out', ar: 'يرتفع إلى أعلى' }, { en: 'Moves down and in', ar: 'ينخفض إلى أسفل' }]
        ],
        tip: { en: 'Put your hand on your chest and take a deep breath. Can you feel it rise?', ar: 'ضع يدك على صدرك وخذ نفسًا عميقًا. هل تشعر به يرتفع؟' }
      },
      {
        type: 'chart',
        title: { en: 'In and out: the numbers', ar: 'الشهيق والزفير بالأرقام' },
        text: { en: 'Typical amounts of two gases in the air you breathe in and out.', ar: 'نسب تقريبية لغازين في هواء الشهيق وهواء الزفير.' },
        kind: 'bar',
        labels: [
          { en: 'Oxygen, in', ar: 'أكسجين في الشهيق' }, { en: 'Oxygen, out', ar: 'أكسجين في الزفير' },
          { en: 'Carbon dioxide, in', ar: 'ثاني أكسيد الكربون في الشهيق' }, { en: 'Carbon dioxide, out', ar: 'ثاني أكسيد الكربون في الزفير' }
        ],
        values: [21, 16, 0.04, 4],
        axis: { en: 'Percentage of the air (%)', ar: 'النسبة في الهواء (%)' },
        note: { en: 'Your body keeps some oxygen and adds carbon dioxide. Breathed-out air has about 100 times more carbon dioxide.', ar: 'يحتفظ جسمك بجزء من الأكسجين ويضيف ثاني أكسيد الكربون، ففي هواء الزفير نحو 100 ضعف من ثاني أكسيد الكربون.' }
      },
      {
        type: 'example',
        title: { en: 'Activity: what is in the air you breathe out?', ar: 'نشاط: ماذا يوجد في هواء الزفير؟' },
        problem: { en: 'You need: two clean plastic bags, clear limewater and safety goggles. Which air has more carbon dioxide: room air or the air you breathe out?', ar: 'تحتاج إلى: كيسين بلاستيكيين نظيفين، وماء جير رائق، ونظارة أمان. أي الهواءين به ثاني أكسيد كربون أكثر: هواء الغرفة أم هواء الزفير؟' },
        steps: [
          { en: 'Put on safety goggles. Fill bag 1 with room air and close it.', ar: 'ارتدِ نظارة الأمان، واملأ الكيس 1 بهواء الغرفة وأغلقه.' },
          { en: 'Breathe out into bag 2 until it is full, then close it.', ar: 'انفخ (ازفر) في الكيس 2 حتى يمتلئ، ثم أغلقه.' },
          { en: 'Your teacher pours a little limewater into each bag. Close them and shake well.', ar: 'يضع المعلم قليلًا من ماء الجير في كل كيس، ثم يغلقهما ونرجّهما جيدًا.' },
          { en: 'Bag 1 (room air): the limewater turns only slightly cloudy. Bag 2 (breathed-out air): it turns milky white.', ar: 'الكيس 1 (هواء الغرفة): يتعكّر ماء الجير تعكّرًا خفيفًا. الكيس 2 (هواء الزفير): يتعكّر ويصبح أبيض كاللبن.' }
        ],
        answer: { en: 'Room air has a small amount of carbon dioxide. Breathed-out air has a large amount of carbon dioxide.', ar: 'هواء الغرفة به كمية قليلة من ثاني أكسيد الكربون، أما هواء الزفير فبه كمية كبيرة منه.' },
        tip: { en: 'Safety: only breathe OUT into the bag, never in. Wear goggles and never taste limewater. Use your own bag.', ar: 'للأمان: ازفر فقط داخل الكيس ولا تأخذ شهيقًا منه أبدًا. ارتدِ النظارة ولا تتذوق ماء الجير، واستخدم كيسك الخاص.' }
      },
      {
        type: 'diagram',
        title: { en: 'Compare the two bags', ar: 'قارن بين الكيسين' },
        text: { en: 'Tap each number.', ar: 'اضغط على كل رقم.' },
        image: 'media/science/a/breath-bags.webp',
        spots: [
          { x: 28, y: 74, h: { en: 'Bag 1: room air', ar: 'الكيس 1: هواء الغرفة' }, t: { en: 'Slightly cloudy: room air has only a little carbon dioxide.', ar: 'تعكّر خفيف: هواء الغرفة به قليل من ثاني أكسيد الكربون.' } },
          { x: 72, y: 74, h: { en: 'Bag 2: breathed-out air', ar: 'الكيس 2: هواء الزفير' }, t: { en: 'Milky white: breathed-out air has a lot of carbon dioxide.', ar: 'أبيض كاللبن: هواء الزفير به كثير من ثاني أكسيد الكربون.' } },
          { x: 72, y: 9, h: { en: 'Your breath', ar: 'هواء زفيرك' }, t: { en: 'The air you breathe out carries the carbon dioxide your body made.', ar: 'يحمل هواء الزفير ثاني أكسيد الكربون الذي أنتجه جسمك.' } }
        ]
      },
      {
        type: 'sort',
        title: { en: 'In or out?', ar: 'شهيق أم زفير؟' },
        groups: [{ en: 'Breathing in', ar: 'الشهيق' }, { en: 'Breathing out', ar: 'الزفير' }],
        items: [
          { t: { en: 'Air rich in oxygen enters', ar: 'يدخل هواء غني بالأكسجين' }, g: 0 },
          { t: { en: 'The chest moves up', ar: 'يرتفع الصدر إلى أعلى' }, g: 0 },
          { t: { en: 'Air with very little carbon dioxide', ar: 'هواء به قليل جدًا من ثاني أكسيد الكربون' }, g: 0 },
          { t: { en: 'Air rich in carbon dioxide leaves', ar: 'يخرج هواء غني بثاني أكسيد الكربون' }, g: 1 },
          { t: { en: 'The chest moves down', ar: 'ينخفض الصدر إلى أسفل' }, g: 1 },
          { t: { en: 'Air that turns limewater milky', ar: 'هواء يعكّر ماء الجير' }, g: 1 }
        ],
        explain: { en: 'Breathing in brings oxygen into the body. Breathing out takes carbon dioxide away.', ar: 'الشهيق يُدخل الأكسجين إلى الجسم، والزفير يُخرج ثاني أكسيد الكربون منه.' }
      },
      {
        type: 'truefalse',
        title: { en: 'True or false?', ar: 'صواب أم خطأ؟' },
        statements: [
          { s: { en: 'Breathed-in air has more oxygen than breathed-out air.', ar: 'كمية الأكسجين في هواء الشهيق أكبر منها في هواء الزفير.' }, answer: true, explain: { en: 'Your body keeps some of the oxygen it breathes in.', ar: 'يحتفظ جسمك بجزء من الأكسجين الذي يدخل مع الشهيق.' } },
          { s: { en: 'Carbon dioxide turns limewater blue.', ar: 'ثاني أكسيد الكربون يحوّل لون ماء الجير إلى الأزرق.' }, answer: false, explain: { en: 'Carbon dioxide turns clear limewater milky white.', ar: 'ثاني أكسيد الكربون يعكّر ماء الجير الرائق فيصبح أبيض كاللبن.' } },
          { s: { en: 'Breathing out pushes air with carbon dioxide out of the body.', ar: 'في الزفير يخرج من الجسم هواء يحتوي على ثاني أكسيد الكربون.' }, answer: true, explain: { en: 'That is how the body gets rid of carbon dioxide.', ar: 'وبهذا يتخلص الجسم من ثاني أكسيد الكربون.' } },
          { s: { en: 'Only people need oxygen; plants do not.', ar: 'الإنسان وحده يحتاج إلى الأكسجين، أما النبات فلا.' }, answer: false, explain: { en: 'All living things, plants too, need oxygen to release energy.', ar: 'كل الكائنات الحية، ومنها النبات، تحتاج إلى الأكسجين لإنتاج الطاقة.' } }
        ]
      },
      {
        type: 'mcq',
        title: { en: 'Check', ar: 'تحقّق' },
        question: { en: 'Why does your body need oxygen?', ar: 'لماذا يحتاج جسمك إلى الأكسجين؟' },
        options: [
          { en: 'To release energy from food', ar: 'لإطلاق الطاقة من الغذاء' },
          { en: 'To make limewater milky', ar: 'لتعكير ماء الجير' },
          { en: 'To make food in the stomach', ar: 'لصنع الغذاء في المعدة' },
          { en: 'To cool the body down', ar: 'لتبريد الجسم' }
        ],
        answer: 0,
        explain: { en: 'Oxygen reacts with food inside your body to release the energy you need. Carbon dioxide is made and breathed out.', ar: 'يتفاعل الأكسجين مع الغذاء داخل جسمك فتنطلق الطاقة التي تحتاجها، وينتج ثاني أكسيد الكربون الذي يخرج مع الزفير.' }
      }
    ],
    recap: [
      { en: 'Breathing is how the body takes in oxygen and gets rid of carbon dioxide.', ar: 'التنفس عملية يحصل بها الجسم على الأكسجين ويتخلص من ثاني أكسيد الكربون.' },
      { en: 'The body uses oxygen to release energy from food.', ar: 'يستخدم الجسم الأكسجين لإطلاق الطاقة من الغذاء.' },
      { en: 'Breathed-out air has less oxygen and more carbon dioxide than breathed-in air.', ar: 'هواء الزفير به أكسجين أقل وثاني أكسيد كربون أكثر من هواء الشهيق.' }
    ]
  },

  {
    id: 'u2l2', no: '2', ready: true, minutes: 14,
    title: { en: 'How Lungs Work', ar: 'كيف تعمل الرئتان' },
    objectives: [
      { en: 'Trace the path of air inside the human body', ar: 'تتتبّع مسار الهواء داخل جسم الإنسان' },
      { en: 'Explain gas exchange in the alveoli', ar: 'تشرح تبادل الغازات في الحويصلات الهوائية' },
      { en: 'Compare how a fish and a cat breathe', ar: 'تقارن بين طريقة تنفس السمكة والقطة' }
    ],
    vocab: [
      { en: 'respiratory system', ar: 'الجهاز التنفسي' },
      { en: 'windpipe (trachea)', ar: 'القصبة الهوائية' },
      { en: 'lungs', ar: 'الرئتان' },
      { en: 'alveoli', ar: 'الحويصلات الهوائية' },
      { en: 'gas exchange', ar: 'تبادل الغازات' },
      { en: 'gills', ar: 'الخياشيم' }
    ],
    slides: [
      {
        type: 'diagram',
        title: { en: 'The respiratory system', ar: 'الجهاز التنفسي' },
        text: { en: 'The organs that let you breathe form the respiratory system. Tap each number.', ar: 'الأعضاء المسؤولة عن عملية التنفس تكوّن الجهاز التنفسي. اضغط على كل رقم.' },
        image: 'media/science/a/respiratory-system.webp',
        spots: [
          { x: 25, y: 12, h: { en: 'Nose', ar: 'الأنف' }, t: { en: 'The first organ on the path of air. Air enters the body through it.', ar: 'أول عضو في مسار الهواء، ومنه يدخل الهواء إلى الجسم.' } },
          { x: 30, y: 23, h: { en: 'Mouth', ar: 'الفم' }, t: { en: 'Air can also enter through the mouth.', ar: 'يمكن أن يدخل الهواء أيضًا من الفم.' } },
          { x: 37, y: 47, h: { en: 'Windpipe (trachea)', ar: 'القصبة الهوائية' }, t: { en: 'A tube with rings. It carries air down to the left and right lungs in the chest.', ar: 'أنبوبة بها حلقات، تمر خلالها الهواء إلى الرئتين اليمنى واليسرى في الصدر.' } },
          { x: 20, y: 66, h: { en: 'Right lung', ar: 'الرئة اليمنى' }, t: { en: 'You have two lungs in your chest. This is the one on your right side.', ar: 'لديك رئتان في صدرك، وهذه هي الرئة التي في الجانب الأيمن من جسمك.' } },
          { x: 56, y: 62, h: { en: 'Left lung', ar: 'الرئة اليسرى' }, t: { en: 'The left lung is a little smaller, to leave room for the heart.', ar: 'الرئة اليسرى أصغر قليلًا لتترك مكانًا للقلب.' } },
          { x: 74, y: 17, h: { en: 'Alveoli (close-up)', ar: 'الحويصلات الهوائية (مكبّرة)' }, t: { en: 'Inside each lung are millions of tiny air sacs, wrapped in a net of blood vessels.', ar: 'داخل كل رئة ملايين من الأكياس الهوائية الدقيقة تحيط بها شبكة من الأوعية الدموية.' } },
          { x: 30, y: 87, h: { en: 'Diaphragm', ar: 'الحجاب الحاجز' }, t: { en: 'A sheet of muscle under the lungs. It moves to help air go in and out.', ar: 'عضلة على شكل غشاء أسفل الرئتين، تتحرك فتساعد على دخول الهواء وخروجه.' } }
        ]
      },
      {
        type: 'order',
        title: { en: 'The path of air', ar: 'مسار الهواء' },
        text: { en: 'Put the steps in order, from the outside air to your blood.', ar: 'رتّب الخطوات من الهواء الخارجي حتى الدم.' },
        items: [
          { en: 'Air enters through the nose', ar: 'يدخل الهواء من الأنف' },
          { en: 'Air passes down the windpipe', ar: 'يمر الهواء في القصبة الهوائية' },
          { en: 'Air reaches the two lungs', ar: 'يصل الهواء إلى الرئتين' },
          { en: 'Air fills the tiny alveoli', ar: 'يملأ الهواء الحويصلات الهوائية الدقيقة' },
          { en: 'Oxygen passes into the blood', ar: 'ينتقل الأكسجين إلى الدم' }
        ],
        explain: { en: 'Nose, windpipe, lungs, alveoli, blood. Breathed-out air goes the opposite way.', ar: 'الأنف، ثم القصبة الهوائية، ثم الرئتان، ثم الحويصلات الهوائية، ثم الدم. ويسلك هواء الزفير الطريق العكسي.' }
      },
      {
        type: 'diagram',
        title: { en: 'Gas exchange in an alveolus', ar: 'تبادل الغازات في الحويصلة الهوائية' },
        text: { en: 'One tiny air sac and the blood vessel around it. Tap each number.', ar: 'حويصلة هوائية واحدة والوعاء الدموي المحيط بها. اضغط على كل رقم.' },
        image: 'media/science/a/gas-exchange.webp',
        spots: [
          { x: 15, y: 10, h: { en: 'Air comes and goes', ar: 'هواء يدخل ويخرج' }, t: { en: 'Breathed-in air arrives here, and breathed-out air leaves the same way.', ar: 'يصل هواء الشهيق إلى هنا، ويخرج هواء الزفير من الطريق نفسه.' } },
          { x: 40, y: 63, h: { en: 'The air sac (alveolus)', ar: 'الحويصلة الهوائية' }, t: { en: 'A tiny sac full of air. Its wall is very thin, so gases pass through it easily.', ar: 'كيس دقيق مملوء بالهواء، جداره رقيق جدًا فتمر الغازات خلاله بسهولة.' } },
          { x: 56, y: 47, h: { en: 'Oxygen into the blood', ar: 'الأكسجين إلى الدم' }, t: { en: 'Oxygen moves from the air in the sac into the blood.', ar: 'ينتقل الأكسجين من الهواء داخل الحويصلة إلى الدم.' } },
          { x: 21, y: 49, h: { en: 'Carbon dioxide into the air', ar: 'ثاني أكسيد الكربون إلى الهواء' }, t: { en: 'Carbon dioxide moves from the blood into the sac, to be breathed out.', ar: 'ينتقل ثاني أكسيد الكربون من الدم إلى الحويصلة ليخرج مع الزفير.' } },
          { x: 7, y: 61, h: { en: 'Blood arrives', ar: 'دم قادم' }, t: { en: 'Blue here means blood rich in carbon dioxide, coming from the heart.', ar: 'اللون الأزرق هنا يعني دمًا غنيًا بثاني أكسيد الكربون قادمًا من القلب.' } },
          { x: 92, y: 57, h: { en: 'Blood leaves', ar: 'دم خارج' }, t: { en: 'Red means blood rich in oxygen. It goes back to the heart, which pumps it to the whole body.', ar: 'اللون الأحمر يعني دمًا غنيًا بالأكسجين، يعود إلى القلب الذي يضخه إلى الجسم كله.' } }
        ]
      },
      {
        type: 'concept',
        title: { en: 'Why are the alveoli so important?', ar: 'لماذا الحويصلات الهوائية مهمة؟' },
        icon: 'assets/icons/science/a-lungs.svg',
        points: [
          { h: { en: 'Very many', ar: 'عددها كبير جدًا' }, t: { en: 'Each lung has millions of alveoli, so there is a huge surface for gases to pass through.', ar: 'في كل رئة ملايين الحويصلات، فتكون هناك مساحة كبيرة جدًا لمرور الغازات.' } },
          { h: { en: 'Wrapped in blood vessels', ar: 'تحيط بها الأوعية الدموية' }, t: { en: 'A net of tiny blood vessels covers each sac, so oxygen and carbon dioxide can swap at once.', ar: 'تغطي كل حويصلة شبكة من الأوعية الدموية الدقيقة، فيتبادل الأكسجين وثاني أكسيد الكربون مكانيهما مباشرة.' } }
        ],
        note: { en: 'The lungs are the main place of **gas exchange** in the body: oxygen goes into the blood and carbon dioxide comes out of it.', ar: 'الرئتان هما الموقع الرئيسي لـ**تبادل الغازات** في الجسم: ينتقل الأكسجين إلى الدم ويخرج منه ثاني أكسيد الكربون.' }
      },
      {
        type: 'mcq',
        title: { en: 'Think about it', ar: 'فكّر' },
        question: { en: 'Why is each alveolus surrounded by a net of blood vessels?', ar: 'لماذا تحيط بكل حويصلة هوائية شبكة من الأوعية الدموية؟' },
        options: [
          { en: 'So that gases can pass between the air and the blood', ar: 'لكي تنتقل الغازات بين الهواء والدم' },
          { en: 'To push food into the stomach', ar: 'لدفع الطعام إلى المعدة' },
          { en: 'To keep the lungs warm', ar: 'لتدفئة الرئتين' },
          { en: 'To make the lungs heavier', ar: 'لجعل الرئتين أثقل' }
        ],
        answer: 0,
        explain: { en: 'Oxygen passes from the alveoli into the blood, and carbon dioxide passes from the blood into the alveoli.', ar: 'ينتقل الأكسجين من الحويصلات إلى الدم، وينتقل ثاني أكسيد الكربون من الدم إلى الحويصلات.' }
      },
      {
        type: 'concept',
        title: { en: 'Breathing under water', ar: 'التنفس تحت الماء' },
        text: { en: 'Living things breathe in different ways, depending on where they live.', ar: 'تختلف طريقة تنفس الكائنات الحية باختلاف البيئة التي تعيش فيها.' },
        image: 'media/science/a/fish-gills.webp',
        points: [
          { h: { en: 'A fish uses gills', ar: 'السمكة تتنفس بالخياشيم' }, t: { en: 'Water flows over the gills. They take in the oxygen dissolved in the water and let out carbon dioxide.', ar: 'يمر الماء على الخياشيم فتمتص الأكسجين الذائب فيه وتطرد ثاني أكسيد الكربون.' } },
          { h: { en: 'A cat uses lungs', ar: 'القطة تتنفس بالرئتين' }, t: { en: 'A cat lives on land and breathes air with its lungs, just like you.', ar: 'القطة تعيش على اليابسة وتتنفس الهواء برئتيها مثلك تمامًا.' } }
        ],
        tip: { en: 'The picture shows the red, feathery gills of a fish. They are red because they are full of blood vessels.', ar: 'تُظهر الصورة خياشيم سمكة حمراء ريشية الشكل، ولونها أحمر لأنها مليئة بالأوعية الدموية.' }
      },
      {
        type: 'match',
        title: { en: 'Match the organ to its job', ar: 'صِل العضو بوظيفته' },
        pairs: [
          { a: { en: 'Nose', ar: 'الأنف' }, b: { en: 'Air enters the body through it', ar: 'يدخل منه الهواء إلى الجسم' } },
          { a: { en: 'Windpipe', ar: 'القصبة الهوائية' }, b: { en: 'Carries air to the two lungs', ar: 'يمر خلالها الهواء إلى الرئتين' } },
          { a: { en: 'Alveoli', ar: 'الحويصلات الهوائية' }, b: { en: 'Where gases are exchanged with the blood', ar: 'يحدث فيها تبادل الغازات مع الدم' } },
          { a: { en: 'Gills', ar: 'الخياشيم' }, b: { en: 'Take oxygen from water', ar: 'تمتص الأكسجين من الماء' } }
        ],
        explain: { en: 'Nose and windpipe bring the air in, the alveoli swap gases, and a fish uses gills instead of lungs.', ar: 'الأنف والقصبة الهوائية يُدخلان الهواء، والحويصلات تتبادل الغازات، أما السمكة فتستخدم الخياشيم بدلًا من الرئتين.' }
      },
      {
        type: 'truefalse',
        title: { en: 'True or false?', ar: 'صواب أم خطأ؟' },
        statements: [
          { s: { en: 'The windpipe carries air to the heart.', ar: 'القصبة الهوائية تنقل الهواء إلى القلب.' }, answer: false, explain: { en: 'The windpipe carries air to the lungs.', ar: 'القصبة الهوائية تنقل الهواء إلى الرئتين.' } },
          { s: { en: 'Air can enter the body through the mouth.', ar: 'يمكن أن يدخل الهواء إلى الجسم من الفم.' }, answer: true, explain: { en: 'Air usually enters through the nose, but it can also enter through the mouth.', ar: 'يدخل الهواء عادة من الأنف، لكنه قد يدخل من الفم أيضًا.' } },
          { s: { en: 'The heart pumps oxygen-rich blood from the lungs to the whole body.', ar: 'يضخ القلب الدم الغني بالأكسجين القادم من الرئتين إلى الجسم كله.' }, answer: true, explain: { en: 'Blood picks up oxygen in the lungs, then the heart sends it around the body.', ar: 'يحمل الدم الأكسجين من الرئتين، ثم يرسله القلب إلى جميع أجزاء الجسم.' } },
          { s: { en: 'A fish takes in oxygen with lungs.', ar: 'تحصل السمكة على الأكسجين بالرئتين.' }, answer: false, explain: { en: 'A fish uses gills to take in oxygen dissolved in water.', ar: 'تستخدم السمكة الخياشيم لامتصاص الأكسجين الذائب في الماء.' } }
        ]
      }
    ],
    recap: [
      { en: 'Air passes through the nose and windpipe to the two lungs.', ar: 'يمر الهواء من الأنف إلى القصبة الهوائية ثم إلى الرئتين.' },
      { en: 'In the alveoli, oxygen goes into the blood and carbon dioxide comes out to be breathed out.', ar: 'في الحويصلات الهوائية ينتقل الأكسجين إلى الدم ويخرج ثاني أكسيد الكربون ليطرد مع الزفير.' },
      { en: 'A fish breathes with gills; a cat breathes with lungs.', ar: 'تتنفس السمكة بالخياشيم، وتتنفس القطة بالرئتين.' }
    ]
  },

  /* ======================= Chapter 3 · Digestion ======================= */
  {
    id: 'u3l1', no: '1', ready: true, minutes: 14,
    title: { en: 'Where Food Goes', ar: 'رحلة الطعام' },
    objectives: [
      { en: 'Say what digestion is and why the body needs it', ar: 'توضّح المقصود بالهضم وأهميته للجسم' },
      { en: 'Trace the path of food through the digestive tract', ar: 'تتتبّع مسار الطعام في القناة الهضمية' },
      { en: 'Describe the job of each part of the digestive tract', ar: 'تصف وظيفة كل جزء من أجزاء القناة الهضمية' }
    ],
    vocab: [
      { en: 'digestion', ar: 'الهضم' },
      { en: 'digestive tract', ar: 'القناة الهضمية' },
      { en: 'pharynx (throat)', ar: 'البلعوم' },
      { en: 'food pipe (esophagus)', ar: 'المريء' },
      { en: 'small intestine', ar: 'الأمعاء الدقيقة' },
      { en: 'large intestine', ar: 'الأمعاء الغليظة' }
    ],
    slides: [
      {
        type: 'concept',
        title: { en: 'Why must food be digested?', ar: 'لماذا يجب هضم الطعام؟' },
        text: { en: 'A sandwich is too big and too complex for your body to use as it is. It must be broken down first.', ar: 'الشطيرة كبيرة ومعقدة جدًا فلا يستطيع جسمك الاستفادة منها كما هي، بل يجب تكسيرها أولًا.' },
        icon: 'assets/icons/science/a-bread.svg',
        points: [
          { h: { en: 'Digestion', ar: 'الهضم' }, t: { en: 'Breaking food down, step by step, into simple substances that the body can absorb.', ar: 'تكسير الطعام تدريجيًا وتحويله إلى مواد بسيطة يسهل على الجسم امتصاصها.' } },
          { h: { en: 'Digestive tract', ar: 'القناة الهضمية' }, t: { en: 'The path food takes inside the body, from the mouth to the anus.', ar: 'مسار الطعام داخل جسم الإنسان، ويبدأ من الفم وينتهي بفتحة الشرج.' } }
        ],
        note: { en: 'The organs that work together to digest food form the **digestive system**.', ar: 'الأعضاء التي تعمل معًا لهضم الطعام تكوّن **الجهاز الهضمي**.' }
      },
      {
        type: 'diagram',
        title: { en: 'The human digestive tract', ar: 'القناة الهضمية في الإنسان' },
        text: { en: 'Tap each number to meet each part.', ar: 'اضغط على كل رقم لتتعرف على كل جزء.' },
        image: 'media/science/a/digestive-system.webp',
        spots: [
          { x: 30, y: 18, h: { en: 'Mouth', ar: 'الفم' }, t: { en: 'Food enters here. Teeth cut and grind it, and saliva mixes with it.', ar: 'يدخل الطعام من هنا، فتقطعه الأسنان وتطحنه، ويختلط باللعاب.' } },
          { x: 48, y: 24, h: { en: 'Pharynx (throat)', ar: 'البلعوم' }, t: { en: 'It pushes the swallowed food into the food pipe.', ar: 'يدفع الطعام المبلوع إلى المريء.' } },
          { x: 50, y: 40, h: { en: 'Food pipe (esophagus)', ar: 'المريء' }, t: { en: 'A muscular tube that carries food from the pharynx to the stomach.', ar: 'أنبوبة عضلية تنقل الطعام من البلعوم إلى المعدة.' } },
          { x: 75, y: 56, h: { en: 'Stomach', ar: 'المعدة' }, t: { en: 'It pours a digestive juice onto the food and churns it.', ar: 'تفرز عصارة هاضمة على الطعام وتقلّبه.' } },
          { x: 22, y: 55, h: { en: 'Liver', ar: 'الكبد' }, t: { en: 'Food does not pass through the liver, but it helps digestion and stores some nutrients.', ar: 'لا يمر الطعام خلال الكبد، لكنه يساعد في الهضم ويخزن بعض العناصر الغذائية.' } },
          { x: 55, y: 79, h: { en: 'Small intestine', ar: 'الأمعاء الدقيقة' }, t: { en: 'A long, coiled tube. Digestion is completed here and most nutrients are absorbed.', ar: 'أنبوبة طويلة ملتفة، يكتمل فيها الهضم وتُمتص فيها معظم العناصر الغذائية.' } },
          { x: 17, y: 77, h: { en: 'Large intestine', ar: 'الأمعاء الغليظة' }, t: { en: 'It takes more water from the undigested food.', ar: 'تمتص مزيدًا من الماء من بقايا الطعام غير المهضوم.' } },
          { x: 50, y: 96, h: { en: 'Anus', ar: 'فتحة الشرج' }, t: { en: 'Undigested waste (feces) leaves the body here.', ar: 'تخرج منها الفضلات غير المهضومة (البراز) خارج الجسم.' } }
        ]
      },
      {
        type: 'order',
        title: { en: 'The journey of a bite', ar: 'رحلة لقمة الطعام' },
        text: { en: 'Put the parts in the order food passes through them.', ar: 'رتّب الأجزاء حسب مرور الطعام فيها.' },
        items: [
          { en: 'Mouth', ar: 'الفم' },
          { en: 'Pharynx', ar: 'البلعوم' },
          { en: 'Food pipe', ar: 'المريء' },
          { en: 'Stomach', ar: 'المعدة' },
          { en: 'Small intestine', ar: 'الأمعاء الدقيقة' },
          { en: 'Large intestine', ar: 'الأمعاء الغليظة' },
          { en: 'Anus', ar: 'فتحة الشرج' }
        ],
        explain: { en: 'Mouth, pharynx, food pipe, stomach, small intestine, large intestine, anus.', ar: 'الفم، ثم البلعوم، ثم المريء، ثم المعدة، ثم الأمعاء الدقيقة، ثم الأمعاء الغليظة، ثم فتحة الشرج.' }
      },
      {
        type: 'reveal',
        title: { en: 'The first stops', ar: 'المحطات الأولى' },
        text: { en: 'Open each card.', ar: 'افتح كل بطاقة.' },
        cards: [
          { h: { en: 'Teeth', ar: 'الأسنان' }, t: { en: 'They cut and grind food into small pieces while you chew.', ar: 'تقطع الطعام وتطحنه إلى قطع صغيرة أثناء المضغ.' }, icon: 'assets/icons/science/a-tooth.svg' },
          { h: { en: 'Saliva', ar: 'اللعاب' }, t: { en: 'A digestive juice made in the mouth. It mixes with food and starts to digest the starch in bread and rice.', ar: 'عصارة هاضمة تُفرز في الفم، تختلط بالطعام وتبدأ هضم النشا الموجود في الخبز والأرز.' }, icon: 'assets/icons/science/a-droplet.svg' },
          { h: { en: 'Food pipe', ar: 'المريء' }, t: { en: 'Its muscles squeeze the food down to the stomach, even if you are upside down!', ar: 'تنقبض عضلاته فتدفع الطعام إلى المعدة، حتى لو كنت مقلوبًا رأسًا على عقب!' }, icon: 'assets/icons/science/a-apple.svg' }
        ]
      },
      {
        type: 'match',
        title: { en: 'Match the organ to its job', ar: 'صِل العضو بوظيفته' },
        pairs: [
          { a: { en: 'Pharynx', ar: 'البلعوم' }, b: { en: 'Pushes food into the food pipe', ar: 'يدفع الطعام إلى المريء' } },
          { a: { en: 'Stomach', ar: 'المعدة' }, b: { en: 'Pours digestive juice onto the food', ar: 'تفرز عصارة هاضمة على الطعام' } },
          { a: { en: 'Small intestine', ar: 'الأمعاء الدقيقة' }, b: { en: 'Completes digestion and absorbs nutrients', ar: 'يكتمل فيها الهضم وتمتص العناصر الغذائية' } },
          { a: { en: 'Large intestine', ar: 'الأمعاء الغليظة' }, b: { en: 'Takes more water from undigested food', ar: 'تمتص مزيدًا من الماء من الطعام غير المهضوم' } },
          { a: { en: 'Anus', ar: 'فتحة الشرج' }, b: { en: 'Lets waste out of the body', ar: 'تخرج منها الفضلات خارج الجسم' } }
        ],
        explain: { en: 'Each part of the digestive tract has its own job, and they work together.', ar: 'لكل جزء من القناة الهضمية وظيفة خاصة، وجميعها تعمل معًا.' }
      },
      {
        type: 'table',
        title: { en: 'Animals digest food too', ar: 'الحيوانات تهضم الطعام أيضًا' },
        text: { en: 'A fish lives in water and a cat lives on land, but both digest food in a similar way.', ar: 'تعيش السمكة في الماء والقطة على اليابسة، لكن كلتيهما تهضم الطعام بطريقة متشابهة.' },
        head: [{ en: '', ar: '' }, { en: 'Fish', ar: 'السمكة' }, { en: 'Cat', ar: 'القطة' }],
        rows: [
          [{ en: 'Tract starts at', ar: 'تبدأ القناة الهضمية بـ' }, { en: 'Mouth', ar: 'الفم' }, { en: 'Mouth', ar: 'الفم' }],
          [{ en: 'Has a stomach and intestine', ar: 'بها معدة وأمعاء' }, '✔', '✔'],
          [{ en: 'Tract ends at', ar: 'تنتهي القناة الهضمية بـ' }, { en: 'Anus', ar: 'فتحة الشرج' }, { en: 'Anus', ar: 'فتحة الشرج' }]
        ],
        note: { en: 'Many animals have a digestive tract that starts with a mouth and ends with an anus.', ar: 'لكثير من الحيوانات قناة هضمية تبدأ بالفم وتنتهي بفتحة الشرج.' }
      },
      {
        type: 'mcq',
        title: { en: 'Check', ar: 'تحقّق' },
        question: { en: 'Which of these is NOT part of the digestive tract?', ar: 'أي مما يلي ليس جزءًا من القناة الهضمية؟' },
        options: [{ en: 'Stomach', ar: 'المعدة' }, { en: 'Nose', ar: 'الأنف' }, { en: 'Food pipe', ar: 'المريء' }, { en: 'Small intestine', ar: 'الأمعاء الدقيقة' }],
        answer: 1,
        explain: { en: 'The nose belongs to the respiratory system: air, not food, passes through it.', ar: 'الأنف جزء من الجهاز التنفسي، يمر خلاله الهواء وليس الطعام.' }
      },
      {
        type: 'truefalse',
        title: { en: 'True or false?', ar: 'صواب أم خطأ؟' },
        statements: [
          { s: { en: 'Food passes from the pharynx through the food pipe to the stomach.', ar: 'ينتقل الطعام من البلعوم عبر المريء إلى المعدة.' }, answer: true, explain: { en: 'The food pipe links the pharynx to the stomach.', ar: 'المريء يصل بين البلعوم والمعدة.' } },
          { s: { en: 'Digestive juices are made only in the mouth.', ar: 'تُفرز العصارات الهاضمة في الفم فقط.' }, answer: false, explain: { en: 'Digestive juices are also made in the stomach and the small intestine.', ar: 'تُفرز العصارات الهاضمة أيضًا في المعدة والأمعاء الدقيقة.' } },
          { s: { en: 'Food is broken down into simple substances during digestion.', ar: 'يتحول الطعام أثناء الهضم إلى مواد بسيطة.' }, answer: true, explain: { en: 'Simple substances can be absorbed and used by the body.', ar: 'يستطيع الجسم امتصاص المواد البسيطة والاستفادة منها.' } }
        ]
      }
    ],
    recap: [
      { en: 'Digestion breaks food down into simple substances that the body can absorb.', ar: 'الهضم يحوّل الطعام إلى مواد بسيطة يسهل على الجسم امتصاصها.' },
      { en: 'Food goes: mouth, pharynx, food pipe, stomach, small intestine, large intestine, anus.', ar: 'مسار الطعام: الفم، البلعوم، المريء، المعدة، الأمعاء الدقيقة، الأمعاء الغليظة، فتحة الشرج.' },
      { en: 'Digestive juices are made in the mouth, the stomach and the small intestine.', ar: 'تُفرز العصارات الهاضمة في الفم والمعدة والأمعاء الدقيقة.' }
    ]
  },

  {
    id: 'u3l2', no: '2', ready: true, minutes: 13,
    title: { en: 'The Function of Saliva', ar: 'وظيفة اللعاب' },
    objectives: [
      { en: 'Test a food for starch with iodine solution', ar: 'تكشف عن النشا في الغذاء باستخدام محلول اليود' },
      { en: 'Show with an activity that saliva changes starch into sugar', ar: 'تثبت بنشاط أن اللعاب يحوّل النشا إلى سكر' },
      { en: 'Explain why bread tastes sweet after long chewing', ar: 'تفسّر الشعور بطعم حلو عند مضغ الخبز مدة طويلة' }
    ],
    vocab: [
      { en: 'saliva', ar: 'اللعاب' },
      { en: 'digestive juice', ar: 'عصارة هاضمة' },
      { en: 'starch', ar: 'النشا' },
      { en: 'iodine solution', ar: 'محلول اليود' }
    ],
    slides: [
      {
        type: 'cards',
        title: { en: 'Key words', ar: 'كلمات مهمة' },
        text: { en: 'Tap each card to turn it over.', ar: 'اضغط على كل بطاقة لتقلبها.' },
        cards: [
          { front: { en: 'digestive juice', ar: 'عصارة هاضمة' }, back: { en: 'A liquid made in the body that digests (breaks down) food.', ar: 'سائل يفرزه الجسم وظيفته هضم الطعام (تكسيره).' } },
          { front: { en: 'saliva', ar: 'اللعاب' }, back: { en: 'The digestive juice made in your mouth.', ar: 'العصارة الهاضمة التي تُفرز في فمك.' } },
          { front: { en: 'starch', ar: 'النشا' }, back: { en: 'A complex food found in bread, rice, potatoes and pasta.', ar: 'مادة غذائية معقدة توجد في الخبز والأرز والبطاطس والمكرونة.' } },
          { front: { en: 'iodine solution', ar: 'محلول اليود' }, back: { en: 'A brown liquid that turns blue-black when it touches starch.', ar: 'سائل بني يتحول لونه إلى الأزرق الداكن عند ملامسة النشا.' } }
        ]
      },
      {
        type: 'example',
        title: { en: 'How to test for starch', ar: 'كيف نكشف عن النشا؟' },
        problem: { en: 'Is there starch in a slice of potato and in a spoon of sugar?', ar: 'هل توجد مادة النشا في شريحة بطاطس وفي ملعقة سكر؟' },
        steps: [
          { en: 'Put the potato slice and the sugar on two separate plates.', ar: 'ضع شريحة البطاطس والسكر في طبقين منفصلين.' },
          { en: 'Add a drop of dilute iodine solution to each one.', ar: 'أضف نقطة من محلول اليود المخفف على كل منهما.' },
          { en: 'Potato: the brown iodine turns blue-black.', ar: 'البطاطس: يتحول لون اليود البني إلى الأزرق الداكن.' },
          { en: 'Sugar: the iodine stays brown.', ar: 'السكر: يبقى لون اليود بنيًا.' }
        ],
        answer: { en: 'The potato contains starch; the sugar does not. A blue-black colour means starch is there.', ar: 'البطاطس تحتوي على النشا أما السكر فلا. ظهور اللون الأزرق الداكن يعني وجود النشا.' },
        tip: { en: 'Safety: iodine stains skin and clothes, and it is not for eating. Throw the tested food away.', ar: 'للأمان: اليود يترك بقعًا على الجلد والملابس ولا يؤكل، فتخلّص من الطعام بعد اختباره.' }
      },
      {
        type: 'example',
        title: { en: 'Activity: saliva changes starch', ar: 'نشاط: اللعاب يغيّر النشا' },
        problem: { en: 'You need: dilute starch solution, dilute iodine solution, two test tubes, a dropper, two clean cotton swabs (one soaked with your saliva, one with water), warm water at about 40 °C and goggles. What does saliva do to starch?', ar: 'تحتاج إلى: محلول نشا مخفف، ومحلول يود مخفف، وأنبوبتي اختبار، وقطارة، وقطعتي قطن نظيفتين (إحداهما مبللة بلعابك والأخرى بالماء)، وماء دافئ نحو 40 °س، ونظارة أمان. ماذا يفعل اللعاب بالنشا؟' },
        steps: [
          { en: 'Put on goggles. Pour the same amount of starch solution into tubes 1 and 2.', ar: 'ارتدِ نظارة الأمان، وضع كمية متساوية من محلول النشا في الأنبوبتين 1 و2.' },
          { en: 'Put the swab with saliva into tube 1 and the swab with water into tube 2.', ar: 'ضع قطعة القطن المبللة باللعاب في الأنبوبة 1، وقطعة القطن المبللة بالماء في الأنبوبة 2.' },
          { en: 'Stand both tubes in warm water (about 40 °C) for a few minutes, to be as warm as inside your body.', ar: 'ضع الأنبوبتين في ماء دافئ (نحو 40 °س) بضع دقائق، لتكون الحرارة مثل حرارة داخل جسمك.' },
          { en: 'Add one or two drops of iodine solution to each tube and compare the colours.', ar: 'أضف نقطة أو نقطتين من محلول اليود إلى كل أنبوبة، وقارن بين اللونين.' }
        ],
        answer: { en: 'Tube 1 (starch + saliva) stays brown: the starch was changed into sugar. Tube 2 (starch + water) turns blue-black: the starch is still there. Saliva is a digestive juice that digests starch into sugar.', ar: 'الأنبوبة 1 (نشا + لعاب) يبقى لونها بنيًا لأن النشا تحوّل إلى سكر. الأنبوبة 2 (نشا + ماء) يصبح لونها أزرق داكنًا لأن النشا ما زال موجودًا. اللعاب عصارة هاضمة تهضم النشا وتحوّله إلى سكر.' },
        tip: { en: 'Safety: wear goggles, use only your own clean swab and never drink from a test tube. Wash your hands at the end.', ar: 'للأمان: ارتدِ النظارة، واستخدم قطعة القطن الخاصة بك فقط، ولا تشرب من أنبوبة الاختبار أبدًا، واغسل يديك في النهاية.' }
      },
      {
        type: 'diagram',
        title: { en: 'The two tubes after adding iodine', ar: 'الأنبوبتان بعد إضافة اليود' },
        text: { en: 'Tap each number.', ar: 'اضغط على كل رقم.' },
        image: 'media/science/a/saliva-tubes.webp',
        spots: [
          { x: 36, y: 66, h: { en: 'Tube 1: starch + saliva', ar: 'الأنبوبة 1: نشا + لعاب' }, t: { en: 'The iodine stays brown. No starch is left: saliva changed it into sugar.', ar: 'يبقى لون اليود بنيًا، فلم يتبقَّ نشا لأن اللعاب حوّله إلى سكر.' } },
          { x: 64, y: 66, h: { en: 'Tube 2: starch + water', ar: 'الأنبوبة 2: نشا + ماء' }, t: { en: 'The colour turns blue-black. Water does not digest starch.', ar: 'يتحول اللون إلى الأزرق الداكن، فالماء لا يهضم النشا.' } },
          { x: 20, y: 75, h: { en: 'Warm water', ar: 'ماء دافئ' }, t: { en: 'About 40 °C, close to the temperature inside your body, where saliva works best.', ar: 'نحو 40 °س، قريبة من درجة حرارة داخل جسمك، حيث يعمل اللعاب على أفضل وجه.' } },
          { x: 36, y: 10, h: { en: 'Dropper with iodine', ar: 'قطارة بها يود' }, t: { en: 'A drop or two of iodine solution shows whether starch is there.', ar: 'نقطة أو نقطتان من محلول اليود تكشفان عن وجود النشا.' } }
        ]
      },
      {
        type: 'mcq',
        title: { en: 'Think about it', ar: 'فكّر' },
        question: { en: 'Why are the test tubes put in warm water at about 40 °C?', ar: 'لماذا توضع أنبوبتا الاختبار في ماء دافئ درجة حرارته نحو 40 °س؟' },
        options: [
          { en: 'To make it as warm as inside the body', ar: 'لتكون الحرارة مثل حرارة داخل الجسم' },
          { en: 'To boil the starch', ar: 'لغلي النشا' },
          { en: 'To clean the tubes', ar: 'لتنظيف الأنبوبتين' },
          { en: 'To turn the iodine blue', ar: 'لتحويل لون اليود إلى الأزرق' }
        ],
        answer: 0,
        explain: { en: 'Saliva works in your mouth, which is warm. The warm water copies the temperature inside the body.', ar: 'يعمل اللعاب داخل فمك الدافئ، والماء الدافئ يحاكي درجة الحرارة داخل الجسم.' }
      },
      {
        type: 'sort',
        title: { en: 'What colour will the iodine be?', ar: 'ما لون اليود؟' },
        text: { en: 'A drop of iodine solution is added to each one.', ar: 'نضيف نقطة من محلول اليود إلى كل مما يلي.' },
        groups: [{ en: 'Turns blue-black', ar: 'يتحول إلى الأزرق الداكن' }, { en: 'Stays brown', ar: 'يبقى بنيًا' }],
        items: [
          { t: { en: 'Bread', ar: 'الخبز' }, g: 0 },
          { t: { en: 'Boiled rice', ar: 'الأرز المسلوق' }, g: 0 },
          { t: { en: 'Starch solution mixed with water', ar: 'محلول نشا مخلوط بالماء' }, g: 0 },
          { t: { en: 'Sugar dissolved in water', ar: 'سكر مذاب في الماء' }, g: 1 },
          { t: { en: 'Plain water', ar: 'ماء فقط' }, g: 1 },
          { t: { en: 'Starch solution warmed with saliva', ar: 'محلول نشا مُدفّأ مع اللعاب' }, g: 1 }
        ],
        explain: { en: 'Iodine turns blue-black only where there is starch. Saliva removes the starch by changing it into sugar.', ar: 'يتحول اليود إلى الأزرق الداكن فقط عند وجود النشا، واللعاب يزيل النشا بتحويله إلى سكر.' }
      },
      {
        type: 'blanks',
        title: { en: 'Why does bread taste sweet?', ar: 'لماذا يصبح طعم الخبز حلوًا؟' },
        text: { en: 'Use the words in the box.', ar: 'استخدم الكلمات في الصندوق.' },
        sentence: {
          en: 'If you chew bread for a long time, it starts to taste [[sweet]].\nThis is because [[saliva]] changes some of the starch into [[sugar]].',
          ar: 'إذا مضغت الخبز مدة طويلة تشعر بطعم [[حلو]].\nوذلك لأن [[اللعاب]] يحوّل بعض النشا إلى [[سكر]].'
        },
        bank: [{ en: 'sweet', ar: 'حلو' }, { en: 'saliva', ar: 'اللعاب' }, { en: 'sugar', ar: 'سكر' }, { en: 'salty', ar: 'مالح' }],
        explain: { en: 'Saliva is a digestive juice: it starts digesting starch in the mouth.', ar: 'اللعاب عصارة هاضمة تبدأ هضم النشا في الفم.' }
      },
      {
        type: 'truefalse',
        title: { en: 'True or false?', ar: 'صواب أم خطأ؟' },
        statements: [
          { s: { en: 'Saliva is one of the digestive juices of the body.', ar: 'اللعاب إحدى العصارات الهاضمة في الجسم.' }, answer: true, explain: { en: 'It is the digestive juice of the mouth.', ar: 'هو العصارة الهاضمة التي تُفرز في الفم.' } },
          { s: { en: 'Saliva changes starch into iodine.', ar: 'اللعاب يحوّل النشا إلى يود.' }, answer: false, explain: { en: 'Saliva changes starch into sugar. Iodine is only used to test for starch.', ar: 'اللعاب يحوّل النشا إلى سكر، أما اليود فيُستخدم فقط للكشف عن النشا.' } },
          { s: { en: 'Iodine solution turns blue-black when starch is present.', ar: 'يتحول محلول اليود إلى اللون الأزرق الداكن عند وجود النشا.' }, answer: true, explain: { en: 'This colour change is the test for starch.', ar: 'هذا التغير في اللون هو اختبار الكشف عن النشا.' } }
        ]
      }
    ],
    recap: [
      { en: 'Saliva is a digestive juice made in the mouth.', ar: 'اللعاب عصارة هاضمة تُفرز في الفم.' },
      { en: 'Saliva changes some of the starch in food into sugar.', ar: 'يحوّل اللعاب جزءًا من النشا الموجود في الطعام إلى سكر.' },
      { en: 'Iodine solution turns blue-black when starch is present.', ar: 'يتحول لون محلول اليود إلى الأزرق الداكن عند وجود النشا.' }
    ]
  },

  {
    id: 'u3l3', no: '3', ready: true, minutes: 13,
    title: { en: 'How Absorption Works', ar: 'كيف يحدث الامتصاص' },
    objectives: [
      { en: 'Explain how digested food is absorbed in the small intestine', ar: 'تشرح كيف يُمتص الغذاء المهضوم في الأمعاء الدقيقة' },
      { en: 'Describe how villi help absorption', ar: 'تصف كيف تساعد الخملات على الامتصاص' },
      { en: 'Follow nutrients from the intestine to the whole body', ar: 'تتتبّع انتقال العناصر الغذائية من الأمعاء إلى الجسم كله' }
    ],
    vocab: [
      { en: 'absorption', ar: 'الامتصاص' },
      { en: 'nutrients', ar: 'العناصر الغذائية' },
      { en: 'villi', ar: 'الخملات' },
      { en: 'surface area', ar: 'مساحة السطح' }
    ],
    slides: [
      {
        type: 'concept',
        title: { en: 'From food to blood', ar: 'من الغذاء إلى الدم' },
        text: { en: 'Digestion turns food into simple substances called nutrients. Now the body must take them in.', ar: 'يحوّل الهضم الطعام إلى مواد بسيطة تسمى العناصر الغذائية، والآن يجب أن يحصل عليها الجسم.' },
        icon: 'assets/icons/science/a-blood.svg',
        points: [
          { h: { en: 'Absorption', ar: 'الامتصاص' }, t: { en: 'Digested nutrients pass through the wall of the small intestine into the blood.', ar: 'انتقال العناصر الغذائية المهضومة عبر جدار الأمعاء الدقيقة إلى الدم.' } },
          { h: { en: 'The main place', ar: 'العضو الرئيسي' }, t: { en: 'The small intestine is the main organ where nutrients and most of the water are absorbed.', ar: 'الأمعاء الدقيقة هي العضو الرئيسي الذي تُمتص فيه العناصر الغذائية ومعظم الماء.' } }
        ],
        note: { en: '**Villi** are very small bumps on the inner wall of the small intestine.', ar: '**الخملات** نتوءات صغيرة جدًا على الجدار الداخلي للأمعاء الدقيقة.' }
      },
      {
        type: 'diagram',
        title: { en: 'Inside one villus', ar: 'داخل خملة واحدة' },
        text: { en: 'A single villus, drawn very much bigger than it is. Tap each number.', ar: 'خملة واحدة مرسومة أكبر من حجمها الحقيقي بكثير. اضغط على كل رقم.' },
        image: 'media/science/a/villus.webp',
        spots: [
          { x: 59.5, y: 33, h: { en: 'Thin outer wall', ar: 'جدار خارجي رقيق' }, t: { en: 'Digested food touches this thin wall, and nutrients pass through it.', ar: 'يلامس الغذاء المهضوم هذا الجدار الرقيق، فتمر العناصر الغذائية خلاله.' } },
          { x: 52, y: 46, h: { en: 'Tiny blood vessels', ar: 'أوعية دموية دقيقة' }, t: { en: 'A network of tiny blood vessels inside the villus picks up the nutrients.', ar: 'شبكة من الأوعية الدموية الدقيقة داخل الخملة تحمل العناصر الغذائية.' } },
          { x: 20, y: 89, h: { en: 'Blood comes in', ar: 'دم قادم' }, t: { en: 'Blood flows into the villus here.', ar: 'يدخل الدم إلى الخملة من هنا.' } },
          { x: 70, y: 93, h: { en: 'Blood leaves with nutrients', ar: 'دم خارج محمّل بالغذاء' }, t: { en: 'Blood carries the nutrients away, first to the liver and then to the whole body.', ar: 'يحمل الدم العناصر الغذائية إلى الكبد أولًا ثم إلى الجسم كله.' } }
        ]
      },
      {
        type: 'example',
        title: { en: 'Activity: a towel and a smooth cloth', ar: 'نشاط: منشفة وقطعة قماش ناعمة' },
        problem: { en: 'You need: a flat, smooth cotton cloth, a towel with loops (same size), and two containers with the same amount of water. Which one soaks up more water?', ar: 'تحتاج إلى: قطعة قماش قطني ناعمة مسطحة، ومنشفة بها حلقات (بالحجم نفسه)، ووعاءين بهما كمية متساوية من الماء. أيهما يمتص ماء أكثر؟' },
        steps: [
          { en: 'Feel both fabrics. The towel is rough, with many small loops.', ar: 'تحسّس القطعتين: المنشفة خشنة وبها حلقات صغيرة كثيرة.' },
          { en: 'Dip each one into its own container for a few seconds.', ar: 'اغمر كل قطعة في وعاء خاص بها بضع ثوانٍ.' },
          { en: 'Lift them out and compare the water left in each container.', ar: 'ارفع القطعتين وقارن بين كمية الماء المتبقية في كل وعاء.' }
        ],
        answer: { en: 'Less water is left in the towel container: the towel soaked up more. Its loops give it a bigger surface, like the villi of the small intestine.', ar: 'يتبقى ماء أقل في وعاء المنشفة، أي أنها امتصت ماء أكثر؛ لأن حلقاتها تزيد مساحة سطحها مثل خملات الأمعاء الدقيقة.' },
        tip: { en: 'Safety: do it on a tray and wipe up any spills so nobody slips.', ar: 'للأمان: نفّذ النشاط فوق صينية، وجفف أي ماء ينسكب حتى لا ينزلق أحد.' }
      },
      {
        type: 'concept',
        title: { en: 'Why villi help', ar: 'كيف تساعد الخملات؟' },
        icon: 'assets/icons/science/a-sponge.svg',
        points: [
          { h: { en: 'A bigger surface', ar: 'مساحة سطح أكبر' }, t: { en: 'Millions of villi make the inside of the small intestine much bigger, so nutrients are absorbed well.', ar: 'ملايين الخملات تزيد مساحة السطح الداخلي للأمعاء الدقيقة كثيرًا، فتُمتص العناصر الغذائية بكفاءة.' } },
          { h: { en: 'Close to the blood', ar: 'قريبة من الدم' }, t: { en: 'Each villus has tiny blood vessels, so nutrients reach the blood quickly.', ar: 'في كل خملة أوعية دموية دقيقة، فتصل العناصر الغذائية إلى الدم بسرعة.' } },
          { h: { en: 'What is left', ar: 'ما يتبقى' }, t: { en: 'Undigested food moves on to the large intestine. More water is taken from it, and the waste leaves through the anus as feces.', ar: 'ينتقل الطعام غير المهضوم إلى الأمعاء الغليظة فيُمتص منه مزيد من الماء، وتخرج الفضلات من فتحة الشرج في صورة براز.' } }
        ]
      },
      {
        type: 'order',
        title: { en: 'The journey of a nutrient', ar: 'رحلة عنصر غذائي' },
        text: { en: 'Put the steps in order.', ar: 'رتّب الخطوات.' },
        items: [
          { en: 'Food is digested in the small intestine', ar: 'يُهضم الطعام في الأمعاء الدقيقة' },
          { en: 'Nutrients pass through the wall of a villus', ar: 'تمر العناصر الغذائية عبر جدار الخملة' },
          { en: 'Nutrients enter the tiny blood vessels', ar: 'تدخل العناصر الغذائية إلى الأوعية الدموية الدقيقة' },
          { en: 'Blood carries them to the liver', ar: 'يحملها الدم إلى الكبد' },
          { en: 'Blood sends them to the whole body', ar: 'يرسلها الدم إلى الجسم كله' }
        ],
        explain: { en: 'The liver stores some nutrients and sends them to the body when they are needed.', ar: 'يخزن الكبد بعض العناصر الغذائية ويرسلها إلى الجسم عند الحاجة إليها.' }
      },
      {
        type: 'mcq',
        title: { en: 'Check', ar: 'تحقّق' },
        question: { en: 'Villi are most like…', ar: 'تشبه الخملاتُ…' },
        options: [
          { en: 'the loops of a towel', ar: 'حلقات المنشفة' },
          { en: 'a smooth glass surface', ar: 'سطحًا زجاجيًا أملس' },
          { en: 'a sheet of plastic', ar: 'لوحًا من البلاستيك' },
          { en: 'a piece of smooth paper', ar: 'ورقة ناعمة' }
        ],
        answer: 0,
        explain: { en: 'Like towel loops, villi make the surface bigger, so more can be absorbed.', ar: 'مثل حلقات المنشفة تزيد الخملات مساحة السطح، فيزداد الامتصاص.' }
      },
      {
        type: 'sort',
        title: { en: 'Where does it go?', ar: 'إلى أين يذهب؟' },
        groups: [{ en: 'Absorbed into the blood', ar: 'يُمتص إلى الدم' }, { en: 'Leaves the body as waste', ar: 'يخرج من الجسم كفضلات' }],
        items: [
          { t: { en: 'Sugar from digested starch', ar: 'السكر الناتج من هضم النشا' }, g: 0 },
          { t: { en: 'Most of the water you drink', ar: 'معظم الماء الذي تشربه' }, g: 0 },
          { t: { en: 'Nutrients from digested meat and beans', ar: 'العناصر الغذائية من اللحوم والفول المهضومة' }, g: 0 },
          { t: { en: 'Undigested food (feces)', ar: 'الطعام غير المهضوم (البراز)' }, g: 1 },
          { t: { en: 'Tough plant fibres that were not digested', ar: 'ألياف نباتية لم تُهضم' }, g: 1 }
        ],
        explain: { en: 'Simple, digested substances are absorbed. What cannot be digested leaves through the anus.', ar: 'تُمتص المواد البسيطة المهضومة، أما ما لا يُهضم فيخرج من فتحة الشرج.' }
      },
      {
        type: 'input',
        title: { en: 'Name it', ar: 'ما اسمها؟' },
        question: { en: 'What do we call the tiny bumps on the inner wall of the small intestine?', ar: 'ماذا نسمي النتوءات الصغيرة جدًا على الجدار الداخلي للأمعاء الدقيقة؟' },
        answer: { en: 'villi', ar: 'الخملات' }, accept: ['villus', 'خملات', 'الخملات', 'خملة'],
        explain: { en: 'Villi increase the surface area of the small intestine for absorption.', ar: 'الخملات تزيد مساحة سطح الأمعاء الدقيقة فيزداد الامتصاص.' }
      },
      {
        type: 'truefalse',
        title: { en: 'True or false?', ar: 'صواب أم خطأ؟' },
        statements: [
          { s: { en: 'Most nutrients are absorbed in the stomach.', ar: 'تُمتص معظم العناصر الغذائية في المعدة.' }, answer: false, explain: { en: 'Most nutrients are absorbed in the small intestine.', ar: 'تُمتص معظم العناصر الغذائية في الأمعاء الدقيقة.' } },
          { s: { en: 'The large intestine takes more water from undigested food.', ar: 'تمتص الأمعاء الغليظة مزيدًا من الماء من الطعام غير المهضوم.' }, answer: true, explain: { en: 'Then the waste leaves the body through the anus.', ar: 'ثم تخرج الفضلات من الجسم عبر فتحة الشرج.' } },
          { s: { en: 'Blood from the small intestine passes through the liver first.', ar: 'يمر الدم القادم من الأمعاء الدقيقة بالكبد أولًا.' }, answer: true, explain: { en: 'The liver stores some nutrients and sends them on when the body needs them.', ar: 'يخزن الكبد بعض العناصر الغذائية ويرسلها حين يحتاجها الجسم.' } }
        ]
      }
    ],
    recap: [
      { en: 'Absorption: digested nutrients pass from the small intestine into the blood.', ar: 'الامتصاص: انتقال العناصر الغذائية المهضومة من الأمعاء الدقيقة إلى الدم.' },
      { en: 'Villi give the small intestine a much bigger surface and contain tiny blood vessels.', ar: 'الخملات تزيد مساحة سطح الأمعاء الدقيقة، وبداخلها أوعية دموية دقيقة.' },
      { en: 'Blood carries nutrients to the liver and then to the whole body.', ar: 'يحمل الدم العناصر الغذائية إلى الكبد ثم إلى الجسم كله.' }
    ]
  },

  /* ======================= Chapter 4 · Blood Circulation and Excretion ======================= */
  {
    id: 'u4l1', no: '1', ready: true, minutes: 14,
    title: { en: 'Heart and Blood', ar: 'القلب والدم' },
    objectives: [
      { en: 'Explain how the heart and blood carry oxygen and nutrients to the whole body', ar: 'توضّح دور القلب والدم في نقل الأكسجين والعناصر الغذائية إلى أجزاء الجسم' },
      { en: 'Trace the path of blood between the heart, the lungs and the body', ar: 'تتتبّع مسار الدم بين القلب والرئتين والجسم' },
      { en: 'Relate exercise to a faster pulse and the body’s need for oxygen', ar: 'تربط بين النشاط البدني وزيادة النبض وحاجة الجسم إلى الأكسجين' }
    ],
    vocab: [
      { en: 'heart', ar: 'القلب' },
      { en: 'blood vessels', ar: 'الأوعية الدموية' },
      { en: 'heartbeat', ar: 'نبضة القلب' },
      { en: 'pulse', ar: 'النبض' },
      { en: 'blood circulation', ar: 'الدورة الدموية' }
    ],
    slides: [
      {
        type: 'concept',
        title: { en: 'The heart is a pump', ar: 'القلب مضخة' },
        text: { en: 'Every part of your body needs oxygen and nutrients to make energy. Blood carries them, and the heart pumps the blood.', ar: 'يحتاج كل جزء من جسمك إلى الأكسجين والعناصر الغذائية لإنتاج الطاقة. الدم ينقلها، والقلب يضخ الدم.' },
        image: 'media/science/a/pulse.webp',
        points: [
          { h: { en: 'The heart', ar: 'القلب' }, t: { en: 'It works like a pump: it sends blood through the blood vessels to all parts of the body and receives it back.', ar: 'يعمل كمضخة: يدفع الدم في الأوعية الدموية إلى جميع أجزاء الجسم، ثم يستقبله مرة أخرى.' } },
          { h: { en: 'Heartbeat', ar: 'نبضة القلب' }, t: { en: 'Each push of the heart as it pumps blood.', ar: 'الحركة المستمرة للقلب وهو يضخ الدم.' } },
          { h: { en: 'Pulse', ar: 'النبض' }, t: { en: 'The heartbeat travels along the blood vessels. You can feel it at the wrist, the neck and the ankle.', ar: 'تنتقل نبضات القلب عبر الأوعية الدموية، ويمكنك الإحساس بها في الرسغ والرقبة والكاحل.' } }
        ],
        note: { en: '**Blood circulation** is the continuous movement of blood through the network of blood vessels around the body.', ar: '**الدورة الدموية** هي الحركة المستمرة للدم خلال شبكة من الأوعية الدموية المنتشرة في الجسم.' }
      },
      {
        type: 'diagram',
        title: { en: 'A network of blood vessels', ar: 'شبكة من الأوعية الدموية' },
        text: { en: 'Red: blood rich in oxygen. Blue: blood rich in carbon dioxide. Tap each number.', ar: 'الأحمر: دم غني بالأكسجين. الأزرق: دم غني بثاني أكسيد الكربون. اضغط على كل رقم.' },
        image: 'media/science/a/circulatory-system.webp',
        spots: [
          { x: 59, y: 29, h: { en: 'Heart', ar: 'القلب' }, t: { en: 'In the middle of the chest. It never stops pumping, day and night.', ar: 'في منتصف الصدر، ولا يتوقف عن الضخ ليلًا ونهارًا.' } },
          { x: 44, y: 26, h: { en: 'Blood vessels of the lungs', ar: 'أوعية الرئتين الدموية' }, t: { en: 'Here blood drops off carbon dioxide and picks up oxygen.', ar: 'هنا يتخلص الدم من ثاني أكسيد الكربون ويحمل الأكسجين.' } },
          { x: 49, y: 39, h: { en: 'Blood vessels of the kidneys', ar: 'أوعية الكليتين الدموية' }, t: { en: 'Blood goes to the kidneys to be cleaned of waste.', ar: 'يذهب الدم إلى الكليتين لينقّى من الفضلات.' } },
          { x: 60, y: 44, h: { en: 'The big blood vessels', ar: 'الأوعية الدموية الكبيرة' }, t: { en: 'A big red vessel carries blood away from the heart; a big blue one brings it back.', ar: 'وعاء أحمر كبير ينقل الدم بعيدًا عن القلب، ووعاء أزرق كبير يعيده إليه.' } },
          { x: 21, y: 42, h: { en: 'Arms', ar: 'الذراعان' }, t: { en: 'Blood vessels reach your fingertips. At the wrist you can feel your pulse.', ar: 'تصل الأوعية الدموية إلى أطراف أصابعك، وعند الرسغ يمكنك الإحساس بالنبض.' } },
          { x: 53, y: 75, h: { en: 'Legs', ar: 'الساقان' }, t: { en: 'Blood reaches your toes and comes back up to the heart.', ar: 'يصل الدم إلى أصابع قدميك ثم يعود صاعدًا إلى القلب.' } }
        ]
      },
      {
        type: 'diagram',
        title: { en: 'Round and round: the blood’s path', ar: 'مسار الدم في الجسم' },
        text: { en: 'Follow the numbers 1 to 4.', ar: 'تتبّع الأرقام من 1 إلى 4.' },
        image: 'media/science/a/circulation-loop.webp',
        spots: [
          { x: 84, y: 70, h: { en: '1. To the body', ar: '1. إلى الجسم' }, t: { en: 'The heart pumps blood rich in oxygen and nutrients to all parts of the body.', ar: 'يضخ القلب دمًا غنيًا بالأكسجين والعناصر الغذائية إلى جميع أجزاء الجسم.' } },
          { x: 16, y: 70, h: { en: '2. Back to the heart', ar: '2. العودة إلى القلب' }, t: { en: 'Blood carrying carbon dioxide and waste returns to the heart.', ar: 'يعود الدم المحمّل بثاني أكسيد الكربون والفضلات إلى القلب.' } },
          { x: 42, y: 30, h: { en: '3. To the lungs', ar: '3. إلى الرئتين' }, t: { en: 'The heart pumps this blood to the lungs.', ar: 'يضخ القلب هذا الدم إلى الرئتين.' } },
          { x: 58, y: 30, h: { en: '4. Back to the heart', ar: '4. العودة إلى القلب' }, t: { en: 'Oxygen-rich blood returns to the heart, ready to be pumped to the body again.', ar: 'يعود الدم الغني بالأكسجين إلى القلب ليضخه إلى الجسم من جديد.' } },
          { x: 50, y: 88, h: { en: 'The body', ar: 'الجسم' }, t: { en: 'Body parts take oxygen and nutrients, and give carbon dioxide and waste to the blood.', ar: 'تأخذ أجزاء الجسم الأكسجين والعناصر الغذائية، وتعطي الدم ثاني أكسيد الكربون والفضلات.' } },
          { x: 50, y: 12, h: { en: 'The lungs', ar: 'الرئتان' }, t: { en: 'The blood lets out carbon dioxide and takes in oxygen.', ar: 'يتخلص الدم من ثاني أكسيد الكربون ويحمل الأكسجين.' } }
        ]
      },
      {
        type: 'order',
        title: { en: 'Put the path in order', ar: 'رتّب مسار الدم' },
        text: { en: 'Start when the heart pumps blood to the body.', ar: 'ابدأ عندما يضخ القلب الدم إلى الجسم.' },
        items: [
          { en: 'The heart pumps oxygen-rich blood to the body', ar: 'يضخ القلب الدم الغني بالأكسجين إلى الجسم' },
          { en: 'Blood collects carbon dioxide and waste', ar: 'يجمع الدم ثاني أكسيد الكربون والفضلات' },
          { en: 'Blood returns to the heart', ar: 'يعود الدم إلى القلب' },
          { en: 'The heart pumps it to the lungs', ar: 'يضخه القلب إلى الرئتين' },
          { en: 'Blood lets out carbon dioxide and takes in oxygen', ar: 'يتخلص الدم من ثاني أكسيد الكربون ويأخذ الأكسجين' }
        ],
        explain: { en: 'Then the blood returns to the heart, and the journey starts again.', ar: 'ثم يعود الدم إلى القلب، وتبدأ الرحلة من جديد.' }
      },
      {
        type: 'example',
        title: { en: 'Activity: measure your pulse', ar: 'نشاط: قِس نبضك' },
        problem: { en: 'You need: a stopwatch. Does your heart beat faster after you move?', ar: 'تحتاج إلى: ساعة إيقاف. هل يدق قلبك أسرع بعد الحركة؟' },
        steps: [
          { en: 'Sit quietly for a minute. Put two fingers on your wrist, below the base of your thumb, until you feel the beat.', ar: 'اجلس هادئًا دقيقة، ثم ضع إصبعين على رسغك أسفل قاعدة الإبهام حتى تشعر بالنبض.' },
          { en: 'Count the beats for 1 minute while a friend watches the stopwatch.', ar: 'عُدّ النبضات مدة دقيقة واحدة بينما يراقب زميلك ساعة الإيقاف.' },
          { en: 'Jump lightly on the spot for 1 minute.', ar: 'اقفز قفزًا خفيفًا في مكانك مدة دقيقة واحدة.' },
          { en: 'Count your pulse again for 1 minute, and compare. Example: about 70 beats sitting, about 110 after jumping.', ar: 'عُدّ نبضك مرة أخرى مدة دقيقة وقارن. مثال: نحو 70 نبضة وأنت جالس، ونحو 110 نبضات بعد القفز.' }
        ],
        answer: { en: 'The heart beats faster during and after exercise, to send more oxygen and nutrients to the muscles so they can make more energy.', ar: 'يدق القلب أسرع أثناء المجهود وبعده، ليضخ الدم أسرع فيصل إلى العضلات مزيد من الأكسجين والعناصر الغذائية اللازمة لإنتاج الطاقة.' },
        tip: { en: 'Safety: jump gently on a clear, non-slippery floor. Stop if you feel dizzy. Use your fingers, not your thumb: the thumb has its own pulse.', ar: 'للأمان: اقفز برفق على أرض خالية غير زلقة، وتوقف إذا شعرت بدوار. استخدم أصابعك لا إبهامك، فللإبهام نبض خاص به.' }
      },
      {
        type: 'chart',
        title: { en: 'Example: one pupil’s pulse', ar: 'مثال: نبض أحد التلاميذ' },
        text: { en: 'Example data from one pupil. Your own numbers will be a little different.', ar: 'بيانات مثال لتلميذ واحد، وستكون أرقامك مختلفة قليلًا.' },
        kind: 'bar',
        labels: [{ en: 'Sitting', ar: 'جالس' }, { en: 'After walking', ar: 'بعد المشي' }, { en: 'After jumping', ar: 'بعد القفز' }, { en: '5 minutes later', ar: 'بعد 5 دقائق' }],
        values: [72, 90, 112, 76],
        axis: { en: 'Beats per minute', ar: 'نبضة في الدقيقة' },
        note: { en: 'The harder you work, the faster your heart beats. After rest, it slows down again.', ar: 'كلما زاد المجهود زادت سرعة نبضات القلب، وبعد الراحة تقل مرة أخرى.' }
      },
      {
        type: 'input',
        title: { en: 'A quick count', ar: 'عَدّ سريع' },
        question: { en: 'Mona counted 18 beats in 15 seconds. How many beats is that in 1 minute?', ar: 'عدّت منى 18 نبضة في 15 ثانية. كم نبضة يساوي ذلك في دقيقة واحدة؟' },
        answer: '72',
        hint: { en: '1 minute = 4 × 15 seconds.', ar: 'الدقيقة = 4 × 15 ثانية.' },
        explain: { en: '18 × 4 = 72 beats per minute.', ar: '18 × 4 = 72 نبضة في الدقيقة.' }
      },
      {
        type: 'mcq',
        title: { en: 'Think about it', ar: 'فكّر' },
        question: { en: 'Why does your pulse get faster when you run?', ar: 'لماذا يزداد نبضك عندما تجري؟' },
        options: [
          { en: 'To bring more oxygen and nutrients to the muscles quickly', ar: 'لتوصيل مزيد من الأكسجين والعناصر الغذائية إلى العضلات بسرعة' },
          { en: 'To let the blood rest', ar: 'لكي يرتاح الدم' },
          { en: 'Because there is no oxygen in the air', ar: 'لأنه لا يوجد أكسجين في الهواء' },
          { en: 'To digest food faster', ar: 'لهضم الطعام أسرع' }
        ],
        answer: 0,
        explain: { en: 'Working muscles need more energy, so they need more oxygen and nutrients. The heart pumps faster to deliver them.', ar: 'تحتاج العضلات العاملة إلى طاقة أكثر، أي إلى أكسجين وعناصر غذائية أكثر، فيضخ القلب الدم أسرع لتوصيلها.' }
      },
      {
        type: 'truefalse',
        title: { en: 'True or false?', ar: 'صواب أم خطأ؟' },
        statements: [
          { s: { en: 'The heart sends blood rich in carbon dioxide to the lungs.', ar: 'يرسل القلب الدم الغني بثاني أكسيد الكربون إلى الرئتين.' }, answer: true, explain: { en: 'In the lungs the blood gets rid of carbon dioxide and takes in oxygen.', ar: 'في الرئتين يتخلص الدم من ثاني أكسيد الكربون ويأخذ الأكسجين.' } },
          { s: { en: 'Blood carries oxygen and nutrients to the body parts.', ar: 'ينقل الدم الأكسجين والعناصر الغذائية إلى أجزاء الجسم.' }, answer: true, explain: { en: 'It also collects carbon dioxide and waste from them.', ar: 'ويجمع منها أيضًا ثاني أكسيد الكربون والفضلات.' } },
          { s: { en: 'You can feel your pulse only in your chest.', ar: 'يمكنك الإحساس بالنبض في صدرك فقط.' }, answer: false, explain: { en: 'You can also feel it at the wrist, the neck and the ankle.', ar: 'يمكنك الإحساس به أيضًا في الرسغ والرقبة والكاحل.' } }
        ]
      }
    ],
    recap: [
      { en: 'The heart is a pump that sends blood through blood vessels to the whole body.', ar: 'القلب مضخة تدفع الدم في الأوعية الدموية إلى الجسم كله.' },
      { en: 'Blood carries oxygen and nutrients to the body and carries carbon dioxide and waste away.', ar: 'ينقل الدم الأكسجين والعناصر الغذائية إلى الجسم، ويحمل منه ثاني أكسيد الكربون والفضلات.' },
      { en: 'During exercise the heart beats faster to bring more oxygen for energy.', ar: 'أثناء المجهود يدق القلب أسرع ليوصل مزيدًا من الأكسجين اللازم للطاقة.' }
    ]
  },

  {
    id: 'u4l2', no: '2', ready: true, minutes: 12,
    title: { en: 'How the Kidneys Work', ar: 'كيف تعمل الكليتان' },
    objectives: [
      { en: 'Explain that the body must get rid of waste products (excretion)', ar: 'توضّح أن الجسم يجب أن يتخلص من الفضلات (الإخراج)' },
      { en: 'Describe how the kidneys filter blood and make urine', ar: 'تصف كيف تنقّي الكليتان الدم وتكوّنان البول' },
      { en: 'Trace the path of urine out of the body', ar: 'تتتبّع مسار البول حتى يخرج من الجسم' }
    ],
    vocab: [
      { en: 'waste products', ar: 'الفضلات' },
      { en: 'excretion', ar: 'الإخراج' },
      { en: 'kidneys', ar: 'الكليتان' },
      { en: 'ureters', ar: 'الحالبان' },
      { en: 'urinary bladder', ar: 'المثانة البولية' },
      { en: 'urine', ar: 'البول' }
    ],
    slides: [
      {
        type: 'concept',
        title: { en: 'Cleaning the blood', ar: 'تنقية الدم' },
        text: { en: 'When your body uses oxygen and nutrients, it also makes things it does not need: waste products. They must leave the body.', ar: 'عندما يستفيد جسمك من الأكسجين والعناصر الغذائية تنتج مواد لا يحتاجها تسمى الفضلات، ويجب التخلص منها.' },
        icon: 'assets/icons/science/a-droplet.svg',
        points: [
          { h: { en: 'Excretion', ar: 'الإخراج' }, t: { en: 'Getting rid of waste products from the body.', ar: 'التخلص من الفضلات الضارة خارج الجسم.' } },
          { h: { en: 'The kidneys', ar: 'الكليتان' }, t: { en: 'They remove waste products and extra water from the blood, as urine.', ar: 'تخلّصان الدم من الفضلات والماء الزائد في صورة بول.' } }
        ],
        note: { en: '**Urine** is a liquid that contains waste products and extra water. It is made when the kidneys filter the blood.', ar: '**البول** سائل يحتوي على الفضلات والماء الزائد، ويتكوّن عندما تنقّي الكليتان الدم.' }
      },
      {
        type: 'diagram',
        title: { en: 'The urinary system', ar: 'الجهاز البولي' },
        text: { en: 'Tap each number.', ar: 'اضغط على كل رقم.' },
        image: 'media/science/a/urinary-system.webp',
        spots: [
          { x: 30, y: 33, h: { en: 'Kidney', ar: 'الكلية' }, t: { en: 'You have two kidneys, on the lower back, one on each side of the backbone. They filter the blood.', ar: 'لديك كليتان في أسفل الظهر، واحدة على كل جانب من العمود الفقري، وتنقّيان الدم.' } },
          { x: 53, y: 18, h: { en: 'Blood vessels', ar: 'الأوعية الدموية' }, t: { en: 'Blood with waste flows into the kidneys; cleaned blood flows back out.', ar: 'يدخل الدم المحمّل بالفضلات إلى الكليتين، ويخرج منهما الدم بعد تنقيته.' } },
          { x: 37, y: 60, h: { en: 'Ureter', ar: 'الحالب' }, t: { en: 'A thin tube from each kidney. Urine passes through the two ureters.', ar: 'أنبوبة رفيعة تخرج من كل كلية، ويمر البول خلال الحالبين.' } },
          { x: 50, y: 83, h: { en: 'Urinary bladder', ar: 'المثانة البولية' }, t: { en: 'It stores urine for a while, until it leaves the body.', ar: 'تخزن البول مؤقتًا حتى يخرج من الجسم.' } },
          { x: 70, y: 33, h: { en: 'The other kidney', ar: 'الكلية الأخرى' }, t: { en: 'Both kidneys do the same job, all the time.', ar: 'تقوم الكليتان بالعمل نفسه طوال الوقت.' } }
        ]
      },
      {
        type: 'order',
        title: { en: 'How urine is made and leaves', ar: 'تكوّن البول وخروجه' },
        text: { en: 'Put the steps in order.', ar: 'رتّب الخطوات.' },
        items: [
          { en: 'Blood carrying waste flows to the kidneys', ar: 'يتدفق الدم المحمّل بالفضلات إلى الكليتين' },
          { en: 'The kidneys filter waste and extra water from the blood', ar: 'تنقّي الكليتان الدم من الفضلات والماء الزائد' },
          { en: 'Urine passes through the two ureters', ar: 'يمر البول خلال الحالبين' },
          { en: 'Urine is stored in the urinary bladder', ar: 'يُخزَّن البول في المثانة البولية' },
          { en: 'Urine leaves the body', ar: 'يخرج البول من الجسم' }
        ],
        explain: { en: 'Kidneys, ureters, bladder, out of the body.', ar: 'الكليتان، ثم الحالبان، ثم المثانة البولية، ثم خارج الجسم.' }
      },
      {
        type: 'example',
        title: { en: 'Follow a glass of water', ar: 'تتبّع كوبًا من الماء' },
        problem: { en: 'You drink a big glass of water on a cool day. Where does the extra water go?', ar: 'شربت كوبًا كبيرًا من الماء في يوم بارد. إلى أين يذهب الماء الزائد؟' },
        steps: [
          { en: 'The water goes down the food pipe to the stomach and the intestines.', ar: 'ينزل الماء عبر المريء إلى المعدة والأمعاء.' },
          { en: 'It is absorbed into the blood.', ar: 'يُمتص إلى الدم.' },
          { en: 'The heart pumps the blood around the body, including to the kidneys.', ar: 'يضخ القلب الدم إلى أجزاء الجسم، ومنها الكليتان.' },
          { en: 'The kidneys take out the water the body does not need, together with waste.', ar: 'تُخرج الكليتان الماء الذي لا يحتاجه الجسم مع الفضلات.' }
        ],
        answer: { en: 'The extra water leaves as urine: kidneys, ureters, bladder, then out. That is why you need the toilet after drinking a lot.', ar: 'يخرج الماء الزائد في صورة بول: الكليتان، ثم الحالبان، ثم المثانة، ثم خارج الجسم. ولهذا تحتاج إلى دخول الحمام بعد شرب كمية كبيرة من الماء.' },
        tip: { en: 'Drink water often during the day: it helps your kidneys do their job.', ar: 'اشرب الماء كثيرًا خلال اليوم، فهو يساعد كليتيك على أداء عملهما.' }
      },
      {
        type: 'match',
        title: { en: 'Match the part to its job', ar: 'صِل العضو بوظيفته' },
        pairs: [
          { a: { en: 'Kidneys', ar: 'الكليتان' }, b: { en: 'Filter waste and extra water from the blood', ar: 'تنقّيان الدم من الفضلات والماء الزائد' } },
          { a: { en: 'Ureters', ar: 'الحالبان' }, b: { en: 'Carry urine from the kidneys to the bladder', ar: 'ينقلان البول من الكليتين إلى المثانة' } },
          { a: { en: 'Urinary bladder', ar: 'المثانة البولية' }, b: { en: 'Stores urine for a while', ar: 'تخزن البول مؤقتًا' } },
          { a: { en: 'Blood', ar: 'الدم' }, b: { en: 'Carries waste products to the kidneys', ar: 'ينقل الفضلات إلى الكليتين' } }
        ],
        explain: { en: 'Together, these parts form the urinary system, which cleans the blood.', ar: 'تكوّن هذه الأعضاء معًا الجهاز البولي المسؤول عن تنقية الدم.' }
      },
      {
        type: 'mcq',
        title: { en: 'Check', ar: 'تحقّق' },
        question: { en: 'Which organs filter the blood and take out waste products?', ar: 'ما العضوان اللذان ينقّيان الدم ويخلّصانه من الفضلات؟' },
        options: [{ en: 'The lungs', ar: 'الرئتان' }, { en: 'The kidneys', ar: 'الكليتان' }, { en: 'The stomach', ar: 'المعدة' }, { en: 'The heart', ar: 'القلب' }],
        answer: 1,
        explain: { en: 'The kidneys filter the blood. The waste and extra water leave as urine.', ar: 'الكليتان تنقّيان الدم، وتخرج الفضلات والماء الزائد في صورة بول.' }
      },
      {
        type: 'truefalse',
        title: { en: 'True or false?', ar: 'صواب أم خطأ؟' },
        statements: [
          { s: { en: 'Waste products are useful substances that the body keeps.', ar: 'الفضلات مواد مفيدة يحتفظ بها الجسم.' }, answer: false, explain: { en: 'Waste products are harmful and must leave the body.', ar: 'الفضلات مواد ضارة يجب التخلص منها خارج الجسم.' } },
          { s: { en: 'Urine passes from the kidneys through the ureters to the bladder.', ar: 'يمر البول من الكليتين عبر الحالبين إلى المثانة.' }, answer: true, explain: { en: 'The bladder stores it until it leaves the body.', ar: 'وتخزنه المثانة حتى يخرج من الجسم.' } },
          { s: { en: 'The two kidneys are in the chest, beside the heart.', ar: 'تقع الكليتان في الصدر بجوار القلب.' }, answer: false, explain: { en: 'The kidneys are on the lower back, one on each side of the backbone.', ar: 'تقع الكليتان في أسفل الظهر، واحدة على كل جانب من العمود الفقري.' } }
        ]
      },
      {
        type: 'blanks',
        title: { en: 'Complete', ar: 'أكمل' },
        text: { en: 'Use the words in the box.', ar: 'استخدم الكلمات في الصندوق.' },
        sentence: {
          en: 'Getting rid of waste products is called [[excretion]].\nThe kidneys filter the [[blood]] and make urine.\nUrine is stored in the urinary [[bladder]].',
          ar: 'التخلص من الفضلات يسمى [[الإخراج]].\nتنقّي الكليتان [[الدم]] وتكوّنان البول.\nيُخزَّن البول في [[المثانة]] البولية.'
        },
        bank: [{ en: 'excretion', ar: 'الإخراج' }, { en: 'blood', ar: 'الدم' }, { en: 'bladder', ar: 'المثانة' }, { en: 'digestion', ar: 'الهضم' }],
        explain: { en: 'Excretion removes waste. The kidneys clean the blood, and the bladder stores urine.', ar: 'الإخراج يخلّص الجسم من الفضلات؛ الكليتان تنقّيان الدم، والمثانة تخزن البول.' }
      }
    ],
    recap: [
      { en: 'Excretion means getting rid of waste products from the body.', ar: 'الإخراج يعني التخلص من الفضلات خارج الجسم.' },
      { en: 'The kidneys filter waste and extra water from the blood, making urine.', ar: 'تنقّي الكليتان الدم من الفضلات والماء الزائد فيتكوّن البول.' },
      { en: 'Urine goes through the ureters to the bladder, which stores it until it leaves the body.', ar: 'يمر البول في الحالبين إلى المثانة التي تخزنه حتى يخرج من الجسم.' }
    ]
  },

  {
    id: 'u4l3', no: '3', ready: true, minutes: 12,
    title: { en: 'Various Organs', ar: 'أعضاء تعمل معًا' },
    objectives: [
      { en: 'Locate the main organs in the chest, the abdomen and the back', ar: 'تحدد أماكن الأعضاء الرئيسية في الصدر والبطن والظهر' },
      { en: 'Explain how blood vessels connect the organs', ar: 'توضّح كيف تربط الأوعية الدموية بين الأعضاء' },
      { en: 'Conclude that body systems work together to keep you alive', ar: 'تستنتج أن أجهزة الجسم تعمل معًا بتكامل للحفاظ على الحياة' }
    ],
    vocab: [
      { en: 'chest', ar: 'الصدر' },
      { en: 'abdomen', ar: 'البطن' },
      { en: 'ribs', ar: 'الضلوع' },
      { en: 'backbone', ar: 'العمود الفقري' }
    ],
    slides: [
      {
        type: 'concept',
        title: { en: 'Organs packed together', ar: 'أعضاء متجاورة' },
        text: { en: 'Your organs sit close together inside spaces in the body called body cavities, because they work together.', ar: 'تترتب الأعضاء متجاورة داخل تجاويف الجسم، لأنها تعمل معًا لأداء وظائفها.' },
        icon: 'assets/icons/science/a-bone.svg',
        points: [
          { h: { en: 'Chest', ar: 'الصدر' }, t: { en: 'The two lungs and the heart between them. The ribs protect them.', ar: 'الرئتان اليمنى واليسرى والقلب بينهما، وتحميها الضلوع.' } },
          { h: { en: 'Abdomen', ar: 'البطن' }, t: { en: 'The stomach at the top, under the heart and lungs. Below it, the long small intestine, surrounded by the large intestine.', ar: 'المعدة في أعلى البطن أسفل القلب والرئتين، وتحتها الأمعاء الدقيقة الطويلة وتحيط بها الأمعاء الغليظة.' } },
          { h: { en: 'Back', ar: 'الظهر' }, t: { en: 'The two kidneys, on the lower back, one on each side of the backbone.', ar: 'الكليتان في أسفل الظهر، واحدة على كل جانب من العمود الفقري.' } }
        ]
      },
      {
        type: 'diagram',
        title: { en: 'Where are the organs?', ar: 'أين توجد الأعضاء؟' },
        text: { en: 'A simple map of the body, seen from the front. The dotted shapes are behind the other organs. Tap each number.', ar: 'خريطة مبسطة للجسم من الأمام، والأشكال المنقطة تقع خلف الأعضاء الأخرى. اضغط على كل رقم.' },
        image: 'media/science/a/body-map.webp',
        spots: [
          { x: 26, y: 35, h: { en: 'Lungs', ar: 'الرئتان' }, t: { en: 'In the chest, protected by the ribs.', ar: 'في الصدر، وتحميهما الضلوع.' } },
          { x: 52, y: 37, h: { en: 'Heart', ar: 'القلب' }, t: { en: 'Between the two lungs, also protected by the ribs.', ar: 'بين الرئتين، وتحميه الضلوع أيضًا.' } },
          { x: 72, y: 52, h: { en: 'Stomach', ar: 'المعدة' }, t: { en: 'In the upper abdomen, below the heart and lungs.', ar: 'في أعلى البطن، أسفل القلب والرئتين.' } },
          { x: 27, y: 52, h: { en: 'Liver', ar: 'الكبد' }, t: { en: 'A large organ in the upper abdomen. It stores some nutrients.', ar: 'عضو كبير في أعلى البطن، يخزن بعض العناصر الغذائية.' } },
          { x: 50, y: 77, h: { en: 'Small intestine', ar: 'الأمعاء الدقيقة' }, t: { en: 'A long tube, folded up below the stomach.', ar: 'أنبوبة طويلة ملتفة أسفل المعدة.' } },
          { x: 75, y: 74, h: { en: 'Large intestine', ar: 'الأمعاء الغليظة' }, t: { en: 'It goes around the small intestine like a frame.', ar: 'تحيط بالأمعاء الدقيقة مثل الإطار.' } },
          { x: 33, y: 69, h: { en: 'Kidneys (behind)', ar: 'الكليتان (في الخلف)' }, t: { en: 'On the lower back, one on each side of the backbone.', ar: 'في أسفل الظهر، واحدة على كل جانب من العمود الفقري.' } }
        ]
      },
      {
        type: 'sort',
        title: { en: 'Chest, abdomen or back?', ar: 'الصدر أم البطن أم الظهر؟' },
        groups: [{ en: 'Chest', ar: 'الصدر' }, { en: 'Abdomen', ar: 'البطن' }, { en: 'Lower back', ar: 'أسفل الظهر' }],
        items: [
          { t: { en: 'Right lung', ar: 'الرئة اليمنى' }, g: 0 },
          { t: { en: 'Heart', ar: 'القلب' }, g: 0 },
          { t: { en: 'Stomach', ar: 'المعدة' }, g: 1 },
          { t: { en: 'Small intestine', ar: 'الأمعاء الدقيقة' }, g: 1 },
          { t: { en: 'Large intestine', ar: 'الأمعاء الغليظة' }, g: 1 },
          { t: { en: 'Left kidney', ar: 'الكلية اليسرى' }, g: 2 },
          { t: { en: 'Right kidney', ar: 'الكلية اليمنى' }, g: 2 }
        ],
        explain: { en: 'Lungs and heart are in the chest, the digestive organs are in the abdomen, and the kidneys are on the lower back.', ar: 'الرئتان والقلب في الصدر، وأعضاء الهضم في البطن، والكليتان في أسفل الظهر.' }
      },
      {
        type: 'table',
        title: { en: 'Body systems you have met', ar: 'أجهزة الجسم التي تعرفت عليها' },
        head: [{ en: 'System', ar: 'الجهاز' }, { en: 'Main organs', ar: 'أهم الأعضاء' }, { en: 'Main job', ar: 'الوظيفة الرئيسية' }],
        rows: [
          [{ en: 'Respiratory', ar: 'التنفسي' }, { en: 'Nose, windpipe, lungs', ar: 'الأنف، القصبة الهوائية، الرئتان' }, { en: 'Takes in oxygen, gets rid of carbon dioxide', ar: 'الحصول على الأكسجين والتخلص من ثاني أكسيد الكربون' }],
          [{ en: 'Digestive', ar: 'الهضمي' }, { en: 'Mouth, stomach, intestines', ar: 'الفم، المعدة، الأمعاء' }, { en: 'Digests food and absorbs nutrients', ar: 'هضم الطعام وامتصاص العناصر الغذائية' }],
          [{ en: 'Circulatory', ar: 'الدوري' }, { en: 'Heart, blood vessels', ar: 'القلب، الأوعية الدموية' }, { en: 'Carries blood all around the body', ar: 'نقل الدم إلى جميع أجزاء الجسم' }],
          [{ en: 'Urinary', ar: 'البولي' }, { en: 'Kidneys, ureters, bladder', ar: 'الكليتان، الحالبان، المثانة' }, { en: 'Filters the blood and makes urine', ar: 'تنقية الدم وتكوين البول' }]
        ],
        note: { en: 'The blood vessels link all these systems together.', ar: 'الأوعية الدموية تربط بين كل هذه الأجهزة.' }
      },
      {
        type: 'example',
        title: { en: 'Teamwork during a race', ar: 'عمل جماعي أثناء السباق' },
        problem: { en: 'You run a race in the school yard. How do your body systems work together?', ar: 'تشارك في سباق جري في فناء المدرسة. كيف تتعاون أجهزة جسمك؟' },
        steps: [
          { en: 'Your muscles need much more energy.', ar: 'تحتاج عضلاتك إلى طاقة أكثر بكثير.' },
          { en: 'You breathe faster and deeper: the lungs take in more oxygen.', ar: 'تتنفس أسرع وأعمق: تحصل الرئتان على أكسجين أكثر.' },
          { en: 'Nutrients absorbed from your breakfast are in the blood.', ar: 'العناصر الغذائية الممتصة من إفطارك موجودة في الدم.' },
          { en: 'Your heart beats faster to carry oxygen and nutrients to the muscles.', ar: 'يدق قلبك أسرع لينقل الأكسجين والعناصر الغذائية إلى العضلات.' },
          { en: 'Blood carries carbon dioxide to the lungs and other waste to the kidneys.', ar: 'ينقل الدم ثاني أكسيد الكربون إلى الرئتين، والفضلات الأخرى إلى الكليتين.' }
        ],
        answer: { en: 'No organ works alone. The systems are connected by blood vessels and work together to keep you alive.', ar: 'لا يعمل أي عضو منفردًا؛ فالأجهزة متصلة بالأوعية الدموية وتعمل معًا بتكامل للحفاظ على الحياة.' },
        tip: { en: 'Drink water after a race: you lose water in sweat and in your breath.', ar: 'اشرب الماء بعد السباق، فأنت تفقد الماء في العرق وفي هواء الزفير.' }
      },
      {
        type: 'reveal',
        title: { en: 'Ancient Egyptians knew the organs', ar: 'المصريون القدماء عرفوا الأعضاء' },
        text: { en: 'Open each card.', ar: 'افتح كل بطاقة.' },
        cards: [
          { h: { en: 'Mummies', ar: 'المومياوات' }, t: { en: 'Making mummies taught ancient Egyptians a lot about where organs are and what they look like.', ar: 'علّمت صناعةُ المومياوات المصريين القدماء الكثير عن أماكن أعضاء الجسم وأشكالها.' }, icon: 'assets/icons/science/a-bone.svg' },
          { h: { en: 'Four special jars', ar: 'أربع أوانٍ خاصة' }, t: { en: 'They kept four organs in special jars, called canopic jars: the lungs, the stomach, the liver and the intestines.', ar: 'حفظوا أربعة أعضاء في أوانٍ خاصة تسمى الأواني الكانوبية: الرئتين والمعدة والكبد والأمعاء.' }, icon: 'assets/icons/science/a-lungs.svg' },
          { h: { en: 'The heart stayed', ar: 'القلب يبقى في مكانه' }, t: { en: 'They left the heart inside the body, because they believed it was the place of the mind.', ar: 'تركوا القلب داخل الجسم، لأنهم اعتقدوا أنه مكان العقل.' }, icon: 'assets/icons/science/a-heart.svg' }
        ]
      },
      {
        type: 'mcq',
        title: { en: 'Check', ar: 'تحقّق' },
        question: { en: 'Which organs do the ribs protect?', ar: 'ما الأعضاء التي تحميها الضلوع؟' },
        options: [
          { en: 'The heart and the lungs', ar: 'القلب والرئتان' },
          { en: 'The kidneys and the bladder', ar: 'الكليتان والمثانة' },
          { en: 'The small and large intestines', ar: 'الأمعاء الدقيقة والغليظة' },
          { en: 'The stomach and the food pipe', ar: 'المعدة والمريء' }
        ],
        answer: 0,
        explain: { en: 'The heart and the lungs are in the chest, inside the cage of ribs.', ar: 'القلب والرئتان في الصدر داخل القفص الضلعي.' }
      },
      {
        type: 'truefalse',
        title: { en: 'True or false?', ar: 'صواب أم خطأ؟' },
        statements: [
          { s: { en: 'The small intestine surrounds the large intestine.', ar: 'تحيط الأمعاء الدقيقة بالأمعاء الغليظة.' }, answer: false, explain: { en: 'It is the other way round: the large intestine surrounds the small intestine.', ar: 'العكس هو الصحيح: الأمعاء الغليظة هي التي تحيط بالأمعاء الدقيقة.' } },
          { s: { en: 'The stomach is in the upper abdomen.', ar: 'تقع المعدة في أعلى البطن.' }, answer: true, explain: { en: 'It sits below the heart and the lungs.', ar: 'تقع أسفل القلب والرئتين.' } },
          { s: { en: 'Organs are linked to each other by blood vessels.', ar: 'ترتبط الأعضاء بعضها ببعض بالأوعية الدموية.' }, answer: true, explain: { en: 'Blood brings oxygen and nutrients to every organ and carries waste to the organs that remove it.', ar: 'ينقل الدم الأكسجين والعناصر الغذائية إلى كل عضو، ويحمل الفضلات إلى الأعضاء التي تتخلص منها.' } }
        ]
      }
    ],
    recap: [
      { en: 'The lungs and heart are in the chest; the stomach and intestines are in the abdomen; the kidneys are on the lower back.', ar: 'الرئتان والقلب في الصدر، والمعدة والأمعاء في البطن، والكليتان في أسفل الظهر.' },
      { en: 'Blood vessels connect all the organs.', ar: 'الأوعية الدموية تربط بين جميع الأعضاء.' },
      { en: 'Body systems work together, as a team, to keep you alive.', ar: 'تعمل أجهزة الجسم معًا بتكامل للحفاظ على الحياة.' }
    ]
  }
]);

/* Chapter covers and one-line summaries (the units themselves are defined in science.js). */
(function () {
  var info = {
    u1: { image: 'media/science/a/campfire.webp', summary: { en: 'What burning needs, why oxygen matters, and how burning changes the air.', ar: 'ما يحتاجه الاحتراق، وأهمية الأكسجين، وكيف يغيّر الاحتراق الهواء.' } },
    u2: { image: 'media/science/a/gas-exchange.webp', summary: { en: 'How you breathe, and how oxygen gets from the air into your blood.', ar: 'كيف تتنفس، وكيف ينتقل الأكسجين من الهواء إلى دمك.' } },
    u3: { image: 'media/science/a/saliva-tubes.webp', summary: { en: 'The journey of food: from your mouth to your blood.', ar: 'رحلة الطعام: من فمك إلى دمك.' } },
    u4: { image: 'media/science/a/circulation-loop.webp', summary: { en: 'How the heart moves blood, how the kidneys clean it, and how organs work together.', ar: 'كيف يضخ القلب الدم، وكيف تنقّيه الكليتان، وكيف تعمل الأعضاء معًا.' } }
  };
  G6.find('science').units.forEach(function (u) { if (info[u.id]) { u.image = info[u.id].image; u.summary = info[u.id].summary; } });
})();

G6.quiz('science', 'u1', [
  { type: 'mcq', q: { en: 'Burning is a reaction between a substance and…', ar: 'الاحتراق تفاعل بين مادة ما و…' },
    options: [{ en: 'oxygen', ar: 'الأكسجين' }, { en: 'nitrogen', ar: 'النيتروجين' }, { en: 'carbon dioxide', ar: 'ثاني أكسيد الكربون' }, { en: 'water vapour', ar: 'بخار الماء' }], answer: 0,
    explain: { en: 'Burning is a reaction between oxygen and a substance that gives out heat and light.', ar: 'الاحتراق تفاعل بين الأكسجين ومادة ما ينتج عنه حرارة وضوء.' }, lesson: 'u1l1' },
  { type: 'mcq', q: { en: 'A burning candle is covered with a closed glass jar. What happens?', ar: 'غُطيت شمعة مشتعلة بناقوس زجاجي مغلق. ماذا يحدث؟' },
    options: [{ en: 'It burns brighter', ar: 'يزداد اشتعالها' }, { en: 'It goes out after a short time', ar: 'تنطفئ بعد فترة قصيرة' }, { en: 'It keeps burning for a very long time', ar: 'تستمر مشتعلة مدة طويلة جدًا' }, { en: 'Its flame stays the same', ar: 'يبقى لهبها كما هو' }], answer: 1,
    explain: { en: 'The air in the jar is used up and not renewed, so the flame goes out.', ar: 'يُستهلك الهواء داخل الناقوس ولا يتجدد، فينطفئ اللهب.' }, lesson: 'u1l1' },
  { type: 'truefalse', q: { en: 'For things to keep burning, fresh air must keep flowing in and out.', ar: 'لكي تستمر الأشياء في الاحتراق يجب أن يتجدد الهواء باستمرار.' }, answer: true,
    explain: { en: 'Where air is not renewed, things cannot keep burning.', ar: 'في المكان الذي لا يتجدد فيه الهواء لا تستمر الأشياء في الاحتراق.' }, lesson: 'u1l1' },
  { type: 'mcq', q: { en: 'In which jar does a candle keep burning?', ar: 'في أي مخبار تستمر الشمعة في الاحتراق؟' },
    options: [{ en: 'Open at the top, with a gap at the bottom', ar: 'مفتوح من أعلى وبه فتحة من أسفل' }, { en: 'Closed at the top and bottom', ar: 'مغلق من أعلى ومن أسفل' }, { en: 'Closed at the top, with a small gap at the bottom', ar: 'مغلق من أعلى وبه فتحة صغيرة من أسفل' }], answer: 0,
    explain: { en: 'Two openings let a current of air pass through the jar.', ar: 'الفتحتان تسمحان بمرور تيار من الهواء خلال المخبار.' }, lesson: 'u1l1' },
  { type: 'input', q: { en: 'About what percentage of the air is nitrogen? (write a number)', ar: 'ما النسبة التقريبية للنيتروجين في الهواء؟ (اكتب عددًا)' }, answer: '78', accept: ['78%'],
    explain: { en: 'Nitrogen is about 78% of the air, oxygen about 21%.', ar: 'نسبة النيتروجين في الهواء نحو 78%، والأكسجين نحو 21%.' }, lesson: 'u1l2' },
  { type: 'mcq', q: { en: 'Which gas helps things burn?', ar: 'أي الغازات يساعد على الاحتراق؟' },
    options: [{ en: 'Oxygen', ar: 'الأكسجين' }, { en: 'Nitrogen', ar: 'النيتروجين' }, { en: 'Carbon dioxide', ar: 'ثاني أكسيد الكربون' }], answer: 0,
    explain: { en: 'Oxygen helps burning; nitrogen and carbon dioxide do not.', ar: 'الأكسجين يساعد على الاحتراق، أما النيتروجين وثاني أكسيد الكربون فلا.' }, lesson: 'u1l2' },
  { type: 'mcq', q: { en: 'A burning candle is put into a jar of carbon dioxide. What happens?', ar: 'وُضعت شمعة مشتعلة في زجاجة بها ثاني أكسيد الكربون. ماذا يحدث؟' },
    options: [{ en: 'The flame goes out quickly', ar: 'ينطفئ اللهب سريعًا' }, { en: 'The flame gets brighter', ar: 'يزداد توهج اللهب' }, { en: 'Nothing changes', ar: 'لا يحدث أي تغيير' }], answer: 0,
    explain: { en: 'Carbon dioxide does not help burning, so the flame goes out quickly.', ar: 'ثاني أكسيد الكربون لا يساعد على الاحتراق، فينطفئ اللهب سريعًا.' }, lesson: 'u1l2' },
  { type: 'truefalse', q: { en: 'Oxygen is the gas with the biggest share of the air.', ar: 'الأكسجين هو الغاز الأكبر نسبة في الهواء.' }, answer: false,
    explain: { en: 'Nitrogen has the biggest share (about 78%). Oxygen is about 21%.', ar: 'النيتروجين هو الأكبر نسبة (نحو 78%)، أما الأكسجين فنحو 21%.' }, lesson: 'u1l2' },
  { type: 'mcq', q: { en: 'What happens to the air around a candle after it burns?', ar: 'ماذا يحدث للهواء المحيط بالشمعة بعد احتراقها؟' },
    options: [{ en: 'Oxygen goes down and carbon dioxide goes up', ar: 'يقل الأكسجين ويزيد ثاني أكسيد الكربون' }, { en: 'Oxygen goes up and carbon dioxide goes down', ar: 'يزيد الأكسجين ويقل ثاني أكسيد الكربون' }, { en: 'Nothing changes', ar: 'لا يتغير شيء' }, { en: 'All the nitrogen is used up', ar: 'يُستهلك كل النيتروجين' }], answer: 0,
    explain: { en: 'The flame uses part of the oxygen and makes carbon dioxide.', ar: 'يستهلك اللهب جزءًا من الأكسجين وينتج ثاني أكسيد الكربون.' }, lesson: 'u1l3' },
  { type: 'mcq', q: { en: 'Clear limewater turns milky white when it meets…', ar: 'يتعكّر ماء الجير الرائق عندما يتفاعل مع…' },
    options: [{ en: 'carbon dioxide', ar: 'ثاني أكسيد الكربون' }, { en: 'oxygen', ar: 'الأكسجين' }, { en: 'nitrogen', ar: 'النيتروجين' }, { en: 'pure water', ar: 'الماء النقي' }], answer: 0,
    explain: { en: 'Limewater is used to detect carbon dioxide.', ar: 'يُستخدم ماء الجير للكشف عن ثاني أكسيد الكربون.' }, lesson: 'u1l3' },
  { type: 'truefalse', q: { en: 'A gas monitor shows the percentage of a gas as numbers on a screen.', ar: 'يعرض جهاز رصد الغاز نسبة الغاز في صورة أرقام على شاشة.' }, answer: true,
    explain: { en: 'It uses a sensor. A gas detector tube uses a colour change instead.', ar: 'يعمل بمستشعر، أما أنبوبة كاشف الغاز فتعتمد على تغير اللون.' }, lesson: 'u1l3' }
]);

G6.quiz('science', 'u2', [
  { type: 'mcq', q: { en: 'Breathing (respiration) is the process by which the body…', ar: 'التنفس عملية يقوم فيها الجسم بـ…' },
    options: [{ en: 'takes in oxygen and gets rid of carbon dioxide', ar: 'الحصول على الأكسجين والتخلص من ثاني أكسيد الكربون' }, { en: 'takes in carbon dioxide and gets rid of oxygen', ar: 'الحصول على ثاني أكسيد الكربون والتخلص من الأكسجين' }, { en: 'digests food', ar: 'هضم الطعام' }], answer: 0,
    explain: { en: 'You breathe in oxygen and breathe out carbon dioxide.', ar: 'تأخذ الأكسجين في الشهيق وتُخرج ثاني أكسيد الكربون في الزفير.' }, lesson: 'u2l1' },
  { type: 'mcq', q: { en: 'Why do living things need oxygen?', ar: 'لماذا تحتاج الكائنات الحية إلى الأكسجين؟' },
    options: [{ en: 'To release energy from food', ar: 'لإطلاق الطاقة من الغذاء' }, { en: 'To make carbon dioxide only', ar: 'لإنتاج ثاني أكسيد الكربون فقط' }, { en: 'To turn limewater milky', ar: 'لتعكير ماء الجير' }], answer: 0,
    explain: { en: 'Oxygen reacts with food in the body to release energy.', ar: 'يتفاعل الأكسجين مع الغذاء في الجسم فتنطلق الطاقة.' }, lesson: 'u2l1' },
  { type: 'truefalse', q: { en: 'Breathed-out air contains more carbon dioxide than breathed-in air.', ar: 'هواء الزفير يحتوي على ثاني أكسيد كربون أكثر من هواء الشهيق.' }, answer: true,
    explain: { en: 'Your body adds carbon dioxide to the air you breathe out.', ar: 'يضيف جسمك ثاني أكسيد الكربون إلى هواء الزفير.' }, lesson: 'u2l1' },
  { type: 'mcq', q: { en: 'During breathing in, your chest moves…', ar: 'أثناء الشهيق يتحرك صدرك…' },
    options: [{ en: 'up', ar: 'إلى أعلى' }, { en: 'down', ar: 'إلى أسفل' }, { en: 'not at all', ar: 'لا يتحرك' }], answer: 0,
    explain: { en: 'The chest moves up when you breathe in and down when you breathe out.', ar: 'يرتفع الصدر في الشهيق وينخفض في الزفير.' }, lesson: 'u2l1' },
  { type: 'mcq', q: { en: 'Limewater is shaken in a bag of breathed-out air. What happens?', ar: 'رُجّ ماء الجير في كيس به هواء زفير. ماذا يحدث؟' },
    options: [{ en: 'It turns milky white', ar: 'يتعكّر ويصبح أبيض كاللبن' }, { en: 'It turns blue', ar: 'يصبح أزرق' }, { en: 'It stays perfectly clear', ar: 'يظل رائقًا تمامًا' }], answer: 0,
    explain: { en: 'Breathed-out air has a lot of carbon dioxide, which turns limewater milky.', ar: 'هواء الزفير به كثير من ثاني أكسيد الكربون الذي يعكّر ماء الجير.' }, lesson: 'u2l1' },
  { type: 'mcq', q: { en: 'What is the first organ on the path of air into the body?', ar: 'ما أول عضو في مسار الهواء داخل الجسم؟' },
    options: [{ en: 'The nose', ar: 'الأنف' }, { en: 'The lungs', ar: 'الرئتان' }, { en: 'The windpipe', ar: 'القصبة الهوائية' }, { en: 'The heart', ar: 'القلب' }], answer: 0,
    explain: { en: 'Air enters through the nose, then passes down the windpipe to the lungs.', ar: 'يدخل الهواء من الأنف، ثم يمر في القصبة الهوائية إلى الرئتين.' }, lesson: 'u2l2' },
  { type: 'input', q: { en: 'What do we call the tiny air sacs in the lungs?', ar: 'ماذا نسمي الأكياس الهوائية الدقيقة في الرئتين؟' }, answer: { en: 'alveoli', ar: 'الحويصلات الهوائية' }, accept: ['alveolus', 'air sacs', 'الحويصلات', 'حويصلات هوائية', 'حويصلات'],
    explain: { en: 'The alveoli are surrounded by blood vessels, where gas exchange happens.', ar: 'تحيط بالحويصلات الهوائية أوعية دموية، وفيها يحدث تبادل الغازات.' }, lesson: 'u2l2' },
  { type: 'mcq', q: { en: 'In the alveoli, oxygen moves…', ar: 'في الحويصلات الهوائية ينتقل الأكسجين…' },
    options: [{ en: 'from the air into the blood', ar: 'من الهواء إلى الدم' }, { en: 'from the blood into the air', ar: 'من الدم إلى الهواء' }, { en: 'into the stomach', ar: 'إلى المعدة' }], answer: 0,
    explain: { en: 'Oxygen goes into the blood; carbon dioxide comes out of the blood into the air.', ar: 'ينتقل الأكسجين إلى الدم، ويخرج ثاني أكسيد الكربون من الدم إلى الهواء.' }, lesson: 'u2l2' },
  { type: 'truefalse', q: { en: 'A fish uses gills to take in oxygen dissolved in water.', ar: 'تستخدم السمكة الخياشيم لامتصاص الأكسجين الذائب في الماء.' }, answer: true,
    explain: { en: 'Gills also let out carbon dioxide. A cat breathes with lungs.', ar: 'وتطرد الخياشيم أيضًا ثاني أكسيد الكربون، أما القطة فتتنفس بالرئتين.' }, lesson: 'u2l2' },
  { type: 'truefalse', q: { en: 'The windpipe carries air to the stomach.', ar: 'القصبة الهوائية تنقل الهواء إلى المعدة.' }, answer: false,
    explain: { en: 'The windpipe carries air to the two lungs.', ar: 'القصبة الهوائية تنقل الهواء إلى الرئتين.' }, lesson: 'u2l2' }
]);

G6.quiz('science', 'u3', [
  { type: 'mcq', q: { en: 'Digestion means…', ar: 'الهضم هو…' },
    options: [{ en: 'breaking food down into simple substances the body can absorb', ar: 'تحويل الطعام إلى مواد بسيطة يسهل على الجسم امتصاصها' }, { en: 'getting rid of carbon dioxide', ar: 'التخلص من ثاني أكسيد الكربون' }, { en: 'pumping blood around the body', ar: 'ضخ الدم في الجسم' }], answer: 0,
    explain: { en: 'The body cannot use food in its complex form, so it digests it first.', ar: 'لا يستفيد الجسم من الطعام في صورته المعقدة، فيهضمه أولًا.' }, lesson: 'u3l1' },
  { type: 'mcq', q: { en: 'Which tube carries food from the pharynx to the stomach?', ar: 'ما الأنبوبة التي تنقل الطعام من البلعوم إلى المعدة؟' },
    options: [{ en: 'The food pipe (esophagus)', ar: 'المريء' }, { en: 'The windpipe', ar: 'القصبة الهوائية' }, { en: 'The large intestine', ar: 'الأمعاء الغليظة' }, { en: 'The ureter', ar: 'الحالب' }], answer: 0,
    explain: { en: 'The food pipe is a muscular tube between the pharynx and the stomach.', ar: 'المريء أنبوبة عضلية بين البلعوم والمعدة.' }, lesson: 'u3l1' },
  { type: 'mcq', q: { en: 'Which is the right order?', ar: 'أي ترتيب صحيح؟' },
    options: [
      { en: 'Mouth, pharynx, food pipe, stomach, small intestine, large intestine', ar: 'الفم، البلعوم، المريء، المعدة، الأمعاء الدقيقة، الأمعاء الغليظة' },
      { en: 'Mouth, stomach, food pipe, pharynx, small intestine, large intestine', ar: 'الفم، المعدة، المريء، البلعوم، الأمعاء الدقيقة، الأمعاء الغليظة' },
      { en: 'Mouth, pharynx, food pipe, stomach, large intestine, small intestine', ar: 'الفم، البلعوم، المريء، المعدة، الأمعاء الغليظة، الأمعاء الدقيقة' }
    ], answer: 0,
    explain: { en: 'Food passes through the small intestine before the large intestine.', ar: 'يمر الطعام بالأمعاء الدقيقة قبل الأمعاء الغليظة.' }, lesson: 'u3l1' },
  { type: 'truefalse', q: { en: 'Digestive juices are made in the mouth, the stomach and the small intestine.', ar: 'تُفرز العصارات الهاضمة في الفم والمعدة والأمعاء الدقيقة.' }, answer: true,
    explain: { en: 'Saliva in the mouth is one of them.', ar: 'واللعاب في الفم إحداها.' }, lesson: 'u3l1' },
  { type: 'mcq', q: { en: 'Saliva changes starch into…', ar: 'يحوّل اللعاب النشا إلى…' },
    options: [{ en: 'sugar', ar: 'سكر' }, { en: 'salt', ar: 'ملح' }, { en: 'iodine', ar: 'يود' }, { en: 'water', ar: 'ماء' }], answer: 0,
    explain: { en: 'That is why bread tastes sweet if you chew it for a long time.', ar: 'ولهذا تشعر بطعم حلو عند مضغ الخبز مدة طويلة.' }, lesson: 'u3l2' },
  { type: 'mcq', q: { en: 'Iodine solution is added to a starch solution. What colour does it turn?', ar: 'أُضيف محلول اليود إلى محلول نشا. ما اللون الذي يظهر؟' },
    options: [{ en: 'Blue-black', ar: 'أزرق داكن' }, { en: 'Milky white', ar: 'أبيض كاللبن' }, { en: 'Green', ar: 'أخضر' }], answer: 0,
    explain: { en: 'Iodine turns blue-black when starch is present.', ar: 'يتحول اليود إلى الأزرق الداكن عند وجود النشا.' }, lesson: 'u3l2' },
  { type: 'truefalse', q: { en: 'In the saliva activity, the tube with starch and water stays brown after adding iodine.', ar: 'في نشاط اللعاب، تبقى الأنبوبة التي بها نشا وماء بنية اللون بعد إضافة اليود.' }, answer: false,
    explain: { en: 'Water does not digest starch, so that tube turns blue-black. The tube with saliva stays brown.', ar: 'الماء لا يهضم النشا فيتحول لون هذه الأنبوبة إلى الأزرق الداكن، أما أنبوبة اللعاب فتبقى بنية.' }, lesson: 'u3l2' },
  { type: 'mcq', q: { en: 'Where are most digested nutrients absorbed?', ar: 'أين تُمتص معظم العناصر الغذائية المهضومة؟' },
    options: [{ en: 'In the small intestine', ar: 'في الأمعاء الدقيقة' }, { en: 'In the stomach', ar: 'في المعدة' }, { en: 'In the food pipe', ar: 'في المريء' }, { en: 'In the mouth', ar: 'في الفم' }], answer: 0,
    explain: { en: 'The small intestine is the main organ of absorption.', ar: 'الأمعاء الدقيقة هي العضو الرئيسي للامتصاص.' }, lesson: 'u3l3' },
  { type: 'mcq', q: { en: 'Villi help the small intestine because they…', ar: 'تساعد الخملات الأمعاء الدقيقة لأنها…' },
    options: [{ en: 'increase its surface area for absorption', ar: 'تزيد مساحة سطحها فيزداد الامتصاص' }, { en: 'make saliva', ar: 'تفرز اللعاب' }, { en: 'push food back to the stomach', ar: 'تعيد الطعام إلى المعدة' }], answer: 0,
    explain: { en: 'Like the loops of a towel, villi give a bigger surface, and they contain tiny blood vessels.', ar: 'مثل حلقات المنشفة تزيد الخملات مساحة السطح، وبداخلها أوعية دموية دقيقة.' }, lesson: 'u3l3' },
  { type: 'truefalse', q: { en: 'Nutrients absorbed in the small intestine pass to the liver first.', ar: 'تنتقل العناصر الغذائية الممتصة في الأمعاء الدقيقة إلى الكبد أولًا.' }, answer: true,
    explain: { en: 'Then the blood carries them to the whole body.', ar: 'ثم يحملها الدم إلى الجسم كله.' }, lesson: 'u3l3' }
]);

G6.quiz('science', 'u4', [
  { type: 'mcq', q: { en: 'Which organ works like a pump to send blood to the whole body?', ar: 'ما العضو الذي يعمل كمضخة ترسل الدم إلى الجسم كله؟' },
    options: [{ en: 'The heart', ar: 'القلب' }, { en: 'The lungs', ar: 'الرئتان' }, { en: 'The kidneys', ar: 'الكليتان' }, { en: 'The stomach', ar: 'المعدة' }], answer: 0,
    explain: { en: 'The heart pumps blood through the blood vessels.', ar: 'يضخ القلب الدم في الأوعية الدموية.' }, lesson: 'u4l1' },
  { type: 'mcq', q: { en: 'What does blood carry to all parts of the body?', ar: 'ماذا ينقل الدم إلى جميع أجزاء الجسم؟' },
    options: [{ en: 'Oxygen and nutrients', ar: 'الأكسجين والعناصر الغذائية' }, { en: 'Urine', ar: 'البول' }, { en: 'Undigested food', ar: 'الطعام غير المهضوم' }], answer: 0,
    explain: { en: 'Body parts need oxygen and nutrients to make energy.', ar: 'تحتاج أجزاء الجسم إلى الأكسجين والعناصر الغذائية لإنتاج الطاقة.' }, lesson: 'u4l1' },
  { type: 'mcq', q: { en: 'Why does your pulse get faster when you exercise?', ar: 'لماذا يزداد نبضك عند ممارسة الرياضة؟' },
    options: [{ en: 'To carry more oxygen and nutrients to the muscles quickly', ar: 'لنقل مزيد من الأكسجين والعناصر الغذائية إلى العضلات بسرعة' }, { en: 'To let the blood rest', ar: 'لكي يرتاح الدم' }, { en: 'Because the heart stops working', ar: 'لأن القلب يتوقف عن العمل' }], answer: 0,
    explain: { en: 'Working muscles need more energy, so more oxygen and nutrients.', ar: 'تحتاج العضلات العاملة إلى طاقة أكثر، أي إلى أكسجين وعناصر غذائية أكثر.' }, lesson: 'u4l1' },
  { type: 'input', q: { en: 'Sami counted 20 beats in 15 seconds. How many beats per minute is that?', ar: 'عدّ سامي 20 نبضة في 15 ثانية. كم نبضة في الدقيقة؟' }, answer: '80',
    explain: { en: '20 × 4 = 80 beats per minute.', ar: '20 × 4 = 80 نبضة في الدقيقة.' }, lesson: 'u4l1' },
  { type: 'truefalse', q: { en: 'The heart sends blood rich in carbon dioxide to the lungs.', ar: 'يرسل القلب الدم الغني بثاني أكسيد الكربون إلى الرئتين.' }, answer: true,
    explain: { en: 'In the lungs it lets out carbon dioxide and takes in oxygen.', ar: 'في الرئتين يتخلص من ثاني أكسيد الكربون ويأخذ الأكسجين.' }, lesson: 'u4l1' },
  { type: 'mcq', q: { en: 'Which organs filter the blood and remove waste and extra water?', ar: 'ما العضوان اللذان ينقّيان الدم من الفضلات والماء الزائد؟' },
    options: [{ en: 'The kidneys', ar: 'الكليتان' }, { en: 'The lungs', ar: 'الرئتان' }, { en: 'The ureters', ar: 'الحالبان' }], answer: 0,
    explain: { en: 'The kidneys make urine from the waste and extra water.', ar: 'تكوّن الكليتان البول من الفضلات والماء الزائد.' }, lesson: 'u4l2' },
  { type: 'mcq', q: { en: 'Where is urine stored for a while before it leaves the body?', ar: 'أين يُخزَّن البول مؤقتًا قبل خروجه من الجسم؟' },
    options: [{ en: 'In the urinary bladder', ar: 'في المثانة البولية' }, { en: 'In the kidneys', ar: 'في الكليتين' }, { en: 'In the stomach', ar: 'في المعدة' }, { en: 'In the large intestine', ar: 'في الأمعاء الغليظة' }], answer: 0,
    explain: { en: 'Urine goes from the kidneys through the ureters to the bladder.', ar: 'يمر البول من الكليتين عبر الحالبين إلى المثانة.' }, lesson: 'u4l2' },
  { type: 'input', q: { en: 'What do we call getting rid of waste products from the body?', ar: 'ماذا نسمي التخلص من الفضلات خارج الجسم؟' }, answer: { en: 'excretion', ar: 'الإخراج' }, accept: ['إخراج'],
    explain: { en: 'The kidneys are important organs of excretion.', ar: 'الكليتان من أهم أعضاء الإخراج.' }, lesson: 'u4l2' },
  { type: 'mcq', q: { en: 'Which two organs are in the chest?', ar: 'ما العضوان اللذان يقعان في الصدر؟' },
    options: [{ en: 'The heart and the lungs', ar: 'القلب والرئتان' }, { en: 'The stomach and the liver', ar: 'المعدة والكبد' }, { en: 'The two kidneys', ar: 'الكليتان' }], answer: 0,
    explain: { en: 'The heart lies between the two lungs, and the ribs protect them.', ar: 'يقع القلب بين الرئتين، وتحميهما الضلوع.' }, lesson: 'u4l3' },
  { type: 'truefalse', q: { en: 'The large intestine surrounds the small intestine.', ar: 'تحيط الأمعاء الغليظة بالأمعاء الدقيقة.' }, answer: true,
    explain: { en: 'Both are in the abdomen, below the stomach.', ar: 'كلتاهما في البطن أسفل المعدة.' }, lesson: 'u4l3' },
  { type: 'truefalse', q: { en: 'Each body organ works alone, without the others.', ar: 'يعمل كل عضو في الجسم منفردًا دون باقي الأعضاء.' }, answer: false,
    explain: { en: 'Organs are connected by blood vessels and work together to keep you alive.', ar: 'الأعضاء متصلة بالأوعية الدموية وتعمل معًا للحفاظ على الحياة.' }, lesson: 'u4l3' }
]);
