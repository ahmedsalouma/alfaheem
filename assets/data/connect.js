/* Connect Plus, Grade 6 primary, first term (the English book of the official and private language schools).
   Units, lesson order, topics, key words and grammar follow the Ministry's "Connect Plus, Primary 6, Term 1"
   (2026/2027). Every text, dialogue, story, poem, biography and question below was written for this demo;
   nothing is copied from the book or from any study guide. */
(function (G6) {
  var PIC = function (name) { return 'media/connect/pics/' + name; };
  var OM = function (hex) { return PIC('om-' + hex.toLowerCase() + '.svg'); };
  var SAY = function (word) { return 'media/connect/words/' + word.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.mp3'; };
  var SND = function (name) { return 'media/connect/' + name + '.mp3'; };
  var card = function (front, en, ar, pic, example) {
    var c = { front: front, back: { en: en, ar: ar }, audio: SAY(front), example: example };
    if (pic) { c.image = pic.indexOf('.') > 0 ? PIC(pic) : OM(pic); }
    return c;
  };

  G6.subject({
    id: 'connect',
    title: { en: 'Connect Plus', ar: 'كونكت بلس' },
    color: 'purple',
    icon: 'assets/icons/connect/subject-connect.svg',
    contentLang: 'en',
    source: {
      en: 'Egyptian curriculum, Grade 6 primary, first term 2026/2027: the Ministry of Education student book "Connect Plus, Primary 6, Term 1" (official and private language schools). Themes, units, lesson order, key words and grammar follow the book; all texts, dialogues, stories, poems and questions are new.',
      ar: 'منهج الصف السادس الابتدائي، الفصل الدراسي الأول 2026/2027: كتاب "Connect Plus, Primary 6, Term 1" من وزارة التربية والتعليم (المدارس الرسمية والخاصة لغات). المحاور والوحدات وترتيب الدروس والكلمات والقواعد من الكتاب، أما النصوص والحوارات والقصص والقصائد والأسئلة فمكتوبة من جديد.'
    },
    units: [

      /* ================================================================== UNIT 1 */
      {
        id: 'u1', no: 1, theme: 1,
        themeTitle: { en: 'Theme One: I discover myself', ar: 'المحور الأول: أكتشف نفسي' },
        title: { en: 'Express yourself!', ar: 'عبّر عن نفسك!' },
        summary: { en: 'Talk about creative activities and the arts, and use the zero conditional and prepositional phrases.', ar: 'تتحدث عن الأنشطة الإبداعية والفنون، وتستخدم الحالة الصفرية وشبه الجملة.' },
        image: OM('1F3A8'),
        lessons: [
          {
            id: 'u1l1', no: '1',
            title: { en: 'How creative are you?', ar: 'ما مدى إبداعك؟' },
            minutes: 15, ready: true,
            objectives: [
              'Name creative activities such as pottery, junk modeling and making a collage',
              'Understand a radio show about a creativity competition',
              'Use the words creative, messy, relaxing, exhibition and competition'
            ],
            vocab: [
              { en: 'junk modeling', ar: 'تصميم نماذج من مواد قديمة' }, { en: 'pottery', ar: 'صناعة الفخار' },
              { en: 'making a collage', ar: 'عمل لوحة من القصاصات' }, { en: 'sculpture', ar: 'النحت' },
              { en: 'designing clothes', ar: 'تصميم الملابس' }, { en: 'making jewelry', ar: 'صناعة الحلي' }
            ],
            slides: [
              { type: 'cards', title: 'New words: creative activities',
                text: 'Turn each card over and listen to the words.',
                hint: { en: 'Tap the card to see the meaning. Tap the sound button to hear it.', ar: 'اضغط على البطاقة لترى المعنى، واضغط زر الصوت لتسمع النطق.' },
                cards: [
                  card('junk modeling', 'making models from old things, like boxes and bottles', 'تصميم نماذج من مواد قديمة', '1F4E6', 'I made a robot from old boxes. Junk modeling is fun!'),
                  card('pottery', 'making bowls, cups and vases from clay', 'صناعة الفخار', '1F3FA', 'My aunt sells her pottery at the market.'),
                  card('making a collage', 'sticking pieces of paper and pictures on a big sheet', 'عمل لوحة من القصاصات الملصقة', '2702', 'We are making a collage of our town.'),
                  card('sculpture', 'making shapes or statues from stone, wood or metal', 'النحت', '1F5FF', 'The sculpture in the park is made of stone.'),
                  card('designing clothes', 'drawing and making new clothes', 'تصميم الملابس', '1F457', 'Salma loves designing clothes for her dolls.'),
                  card('making jewelry', 'making necklaces, rings and bracelets', 'صناعة الحلي', '1F48D', 'You can use beads for making jewelry.')
                ] },
              { type: 'audio', title: 'Listen: the Young Artists competition',
                text: 'A radio presenter talks to two children about a competition.',
                src: SND('u1l1-listen'), image: OM('1F3A4'),
                listenFor: [ 'Who can enter the competition', 'What Hamza makes', 'Why Mariam likes making jewelry' ],
                transcript: [
                  { who: 'Presenter', t: 'Good morning! Today we are talking about the Young Artists competition. Children aged between eight and fourteen can send their creative work.' },
                  { who: 'Presenter', t: 'The best work will appear in an exhibition at the city library. Hamza, what do you make?' },
                  { who: 'Hamza', t: 'I love junk modeling. I use old boxes, plastic bottles and lids. Last week, I made a camel from a cardboard box!' },
                  { who: 'Presenter', t: 'Great! And you, Mariam?' },
                  { who: 'Mariam', t: 'I make jewelry with colored beads. I make necklaces and bracelets for my family. It is very relaxing.' },
                  { who: 'Presenter', t: 'Is it ever difficult?' },
                  { who: 'Mariam', t: 'Sometimes. The beads are very small, and my desk gets messy!' },
                  { who: 'Presenter', t: 'Thank you both. Listeners, send us your work before the end of the month. Good luck!' }
                ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'What does Hamza use for junk modeling?',
                options: [ 'Clay and paint', 'Old boxes, plastic bottles and lids', 'Colored beads', 'Paper and glue' ], answer: 1,
                explain: 'Hamza says: "I use old boxes, plastic bottles and lids."' },
              { type: 'truefalse', title: 'True or false?',
                statements: [
                  { s: 'Children aged between eight and fourteen can enter the competition.', answer: true },
                  { s: 'The exhibition will be at a school.', answer: false, explain: 'It will be at the city library.' },
                  { s: 'Mariam finds making jewelry relaxing.', answer: true },
                  { s: 'Mariam’s desk always stays tidy.', answer: false, explain: 'She says her desk gets messy.' }
                ] },
              { type: 'concept', title: 'Read: five ways to express yourself',
                text: 'Read the ideas. Which one would you like to try?',
                image: OM('1F3A8'),
                points: [
                  { h: 'Junk modeling', t: 'Do not throw old boxes away! Cut them, stick them and paint them. You can make a car, a house or an animal.' },
                  { h: 'Pottery', t: 'Do you like getting your hands messy? Press and shape soft clay into a bowl or a cup.' },
                  { h: 'Making a collage', t: 'Cut pictures from old magazines and colored paper. Stick them on a big sheet to make a new picture.' },
                  { h: 'Designing clothes', t: 'Use old, recycled cloth to make a bag or a T-shirt. You save money and help the planet.' },
                  { h: 'Outdoor art', t: 'Make pictures with leaves, stones and shells in the garden or on the beach.' }
                ],
                note: 'When you do something creative, you forget about time. You feel calm and happy.' },
              { type: 'match', title: 'What do you need?',
                text: 'Match each activity to the material you use.',
                pairs: [
                  { a: 'pottery', b: 'clay' },
                  { a: 'making jewelry', b: 'beads' },
                  { a: 'junk modeling', b: 'old boxes and bottles' },
                  { a: 'making a collage', b: 'magazine pictures and glue' },
                  { a: 'designing clothes', b: 'cloth' }
                ] },
              { type: 'blanks', title: 'Complete the sentences',
                text: 'Use the words in the box.',
                sentence: 'My room is not tidy. It is very [[messy]].\nListening to quiet music is [[relaxing]].\nOur paintings are in an [[exhibition]] at the museum.\nAli wants to win the drawing [[competition]].\nThese shoes are too small. They are [[uncomfortable]].',
                bank: [ 'messy', 'relaxing', 'exhibition', 'competition', 'uncomfortable' ],
                explain: 'messy = not clean or tidy; relaxing = makes you calm; uncomfortable = not nice to wear or feel.' },
              { type: 'speak', title: 'Your turn: how creative are you?',
                prompt: 'Talk about a creative activity you like. Say what you make, what you use and how it makes you feel.',
                hint: { en: 'Use: I like..., I use..., It is relaxing / messy / fun.', ar: 'استخدم: I like... و I use... و It is relaxing.' },
                model: 'I really like making a collage. I cut pictures from old magazines and stick them on colored paper. Last month, I made a collage of the sea. It is messy, but it is very relaxing.',
                audio: SND('u1l1-speak'), seconds: 40,
                checklist: [ 'Name the activity', 'Say what you use', 'Say how it makes you feel' ] }
            ],
            recap: [
              'Creative activities: junk modeling, pottery, making a collage, sculpture, designing clothes, making jewelry.',
              'messy = not tidy; relaxing = makes you calm.',
              'An exhibition shows people’s work; in a competition, people try to win.'
            ]
          },
          {
            id: 'u1l2', no: '2',
            title: { en: 'Language: the zero conditional', ar: 'القواعد: الحالة الصفرية' },
            minutes: 15, ready: true,
            objectives: [
              'Use the zero conditional for facts that are always true',
              'Use if or when + present simple, present simple',
              'Use can and can’t in the result'
            ],
            vocab: [ { en: 'mix', ar: 'يخلط' }, { en: 'melt', ar: 'ينصهر / يذوب' }, { en: 'dry', ar: 'يجف' }, { en: 'freeze', ar: 'يتجمد' } ],
            slides: [
              { type: 'concept', title: 'The zero conditional',
                text: 'We use it for facts and things that always happen.',
                icon: 'assets/icons/bulb.svg',
                points: [
                  { h: 'Form', t: '**If / When** + present simple, present simple.' },
                  { h: 'Example', t: '**If** you **mix** blue and yellow, you **get** green.' },
                  { h: 'With can', t: '**If** you **make** a mistake, you **can** start again. **If** the clay **is** too dry, you **can’t** shape it.' },
                  { h: 'The comma', t: 'If the if-part comes first, put a comma. You get green **if** you mix blue and yellow. (no comma)' }
                ],
                note: 'In the zero conditional, if means the same as when.' },
              { type: 'cards', title: 'Words for facts',
                text: 'Listen to the words. Read the facts.',
                cards: [
                  card('mix', 'put two or more things together', 'يخلط', '1F3A8', 'If you mix red and white, you get pink.'),
                  card('melt', 'change from solid to liquid when it gets hot', 'ينصهر / يذوب', '1F36B', 'If you leave chocolate in the sun, it melts.'),
                  card('freeze', 'change from liquid to solid when it gets very cold', 'يتجمد', '2744', 'When water gets very cold, it freezes.'),
                  card('dry', 'lose water and stop being wet', 'يجف', '2600', 'If you put paint in the sun, it dries fast.'),
                  card('boil', 'get so hot that it bubbles', 'يغلي', '2668', 'When water gets to 100 degrees, it boils.')
                ] },
              { type: 'audio', title: 'Listen: facts in the art room',
                text: 'Ms Hoda talks to her class about colors and clay.',
                src: SND('u1l2-listen'), image: OM('1F58C'),
                listenFor: [ 'How you get green', 'What happens to clay in a kiln', 'What you can do if you make a mistake' ],
                transcript: [
                  { who: 'Ms Hoda', t: 'Today we are mixing colors. Karim, what happens if you mix blue and yellow?' },
                  { who: 'Karim', t: 'If you mix blue and yellow, you get green!' },
                  { who: 'Ms Hoda', t: 'Right. Salma, what about red and white?' },
                  { who: 'Salma', t: 'When you mix red and white, you get pink.' },
                  { who: 'Ms Hoda', t: 'Good. Now, look at this clay. If you leave clay in the air, it gets hard. When we heat it in a kiln, it gets very hard and strong.' },
                  { who: 'Karim', t: 'Miss, what can I do if I make a mistake?' },
                  { who: 'Ms Hoda', t: 'Don’t worry. If the clay is still soft, you can press it and start again.' }
                ] },
              { type: 'match', title: 'Match the two halves',
                pairs: [
                  { a: 'If you mix red and yellow,', b: 'you get orange.' },
                  { a: 'When you heat ice,', b: 'it melts.' },
                  { a: 'If you put water in the freezer,', b: 'it freezes.' },
                  { a: 'When clay gets hot in a kiln,', b: 'it becomes hard.' },
                  { a: 'If you don’t close the paint,', b: 'it dries.' }
                ] },
              { type: 'blanks', title: 'Complete the facts',
                text: 'Use the present simple. Use the words in the box.',
                sentence: 'If you [[heat]] chocolate, it [[melts]].\nWhen water [[gets]] very cold, it freezes.\nIf you [[drop]] a glass vase, it breaks.\nIf you don’t water a plant, it [[dies]].',
                bank: [ 'heat', 'melts', 'gets', 'drop', 'dies', 'will' ],
                explain: 'Both parts of a zero conditional use the present simple. We do not use will.' },
              { type: 'spot', title: 'Find the mistake',
                text: 'Listen and read. One word is wrong.',
                audio: SND('u1l2-spot'),
                passage: 'If you heats butter in a pan, it melts.',
                question: 'Which word is wrong?',
                options: [ 'If', 'heats', 'melts' ], answer: 1,
                explain: 'With "you" we say "heat": If you heat butter in a pan, it melts.' },
              { type: 'order', title: 'Build a sentence',
                text: 'Put the words in the right order.',
                items: [ 'When', 'you', 'press soft clay,', 'it', 'changes shape.' ],
                explain: 'When you press soft clay, it changes shape.' },
              { type: 'mcq', title: 'Check',
                question: 'Which sentence is a zero conditional?',
                options: [ 'If it rains tomorrow, I will stay home.', 'If you heat water to 100 °C, it boils.', 'I went to the exhibition yesterday.', 'She is making a vase now.' ], answer: 1,
                explain: 'It is a fact that is always true, with the present simple in both parts.' },
              { type: 'speak', title: 'Your turn: say three facts',
                prompt: 'Say three facts with if or when. Think about colors, water, food or plants.',
                model: 'If you mix blue and red, you get purple. When ice gets warm, it melts. If plants don’t get water, they die.',
                audio: SND('u1l2-speak'), seconds: 30,
                checklist: [ 'Use if or when', 'Use the present simple in both parts', 'Say three true facts' ] }
            ],
            recap: [
              'Zero conditional: If / When + present simple, present simple.',
              'We use it for facts that are always true.',
              'We can use can or can’t in the result: If you make a mistake, you can start again.'
            ]
          },
          {
            id: 'u1l3', no: '3',
            title: { en: 'A night of colors', ar: 'ليلة الألوان' },
            minutes: 15, ready: true,
            objectives: [
              'Listen to and read a poem about fireworks',
              'Understand the words verse, line and rhyme',
              'Find words that rhyme'
            ],
            vocab: [ { en: 'fireworks', ar: 'ألعاب نارية' }, { en: 'flash', ar: 'وميض' }, { en: 'explode', ar: 'ينفجر' }, { en: 'cheer', ar: 'يهتف / يشجع' }, { en: 'bright', ar: 'لامع / ساطع' }, { en: 'sight', ar: 'منظر / مشهد' } ],
            slides: [
              { type: 'cards', title: 'New words: a night of fireworks',
                cards: [
                  card('fireworks', 'small rockets that make colored lights in the sky', 'ألعاب نارية', '1F386', 'We watched the fireworks on the Corniche.'),
                  card('flash', 'a quick, bright light', 'وميض', '26A1', 'There was a flash of red light.'),
                  card('explode', 'break into pieces with a loud noise', 'ينفجر', '1F4A5', 'The rockets explode high in the sky.'),
                  card('cheer', 'shout because you are happy', 'يهتف / يشجع', '1F64C', 'The crowd cheered when the show started.'),
                  card('bright', 'full of light; shiny', 'لامع / ساطع', '1F31F', 'The stars are bright tonight.'),
                  card('sight', 'something that you see', 'منظر / مشهد', '1F440', 'The fireworks were an amazing sight.')
                ] },
              { type: 'audio', title: 'Listen: the poem "A Night of Colors"',
                text: 'Listen to the poem. Then read it.',
                src: SND('u1l3-poem'), image: OM('1F386'),
                transcript: [
                  { who: 'Verse 1', t: 'The sky was dark above the Nile,\nWe waited there for quite a while.\nThen, bang! A rocket shot up high\nAnd painted flowers on the sky.' },
                  { who: 'Verse 2', t: 'A flash of red, a burst of blue,\nBright gold and green came shining through.\nThe crowd began to shout and cheer:\n"Look there! Look there! And over here!"' },
                  { who: 'Verse 3', t: 'They popped and crackled, fizzed and burned,\nAnd everywhere my head was turned,\nI saw a sight I won’t forget,\nThe best night of the summer yet.' }
                ] },
              { type: 'concept', title: 'How a poem works',
                image: OM('1F4DC'),
                points: [
                  { h: 'Line', t: 'A poem is written in short lines.' },
                  { h: 'Verse', t: 'A group of lines is a verse. "A Night of Colors" has three verses of four lines.' },
                  { h: 'Rhyme', t: 'Two words rhyme when they sound the same at the end: Nile / while, high / sky.' },
                  { h: 'Sound words', t: 'Poets use words that sound like the thing: bang, pop, fizz, crackle.' }
                ] },
              { type: 'mcq', title: 'Check',
                question: 'Where were the people in the poem?',
                options: [ 'At the beach', 'Next to the Nile', 'In a museum', 'At school' ], answer: 1,
                explain: 'The first line says: "The sky was dark above the Nile".' },
              { type: 'truefalse', title: 'Read the poem again',
                statements: [
                  { s: 'The people waited for a long time before the fireworks started.', answer: true, explain: '"We waited there for quite a while."' },
                  { s: 'The fireworks were only red.', answer: false, explain: 'They were red, blue, gold and green.' },
                  { s: 'The crowd was quiet.', answer: false, explain: 'The crowd began to shout and cheer.' },
                  { s: 'The poet will remember that night.', answer: true, explain: '"I saw a sight I won’t forget."' }
                ] },
              { type: 'match', title: 'Find the rhyming word',
                text: 'Match the words that rhyme in the poem.',
                pairs: [
                  { a: 'Nile', b: 'while' },
                  { a: 'high', b: 'sky' },
                  { a: 'blue', b: 'through' },
                  { a: 'cheer', b: 'here' },
                  { a: 'forget', b: 'yet' }
                ] },
              { type: 'sort', title: 'Rhyme or no rhyme?',
                groups: [ 'Rhymes with "light"', 'Does not rhyme' ],
                items: [ { t: 'bright', g: 0 }, { t: 'night', g: 0 }, { t: 'kite', g: 0 }, { t: 'white', g: 0 }, { t: 'loud', g: 1 }, { t: 'sky', g: 1 }, { t: 'cheer', g: 1 } ],
                explain: 'bright, night, kite and white all end with the same sound as light.' },
              { type: 'speak', title: 'Your turn: read the first verse',
                prompt: 'Read the first verse aloud. Make the word "bang" loud and exciting!',
                model: 'The sky was dark above the Nile,\nWe waited there for quite a while.\nThen, bang! A rocket shot up high\nAnd painted flowers on the sky.',
                audio: SND('u1l3-speak'), seconds: 25,
                checklist: [ 'Read slowly and clearly', 'Stop a little at the end of each line', 'Say the rhyming words clearly' ] }
            ],
            recap: [
              'A poem has lines; a group of lines is a verse.',
              'Words rhyme when they end with the same sound: high / sky.',
              'Poets use sound words like bang, pop and fizz.'
            ]
          },
          {
            id: 'u1l4', no: '4',
            title: { en: 'Beautiful sculptures', ar: 'منحوتات جميلة' },
            minutes: 17, ready: true,
            objectives: [
              'Read about a famous Egyptian sculpture and its sculptor',
              'Listen to an interview with a sculptor',
              'Use the words sculptor, statue, material, metal and reflect'
            ],
            vocab: [ { en: 'sculptor', ar: 'نحّات' }, { en: 'statue', ar: 'تمثال' }, { en: 'material', ar: 'مادة خام' }, { en: 'metal', ar: 'معدن' }, { en: 'reflect', ar: 'يعكس' }, { en: 'granite', ar: 'جرانيت' } ],
            slides: [
              { type: 'cards', title: 'New words: sculptures',
                cards: [
                  card('sculptor', 'a person who makes sculptures', 'نحّات', '1F9D1-200D-1F3A8', 'The sculptor works with stone and metal.'),
                  card('statue', 'a sculpture of a person or an animal', 'تمثال', '1F5FF', 'There is a statue of a lion on the bridge.'),
                  card('material', 'what something is made from, like clay, stone or wood', 'مادة خام', '1FAB5', 'Wood is a soft material.'),
                  card('metal', 'a hard, shiny material, like iron or steel', 'معدن', '1F529', 'Metal is good for outdoor sculptures.'),
                  card('reflect', 'show a picture, like a mirror does', 'يعكس', '1FA9E', 'The shiny sculpture reflects the sky.'),
                  card('granite', 'a very hard stone', 'جرانيت', '1FAA8', 'Aswan is famous for its pink granite.')
                ] },
              { type: 'concept', title: 'Read: "Egypt’s Renaissance"',
                text: 'Read about a famous statue in Giza.',
                image: PIC('nahdet-misr.webp'),
                points: [
                  { h: 'The sculptor', t: 'Mahmoud Mokhtar (1891 to 1934) was a great Egyptian sculptor. He studied art in Cairo and then in Paris.' },
                  { h: 'The statue', t: 'His most famous work is "Egypt’s Renaissance" (Nahdet Misr). It shows a woman from the countryside. Next to her, a sphinx is standing up.' },
                  { h: 'The material', t: 'Mokhtar made it from pink granite from Aswan. Granite is very hard, so the work took years.' },
                  { h: 'Where is it?', t: 'People saw the statue for the first time in 1928. Today it stands near Cairo University in Giza.' }
                ],
                note: 'The statue shows Egypt waking up, strong and proud.' },
              { type: 'truefalse', title: 'Read and decide',
                statements: [
                  { s: 'Mahmoud Mokhtar was a painter.', answer: false, explain: 'He was a sculptor.' },
                  { s: 'The statue shows a woman and a sphinx.', answer: true },
                  { s: 'The statue is made of metal.', answer: false, explain: 'It is made of pink granite from Aswan.' },
                  { s: 'The statue is near Cairo University.', answer: true }
                ] },
              { type: 'audio', title: 'Listen: an interview with a sculptor',
                text: 'Laila, a student reporter, talks to Mr Adel. He makes sculptures for parks.',
                src: SND('u1l4-listen'), image: OM('1F5FF'),
                listenFor: [ 'Which materials Mr Adel uses', 'Why metal is good outside', 'What his newest sculpture does' ],
                transcript: [
                  { who: 'Laila', t: 'Mr Adel, when did you start making sculptures?' },
                  { who: 'Mr Adel', t: 'When I was eleven, like you! I made small animals from clay in my grandfather’s garden.' },
                  { who: 'Laila', t: 'What materials do you use now?' },
                  { who: 'Mr Adel', t: 'I use stone and metal. Stone is beautiful, but it is very heavy. Metal is good for outdoor sculptures, because rain and sun don’t damage it easily.' },
                  { who: 'Laila', t: 'What is your newest sculpture?' },
                  { who: 'Mr Adel', t: 'It is a big shiny ball in a park. It reflects the trees, the sky and the people. Children love to see their faces in it!' },
                  { who: 'Laila', t: 'Thank you, Mr Adel. One last question: what is your advice for young artists?' },
                  { who: 'Mr Adel', t: 'Practise every day, and don’t be afraid of mistakes.' }
                ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'Why is metal good for outdoor sculptures?',
                options: [ 'It is very cheap.', 'Rain and sun don’t damage it easily.', 'It is soft and light.', 'It changes color.' ], answer: 1,
                explain: 'Mr Adel says rain and sun don’t damage metal easily.' },
              { type: 'sort', title: 'Tools or materials?',
                text: 'A tool helps you work. A material is what you make something from.',
                groups: [ 'Tools', 'Materials' ],
                items: [ { t: 'hammer', g: 0 }, { t: 'brush', g: 0 }, { t: 'scissors', g: 0 }, { t: 'clay', g: 1 }, { t: 'stone', g: 1 }, { t: 'metal', g: 1 }, { t: 'wood', g: 1 } ] },
              { type: 'blanks', title: 'Complete the sentences',
                sentence: 'A [[sculptor]] makes statues and sculptures.\nA mirror can [[reflect]] your face.\nClay, wood and stone are [[materials]].\nThe statue of Egypt’s Renaissance is made of pink [[granite]].',
                bank: [ 'sculptor', 'reflect', 'materials', 'granite' ],
                explain: 'sculptor, reflect, materials, granite.' },
              { type: 'speak', title: 'Your turn: describe a sculpture',
                prompt: 'Describe a statue or sculpture you know. Where is it? What is it made of? What does it show?',
                model: 'There is a statue of a lion on the Qasr El Nil Bridge in Cairo. It is made of metal. It shows a big, strong lion. I think it is beautiful.',
                audio: SND('u1l4-speak'), seconds: 40,
                checklist: [ 'Where it is', 'What material it is made of', 'What it shows', 'Your opinion' ] }
            ],
            recap: [
              'A sculptor makes sculptures and statues.',
              'Mahmoud Mokhtar made "Egypt’s Renaissance" from pink granite from Aswan.',
              'Shiny metal can reflect the sky and the people around it.'
            ]
          },
          {
            id: 'u1l5', no: '5',
            title: { en: 'Language: prepositional phrases', ar: 'القواعد: شبه الجملة' },
            minutes: 15, ready: true,
            objectives: [
              'Know what a prepositional phrase is',
              'Use prepositional phrases of place and time',
              'Find prepositional phrases in sentences'
            ],
            vocab: [ { en: 'behind', ar: 'خلف' }, { en: 'under', ar: 'تحت' }, { en: 'after', ar: 'بعد' }, { en: 'before', ar: 'قبل' }, { en: 'through', ar: 'خلال / عبر' } ],
            slides: [
              { type: 'concept', title: 'What is a prepositional phrase?',
                icon: 'assets/icons/puzzle.svg',
                points: [
                  { h: 'It starts with a preposition', t: 'in, on, under, behind, after, before, with, through...' },
                  { h: 'It ends with a noun or a pronoun', t: 'under **the table**, with **her**, after **the concert**.' },
                  { h: 'It can have an adjective', t: 'in **the big** box, on **a sunny** day.' },
                  { h: 'It has no verb', t: '"behind the door" is a prepositional phrase. "She closed the door" is not.' }
                ],
                note: 'Example: Nadine never puts her cello **behind the door**.' },
              { type: 'cards', title: 'Listen: prepositional phrases',
                cards: [
                  card('under the bed', 'below the bed', 'تحت السرير', '1F6CF', 'My shoes are under the bed.'),
                  card('behind the door', 'at the back of the door', 'خلف الباب', '1F6AA', 'The broom is behind the door.'),
                  card('in the box', 'inside the box', 'في الصندوق', '1F4E6', 'The beads are in the box.'),
                  card('on the shelf', 'on top of the shelf', 'على الرف', '1F4DA', 'The vase is on the shelf.'),
                  card('after the concert', 'when the concert finished', 'بعد الحفلة الموسيقية', '1F3B6', 'We ate pizza after the concert.'),
                  card('before dinner', 'earlier than dinner', 'قبل العشاء', '1F37D', 'I do my homework before dinner.')
                ] },
              { type: 'audio', title: 'Listen: where is my violin?',
                text: 'Nadine is late for music club. She can’t find her violin.',
                src: SND('u1l5-listen'), image: OM('1F3BB'),
                listenFor: [ 'Where Nadine looked', 'Where the violin was' ],
                transcript: [
                  { who: 'Nadine', t: 'Mum! I can’t find my violin. My lesson is after school today!' },
                  { who: 'Mum', t: 'Did you look under your bed?' },
                  { who: 'Nadine', t: 'Yes, and in the cupboard. It isn’t there.' },
                  { who: 'Mum', t: 'What about behind the sofa in the living room?' },
                  { who: 'Nadine', t: 'No. I looked there before breakfast.' },
                  { who: 'Mum', t: 'Hmm. You practised in the garden yesterday. Did you bring it back into the house?' },
                  { who: 'Nadine', t: 'Oh no! Wait... Here it is! It’s on the chair in the garden. Thanks, Mum!' }
                ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'Where was the violin?',
                options: [ 'Under the bed', 'In the cupboard', 'Behind the sofa', 'On the chair in the garden' ], answer: 3,
                explain: 'Nadine says: "It’s on the chair in the garden."' },
              { type: 'spot', title: 'Find the prepositional phrase',
                passage: 'Every morning, Ali rides his bike through the park.',
                question: 'Which part is a prepositional phrase?',
                options: [ 'Every morning', 'Ali rides', 'his bike', 'through the park' ], answer: 3,
                explain: '"through the park" starts with a preposition (through) and ends with a noun (park).' },
              { type: 'blanks', title: 'Complete with a preposition',
                text: 'Use the words in the box.',
                sentence: 'I’m always tired [[after]] a long concert.\nThe cat is sleeping [[under]] the table.\nWe have a test [[on]] Monday.\nSami hid [[behind]] the tree.\nShe performed [[with]] confidence.',
                bank: [ 'after', 'under', 'on', 'behind', 'with' ],
                explain: 'after a long concert, under the table, on Monday, behind the tree, with confidence.' },
              { type: 'sort', title: 'Is it a prepositional phrase?',
                groups: [ 'Prepositional phrase', 'Not a prepositional phrase' ],
                items: [ { t: 'in the morning', g: 0 }, { t: 'on the stage', g: 0 }, { t: 'with my friends', g: 0 }, { t: 'before lunch', g: 0 }, { t: 'she sings', g: 1 }, { t: 'we painted', g: 1 }, { t: 'a big vase', g: 1 } ],
                explain: 'A prepositional phrase starts with a preposition and has no verb.' },
              { type: 'order', title: 'Build a sentence',
                items: [ 'Omar', 'put', 'his paintings', 'on the wall', 'in the classroom.' ],
                explain: 'Omar put his paintings on the wall in the classroom. (two prepositional phrases)' },
              { type: 'speak', title: 'Your turn: describe your room',
                prompt: 'Describe your room. Use four prepositional phrases.',
                hint: { en: 'Say where things are: on the..., under the..., next to the..., in the...', ar: 'قل أين توجد الأشياء مستخدمًا on و under و next to و in.' },
                model: 'In my room, there is a bed next to the window. My books are on the shelf. My football is under the bed, and my bag is behind the door.',
                audio: SND('u1l5-speak'), seconds: 40,
                checklist: [ 'Use four prepositional phrases', 'Use different prepositions' ] }
            ],
            recap: [
              'A prepositional phrase = preposition + (adjective) + noun or pronoun.',
              'It has no verb: under the bed, after the concert, with her.',
              'It tells us where, when or how.'
            ]
          },
          {
            id: 'u1l6', no: '6',
            title: { en: 'Literature corner: The Picture of Dorian Gray', ar: 'ركن الأدب: صورة دوريان جراي' },
            minutes: 17, ready: true,
            objectives: [
              'Listen to a short retelling of a famous novel',
              'Put the events of the story in order',
              'Talk about the message of the story'
            ],
            vocab: [ { en: 'portrait', ar: 'صورة شخصية مرسومة' }, { en: 'handsome', ar: 'وسيم' }, { en: 'selfish', ar: 'أناني' }, { en: 'cruel', ar: 'قاسٍ' }, { en: 'regret', ar: 'يندم' }, { en: 'secret', ar: 'سر' } ],
            slides: [
              { type: 'cards', title: 'New words: the story',
                cards: [
                  card('portrait', 'a painting or a picture of a person', 'صورة شخصية مرسومة', '1F5BC', 'The artist painted a portrait of the king.'),
                  card('handsome', 'nice to look at (for a man or a boy)', 'وسيم', '1F935', 'The young man was very handsome.'),
                  card('selfish', 'caring only about yourself', 'أناني', '1F612', 'He never shares his toys. He is selfish.'),
                  card('cruel', 'unkind; making others feel pain', 'قاسٍ', '1F620', 'It is cruel to hurt animals.'),
                  card('regret', 'feel sorry about something you did', 'يندم', '1F614', 'I regret shouting at my sister.'),
                  card('secret', 'something you do not want other people to know', 'سر', '1F92B', 'Can you keep a secret?')
                ] },
              { type: 'audio', title: 'Listen: the story of Dorian Gray (part 1)',
                text: 'Oscar Wilde, an Irish writer, wrote this famous story in 1890. Listen to a short, simple retelling.',
                src: SND('u1l6-story'), image: OM('1F5BC'),
                listenFor: [ 'What Dorian wished', 'What happened to the portrait', 'Where Dorian hid the portrait' ],
                transcript: [
                  { who: 'Narrator', t: 'A long time ago in London, an artist called Basil painted a portrait of a young man. The young man’s name was Dorian Gray, and he was very handsome.' },
                  { who: 'Narrator', t: 'Dorian looked at the portrait and felt sad. "I will grow old, but this picture will stay young forever," he said. "I wish it was the other way round!"' },
                  { who: 'Narrator', t: 'Strangely, his wish came true. Over the years, Dorian stayed young and handsome. But he became selfish and cruel to his friends.' },
                ] },
              { type: 'audio', title: 'Listen: the story of Dorian Gray (part 2)',
                text: 'Listen to the next part.',
                src: SND('u1l6-story-2'), image: 'media/connect/pics/om-1f5bc.svg',
                transcript: [
                  { who: 'Narrator', t: 'Every time Dorian did something unkind, the face in the portrait changed. It became older and uglier.' },
                  { who: 'Narrator', t: 'Dorian was afraid. He hid the portrait in a locked room at the top of his house. It was his terrible secret.' },
                  { who: 'Narrator', t: 'In the end, Dorian regretted his actions, but it was too late. When he died, he suddenly looked old and ugly, and the portrait was young and beautiful again.' }
                ] },
              { type: 'order', title: 'Put the story in order',
                items: [ 'Basil painted a portrait of Dorian.', 'Dorian wished the picture could grow old instead of him.', 'Dorian became selfish and cruel.', 'The face in the portrait became ugly.', 'Dorian hid the portrait in a locked room.' ],
                explain: 'This is the order of the events in the story.' },
              { type: 'truefalse', title: 'True or false?',
                statements: [
                  { s: 'Dorian painted the portrait himself.', answer: false, explain: 'An artist called Basil painted it.' },
                  { s: 'Dorian’s wish came true.', answer: true },
                  { s: 'The portrait became more beautiful when Dorian was unkind.', answer: false, explain: 'It became older and uglier.' },
                  { s: 'Dorian kept the portrait in a locked room.', answer: true }
                ] },
              { type: 'mcq', title: 'What is the message?',
                question: 'What can we learn from this story?',
                options: [ 'Being handsome is the most important thing.', 'A kind heart matters more than a beautiful face.', 'Never let an artist paint you.', 'Old pictures are dangerous.' ], answer: 1,
                explain: 'Dorian’s face was beautiful, but his actions were ugly. What we do is more important than how we look.' },
              { type: 'match', title: 'Match the word to its meaning',
                pairs: [
                  { a: 'portrait', b: 'a painting of a person' },
                  { a: 'selfish', b: 'caring only about yourself' },
                  { a: 'regret', b: 'feel sorry about something you did' },
                  { a: 'secret', b: 'something you do not tell other people' },
                  { a: 'cruel', b: 'very unkind' }
                ] },
              { type: 'blanks', title: 'Complete the summary',
                sentence: 'An artist painted a [[portrait]] of Dorian Gray. Dorian stayed young, but he became [[selfish]] and cruel. He hid the picture because it was his [[secret]]. In the end, he [[regretted]] his actions.',
                bank: [ 'portrait', 'selfish', 'secret', 'regretted' ],
                explain: 'portrait, selfish, secret, regretted.' },
              { type: 'speak', title: 'Your turn: what do you think?',
                prompt: 'Is it better to be beautiful or to be kind? Say what you think and give one reason from the story.',
                model: 'I think it is better to be kind. Dorian Gray was very handsome, but he was cruel to his friends, and in the end he was not happy. A kind person has real friends.',
                audio: SND('u1l6-speak'), seconds: 40,
                checklist: [ 'Say your opinion: I think...', 'Give a reason from the story', 'Use one new word' ] }
            ],
            recap: [
              'Oscar Wilde wrote "The Picture of Dorian Gray" in 1890.',
              'Dorian stayed young, but his portrait showed his selfish and cruel actions.',
              'Message: how we act matters more than how we look.'
            ]
          },
          {
            id: 'u1l7', no: '7',
            title: { en: 'Writing a report', ar: 'كتابة تقرير' },
            minutes: 17, ready: true,
            objectives: [
              'Read a report about a pottery project',
              'Use sequencing words: first, then, next, after that, finally',
              'Use time clauses with when, after and before'
            ],
            vocab: [ { en: 'lump', ar: 'كتلة' }, { en: 'pottery wheel', ar: 'عجلة الفخار' }, { en: 'apron', ar: 'مريلة' }, { en: 'kiln', ar: 'فرن الفخار' }, { en: 'decorate', ar: 'يزيّن' } ],
            slides: [
              { type: 'cards', title: 'New words: a pottery project',
                cards: [
                  card('lump', 'a piece of something with no clear shape', 'كتلة', '1FAA8', 'The teacher gave each of us a lump of clay.'),
                  card('pottery wheel', 'a round, flat plate that turns fast to shape clay', 'عجلة الفخار', '1F3FA', 'It is difficult to use a pottery wheel.'),
                  card('apron', 'you wear it over your clothes to keep them clean', 'مريلة', '1F97C', 'Put on your apron before you start.'),
                  card('kiln', 'a very hot oven that makes clay hard and strong', 'فرن الفخار', '1F525', 'The bowls stayed in the kiln for a day.'),
                  card('decorate', 'add colors or shapes to make something look nice', 'يزيّن', '1F58C', 'We decorated our bowls with dots and stars.')
                ] },
              { type: 'audio', title: 'Read and listen: a report',
                text: 'Malak wrote a report for the school magazine. Listen and read.',
                src: SND('u1l7-report'), image: OM('1F3FA'),
                transcript: [
                  { who: 'Title', t: 'Our Pottery Project, by Malak' },
                  { who: '1', t: 'Last week, our class did a pottery project. First, we put on aprons, because clay is very messy. Then, our teacher gave each of us a lump of clay.' },
                  { who: '2', t: 'Next, she showed us how to use the pottery wheel. When I put my clay on the wheel, it turned very fast! It was difficult, but I made a small bowl.' },
                  { who: '3', t: 'After that, the teacher put our bowls in the kiln. After they came out, we waited for them to cool down.' },
                  { who: '4', t: 'Finally, we decorated our bowls with bright paint. I painted blue dots on mine. Before I took it home, I wrote my name under it. It was a great day!' }
                ] },
              { type: 'order', title: 'Put the steps in order',
                text: 'What did the class do? Use the report.',
                items: [ 'They put on aprons.', 'They got a lump of clay.', 'They used the pottery wheel.', 'The bowls went into the kiln.', 'They decorated the bowls.' ] },
              { type: 'concept', title: 'How to write a report',
                icon: 'assets/icons/pencil.svg',
                points: [
                  { h: 'Title', t: 'Say what the report is about: "Our Pottery Project".' },
                  { h: 'Sequencing words', t: '**First**, **Then**, **Next**, **After that**, **Finally**. Put a comma after them.' },
                  { h: 'Time clauses', t: '**When** I put my clay on the wheel, it turned fast. **After** they came out, we waited. **Before** I took it home, I wrote my name.' },
                  { h: 'Past simple', t: 'A report tells what happened, so use the past: we made, she showed, it was.' }
                ],
                note: 'When a time clause comes first, put a comma after it.' },
              { type: 'blanks', title: 'Complete the report',
                text: 'Use the words in the box.',
                sentence: '[[First]], we collected old cloth.\n[[Then]], we cut it into squares.\n[[When]] we finished cutting, we sewed the squares together.\n[[Finally]], we gave the bag to our teacher.',
                bank: [ 'First', 'Then', 'When', 'Finally' ],
                explain: 'First starts the report; Then adds the next step; When starts a time clause; Finally ends it.' },
              { type: 'match', title: 'Make sentences',
                text: 'Match the time clause to the main clause.',
                pairs: [
                  { a: 'When the clay was soft,', b: 'we shaped it into a bowl.' },
                  { a: 'After the bowls came out of the kiln,', b: 'we waited for them to cool.' },
                  { a: 'Before we started,', b: 'we put on our aprons.' },
                  { a: 'When the paint was dry,', b: 'we took our bowls home.' }
                ] },
              { type: 'mcq', title: 'Check',
                question: 'Which sentence is correct?',
                options: [ 'After we painted the bowls we, washed our hands.', 'After we painted the bowls, we washed our hands.', 'After, we painted the bowls we washed our hands.', 'We after painted the bowls, washed our hands.' ], answer: 1,
                explain: 'The time clause "After we painted the bowls" comes first, so the comma goes after it.' },
              { type: 'speak', title: 'Your turn: report a project',
                prompt: 'Tell us about something you made at school or at home. Use first, then, after that and finally.',
                model: 'Last month, I made a bird feeder. First, I cleaned an old plastic bottle. Then, I cut two small holes in it. After that, I filled it with seeds. Finally, I hung it on a tree in our garden. When the birds came, I was very happy.',
                audio: SND('u1l7-speak'), seconds: 45,
                checklist: [ 'Use the past simple', 'Use four sequencing words', 'Use one time clause with when, after or before' ] }
            ],
            recap: [
              'A report tells what happened, step by step, in the past simple.',
              'Sequencing words: First, Then, Next, After that, Finally.',
              'Time clauses: When / After / Before + clause, then a comma.'
            ]
          },
          {
            id: 'u1l8', no: '8',
            title: { en: 'Story: Behind the camera', ar: 'قصة: خلف الكاميرا' },
            minutes: 18, ready: true,
            objectives: [
              'Listen to and read a story about a school film',
              'Understand the characters, the problem and the solution',
              'Use the words photographer, costumes, choir, edit and advertisement'
            ],
            vocab: [ { en: 'photographer', ar: 'مصوّر' }, { en: 'costumes', ar: 'أزياء' }, { en: 'choir', ar: 'كورال' }, { en: 'edit', ar: 'يعدّل' }, { en: 'advertisement', ar: 'إعلان' }, { en: 'props', ar: 'أدوات الديكور' } ],
            slides: [
              { type: 'cards', title: 'New words: a school show',
                cards: [
                  card('photographer', 'a person who takes photos or films', 'مصوّر', '1F4F8', 'A photographer took pictures at the wedding.'),
                  card('costumes', 'special clothes for a play or a show', 'أزياء', '1F3AD', 'The actors wore colorful costumes.'),
                  card('choir', 'a group of people who sing together', 'كورال', '1F3A4', 'Our school choir sang at the concert.'),
                  card('edit', 'change photos or films to make them better', 'يعدّل', '1F4BB', 'I edit my photos on the computer.'),
                  card('advertisement', 'it tells people about an event or a thing to buy', 'إعلان', '1F4E2', 'We saw an advertisement for a film festival.'),
                  card('props', 'things the actors use in a play', 'أدوات الديكور', '1F451', 'The crown and the sword were our props.')
                ] },
              { type: 'audio', title: 'Listen: "Behind the camera" (part 1)',
                text: 'Hala’s class wants to make a film. Listen to the story.',
                src: SND('u1l8-story'), image: OM('1F3A5'),
                listenFor: [ 'Why Hala was worried', 'What Hala made with clay', 'What happened at the festival' ],
                transcript: [
                  { who: 'Narrator', t: 'One morning, Mr Tamer showed the class an advertisement. "The city has a film festival for schools," he said. "Let’s make a film!"' },
                  { who: 'Narrator', t: 'Everybody was excited. Adam wanted to act. Jana wanted to make the costumes, and the choir wanted to sing the music. But Hala was worried.' },
                  { who: 'Hala', t: 'I can’t act. When people look at me, my face goes red.' },
                  { who: 'Narrator', t: 'That afternoon, Hala made small animals from clay, like she always did. Suddenly, she had an idea. She took photos of the animals, one by one, and moved them a little each time.' },
                ] },
              { type: 'audio', title: 'Listen: "Behind the camera" (part 2)',
                text: 'Listen to the next part.',
                src: SND('u1l8-story-2'), image: 'media/connect/pics/om-1f3a5.svg',
                transcript: [
                  { who: 'Narrator', t: 'The next day, she showed Mr Tamer the photos on the school tablet. When she played them fast, the clay animals walked and danced!' },
                  { who: 'Mr Tamer', t: 'Hala, this is animation! Can you be our photographer and edit the film?' },
                  { who: 'Narrator', t: 'For three weeks, Hala worked behind the camera. She filmed the actors and edited the film. She even made a clay camel for the end.' },
                  { who: 'Narrator', t: 'At the festival, the class film won the prize for the best photography. Everybody clapped for Hala. "You don’t need to be on stage to be a star," Mr Tamer smiled.' }
                ] },
              { type: 'mcq', title: 'Check',
                question: 'Why was Hala worried?',
                options: [ 'She didn’t have a camera.', 'She can’t act; her face goes red.', 'She didn’t like films.', 'She was ill.' ], answer: 1,
                explain: 'Hala says: "I can’t act. When people look at me, my face goes red."' },
              { type: 'order', title: 'Put the story in order',
                items: [ 'Mr Tamer showed the class an advertisement.', 'Hala made clay animals and took photos of them.', 'Mr Tamer asked Hala to be the photographer.', 'Hala filmed and edited the film.', 'The film won a prize at the festival.' ] },
              { type: 'truefalse', title: 'True or false?',
                statements: [
                  { s: 'Jana wanted to make the costumes.', answer: true },
                  { s: 'Hala acted in the film.', answer: false, explain: 'She worked behind the camera.' },
                  { s: 'Hala’s clay animals moved when she played the photos fast.', answer: true },
                  { s: 'The film won the prize for the best music.', answer: false, explain: 'It won the prize for the best photography.' }
                ] },
              { type: 'blanks', title: 'Complete the sentences',
                sentence: 'The [[choir]] sang the music for the film.\nJana made the [[costumes]] for the actors.\nHala was the [[photographer]].\nShe used the tablet to [[edit]] the film.',
                bank: [ 'choir', 'costumes', 'photographer', 'edit' ],
                explain: 'choir, costumes, photographer, edit.' },
              { type: 'reveal', title: 'Think about the story',
                text: 'Tap each card.',
                cards: [
                  { h: 'Characters', t: 'Hala, Mr Tamer, Adam, Jana and the choir.' },
                  { h: 'Problem', t: 'Hala wants to help, but she can’t act.' },
                  { h: 'Solution', t: 'She uses her clay and the camera. She works behind the camera.' },
                  { h: 'Message', t: 'Everybody has a talent. You don’t need to be on stage to be a star.' }
                ] },
              { type: 'speak', title: 'Your turn: your talent',
                prompt: 'Your class is making a film. What job would you like to do, and why?',
                model: 'I would like to make the costumes, because I love designing clothes. I would use old cloth and bright colors. I am not good at acting, but I am good at drawing.',
                audio: SND('u1l8-speak'), seconds: 40,
                checklist: [ 'Choose a job: actor, photographer, singer, costume maker...', 'Give a reason', 'Say what you are good at' ] }
            ],
            recap: [
              'Hala couldn’t act, but she was a great photographer and animator.',
              'Problem: Hala can’t act. Solution: she works behind the camera.',
              'Message: everybody has a talent.'
            ]
          }
        ],
        quiz: [
          { type: 'mcq', q: 'Making models from old boxes and bottles is called...', options: [ 'pottery', 'junk modeling', 'sculpture', 'designing clothes' ], answer: 1, explain: 'Junk modeling uses old things you find at home.', lesson: 'u1l1' },
          { type: 'mcq', q: 'My room is not tidy. It is...', options: [ 'relaxing', 'messy', 'creative', 'talented' ], answer: 1, explain: 'messy = not clean or tidy.', lesson: 'u1l1' },
          { type: 'mcq', q: 'If you mix blue and yellow, you ___ green.', options: [ 'get', 'will get', 'got', 'getting' ], answer: 0, explain: 'Zero conditional: present simple in both parts.', lesson: 'u1l2' },
          { type: 'input', q: 'Complete: When ice gets warm, it ___ . (melt)', answer: 'melts', accept: [ 'melts' ], explain: 'it + present simple: melts.', lesson: 'u1l2' },
          { type: 'truefalse', q: '"high" and "sky" rhyme.', answer: true, explain: 'They end with the same sound.', lesson: 'u1l3' },
          { type: 'mcq', q: 'A group of lines in a poem is called a...', options: [ 'verse', 'rhyme', 'title', 'story' ], answer: 0, explain: 'A verse is a group of lines.', lesson: 'u1l3' },
          { type: 'mcq', q: 'Mahmoud Mokhtar made "Egypt’s Renaissance" from...', options: [ 'metal', 'wood', 'pink granite', 'clay' ], answer: 2, explain: 'He used pink granite from Aswan.', lesson: 'u1l4' },
          { type: 'mcq', q: 'Which is a prepositional phrase?', options: [ 'she painted', 'behind the door', 'very happy', 'we went' ], answer: 1, explain: 'It starts with a preposition and ends with a noun; it has no verb.', lesson: 'u1l5' },
          { type: 'truefalse', q: 'In the story, Dorian Gray’s portrait became uglier when he was unkind.', answer: true, explain: 'The portrait showed his cruel actions.', lesson: 'u1l6' },
          { type: 'mcq', q: '___ the bowls came out of the kiln, we waited for them to cool.', options: [ 'After', 'First', 'Finally', 'Then' ], answer: 0, explain: 'After starts a time clause.', lesson: 'u1l7' },
          { type: 'input', q: 'A very hot oven that makes clay hard is a ___ .', answer: 'kiln', accept: [ 'kiln', 'a kiln' ], explain: 'The kiln makes pottery hard and strong.', lesson: 'u1l7' },
          { type: 'mcq', q: 'In "Behind the camera", what was Hala’s job?', options: [ 'Actor', 'Singer', 'Photographer and editor', 'Costume maker' ], answer: 2, explain: 'She filmed and edited the film.', lesson: 'u1l8' }
        ]
      }
      ,

      /* ================================================================== UNIT 2 */
      {
        id: 'u2', no: 2, theme: 1,
        title: { en: 'Home is where the heart is', ar: 'المنزل هو المكان الذي تستريح به' },
        summary: { en: 'Talk about free time, inventions in the home and chores; use the first conditional and phrasal verbs.', ar: 'تتحدث عن وقت الفراغ والاختراعات المنزلية والأعمال المنزلية، وتستخدم الحالة الشرطية الأولى والأفعال المركبة.' },
        image: OM('1F3E0'),
        lessons: [
          {
            id: 'u2l1', no: '1',
            title: { en: 'My new room', ar: 'غرفتي الجديدة' },
            minutes: 15, ready: true,
            objectives: [
              'Talk about free-time activities at home',
              'Name appliances and say what they do',
              'Understand a conversation about a new room'
            ],
            vocab: [
              { en: 'games console', ar: 'وحدة الألعاب الإلكترونية' }, { en: 'comic books', ar: 'كتب مصورة مضحكة' }, { en: 'chess', ar: 'الشطرنج' },
              { en: 'appliance', ar: 'جهاز منزلي' }, { en: 'blender', ar: 'خلاط' }, { en: 'invention', ar: 'اختراع' }
            ],
            slides: [
              { type: 'cards', title: 'New words: free time and home',
                cards: [
                  card('games console', 'a machine for playing video games on a TV', 'وحدة الألعاب الإلكترونية', '1F3AE', 'My brother plays on his games console after homework.'),
                  card('comic books', 'magazines that tell funny stories in pictures', 'كتب مصورة مضحكة', '1F4D6', 'We swap comic books every week.'),
                  card('chess', 'a board game for two players with a king and a queen', 'الشطرنج', '265F', 'Grandpa taught me how to play chess.'),
                  card('appliance', 'a machine in the home, like a fridge or a toaster', 'جهاز منزلي', '1F50C', 'A washing machine is a useful appliance.'),
                  card('blender', 'an appliance with sharp blades that mixes food', 'خلاط', '1F964', 'I make a banana smoothie in the blender.'),
                  card('invention', 'a new thing that somebody made for the first time', 'اختراع', '1F4A1', 'The light bulb was a great invention.')
                ] },
              { type: 'audio', title: 'Listen: Youssef’s new room',
                text: 'Youssef’s family moved to a new apartment. He talks to his friend Omar.',
                src: SND('u2l1-listen'), image: OM('1F3E0'),
                listenFor: [ 'What is in Youssef’s room', 'What Youssef does in his free time', 'What the boys want to swap' ],
                transcript: [
                  { who: 'Omar', t: 'So, how is your new apartment?' },
                  { who: 'Youssef', t: 'It’s great! For the first time, I have my own room. It’s small, but it has a big window.' },
                  { who: 'Omar', t: 'What do you have in it?' },
                  { who: 'Youssef', t: 'A bed, a desk and a shelf for my comic books. I also have a chess board on the desk.' },
                  { who: 'Omar', t: 'Do you have a games console?' },
                  { who: 'Youssef', t: 'No, it’s in the living room. Mum says I play too much! In my free time, I read, play chess with my dad, or do push-ups.' },
                  { who: 'Omar', t: 'You’re very sporty! Hey, do you want to swap comic books this weekend?' },
                  { who: 'Youssef', t: 'Yes! Come and see my room on Friday. Mum can make us banana smoothies in the new blender.' }
                ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'Where is the games console?',
                options: [ 'In Youssef’s room', 'In the living room', 'At Omar’s house', 'In the kitchen' ], answer: 1,
                explain: 'Youssef says: "No, it’s in the living room."' },
              { type: 'truefalse', title: 'True or false?',
                statements: [
                  { s: 'Youssef shares his room with his brother.', answer: false, explain: 'For the first time, he has his own room.' },
                  { s: 'Youssef plays chess with his dad.', answer: true },
                  { s: 'The boys want to swap comic books.', answer: true },
                  { s: 'Omar will visit on Monday.', answer: false, explain: 'He will visit on Friday.' }
                ] },
              { type: 'concept', title: 'Read: inventions in our kitchen',
                text: 'Every day, appliances help us at home.',
                image: OM('1F373'),
                points: [
                  { h: 'The refrigerator', t: 'It keeps food and drinks cold and fresh. Without it, milk goes bad in a few hours on a hot day.' },
                  { h: 'The blender', t: 'It has a motor and sharp blades at the bottom. The blades turn very fast and chop the food.' },
                  { h: 'The toaster', t: 'It makes bread hot and crunchy in two or three minutes.' },
                  { h: 'The microwave', t: 'It heats food very quickly. Never put metal inside it!' }
                ],
                note: 'Be careful: appliances use electricity. Keep them away from water.' },
              { type: 'match', title: 'What does it do?',
                pairs: [
                  { a: 'refrigerator', b: 'keeps food cold' },
                  { a: 'blender', b: 'mixes and chops food' },
                  { a: 'toaster', b: 'makes bread hot and crunchy' },
                  { a: 'hairdryer', b: 'dries your hair' },
                  { a: 'washing machine', b: 'cleans clothes' }
                ] },
              { type: 'sort', title: 'Free time or appliance?',
                groups: [ 'Free-time activity', 'Appliance' ],
                items: [ { t: 'playing chess', g: 0 }, { t: 'reading comic books', g: 0 }, { t: 'doing push-ups', g: 0 }, { t: 'playing the violin', g: 0 }, { t: 'toaster', g: 1 }, { t: 'blender', g: 1 }, { t: 'refrigerator', g: 1 }, { t: 'hairdryer', g: 1 } ] },
              { type: 'speak', title: 'Your turn: your room',
                prompt: 'Describe your room and say what you do there in your free time.',
                model: 'I share my room with my sister. We have two beds and a big cupboard. In my free time, I read comic books and draw cartoons. Sometimes I play chess with my sister.',
                audio: SND('u2l1-speak'), seconds: 40,
                checklist: [ 'Say what is in your room', 'Say two free-time activities', 'Use the present simple' ] }
            ],
            recap: [
              'Free time: chess, comic books, games console, push-ups, the violin.',
              'Appliances: refrigerator, blender, toaster, microwave, hairdryer.',
              'A blender has a motor and sharp blades.'
            ]
          },
          {
            id: 'u2l2', no: '2',
            title: { en: 'Language: the first conditional', ar: 'القواعد: الحالة الشرطية الأولى' },
            minutes: 15, ready: true,
            objectives: [
              'Use the first conditional for possible things in the future',
              'Use If + present simple, will / won’t + verb',
              'Make plans and give warnings'
            ],
            slides: [
              { type: 'concept', title: 'The first conditional',
                text: 'We use it for things that may happen in the future, and their results.',
                icon: 'assets/icons/bulb.svg',
                points: [
                  { h: 'Form', t: '**If** + present simple, **will / won’t** + verb.' },
                  { h: 'Example', t: '**If** it **rains** tomorrow, we **will stay** at home.' },
                  { h: 'Negative', t: 'If you **don’t** hurry, you **will** miss the bus. If she **comes** late, we **won’t** go to the cinema.' },
                  { h: 'Other forms', t: 'If you finish early, you **can** play. If you feel tired, **go** to bed.' }
                ],
                note: 'Never put will in the if-part: If it rains (not "If it will rain").' },
              { type: 'audio', title: 'Listen: weekend plans',
                text: 'Sara and her dad plan the weekend.',
                src: SND('u2l2-listen'), image: OM('1F326'),
                listenFor: [ 'What they will do if the weather is nice', 'What they will do if it rains' ],
                transcript: [
                  { who: 'Sara', t: 'Dad, what will we do on Friday?' },
                  { who: 'Dad', t: 'If the weather is nice, we’ll go for a picnic in the park.' },
                  { who: 'Sara', t: 'And if it rains?' },
                  { who: 'Dad', t: 'If it rains, we’ll stay at home and play board games.' },
                  { who: 'Sara', t: 'Can I invite Hana?' },
                  { who: 'Dad', t: 'Yes. If she comes, I’ll make my famous pizza.' },
                  { who: 'Sara', t: 'Great! If you make pizza, I’ll make the juice!' }
                ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'What will they do if it rains?',
                options: [ 'Go for a picnic', 'Stay at home and play board games', 'Go to the cinema', 'Visit Hana' ], answer: 1,
                explain: 'Dad says: "If it rains, we’ll stay at home and play board games."' },
              { type: 'match', title: 'Match the two halves',
                pairs: [
                  { a: 'If you study hard,', b: 'you will pass the test.' },
                  { a: 'If it is sunny tomorrow,', b: 'we will go to the beach.' },
                  { a: 'If you don’t eat breakfast,', b: 'you will feel hungry.' },
                  { a: 'If I see Omar,', b: 'I will give him his book.' },
                  { a: 'If the bus is late,', b: 'we won’t arrive on time.' }
                ] },
              { type: 'blanks', title: 'Complete the sentences',
                text: 'Use the words in the box.',
                sentence: 'If it [[rains]], we will stay at home.\nIf you don’t hurry, you [[will]] miss the bus.\nIf she [[finishes]] her homework, she can watch TV.\nWe [[won’t|wont|will not]] go out if it is too hot.',
                bank: [ 'rains', 'will', 'finishes', 'won’t', 'rained' ],
                explain: 'If-part: present simple (rains, finishes). Result: will / won’t + verb.' },
              { type: 'spot', title: 'Find the mistake',
                audio: SND('u2l2-spot'),
                passage: 'If it will rain tomorrow, we will take an umbrella.',
                question: 'Which word is wrong?',
                options: [ 'If', 'will', 'take', 'umbrella' ], answer: 1,
                explain: 'Don’t use will in the if-part: If it rains tomorrow, we will take an umbrella.' },
              { type: 'order', title: 'Build a sentence',
                items: [ 'If', 'you', 'leave the milk out,', 'it', 'will go bad.' ],
                explain: 'If you leave the milk out, it will go bad.' },
              { type: 'speak', title: 'Your turn: what will you do?',
                prompt: 'Finish these: If I have free time this weekend, ... If it is very hot tomorrow, ... If I get a present, ...',
                model: 'If I have free time this weekend, I will visit my grandma. If it is very hot tomorrow, I will go to the swimming pool. If I get a present, I will say thank you and open it at once!',
                audio: SND('u2l2-speak'), seconds: 40,
                checklist: [ 'Present simple after if', 'will + verb in the result', 'Three sentences' ] }
            ],
            recap: [
              'First conditional: If + present simple, will / won’t + verb.',
              'We use it for possible future things.',
              'No will in the if-part.'
            ]
          },
          {
            id: 'u2l3', no: '3',
            title: { en: 'Explaining your opinion', ar: 'التعبير عن رأيك' },
            minutes: 15, ready: true,
            objectives: [
              'Talk about electricity and useful inventions',
              'Give your opinion with reasons',
              'Agree and disagree politely'
            ],
            vocab: [ { en: 'electricity', ar: 'الكهرباء' }, { en: 'power cut', ar: 'انقطاع التيار الكهربائي' }, { en: 'battery', ar: 'بطارية' }, { en: 'robot', ar: 'إنسان آلي' }, { en: 'chores', ar: 'الأعمال المنزلية' }, { en: 'lighting', ar: 'إضاءة' } ],
            slides: [
              { type: 'cards', title: 'New words: electricity at home',
                cards: [
                  card('electricity', 'the power that makes lights and machines work', 'الكهرباء', '26A1', 'We need electricity to use our appliances.'),
                  card('power cut', 'a time when there is no electricity', 'انقطاع التيار الكهربائي', '1F56F', 'During the power cut, we used candles.'),
                  card('battery', 'it keeps electricity for a phone, a torch or a toy', 'بطارية', '1F50B', 'My torch stopped because the battery was dead.'),
                  card('lighting', 'the lights in a place', 'إضاءة', '1F4A1', 'Good lighting helps you read.'),
                  card('robot', 'a machine that can do work like a person', 'إنسان آلي', '1F916', 'In the future, a robot may cook our dinner.'),
                  card('chores', 'jobs at home, like cleaning and washing', 'الأعمال المنزلية', '1F9F9', 'I help my parents with the chores.')
                ] },
              { type: 'concept', title: 'Giving your opinion',
                icon: 'assets/icons/speech.svg',
                points: [
                  { h: 'Say your opinion', t: '**In my opinion**, ... / **I think** ... / **I believe** ...' },
                  { h: 'Give a reason', t: '... **because** ... / **For example**, ...' },
                  { h: 'Agree', t: '**I agree with** you. / That’s true.' },
                  { h: 'Disagree politely', t: '**I know what you mean, but** ... / **I don’t agree**, because ...' }
                ] },
              { type: 'audio', title: 'Listen: which invention is the most useful?',
                text: 'Three friends talk at school. Who thinks what?',
                src: SND('u2l3-listen'), image: OM('1F4AC'),
                listenFor: [ 'Laila’s favourite invention', 'Karim’s reason', 'What Mona thinks about robots' ],
                transcript: [
                  { who: 'Laila', t: 'In my opinion, electricity is the most useful invention. Without it, we have no lighting, no fridge and no internet.' },
                  { who: 'Karim', t: 'I know what you mean, but I think the washing machine is more useful. My grandma washed clothes by hand for hours. Now the machine does it!' },
                  { who: 'Mona', t: 'I agree with Laila. Last week we had a power cut at midnight. Everything stopped, and we sat in the dark!' },
                  { who: 'Karim', t: 'And what about robots? I think robots will do all our chores one day.' },
                  { who: 'Mona', t: 'I don’t agree. Robots need electricity too. And if a robot breaks down, who will do the chores? Us!' }
                ] },
              { type: 'match', title: 'Who said it?',
                pairs: [
                  { a: 'Laila', b: 'Electricity is the most useful invention.' },
                  { a: 'Karim', b: 'The washing machine is more useful.' },
                  { a: 'Mona', b: 'Robots need electricity too.' }
                ] },
              { type: 'sort', title: 'Agree or disagree?',
                groups: [ 'Agreeing', 'Disagreeing' ],
                items: [ { t: 'I agree with you.', g: 0 }, { t: 'That’s true.', g: 0 }, { t: 'You’re right.', g: 0 }, { t: 'I don’t agree.', g: 1 }, { t: 'I know what you mean, but...', g: 1 }, { t: 'I’m not sure about that.', g: 1 } ] },
              { type: 'blanks', title: 'Complete the opinion',
                sentence: '[[In]] my opinion, the phone is a great invention, [[because]] we can talk to people far away. For [[example]], I call my uncle in Aswan every week.',
                bank: [ 'In', 'because', 'example' ],
                explain: 'In my opinion... because... For example...' },
              { type: 'mcq', title: 'Check',
                question: 'Which is a polite way to disagree?',
                options: [ 'You are wrong!', 'I know what you mean, but I think...', 'That’s stupid.', 'No, no, no.' ], answer: 1,
                explain: 'We can disagree and still be polite and kind.' },
              { type: 'speak', title: 'Your turn: your opinion',
                prompt: 'Which invention is the most useful in your home? Give your opinion and two reasons.',
                model: 'In my opinion, the refrigerator is the most useful invention in our home. First, it keeps our food fresh. Also, in summer, we can have cold water and ice cream. I know some people prefer the TV, but I can live without TV!',
                audio: SND('u2l3-speak'), seconds: 45,
                checklist: [ 'In my opinion / I think', 'Two reasons with because', 'One example' ] }
            ],
            recap: [
              'Give your opinion: In my opinion..., I think..., because...',
              'Agree: I agree with you. Disagree politely: I know what you mean, but...',
              'A power cut is a time with no electricity.'
            ]
          },
          {
            id: 'u2l4', no: '4',
            title: { en: 'Story: The Day the Robots Got It Wrong', ar: 'قصة: يوم أخطأت الروبوتات' },
            minutes: 18, ready: true,
            objectives: [
              'Listen to and read a science-fiction story',
              'Put the events of a story in order',
              'Use the words break down, programme, fix, shocked and terrible'
            ],
            vocab: [ { en: 'break down', ar: 'يتعطل' }, { en: 'programme', ar: 'برنامج / يبرمج' }, { en: 'fix', ar: 'يصلح' }, { en: 'shocked', ar: 'مصدوم' }, { en: 'terrible', ar: 'سيئ جدًا' }, { en: 'power socket', ar: 'مقبس الكهرباء' } ],
            slides: [
              { type: 'cards', title: 'New words: robots at home',
                cards: [
                  card('break down', 'stop working', 'يتعطل', '1F6E0', 'Our old car breaks down every winter.'),
                  card('programme', 'the instructions that tell a computer or a robot what to do', 'برنامج', '1F4BE', 'The robot follows its programme.'),
                  card('fix', 'make something work again', 'يُصلح', '1F527', 'Dad fixed my bike.'),
                  card('shocked', 'very surprised, in a bad way', 'مصدوم', '1F632', 'I was shocked when I saw the broken window.'),
                  card('terrible', 'very, very bad', 'سيئ جدًا', '1F616', 'The food tasted terrible!'),
                  card('power socket', 'the place in the wall where you plug in machines', 'مقبس الكهرباء', '1F50C', 'Don’t touch the power socket with wet hands.')
                ] },
              { type: 'audio', title: 'Listen: "The Day the Robots Got It Wrong" (part 1)',
                text: 'This story happens in the year 2080. Listen and enjoy!',
                src: SND('u2l4-story'), image: OM('1F916'),
                listenFor: [ 'The names of the two robots', 'What the robots did wrong', 'Who taught the family' ],
                transcript: [
                  { who: 'Narrator', t: 'In the year 2080, the Nasser family had two robots. Chef cooked the meals, and Tidy did all the other chores. Nobody in the family ever washed a plate.' },
                  { who: 'Narrator', t: 'One night, there was a big storm. Lightning hit the building, and the power went off for a second. Then the lights came back on.' },
                  { who: 'Narrator', t: 'The next morning, the family came into the kitchen. They were shocked. Chef was ironing a pizza! Tidy was putting socks in the refrigerator.' },
                  { who: 'Malak', t: 'Tidy, stop! Those are my school socks!' },
                ] },
              { type: 'audio', title: 'Listen: "The Day the Robots Got It Wrong" (part 2)',
                text: 'Listen to the next part.',
                src: SND('u2l4-story-2'), image: 'media/connect/pics/om-1f916.svg',
                transcript: [
                  { who: 'Narrator', t: 'The storm had mixed up the robots’ programmes. Breakfast was terrible, the house was a mess, and the robot company said, "We can’t fix them for five days."' },
                  { who: 'Narrator', t: 'Everyone looked worried. Then Grandma smiled. "When I was young, we did the chores ourselves. I’ll teach you."' },
                  { who: 'Narrator', t: 'For five days, Grandma taught them to cook, wash the dishes and tidy up. It was hard work, but it was fun to work together.' },
                  { who: 'Narrator', t: 'When the robots came back, Malak had an idea. "Chef can cook on weekdays," she said, "but on Fridays, we’ll cook with Grandma!"' }
                ] },
              { type: 'mcq', title: 'Check',
                question: 'Why did the robots go wrong?',
                options: [ 'Malak broke them.', 'The storm mixed up their programmes.', 'Their batteries were old.', 'Grandma switched them off.' ], answer: 1,
                explain: 'Lightning hit the building, and the storm mixed up the robots’ programmes.' },
              { type: 'order', title: 'Put the story in order',
                items: [ 'There was a big storm at night.', 'Chef ironed a pizza, and Tidy put socks in the fridge.', 'The company couldn’t fix the robots for five days.', 'Grandma taught the family to do the chores.', 'The family decided to cook with Grandma on Fridays.' ] },
              { type: 'truefalse', title: 'True or false?',
                statements: [
                  { s: 'The story happens in the past.', answer: false, explain: 'It happens in the future, in 2080. It is science fiction.' },
                  { s: 'Tidy cooked the meals.', answer: false, explain: 'Chef cooked; Tidy did the other chores.' },
                  { s: 'Grandma knew how to do the chores.', answer: true },
                  { s: 'The family enjoyed working together.', answer: true }
                ] },
              { type: 'blanks', title: 'Complete the sentences',
                sentence: 'Our washing machine [[broke]] down, so Dad called a man to [[fix]] it.\nI was [[shocked]] when I saw my socks in the fridge!\nThe soup was cold and salty. It was [[terrible]].',
                bank: [ 'broke', 'fix', 'shocked', 'terrible' ],
                explain: 'broke down = stopped working; fix = make it work again.' },
              { type: 'reveal', title: 'Science fiction',
                text: 'Why is this a science-fiction story? Tap the cards.',
                cards: [
                  { h: 'The future', t: 'It happens in 2080, not today.' },
                  { h: 'Technology', t: 'Robots do the cooking and the chores.' },
                  { h: 'A problem', t: 'The technology goes wrong after a storm.' },
                  { h: 'A message', t: 'We should not forget how to do things ourselves.' }
                ] },
              { type: 'speak', title: 'Your turn: a robot for you',
                prompt: 'Imagine you have a robot at home. What chores will it do? What will you still do yourself?',
                model: 'My robot will wash the dishes and take out the garbage. But I will still tidy my room myself, and I will cook with my mum on Fridays, because it is fun.',
                audio: SND('u2l4-speak'), seconds: 40,
                checklist: [ 'Two chores for the robot', 'One thing you will do yourself', 'Use will' ] }
            ],
            recap: [
              'Science fiction stories happen in the future and are about technology.',
              'The robots broke down after a storm; Grandma taught the family to do the chores.',
              'Message: we should be able to do things ourselves.'
            ]
          },
          {
            id: 'u2l5', no: '5',
            title: { en: 'Language: phrasal verbs', ar: 'القواعد: الأفعال المركبة' },
            minutes: 15, ready: true,
            objectives: [
              'Understand and use phrasal verbs for chores',
              'Put the object in the right place',
              'Talk about how you help at home'
            ],
            vocab: [ { en: 'tidy up', ar: 'يرتب' }, { en: 'pick up', ar: 'يلتقط' }, { en: 'put away', ar: 'يضع الشيء في مكانه' }, { en: 'hang up', ar: 'يعلق' }, { en: 'mop up', ar: 'يجفف الماء' }, { en: 'put out', ar: 'يُخرج' } ],
            slides: [
              { type: 'concept', title: 'What is a phrasal verb?',
                icon: 'assets/icons/puzzle.svg',
                points: [
                  { h: 'Verb + small word', t: 'A phrasal verb is a verb + a word like up, away, out, down: **tidy up**, **put away**.' },
                  { h: 'A new meaning', t: '**put** = place; **put away** = put something in its correct place.' },
                  { h: 'Where does the object go?', t: '**Tidy up** your room. = **Tidy** your room **up**.' },
                  { h: 'With it, them, him, her', t: 'The pronoun goes in the middle: **Tidy it up.** (not "Tidy up it")' }
                ] },
              { type: 'cards', title: 'Phrasal verbs for chores',
                cards: [
                  card('tidy up', 'make a place clean and neat', 'يرتب', '1F9F9', 'Please tidy up your room.'),
                  card('pick up', 'take something from the floor with your hand', 'يلتقط', '1F4DA', 'Pick up your books, please.'),
                  card('put away', 'put something in its correct place', 'يضع الشيء في مكانه', '1F37D', 'I put away the dishes after dinner.'),
                  card('hang up', 'put clothes on a hook or a hanger', 'يعلق', '1F455', 'Hang up your school uniform.'),
                  card('mop up', 'clean water from the floor', 'يجفف الماء', '1F4A7', 'I spilled my juice, so I mopped it up.'),
                  card('put out', 'take something outside', 'يُخرج', '1F5D1', 'Dad puts out the garbage every night.')
                ] },
              { type: 'audio', title: 'Listen: Saturday chores',
                text: 'Mum gives everybody a job.',
                src: SND('u2l5-listen'), image: OM('1F9FA'),
                listenFor: [ 'Ahmed’s jobs', 'Lina’s jobs' ],
                transcript: [
                  { who: 'Mum', t: 'OK, everyone. Grandma and Grandpa are coming for lunch. We need to clean the house.' },
                  { who: 'Ahmed', t: 'What can I do, Mum?' },
                  { who: 'Mum', t: 'Ahmed, please pick up your toys from the living room floor and put them away in your cupboard.' },
                  { who: 'Lina', t: 'And me?' },
                  { who: 'Mum', t: 'Lina, can you hang up the washing in the sun? Then tidy up your room, please.' },
                  { who: 'Ahmed', t: 'Oops! I knocked over a glass of water.' },
                  { who: 'Mum', t: 'Don’t worry. Get a cloth and mop it up. And after lunch, we will all wash up together.' }
                ] },
              { type: 'match', title: 'Match the phrasal verb to its meaning',
                pairs: [
                  { a: 'tidy up', b: 'make a place neat' },
                  { a: 'pick up', b: 'take from the floor' },
                  { a: 'put away', b: 'put in the right place' },
                  { a: 'hang up', b: 'put on a hanger' },
                  { a: 'put out', b: 'take outside' }
                ] },
              { type: 'blanks', title: 'Complete with up, away or out',
                sentence: 'Please pick [[up]] the paper from the floor.\nPut your shoes [[away]] in the cupboard.\nWho is going to put [[out]] the garbage?\nI spilled the milk, so I mopped it [[up]].',
                bank: [ 'up', 'away', 'out' ],
                explain: 'pick up, put away, put out, mop up.' },
              { type: 'spot', title: 'Find the mistake',
                passage: 'My clothes are on the bed. I will hang up them now.',
                question: 'Which part is wrong?',
                options: [ 'My clothes', 'on the bed', 'hang up them', 'now' ], answer: 2,
                explain: 'With a pronoun, put it in the middle: hang them up.' },
              { type: 'order', title: 'Build a sentence',
                items: [ 'After dinner,', 'I', 'put', 'the dishes', 'away.' ],
                explain: 'After dinner, I put the dishes away.' },
              { type: 'speak', title: 'Your turn: how do you help?',
                prompt: 'Say how you help at home. Use three phrasal verbs.',
                model: 'Every day, I tidy up my room and hang up my school uniform. After lunch, I put the dishes away. On Fridays, I help my dad put out the garbage.',
                audio: SND('u2l5-speak'), seconds: 40,
                checklist: [ 'Three phrasal verbs', 'Say how often: every day, on Fridays', 'Present simple' ] }
            ],
            recap: [
              'A phrasal verb = verb + up / away / out...: tidy up, put away, put out.',
              'Tidy up your room = Tidy your room up.',
              'With a pronoun: tidy it up, hang them up.'
            ]
          },
          {
            id: 'u2l6', no: '6',
            title: { en: 'Literature corner: Marco Polo’s long journey', ar: 'ركن الأدب: رحلة ماركو بولو الطويلة' },
            minutes: 17, ready: true,
            objectives: [
              'Listen to the true story of Marco Polo',
              'Put events with dates in order',
              'Use the words journey, court, jewels, wonders and celebration'
            ],
            vocab: [ { en: 'journey', ar: 'رحلة طويلة' }, { en: 'court', ar: 'بلاط الملك' }, { en: 'jewels', ar: 'جواهر' }, { en: 'wonders', ar: 'عجائب' }, { en: 'celebration', ar: 'احتفال' }, { en: 'strange', ar: 'غريب' } ],
            slides: [
              { type: 'cards', title: 'New words: a long journey',
                cards: [
                  card('journey', 'traveling from one place to another, often far', 'رحلة طويلة', '1F42B', 'The journey across the desert took many weeks.'),
                  card('court', 'the place where a king or a queen lives and works', 'بلاط الملك', '1F3EF', 'Many visitors came to the emperor’s court.'),
                  card('jewels', 'precious stones, used in rings and necklaces', 'جواهر', '1F48E', 'The queen wore beautiful jewels.'),
                  card('wonders', 'things that are amazing to see', 'عجائب', '2728', 'He saw many wonders on his travels.'),
                  card('celebration', 'a special event, like a party', 'احتفال', '1F389', 'There was a big celebration when they came home.'),
                  card('strange', 'different and unusual', 'غريب', '1F914', 'People in Venice thought his stories were strange.')
                ] },
              { type: 'audio', title: 'Listen: Marco Polo’s journey (part 1)',
                text: 'This is a true story from more than 700 years ago.',
                src: SND('u2l6-story'), image: OM('1F5FA'),
                listenFor: [ 'Where Marco Polo was from', 'Who he worked for', 'How long his journey was' ],
                transcript: [
                  { who: 'Narrator', t: 'Marco Polo was born in 1254 in Venice, a city in Italy. His father and his uncle were traders. They bought and sold things in faraway countries.' },
                  { who: 'Narrator', t: 'In 1271, when Marco was seventeen, he left Venice with his father and his uncle. They traveled east across mountains and deserts, on the old trade roads called the Silk Road.' },
                  { who: 'Narrator', t: 'After about three and a half years, they arrived in China at the court of Kublai Khan, a great Mongol ruler.' },
                ] },
              { type: 'audio', title: 'Listen: Marco Polo’s journey (part 2)',
                text: 'Listen to the next part.',
                src: SND('u2l6-story-2'), image: 'media/connect/pics/om-1f5fa.svg',
                transcript: [
                  { who: 'Narrator', t: 'Kublai Khan liked young Marco. Marco worked for him for about seventeen years and traveled to many parts of China. He saw wonders: paper money, big cities and black stones that burned. Those stones were coal!' },
                  { who: 'Narrator', t: 'In 1295, the Polos finally came home to Venice, twenty-four years after they left. They brought jewels and silk.' },
                  { who: 'Narrator', t: 'Later, Marco told his stories to a writer, and the writer put them in a book. Many people thought the stories were too strange to be true, but the book made people want to explore the world.' }
                ] },
              { type: 'order', title: 'Put the events in order',
                items: [ '1254: Marco Polo was born in Venice.', '1271: He left Venice with his father and uncle.', 'About 1275: They arrived at Kublai Khan’s court.', 'Marco worked for Kublai Khan for about 17 years.', '1295: The Polos came home to Venice.' ] },
              { type: 'input', title: 'Do the maths',
                question: 'The Polos left Venice in 1271 and came back in 1295. How many years was their journey?',
                answer: '24', accept: [ '24', 'twenty-four', 'twenty four' ],
                explain: '1295 − 1271 = 24 years.' },
              { type: 'truefalse', title: 'True or false?',
                statements: [
                  { s: 'Marco Polo was from Venice, in Italy.', answer: true },
                  { s: 'He traveled alone.', answer: false, explain: 'He traveled with his father and his uncle.' },
                  { s: 'In China, Marco saw paper money and coal.', answer: true },
                  { s: 'Marco wrote the book himself.', answer: false, explain: 'He told his stories to a writer, who wrote the book.' }
                ] },
              { type: 'blanks', title: 'Complete the sentences',
                sentence: 'Marco Polo’s [[journey]] took twenty-four years.\nHe worked at the [[court]] of Kublai Khan.\nThe Polos brought back [[jewels]] and silk.\nPeople thought his stories were very [[strange]].',
                bank: [ 'journey', 'court', 'jewels', 'strange' ],
                explain: 'journey, court, jewels, strange.' },
              { type: 'speak', title: 'Your turn: a journey of your own',
                prompt: 'You can go on a long journey to any country. Where will you go? What wonders do you want to see?',
                model: 'I would like to go on a journey to Japan. I want to see the big cities, the old temples and the mountains. I will write a diary about everything I see, like Marco Polo.',
                audio: SND('u2l6-speak'), seconds: 40,
                checklist: [ 'Name a country', 'Say two wonders you want to see', 'Say how you will remember the journey' ] }
            ],
            recap: [
              'Marco Polo (1254 to 1324) traveled from Venice to China.',
              'He worked at the court of Kublai Khan and came home in 1295, after 24 years.',
              'His stories, put in a book, made people want to explore the world.'
            ]
          },
          {
            id: 'u2l7', no: '7',
            title: { en: 'Writing: an instructional guide', ar: 'الكتابة: دليل إرشادي' },
            minutes: 17, ready: true,
            objectives: [
              'Read a guide about looking after a pet rabbit',
              'Use headings, imperatives and should / shouldn’t',
              'Write instructions for looking after a pet or a plant'
            ],
            vocab: [ { en: 'vet', ar: 'طبيب بيطري' }, { en: 'vaccination', ar: 'تطعيم' }, { en: 'equipment', ar: 'معدات' }, { en: 'stroke', ar: 'يربّت / يلاطف' }, { en: 'fertilizer', ar: 'سماد' }, { en: 'florist', ar: 'بائع الزهور' } ],
            slides: [
              { type: 'cards', title: 'New words: looking after pets and plants',
                cards: [
                  card('vet', 'a doctor for animals', 'طبيب بيطري', '1F43E', 'We took our cat to the vet.'),
                  card('vaccination', 'medicine that stops you or your pet getting sick', 'تطعيم', '1F489', 'Pets need vaccinations once a year.'),
                  card('equipment', 'the things you need for a job or an activity', 'معدات', '1F9F0', 'What equipment does a rabbit need?'),
                  card('stroke', 'move your hand gently over an animal’s fur', 'يربّت / يلاطف', '1F407', 'Stroke your rabbit gently on its back.'),
                  card('fertilizer', 'special food for plants', 'سماد', '1F331', 'Give your plant some fertilizer in spring.'),
                  card('florist', 'a shop that sells flowers and plants', 'بائع الزهور', '1F490', 'I bought a small plant at the florist.')
                ] },
              { type: 'audio', title: 'Read and listen: a guide (part 1)',
                text: 'Read the guide. Look at the questions in it: they are the headings.',
                src: SND('u2l7-guide'), image: OM('1F407'),
                transcript: [
                  { who: 'Title', t: 'Looking after your pet rabbit' },
                  { who: 'Where should my rabbit live?', t: 'Rabbits need a lot of space. Give your rabbit a big cage or a safe corner of the garden. It should be able to run and jump every day.' },
                  { who: 'What do rabbits eat?', t: 'Rabbits eat mostly hay, which is dry grass. Give them fresh vegetables, like lettuce leaves, and clean water every day. Don’t give them sweets or bread.' },
                ] },
              { type: 'audio', title: 'Read and listen: a guide (part 2)',
                text: 'Listen to the next part.',
                src: SND('u2l7-guide-2'), image: 'media/connect/pics/om-1f407.svg',
                transcript: [
                  { who: 'What equipment does a rabbit need?', t: 'You need a water bottle, a food bowl and some toys to chew. Rabbits’ teeth never stop growing, so chewing is important.' },
                  { who: 'How can I make my rabbit happy?', t: 'Stroke it gently on its back. Never pick it up by its ears! Rabbits like company, so play with it every day.' },
                  { who: 'Does my rabbit need a vet?', t: 'Yes. Take your rabbit to the vet for vaccinations. If you look after your rabbit well, you will have a happy, furry friend.' }
                ] },
              { type: 'mcq', title: 'Check your reading',
                question: 'What do rabbits eat most?',
                options: [ 'Bread', 'Hay', 'Sweets', 'Meat' ], answer: 1,
                explain: 'The guide says rabbits eat mostly hay, which is dry grass.' },
              { type: 'concept', title: 'How to write a guide',
                icon: 'assets/icons/pencil.svg',
                points: [
                  { h: 'A clear title', t: 'Looking after your pet rabbit.' },
                  { h: 'Questions as headings', t: 'What do rabbits eat? Where should my rabbit live?' },
                  { h: 'Imperatives', t: 'Start with a verb: **Give**..., **Stroke**..., **Don’t give**..., **Never pick**...' },
                  { h: 'should / shouldn’t', t: 'It **should** have space. You **shouldn’t** give it bread.' }
                ] },
              { type: 'sort', title: 'Good advice or bad advice?',
                text: 'Think about a pet rabbit.',
                groups: [ 'Good advice', 'Bad advice' ],
                items: [ { t: 'Give it fresh water every day.', g: 0 }, { t: 'Take it to the vet for vaccinations.', g: 0 }, { t: 'Stroke it gently.', g: 0 }, { t: 'Pick it up by its ears.', g: 1 }, { t: 'Give it sweets.', g: 1 }, { t: 'Keep it in a very small box.', g: 1 } ] },
              { type: 'blanks', title: 'should or shouldn’t?',
                sentence: 'You [[should]] water your plant when the soil is dry.\nYou [[shouldn’t|shouldnt|should not]] give it too much water.\nIt [[should]] get some light every day.\nYou [[shouldn’t|shouldnt|should not]] move it all the time.',
                bank: [ 'should', 'shouldn’t' ],
                explain: 'should = it is a good idea; shouldn’t = it is not a good idea.' },
              { type: 'order', title: 'Put the guide in order',
                items: [ 'Title: Looking after your goldfish', 'Where should my fish live? In a big, clean tank.', 'What does it eat? Special fish food, twice a day.', 'How do I clean the tank? Change some of the water every week.', 'Did you know? A happy goldfish can live for many years.' ] },
              { type: 'speak', title: 'Your turn: give instructions',
                prompt: 'Give instructions for looking after a plant. Use imperatives and should.',
                model: 'Put your plant in a sunny place. Water it when the soil is dry, but you shouldn’t give it too much water. In spring, give it some fertilizer. Clean the leaves with a soft cloth.',
                audio: SND('u2l7-speak'), seconds: 40,
                checklist: [ 'Three imperatives', 'One sentence with should or shouldn’t', 'Clear steps' ] }
            ],
            recap: [
              'A guide has a title, questions as headings and short instructions.',
              'Use imperatives: Give..., Stroke..., Don’t...',
              'Use should / shouldn’t for advice.'
            ]
          },
          {
            id: 'u2l8', no: '8',
            title: { en: 'Story: The Mystery of the Spare Room', ar: 'قصة: لغز الغرفة الإضافية' },
            minutes: 18, ready: true,
            objectives: [
              'Listen to and read a mystery story',
              'Follow the clues and solve the mystery',
              'Use the words spare room, clue, curious, dust and shocked'
            ],
            vocab: [ { en: 'spare room', ar: 'غرفة إضافية' }, { en: 'clue', ar: 'دليل / خيط' }, { en: 'curious', ar: 'فضولي' }, { en: 'dust', ar: 'غبار' }, { en: 'nest', ar: 'عُش' }, { en: 'disappear', ar: 'يختفي' } ],
            slides: [
              { type: 'cards', title: 'New words: a mystery',
                cards: [
                  card('spare room', 'an extra room for visitors or for keeping things', 'غرفة إضافية', '1F6CF', 'Grandma sleeps in our spare room when she visits.'),
                  card('clue', 'something that helps you find the answer to a mystery', 'دليل / خيط', '1F50D', 'The detective found a clue under the window.'),
                  card('curious', 'wanting to know more', 'فضولي', '1F914', 'Cats are very curious animals.'),
                  card('dust', 'very small pieces of dry dirt', 'غبار', '1F32B', 'There was dust on the old books.'),
                  card('nest', 'a home that a bird makes from sticks', 'عُش', '1F426', 'The bird built a nest on the balcony.'),
                  card('disappear', 'go away so you can’t see it any more', 'يختفي', '1F47B', 'My pen disappeared from my desk!')
                ] },
              { type: 'audio', title: 'Listen: "The Mystery of the Spare Room" (part 1)',
                text: 'Things are disappearing in Sara’s house. Who is taking them?',
                src: SND('u2l8-story'), image: OM('1F50E'),
                listenFor: [ 'What disappeared', 'The clues Sara and Hamza found', 'Who took the things' ],
                transcript: [
                  { who: 'Narrator', t: 'Grandma came to stay with Sara and Hamza’s family. She slept in the spare room. On the first morning, she said, "Where are my glasses? I put them on the table by the window."' },
                  { who: 'Narrator', t: 'The next day, a teaspoon disappeared from the same table. Then Grandma’s shiny key disappeared too.' },
                  { who: 'Hamza', t: 'Maybe there’s a ghost in the spare room!' },
                  { who: 'Sara', t: 'Don’t be silly. Let’s be detectives and look for clues.' },
                  { who: 'Narrator', t: 'The children were curious. They looked at the table. There was dust on it, and in the dust there were small marks, like three thin lines. Under the open window, they found a black feather.' },
                ] },
              { type: 'audio', title: 'Listen: "The Mystery of the Spare Room" (part 2)',
                text: 'Listen to the next part.',
                src: SND('u2l8-story-2'), image: 'media/connect/pics/om-1f50e.svg',
                transcript: [
                  { who: 'Sara', t: 'Three lines and a feather... These are bird footprints!' },
                  { who: 'Narrator', t: 'That afternoon, they hid behind the door and waited. Suddenly, a big black crow landed on the window. It picked up a shiny coin from the table and flew to the roof.' },
                  { who: 'Narrator', t: 'Dad got a ladder. On the roof, there was a nest. In the nest, there were Grandma’s glasses, the teaspoon, the key and lots of bottle tops! Everyone was shocked, and then they laughed.' },
                  { who: 'Grandma', t: 'From now on, I will close the window. That crow loves shiny things more than I do!' }
                ] },
              { type: 'mcq', title: 'Solve the mystery',
                question: 'Who took the things from the spare room?',
                options: [ 'A ghost', 'Hamza', 'A crow', 'The cat' ], answer: 2,
                explain: 'A crow took the shiny things to its nest on the roof.' },
              { type: 'order', title: 'Put the story in order',
                items: [ 'Grandma’s glasses disappeared.', 'A teaspoon and a key disappeared too.', 'The children found bird footprints and a feather.', 'They saw a crow take a coin.', 'Dad found the nest on the roof.' ] },
              { type: 'truefalse', title: 'True or false?',
                statements: [
                  { s: 'Hamza thought there was a ghost.', answer: true },
                  { s: 'The children found a black feather under the window.', answer: true },
                  { s: 'The crow liked shiny things.', answer: true },
                  { s: 'Grandma was angry at the end.', answer: false, explain: 'Everyone laughed, and Grandma decided to close the window.' }
                ] },
              { type: 'match', title: 'Clue and meaning',
                text: 'What did each clue tell the children?',
                pairs: [
                  { a: 'marks in the dust', b: 'a bird walked on the table' },
                  { a: 'a black feather', b: 'the bird was black' },
                  { a: 'the open window', b: 'the bird came in from outside' },
                  { a: 'only shiny things disappeared', b: 'the bird loved shiny things' }
                ] },
              { type: 'blanks', title: 'Complete the sentences',
                sentence: 'Grandma slept in the [[spare]] room.\nThe children were [[curious]] and looked for [[clues]].\nThere were marks in the [[dust]] on the table.\nThe crow kept everything in its [[nest]].',
                bank: [ 'spare', 'curious', 'clues', 'dust', 'nest' ],
                explain: 'spare room, curious, clues, dust, nest.' },
              { type: 'speak', title: 'Your turn: be a detective',
                prompt: 'Retell the story as Sara. Start with: "Some strange things happened in our house..."',
                model: 'Some strange things happened in our house. Grandma’s glasses, a teaspoon and a key disappeared from the spare room. My brother thought it was a ghost! We looked for clues and found bird footprints and a black feather. In the end, we saw a crow. It had a nest full of shiny things on the roof!',
                audio: SND('u2l8-speak'), seconds: 50,
                checklist: [ 'Say what disappeared', 'Say two clues', 'Say how the mystery ended', 'Use the past simple' ] }
            ],
            recap: [
              'A mystery story has a problem and clues that help us find the answer.',
              'Clues: marks in the dust, a black feather, an open window.',
              'The crow took shiny things to its nest.'
            ]
          }
        ],
        quiz: [
          { type: 'mcq', q: 'An appliance with sharp blades that mixes food is a...', options: [ 'toaster', 'blender', 'refrigerator', 'hairdryer' ], answer: 1, explain: 'A blender has a motor and sharp blades.', lesson: 'u2l1' },
          { type: 'mcq', q: 'We ___ comic books every week: I give him mine and he gives me his.', options: [ 'swap', 'invent', 'blend', 'chop' ], answer: 0, explain: 'swap = exchange.', lesson: 'u2l1' },
          { type: 'mcq', q: 'If it ___ tomorrow, we will stay at home.', options: [ 'will rain', 'rains', 'rained', 'raining' ], answer: 1, explain: 'If + present simple, will + verb.', lesson: 'u2l2' },
          { type: 'input', q: 'Complete: If you don’t hurry, you ___ miss the bus.', answer: 'will', accept: [ 'will' ], explain: 'The result uses will + verb.', lesson: 'u2l2' },
          { type: 'mcq', q: 'Which is a polite way to disagree?', options: [ 'You are wrong.', 'I know what you mean, but...', 'Be quiet!', 'That’s silly.' ], answer: 1, explain: 'I know what you mean, but... is polite.', lesson: 'u2l3' },
          { type: 'truefalse', q: 'A power cut is a time with no electricity.', answer: true, explain: 'During a power cut, lights and machines stop.', lesson: 'u2l3' },
          { type: 'mcq', q: 'In the robot story, who taught the family to do the chores?', options: [ 'Malak', 'Chef', 'Grandma', 'The robot company' ], answer: 2, explain: 'Grandma said: "I’ll teach you."', lesson: 'u2l4' },
          { type: 'mcq', q: 'My clothes are on the floor. I will ___ .', options: [ 'hang up them', 'hang them up', 'up hang them', 'hang them away' ], answer: 1, explain: 'With a pronoun: hang them up.', lesson: 'u2l5' },
          { type: 'input', q: 'Marco Polo was from the city of ___ in Italy.', answer: 'Venice', accept: [ 'Venice' ], explain: 'He left Venice in 1271 and came back in 1295.', lesson: 'u2l6' },
          { type: 'mcq', q: 'A doctor for animals is a...', options: [ 'florist', 'vet', 'chef', 'pilot' ], answer: 1, explain: 'A vet looks after animals.', lesson: 'u2l7' },
          { type: 'truefalse', q: 'In "The Mystery of the Spare Room", a ghost took Grandma’s glasses.', answer: false, explain: 'A crow took them to its nest.', lesson: 'u2l8' }
        ]
      }
      ,

      /* ================================================================== UNIT 3 */
      {
        id: 'u3', no: 3, theme: 2,
        themeTitle: { en: 'Theme Two: Myself and others', ar: 'المحور الثاني: أنا والآخرون' },
        title: { en: 'School time!', ar: 'وقت الدراسة!' },
        summary: { en: 'Read about schools around the world and school clubs; use adverbs of frequency, object pronouns and reported speech.', ar: 'تقرأ عن مدارس حول العالم والنوادي المدرسية، وتستخدم ظروف التكرار وضمائر المفعول والكلام غير المباشر.' },
        image: OM('1F3EB'),
        lessons: [
          {
            id: 'u3l1', no: '1',
            title: { en: 'Different classrooms', ar: 'فصول مختلفة' },
            minutes: 16, ready: true,
            objectives: [
              'Read about different kinds of schools around the world',
              'Use the words boarding school, nomadic, timetable, flexible and mobile',
              'Compare your school with other schools'
            ],
            vocab: [ { en: 'boarding school', ar: 'مدرسة داخلية' }, { en: 'nomadic', ar: 'بدوي / رحّال' }, { en: 'reindeer', ar: 'الرنة' }, { en: 'sled', ar: 'زلاجة' }, { en: 'timetable', ar: 'جدول مواعيد' }, { en: 'green roof', ar: 'سقف أخضر' } ],
            slides: [
              { type: 'cards', title: 'New words: schools around the world',
                cards: [
                  card('boarding school', 'a school where students live and go home only in the holidays', 'مدرسة داخلية', '1F3EB', 'My cousin goes to a boarding school in Alexandria.'),
                  card('nomadic', 'moving from place to place, not living in one place', 'بدوي / رحّال', '26FA', 'Nomadic families live in tents.'),
                  card('reindeer', 'a big deer that lives in very cold places', 'الرنة', '1F98C', 'Reindeer can pull sleds over the snow.'),
                  card('sled', 'a vehicle that moves over snow', 'زلاجة', '1F6F7', 'The children went to school on a sled.'),
                  card('timetable', 'a list of the times of your classes', 'جدول مواعيد', '1F4C5', 'We have art on Tuesday. Look at the timetable.'),
                  card('green roof', 'a roof covered with plants', 'سقف أخضر', '1F33F', 'Our school has a green roof with tomatoes on it.')
                ] },
              { type: 'concept', title: 'Read: schools that are different',
                text: 'Not every child goes to school in a building in a town.',
                image: OM('1F30D'),
                points: [
                  { h: 'A school that moves', t: 'In the north of Russia, some families are nomadic. They move with their reindeer across the snow. Some of their children study in a tent school that moves with them.' },
                  { h: 'A school on a boat', t: 'In parts of Bangladesh, floods cover the roads in the rainy season. So some schools are on boats! The boat picks children up from their villages. Solar panels on the roof give the lights power.' },
                  { h: 'A school with a green roof', t: 'Some city schools grow plants on their roofs. The plants keep the building cooler, and students learn about nature.' },
                  { h: 'A boarding school', t: 'At a boarding school, students live at school. They study, eat and sleep there, and go home in the holidays.' }
                ],
                note: 'These schools are flexible: they change to fit the children’s lives.' },
              { type: 'truefalse', title: 'Read and decide',
                statements: [
                  { s: 'Some nomadic children in Russia study in a tent.', answer: true },
                  { s: 'Boat schools are useful when floods cover the roads.', answer: true },
                  { s: 'Plants on a roof make a building hotter.', answer: false, explain: 'They keep the building cooler.' },
                  { s: 'Students at a boarding school go home every evening.', answer: false, explain: 'They live at school and go home in the holidays.' }
                ] },
              { type: 'audio', title: 'Listen: life at a boarding school',
                text: 'Ziad talks to his cousin Rana on a video call.',
                src: SND('u3l1-listen'), image: OM('1F4F1'),
                listenFor: [ 'When Ziad goes home', 'What Ziad does after classes', 'What Ziad misses' ],
                transcript: [
                  { who: 'Rana', t: 'Hi, Ziad! How is your new school?' },
                  { who: 'Ziad', t: 'It’s great! It’s a boarding school, so I live here from Sunday to Thursday. I go home at the weekend.' },
                  { who: 'Rana', t: 'Do you sleep in a big room?' },
                  { who: 'Ziad', t: 'Yes, I share a room with three boys. It’s neat and tidy, because we have a timetable for everything.' },
                  { who: 'Rana', t: 'What do you do after classes?' },
                  { who: 'Ziad', t: 'We play football, or we do our homework in the library. On Wednesdays, we have a cooking club.' },
                  { who: 'Rana', t: 'Do you miss home?' },
                  { who: 'Ziad', t: 'Sometimes. I miss my mum’s cooking and my cat! But I have lots of new friends.' }
                ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'When does Ziad go home?',
                options: [ 'Every evening', 'At the weekend', 'Only in the summer', 'Never' ], answer: 1,
                explain: 'Ziad lives at school from Sunday to Thursday and goes home at the weekend.' },
              { type: 'match', title: 'Match the school to the description',
                pairs: [
                  { a: 'boarding school', b: 'students live and sleep there' },
                  { a: 'nomadic school', b: 'it moves with the families' },
                  { a: 'boat school', b: 'it floats on the water' },
                  { a: 'green-roof school', b: 'plants grow on top of it' }
                ] },
              { type: 'blanks', title: 'Complete the sentences',
                sentence: 'The children traveled over the snow on a [[sled]].\nOur class [[timetable]] shows a math lesson at 8 o’clock.\nThe school on the boat is [[mobile]]: it can move.\nThe tent school is [[flexible]]: it changes easily.',
                bank: [ 'sled', 'timetable', 'mobile', 'flexible' ],
                explain: 'mobile = can move; flexible = can change easily.' },
              { type: 'speak', title: 'Your turn: your dream classroom',
                prompt: 'Describe your classroom now. Then describe your dream classroom.',
                model: 'My classroom is on the second floor. It has thirty desks and a big whiteboard. My dream classroom is on a green roof! We will have lessons under the trees and grow vegetables.',
                audio: SND('u3l1-speak'), seconds: 45,
                checklist: [ 'Describe your classroom now', 'Describe your dream classroom', 'Give one reason' ] }
            ],
            recap: [
              'Students live at a boarding school and go home in the holidays.',
              'Nomadic schools move with the families; boat schools float when there are floods.',
              'mobile = can move; flexible = can change easily.'
            ]
          },
          {
            id: 'u3l2', no: '2',
            title: { en: 'Language: adverbs of frequency', ar: 'القواعد: ظروف التكرار' },
            minutes: 15, ready: true,
            objectives: [
              'Use always, usually, often, sometimes, rarely and never',
              'Put the adverb in the right place in a sentence',
              'Ask and answer How often...?'
            ],
            slides: [
              { type: 'concept', title: 'How often?',
                icon: 'assets/icons/calendar.svg',
                points: [
                  { h: 'The adverbs', t: '**always** (100%), **usually**, **often**, **sometimes**, **rarely**, **never** (0%).' },
                  { h: 'Before the main verb', t: 'I **always walk** to school. She **never eats** meat.' },
                  { h: 'After the verb be', t: 'He **is always** happy. We **are usually** at home on Friday.' },
                  { h: 'Asking', t: '**How often** do you play football? I play **twice a week** / **every day**.' }
                ] },
              { type: 'chart', title: 'From always to never',
                text: 'Each adverb shows how often something happens.',
                kind: 'bar',
                labels: [ 'always', 'usually', 'often', 'sometimes', 'rarely', 'never' ],
                values: [ 100, 85, 65, 40, 10, 0 ],
                axis: 'How often (about %)',
                note: 'always = every time; never = not at all. The numbers show the idea; they are not exact.' },
              { type: 'audio', title: 'Listen: a school survey',
                text: 'Nour asks her friend Tarek some questions for a class survey.',
                src: SND('u3l2-listen'), image: OM('1F4CB'),
                listenFor: [ 'How Tarek goes to school', 'How often he eats breakfast', 'What he never does' ],
                transcript: [
                  { who: 'Nour', t: 'Tarek, how do you usually go to school?' },
                  { who: 'Tarek', t: 'I usually walk with my brother. When it rains, Dad sometimes drives us.' },
                  { who: 'Nour', t: 'How often do you eat breakfast?' },
                  { who: 'Tarek', t: 'I always eat breakfast. Usually beans and bread!' },
                  { who: 'Nour', t: 'Do you ever forget your homework?' },
                  { who: 'Tarek', t: 'Rarely. Maybe once a month.' },
                  { who: 'Nour', t: 'And are you ever late for school?' },
                  { who: 'Tarek', t: 'No, I’m never late. I’m always at school at seven thirty.' }
                ] },
              { type: 'order', title: 'From 100% to 0%',
                text: 'Put the adverbs in order, from always to never.',
                items: [ 'always', 'usually', 'often', 'sometimes', 'rarely', 'never' ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'How often is Tarek late for school?',
                options: [ 'always', 'often', 'sometimes', 'never' ], answer: 3,
                explain: 'Tarek says: "I’m never late."' },
              { type: 'spot', title: 'Find the mistake',
                audio: SND('u3l2-spot'),
                passage: 'My sister goes always to bed at nine o’clock.',
                question: 'Which part is wrong?',
                options: [ 'My sister', 'goes always', 'to bed', 'at nine o’clock' ], answer: 1,
                explain: 'The adverb goes before the main verb: My sister always goes to bed at nine o’clock.' },
              { type: 'blanks', title: 'Complete the sentences',
                text: 'Use the words in the box.',
                sentence: 'I eat breakfast every day. I [[always]] eat breakfast.\nWe go to the cinema once a year. We [[rarely]] go to the cinema.\nShe doesn’t drink coffee. She [[never]] drinks coffee.\nHe plays chess two or three times a week. He [[often]] plays chess.',
                bank: [ 'always', 'rarely', 'never', 'often' ],
                explain: 'every day = always; once a year = rarely; not at all = never; two or three times a week = often.' },
              { type: 'order', title: 'Build a sentence',
                items: [ 'We', 'are', 'usually', 'at home', 'on Friday.' ],
                explain: 'With the verb be, the adverb comes after it: We are usually at home on Friday.' },
              { type: 'speak', title: 'Your turn: your week',
                prompt: 'Talk about your week. Use four adverbs of frequency.',
                model: 'I always get up at six o’clock. I usually go to school by bus. I often play football with my friends after school. I never watch TV before I finish my homework.',
                audio: SND('u3l2-speak'), seconds: 40,
                checklist: [ 'Four different adverbs', 'Adverb before the main verb', 'Adverb after am / is / are' ] }
            ],
            recap: [
              'always, usually, often, sometimes, rarely, never.',
              'The adverb goes before the main verb, but after be.',
              'Ask: How often do you...?'
            ]
          },
          {
            id: 'u3l3', no: '3',
            title: { en: 'School clubs', ar: 'النوادي المدرسية' },
            minutes: 15, ready: true,
            objectives: [
              'Listen to descriptions of school clubs',
              'Name clubs and their activities',
              'Use the expressions in charge of, join in and take place'
            ],
            vocab: [ { en: 'cooking club', ar: 'نادي الطهي' }, { en: 'drama club', ar: 'نادي المسرح' }, { en: 'photography club', ar: 'نادي التصوير' }, { en: 'principal', ar: 'مدير المدرسة' }, { en: 'encourage', ar: 'يشجع' }, { en: 'passionate', ar: 'شغوف' } ],
            slides: [
              { type: 'cards', title: 'New words: school clubs',
                cards: [
                  card('cooking club', 'a club where you learn to make food', 'نادي الطهي', '1F373', 'In the cooking club, we made pancakes.'),
                  card('drama club', 'a club where you act in plays', 'نادي المسرح', '1F3AD', 'The drama club is practising a new play.'),
                  card('photography club', 'a club where you take photos', 'نادي التصوير', '1F4F7', 'The photography club went for a walk in the park.'),
                  card('swimming club', 'a club where you swim and have races', 'نادي السباحة', '1F3CA', 'The swimming club meets at the pool.'),
                  card('principal', 'the person in charge of a school', 'مدير المدرسة', '1F9D1-200D-1F3EB', 'The principal opened the school fair.'),
                  card('encourage', 'give someone support so they try something', 'يشجع', '1F4AA', 'My teacher encourages me to read more.')
                ] },
              { type: 'audio', title: 'Listen: the school radio',
                text: 'Students talk about their clubs on the school radio.',
                src: SND('u3l3-listen'), image: OM('1F4FB'),
                listenFor: [ 'When each club takes place', 'Who is in charge of the music club', 'What the cooking club made' ],
                transcript: [
                  { who: 'Presenter', t: 'Good morning, everyone! It’s club week, and the principal encourages all students to join a club. Let’s hear about them.' },
                  { who: 'Mostafa', t: 'Hi! I’m in the football club. It takes place on Sundays after school. We run up and down the field and practise shooting goals. It’s hard work, but it’s fun.' },
                  { who: 'Jana', t: 'I’m in the cooking club. Last week, we made pizza with fresh vegetables. Next week, we will use a recipe book from Italy!' },
                  { who: 'Ahmed', t: 'I love the photography club. Every Tuesday, we go for a walk around the school garden and take photos of plants and birds.' },
                  { who: 'Yasmin', t: 'Ms Rasha is in charge of the music club. We meet on Thursdays. At the end of the year, we’ll have a concert for the parents.' },
                  { who: 'Presenter', t: 'Thank you! So, which club will you join in?' }
                ] },
              { type: 'match', title: 'Which club?',
                pairs: [
                  { a: 'football club', b: 'shooting goals on Sundays' },
                  { a: 'cooking club', b: 'making pizza' },
                  { a: 'photography club', b: 'taking photos of plants and birds' },
                  { a: 'music club', b: 'a concert for the parents' }
                ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'Who is in charge of the music club?',
                options: [ 'The principal', 'Jana', 'Ms Rasha', 'Mostafa' ], answer: 2,
                explain: 'Yasmin says: "Ms Rasha is in charge of the music club."' },
              { type: 'sort', title: 'Indoors or outdoors?',
                groups: [ 'Usually indoors', 'Usually outdoors' ],
                items: [ { t: 'cooking club', g: 0 }, { t: 'drama club', g: 0 }, { t: 'music club', g: 0 }, { t: 'football club', g: 1 }, { t: 'nature walks', g: 1 }, { t: 'gardening club', g: 1 } ] },
              { type: 'blanks', title: 'Useful expressions',
                text: 'Use the expressions in the box.',
                sentence: 'Mr Fathy is [[in charge of]] the art club.\nThe drama club meetings [[take place]] in the theater.\nEveryone can [[join in]] the games.\nThe music club will [[have a concert]] for the parents.',
                bank: [ 'in charge of', 'take place', 'join in', 'have a concert' ],
                explain: 'in charge of = responsible for; take place = happen; join in = take part.' },
              { type: 'truefalse', title: 'True or false?',
                statements: [
                  { s: 'The football club takes place on Tuesdays.', answer: false, explain: 'It takes place on Sundays.' },
                  { s: 'The cooking club will use a recipe book from Italy.', answer: true },
                  { s: 'The photography club takes photos in the school garden.', answer: true }
                ] },
              { type: 'speak', title: 'Your turn: choose a club',
                prompt: 'Which club would you like to join? Say when it takes place, what you do there and why you like it.',
                model: 'I would like to join the drama club. It takes place on Mondays after school. We act in plays and make our own costumes. I am passionate about acting, and it helps me feel confident.',
                audio: SND('u3l3-speak'), seconds: 40,
                checklist: [ 'Name the club', 'When it takes place', 'What you do there', 'Why you like it' ] }
            ],
            recap: [
              'Clubs: cooking, drama, photography, football, music, swimming, art.',
              'The principal is in charge of a school.',
              'take place = happen; join in = take part.'
            ]
          },
          {
            id: 'u3l4', no: '4',
            title: { en: 'Green city school', ar: 'مدرسة المدينة الخضراء' },
            minutes: 16, ready: true,
            objectives: [
              'Read about an eco-friendly school',
              'Use object pronouns: me, you, him, her, it, us, them',
              'Use make + object + adjective to talk about feelings'
            ],
            vocab: [ { en: 'solar panels', ar: 'ألواح شمسية' }, { en: 'eco-playground', ar: 'ملعب صديق للبيئة' }, { en: 'bike shed', ar: 'مظلة الدراجات' }, { en: 'nature trail', ar: 'ممر طبيعي' }, { en: 'open day', ar: 'يوم مفتوح' }, { en: 'recycle', ar: 'يعيد التدوير' } ],
            slides: [
              { type: 'cards', title: 'New words: a green school',
                cards: [
                  card('solar panels', 'flat boards that make electricity from the sun', 'ألواح شمسية', '2600', 'Solar panels on the roof give us clean energy.'),
                  card('eco-playground', 'a playground that does not harm the environment', 'ملعب صديق للبيئة', '1F333', 'Our eco-playground is made from old wood.'),
                  card('bike shed', 'a small building where you keep bikes', 'مظلة الدراجات', '1F6B2', 'I leave my bike in the bike shed.'),
                  card('nature trail', 'a path where you can see plants and animals', 'ممر طبيعي', '1F97E', 'We saw a hedgehog on the nature trail.'),
                  card('open day', 'a day when visitors can come and see a school', 'يوم مفتوح', '1F389', 'Parents came to the school on the open day.'),
                  card('recycle', 'use old things again to make new things', 'يعيد التدوير', '267B', 'We recycle paper and plastic bottles.')
                ] },
              { type: 'concept', title: 'Read: welcome to our green school!',
                text: 'Read an invitation to an open day.',
                image: OM('1F3EB'),
                points: [
                  { h: 'Energy from the sun', t: 'Our school has solar panels on the roof. They give us electricity for the lights and the computers.' },
                  { h: 'The eco-playground', t: 'The climbing frame is made from strong, recycled wood. The younger children love it!' },
                  { h: 'Bikes, not cars', t: 'Many students ride to school. There is a big bike shed next to the gate.' },
                  { h: 'The nature trail', t: 'Behind the school, there is a nature trail. We walk along it and draw the plants and birds. It makes us calm.' }
                ],
                note: 'Come to our open day on Saturday at 10 o’clock. Our principal will show you around!' },
              { type: 'truefalse', title: 'Read and decide',
                statements: [
                  { s: 'The solar panels are in the garden.', answer: false, explain: 'They are on the roof.' },
                  { s: 'The climbing frame is made from recycled wood.', answer: true },
                  { s: 'Many students ride bikes to school.', answer: true },
                  { s: 'The open day is on Sunday.', answer: false, explain: 'It is on Saturday at 10 o’clock.' }
                ] },
              { type: 'table', title: 'Object pronouns',
                text: 'After a verb or a preposition, we use object pronouns.',
                head: [ 'Subject', 'Object', 'Example' ],
                rows: [
                  [ 'I', 'me', 'Music makes **me** happy.' ],
                  [ 'you', 'you', 'I can help **you**.' ],
                  [ 'he', 'him', 'Call **him**, please.' ],
                  [ 'she', 'her', 'We waited for **her**.' ],
                  [ 'it', 'it', 'I love **it**!' ],
                  [ 'we', 'us', 'The teacher showed **us** the garden.' ],
                  [ 'they', 'them', 'I recycle **them**.' ]
                ],
                note: 'make + object + adjective: The nature trail makes **us** calm. Loud noise makes **me** angry.' },
              { type: 'match', title: 'Subject to object',
                pairs: [
                  { a: 'I', b: 'me' },
                  { a: 'he', b: 'him' },
                  { a: 'she', b: 'her' },
                  { a: 'we', b: 'us' },
                  { a: 'they', b: 'them' }
                ] },
              { type: 'blanks', title: 'Choose the object pronoun',
                sentence: 'Hassan is my friend. I play with [[him]] every day.\nThese bottles are empty. Let’s recycle [[them]].\nMy sister is sad. Please help [[her]].\nThe principal showed [[us]] the new solar panels. (we)\nListening to music makes [[me]] relaxed. (I)',
                bank: [ 'him', 'them', 'her', 'us', 'me' ],
                explain: 'he → him, they → them, she → her, we → us, I → me.' },
              { type: 'spot', title: 'Find the mistake',
                audio: SND('u3l4-spot'),
                passage: 'Our teacher took we to the nature trail.',
                question: 'Which word is wrong?',
                options: [ 'Our', 'took', 'we', 'trail' ], answer: 2,
                explain: 'After the verb, use the object pronoun: Our teacher took us to the nature trail.' },
              { type: 'speak', title: 'Your turn: what makes you happy?',
                prompt: 'Say three things at school that make you happy, calm or excited.',
                model: 'Art lessons make me happy, because I love drawing. Reading in the library makes me calm. Sports day makes me excited, and my friends cheer for me!',
                audio: SND('u3l4-speak'), seconds: 40,
                checklist: [ 'Use make + me + adjective', 'Three things', 'Use one more object pronoun' ] }
            ],
            recap: [
              'A green school uses solar panels, recycles and has an eco-playground.',
              'Object pronouns: me, you, him, her, it, us, them.',
              'make + object + adjective: It makes me happy.'
            ]
          },
          {
            id: 'u3l5', no: '5',
            title: { en: 'Language: reported speech', ar: 'القواعد: الكلام غير المباشر' },
            minutes: 16, ready: true,
            objectives: [
              'Report what people said',
              'Change the tense: is → was, present simple → past simple, can → could, will → would',
              'Change pronouns and time words'
            ],
            slides: [
              { type: 'concept', title: 'Reporting what people said',
                icon: 'assets/icons/speech.svg',
                points: [
                  { h: 'Direct speech', t: 'Nour said, **"I am tired."** (her exact words, with " ")' },
                  { h: 'Reported speech', t: 'Nour said (that) **she was** tired. (no " ")' },
                  { h: 'Move the tense back', t: 'am / is → was; are → were; play → played; can → could; will → would.' },
                  { h: 'Change the pronoun', t: 'I → he / she; we → they; my → his / her.' }
                ] },
              { type: 'table', title: 'What changes?',
                head: [ 'Direct speech', 'Reported speech' ],
                rows: [
                  [ '"I **am** hungry," said Ali.', 'Ali said that he **was** hungry.' ],
                  [ '"We **like** pizza," they said.', 'They said that they **liked** pizza.' ],
                  [ '"I **can** swim," said Mona.', 'Mona said that she **could** swim.' ],
                  [ '"I **will** call you," said Dad.', 'Dad said that he **would** call me.' ],
                  [ '"I am busy **today**," she said.', 'She said that she was busy **that day**.' ]
                ],
                note: 'now → then; today → that day; tomorrow → the next day; here → there.' },
              { type: 'audio', title: 'Listen: what did they say?',
                text: 'Malak tells her mum about her day.',
                src: SND('u3l5-listen'), image: OM('1F4AC'),
                listenFor: [ 'What the teacher said', 'What Salma said' ],
                transcript: [
                  { who: 'Mum', t: 'How was school today, Malak?' },
                  { who: 'Malak', t: 'Good! Our teacher said that we were going on a trip to the zoo.' },
                  { who: 'Mum', t: 'How exciting! When?' },
                  { who: 'Malak', t: 'She said that the bus would leave at eight o’clock the next Monday.' },
                  { who: 'Mum', t: 'And how is Salma? Is she better now?' },
                  { who: 'Malak', t: 'Yes. Salma said that she felt much better. She said she could come to the zoo too!' }
                ] },
              { type: 'mcq', title: 'Check',
                question: '"I am happy," said Omar. → Omar said that he ___ happy.',
                options: [ 'is', 'was', 'were', 'be' ], answer: 1,
                explain: 'am → was in reported speech.' },
              { type: 'match', title: 'Direct to reported',
                pairs: [
                  { a: '"I can draw," said Hana.', b: 'Hana said she could draw.' },
                  { a: '"We are late," they said.', b: 'They said they were late.' },
                  { a: '"I will help," said Ali.', b: 'Ali said he would help.' },
                  { a: '"I like cats," said Mona.', b: 'Mona said she liked cats.' }
                ] },
              { type: 'blanks', title: 'Complete the reported speech',
                sentence: '"I play the piano," said Laila. → Laila said that she [[played]] the piano.\n"It is cold," said Dad. → Dad said that it [[was]] cold.\n"We will win," said the team. → The team said that they [[would]] win.\n"I can’t come," said Sami. → Sami said that he [[couldn’t|couldnt|could not]] come.',
                bank: [ 'played', 'was', 'would', 'couldn’t' ],
                explain: 'play → played; is → was; will → would; can’t → couldn’t.' },
              { type: 'spot', title: 'Find the mistake',
                passage: 'Yesterday, my brother said that he is very tired.',
                question: 'Which word is wrong?',
                options: [ 'Yesterday', 'said', 'is', 'tired' ], answer: 2,
                explain: 'Move the tense back: he was very tired.' },
              { type: 'order', title: 'Build the sentence',
                items: [ 'The principal', 'said', 'that', 'the school', 'would close', 'the next day.' ],
                explain: '"The school will close tomorrow." → The principal said that the school would close the next day.' },
              { type: 'speak', title: 'Your turn: report it',
                prompt: 'Report these sentences: 1) "I love football," said Karim. 2) "We are going to the beach," said my parents. 3) "I can help you," said my teacher.',
                model: 'Karim said that he loved football. My parents said that they were going to the beach. My teacher said that she could help me.',
                audio: SND('u3l5-speak'), seconds: 35,
                checklist: [ 'Use said that', 'Move the tense back', 'Change the pronouns' ] }
            ],
            recap: [
              'Reported speech tells what someone said, without " ".',
              'Move the tense back: is → was, like → liked, can → could, will → would.',
              'Change pronouns and time words: I → he / she, tomorrow → the next day.'
            ]
          },
          {
            id: 'u3l6', no: '6',
            title: { en: 'Literature corner: The Broken Bridge', ar: 'ركن الأدب: الجسر المكسور' },
            minutes: 18, ready: true,
            objectives: [
              'Listen to and read a story about a village bridge',
              'Understand the problem and how people solved it',
              'Use the words bridge, stream, steep, collapse, repair and journey'
            ],
            vocab: [ { en: 'bridge', ar: 'جسر / كوبري' }, { en: 'stream', ar: 'نهر صغير / جدول' }, { en: 'steep', ar: 'شديد الانحدار' }, { en: 'collapse', ar: 'ينهار' }, { en: 'repair', ar: 'يصلح' }, { en: 'storm', ar: 'عاصفة' } ],
            slides: [
              { type: 'cards', title: 'New words: the story',
                cards: [
                  card('bridge', 'it goes over a river or a road so you can cross it', 'جسر / كوبري', '1F309', 'We walked across the bridge to the other side.'),
                  card('stream', 'a small river', 'نهر صغير / جدول', '1F30A', 'Fish swim in the cold stream.'),
                  card('steep', 'going up or down very sharply; difficult to climb', 'شديد الانحدار', '26F0', 'The path up the hill is very steep.'),
                  card('collapse', 'fall down suddenly', 'ينهار', '1F4A5', 'The old wall collapsed in the storm.'),
                  card('repair', 'fix something that is broken', 'يصلح', '1F528', 'The builders repaired the roof.'),
                  card('storm', 'very bad weather with strong wind and rain', 'عاصفة', '26C8', 'There was a storm last night.')
                ] },
              { type: 'audio', title: 'Listen: "The Broken Bridge" (part 1)',
                text: 'Rania and her brother Tamer live in a small village in the mountains.',
                src: SND('u3l6-story'), image: OM('1F309'),
                listenFor: [ 'Why the bridge was important', 'What happened in the storm', 'Who repaired the bridge' ],
                transcript: [
                  { who: 'Narrator', t: 'Rania and Tamer lived in a wooden chalet in a mountain village. Every morning, they walked to school across an old wooden bridge over a fast stream. The walk took only ten minutes.' },
                  { who: 'Narrator', t: 'One night, there was a terrible storm. Rania lay awake and listened to the wind. Then she heard a loud crash.' },
                  { who: 'Narrator', t: 'In the morning, the children ran to the stream. The bridge had collapsed! Now the only way to school was a steep path over the hill. The journey took more than an hour.' },
                  { who: 'Tamer', t: 'We can’t walk up that hill every day. What can we do?' },
                ] },
              { type: 'audio', title: 'Listen: "The Broken Bridge" (part 2)',
                text: 'Listen to the next part.',
                src: SND('u3l6-story-2'), image: 'media/connect/pics/om-1f309.svg',
                transcript: [
                  { who: 'Narrator', t: 'Rania had an idea. Their grandfather was a builder before he stopped working. "Grandpa, can you help us build a new bridge?" she asked.' },
                  { who: 'Narrator', t: 'Grandpa drew a plan. On Friday, everyone in the village came to help. The men cut wood, the women carried rope, and the children collected stones. They worked hard, but they were careful not to harm the trees by the stream.' },
                  { who: 'Narrator', t: 'By Saturday evening, there was a new, strong bridge. Everyone clapped. "Well done!" said Grandpa. "Together, we can repair anything."' }
                ] },
              { type: 'mcq', title: 'Check',
                question: 'What happened to the bridge?',
                options: [ 'The river carried it away in summer.', 'It collapsed in a storm.', 'Builders took it down.', 'It caught fire.' ], answer: 1,
                explain: 'There was a storm at night, and the bridge collapsed.' },
              { type: 'order', title: 'Put the story in order',
                items: [ 'The children walked to school across the bridge.', 'There was a storm, and Rania heard a crash.', 'The bridge collapsed.', 'Grandpa drew a plan.', 'The village built a new bridge together.' ] },
              { type: 'truefalse', title: 'True or false?',
                statements: [
                  { s: 'The walk to school across the bridge took ten minutes.', answer: true },
                  { s: 'The path over the hill was easy and short.', answer: false, explain: 'It was steep, and the journey took more than an hour.' },
                  { s: 'Only Grandpa built the new bridge.', answer: false, explain: 'Everyone in the village helped.' },
                  { s: 'The villagers were careful with the trees.', answer: true }
                ] },
              { type: 'blanks', title: 'Complete the sentences',
                sentence: 'The children crossed a [[stream]] on their way to school.\nThe bridge [[collapsed]] in the storm.\nThe path over the hill was very [[steep]].\nThe villagers worked together to [[repair]] the bridge.',
                bank: [ 'stream', 'collapsed', 'steep', 'repair' ],
                explain: 'stream, collapsed, steep, repair.' },
              { type: 'reveal', title: 'What does the story teach us?',
                cards: [
                  { h: 'Teamwork', t: 'One person can’t build a bridge, but a village can.' },
                  { h: 'Respect for nature', t: 'The villagers did not harm the trees by the stream.' },
                  { h: 'Asking for help', t: 'Rania asked her grandfather, who knew about building.' }
                ] },
              { type: 'speak', title: 'Your turn: retell the story',
                prompt: 'Retell the story in five sentences. Use the past simple.',
                model: 'Rania and Tamer crossed a bridge to go to school. One night, there was a storm, and the bridge collapsed. The path over the hill was steep and long. Their grandfather drew a plan for a new bridge. The whole village worked together and repaired it.',
                audio: SND('u3l6-speak'), seconds: 50,
                checklist: [ 'Beginning, problem and ending', 'Past simple verbs', 'Two new words' ] }
            ],
            recap: [
              'The bridge collapsed in a storm, and the journey to school became long.',
              'The whole village worked together to build a new bridge.',
              'Message: teamwork, and respect for nature.'
            ]
          },
          {
            id: 'u3l7', no: '7',
            title: { en: 'Writing an opinion', ar: 'كتابة رأي' },
            minutes: 17, ready: true,
            objectives: [
              'Read an opinion text: "Are school trips important?"',
              'Use linking words: first of all, in addition, for example, to sum up',
              'Give your opinion with reasons'
            ],
            vocab: [ { en: 'in my opinion', ar: 'في رأيي' }, { en: 'first of all', ar: 'أولًا' }, { en: 'in addition', ar: 'بالإضافة إلى ذلك' }, { en: 'for example', ar: 'على سبيل المثال' }, { en: 'to sum up', ar: 'خلاصة القول' } ],
            slides: [
              { type: 'cards', title: 'Words to link your ideas',
                cards: [
                  card('in my opinion', 'what I think', 'في رأيي', '1F4AD', 'In my opinion, school trips are very important.'),
                  card('first of all', 'the first point', 'أولًا', '0031-FE0F-20E3', 'First of all, we learn new things.'),
                  card('in addition', 'and also; one more point', 'بالإضافة إلى ذلك', '2795', 'In addition, trips are fun.'),
                  card('for example', 'here is one example', 'على سبيل المثال', '1F449', 'For example, we saw real mummies at the museum.'),
                  card('to sum up', 'to finish; in short', 'خلاصة القول', '1F3C1', 'To sum up, every school should have trips.')
                ] },
              { type: 'audio', title: 'Read and listen: an opinion text',
                text: 'Read Omar’s text for the school magazine.',
                src: SND('u3l7-text'), image: OM('1F68C'),
                transcript: [
                  { who: 'Title', t: 'Are school trips important?' },
                  { who: '1', t: 'In my opinion, school trips are a very important part of our education.' },
                  { who: '2', t: 'First of all, we can learn a lot by visiting new places. For example, last year we visited the Egyptian Museum. We saw real mummies, and history became real for us.' },
                  { who: '3', t: 'In addition, school trips are exciting experiences. We spend time with our friends and teachers outside the classroom, and we get to know them better.' },
                  { who: '4', t: 'Some people think trips are a waste of time, but after a trip we often do a project about what we saw. We learn while we have fun.' },
                  { who: '5', t: 'To sum up, I believe every school should take students on at least two trips a year.' }
                ] },
              { type: 'mcq', title: 'Check your reading',
                question: 'What is Omar’s opinion?',
                options: [ 'School trips are a waste of time.', 'School trips are very important.', 'Museums are boring.', 'Students should stay in class.' ], answer: 1,
                explain: 'Omar says: "In my opinion, school trips are a very important part of our education."' },
              { type: 'order', title: 'The parts of an opinion text',
                text: 'Put the parts in the right order.',
                items: [ 'Your opinion (In my opinion, ...)', 'Reason 1 (First of all, ...)', 'An example (For example, ...)', 'Reason 2 (In addition, ...)', 'Conclusion (To sum up, ...)' ] },
              { type: 'sort', title: 'For or against?',
                text: 'Are these reasons for school trips or against them?',
                groups: [ 'For school trips', 'Against school trips' ],
                items: [ { t: 'We learn by seeing real things.', g: 0 }, { t: 'We make better friends.', g: 0 }, { t: 'Trips are exciting.', g: 0 }, { t: 'Trips can cost a lot of money.', g: 1 }, { t: 'We miss lessons in class.', g: 1 }, { t: 'The bus journey can be long.', g: 1 } ] },
              { type: 'blanks', title: 'Complete the text',
                sentence: '[[In my opinion]], homework is useful.\n[[First of all]], it helps us remember the lesson.\n[[In addition]], it teaches us to work alone.\n[[For example]], I practise my spelling every evening.\n[[To sum up]], homework is important, but it shouldn’t be too long.',
                bank: [ 'In my opinion', 'First of all', 'In addition', 'For example', 'To sum up' ],
                explain: 'Opinion → first reason → second reason → example → conclusion.' },
              { type: 'speak', title: 'Your turn: give your opinion',
                prompt: 'Should students wear a school uniform? Give your opinion, two reasons and a conclusion.',
                model: 'In my opinion, students should wear a school uniform. First of all, everyone looks the same, so nobody feels bad about their clothes. In addition, we don’t need to choose clothes every morning. To sum up, I think uniforms are a good idea.',
                audio: SND('u3l7-speak'), seconds: 50,
                checklist: [ 'Say your opinion', 'Two reasons with first of all and in addition', 'A conclusion with to sum up' ] }
            ],
            recap: [
              'An opinion text: opinion, reasons, examples, conclusion.',
              'Linking words: first of all, in addition, for example, to sum up.',
              'Give reasons for your opinion, not only the opinion.'
            ]
          },
          {
            id: 'u3l8', no: '8',
            title: { en: 'Story: The Young Scribe', ar: 'قصة: الكاتب الصغير' },
            minutes: 18, ready: true,
            objectives: [
              'Listen to and read a story about ancient Egypt',
              'Learn what a scribe did',
              'Use the words scribe, papyrus, palace, court, herbs and school trip'
            ],
            vocab: [ { en: 'scribe', ar: 'كاتب (في مصر القديمة)' }, { en: 'papyrus', ar: 'ورق البردي' }, { en: 'palace', ar: 'قصر' }, { en: 'pharaoh', ar: 'فرعون' }, { en: 'herbs', ar: 'أعشاب' }, { en: 'school trip', ar: 'رحلة مدرسية' } ],
            slides: [
              { type: 'cards', title: 'New words: ancient Egypt',
                cards: [
                  card('scribe', 'a person who wrote things down in ancient Egypt', 'كاتب (في مصر القديمة)', '1F4DC', 'The scribe wrote the king’s letters.'),
                  card('papyrus', 'a kind of paper made from a plant that grows by the Nile', 'ورق البردي', '1F33E', 'Ancient Egyptians wrote on papyrus.'),
                  card('palace', 'a very big house where a king or queen lives', 'قصر', '1F3F0', 'The pharaoh lived in a beautiful palace.'),
                  card('pharaoh', 'a king of ancient Egypt', 'فرعون', '1F451', 'The pharaoh made important decisions.'),
                  card('herbs', 'plants that people use in food or medicine', 'أعشاب', '1F33F', 'Mint and thyme are herbs.'),
                  card('school trip', 'a visit to a place with your class', 'رحلة مدرسية', '1F68C', 'Our school trip was to the museum.')
                ] },
              { type: 'audio', title: 'Listen: "The Young Scribe" (part 1)',
                text: 'Nour’s class goes on a school trip to the museum.',
                src: SND('u3l8-story'), image: OM('1F4DC'),
                listenFor: [ 'What Nour saw at the museum', 'What happened in her dream', 'What the teacher told her' ],
                transcript: [
                  { who: 'Narrator', t: 'Nour’s class went on a school trip to the Egyptian Museum. In one room, Nour saw a stone statue of a man. He sat with his legs crossed and a roll of papyrus on his knees.' },
                  { who: 'Ms Dina', t: 'This man was a scribe. Scribes wrote down everything that happened at the pharaoh’s court.' },
                  { who: 'Narrator', t: 'Nour was tired, so she sat on a bench. She closed her eyes for a moment, and suddenly she was in a different place: a school by the Nile, more than three thousand years ago!' },
                ] },
              { type: 'audio', title: 'Listen: "The Young Scribe" (part 2)',
                text: 'Listen to the next part.',
                src: SND('u3l8-story-2'), image: 'media/connect/pics/om-1f4dc.svg',
                transcript: [
                  { who: 'Narrator', t: 'A boy gave her a reed pen and a small pot of black ink. "Practise your signs," he said. "If we work hard, we will work in the palace one day."' },
                  { who: 'Narrator', t: 'Then an old scribe came in. "The palace doctor needs a list of herbs for medicine," he said. "Who can write it?" Nour wrote the signs slowly and carefully on the papyrus.' },
                  { who: 'Narrator', t: '"Excellent!" said the old scribe. Then she heard another voice: "Nour! Wake up! The bus is leaving!"' },
                  { who: 'Narrator', t: 'On the bus, Nour told Ms Dina about her dream. Ms Dina smiled. "Real scribes went to school for many years to learn hundreds of signs. Maybe you will be a writer too!"' }
                ] },
              { type: 'mcq', title: 'Check',
                question: 'What did the statue in the museum show?',
                options: [ 'A pharaoh on a horse', 'A scribe with papyrus on his knees', 'A doctor with herbs', 'A boy with a pen' ], answer: 1,
                explain: 'It was a statue of a scribe with a roll of papyrus on his knees.' },
              { type: 'order', title: 'Put the story in order',
                items: [ 'The class visited the Egyptian Museum.', 'Nour saw a statue of a scribe.', 'She fell asleep on a bench.', 'In her dream, she wrote a list of herbs.', 'She told Ms Dina about her dream on the bus.' ] },
              { type: 'truefalse', title: 'True or false?',
                statements: [
                  { s: 'In her dream, Nour was in a school by the Nile.', answer: true },
                  { s: 'She wrote with a pencil on paper.', answer: false, explain: 'She wrote with a reed pen and ink on papyrus.' },
                  { s: 'The palace doctor needed a list of herbs.', answer: true },
                  { s: 'Real scribes learned to write in a few days.', answer: false, explain: 'They went to school for many years.' }
                ] },
              { type: 'match', title: 'Match the word to its meaning',
                pairs: [
                  { a: 'scribe', b: 'a person who wrote things in ancient Egypt' },
                  { a: 'papyrus', b: 'paper made from a plant' },
                  { a: 'palace', b: 'a king’s big house' },
                  { a: 'herbs', b: 'plants used in food or medicine' }
                ] },
              { type: 'blanks', title: 'Complete the sentences',
                sentence: 'A [[scribe]] wrote down what happened at the pharaoh’s court.\nAncient Egyptians made [[papyrus]] from a plant.\nThe doctor used [[herbs]] to make medicine.\nOur class went on a [[school trip]] to the museum.',
                bank: [ 'scribe', 'papyrus', 'herbs', 'school trip' ],
                explain: 'scribe, papyrus, herbs, school trip.' },
              { type: 'speak', title: 'Your turn: a trip to the past',
                prompt: 'Imagine you wake up in ancient Egypt. What do you see? What job would you like to do?',
                model: 'I wake up next to the Nile. I see boats, farmers and a big temple. I would like to be a scribe, because I love writing. I would write stories about the pharaoh’s palace.',
                audio: SND('u3l8-speak'), seconds: 40,
                checklist: [ 'Say what you see', 'Choose a job', 'Give a reason' ] }
            ],
            recap: [
              'Scribes wrote on papyrus with reed pens and ink.',
              'They wrote down what happened at the pharaoh’s court.',
              'Real scribes went to school for many years.'
            ]
          }
        ],
        quiz: [
          { type: 'mcq', q: 'A school where students live and sleep is a...', options: [ 'boarding school', 'nomadic school', 'boat school', 'kindergarten' ], answer: 0, explain: 'Students live at a boarding school and go home in the holidays.', lesson: 'u3l1' },
          { type: 'mcq', q: 'Some nomadic children travel over the snow on a...', options: [ 'boat', 'sled', 'bike', 'bus' ], answer: 1, explain: 'A sled moves over snow.', lesson: 'u3l1' },
          { type: 'mcq', q: 'Choose the correct sentence.', options: [ 'I go always to school by bus.', 'I always go to school by bus.', 'Always I go to school by bus.', 'I go to always school by bus.' ], answer: 1, explain: 'The adverb goes before the main verb.', lesson: 'u3l2' },
          { type: 'truefalse', q: '"rarely" means almost never.', answer: true, explain: 'rarely = not often at all.', lesson: 'u3l2' },
          { type: 'mcq', q: 'The person in charge of a school is the...', options: [ 'principal', 'scribe', 'florist', 'pilot' ], answer: 0, explain: 'The principal is in charge of a school.', lesson: 'u3l3' },
          { type: 'mcq', q: 'Music makes ___ relaxed.', options: [ 'I', 'me', 'my', 'mine' ], answer: 1, explain: 'After a verb, use the object pronoun me.', lesson: 'u3l4' },
          { type: 'input', q: 'Panels that make electricity from the sun are ___ panels.', answer: 'solar', accept: [ 'solar' ], explain: 'Solar panels use sunlight.', lesson: 'u3l4' },
          { type: 'mcq', q: '"I can swim," said Mona. → Mona said she ___ swim.', options: [ 'can', 'could', 'will', 'would' ], answer: 1, explain: 'can → could.', lesson: 'u3l5' },
          { type: 'mcq', q: 'In "The Broken Bridge", who drew the plan for the new bridge?', options: [ 'Rania', 'Tamer', 'Grandpa', 'The teacher' ], answer: 2, explain: 'Grandpa, who was a builder, drew the plan.', lesson: 'u3l6' },
          { type: 'mcq', q: 'Which phrase do we use to finish an opinion text?', options: [ 'First of all', 'In addition', 'For example', 'To sum up' ], answer: 3, explain: 'To sum up starts the conclusion.', lesson: 'u3l7' },
          { type: 'truefalse', q: 'Scribes in ancient Egypt wrote on papyrus.', answer: true, explain: 'Papyrus was made from a plant by the Nile.', lesson: 'u3l8' }
        ]
      }
      ,

      /* ================================================================== UNIT 4 */
      {
        id: 'u4', no: 4, theme: 2,
        title: { en: 'We can make a difference!', ar: 'يمكننا إحداث فرق!' },
        summary: { en: 'Describe yourself and your friends, read about people who make a difference, and use reported questions, noun suffixes and superlatives.', ar: 'تصف نفسك وأصدقاءك، وتقرأ عن أشخاص يُحدثون فرقًا، وتستخدم الأسئلة في الكلام غير المباشر ولواحق الأسماء وصيغة التفضيل.' },
        image: OM('1F91D'),
        lessons: [
          {
            id: 'u4l1', no: '1',
            title: { en: 'Why we’re all special', ar: 'لماذا نحن جميعًا مميزون' },
            minutes: 15, ready: true,
            objectives: [
              'Describe how people look and what they can do',
              'Learn words about differences: glasses, braces, hearing aid, wheelchair, sign language',
              'Understand that everyone is special'
            ],
            vocab: [ { en: 'glasses', ar: 'نظارة' }, { en: 'braces', ar: 'تقويم الأسنان' }, { en: 'hearing aid', ar: 'سماعة الأذن' }, { en: 'wheelchair', ar: 'كرسي متحرك' }, { en: 'sign language', ar: 'لغة الإشارة' }, { en: 'lip-reading', ar: 'قراءة الشفاه' } ],
            slides: [
              { type: 'cards', title: 'New words: we are all different',
                cards: [
                  card('glasses', 'you wear them on your face to see better', 'نظارة', '1F453', 'Malak wears glasses to read.'),
                  card('braces', 'metal wires on your teeth to make them straight', 'تقويم الأسنان', '1F9B7', 'I wear braces, so I can’t eat chewing gum.'),
                  card('hearing aid', 'a small machine in your ear that helps you hear', 'سماعة الأذن', '1F9BB', 'My grandpa has a hearing aid.'),
                  card('wheelchair', 'a chair with wheels for people who can’t walk easily', 'كرسي متحرك', '1F9BD', 'Ali plays basketball in his wheelchair.'),
                  card('sign language', 'talking with your hands', 'لغة الإشارة', '1F91F', 'We learned to say "thank you" in sign language.'),
                  card('lip-reading', 'understanding words by watching someone’s mouth', 'قراءة الشفاه', '1F444', 'Seif is good at lip-reading.')
                ] },
              { type: 'audio', title: 'Listen: "All about me" day',
                text: 'Four classmates talk about themselves.',
                src: SND('u4l1-listen'), image: OM('1F9D1-200D-1F91D-200D-1F9D1'),
                listenFor: [ 'Who wears braces', 'How Seif communicates', 'What Ali is good at' ],
                transcript: [
                  { who: 'Malak', t: 'Hi! I’m Malak. I’ve got curly hair, and I wear glasses. I love reading, and I want to be a writer.' },
                  { who: 'Seif', t: 'I’m Seif. I have hearing difficulties, so I wear a hearing aid. I’m good at lip-reading, and I use sign language with my family. Please look at me when you speak!' },
                  { who: 'Jana', t: 'My name’s Jana. I’ve got straight black hair, and I wear braces on my teeth. They’re uncomfortable sometimes, but my smile will be great!' },
                  { who: 'Ali', t: 'I’m Ali. I use a wheelchair, and I’m really good at basketball. I’m in the school team. We are all different, and that is what makes us special.' }
                ] },
              { type: 'match', title: 'Who is it?',
                pairs: [
                  { a: 'Malak', b: 'wears glasses and loves reading' },
                  { a: 'Seif', b: 'is good at lip-reading' },
                  { a: 'Jana', b: 'wears braces' },
                  { a: 'Ali', b: 'plays basketball in a wheelchair' }
                ] },
              { type: 'truefalse', title: 'True or false?',
                statements: [
                  { s: 'Malak has straight hair.', answer: false, explain: 'She has curly hair. Jana has straight hair.' },
                  { s: 'Seif uses sign language with his family.', answer: true },
                  { s: 'Jana thinks her braces are always comfortable.', answer: false, explain: 'She says they are uncomfortable sometimes.' },
                  { s: 'Ali is in the school basketball team.', answer: true }
                ] },
              { type: 'concept', title: 'Describing people',
                icon: 'assets/icons/speech.svg',
                points: [
                  { h: 'Looks', t: 'She **has got** curly hair. He **wears** glasses.' },
                  { h: 'Helpers', t: 'He **uses** a wheelchair / a hearing aid.' },
                  { h: 'Abilities', t: 'She **is good at** lip-reading. He **can** play basketball.' },
                  { h: 'Be kind', t: 'Talk about people in a kind way. Don’t say "mean" things about how people look.' }
                ] },
              { type: 'sort', title: 'Looks or abilities?',
                groups: [ 'How someone looks', 'What someone can do' ],
                items: [ { t: 'She has got curly hair.', g: 0 }, { t: 'He wears glasses.', g: 0 }, { t: 'She has straight hair.', g: 0 }, { t: 'He is good at lip-reading.', g: 1 }, { t: 'She can use sign language.', g: 1 }, { t: 'He is good at basketball.', g: 1 } ] },
              { type: 'blanks', title: 'Complete the sentences',
                sentence: 'I can’t see the board without my [[glasses]].\nMy cousin can’t hear well, so she wears a [[hearing aid]].\nDeaf people often talk in [[sign language]].\nMy brother wears [[braces]] to make his teeth straight.',
                bank: [ 'glasses', 'hearing aid', 'sign language', 'braces' ],
                explain: 'glasses, hearing aid, sign language, braces.' },
              { type: 'speak', title: 'Your turn: all about you',
                prompt: 'Describe yourself and one friend. Say how you look and what you are good at.',
                model: 'I have got short black hair and brown eyes. I am good at drawing and swimming. My best friend Karim wears glasses. He is very good at math, and he is always kind to everyone.',
                audio: SND('u4l1-speak'), seconds: 45,
                checklist: [ 'How you look', 'What you are good at', 'Something kind about a friend' ] }
            ],
            recap: [
              'glasses, braces, hearing aid, wheelchair, sign language, lip-reading.',
              'Describe looks with have got / wear; abilities with be good at / can.',
              'We are all different, and that makes us special.'
            ]
          },
          {
            id: 'u4l2', no: '2',
            title: { en: 'Language: reported questions', ar: 'القواعد: الأسئلة في الكلام غير المباشر' },
            minutes: 16, ready: true,
            objectives: [
              'Report yes/no questions with asked if',
              'Report Wh- questions with asked + question word',
              'Use the right word order in reported questions'
            ],
            slides: [
              { type: 'concept', title: 'Reporting questions',
                icon: 'assets/icons/thinking.svg',
                points: [
                  { h: 'Yes / no questions', t: '"**Are** you hungry?" → She asked me **if** I **was** hungry.' },
                  { h: 'Wh- questions', t: '"**Where do** you live?" → He asked me **where** I **lived**.' },
                  { h: 'Word order', t: 'In a reported question, the subject comes before the verb, like a normal sentence.' },
                  { h: 'No do / does / did, no ?', t: '"What **do** you **like**?" → She asked what I **liked**.' }
                ],
                note: 'Move the tense back, like in reported speech: is → was, can → could, will → would.' },
              { type: 'table', title: 'Direct and reported questions',
                head: [ 'Question', 'Reported question' ],
                rows: [
                  [ '"Do you like music?"', 'He asked me **if I liked** music.' ],
                  [ '"Can you swim?"', 'She asked me **if I could** swim.' ],
                  [ '"What is your name?"', 'He asked me **what my name was**.' ],
                  [ '"Where does she live?"', 'They asked **where she lived**.' ],
                  [ '"When will you come?"', 'Mum asked **when I would** come.' ]
                ] },
              { type: 'audio', title: 'Listen: a new student',
                text: 'Hamza tells his dad about a new boy in his class.',
                src: SND('u4l2-listen'), image: OM('1F9D2'),
                listenFor: [ 'What Hamza asked the new boy', 'What the new boy asked Hamza' ],
                transcript: [
                  { who: 'Dad', t: 'So, is there a new student in your class?' },
                  { who: 'Hamza', t: 'Yes, his name is Peter. He’s from Kenya. I asked him if he spoke Arabic.' },
                  { who: 'Dad', t: 'And does he?' },
                  { who: 'Hamza', t: 'A little! Then I asked him what his favourite sport was. He said it was running.' },
                  { who: 'Dad', t: 'Did he ask you any questions?' },
                  { who: 'Hamza', t: 'Yes. He asked me where the library was, and he asked if I could help him with Arabic. I said yes, of course!' }
                ] },
              { type: 'mcq', title: 'Check',
                question: '"Do you like pizza?" she asked. → She asked me ___ .',
                options: [ 'if I liked pizza', 'do I like pizza', 'if did I like pizza', 'that I like pizza?' ], answer: 0,
                explain: 'Yes/no question → asked if + subject + verb (tense back).' },
              { type: 'order', title: 'Build the reported question',
                text: '"Where do you live?" asked the teacher.',
                items: [ 'The teacher', 'asked', 'me', 'where', 'I', 'lived.' ],
                explain: 'The teacher asked me where I lived. (subject before verb; no do)' },
              { type: 'blanks', title: 'Complete the reported questions',
                sentence: '"Are you tired?" → Mum asked me [[if]] I was tired.\n"What time is it?" → He asked what time it [[was]].\n"Can you help me?" → She asked if I [[could]] help her.\n"Where is the library?" → Peter asked [[where]] the library was.',
                bank: [ 'if', 'was', 'could', 'where' ],
                explain: 'asked if..., is → was, can → could, keep the question word.' },
              { type: 'spot', title: 'Find the mistake',
                audio: SND('u4l2-spot'),
                passage: 'My friend asked me where did I buy my bag.',
                question: 'Which part is wrong?',
                options: [ 'My friend', 'asked me', 'where did I buy', 'my bag' ], answer: 2,
                explain: 'No did in a reported question: My friend asked me where I bought my bag.' },
              { type: 'match', title: 'Match the question to the report',
                pairs: [
                  { a: '"Is it raining?"', b: 'She asked if it was raining.' },
                  { a: '"Where are you going?"', b: 'He asked where I was going.' },
                  { a: '"Will you come?"', b: 'They asked if I would come.' },
                  { a: '"What do you want?"', b: 'Dad asked what I wanted.' }
                ] },
              { type: 'speak', title: 'Your turn: report the questions',
                prompt: 'A new student asked you: "What is your name?", "Do you like this school?" and "Where is the canteen?" Report the three questions.',
                model: 'The new student asked me what my name was. Then she asked me if I liked this school. Finally, she asked me where the canteen was.',
                audio: SND('u4l2-speak'), seconds: 35,
                checklist: [ 'asked if for yes/no questions', 'Keep the question word', 'Subject before verb; tense back' ] }
            ],
            recap: [
              'Yes/no questions: asked if + subject + verb.',
              'Wh- questions: asked + where / what / when + subject + verb.',
              'No do, does, did and no question mark; move the tense back.'
            ]
          },
          {
            id: 'u4l3', no: '3',
            title: { en: 'Amazing David', ar: 'ديفيد المدهش' },
            minutes: 16, ready: true,
            objectives: [
              'Read a true story about a young inventor',
              'Use the words prosthetic arm, disability, movable, confident and kindness',
              'Talk about people who make a difference'
            ],
            vocab: [ { en: 'prosthetic arm', ar: 'ذراع اصطناعية' }, { en: 'disability', ar: 'إعاقة' }, { en: 'movable', ar: 'متحرك' }, { en: 'plastic bricks', ar: 'مكعبات بلاستيكية' }, { en: 'confident', ar: 'واثق' }, { en: 'kindness', ar: 'لطف' } ],
            slides: [
              { type: 'cards', title: 'New words: an amazing inventor',
                cards: [
                  card('prosthetic arm', 'an arm made by people for someone who lost an arm or was born without one', 'ذراع اصطناعية', '1F9BE', 'Doctors fitted him with a prosthetic arm.'),
                  card('disability', 'a condition that makes some things harder to do', 'إعاقة', '267F', 'A disability does not stop you from having big dreams.'),
                  card('movable', 'able to move', 'متحرك', '1F4AA', 'The arm has a movable elbow.'),
                  card('plastic bricks', 'small toy blocks that fit together', 'مكعبات بلاستيكية', '1F9F1', 'We built a castle from plastic bricks.'),
                  card('confident', 'sure that you can do something', 'واثق', '1F60E', 'After a lot of practice, she felt confident.'),
                  card('kindness', 'being kind and helpful to others', 'لطف', '1F49B', 'Thank you for your kindness.')
                ] },
              { type: 'concept', title: 'Read: the boy who built his own arm',
                text: 'This is a true story.',
                image: OM('1F9BE'),
                points: [
                  { h: 'A different start', t: 'David Aguilar was born in 1999 without the lower part of his right arm. At school, some children were unkind to him, and he felt sad.' },
                  { h: 'An idea', t: 'David loved building with plastic toy bricks. When he was nine, he built his first arm from them!' },
                  { h: 'A better arm', t: 'He kept trying. At eighteen, he built a stronger arm with a movable elbow and a hand that could pick things up.' },
                  { h: 'A big dream', t: 'Later, David studied engineering at university in Spain. He wants to help make low-cost prosthetic arms for people who need them.' }
                ],
                note: 'David’s story shows that problems can give us great ideas.' },
              { type: 'truefalse', title: 'Read and decide',
                statements: [
                  { s: 'David was born without part of his right arm.', answer: true },
                  { s: 'He built his first arm from metal.', answer: false, explain: 'He built it from plastic toy bricks.' },
                  { s: 'His later arm had a movable elbow.', answer: true },
                  { s: 'David wants to make prosthetic arms very expensive.', answer: false, explain: 'He wants to help make low-cost arms.' }
                ] },
              { type: 'audio', title: 'Listen: two friends talk about David',
                text: 'Laila and Karim read David’s story in class.',
                src: SND('u4l3-listen'), image: OM('1F4AC'),
                listenFor: [ 'What Laila liked about David', 'Who Karim thinks is amazing' ],
                transcript: [
                  { who: 'Laila', t: 'Did you read the story about David? He’s amazing!' },
                  { who: 'Karim', t: 'Yes! I can’t believe he made an arm from toy bricks.' },
                  { who: 'Laila', t: 'What I like most is that he didn’t give up. Some children were unkind, but he became confident.' },
                  { who: 'Karim', t: 'I know someone amazing too. My aunt is a nurse. She works at night in a children’s hospital.' },
                  { who: 'Laila', t: 'That’s great. People like her make a real difference.' },
                  { who: 'Karim', t: 'Yes. You don’t need to be famous to be amazing. Kindness is enough!' }
                ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'What does Laila like most about David?',
                options: [ 'He is famous.', 'He didn’t give up.', 'He has lots of toys.', 'He is a nurse.' ], answer: 1,
                explain: 'Laila says: "What I like most is that he didn’t give up."' },
              { type: 'blanks', title: 'Complete the sentences',
                sentence: 'David built a [[prosthetic arm]] from toy bricks.\nIts elbow is [[movable]], so it can bend.\nAfter years of practice, David felt [[confident]].\nKarim’s aunt shows [[kindness]] to sick children.',
                bank: [ 'prosthetic arm', 'movable', 'confident', 'kindness' ],
                explain: 'prosthetic arm, movable, confident, kindness.' },
              { type: 'speak', title: 'Your turn: someone amazing',
                prompt: 'Who do you think is amazing? It can be someone famous or someone you know. Say what they do and why.',
                model: 'I think my grandmother is amazing. She is seventy, but she teaches children in our street to read. She never gets angry, and she always has time for us. She makes a real difference.',
                audio: SND('u4l3-speak'), seconds: 45,
                checklist: [ 'Name the person', 'Say what they do', 'Say why they make a difference' ] }
            ],
            recap: [
              'David Aguilar built prosthetic arms from plastic toy bricks.',
              'His arm had a movable elbow and a hand that could pick things up.',
              'You don’t need to be famous to make a difference.'
            ]
          },
          {
            id: 'u4l4', no: '4',
            title: { en: 'Can I work with you?', ar: 'هل يمكنني العمل معك؟' },
            minutes: 16, ready: true,
            objectives: [
              'Listen to students planning a group project',
              'Ask to join a group and say what you are good at',
              'Make nouns from verbs with -ion'
            ],
            vocab: [ { en: 'poster', ar: 'ملصق' }, { en: 'research', ar: 'يبحث' }, { en: 'animation', ar: 'رسوم متحركة' }, { en: 'get into groups', ar: 'ينقسم إلى مجموعات' }, { en: 'find out', ar: 'يكتشف' } ],
            slides: [
              { type: 'cards', title: 'New words: group work',
                cards: [
                  card('poster', 'a big picture with information, on a wall', 'ملصق', '1F5BC', 'Our poster is about animals of the Red Sea.'),
                  card('research', 'look for information in books or on the internet', 'يبحث', '1F50D', 'We researched information about dolphins.'),
                  card('animation', 'moving pictures made on a computer', 'رسوم متحركة', '1F3AC', 'Rami makes great animations.'),
                  card('get into groups', 'make small teams', 'ينقسم إلى مجموعات', '1F465', 'Please get into groups of four.'),
                  card('find out', 'learn new information', 'يكتشف', '1F4A1', 'We found out that sharks are fish.')
                ] },
              { type: 'audio', title: 'Listen: planning a poster',
                text: 'Ms Hana’s class is making posters about the Red Sea.',
                src: SND('u4l4-listen'), image: OM('1F420'),
                listenFor: [ 'What each student is good at', 'What job Rami gets' ],
                transcript: [
                  { who: 'Ms Hana', t: 'OK, everyone, get into groups of four. Each group will make a poster about animals of the Red Sea.' },
                  { who: 'Rami', t: 'Hi, Mai. Can I work with you?' },
                  { who: 'Mai', t: 'Of course! What are you good at?' },
                  { who: 'Rami', t: 'I’m good at making animations on the computer. I can make a short animation of a turtle swimming.' },
                  { who: 'Mai', t: 'Great! I’m good at drawing, so I’ll draw the coral reef. Nada is good at researching information.' },
                  { who: 'Nada', t: 'Yes, I’ll find out facts about the animals. And Adham can write the information neatly.' },
                  { who: 'Adham', t: 'OK! Good communication is important, so let’s meet every Monday.' }
                ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'What is Rami good at?',
                options: [ 'Drawing', 'Researching information', 'Making animations', 'Writing neatly' ], answer: 2,
                explain: 'Rami says: "I’m good at making animations on the computer."' },
              { type: 'concept', title: 'Verb + -ion = noun',
                icon: 'assets/icons/abc.svg',
                points: [
                  { h: 'Just add -ion', t: 'act → action, invent → invention, collect → collection' },
                  { h: 'Drop the e', t: 'decorate → decoration, create → creation, communicate → communication' },
                  { h: 'Other changes', t: 'invite → invitation, explain → explanation, decide → decision' }
                ],
                note: 'Example: We **decorated** the class. The **decorations** were beautiful.' },
              { type: 'match', title: 'Make the noun',
                pairs: [
                  { a: 'invent', b: 'invention' },
                  { a: 'decorate', b: 'decoration' },
                  { a: 'invite', b: 'invitation' },
                  { a: 'decide', b: 'decision' },
                  { a: 'communicate', b: 'communication' }
                ] },
              { type: 'blanks', title: 'Complete with a noun',
                text: 'Make a noun from the word in brackets.',
                sentence: 'The light bulb was a great [[invention]]. (invent)\nThanks for the [[invitation]] to your party. (invite)\nWe need good [[communication]] in our team. (communicate)\nThe teacher gave a clear [[explanation]]. (explain)',
                explain: 'invention, invitation, communication, explanation.' },
              { type: 'speak', title: 'Your turn: join a group',
                prompt: 'Your class is making a poster. Ask to join a group, and say what you are good at and what you will do.',
                model: 'Hi! Can I work with you? I’m good at writing, and my spelling is very good. I can write the information on the poster. I can also find out facts on the internet.',
                audio: SND('u4l4-speak'), seconds: 35,
                checklist: [ 'Can I work with you?', 'I’m good at + -ing', 'Say what you will do' ] }
            ],
            recap: [
              'Ask: Can I work with you? Say: I’m good at + verb-ing.',
              'Verb + -ion = noun: invent → invention, decorate → decoration.',
              'Some change more: invite → invitation, decide → decision.'
            ]
          },
          {
            id: 'u4l5', no: '5',
            title: { en: 'Language: superlative adjectives', ar: 'القواعد: صيغة التفضيل العليا' },
            minutes: 15, ready: true,
            objectives: [
              'Make superlatives with -est and most',
              'Use the irregular superlatives best, worst and farthest',
              'Compare three or more things'
            ],
            slides: [
              { type: 'table', title: 'How to make superlatives',
                text: 'We use the superlative to compare one thing with all the others in a group.',
                head: [ 'Adjective', 'Rule', 'Superlative' ],
                rows: [
                  [ 'tall, fast', '+ est', 'the tallest, the fastest' ],
                  [ 'large, nice', 'ends in e: + st', 'the largest, the nicest' ],
                  [ 'big, hot', 'double the last letter + est', 'the biggest, the hottest' ],
                  [ 'happy, easy', 'y → iest', 'the happiest, the easiest' ],
                  [ 'beautiful, famous', 'long words: the most', 'the most beautiful, the most famous' ],
                  [ 'good, bad, far', 'irregular', 'the best, the worst, the farthest' ]
                ],
                note: 'Always use **the** before a superlative: the longest river.' },
              { type: 'audio', title: 'Listen: the animal record quiz',
                text: 'Listen to a quiz show about animal records.',
                src: SND('u4l5-listen'), image: OM('1F406'),
                listenFor: [ 'The fastest land animal', 'The largest animal', 'The tallest animal' ],
                transcript: [
                  { who: 'Presenter', t: 'Welcome to the animal record quiz! First question: what is the fastest animal on land?' },
                  { who: 'Mona', t: 'The cheetah! It can run faster than a car in the city.' },
                  { who: 'Presenter', t: 'Correct! Next: what is the largest animal in the world?' },
                  { who: 'Omar', t: 'The elephant?' },
                  { who: 'Presenter', t: 'No, sorry. The elephant is the largest animal on land, but the blue whale is the largest animal of all.' },
                  { who: 'Presenter', t: 'Last question: what is the tallest animal?' },
                  { who: 'Mona', t: 'The giraffe!' },
                  { who: 'Presenter', t: 'Right! Mona is the winner. She is the best player today!' }
                ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'What is the largest animal in the world?',
                options: [ 'The elephant', 'The giraffe', 'The blue whale', 'The cheetah' ], answer: 2,
                explain: 'The blue whale is the largest animal of all.' },
              { type: 'chart', title: 'The longest rivers',
                text: 'These are lengths that books often give for three very long rivers.',
                kind: 'bar',
                labels: [ 'Nile', 'Amazon', 'Yangtze' ],
                values: [ 6650, 6400, 6300 ],
                axis: 'Length in km (about)',
                note: 'The Nile is usually called the longest river in the world.' },
              { type: 'blanks', title: 'Write the superlative',
                sentence: 'The Nile is [[the longest]] river in the world. (long)\nThis is [[the most beautiful]] garden in our city. (beautiful)\nJuly is [[the hottest]] month of the year here. (hot)\nToday is [[the happiest]] day of my life! (happy)\nMy mum makes [[the best]] cakes. (good)',
                explain: 'the longest, the most beautiful, the hottest (double t), the happiest (y → iest), the best.' },
              { type: 'sort', title: '-est or most?',
                groups: [ '-est', 'the most ...' ],
                items: [ { t: 'small', g: 0 }, { t: 'fast', g: 0 }, { t: 'easy', g: 0 }, { t: 'big', g: 0 }, { t: 'interesting', g: 1 }, { t: 'beautiful', g: 1 }, { t: 'important', g: 1 }, { t: 'dangerous', g: 1 } ],
                explain: 'Short adjectives take -est; long adjectives take the most.' },
              { type: 'spot', title: 'Find the mistake',
                audio: SND('u4l5-spot'),
                passage: 'Ali is the most tall boy in our class.',
                question: 'Which part is wrong?',
                options: [ 'Ali is', 'the most tall', 'boy', 'in our class' ], answer: 1,
                explain: 'tall is short: the tallest.' },
              { type: 'speak', title: 'Your turn: your records',
                prompt: 'Talk about your family or class. Who is the tallest, the funniest and the best at sports?',
                model: 'In my family, my dad is the tallest. My little brother is the funniest; he always makes us laugh. My sister is the best at sports. I think I am the most hard-working!',
                audio: SND('u4l5-speak'), seconds: 40,
                checklist: [ 'Three superlatives', 'One with most', 'Use the before each superlative' ] }
            ],
            recap: [
              'Short adjectives: the + adjective + est (the tallest, the biggest, the happiest).',
              'Long adjectives: the most + adjective (the most beautiful).',
              'Irregular: good → the best, bad → the worst, far → the farthest.'
            ]
          },
          {
            id: 'u4l6', no: '6',
            title: { en: 'Literature corner: Heroes in the Sky (a play)', ar: 'ركن الأدب: أبطال السماء (مسرحية)' },
            minutes: 18, ready: true,
            objectives: [
              'Listen to and read a short play based on a true event',
              'Understand characters, scenes and stage directions',
              'Use the words flock, engine, co-pilot, air traffic control, hero and rescue'
            ],
            vocab: [ { en: 'flock', ar: 'سرب' }, { en: 'engine', ar: 'محرك' }, { en: 'co-pilot', ar: 'مساعد الطيار' }, { en: 'air traffic control', ar: 'مراقبة الحركة الجوية' }, { en: 'hero', ar: 'بطل' }, { en: 'rescue', ar: 'ينقذ' } ],
            slides: [
              { type: 'cards', title: 'New words: in the sky',
                cards: [
                  card('flock', 'a group of birds', 'سرب', '1F426', 'A flock of birds flew over the river.'),
                  card('engine', 'the machine that makes a plane or a car move', 'محرك', '2699', 'The plane has two engines.'),
                  card('co-pilot', 'the second pilot, who helps the captain', 'مساعد الطيار', '1F9D1-200D-2708-FE0F', 'The co-pilot checked the map.'),
                  card('air traffic control', 'people on the ground who tell pilots where to fly', 'مراقبة الحركة الجوية', '1F4E1', 'The pilot spoke to air traffic control.'),
                  card('hero', 'a brave person who does something great', 'بطل', '1F9B8', 'Everyone called the captain a hero.'),
                  card('rescue', 'save someone from danger', 'ينقذ', '26F4', 'Boats came to rescue the passengers.')
                ] },
              { type: 'audio', title: 'Listen: the play "Heroes in the Sky" (part 1)',
                text: 'This short play is based on a true event from 15 January 2009, in New York.',
                src: SND('u4l6-play'), image: OM('2708'),
                listenFor: [ 'What hit the plane', 'Where the captain landed the plane', 'How many people were saved' ],
                transcript: [
                  { who: 'Narrator', t: 'Scene one. A cold afternoon in New York. A plane has just taken off. In the cockpit are Captain Sully and his co-pilot, Jeff.' },
                  { who: 'Jeff', t: 'Look! Birds! A big flock of birds!' },
                  { who: 'Narrator', t: '(A loud bang. The lights flicker.)' },
                  { who: 'Captain Sully', t: 'We hit the birds. Both engines have stopped! My aircraft.' },
                  { who: 'Jeff', t: 'Your aircraft, Captain.' },
                  { who: 'Air traffic control', t: 'Can you come back to the airport?' },
                  { who: 'Captain Sully', t: 'No. We are too low. We can’t make it. We’re going to land on the Hudson River.' },
                ] },
              { type: 'audio', title: 'Listen: the play "Heroes in the Sky" (part 2)',
                text: 'Listen to the next part.',
                src: SND('u4l6-play-2'), image: 'media/connect/pics/om-2708.svg',
                transcript: [
                  { who: 'Narrator', t: 'Scene two. With no engines, the plane flies like a glider. Captain Sully stays calm. He brings the plane down gently onto the cold river.' },
                  { who: 'Captain Sully', t: 'Everyone, out onto the wings! Quickly, but calmly!' },
                  { who: 'Narrator', t: 'Ferry boats rush to rescue the passengers. In the end, all 155 people on the plane are saved. People praise the crew and call them heroes. Captain Sully says, "We were doing our job, as a team."' }
                ] },
              { type: 'concept', title: 'How a play works',
                image: OM('1F3AD'),
                points: [
                  { h: 'Characters', t: 'The people in the play: Captain Sully, Jeff, air traffic control and a narrator.' },
                  { h: 'Scenes', t: 'A play is divided into scenes. A new scene can be a new place or time.' },
                  { h: 'Lines', t: 'Each character’s words come after their name. There are no " ".' },
                  { h: 'Stage directions', t: 'Words in brackets tell actors what happens: (A loud bang.)' }
                ] },
              { type: 'mcq', title: 'Check',
                question: 'Why did the engines stop?',
                options: [ 'The plane had no fuel.', 'The plane hit a flock of birds.', 'There was a storm.', 'The pilot switched them off.' ], answer: 1,
                explain: 'The plane hit a big flock of birds.' },
              { type: 'order', title: 'Put the events in order',
                items: [ 'The plane took off in New York.', 'It hit a flock of birds, and the engines stopped.', 'The captain decided to land on the river.', 'The plane landed gently on the Hudson River.', 'Boats rescued all the passengers.' ] },
              { type: 'truefalse', title: 'True or false?',
                statements: [
                  { s: 'The plane went back to the airport.', answer: false, explain: 'It was too low; it landed on the Hudson River.' },
                  { s: 'Captain Sully stayed calm.', answer: true },
                  { s: 'All 155 people on the plane were saved.', answer: true },
                  { s: 'Captain Sully said he did everything alone.', answer: false, explain: 'He said they were doing their job as a team.' }
                ] },
              { type: 'blanks', title: 'Complete the sentences',
                sentence: 'A [[flock]] of birds hit the plane.\nThe [[co-pilot]] helped the captain.\nThe pilot talked to [[air traffic control]].\nFerry boats came to [[rescue]] the passengers.',
                bank: [ 'flock', 'co-pilot', 'air traffic control', 'rescue' ],
                explain: 'flock, co-pilot, air traffic control, rescue.' },
              { type: 'speak', title: 'Your turn: act it out',
                prompt: 'Read Captain Sully’s lines. Speak calmly and clearly, like a real captain.',
                model: 'We hit the birds. Both engines have stopped! My aircraft. No. We are too low. We can’t make it. We’re going to land on the Hudson River. Everyone, out onto the wings! Quickly, but calmly!',
                audio: SND('u4l6-speak'), seconds: 35,
                checklist: [ 'Speak calmly', 'Stop at each full stop', 'Make your voice strong' ] }
            ],
            recap: [
              'A play has characters, scenes, lines and stage directions.',
              'In 2009, Captain Sully landed a plane on the Hudson River after birds hit the engines.',
              'All 155 people were rescued; the crew worked as a team.'
            ]
          },
          {
            id: 'u4l7', no: '7',
            title: { en: 'Writing a personal profile', ar: 'كتابة ملف شخصي' },
            minutes: 16, ready: true,
            objectives: [
              'Read a personal profile',
              'Use the expressions keen on, be into, on the weekend and would like to be',
              'Write and say a profile of yourself or a friend'
            ],
            vocab: [ { en: 'hobbies', ar: 'هوايات' }, { en: 'keen on', ar: 'مهتم بـ / شغوف بـ' }, { en: 'be into', ar: 'يحب / مهتم بـ' }, { en: 'countryside', ar: 'الريف' }, { en: 'dream job', ar: 'وظيفة الأحلام' } ],
            slides: [
              { type: 'cards', title: 'Words for a profile',
                cards: [
                  card('hobbies', 'things you like doing in your free time', 'هوايات', '1F3A8', 'My hobbies are drawing and swimming.'),
                  card('keen on', 'liking something very much', 'مهتم بـ / شغوف بـ', '1F60D', 'Farida is keen on walking.'),
                  card('be into', 'like something and be interested in it', 'يحب / مهتم بـ', '1F44D', 'I’m into photography.'),
                  card('countryside', 'land with fields and farms, outside towns', 'الريف', '1F33E', 'We go to the countryside on the weekend.'),
                  card('dream job', 'the job you would love to do one day', 'وظيفة الأحلام', '1F3AF', 'My dream job is to be a vet.')
                ] },
              { type: 'audio', title: 'Read and listen: a personal profile',
                text: 'Read Farida’s profile for the class website.',
                src: SND('u4l7-profile'), image: OM('1F4DD'),
                transcript: [
                  { who: 'Name', t: 'Farida Mostafa' },
                  { who: 'Age and home', t: 'Farida is eleven years old. She lives in Ismailia with her parents and her little brother.' },
                  { who: 'Hobbies', t: 'She is keen on walking with her family in the countryside. She is also into photography: she takes photos of birds by the lake.' },
                  { who: 'On the weekend', t: 'On the weekend, she loves going to the market with her grandma and cooking lunch together.' },
                  { who: 'Favourite things', t: 'Her favourite subject is science, and her favourite food is fish.' },
                  { who: 'Dream job', t: 'She would like to be a vet, because she loves animals and wants to help them.' }
                ] },
              { type: 'truefalse', title: 'Read and decide',
                statements: [
                  { s: 'Farida lives in Ismailia.', answer: true },
                  { s: 'She is into photography.', answer: true },
                  { s: 'Her favourite subject is math.', answer: false, explain: 'Her favourite subject is science.' },
                  { s: 'She would like to be a doctor for people.', answer: false, explain: 'She would like to be a vet, a doctor for animals.' }
                ] },
              { type: 'concept', title: 'How to write a profile',
                icon: 'assets/icons/pencil.svg',
                points: [
                  { h: 'Headings', t: 'Name, age and home, hobbies, weekends, favourite things, dream job.' },
                  { h: 'Third person', t: 'Write about the person with he / she: She **lives**..., She **is** keen on...' },
                  { h: 'Useful phrases', t: 'is keen on + noun / -ing; is into + noun / -ing; on the weekend; would like to be...' },
                  { h: 'Reasons', t: 'Add because: She would like to be a vet **because** she loves animals.' }
                ] },
              { type: 'blanks', title: 'Complete the profile',
                sentence: 'Adam is [[keen]] on football.\nHe is [[into]] computer games too.\n[[On]] the weekend, he visits his cousins.\nHe would [[like]] to be an engineer.',
                bank: [ 'keen', 'into', 'On', 'like' ],
                explain: 'keen on, into, on the weekend, would like to be.' },
              { type: 'order', title: 'Put the profile in order',
                items: [ 'Name: Adam Hassan', 'Age and home: He is twelve and lives in Tanta.', 'Hobbies: He is keen on football.', 'On the weekend: He visits his cousins.', 'Dream job: He would like to be an engineer.' ] },
              { type: 'speak', title: 'Your turn: your profile',
                prompt: 'Give a personal profile of yourself. Include your age and home, your hobbies, your weekends and your dream job.',
                model: 'My name is Omar. I am twelve years old, and I live in Mansoura. I am keen on swimming, and I am into science books. On the weekend, I play football with my cousins. I would like to be an engineer, because I love building things.',
                audio: SND('u4l7-speak'), seconds: 50,
                checklist: [ 'Age and home', 'Two hobbies with keen on / into', 'On the weekend', 'Dream job with because' ] }
            ],
            recap: [
              'A profile has headings: name, age and home, hobbies, weekends, dream job.',
              'Useful phrases: keen on, be into, on the weekend, would like to be.',
              'Write in the third person and give reasons with because.'
            ]
          },
          {
            id: 'u4l8', no: '8',
            title: { en: 'Story: Yara saves the day', ar: 'قصة: يارا تنقذ الموقف' },
            minutes: 18, ready: true,
            objectives: [
              'Listen to and read a story about a girl who helps her class',
              'Understand how the characters feel',
              'Use the words walker, physiotherapist, relieved, thankful and celebrate'
            ],
            vocab: [ { en: 'walker', ar: 'مشاية طبية' }, { en: 'physiotherapist', ar: 'أخصائي العلاج الطبيعي' }, { en: 'relieved', ar: 'مرتاح البال' }, { en: 'thankful', ar: 'ممتن' }, { en: 'celebrate', ar: 'يحتفل' }, { en: 'map', ar: 'خريطة' } ],
            slides: [
              { type: 'cards', title: 'New words: the story',
                cards: [
                  card('walker', 'a metal frame that helps someone walk', 'مشاية طبية', null, 'Yara uses a walker at school.'),
                  card('physiotherapist', 'a person who helps people move better after an injury or with a disability', 'أخصائي العلاج الطبيعي', '1F9D1-200D-2695-FE0F', 'Her physiotherapist gives her exercises.'),
                  card('relieved', 'happy because a worry has gone', 'مرتاح البال', '1F60C', 'We were relieved when we found the way.'),
                  card('thankful', 'feeling thanks', 'ممتن', '1F64F', 'I am thankful for my friends.'),
                  card('celebrate', 'do something fun for a special day or a success', 'يحتفل', '1F389', 'We celebrated with ice cream.'),
                  card('map', 'a drawing of a place that shows roads and towns', 'خريطة', '1F5FA', 'Yara always carries a map.')
                ] },
              { type: 'audio', title: 'Listen: "Yara saves the day" (part 1)',
                text: 'Yara’s class goes on a trip to the countryside in Fayoum.',
                src: SND('u4l8-story'), image: OM('1F5FA'),
                listenFor: [ 'Why Yara uses a walker', 'What went wrong on the trip', 'How Yara helped' ],
                transcript: [
                  { who: 'Narrator', t: 'Yara has cerebral palsy. Her brain sends messages to her legs in a different way, so she uses a walker. Every week, her physiotherapist, Dina, gives her exercises to make her legs stronger.' },
                  { who: 'Narrator', t: 'Yara loves maps. She has maps of every city in Egypt, and she always carries one in her bag.' },
                  { who: 'Narrator', t: 'One Saturday, her class went on a trip to see the waterfalls in Fayoum. On the way, the bus driver looked worried. His phone had no signal, and he didn’t know the way.' },
                  { who: 'Driver', t: 'I’m sorry, everyone. I think we’re lost.' },
                ] },
              { type: 'audio', title: 'Listen: "Yara saves the day" (part 2)',
                text: 'Listen to the next part.',
                src: SND('u4l8-story-2'), image: 'media/connect/pics/om-1f5fa.svg',
                transcript: [
                  { who: 'Narrator', t: 'The children started to shout. Then Yara opened her bag and took out her map.' },
                  { who: 'Yara', t: 'Excuse me! We’re near the big lake. At the next village, turn left. The waterfalls are about fifteen kilometers from here.' },
                  { who: 'Narrator', t: 'The driver followed her directions, and twenty minutes later, they heard the water. Everybody cheered. They were so relieved!' },
                  { who: 'Narrator', t: 'At the waterfalls, the teacher bought ice cream for the whole class to celebrate. "We are all thankful to you, Yara," she said. "You saved the day!"' }
                ] },
              { type: 'mcq', title: 'Check',
                question: 'What was the problem on the trip?',
                options: [ 'The bus broke down.', 'The driver didn’t know the way.', 'It started to rain.', 'Yara lost her walker.' ], answer: 1,
                explain: 'The driver’s phone had no signal, and he didn’t know the way.' },
              { type: 'order', title: 'Put the story in order',
                items: [ 'The class went on a trip to Fayoum.', 'The driver’s phone had no signal.', 'Yara took out her map.', 'The driver followed Yara’s directions.', 'The class celebrated with ice cream.' ] },
              { type: 'truefalse', title: 'True or false?',
                statements: [
                  { s: 'Yara’s physiotherapist helps her make her legs stronger.', answer: true },
                  { s: 'Yara doesn’t like maps.', answer: false, explain: 'She loves maps and always carries one.' },
                  { s: 'The waterfalls were near a big lake.', answer: true },
                  { s: 'The driver was angry with Yara.', answer: false, explain: 'Everybody was relieved and thankful.' }
                ] },
              { type: 'match', title: 'How did they feel?',
                pairs: [
                  { a: 'When the driver was lost, he felt', b: 'worried.' },
                  { a: 'When they heard the water, they felt', b: 'relieved.' },
                  { a: 'The teacher was', b: 'thankful to Yara.' },
                  { a: 'At the end, Yara felt', b: 'proud.' }
                ] },
              { type: 'blanks', title: 'Complete the sentences',
                sentence: 'Yara uses a [[walker]] to help her walk.\nHer [[physiotherapist]] gives her exercises.\nThe class was [[relieved]] when they found the way.\nThey ate ice cream to [[celebrate]].',
                bank: [ 'walker', 'physiotherapist', 'relieved', 'celebrate' ],
                explain: 'walker, physiotherapist, relieved, celebrate.' },
              { type: 'speak', title: 'Your turn: what is your special talent?',
                prompt: 'Yara is good at reading maps. What are you good at? How can it help other people?',
                model: 'I am good at first aid, because my mum is a nurse and she taught me. If someone falls in the playground, I know how to clean the cut and put on a plaster. I can help my friends.',
                audio: SND('u4l8-speak'), seconds: 40,
                checklist: [ 'Your talent', 'How you learned it', 'How it can help others' ] }
            ],
            recap: [
              'Yara uses a walker, and she is brilliant at reading maps.',
              'When the bus was lost, Yara’s map helped the class find the waterfalls.',
              'Everybody has a talent that can help others.'
            ]
          }
        ],
        quiz: [
          { type: 'mcq', q: 'A small machine in your ear that helps you hear is a...', options: [ 'hearing aid', 'wheelchair', 'brace', 'walker' ], answer: 0, explain: 'A hearing aid helps people with hearing difficulties.', lesson: 'u4l1' },
          { type: 'truefalse', q: 'Sign language is talking with your hands.', answer: true, explain: 'Many deaf people use sign language.', lesson: 'u4l1' },
          { type: 'mcq', q: '"Can you swim?" → She asked me ___ swim.', options: [ 'if I could', 'can I', 'if could I', 'that I can' ], answer: 0, explain: 'asked if + subject + could.', lesson: 'u4l2' },
          { type: 'mcq', q: '"Where do you live?" → He asked me where I ___ .', options: [ 'live', 'lived', 'do live', 'did live' ], answer: 1, explain: 'No do; move the tense back: lived.', lesson: 'u4l2' },
          { type: 'mcq', q: 'David Aguilar built his first arm from...', options: [ 'wood', 'metal', 'plastic toy bricks', 'paper' ], answer: 2, explain: 'He built it from plastic toy bricks when he was nine.', lesson: 'u4l3' },
          { type: 'input', q: 'Make a noun: invite → ___', answer: 'invitation', accept: [ 'invitation' ], explain: 'invite → invitation.', lesson: 'u4l4' },
          { type: 'mcq', q: 'The Nile is ___ river in the world.', options: [ 'the long', 'the longer', 'the longest', 'the most long' ], answer: 2, explain: 'Short adjective: the + adjective + est.', lesson: 'u4l5' },
          { type: 'input', q: 'good → the ___', answer: 'best', accept: [ 'best', 'the best' ], explain: 'good is irregular: the best.', lesson: 'u4l5' },
          { type: 'mcq', q: 'In the play, why did the plane land on the river?', options: [ 'Birds stopped both engines.', 'The airport was closed.', 'The pilot wanted to swim.', 'It was raining.' ], answer: 0, explain: 'A flock of birds hit the plane, and both engines stopped.', lesson: 'u4l6' },
          { type: 'mcq', q: 'Farida ___ photography.', options: [ 'is into', 'is keen', 'is on', 'is like' ], answer: 0, explain: 'be into = like and be interested in.', lesson: 'u4l7' },
          { type: 'truefalse', q: 'In the story, Yara helped the class with her map.', answer: true, explain: 'Her directions led the bus to the waterfalls.', lesson: 'u4l8' }
        ]
      }
      ,

      /* ================================================================== UNIT 5: readers and poetry */
      {
        id: 'u5', no: 5, theme: 2,
        title: { en: 'Readers and poetry', ar: 'القراءات والشعر' },
        summary: { en: 'Read the life of the architect Hassan Fathy, the story "A wonderful surprise" in three parts, and two poems.', ar: 'تقرأ سيرة المعماري حسن فتحي، وقصة "مفاجأة رائعة" في ثلاثة أجزاء، وقصيدتين.' },
        image: OM('1F4DA'),
        lessons: [
          {
            id: 'u5l1', no: 'Non-fiction 1',
            title: { en: 'Hassan Fathy (1): the architect of the poor', ar: 'حسن فتحي (1): مهندس الفقراء' },
            minutes: 17, ready: true,
            objectives: [
              'Read the first part of a biography',
              'Learn how Hassan Fathy built with mud bricks',
              'Use the words architect, mud bricks, climate, domed roof and thick walls'
            ],
            vocab: [ { en: 'architect', ar: 'مهندس معماري' }, { en: 'mud bricks', ar: 'قوالب الطوب اللبن' }, { en: 'climate', ar: 'مناخ' }, { en: 'domed roof', ar: 'سقف على شكل قبة' }, { en: 'thick walls', ar: 'حوائط سميكة' }, { en: 'low-cost', ar: 'منخفض التكلفة' } ],
            slides: [
              { type: 'cards', title: 'New words: building',
                cards: [
                  card('architect', 'a person who designs buildings', 'مهندس معماري', '1F4D0', 'An architect drew the plan of our school.'),
                  card('mud bricks', 'building blocks made of earth, water and straw, dried in the sun', 'قوالب الطوب اللبن', '1F9F1', 'Many old village houses are made of mud bricks.'),
                  card('climate', 'the usual weather of a place', 'مناخ', '1F321', 'Egypt has a hot, dry climate.'),
                  card('domed roof', 'a round roof, like half a ball', 'سقف على شكل قبة', '1F54C', 'The domed roof keeps the room cool.'),
                  card('thick walls', 'very wide, strong walls', 'حوائط سميكة', '1F3F0', 'Thick walls keep the heat out in summer.'),
                  card('low-cost', 'cheap; not costing much money', 'منخفض التكلفة', '1FA99', 'Mud bricks are a low-cost material.')
                ] },
              { type: 'concept', title: 'Read: who was Hassan Fathy?',
                text: 'A biography tells the true story of a person’s life.',
                image: OM('1F4D0'),
                points: [
                  { h: 'Early life', t: 'Hassan Fathy was born in Alexandria in 1900. He studied architecture in Cairo and finished his studies in 1926.' },
                  { h: 'A big question', t: 'He saw that many poor families in villages lived in bad houses. Concrete and steel were too expensive for them. He asked: how can poor people build good, beautiful homes?' },
                  { h: 'An old answer', t: 'He found the answer in Egypt’s past. People built with mud bricks for thousands of years. Earth is everywhere, and it costs almost nothing.' },
                  { h: 'Learning from Nubia', t: 'In Nubia, in the south of Egypt, builders could make domed and curved roofs from mud bricks, with no wood. Hassan Fathy learned from them.' }
                ],
                note: 'People called him "the architect of the poor".' },
              { type: 'audio', title: 'Listen: why mud bricks?',
                text: 'Listen to the narrator explain Hassan Fathy’s ideas.',
                src: SND('u5l1-listen'), image: OM('1F9F1'),
                listenFor: [ 'Two good things about mud bricks', 'Why thick walls are good' ],
                transcript: [
                  { who: 'Narrator', t: 'Hassan Fathy believed that a house should fit the climate. Egypt is hot and sunny, so houses must stay cool.' },
                  { who: 'Narrator', t: 'Mud bricks are low-cost, because people can make them from local earth. They are also good in hot weather.' },
                  { who: 'Narrator', t: 'Thick mud walls are slow to get hot. In the day, they keep the heat out. At night, the rooms stay comfortable.' },
                  { who: 'Narrator', t: 'Hassan Fathy also wanted villagers to build their own homes together, with their own hands. He said that one person can’t build a house, but ten people can build ten houses.' }
                ] },
              { type: 'truefalse', title: 'Read and listen, then decide',
                statements: [
                  { s: 'Hassan Fathy was born in Aswan.', answer: false, explain: 'He was born in Alexandria in 1900.' },
                  { s: 'He wanted to help poor families have good homes.', answer: true },
                  { s: 'Concrete was cheaper than mud bricks.', answer: false, explain: 'Concrete and steel were too expensive; mud bricks cost almost nothing.' },
                  { s: 'Nubian builders could make domed roofs without wood.', answer: true }
                ] },
              { type: 'mcq', title: 'Check',
                question: 'Why are thick mud walls good in Egypt’s climate?',
                options: [ 'They are colorful.', 'They keep the heat out in the day.', 'They are very light.', 'They make the house bigger.' ], answer: 1,
                explain: 'Thick mud walls are slow to get hot, so they keep the heat out.' },
              { type: 'order', title: 'His early life in order',
                items: [ 'He was born in Alexandria in 1900.', 'He studied architecture in Cairo.', 'He finished his studies in 1926.', 'He learned to build domes from Nubian builders.' ] },
              { type: 'blanks', title: 'Complete the sentences',
                sentence: 'An [[architect]] designs buildings.\nHassan Fathy built houses from [[mud bricks]].\nHe wanted houses that fit the hot [[climate]].\nMud bricks are a [[low-cost]] material.',
                bank: [ 'architect', 'mud bricks', 'climate', 'low-cost' ],
                explain: 'architect, mud bricks, climate, low-cost.' },
              { type: 'speak', title: 'Your turn: tell us about him',
                prompt: 'Tell a friend about Hassan Fathy in four sentences.',
                model: 'Hassan Fathy was an Egyptian architect. He was born in Alexandria in 1900. He built low-cost houses from mud bricks for poor families. People called him the architect of the poor.',
                audio: SND('u5l1-speak'), seconds: 40,
                checklist: [ 'Who he was', 'When and where he was born', 'What he built', 'Past simple' ] }
            ],
            recap: [
              'Hassan Fathy (born 1900, Alexandria) was an Egyptian architect.',
              'He built low-cost homes from mud bricks and learned domes from Nubian builders.',
              'Thick mud walls keep houses cool in a hot climate.'
            ]
          },
          {
            id: 'u5l2', no: 'Non-fiction 2',
            title: { en: 'Hassan Fathy (2): New Gourna and New Baris', ar: 'حسن فتحي (2): القرنة الجديدة وباريس الجديدة' },
            minutes: 17, ready: true,
            objectives: [
              'Read about two villages Hassan Fathy designed',
              'Understand how a windcatcher and a courtyard keep a house cool',
              'Finish the biography and talk about his ideas today'
            ],
            vocab: [ { en: 'windcatcher', ar: 'ملقف الهواء' }, { en: 'courtyard', ar: 'فناء داخلي' }, { en: 'oasis', ar: 'واحة' }, { en: 'public', ar: 'عام' }, { en: 'award', ar: 'جائزة' } ],
            slides: [
              { type: 'cards', title: 'New words: cool villages',
                cards: [
                  card('windcatcher', 'a tall opening on a roof that catches cool wind and sends it into the house', 'ملقف الهواء', '1F32C', 'The windcatcher brings fresh air into the room.'),
                  card('courtyard', 'an open space with no roof inside a house or a building', 'فناء داخلي', '1F3E1', 'We sit in the courtyard in the evening.'),
                  card('oasis', 'a green place with water in the desert', 'واحة', '1F334', 'Kharga is a big oasis in the Western Desert.'),
                  card('public', 'for everybody in a town or a village', 'عام', '1F3DB', 'The village has a public market and a school.'),
                  card('award', 'a prize for very good work', 'جائزة', '1F3C6', 'He got an award for his buildings.')
                ] },
              { type: 'diagram', title: 'How a mud-brick house stays cool',
                text: 'Tap each number to read about it.',
                image: PIC('cool-house.svg'),
                spots: [
                  { x: 50, y: 22, h: 'Domed roof', t: 'Hot air rises into the dome, away from the people below.' },
                  { x: 82, y: 14, h: 'Windcatcher', t: 'It faces the cool wind and sends fresh air down into the house.' },
                  { x: 14, y: 62, h: 'Thick mud walls', t: 'They are slow to get hot, so the rooms stay cool in the day.' },
                  { x: 50, y: 74, h: 'Courtyard', t: 'A shady open space. Plants and water make the air cooler.' },
                  { x: 31, y: 56, h: 'Small windows', t: 'They let in light but not too much sun.' }
                ] },
              { type: 'concept', title: 'Read: two villages',
                image: PIC('new-gourna.webp'),
                points: [
                  { h: 'New Gourna', t: 'In the 1940s, Hassan Fathy designed a new village called New Gourna, near Luxor. It had mud-brick houses with domes, a mosque, a market, a school and a theater.' },
                  { h: 'Not finished', t: 'Many families did not want to leave their old village, and the work stopped before it was finished. But the buildings still stand today, and visitors come to study them.' },
                  { h: 'New Baris', t: 'In the 1960s, he started New Baris in the Kharga Oasis, in the Western Desert. He used windcatchers to keep the market and the houses cool without electricity. The work stopped in 1967.' },
                  { h: 'His ideas travel', t: 'He wrote a famous book, "Architecture for the Poor". He won important international awards in 1980. He died in Cairo in 1989.' }
                ],
                note: 'Today, many architects use his ideas to build cool, low-cost, green buildings.' },
              { type: 'mcq', title: 'Check',
                question: 'Where is New Gourna?',
                options: [ 'Near Alexandria', 'Near Luxor', 'In Kharga Oasis', 'In Cairo' ], answer: 1,
                explain: 'New Gourna is near Luxor.' },
              { type: 'truefalse', title: 'True or false?',
                statements: [
                  { s: 'New Gourna had houses with domes, a mosque and a market.', answer: true },
                  { s: 'Everybody was happy to move to New Gourna.', answer: false, explain: 'Many families did not want to leave their old village.' },
                  { s: 'New Baris is in the Kharga Oasis.', answer: true },
                  { s: 'Windcatchers need a lot of electricity.', answer: false, explain: 'They cool buildings without electricity.' }
                ] },
              { type: 'order', title: 'His life in order',
                items: [ '1900: born in Alexandria', '1926: finished his studies', '1940s: New Gourna, near Luxor', '1960s: New Baris, in the Kharga Oasis', '1989: died in Cairo' ] },
              { type: 'table', title: 'Concrete or mud brick?',
                head: [ '', 'Concrete house', 'Mud-brick house' ],
                rows: [
                  [ 'Cost', 'expensive', 'low-cost' ],
                  [ 'Material', 'made in factories', 'local earth' ],
                  [ 'In hot weather', 'gets hot fast', 'stays cool' ],
                  [ 'Who can build it?', 'builders with machines', 'villagers, together' ]
                ],
                note: 'Hassan Fathy chose mud bricks because they fit the people and the climate.' },
              { type: 'speak', title: 'Your turn: your opinion',
                prompt: 'Do you think we should build more houses like Hassan Fathy’s today? Give your opinion and two reasons.',
                model: 'In my opinion, we should build more houses like his. First of all, they are low-cost, so more families can have a home. In addition, they stay cool without air conditioning, which saves electricity.',
                audio: SND('u5l2-speak'), seconds: 45,
                checklist: [ 'Your opinion', 'Two reasons', 'One new word: windcatcher, courtyard, low-cost' ] }
            ],
            recap: [
              'New Gourna (1940s, near Luxor) and New Baris (1960s, Kharga Oasis).',
              'Domes, thick walls, courtyards and windcatchers keep houses cool without electricity.',
              'His book "Architecture for the Poor" still inspires architects today.'
            ]
          },
          {
            id: 'u5l3', no: 'Fiction 1',
            title: { en: 'A wonderful surprise (1): The beginning', ar: 'مفاجأة رائعة (1): البداية' },
            minutes: 16, ready: true,
            objectives: [
              'Meet the characters and the setting of a story',
              'Understand the children’s secret plan',
              'Use the words roof, secret, pocket money and plan'
            ],
            vocab: [ { en: 'roof', ar: 'سطح' }, { en: 'secret', ar: 'سر' }, { en: 'pocket money', ar: 'مصروف' }, { en: 'plan', ar: 'خطة' }, { en: 'dusty', ar: 'مترب' } ],
            slides: [
              { type: 'cards', title: 'New words: part 1',
                cards: [
                  card('roof', 'the top of a building', 'سطح', '1F3E0', 'We dry the clothes on the roof.'),
                  card('dusty', 'covered in dust', 'مترب', '1F32B', 'The old chair was dusty.'),
                  card('pocket money', 'money that parents give children every week', 'مصروف', '1F4B0', 'I save my pocket money in a box.'),
                  card('plan', 'an idea of what you will do and how', 'خطة', '1F4CB', 'We have a plan for the party.'),
                  card('knee', 'the middle part of your leg, where it bends', 'ركبة', '1F9B5', 'Grandpa’s knee hurts on the stairs.')
                ] },
              { type: 'audio', title: 'Listen: "A wonderful surprise", part 1 (1 of 2)',
                text: 'Listen to the beginning of the story.',
                src: SND('u5l3-story'), image: OM('1F3E0'),
                listenFor: [ 'Who the characters are', 'Why Grandpa doesn’t go to the roof', 'What the twins want to do' ],
                transcript: [
                  { who: 'Narrator', t: 'Ziad and Farida were twins. They were eleven, and they lived in an old house in Mansoura with their parents and their grandfather, Grandpa Fathi.' },
                  { who: 'Narrator', t: 'When Grandpa was young, he was a gardener. Many years ago, he made a beautiful garden on the roof of the house. But now his knee hurt, and he couldn’t climb the stairs. The roof garden was dry and dusty.' },
                  { who: 'Narrator', t: 'One evening, Grandpa looked at an old photo of the garden. "Jasmine, mint, tomatoes..." he said quietly. "It was the most beautiful roof in the street."' },
                ] },
              { type: 'audio', title: 'Listen: "A wonderful surprise", part 1 (2 of 2)',
                text: 'Listen to the next part.',
                src: SND('u5l3-story-2'), image: 'media/connect/pics/om-1f3e0.svg',
                transcript: [
                  { who: 'Narrator', t: 'Later, Farida whispered to her brother, "Grandpa’s seventieth birthday is in three weeks. Let’s make the roof garden again! It can be a surprise."' },
                  { who: 'Ziad', t: 'Great idea! But it must be a secret. And we need money for plants.' },
                  { who: 'Narrator', t: 'The twins opened their money boxes. They had saved their pocket money for months. Then they told Mum and Dad about their plan. Mum smiled. "We will help you," she said. "But Grandpa mustn’t know!"' }
                ] },
              { type: 'mcq', title: 'Check',
                question: 'Why can’t Grandpa go to the roof?',
                options: [ 'He doesn’t like plants.', 'His knee hurts, and he can’t climb the stairs.', 'The door is locked.', 'He is too busy.' ], answer: 1,
                explain: 'His knee hurt, and he couldn’t climb the stairs.' },
              { type: 'reveal', title: 'Characters and setting',
                cards: [
                  { h: 'Characters', t: 'The twins Ziad and Farida, their parents, and Grandpa Fathi.' },
                  { h: 'Setting', t: 'An old house in Mansoura, and its roof.' },
                  { h: 'The plan', t: 'Make the roof garden again for Grandpa’s seventieth birthday.' }
                ] },
              { type: 'truefalse', title: 'True or false?',
                statements: [
                  { s: 'Ziad and Farida are twins.', answer: true },
                  { s: 'Grandpa was a doctor when he was young.', answer: false, explain: 'He was a gardener.' },
                  { s: 'The roof garden is beautiful now.', answer: false, explain: 'Now it is dry and dusty.' },
                  { s: 'The twins used their pocket money.', answer: true }
                ] },
              { type: 'blanks', title: 'Complete the sentences',
                sentence: 'The garden on the [[roof]] was dry and [[dusty]].\nThe twins saved their [[pocket money]] for months.\nThey had a [[plan]], and it was a [[secret]].',
                bank: [ 'roof', 'dusty', 'pocket money', 'plan', 'secret' ],
                explain: 'roof, dusty, pocket money, plan, secret.' },
              { type: 'speak', title: 'Your turn: what will happen next?',
                prompt: 'Guess: what problems will the twins have? Will Grandpa find out?',
                model: 'I think the twins will have problems with the plants, because the roof is very hot. Maybe Grandpa will hear a noise and want to know what is happening. But I think the surprise will work in the end.',
                audio: SND('u5l3-speak'), seconds: 40,
                checklist: [ 'Use I think... will...', 'Guess one problem', 'Guess the ending' ] }
            ],
            recap: [
              'Characters: Ziad, Farida, their parents and Grandpa Fathi. Setting: an old house in Mansoura.',
              'Grandpa can’t climb to his old roof garden any more.',
              'The twins plan a secret surprise: a new roof garden for his 70th birthday.'
            ]
          },
          {
            id: 'u5l4', no: 'Fiction 2',
            title: { en: 'A wonderful surprise (2): The middle', ar: 'مفاجأة رائعة (2): الوسط' },
            minutes: 16, ready: true,
            objectives: [
              'Follow the problems in the middle of the story',
              'Understand how the neighbours help',
              'Use the words garden center, shade, pots, bench and handrail'
            ],
            vocab: [ { en: 'garden center', ar: 'مركز بيع النباتات' }, { en: 'shade', ar: 'ظل' }, { en: 'pots', ar: 'أصص' }, { en: 'bench', ar: 'مقعد طويل' }, { en: 'handrail', ar: 'درابزين' } ],
            slides: [
              { type: 'cards', title: 'New words: part 2',
                cards: [
                  card('garden center', 'a shop that sells plants, seeds and garden tools', 'مركز بيع النباتات', '1FAB4', 'We bought seeds at the garden center.'),
                  card('shade', 'a place out of the sun', 'ظل', '26F1', 'Sit in the shade. It is too hot.'),
                  card('pots', 'containers for plants', 'أصص', '1F33C', 'Mum grows herbs in small pots.'),
                  card('bench', 'a long seat for two or more people', 'مقعد طويل', '1FA91', 'We sat on a bench in the park.'),
                  card('handrail', 'a bar you hold when you go up the stairs', 'درابزين', '1FA9C', 'Hold the handrail on the stairs.')
                ] },
              { type: 'audio', title: 'Listen: "A wonderful surprise", part 2 (1 of 2)',
                text: 'Listen to the middle of the story. Things are not easy!',
                src: SND('u5l4-story'), image: OM('1FAB4'),
                listenFor: [ 'Why the first plants died', 'What the assistant told them', 'How the neighbours helped' ],
                transcript: [
                  { who: 'Narrator', t: 'On Saturday, the twins went to the garden center with Dad. They bought mint, jasmine and tomato plants, and they carried them up to the roof.' },
                  { who: 'Narrator', t: 'But three days later, the plants looked dry and yellow. Farida almost cried. "The sun is too strong up here," she said.' },
                  { who: 'Narrator', t: 'They went back to the garden center. A kind assistant gave them advice. "Water your plants in the evening, not at midday," she said. "And give them some shade."' },
                ] },
              { type: 'audio', title: 'Listen: "A wonderful surprise", part 2 (2 of 2)',
                text: 'Listen to the next part.',
                src: SND('u5l4-story-2'), image: 'media/connect/pics/om-1fab4.svg',
                transcript: [
                  { who: 'Narrator', t: 'Then the neighbours heard about the secret. Auntie Samira gave them old clay pots. Uncle Hamdy, the carpenter, made a wooden bench and a sunshade from old wood.' },
                  { who: 'Narrator', t: 'One evening, Grandpa heard noises above his room. "What are you doing up there?" he called.' },
                  { who: 'Farida', t: 'Er... it’s a school project, Grandpa!' },
                  { who: 'Narrator', t: 'There was one more problem. How could Grandpa get up to the roof? Dad had an idea. He put a strong handrail on the stairs, so Grandpa could climb slowly and safely.' }
                ] },
              { type: 'mcq', title: 'Check',
                question: 'Why did the first plants turn yellow?',
                options: [ 'The sun was too strong.', 'Grandpa cut them.', 'It rained too much.', 'The cat ate them.' ], answer: 0,
                explain: 'Farida said: "The sun is too strong up here."' },
              { type: 'match', title: 'Who helped, and how?',
                pairs: [
                  { a: 'The assistant', b: 'gave advice about water and shade.' },
                  { a: 'Auntie Samira', b: 'gave them old clay pots.' },
                  { a: 'Uncle Hamdy', b: 'made a bench and a sunshade.' },
                  { a: 'Dad', b: 'put a handrail on the stairs.' }
                ] },
              { type: 'order', title: 'Put part 2 in order',
                items: [ 'The twins bought plants at the garden center.', 'The plants became dry and yellow.', 'The assistant gave them advice.', 'The neighbours helped with pots and a bench.', 'Dad put a handrail on the stairs.' ] },
              { type: 'truefalse', title: 'True or false?',
                statements: [
                  { s: 'The assistant said they should water the plants at midday.', answer: false, explain: 'She said they should water them in the evening.' },
                  { s: 'Uncle Hamdy is a carpenter.', answer: true },
                  { s: 'Farida told Grandpa the truth about the garden.', answer: false, explain: 'She said it was a school project, to keep the secret.' }
                ] },
              { type: 'blanks', title: 'Complete the sentences',
                sentence: 'Plants need some [[shade]] on a hot roof.\nAuntie Samira gave the twins some clay [[pots]].\nUncle Hamdy made a wooden [[bench]].\nGrandpa can hold the [[handrail]] on the stairs.',
                bank: [ 'shade', 'pots', 'bench', 'handrail' ],
                explain: 'shade, pots, bench, handrail.' },
              { type: 'speak', title: 'Your turn: give advice',
                prompt: 'A friend’s plants are dying on a hot balcony. Give them three pieces of advice.',
                model: 'You should water your plants in the evening, not at midday. Put them in the shade for part of the day. Don’t give them too much water, and ask the people at the garden center for help.',
                audio: SND('u5l4-speak'), seconds: 35,
                checklist: [ 'Use should / shouldn’t', 'Use imperatives', 'Three pieces of advice' ] }
            ],
            recap: [
              'The first plants died because the sun was too strong.',
              'The assistant, the neighbours and Dad all helped.',
              'Farida kept the secret: "It’s a school project!"'
            ]
          },
          {
            id: 'u5l5', no: 'Fiction 3',
            title: { en: 'A wonderful surprise (3): The end', ar: 'مفاجأة رائعة (3): النهاية' },
            minutes: 16, ready: true,
            objectives: [
              'Read the end of the story and its surprise',
              'Talk about the characters’ feelings',
              'Find the message of the story'
            ],
            vocab: [ { en: 'blindfold', ar: 'عصابة للعينين' }, { en: 'tears of joy', ar: 'دموع الفرح' }, { en: 'notebook', ar: 'كراسة' }, { en: 'seeds', ar: 'بذور' } ],
            slides: [
              { type: 'cards', title: 'New words: part 3',
                cards: [
                  card('blindfold', 'a piece of cloth over your eyes so you can’t see', 'عصابة للعينين', '1F648', 'Close your eyes, or wear a blindfold!'),
                  card('tears of joy', 'tears because you are very happy', 'دموع الفرح', '1F972', 'Mum cried tears of joy at my graduation.'),
                  card('notebook', 'a small book with empty pages for writing', 'كراسة', '1F4D3', 'I write my ideas in a notebook.'),
                  card('seeds', 'small things that grow into new plants', 'بذور', '1F331', 'Plant the seeds in spring.')
                ] },
              { type: 'audio', title: 'Listen: "A wonderful surprise", part 3 (1 of 2)',
                text: 'It’s Grandpa’s birthday. Listen to the end of the story.',
                src: SND('u5l5-story'), image: OM('1F382'),
                listenFor: [ 'How Grandpa felt', 'What Grandpa knew', 'Grandpa’s surprise for the twins' ],
                transcript: [
                  { who: 'Narrator', t: 'On Grandpa’s birthday, the twins put a scarf over his eyes like a blindfold. Slowly, holding the new handrail, Grandpa climbed the stairs to the roof.' },
                  { who: 'Ziad', t: 'Now, Grandpa! Open your eyes!' },
                  { who: 'Narrator', t: 'Grandpa looked around. There was green mint, white jasmine and small red tomatoes. There was a wooden bench in the shade, and all the family and neighbours were there. Grandpa had tears of joy in his eyes.' },
                  { who: 'Grandpa', t: 'My garden is alive again! Thank you, my dears.' },
                ] },
              { type: 'audio', title: 'Listen: "A wonderful surprise", part 3 (2 of 2)',
                text: 'Listen to the next part.',
                src: SND('u5l5-story-2'), image: 'media/connect/pics/om-1f382.svg',
                transcript: [
                  { who: 'Narrator', t: 'Then Grandpa laughed. "Can I tell you a secret? I knew something was happening. Every evening, there was soil on your shoes! But I didn’t say anything."' },
                  { who: 'Narrator', t: 'He took an old notebook from his pocket. Inside, there were drawings of a garden, and small packets of seeds. "I drew this garden fifty years ago. These are seeds from my old plants. Now it’s your garden too."' },
                  { who: 'Narrator', t: 'Farida hugged him. The twins planned a surprise for Grandpa, but in the end, Grandpa had a wonderful surprise for them too.' }
                ] },
              { type: 'mcq', title: 'Check',
                question: 'How did Grandpa know something was happening?',
                options: [ 'Mum told him.', 'He saw soil on the twins’ shoes.', 'He climbed to the roof at night.', 'The neighbours told him.' ], answer: 1,
                explain: 'Grandpa said: "Every evening, there was soil on your shoes!"' },
              { type: 'truefalse', title: 'True or false?',
                statements: [
                  { s: 'Grandpa climbed the stairs with the help of the handrail.', answer: true },
                  { s: 'Grandpa was angry about the secret.', answer: false, explain: 'He had tears of joy and laughed.' },
                  { s: 'Grandpa gave the twins seeds from his old plants.', answer: true },
                  { s: 'Grandpa drew the garden five years ago.', answer: false, explain: 'He drew it fifty years ago.' }
                ] },
              { type: 'match', title: 'How did they feel?',
                pairs: [
                  { a: 'When Grandpa opened his eyes, he felt', b: 'very happy and moved.' },
                  { a: 'Before the party, the twins felt', b: 'excited and a little nervous.' },
                  { a: 'When Grandpa told his secret, the twins felt', b: 'surprised.' }
                ] },
              { type: 'reveal', title: 'The whole story',
                cards: [
                  { h: 'Beginning', t: 'The twins plan a secret roof garden for Grandpa’s 70th birthday.' },
                  { h: 'Middle', t: 'The plants die, but the assistant, the neighbours and Dad help.' },
                  { h: 'End', t: 'Grandpa loves the garden, and he has a surprise for the twins too.' },
                  { h: 'Message', t: 'Love and teamwork make wonderful surprises. Old people and young people can learn from each other.' }
                ] },
              { type: 'mcq', title: 'The message',
                question: 'What is the best message of the story?',
                options: [ 'Never keep secrets.', 'Love and teamwork make wonderful surprises.', 'Gardens are expensive.', 'Old people can’t climb stairs.' ], answer: 1,
                explain: 'The family, the neighbours and the twins worked together because they loved Grandpa.' },
              { type: 'speak', title: 'Your turn: a surprise for someone',
                prompt: 'Plan a surprise for someone you love. Who is it for? What will you do? Who will help you?',
                model: 'I want to make a surprise for my mum. I will make breakfast for her on Mother’s Day. My brother will help me make the tea, and my dad will buy flowers. I think she will be very happy.',
                audio: SND('u5l5-speak'), seconds: 40,
                checklist: [ 'Who the surprise is for', 'What you will do', 'Who will help', 'Use will' ] }
            ],
            recap: [
              'Grandpa had tears of joy when he saw his garden alive again.',
              'He already knew a little, and he gave the twins his old notebook and seeds.',
              'Message: love and teamwork make wonderful surprises.'
            ]
          },
          {
            id: 'u5l6', no: 'Poetry 1',
            title: { en: 'Poetry corner (1): The View from My Window', ar: 'ركن الشعر (1): المنظر من نافذتي' },
            minutes: 15, ready: true,
            objectives: [
              'Listen to and read a poem',
              'Find rhymes and the rhyming scheme AABB',
              'Find the main idea and the pictures in the poem'
            ],
            vocab: [ { en: 'wire', ar: 'سلك' }, { en: 'kite', ar: 'طائرة ورقية' }, { en: 'frame', ar: 'إطار' }, { en: 'whisper', ar: 'يهمس' }, { en: 'rooftop', ar: 'سطح المبنى' } ],
            slides: [
              { type: 'cards', title: 'New words: the poem',
                cards: [
                  card('rooftop', 'the top of a building', 'سطح المبنى', '1F3D8', 'The rooftops shine in the sun.'),
                  card('wire', 'a long, thin piece of metal', 'سلك', '1F50C', 'A pigeon is sitting on the wire.'),
                  card('kite', 'a toy that flies in the wind on a long string', 'طائرة ورقية', '1FA81', 'We fly kites on the beach.'),
                  card('whisper', 'speak very quietly', 'يهمس', '1F92B', 'She whispered a secret in my ear.'),
                  card('frame', 'the border around a picture or a window', 'إطار', '1F5BC', 'The window is like a picture frame.')
                ] },
              { type: 'audio', title: 'Listen: "The View from My Window"',
                text: 'Listen to the poem. Then read it.',
                src: SND('u5l6-poem'), image: OM('1FA9F'),
                transcript: [
                  { who: 'Verse 1', t: 'From my small window, high and wide,\nI watch the busy world outside.\nThe buses hum, the people run,\nThe rooftops shine beneath the sun.' },
                  { who: 'Verse 2', t: 'A pigeon lands upon the wire,\nThe sunset turns the clouds to fire,\nA boy below flies his blue kite,\nIt dances left, it dances right.' },
                  { who: 'Verse 3', t: 'And when the stars come out to play,\nI whisper, "Thank you for today."\nMy window is a magic frame:\nThe world is never quite the same.' }
                ] },
              { type: 'mcq', title: 'The main idea',
                question: 'What is the poem about?',
                options: [ 'A child who wants to fly a kite', 'A child who enjoys watching the world from a window', 'A broken window', 'A trip on a bus' ], answer: 1,
                explain: 'The child watches the busy world from a window and feels thankful.' },
              { type: 'match', title: 'Find the rhymes',
                pairs: [
                  { a: 'wide', b: 'outside' },
                  { a: 'run', b: 'sun' },
                  { a: 'wire', b: 'fire' },
                  { a: 'kite', b: 'right' },
                  { a: 'play', b: 'today' }
                ] },
              { type: 'concept', title: 'Rhyming scheme: AABB',
                icon: 'assets/icons/book.svg',
                points: [
                  { h: 'Letters for sounds', t: 'We give the same letter to lines that rhyme.' },
                  { h: 'Verse 1', t: 'wide (A), outside (A), run (B), sun (B).' },
                  { h: 'AABB', t: 'Lines 1 and 2 rhyme; lines 3 and 4 rhyme. Every verse in this poem is AABB.' },
                  { h: 'Imagery', t: 'Word pictures help us see: "The sunset turns the clouds to fire" means the clouds look red and orange.' }
                ] },
              { type: 'truefalse', title: 'Read the poem again',
                statements: [
                  { s: 'The child sees a pigeon on the wire.', answer: true },
                  { s: 'The boy’s kite is red.', answer: false, explain: 'It is blue.' },
                  { s: 'The clouds are really on fire.', answer: false, explain: 'It is a word picture: the sunset makes them look red and orange.' },
                  { s: 'At night, the child says thank you for the day.', answer: true }
                ] },
              { type: 'sort', title: 'What does the child see or hear?',
                groups: [ 'See', 'Hear' ],
                items: [ { t: 'the rooftops shine', g: 0 }, { t: 'the sunset', g: 0 }, { t: 'a blue kite', g: 0 }, { t: 'the stars', g: 0 }, { t: 'the buses hum', g: 1 }, { t: 'a whisper', g: 1 } ] },
              { type: 'speak', title: 'Your turn: read the poem',
                prompt: 'Read the second verse aloud. Then say what you can see from your window.',
                model: 'A pigeon lands upon the wire,\nThe sunset turns the clouds to fire,\nA boy below flies his blue kite,\nIt dances left, it dances right.\nFrom my window, I can see a palm tree and a busy street.',
                audio: SND('u5l6-speak'), seconds: 40,
                checklist: [ 'Read with rhythm', 'Say the rhyming words clearly', 'One sentence about your window' ] }
            ],
            recap: [
              'Main idea: a child enjoys watching the world from a window.',
              'Rhyming scheme AABB: lines 1 and 2 rhyme, lines 3 and 4 rhyme.',
              'Imagery: "the sunset turns the clouds to fire".'
            ]
          },
          {
            id: 'u5l7', no: 'Poetry 2',
            title: { en: 'Poetry corner (2): The Garden Wakes', ar: 'ركن الشعر (2): الحديقة تستيقظ' },
            minutes: 15, ready: true,
            objectives: [
              'Listen to and read a poem about nature',
              'Find the rhyming scheme ABCB',
              'Find imagery that helps us see and hear nature'
            ],
            vocab: [ { en: 'palm tree', ar: 'نخلة' }, { en: 'hum', ar: 'يطن / يدندن' }, { en: 'snail', ar: 'حلزون' }, { en: 'wonder', ar: 'إعجاب ودهشة' }, { en: 'silver', ar: 'فضي' } ],
            slides: [
              { type: 'cards', title: 'New words: the poem',
                cards: [
                  card('palm tree', 'a tall tree with big leaves at the top', 'نخلة', '1F334', 'Dates grow on palm trees.'),
                  card('hum', 'make a low, soft sound', 'يطن / يدندن', '1F41D', 'The bees hum in the flowers.'),
                  card('snail', 'a small, slow animal with a shell on its back', 'حلزون', '1F40C', 'A snail moves very slowly.'),
                  card('silver', 'shiny grey, like a spoon', 'فضي', '1FA99', 'The river looks silver in the morning.'),
                  card('wonder', 'a feeling of surprise at something beautiful', 'إعجاب ودهشة', '2728', 'The children looked at the stars with wonder.')
                ] },
              { type: 'audio', title: 'Listen: "The Garden Wakes"',
                text: 'Listen to the poem. Then read it.',
                src: SND('u5l7-poem'), image: OM('1F33B'),
                transcript: [
                  { who: 'Verse 1', t: 'The morning sun climbs slowly up\nAbove the palm tree tall,\nIt paints the river silver-bright\nAnd warms the garden wall.' },
                  { who: 'Verse 2', t: 'The bees go humming flower to flower,\nThe birds begin to sing,\nEach little leaf is shining green\nAnd dancing with the spring.' },
                  { who: 'Verse 3', t: 'Look closely at the smallest things:\nA snail, a seed, a stone.\nThe world is full of wonder, friend,\nYou never walk alone.' }
                ] },
              { type: 'mcq', title: 'The main idea',
                question: 'What is the main idea of the poem?',
                options: [ 'The garden is dirty.', 'Nature is beautiful, even in the smallest things.', 'Bees are dangerous.', 'It is cold in spring.' ], answer: 1,
                explain: 'The poem shows the beauty of the garden in the morning and asks us to look at small things.' },
              { type: 'concept', title: 'Rhyming scheme: ABCB',
                icon: 'assets/icons/book.svg',
                points: [
                  { h: 'Verse 1', t: 'up (A), tall (B), bright (C), wall (B).' },
                  { h: 'ABCB', t: 'Only lines 2 and 4 rhyme. Lines 1 and 3 don’t rhyme.' },
                  { h: 'Compare', t: '"The View from My Window" is AABB. "The Garden Wakes" is ABCB.' },
                  { h: 'Personification', t: 'The poet writes about things as if they were people: the sun "climbs" and "paints"; the leaves are "dancing".' }
                ] },
              { type: 'match', title: 'Find the rhymes (lines 2 and 4)',
                pairs: [
                  { a: 'tall', b: 'wall' },
                  { a: 'sing', b: 'spring' },
                  { a: 'stone', b: 'alone' }
                ] },
              { type: 'sort', title: 'Imagery: see or hear?',
                groups: [ 'We can see it', 'We can hear it' ],
                items: [ { t: 'the river silver-bright', g: 0 }, { t: 'each leaf shining green', g: 0 }, { t: 'a snail, a seed, a stone', g: 0 }, { t: 'the bees go humming', g: 1 }, { t: 'the birds begin to sing', g: 1 } ] },
              { type: 'truefalse', title: 'Read the poem again',
                statements: [
                  { s: 'The poem happens in the evening.', answer: false, explain: 'It happens in the morning: "The morning sun climbs slowly up".' },
                  { s: 'The bees move from flower to flower.', answer: true },
                  { s: 'The poet wants us to look at small things.', answer: true },
                  { s: 'Lines 1 and 3 of each verse rhyme.', answer: false, explain: 'Lines 2 and 4 rhyme. The scheme is ABCB.' }
                ] },
              { type: 'speak', title: 'Your turn: a nature picture',
                prompt: 'Read the first verse aloud. Then describe a beautiful place in nature in two sentences. Say what you can see and hear.',
                model: 'The morning sun climbs slowly up\nAbove the palm tree tall,\nIt paints the river silver-bright\nAnd warms the garden wall.\nIn my village, I can see green fields by the canal. I can hear the birds and the water.',
                audio: SND('u5l7-speak'), seconds: 45,
                checklist: [ 'Read with rhythm', 'Something you can see', 'Something you can hear' ] }
            ],
            recap: [
              'Main idea: nature is full of wonder, even the smallest things.',
              'Rhyming scheme ABCB: only lines 2 and 4 rhyme.',
              'Personification: the sun climbs and paints; the leaves dance.'
            ]
          }
        ],
        quiz: [
          { type: 'mcq', q: 'Hassan Fathy was an Egyptian...', options: [ 'architect', 'doctor', 'singer', 'pilot' ], answer: 0, explain: 'He was an architect who designed buildings.', lesson: 'u5l1' },
          { type: 'mcq', q: 'Hassan Fathy built low-cost houses from...', options: [ 'steel', 'glass', 'mud bricks', 'plastic' ], answer: 2, explain: 'Mud bricks are made from local earth.', lesson: 'u5l1' },
          { type: 'truefalse', q: 'Thick mud walls help keep a house cool in the day.', answer: true, explain: 'They are slow to get hot.', lesson: 'u5l1' },
          { type: 'mcq', q: 'New Gourna is near...', options: [ 'Alexandria', 'Luxor', 'Port Said', 'Tanta' ], answer: 1, explain: 'New Gourna is near Luxor.', lesson: 'u5l2' },
          { type: 'input', q: 'A tall opening on a roof that catches cool wind is a ___ .', answer: 'windcatcher', accept: [ 'windcatcher', 'wind catcher', 'a windcatcher' ], explain: 'Windcatchers cool houses without electricity.', lesson: 'u5l2' },
          { type: 'mcq', q: 'In "A wonderful surprise", what did the twins make for Grandpa?', options: [ 'A cake', 'A roof garden', 'A painting', 'A bench' ], answer: 1, explain: 'They made his old roof garden green again.', lesson: 'u5l3' },
          { type: 'mcq', q: 'Who made the wooden bench?', options: [ 'Dad', 'Auntie Samira', 'Uncle Hamdy', 'Ziad' ], answer: 2, explain: 'Uncle Hamdy, the carpenter, made it.', lesson: 'u5l4' },
          { type: 'mcq', q: 'What was Grandpa’s surprise for the twins?', options: [ 'A new bike', 'His old notebook and seeds', 'A trip to Cairo', 'Money' ], answer: 1, explain: 'He gave them his old garden drawings and seeds.', lesson: 'u5l5' },
          { type: 'mcq', q: 'In an AABB poem, which lines rhyme?', options: [ '1 and 2, 3 and 4', 'only 2 and 4', '1 and 4', 'none' ], answer: 0, explain: 'A with A and B with B.', lesson: 'u5l6' },
          { type: 'truefalse', q: 'In an ABCB poem, only lines 2 and 4 rhyme.', answer: true, explain: 'Like tall / wall in "The Garden Wakes".', lesson: 'u5l7' }
        ]
      }
    ]
  });
})(window.G6);
