/* English, Grade 6 primary, first term.
   Structure, topics, target words and grammar follow the Ministry's Primary 6 English student book, Term 1
   (Ministry of Education and Technical Education, Egypt, edition 2025/2026). All texts, dialogues, stories,
   examples and questions below were written for this demo; nothing is copied from the book. */
(function (G6) {
  var PIC = function (name) { return 'media/english/pics/' + name; };
  var SAY = function (word) { return 'media/english/words/' + word.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.mp3'; };
  var card = function (front, en, ar, pic, example) {
    return { front: front, back: { en: en, ar: ar }, image: PIC(pic), audio: SAY(front), example: example };
  };
  var soon = function (id, no, en, ar) { return { id: id, no: no, title: { en: en, ar: ar }, ready: false }; };

  G6.subject({
    id: 'english',
    title: { en: 'English', ar: 'اللغة الإنجليزية' },
    color: 'orange',
    icon: 'assets/icons/english/subject-english.svg',
    contentLang: 'en',
    source: {
      en: 'Egyptian curriculum, Grade 6 primary, first term: the Ministry of Education and Technical Education student book "English, Primary 6, Term 1" (edition 2025/2026, the latest one published). Units, topics, key words and grammar follow the book; all texts, dialogues and questions are new.',
      ar: 'منهج الصف السادس الابتدائي، الفصل الدراسي الأول: كتاب الطالب "English, Primary 6, Term 1" من وزارة التربية والتعليم والتعليم الفني (طبعة 2025/2026، أحدث طبعة منشورة). الوحدات والموضوعات والكلمات والقواعد من الكتاب، أما النصوص والحوارات والأسئلة فمكتوبة من جديد.'
    },
    units: [

      /* ------------------------------------------------------------------ UNIT 1 */
      {
        id: 'u1', no: 1, theme: 1,
        title: { en: 'Amazing Places in Egypt', ar: 'أماكن مدهشة في مصر' },
        summary: { en: 'Talk about places, activities and daily life in Egypt, and use the present simple.', ar: 'تتحدث عن الأماكن والأنشطة والحياة اليومية في مصر، وتستخدم زمن المضارع البسيط.' },
        image: PIC('pyramids.webp'),
        lessons: [
          {
            id: 'u1l1', no: '1',
            title: { en: 'A Day in Egypt', ar: 'يوم في مصر' },
            minutes: 15, ready: true,
            objectives: [
              'Say what people do on a day out in Egypt',
              'Understand a dialogue about a day in Cairo',
              'Use the phrases buy souvenirs, make furniture, play music, visit ancient sites and take photos'
            ],
            vocab: [
              { en: 'buy souvenirs', ar: 'يشتري هدايا تذكارية' }, { en: 'make furniture', ar: 'يصنع الأثاث' },
              { en: 'play music', ar: 'يعزف الموسيقى' }, { en: 'walk to a small museum', ar: 'يمشي إلى متحف صغير' },
              { en: 'visit ancient sites', ar: 'يزور المواقع الأثرية' }, { en: 'take photos', ar: 'يلتقط الصور' }
            ],
            slides: [
              { type: 'cards', title: 'New words: a day out',
                text: 'Tap a card to turn it over. Tap the sound to hear the words.',
                hint: { en: 'Turn every card and listen.', ar: 'اقلب كل بطاقة واستمع إلى نطق الكلمات.' },
                cards: [
                  card('buy souvenirs', 'buy small things to remember a trip', 'يشتري هدايا تذكارية', 'khan.webp', 'Tourists buy souvenirs in Khan El Khalili.'),
                  card('make furniture', 'make tables, chairs and beds', 'يصنع الأثاث', 'om-saw.svg', 'Carpenters in Damietta make beautiful furniture.'),
                  card('play music', 'make songs with a drum, an oud or a flute', 'يعزف الموسيقى', 'om-music.svg', 'My uncle plays music at weddings.'),
                  card('walk to a small museum', 'go on foot to a small building with old and special things', 'يمشي إلى متحف صغير', 'om-museum.svg', 'After lunch, we walk to a small museum.'),
                  card('visit ancient sites', 'go to very old places, like the pyramids', 'يزور المواقع الأثرية', 'om-pyramid.svg', 'Many visitors come to Luxor to visit ancient sites.'),
                  card('take photos', 'make pictures with a camera or a phone', 'يلتقط الصور', 'om-camera.svg', 'I always take photos of the Nile.')
                ] },
              { type: 'video', title: 'Watch: amazing places in Egypt',
                text: 'Watch a short tour of six places. Which one do you want to visit?',
                src: 'media/english/u1-places.mp4', poster: 'media/english/u1-places.webp',
                chapters: [
                  { at: '0:00', h: 'Giza' }, { at: '0:09', h: 'Khan El Khalili' }, { at: '0:18', h: 'Alexandria' },
                  { at: '0:26', h: 'Luxor' }, { at: '0:33', h: 'Aswan' }, { at: '0:39', h: 'Ras Mohamed' }
                ],
                transcript: [
                  { at: '0:00', t: 'The Pyramids of Giza are more than four thousand five hundred years old. People from all over the world visit them.' },
                  { at: '0:09', t: 'In Khan El Khalili in Cairo, visitors buy souvenirs, like lamps, scarves and small pyramids.' },
                  { at: '0:18', t: 'In Alexandria, families walk by the sea and take photos of the Citadel of Qaitbay.' },
                  { at: '0:26', t: 'Luxor is full of ancient sites. The Karnak temples are huge and very old.' },
                  { at: '0:33', t: 'In Aswan, you can sail on the Nile in a felucca.' },
                  { at: '0:39', t: 'In South Sinai, people snorkel over the coral reefs of Ras Mohamed. Which place do you want to visit?' }
                ] },
              { type: 'audio', title: 'Listen: a day out in Cairo',
                text: 'Nour shows her cousin Adam around Cairo. Listen to their plan.',
                src: 'media/english/u1l1-dialogue.mp3', image: PIC('khan.webp'),
                listenFor: [ 'Where visitors buy souvenirs', 'What Adam wants to buy', 'When they will visit the pyramids' ],
                transcript: [
                  { who: 'Nour', t: 'Welcome to Cairo, Adam! What do you want to do today?' },
                  { who: 'Adam', t: 'Everything! What do people usually do on a day out here?' },
                  { who: 'Nour', t: 'First, we can go to Khan El Khalili. Visitors buy souvenirs there, like lamps and small pyramids.' },
                  { who: 'Adam', t: 'Great. I want to buy a present for my mum.' },
                  { who: 'Nour', t: 'Then we can walk to a small museum near the market. It has old coins and glass lamps.' },
                  { who: 'Adam', t: 'Do people make things in the old streets too?' },
                  { who: 'Nour', t: 'Yes. Carpenters make furniture by hand, and in the evening some people play music in the cafés.' },
                  { who: 'Adam', t: 'And the pyramids? I really want to visit the ancient sites.' },
                  { who: 'Nour', t: 'We can go to Giza tomorrow morning. Bring your phone and take photos!' }
                ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'Where do visitors buy souvenirs?',
                options: [ 'In Khan El Khalili', 'In Giza', 'In the small museum', 'In Alexandria' ], answer: 0,
                explain: 'Nour says: "Visitors buy souvenirs there", in Khan El Khalili.' },
              { type: 'truefalse', title: 'True or false?',
                statements: [
                  { s: 'Adam wants to buy a present for his mum.', answer: true },
                  { s: 'The small museum is far from the market.', answer: false, explain: 'It is near the market. They can walk there.' },
                  { s: 'In the old streets, carpenters make furniture by hand.', answer: true },
                  { s: 'They will visit the pyramids this evening.', answer: false, explain: 'They will go to Giza tomorrow morning.' }
                ] },
              { type: 'match', title: 'Match the phrase to its meaning',
                pairs: [
                  { a: 'buy souvenirs', b: 'get small presents to remember a trip' },
                  { a: 'make furniture', b: 'build tables, chairs and beds' },
                  { a: 'visit ancient sites', b: 'go to very old places' },
                  { a: 'take photos', b: 'use a camera or a phone' },
                  { a: 'play music', b: 'make songs with a drum or an oud' }
                ] },
              { type: 'blanks', title: 'Complete the sentences',
                text: 'Use the words in the box. One word is extra.',
                sentence: 'Tourists come to Luxor to [[visit]] the ancient sites.\nMy cousin likes to [[take]] photos of the Nile.\nCarpenters in Damietta [[make]] beautiful furniture.\nWe [[buy]] souvenirs at the market.',
                bank: [ 'visit', 'take', 'make', 'buy', 'play' ],
                explain: 'visit ancient sites, take photos, make furniture, buy souvenirs.' },
              { type: 'order', title: 'Build a sentence',
                text: 'Put the parts in the right order.',
                items: [ 'Every year,', 'many tourists', 'visit', 'the ancient sites', 'in Luxor.' ],
                explain: 'Every year, many tourists visit the ancient sites in Luxor.' },
              { type: 'speak', title: 'Your turn: a day out in your city',
                prompt: 'A friend is visiting your city. Tell them three things people do there on a day out.',
                hint: { en: 'Use: people usually..., visitors..., families...', ar: 'استخدم: people usually... و visitors... و families...' },
                model: 'Welcome to Alexandria! People usually walk by the sea and take photos of the Citadel of Qaitbay. Many visitors buy souvenirs in the old market. In the evening, families eat fish and listen to music.',
                audio: 'media/english/u1l1-speak.mp3', seconds: 40,
                checklist: [ 'Name your city', 'Say three things people do', 'Use the present simple: people walk, visitors buy' ] }
            ],
            recap: [
              'People buy souvenirs, visit ancient sites and take photos on a day out.',
              'Carpenters make furniture; musicians play music.',
              'We use the present simple for things people usually do.'
            ]
          },
          {
            id: 'u1l2', no: '2',
            title: { en: 'Ras Mohamed and the Present Simple', ar: 'رأس محمد والمضارع البسيط' },
            minutes: 18, ready: true,
            objectives: [
              'Read a short text about Ras Mohamed National Park',
              'Use the present simple for habits, routines and facts',
              'Add -s, -es or -ies with he, she and it'
            ],
            vocab: [
              { en: 'coral reef', ar: 'شعاب مرجانية' }, { en: 'snorkel', ar: 'يغطس بأنبوب التنفس' },
              { en: 'landscape', ar: 'منظر طبيعي' }, { en: 'marine life', ar: 'الحياة البحرية' }, { en: 'protected area', ar: 'محمية طبيعية' }
            ],
            slides: [
              { type: 'cards', title: 'New words: under the sea',
                text: 'Listen and repeat each word.',
                cards: [
                  card('coral reef', 'hard, colorful rocks in the sea, made by tiny sea animals', 'شعاب مرجانية', 'om-coral.svg', 'Coral reefs are like gardens under the sea.'),
                  card('snorkel', 'swim with a mask and a tube to look at fish', 'يغطس بأنبوب التنفس', 'om-snorkel.svg', 'We snorkel near the beach every morning.'),
                  card('landscape', 'everything you see in a place: land, mountains, sea and sky', 'منظر طبيعي', 'om-landscape.svg', 'The mountains and the blue sea make a beautiful landscape.'),
                  card('marine life', 'all the animals and plants in the sea', 'الحياة البحرية', 'om-fish.svg', 'Ras Mohamed is famous for its marine life.'),
                  card('sea turtle', 'a big turtle that lives in the sea', 'سلحفاة بحرية', 'om-turtle.svg', 'A sea turtle swims slowly near the reef.')
                ] },
              { type: 'concept', title: 'Read: Ras Mohamed National Park',
                text: 'Read about a famous place in South Sinai.',
                image: PIC('rasmohamed.webp'),
                points: [
                  { h: 'Where is it?', t: 'Ras Mohamed is at the southern tip of Sinai, near Sharm El Sheikh. Here, the Gulf of Suez and the Gulf of Aqaba meet.' },
                  { h: 'What can you see?', t: 'The water is clear and blue. Under the water, there are coral reefs and hundreds of kinds of fish. Sea turtles and dolphins swim there too.' },
                  { h: 'What do visitors do?', t: 'Visitors swim, snorkel and dive. Some people walk on the beach and enjoy the landscape of mountains and sea.' },
                  { h: 'A protected area', t: 'Visitors don\'t touch the coral, and they don\'t leave rubbish. Rangers check that everyone follows the rules.' }
                ],
                note: 'In 1983, Ras Mohamed became the first protected area in Egypt.' },
              { type: 'truefalse', title: 'Read and decide',
                statements: [
                  { s: 'Ras Mohamed is in the north of Sinai.', answer: false, explain: 'It is at the southern tip of Sinai.' },
                  { s: 'Visitors can snorkel and dive there.', answer: true },
                  { s: 'Visitors can take some coral home.', answer: false, explain: 'It is a protected area. Visitors don\'t touch the coral.' },
                  { s: 'Sea turtles swim in the sea at Ras Mohamed.', answer: true }
                ] },
              { type: 'concept', title: 'Grammar: the present simple',
                text: 'We use the present simple for habits, routines and facts.',
                hint: { en: 'With he, she and it, the verb gets -s.', ar: 'نستخدم المضارع البسيط للعادات والحقائق. مع he / she / it نضيف s إلى الفعل.' },
                points: [
                  { h: 'Habits and routines', t: 'I **swim** every Friday. They **visit** Sinai every summer.' },
                  { h: 'he / she / it + s', t: 'Omar **takes** photos. The park **has** many animals.' },
                  { h: 'Negative', t: 'I **don\'t** dive. She **doesn\'t** dive.' },
                  { h: 'Questions', t: '**Do** you snorkel? **Does** Nour like fish? Yes, she does.' },
                  { h: 'Time words', t: 'always, usually, often, sometimes, never, every day, every year' }
                ],
                note: 'After does and doesn\'t, the verb has no -s: She doesn\'t **swim**. Does he **swim**?' },
              { type: 'table', title: 'Verbs with he, she and it',
                head: [ 'I / you / we / they', 'he / she / it', 'Rule' ],
                rows: [
                  [ 'visit', 'visits', 'add -s' ],
                  [ 'play', 'plays', 'vowel + y: add -s' ],
                  [ 'watch', 'watches', 'after ch, sh, s, x: add -es' ],
                  [ 'go', 'goes', 'go and do: add -es' ],
                  [ 'study', 'studies', 'consonant + y: change y to -ies' ],
                  [ 'have', 'has', 'a special verb' ]
                ],
                note: 'I, you, we and they never take -s: We **live** in Cairo.' },
              { type: 'sort', title: 'Sort the verbs by their ending',
                text: 'How does each verb end with he, she and it?',
                groups: [ '+ s', '+ es', '+ ies' ],
                items: [
                  { t: 'swims', g: 0 }, { t: 'takes', g: 0 }, { t: 'plays', g: 0 },
                  { t: 'watches', g: 1 }, { t: 'goes', g: 1 }, { t: 'fixes', g: 1 },
                  { t: 'studies', g: 2 }, { t: 'carries', g: 2 }, { t: 'flies', g: 2 }
                ],
                explain: 'Most verbs add -s. After ch, sh, s, x and o, add -es. Consonant + y becomes -ies.' },
              { type: 'blanks', title: 'Write the correct form',
                text: 'Type the verb in the present simple.',
                sentence: 'My uncle [[travels]] (travel) to Sinai every summer.\nMy sister [[watches]] (watch) the fish from the boat.\nSea turtles [[live]] (live) near the coral reefs.\nOmar [[doesn\'t dive|does not dive]] (not dive) in deep water.',
                explain: 'My uncle and my sister are he/she, so add -s or -es. "Sea turtles" is plural: no -s. Negative: doesn\'t + verb.' },
              { type: 'spot', title: 'Listen and find the mistake',
                text: 'Listen, then read. One word is wrong.',
                audio: 'media/english/u1l2-spot.mp3',
                passage: 'Bedouins lives near Ras Mohamed. They know the desert very well.',
                question: 'Which word is wrong?',
                options: [ 'Bedouins', 'lives', 'know', 'well' ], answer: 1,
                explain: '"Bedouins" is plural, so the verb has no -s: Bedouins **live** near Ras Mohamed.' },
              { type: 'mcq', title: 'Choose the correct question',
                question: 'Which question is correct?',
                options: [ 'Does Ayman enjoys diving?', 'Does Ayman enjoy diving?', 'Do Ayman enjoy diving?', 'Is Ayman enjoy diving?' ], answer: 1,
                explain: 'Does + he/she/a name + verb with no -s: Does Ayman **enjoy** diving?' },
              { type: 'order', title: 'Build a question',
                items: [ 'Does', 'your brother', 'take', 'photos', 'of the fish?' ],
                explain: 'Does your brother take photos of the fish?' }
            ],
            recap: [
              'Ras Mohamed is a protected area in South Sinai, famous for coral reefs and marine life.',
              'Present simple: I swim, she swims. Don\'t / doesn\'t + verb.',
              'Questions: Do you...? Does he...? The verb after does has no -s.'
            ]
          },
          {
            id: 'u1l3', no: '3',
            title: { en: 'Around Egypt: Village Life and the /eə/ Sound', ar: 'حول مصر: الحياة في القرية وصوت /eə/' },
            minutes: 17, ready: true,
            objectives: [
              'Understand four short talks about life in Egyptian villages',
              'Use village words: catch, harvest, spin, weave, dye, loom',
              'Hear and say the /eə/ sound in words like bear, chair and where'
            ],
            vocab: [
              { en: 'accompany', ar: 'يرافق' }, { en: 'catch', ar: 'يصطاد / يمسك' }, { en: 'fishing net', ar: 'شبكة صيد' },
              { en: 'harvest', ar: 'يحصد' }, { en: 'wool', ar: 'صوف' }, { en: 'weave', ar: 'ينسج' }, { en: 'loom', ar: 'نَوْل' }, { en: 'dye', ar: 'يصبغ' }
            ],
            slides: [
              { type: 'cards', title: 'New words: village life',
                text: 'Tap a card to turn it over. Tap the sound and repeat.',
                cards: [
                  card('accompany', 'go somewhere with another person', 'يرافق', 'om-walk.svg', 'I accompany my grandfather to the market.'),
                  card('catch', 'take and hold something, like a fish', 'يصطاد / يمسك', 'om-fish2.svg', 'Fishermen catch fish early in the morning.'),
                  card('fishing net', 'a net that fishermen use to catch fish', 'شبكة صيد', 'om-fishpole.svg', 'My uncle cleans his fishing net every evening.'),
                  card('harvest', 'pick or cut the crops when they are ready', 'يحصد', 'om-sheaf.svg', 'Farmers harvest the wheat in May.'),
                  card('wool', 'the soft hair of a sheep', 'صوف', 'om-sheep.svg', 'Warm scarves are made of wool.'),
                  card('weave', 'make cloth or a carpet by crossing threads', 'ينسج', 'om-yarn.svg', 'My aunt weaves colorful scarves.'),
                  card('loom', 'a machine for making cloth or carpets', 'نَوْل', 'om-thread.svg', 'The old wooden loom is in the front room.'),
                  card('dye', 'change the color of cloth or wool with a special liquid', 'يصبغ', 'om-palette.svg', 'They dye the wool red, blue and yellow.')
                ] },
              { type: 'audio', title: 'Listen: four village voices',
                text: 'Ms. Hoda\'s class is making a project called "Villages of Egypt". Four students talk about their villages.',
                src: 'media/english/u1l3-villages.mp3', image: PIC('om-sheaf.svg'),
                listenFor: [ 'Who goes fishing', 'What Malak\'s family grows', 'What Sherif\'s family makes' ],
                transcript: [
                  { who: 'Ms. Hoda', t: 'Good morning, class. Four of you will tell us about your villages. Rana, you start.' },
                  { who: 'Rana', t: 'I live in a small village near Lake Burullus in Kafr El Sheikh. Most villagers are fishermen. On Fridays, I accompany my father in his boat. He catches fish with a big fishing net.' },
                  { who: 'Malak', t: 'My village is in Qena, in Upper Egypt. My family grows sugar cane. In winter, everybody helps to harvest the crop.' },
                  { who: 'Sherif', t: 'I\'m from Akhmim in Sohag. My family weaves cloth on a wooden loom. My grandmother spins the cotton, and my mother dyes it blue and red.' },
                  { who: 'Ziad', t: 'I live in Tunis village in Fayoum. People here make pots from clay. In the evening, we sit by the lake and enjoy the cool breeze.' },
                  { who: 'Ms. Hoda', t: 'Thank you! Every village has its own work.' }
                ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'What does Rana do on Fridays?',
                options: [ 'She harvests sugar cane.', 'She goes fishing with her father.', 'She weaves scarves.', 'She makes clay pots.' ], answer: 1,
                explain: 'Rana says: "On Fridays, I accompany my father in his boat."' },
              { type: 'match', title: 'Who does what?',
                text: 'Match each student to the work in their village.',
                pairs: [
                  { a: 'Rana', b: 'Fishermen catch fish with nets.' },
                  { a: 'Malak', b: 'Families harvest sugar cane.' },
                  { a: 'Sherif', b: 'Families weave cloth on looms.' },
                  { a: 'Ziad', b: 'People make pots from clay.' }
                ],
                explain: 'Rana: Kafr El Sheikh (fishing). Malak: Qena (sugar cane). Sherif: Akhmim (weaving). Ziad: Fayoum (pottery).' },
              { type: 'blanks', title: 'Complete the sentences',
                text: 'Use the words in the box. One word is extra.',
                sentence: 'In winter, farmers [[harvest]] the sugar cane.\nMy grandmother [[spins]] the cotton into thread.\nWe [[dye]] the wool with natural colors.\nMy brother and I [[accompany]] our father to the lake.',
                bank: [ 'harvest', 'spins', 'dye', 'accompany', 'catches' ],
                explain: 'harvest the crop, spin cotton, dye wool, accompany someone. "My grandmother" is she, so the verb is spins.' },
              { type: 'concept', title: 'Sounds: /eə/ as in bear',
                text: 'Some words have the long sound /eə/. Say "air". That is the sound!',
                hint: { en: 'The sound /eə/ is the sound in "air".', ar: 'صوت /eə/ هو الصوت الذي تسمعه في كلمة air. له أكثر من طريقة في الكتابة.' },
                points: [
                  { h: 'air', t: 'chair, hair, fair, airport, stairs' },
                  { h: 'are', t: 'square, share, care, scared' },
                  { h: 'ear', t: 'bear, pear, wear' },
                  { h: 'ere / eir', t: 'where, there, their' }
                ],
                note: 'Be careful: hear, near, dear and here have a different sound, /ɪə/.' },
              { type: 'cards', title: 'Listen: the /eə/ sound',
                text: 'Tap the sound and repeat each word.',
                cards: [
                  card('bear', 'a big, strong animal with thick fur', 'دُب', 'om-bear.svg', 'A brown bear is very strong.'),
                  card('chair', 'a seat for one person', 'كرسي', 'om-chair.svg', 'Please sit on this chair.'),
                  card('pear', 'a sweet green or yellow fruit', 'كمثرى', 'om-pear.svg', 'I eat a pear after lunch.'),
                  card('airport', 'a place where planes land and take off', 'مطار', 'om-airplane.svg', 'We met Grandpa at the airport.'),
                  card('wear', 'have clothes on your body', 'يرتدي', 'om-tshirt.svg', 'I wear a jacket in winter.')
                ] },
              { type: 'sort', title: 'Which words have /eə/?',
                text: 'Say each word aloud. Does it sound like "bear"?',
                groups: [ '/eə/ like bear', 'a different sound' ],
                items: [
                  { t: 'square', g: 0 }, { t: 'where', g: 0 }, { t: 'hair', g: 0 }, { t: 'scared', g: 0 },
                  { t: 'near', g: 1 }, { t: 'here', g: 1 }, { t: 'car', g: 1 }, { t: 'hear', g: 1 }
                ],
                explain: 'square, where, hair and scared have /eə/. near, here and hear have /ɪə/. car has /ɑː/.' },
              { type: 'mcq', title: 'Listen and choose',
                text: 'Play the sound, then choose.',
                audio: SAY('chair'),
                question: 'Which word has the same sound as "chair"?',
                options: [ 'fear', 'stairs', 'ear', 'far' ], answer: 1,
                explain: 'chair and stairs both have /eə/. fear and ear have /ɪə/; far has /ɑː/.' },
              { type: 'speak', title: 'Your turn: life in a village',
                prompt: 'Talk about a village you know, or imagine one. Say where it is and what people do there.',
                hint: { en: 'Use: I live in..., People here..., My family...', ar: 'استخدم: I live in... و People here... و My family...' },
                model: 'My grandparents live in a village in Menoufia. Most people there are farmers. They grow corn and vegetables. In summer, they harvest the crops together. In the evening, families sit outside and enjoy the cool breeze.',
                audio: 'media/english/u1l3-speak.mp3', seconds: 45,
                checklist: [ 'Where the village is', 'Two things people do there', 'Present simple: people grow, they harvest' ] }
            ],
            recap: [
              'Villagers catch fish, harvest crops, spin and dye wool, and weave on looms.',
              'The /eə/ sound: bear, chair, square, where.',
              'hear, near and here have a different sound.'
            ]
          },
          {
            id: 'u1l4', no: '4',
            title: { en: 'A Day at My School: an Informal Email', ar: 'يوم في مدرستي: رسالة بريد إلكتروني غير رسمية' },
            minutes: 17, ready: true,
            objectives: [
              'Read an informal email about a school day',
              'Know the parts of an informal email',
              'Plan an email to a friend about your own school day'
            ],
            vocab: [
              { en: 'pack my schoolbag', ar: 'أجهّز حقيبتي المدرسية' }, { en: 'stand in line', ar: 'يقف في طابور' },
              { en: 'salute the flag', ar: 'يحيي العلم' }, { en: 'national anthem', ar: 'النشيد الوطني' },
              { en: 'take out books', ar: 'يُخرج الكتب' }, { en: 'chat', ar: 'يدردش' }, { en: 'typical', ar: 'نموذجي / معتاد' }
            ],
            slides: [
              { type: 'cards', title: 'New words: my school day',
                text: 'Tap each card and repeat.',
                cards: [
                  card('pack my schoolbag', 'put my books and pens in my bag', 'أجهّز حقيبتي المدرسية', 'om-backpack.svg', 'I pack my schoolbag every night.'),
                  card('stand in line', 'stand one behind the other', 'يقف في طابور', 'om-walk.svg', 'We stand in line in the playground.'),
                  card('salute the flag', 'raise your hand to show respect to the flag', 'يحيي العلم', 'om-egyptflag.svg', 'Every morning, we salute the flag.'),
                  card('national anthem', 'the special song of a country', 'النشيد الوطني', 'om-music.svg', 'We sing the national anthem together.'),
                  card('take out books', 'take books out of your bag', 'يُخرج الكتب', 'om-books.svg', 'Take out your books, please.'),
                  card('chat', 'talk in a friendly way', 'يدردش', 'om-speaking.svg', 'I chat with my friends at break.')
                ] },
              { type: 'audio', title: 'Listen and read: Omar\'s email',
                text: 'Omar writes to his cousin Tarek, who lives in Aswan. Listen and follow.',
                src: 'media/english/u1l4-email.mp3', image: PIC('om-email.svg'),
                listenFor: [ 'What Omar does before school', 'What happens in the playground', 'Omar\'s favourite subject' ],
                transcript: [
                  { who: 'Omar', t: 'Subject: A typical day at my school' },
                  { who: 'Omar', t: 'Hi Tarek! How are you? I hope you\'re doing well. Here is my school day.' },
                  { who: 'Omar', t: 'I wake up at half past six and get dressed. I pack my schoolbag and have breakfast with my sister. The school bus comes at a quarter past seven.' },
                  { who: 'Omar', t: 'At school, we stand in line in the playground. We salute the flag and sing the national anthem. Lessons begin at eight o\'clock.' },
                  { who: 'Omar', t: 'My favourite subject is science, because we do experiments. Maths is a bit tricky, but I always try my best. At break, I play football and chat with my friends. School ends at two o\'clock.' },
                  { who: 'Omar', t: 'What about you? Please write back soon. Bye for now, Omar.' }
                ] },
              { type: 'mcq', title: 'Check your reading',
                question: 'What does Omar do in the playground before lessons?',
                options: [ 'He plays football.', 'He takes out his books.', 'He salutes the flag and sings the national anthem.', 'He has breakfast.' ], answer: 2,
                explain: 'Omar writes: "We stand in line in the playground. We salute the flag and sing the national anthem."' },
              { type: 'truefalse', title: 'True or false?',
                statements: [
                  { s: 'Omar wakes up at half past six.', answer: true },
                  { s: 'Omar walks to school.', answer: false, explain: 'He goes by bus. "The school bus comes at a quarter past seven."' },
                  { s: 'Omar thinks maths is a bit tricky.', answer: true },
                  { s: 'School ends at three o\'clock.', answer: false, explain: 'School ends at two o\'clock.' }
                ] },
              { type: 'table', title: 'The parts of an informal email',
                text: 'An informal email is a message to a friend or someone in your family.',
                hint: { en: 'Informal = friendly, for people you know well.', ar: 'الرسالة غير الرسمية نكتبها لصديق أو لشخص نعرفه جيدًا، بلغة ودودة.' },
                head: [ 'Part', 'What it does', 'Example' ],
                rows: [
                  [ 'To / From / Subject', 'who gets it, who sends it, what it is about', 'Subject: A typical day at my school' ],
                  [ 'Greeting', 'says hello', 'Hi Tarek!' ],
                  [ 'Opening', 'a friendly first line', 'How are you? I hope you\'re doing well.' ],
                  [ 'Main body', 'your news, in short paragraphs', 'I wake up at half past six...' ],
                  [ 'Friendly closing', 'asks for a reply and says goodbye', 'Please write back soon. Bye for now,' ],
                  [ 'Signature', 'your name', 'Omar' ]
                ],
                note: 'In informal emails we use short forms: I\'m, you\'re, what\'s, don\'t.' },
              { type: 'sort', title: 'Informal or formal?',
                text: 'Which phrases are for a friend? Which are for a head teacher or a company?',
                groups: [ 'Informal (to a friend)', 'Formal' ],
                items: [
                  { t: 'Hi Hana!', g: 0 }, { t: 'Bye for now,', g: 0 }, { t: 'Lots of love,', g: 0 }, { t: 'What about you?', g: 0 },
                  { t: 'Dear Mr. Adel,', g: 1 }, { t: 'Yours sincerely,', g: 1 }, { t: 'I am writing to ask about...', g: 1 }, { t: 'Kind regards,', g: 1 }
                ],
                explain: 'Friendly phrases and short forms are informal. "Dear Mr...", "Yours sincerely" and "I am writing to..." are formal.' },
              { type: 'order', title: 'Put the email in order',
                items: [ 'Hi Salma!', 'How are you? I hope you\'re doing well.', 'Here is my news: we have a new school library!', 'What about you? Do you like reading?', 'Please write back soon.', 'Bye for now,', 'Nour' ],
                explain: 'Greeting, opening, main body, a question, friendly closing, goodbye, signature.' },
              { type: 'blanks', title: 'My routine',
                text: 'Type the verb in the present simple.',
                sentence: 'I [[wake]] (wake) up at six o\'clock every day.\nMy sister [[packs]] (pack) her schoolbag at night.\nLessons [[begin]] (begin) at eight.\nOur teacher [[doesn\'t give|does not give]] (not give) us homework on Thursdays.',
                explain: 'Routines use the present simple. I / lessons: no -s. My sister: packs. Negative with he/she: doesn\'t + verb.' },
              { type: 'spot', title: 'Listen and find the mistake',
                text: 'Listen, then read. One word is wrong.',
                audio: 'media/english/u1l4-spot.mp3',
                passage: 'Hi Mazen! Our school day start at eight o\'clock. Then we have maths and English.',
                question: 'Which word is wrong?',
                options: [ 'Hi', 'start', 'eight', 'have' ], answer: 1,
                explain: '"Our school day" is it, so we add -s: Our school day **starts** at eight o\'clock.' },
              { type: 'speak', title: 'Plan your email',
                prompt: 'Say the email you will write to a friend about your school day. Start with a greeting and end with a friendly closing.',
                hint: { en: 'Greeting, opening, three things you do, a question, closing.', ar: 'ابدأ بالتحية، ثم جملة افتتاحية، ثم ثلاثة أشياء تفعلها، ثم سؤال، ثم ختام ودود.' },
                model: 'Hi Ali! How are you? I hope you\'re doing well. Here\'s a typical day at my school. We stand in line and salute the flag at half past seven. My favourite lesson is English. At break, I chat with my friends in the playground. What about you? Please write back soon. Bye for now, Karim.',
                audio: 'media/english/u1l4-speak.mp3', seconds: 50,
                checklist: [ 'A greeting and a friendly opening', 'Three things you do at school', 'A question for your friend', 'A friendly closing and your name' ] }
            ],
            recap: [
              'An informal email: greeting, opening, main body, friendly closing, signature.',
              'Friendly phrases: Hi..., I hope you\'re doing well, Please write back soon, Bye for now.',
              'Use the present simple for your daily routine.'
            ]
          },
          {
            id: 'u1l5', no: '5',
            title: { en: 'Think and Create: a Poster About My Governorate', ar: 'فكّر وابتكر: ملصق عن محافظتي' },
            minutes: 16, ready: true,
            objectives: [
              'Know the three parts of a good poster',
              'Write clear, detailed sentences about daily life',
              'Plan and present a poster about your governorate'
            ],
            vocab: [
              { en: 'governorate', ar: 'محافظة' }, { en: 'main header', ar: 'العنوان الرئيسي' },
              { en: 'detailed description', ar: 'وصف تفصيلي' }, { en: 'daily life', ar: 'الحياة اليومية' }
            ],
            slides: [
              { type: 'concept', title: 'What makes a good poster?',
                text: 'A poster shows information quickly. People should understand it from a few steps away.',
                hint: { en: 'Three parts: a header, pictures and sentences.', ar: 'الملصق الجيد له ثلاثة أجزاء: عنوان رئيسي، وصور أو رسوم، ووصف تفصيلي.' },
                icon: PIC('om-picture.svg'),
                points: [
                  { h: '1. Main header', t: 'A clear, big title at the top: "Explore Daily Life in Ismailia".' },
                  { h: '2. Pictures or drawings', t: 'Pictures that show the ideas: a ship, a farm, a family meal.' },
                  { h: '3. Detailed description', t: 'Short sentences with details: who, what, where and when.' }
                ],
                note: 'A governorate is one of the 27 big areas of Egypt, like Giza, Aswan or Ismailia.' },
              { type: 'diagram', title: 'Look at a model poster',
                text: 'Tap each number to read about a part of the poster.',
                image: 'media/english/u1l5-poster.svg',
                spots: [
                  { x: 50, y: 7, h: 'Main header', t: 'Big, clear and easy to read from far away.' },
                  { x: 25, y: 33, h: 'Picture', t: 'A ship on the Suez Canal. The picture matches the sentence under it.' },
                  { x: 75, y: 33, h: 'Picture', t: 'Mangoes from the farms. Ismailia is famous for its mangoes.' },
                  { x: 25, y: 80, h: 'Detailed description', t: 'Short sentences with details: "In the evening, families walk by Lake Timsah."' },
                  { x: 75, y: 80, h: 'Detailed description', t: 'Each box has one idea and one or two sentences.' }
                ] },
              { type: 'audio', title: 'Listen: Salma presents her poster',
                text: 'Salma made a poster about daily life in Aswan. Listen to her talk.',
                src: 'media/english/u1l5-talk.mp3', image: PIC('felucca.webp'),
                listenFor: [ 'What farmers grow in Aswan', 'What the Nubian houses look like', 'What families do in the evening' ],
                transcript: [
                  { who: 'Salma', t: 'Hello, everyone. My poster is called "Explore Daily Life in Aswan". Aswan is in the far south of Egypt, on the Nile.' },
                  { who: 'Salma', t: 'People in Aswan wake up early, because the afternoon is very hot. Many farmers grow dates, sugar cane and hibiscus.' },
                  { who: 'Salma', t: 'In the Nubian villages, the houses are painted in bright colors, like blue, yellow and pink.' },
                  { who: 'Salma', t: 'Some people work with tourists. They sail feluccas on the Nile or take visitors to old temples.' },
                  { who: 'Salma', t: 'In the evening, families sit by the river and drink hot tea. Thank you for listening!' }
                ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'Why do people in Aswan wake up early?',
                options: [ 'Because the school starts at six.', 'Because the afternoon is very hot.', 'Because the tourists arrive early.', 'Because they sail at night.' ], answer: 1,
                explain: 'Salma says: "People in Aswan wake up early, because the afternoon is very hot."' },
              { type: 'match', title: 'Match the part to its example',
                pairs: [
                  { a: 'Main header', b: 'Explore Daily Life in Aswan' },
                  { a: 'Picture', b: 'a drawing of a felucca on the Nile' },
                  { a: 'Detailed description', b: 'Many farmers grow dates and sugar cane.' },
                  { a: 'Governorate', b: 'a big area of Egypt, like Aswan or Giza' }
                ] },
              { type: 'sort', title: 'Is it a good poster sentence?',
                text: 'Good sentences give clear details. Weak sentences say very little.',
                groups: [ 'Detailed and clear', 'Too short or not clear' ],
                items: [
                  { t: 'Fishermen go out on the lake at sunrise.', g: 0 },
                  { t: 'Many families grow cotton and vegetables.', g: 0 },
                  { t: 'Tourists visit the old temples in the morning.', g: 0 },
                  { t: 'It is nice.', g: 1 },
                  { t: 'People do things.', g: 1 },
                  { t: 'Good place good food.', g: 1 }
                ],
                explain: 'A good sentence says who does what, and often where or when.' },
              { type: 'blanks', title: 'Complete the poster',
                text: 'Use the words in the box.',
                sentence: 'Many people [[work]] on farms.\nThey [[grow]] mangoes and strawberries.\nSome people [[watch]] the big ships on the canal.\nAt noon, families [[eat]] lunch together.',
                bank: [ 'work', 'grow', 'watch', 'eat' ],
                explain: 'Daily life is a routine, so we use the present simple: people work, they grow, families eat.' },
              { type: 'order', title: 'How to make your poster',
                text: 'Put the steps in order.',
                items: [ 'Choose your governorate.', 'Find facts about daily life there.', 'Write a clear main header.', 'Draw or find pictures.', 'Write a detailed sentence for each picture.', 'Share your poster with the class.' ],
                explain: 'Plan first, then the header, the pictures and the sentences. Share it at the end.' },
              { type: 'speak', title: 'Present your poster plan',
                prompt: 'Present a poster about daily life in your governorate. Say the header and describe three pictures.',
                hint: { en: 'Start with: My poster is called...', ar: 'ابدأ بقولك: My poster is called... ثم صف ثلاث صور.' },
                model: 'My poster is called "Explore Daily Life in Damietta". The first picture shows a carpenter. Many people in Damietta make furniture. The second picture shows fishing boats. Fishermen catch fish in the sea. The third picture shows sweets. Damietta is famous for its sweets and cheese.',
                audio: 'media/english/u1l5-speak.mp3', seconds: 50,
                checklist: [ 'The main header', 'Three pictures', 'A detailed sentence for each picture' ] }
            ],
            recap: [
              'A good poster has a main header, pictures and a detailed description.',
              'Each picture has one or two clear sentences.',
              'Use the present simple for daily life.'
            ]
          }
        ],
        quiz: [
          { type: 'mcq', q: 'A machine for making cloth or carpets is a...', options: [ 'net', 'loom', 'boat', 'harvest' ], answer: 1, explain: 'People weave cloth and carpets on a loom.', lesson: 'u1l3' },
          { type: 'mcq', q: 'Which word has the same sound as "bear"?', options: [ 'near', 'chair', 'car', 'hear' ], answer: 1, explain: 'bear and chair have the /eə/ sound.', lesson: 'u1l3' },
          { type: 'mcq', q: 'Which is a friendly closing for an informal email?', options: [ 'Yours sincerely,', 'Please write back soon.', 'Dear Sir,', 'I am writing to inform you.' ], answer: 1, explain: 'To a friend, we write: Please write back soon. Bye for now.', lesson: 'u1l4' },
          { type: 'truefalse', q: 'An informal email is a message to a friend or someone you know well.', answer: true, explain: 'We use friendly language and short forms like I\'m.', lesson: 'u1l4' },
          { type: 'mcq', q: 'The big, clear title at the top of a poster is the...', options: [ 'main header', 'signature', 'subject', 'picture' ], answer: 0, explain: 'A poster has a main header, pictures and a detailed description.', lesson: 'u1l5' },
          { type: 'mcq', q: 'Tourists come to Egypt to ___ the ancient sites.', options: [ 'visit', 'make', 'play', 'buy' ], answer: 0, explain: 'We say "visit ancient sites".', lesson: 'u1l1' },
          { type: 'mcq', q: 'Carpenters in Damietta ___ furniture.', options: [ 'take', 'make', 'play', 'walk' ], answer: 1, explain: 'We say "make furniture".', lesson: 'u1l1' },
          { type: 'truefalse', q: 'A souvenir is a small thing you buy to remember a trip.', answer: true, explain: 'Yes. Visitors buy souvenirs in markets like Khan El Khalili.', lesson: 'u1l1' },
          { type: 'mcq', q: 'Hard, colorful rocks in the sea, made by tiny animals, are...', options: [ 'landscapes', 'coral reefs', 'souvenirs', 'mountains' ], answer: 1, explain: 'Coral reefs are like gardens under the sea.', lesson: 'u1l2' },
          { type: 'mcq', q: 'Bedouins ___ near Ras Mohamed.', options: [ 'lives', 'living', 'live', 'is live' ], answer: 2, explain: '"Bedouins" is plural: no -s.', lesson: 'u1l2' },
          { type: 'input', q: 'Write the verb with "she": study → she ___', answer: 'studies', accept: [ 'studies' ], explain: 'Consonant + y: change y to -ies.', lesson: 'u1l2' },
          { type: 'mcq', q: 'Choose the correct sentence.', options: [ 'She don\'t snorkel.', 'She doesn\'t snorkels.', 'She doesn\'t snorkel.', 'She not snorkel.' ], answer: 2, explain: 'doesn\'t + verb with no -s.', lesson: 'u1l2' }
        ]
      },

      /* ------------------------------------------------------------------ UNIT 2 */
      {
        id: 'u2', no: 2, theme: 1,
        title: { en: 'Our Nature', ar: 'طبيعتنا' },
        summary: { en: 'Learn about plants, weather and the Nile, and use the present continuous.', ar: 'تتعرف على النباتات والطقس ونهر النيل، وتستخدم زمن المضارع المستمر.' },
        image: PIC('felucca.webp'),
        lessons: [
          {
            id: 'u2l1', no: '1',
            title: { en: 'Caring for Plants', ar: 'العناية بالنباتات' },
            minutes: 15, ready: true,
            objectives: [
              'Learn words about plants and gardens',
              'Understand a dialogue about a roof garden',
              'Explain how to grow a plant step by step'
            ],
            vocab: [
              { en: 'weeds', ar: 'حشائش ضارة' }, { en: 'hibiscus', ar: 'الكركديه' }, { en: 'basil', ar: 'الريحان' },
              { en: 'natural fertilizer', ar: 'سماد طبيعي' }, { en: 'herbs', ar: 'أعشاب' }, { en: 'pull out', ar: 'يقتلع' }
            ],
            slides: [
              { type: 'cards', title: 'New words: in the garden',
                text: 'Listen, look and repeat.',
                cards: [
                  card('weeds', 'plants that grow where we don\'t want them', 'حشائش ضارة', 'weed.webp', 'I pull out the weeds every morning.'),
                  card('herbs', 'small plants we use in cooking, like mint and parsley', 'أعشاب', 'om-herb.svg', 'Grandma grows herbs on the balcony.'),
                  card('basil', 'a herb with green leaves and a sweet smell', 'الريحان', 'basil.webp', 'We put basil in our salad.'),
                  card('hibiscus', 'a plant with big red flowers; we make a drink from them', 'الكركديه', 'om-hibiscus.svg', 'In Ramadan, we drink cold hibiscus juice.'),
                  card('natural fertilizer', 'plant food made from old leaves and fruit peel', 'سماد طبيعي', 'compost.webp', 'Natural fertilizer makes the soil rich.'),
                  card('water the plants', 'give water to the plants', 'يروي النباتات', 'om-droplet.svg', 'We water the plants early in the morning.'),
                  card('grow', 'plant something and look after it until it is big', 'يزرع / ينمو', 'om-seedling.svg', 'Farmers grow guavas and figs.')
                ] },
              { type: 'reveal', title: 'Why do we need plants?',
                text: 'Tap each card.',
                cards: [
                  { h: 'Food', t: 'Plants give us fruit, vegetables, bread and rice.', icon: PIC('om-seedling.svg') },
                  { h: 'Clean air', t: 'Plants take in carbon dioxide and give out oxygen.', icon: PIC('om-wind.svg') },
                  { h: 'Homes for animals', t: 'Birds and insects live in trees and bushes.', icon: PIC('om-herb.svg') },
                  { h: 'Drinks and medicine', t: 'We make mint tea, hibiscus juice and some medicines from plants.', icon: PIC('om-hibiscus.svg') }
                ] },
              { type: 'audio', title: 'Listen: on the roof garden',
                text: 'Hana visits her grandpa\'s roof garden. Listen to their talk.',
                src: 'media/english/u2l1-dialogue.mp3', image: PIC('basil.webp'),
                listenFor: [ 'Three herbs Grandpa grows', 'Why he pulls out the weeds', 'When he waters the plants' ],
                transcript: [
                  { who: 'Hana', t: 'Grandpa, your roof garden looks amazing! What are you doing?' },
                  { who: 'Grandpa', t: 'I\'m checking the leaves for insects. I do it every morning.' },
                  { who: 'Hana', t: 'What do you grow up here?' },
                  { who: 'Grandpa', t: 'Herbs: mint, basil and parsley. And these red flowers are hibiscus. We dry them and make a cold drink.' },
                  { who: 'Hana', t: 'Why do you pull out these small green plants?' },
                  { who: 'Grandpa', t: 'They\'re weeds. They take water and food from my herbs.' },
                  { who: 'Hana', t: 'And what\'s in this box?' },
                  { who: 'Grandpa', t: 'Natural fertilizer. I make it from fruit peel and old leaves. It feeds the soil.' },
                  { who: 'Hana', t: 'When do you water the plants?' },
                  { who: 'Grandpa', t: 'Early in the morning, before the sun gets hot.' }
                ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'Why does Grandpa pull out the weeds?',
                options: [ 'They are too beautiful.', 'They take water and food from his herbs.', 'Hana doesn\'t like them.', 'Insects live in them.' ], answer: 1,
                explain: 'Grandpa says: "They take water and food from my herbs."' },
              { type: 'truefalse', title: 'True or false?',
                statements: [
                  { s: 'Grandpa grows mint, basil and parsley.', answer: true },
                  { s: 'He makes natural fertilizer from plastic bags.', answer: false, explain: 'He makes it from fruit peel and old leaves.' },
                  { s: 'He waters the plants at noon.', answer: false, explain: 'He waters them early in the morning, before the sun gets hot.' },
                  { s: 'The family makes a drink from hibiscus flowers.', answer: true }
                ] },
              { type: 'match', title: 'Match the word to its meaning',
                pairs: [
                  { a: 'weeds', b: 'plants that grow where we don\'t want them' },
                  { a: 'herbs', b: 'small plants we use in cooking' },
                  { a: 'natural fertilizer', b: 'food for the soil' },
                  { a: 'hibiscus', b: 'a red flower for a cold drink' },
                  { a: 'pull out', b: 'take something out of the ground' }
                ] },
              { type: 'order', title: 'How to grow basil',
                text: 'Put the steps in order.',
                items: [ 'Put soil in a small pot.', 'Plant the basil seeds.', 'Water the soil gently.', 'Put the pot in a sunny place.', 'Pull out any weeds.', 'Pick the leaves and use them in cooking.' ],
                explain: 'Soil, seeds, water, sun, weeds, and then you can pick the leaves.' },
              { type: 'blanks', title: 'Complete the sentences',
                text: 'Use the words in the box. One word is extra.',
                sentence: 'Farmers in Ismailia [[grow]] mangoes and guavas.\nWe [[water]] our plants early in the morning.\nPlease help me [[pull out]] the weeds.\nI put natural [[fertilizer]] in the soil.',
                bank: [ 'grow', 'water', 'pull out', 'fertilizer', 'care' ],
                explain: 'grow fruit, water plants, pull out weeds, natural fertilizer.' },
              { type: 'speak', title: 'Your turn: grow a plant',
                prompt: 'Tell a friend how to grow a plant, step by step.',
                hint: { en: 'Use first, next, then and finally.', ar: 'استخدم first ثم next ثم then وأخيرًا finally.' },
                model: 'First, I put soil in a pot. Next, I plant the seeds and water them. Then, I put the pot in the sun and pull out the weeds. Finally, I pick the leaves and make tea.',
                audio: 'media/english/u2l1-speak.mp3', seconds: 40,
                checklist: [ 'first, next, then, finally', 'At least three steps', 'Verbs like plant, water, pull out' ] }
            ],
            recap: [
              'Weeds take water and food from other plants, so we pull them out.',
              'Natural fertilizer feeds the soil; herbs like basil and mint are good for cooking.',
              'Use first, next, then and finally to explain steps.'
            ]
          },
          {
            id: 'u2l2', no: '2',
            title: { en: 'How\'s the Weather? The Present Continuous', ar: 'كيف حال الطقس؟ المضارع المستمر' },
            minutes: 18, ready: true,
            objectives: [
              'Describe the weather with sunny, rainy, windy, cloudy, hot and cold',
              'Use the present continuous for actions happening now',
              'Make negatives and questions with am, is and are'
            ],
            vocab: [
              { en: 'sunny', ar: 'مشمس' }, { en: 'rainy', ar: 'ممطر' }, { en: 'windy', ar: 'عاصف' },
              { en: 'cloudy', ar: 'غائم' }, { en: 'shade', ar: 'الظل' }
            ],
            slides: [
              { type: 'cards', title: 'Weather words',
                text: 'Listen and repeat.',
                cards: [
                  card('sunny', 'the sun is shining', 'مشمس', 'om-sun.svg', 'It\'s sunny in Aswan today.'),
                  card('rainy', 'rain is falling', 'ممطر', 'om-rain.svg', 'Alexandria is rainy in winter.'),
                  card('windy', 'the wind is strong', 'عاصف / به رياح', 'om-wind.svg', 'It\'s windy, so the waves are high.'),
                  card('cloudy', 'there are a lot of clouds in the sky', 'غائم', 'om-cloud.svg', 'The sky is cloudy and grey.'),
                  card('hot', 'very warm', 'حار', 'om-hot.svg', 'In summer, Luxor is very hot.'),
                  card('cold', 'not warm at all', 'بارد', 'om-cold.svg', 'Wear a jacket. It\'s cold!'),
                  card('shade', 'a cool, dark place out of the sun', 'الظل', 'om-shade.svg', 'We sit in the shade at noon.')
                ] },
              { type: 'audio', title: 'Listen: Weather Kids',
                text: 'Listen to a weather show for children.',
                src: 'media/english/u2l2-dialogue.mp3', image: PIC('om-cloud.svg'),
                listenFor: [ 'The weather in Alexandria', 'What children are doing in Cairo', 'Where people are sitting in Aswan' ],
                transcript: [
                  { who: 'Karim', t: 'Good morning, and welcome to Weather Kids! Mona is in Alexandria. Mona, what\'s the weather like there?' },
                  { who: 'Mona', t: 'Hi, Karim! It\'s cold, windy and rainy. The waves are very high. People aren\'t swimming today. They\'re staying at home and drinking hot tea.' },
                  { who: 'Karim', t: 'Here in Cairo, it\'s warm and sunny. Children are playing in the parks. What about Aswan?' },
                  { who: 'Mona', t: 'My cousin is in Aswan. She says it\'s very hot. The sun is shining, and people are sitting in the shade.' },
                  { who: 'Karim', t: 'Thanks, Mona! Remember, everyone: check the weather before you go out!' }
                ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'Where is it rainy today?',
                options: [ 'Cairo', 'Aswan', 'Alexandria' ], answer: 2,
                explain: 'Mona says it\'s cold, windy and rainy in Alexandria.' },
              { type: 'concept', title: 'Grammar: the present continuous',
                text: 'We use the present continuous for actions happening now.',
                image: PIC('om-rain.svg'),
                hint: { en: 'am / is / are + verb + ing', ar: 'نستخدم المضارع المستمر لحدث يحدث الآن: am / is / are + الفعل + ing' },
                points: [
                  { h: 'Form', t: 'am / is / are + verb + -ing: I **am reading**. They **are playing**.' },
                  { h: 'Negative', t: 'am / is / are + not: She **isn\'t wearing** a coat.' },
                  { h: 'Questions', t: '**Are** you **watching** TV? Yes, I am. What **is** he **doing**?' },
                  { h: 'Time words', t: 'now, right now, at the moment, today, Look!, Listen!' }
                ],
                note: 'Spelling: make → making, swim → swimming, play → playing.' },
              { type: 'table', title: 'Positive, negative, question',
                head: [ '', 'Positive', 'Negative', 'Question' ],
                rows: [
                  [ 'I', 'I am playing.', 'I\'m not playing.', 'Am I playing?' ],
                  [ 'he / she / it', 'She is playing.', 'She isn\'t playing.', 'Is she playing?' ],
                  [ 'we / you / they', 'They are playing.', 'They aren\'t playing.', 'Are they playing?' ]
                ] },
              { type: 'blanks', title: 'Write the present continuous',
                text: 'Type the correct form of the verb in brackets.',
                sentence: 'Look! The children [[are playing]] (play) in the park.\nDad [[is making]] (make) tea in the kitchen now.\nI [[am not wearing]] (not wear) my coat today. It\'s warm.\n[[Is]] it [[raining]] (rain) in Alexandria at the moment?',
                explain: 'am / is / are + verb + -ing. Make → making (drop the e).' },
              { type: 'sort', title: 'Now or every day?',
                text: 'Sort the sentences.',
                groups: [ 'Present simple: habits', 'Present continuous: now' ],
                items: [
                  { t: 'It rains a lot in winter.', g: 0 }, { t: 'It is raining now.', g: 1 },
                  { t: 'Omar plays football every Friday.', g: 0 }, { t: 'Omar is playing football at the moment.', g: 1 },
                  { t: 'We usually walk to school.', g: 0 }, { t: 'Look! The birds are flying over the Nile.', g: 1 },
                  { t: 'My mother drinks tea every evening.', g: 0 }, { t: 'Listen! Somebody is singing.', g: 1 }
                ],
                explain: 'every day, usually, every Friday → present simple. now, at the moment, Look!, Listen! → present continuous.' },
              { type: 'spot', title: 'Listen and find the mistake',
                audio: 'media/english/u2l2-spot.mp3',
                passage: 'It is very hot today. My friends is sitting in the shade.',
                question: 'Which word is wrong?',
                options: [ 'very', 'friends', 'is', 'shade' ], answer: 2,
                explain: '"My friends" is plural, so we use are: My friends **are** sitting in the shade.' },
              { type: 'input', title: 'Make a question',
                question: 'Make a question: (she / water / the plants / now)',
                answer: 'Is she watering the plants now?',
                accept: [ 'Is she watering the plants now?', 'Is she watering the plants now', 'Is she watering the plants?', 'Is she watering the plants' ],
                hint: 'Start with Is.',
                explain: 'Is + she + watering + the plants + now?' },
              { type: 'speak', title: 'Your turn: today\'s weather',
                prompt: 'Describe the weather in your city today. Say what people are doing.',
                model: 'Today in Mansoura, it\'s cloudy and a little cold. People are wearing jackets. Children are walking to school, and my father is drinking hot tea.',
                audio: 'media/english/u2l2-speak.mp3', seconds: 40,
                checklist: [ 'The weather: sunny, cloudy, cold...', 'Two things people are doing', 'am / is / are + -ing' ] }
            ],
            recap: [
              'Weather words: sunny, rainy, windy, cloudy, hot, cold.',
              'Present continuous = am / is / are + verb-ing, for actions happening now.',
              'Negative: isn\'t / aren\'t + -ing. Question: Is she...? Are they...?'
            ]
          },
          {
            id: 'u2l3', no: '3',
            title: { en: 'The Wonderful Nile River and the /e/ and /ɪ/ Sounds', ar: 'نهر النيل الرائع وصوتا /e/ و/ɪ/' },
            minutes: 16, ready: true,
            objectives: [
              'Read about the Nile and the animals that live in and near it',
              'Hear and say the short sounds /e/ (bed) and /ɪ/ (fish)',
              'Say three facts about the Nile'
            ],
            vocab: [
              { en: 'kingfisher', ar: 'طائر الرفراف' }, { en: 'crocodile', ar: 'تمساح' }, { en: 'tilapia', ar: 'سمك البلطي' },
              { en: 'felucca', ar: 'فلوكة' }, { en: 'flood', ar: 'فيضان' }
            ],
            slides: [
              { type: 'cards', title: 'Words about the Nile',
                text: 'Listen and repeat.',
                cards: [
                  card('kingfisher', 'a small, colorful bird that catches fish', 'طائر الرفراف', 'om-bird.svg', 'A kingfisher dives into the water to catch a fish.'),
                  card('crocodile', 'a big, dangerous animal with sharp teeth', 'تمساح', 'om-crocodile.svg', 'Crocodiles live in Lake Nasser.'),
                  card('tilapia', 'a fish that lives in the Nile; we often eat it', 'سمك البلطي', 'om-fish2.svg', 'We had grilled tilapia for lunch.'),
                  card('felucca', 'a small sailing boat on the Nile', 'فلوكة', 'felucca.webp', 'We sailed in a felucca in Aswan.'),
                  card('flood', 'when a river covers the land with water', 'فيضان', 'om-wave.svg', 'In the past, the Nile flooded every summer.')
                ] },
              { type: 'concept', title: 'Read: the Nile, a river of life',
                image: PIC('felucca.webp'),
                points: [
                  { h: 'A very long river', t: 'The Nile is about 6,650 kilometers long. In Egypt, it flows from south to north, into the Mediterranean Sea.' },
                  { h: 'Life in the river', t: 'Tilapia and Nile perch swim in the water. Crocodiles live in the south, in Lake Nasser. Kingfishers and herons catch fish along the banks.' },
                  { h: 'A gift for farmers', t: 'In the past, the Nile flooded every summer and left rich, black soil. Farmers grew wheat and vegetables in it.' },
                  { h: 'The Nile today', t: 'Today, the Nile gives us water for drinking, farming and electricity. Boats and feluccas carry people from place to place.' }
                ],
                note: 'More than 2,000 years ago, a Greek writer called Egypt "the gift of the Nile".' },
              { type: 'truefalse', title: 'Read and decide',
                statements: [
                  { s: 'In Egypt, the Nile flows from north to south.', answer: false, explain: 'It flows from south to north, into the Mediterranean Sea.' },
                  { s: 'Crocodiles live in Lake Nasser.', answer: true },
                  { s: 'In the past, the flood left rich soil for farmers.', answer: true }
                ] },
              { type: 'concept', title: 'Sounds: /e/ and /ɪ/',
                text: 'These two short sounds are different. Listen to the next cards.',
                hint: { en: '/e/ as in bed, /ɪ/ as in fish', ar: 'صوت /e/ كما في bed، وصوت /ɪ/ كما في fish. الصوت /ɪ/ أقصر واللسان أعلى قليلًا.' },
                points: [
                  { h: '/e/ as in bed', t: 'Open your mouth a little. Your tongue is low and at the front: bed, ten, desk, egg, red.' },
                  { h: '/ɪ/ as in fish', t: 'A short, relaxed sound. Your tongue is a little higher: fish, milk, sit, pin, six.' }
                ],
                note: 'Listen for the difference: pen /e/ and pin /ɪ/; ten /e/ and tin /ɪ/.' },
              { type: 'cards', title: 'Listen: /e/ or /ɪ/?',
                text: 'Tap the sound. Which sound do you hear?',
                cards: [
                  card('bed', '/e/ as in red', 'صوت /e/', 'om-bed.svg', 'My bed is next to the window.'),
                  card('pen', '/e/ as in red', 'صوت /e/', 'om-pen.svg', 'Can I borrow your pen?'),
                  card('ten', '/e/ as in red', 'صوت /e/', 'om-ten.svg', 'I have ten fingers.'),
                  card('egg', '/e/ as in red', 'صوت /e/', 'om-egg.svg', 'I eat an egg for breakfast.'),
                  card('fish', '/ɪ/ as in sit', 'صوت /ɪ/', 'om-fish2.svg', 'Tilapia is a Nile fish.'),
                  card('pin', '/ɪ/ as in sit', 'صوت /ɪ/', 'om-pin.svg', 'Put the poster up with a pin.'),
                  card('milk', '/ɪ/ as in sit', 'صوت /ɪ/', 'om-milk.svg', 'I drink milk every morning.'),
                  card('six', '/ɪ/ as in sit', 'صوت /ɪ/', 'om-six.svg', 'My little brother is six years old.')
                ] },
              { type: 'sort', title: 'Sort by sound',
                text: 'Say each word aloud. Which sound does it have?',
                groups: [ '/e/ as in bed', '/ɪ/ as in fish' ],
                items: [
                  { t: 'red', g: 0 }, { t: 'shelf', g: 0 }, { t: 'desk', g: 0 }, { t: 'fence', g: 0 }, { t: 'hen', g: 0 },
                  { t: 'milk', g: 1 }, { t: 'window', g: 1 }, { t: 'sit', g: 1 }, { t: 'ship', g: 1 }, { t: 'hill', g: 1 }
                ],
                explain: 'red, shelf, desk, fence, hen have /e/. milk, window, sit, ship, hill have /ɪ/.' },
              { type: 'mcq', title: 'Listen and choose',
                text: 'Play the sound. Which word do you hear?',
                audio: SAY('pin'),
                question: 'Which word do you hear?',
                options: [ 'pen', 'pin' ], answer: 1,
                explain: 'You heard "pin" with the short /ɪ/ sound.' },
              { type: 'blanks', title: 'Complete the sentences',
                text: 'Use the words in the box. One word is extra.',
                sentence: 'The Nile [[flows]] from south to north.\nFarmers [[grow]] wheat near the river.\nA [[crocodile]] is a dangerous animal.',
                bank: [ 'flows', 'grow', 'crocodile', 'felucca' ],
                explain: 'The Nile flows; farmers grow wheat; a crocodile is dangerous.' },
              { type: 'speak', title: 'Your turn: the Nile',
                prompt: 'Say three facts about the Nile.',
                model: 'The Nile is a very long river. In Egypt, it flows from south to north. Fish like tilapia live in it, and farmers use its water to grow food.',
                audio: 'media/english/u2l3-speak.mp3', seconds: 35,
                checklist: [ 'Three facts', 'The present simple: it flows, they live', 'Clear /e/ and /ɪ/ sounds' ] }
            ],
            recap: [
              'The Nile flows from south to north and gives Egypt water and food.',
              'Tilapia, crocodiles and kingfishers live in or near the Nile.',
              '/e/ as in bed and /ɪ/ as in fish are different short sounds.'
            ]
          },
          {
            id: 'u2l4', no: '4',
            title: { en: 'An Unforgettable Trip: Writing a Story', ar: 'رحلة لا تُنسى: كتابة قصة' },
            minutes: 18, ready: true,
            objectives: [
              'Listen to a story about a trip to Wadi El Rayan',
              'Learn the steps for writing a story',
              'Use first, next, then and finally with the past simple'
            ],
            vocab: [
              { en: 'lake', ar: 'بحيرة' }, { en: 'waterfall', ar: 'شلال' }, { en: 'sand dunes', ar: 'كثبان رملية' },
              { en: 'fossil', ar: 'حفرية' }, { en: 'skeleton', ar: 'هيكل عظمي' }, { en: 'guide', ar: 'مرشد' }, { en: 'rare', ar: 'نادر' }
            ],
            slides: [
              { type: 'cards', title: 'New words: a desert trip',
                text: 'Tap each card and repeat.',
                cards: [
                  card('lake', 'a big area of water with land all around it', 'بحيرة', 'om-wave.svg', 'There are two lakes in Wadi El Rayan.'),
                  card('waterfall', 'water that falls down over rocks', 'شلال', 'rayan.webp', 'The waterfall is between the two lakes.'),
                  card('sand dunes', 'hills of sand in the desert', 'كثبان رملية', 'om-desert.svg', 'We climbed the sand dunes.'),
                  card('fossil', 'what is left of a very old animal or plant, now in rock', 'حفرية', 'om-shell.svg', 'This fossil is millions of years old.'),
                  card('skeleton', 'all the bones of a body', 'هيكل عظمي', 'hitan.webp', 'We saw the skeleton of an old whale.'),
                  card('guide', 'a person who shows visitors a place', 'مرشد', 'om-flag.svg', 'Our guide told us about the valley.')
                ] },
              { type: 'audio', title: 'Listen: The Whale in the Desert, part 1',
                text: 'Hana tells the story of her class trip to Fayoum.',
                src: 'media/english/u2l4-story1.mp3', image: PIC('rayan.webp'),
                listenFor: [ 'Where the class went first', 'What problem Hana had', 'How she solved it' ],
                transcript: [
                  { who: 'Hana', t: 'Last spring, my class went on an unforgettable trip to Wadi El Rayan in Fayoum. We left school at six in the morning.' },
                  { who: 'Hana', t: 'First, we visited the two blue lakes and the waterfall between them. It is the only waterfall in Egypt! I took a lot of photos.' },
                  { who: 'Hana', t: 'Next, we climbed a huge sand dune. When I reached the top, I saw a big problem. My camera wasn\'t in my bag!' },
                  { who: 'Hana', t: 'I looked everywhere, with no luck. Then our guide, Mr. Sami, had an idea. "Let\'s follow your footprints," he said. We walked back slowly, and there it was, half covered by sand.' }
                ] },
              { type: 'audio', title: 'Listen: The Whale in the Desert, part 2',
                text: 'Where does the guide take the class next?',
                src: 'media/english/u2l4-story2.mp3', image: PIC('hitan.webp'),
                listenFor: [ 'What the class saw in the Valley of the Whales', 'How Hana felt at the end' ],
                transcript: [
                  { who: 'Guide', t: 'Now, follow me, everyone. I want to show you something rare.' },
                  { who: 'Hana', t: 'Finally, we rode the bus to Wadi El Hitan, the Valley of the Whales. In the distance, we saw a long skeleton in the sand. It was a whale! The guide explained that this desert was a sea about forty million years ago.' },
                  { who: 'Hana', t: 'We came home tired but happy. I will never forget that day, or my lost camera!' }
                ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'How did Hana find her camera?',
                options: [ 'Her friend gave it to her.', 'She followed her footprints back.', 'She found it on the bus.', 'The guide bought a new one.' ], answer: 1,
                explain: 'Mr. Sami said: "Let\'s follow your footprints." They walked back and found it in the sand.' },
              { type: 'truefalse', title: 'True or false?',
                statements: [
                  { s: 'The waterfall in Wadi El Rayan is between two lakes.', answer: true },
                  { s: 'Hana lost her camera at the waterfall.', answer: false, explain: 'She noticed it was lost at the top of the sand dune.' },
                  { s: 'Wadi El Hitan means the Valley of the Whales.', answer: true },
                  { s: 'Long ago, the desert at Wadi El Hitan was a sea.', answer: true, explain: 'Yes. Whales lived there about forty million years ago.' }
                ] },
              { type: 'table', title: 'Steps for writing a story',
                text: 'Look at how Hana\'s story follows each step.',
                hint: { en: 'A good story has a beginning, a middle and an end.', ar: 'القصة الجيدة لها بداية ووسط ونهاية، وفيها مشكلة وحل.' },
                head: [ 'Step', 'In Hana\'s story' ],
                rows: [
                  [ 'Say when and where.', 'Last spring, Wadi El Rayan in Fayoum' ],
                  [ 'Say who is in the story.', 'Hana, her class and the guide, Mr. Sami' ],
                  [ 'Tell what happens with first, next, then, finally.', 'First, we visited... Next, we climbed... Finally, we rode...' ],
                  [ 'Include a problem and a solution.', 'Hana lost her camera. They followed her footprints.' ],
                  [ 'Use the past simple.', 'went, left, saw, came, climbed, explained' ],
                  [ 'Add interesting details.', 'half covered by sand; forty million years ago' ],
                  [ 'End in a good way.', 'We came home tired but happy.' ]
                ] },
              { type: 'order', title: 'Put the story in order',
                items: [
                  'The class left school at six in the morning.',
                  'They visited the lakes and the waterfall.',
                  'Hana climbed a sand dune and lost her camera.',
                  'They followed her footprints and found the camera.',
                  'They saw a whale skeleton in the Valley of the Whales.',
                  'They came home tired but happy.'
                ],
                explain: 'Beginning: the trip starts. Middle: the problem and the solution. End: the whale and going home.' },
              { type: 'blanks', title: 'Sequence words and past verbs',
                text: 'Use the words in the box.',
                sentence: '[[First]], we [[left]] home early.\n[[Next]], we [[rode]] camels near the lake.\n[[Finally]], we [[came]] back to the hotel.',
                bank: [ 'First', 'Next', 'Finally', 'left', 'rode', 'came' ],
                explain: 'First, next, finally show the order. leave → left, ride → rode, come → came.' },
              { type: 'spot', title: 'Listen and find the mistake',
                text: 'Listen, then read. One word is wrong.',
                audio: 'media/english/u2l4-spot.mp3',
                passage: 'Last Friday, we go to the fossil museum and saw a whale skeleton.',
                question: 'Which word is wrong?',
                options: [ 'Last', 'go', 'saw', 'skeleton' ], answer: 1,
                explain: '"Last Friday" is in the past, so: we **went** to the fossil museum.' },
              { type: 'speak', title: 'Your turn: tell a trip story',
                prompt: 'Tell a short story about a trip you will never forget. Use first, next, then and finally.',
                hint: { en: 'When and where? Who? A problem and a solution? How did it end?', ar: 'متى وأين؟ من كان معك؟ ما المشكلة وما الحل؟ وكيف انتهت القصة؟' },
                model: 'Last summer, my family went to Alexandria. First, we swam in the sea. Next, we walked to the Citadel of Qaitbay. Then my little brother got lost in the crowd! A police officer helped us, and we found him near the gate. Finally, we ate fish by the sea. It was an unforgettable trip.',
                audio: 'media/english/u2l4-speak.mp3', seconds: 60,
                checklist: [ 'When, where and who', 'first, next, then, finally', 'A problem and a solution', 'Past simple verbs' ] }
            ],
            recap: [
              'A story says when, where and who, and has a problem and a solution.',
              'Use first, next, then and finally to show the order.',
              'Tell a story in the past simple: went, saw, came, rode.'
            ]
          },
          {
            id: 'u2l5', no: '5',
            title: { en: 'Think and Create: My Egyptian Wildlife Snapshot', ar: 'فكّر وابتكر: بطاقة عن حيوان أو نبات مصري' },
            minutes: 16, ready: true,
            objectives: [
              'Read a fact card about an Egyptian animal',
              'Find three easy facts: where it lives, the weather there, one special thing',
              'Plan and present your own wildlife snapshot'
            ],
            vocab: [
              { en: 'wildlife', ar: 'الحياة البرية' }, { en: 'snapshot', ar: 'لقطة / صورة سريعة' },
              { en: 'desert', ar: 'صحراء' }, { en: 'burrow', ar: 'جُحر' }, { en: 'hump', ar: 'سنام' }
            ],
            slides: [
              { type: 'concept', title: 'What is a wildlife snapshot?',
                text: 'A wildlife snapshot is a small fact card about one animal or plant.',
                hint: { en: 'Choose one animal or plant from Egypt and write three easy facts.', ar: 'اختر حيوانًا أو نباتًا واحدًا من مصر، واكتب عنه ثلاث حقائق سهلة.' },
                icon: PIC('om-camera.svg'),
                points: [
                  { h: 'A picture', t: 'Draw it, print a photo or cut one out of a magazine.' },
                  { h: 'Where does it live?', t: 'In the desert, the sea, the river, the mountains...' },
                  { h: 'What\'s the weather like there?', t: 'Hot, dry, sunny, cold at night...' },
                  { h: 'One special thing', t: 'What does it eat? Is it dangerous? What can it do?' }
                ] },
              { type: 'audio', title: 'Listen: Malak\'s snapshot',
                text: 'Malak shows her fact card to the class.',
                src: 'media/english/u2l5-fox.mp3', image: PIC('om-fox.svg'),
                listenFor: [ 'Where the fennec fox lives', 'Why it has very big ears', 'When it looks for food' ],
                transcript: [
                  { who: 'Malak', t: 'My wildlife snapshot is about the fennec fox. It is the smallest fox in the world.' },
                  { who: 'Malak', t: 'The fennec fox lives in the desert, for example in the Western Desert of Egypt.' },
                  { who: 'Malak', t: 'The weather there is very hot and dry in the day, but it is cold at night.' },
                  { who: 'Malak', t: 'Here is the special thing: it has very big ears. They help it to stay cool, and they help it to hear insects under the sand.' },
                  { who: 'Malak', t: 'In the day, the fox sleeps in a burrow under the ground. At night, it comes out to look for food. It eats insects, small animals and fruit.' }
                ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'How do the big ears help the fennec fox?',
                options: [ 'They help it to swim.', 'They help it to stay cool and hear insects.', 'They keep the sand out of its eyes.', 'They store water.' ], answer: 1,
                explain: 'Malak says the ears help the fox to stay cool and to hear insects under the sand.' },
              { type: 'table', title: 'Two snapshots',
                text: 'Each snapshot answers the same three questions.',
                head: [ 'Question', 'Fennec fox', 'Camel' ],
                rows: [
                  [ 'Where does it live?', 'in the desert', 'in the desert' ],
                  [ 'What\'s the weather like?', 'hot and dry in the day, cold at night', 'hot, dry and sunny' ],
                  [ 'One special thing', 'very big ears; sleeps in a burrow in the day', 'its hump stores fat; it can go for days without water' ]
                ],
                note: 'A camel\'s hump stores fat, not water!' },
              { type: 'sort', title: 'Which question does it answer?',
                text: 'Put each fact under the right question.',
                groups: [ 'Where does it live?', 'What\'s the weather like?', 'One special thing' ],
                items: [
                  { t: 'It lives in the Nile.', g: 0 },
                  { t: 'It lives in the Red Sea.', g: 0 },
                  { t: 'It is hot and sunny all year.', g: 1 },
                  { t: 'It is cold at night.', g: 1 },
                  { t: 'It can hold its breath for a long time.', g: 2 },
                  { t: 'It has long eyelashes to keep out sand.', g: 2 }
                ],
                explain: 'Places answer "Where?". Hot, sunny and cold answer "What\'s the weather like?". The rest are special facts.' },
              { type: 'match', title: 'Match the animal or plant to its special fact',
                pairs: [
                  { a: 'camel', b: 'It has a hump and wide feet for walking on sand.' },
                  { a: 'Nile crocodile', b: 'It is a big, dangerous reptile with strong jaws.' },
                  { a: 'fennec fox', b: 'It has very big ears.' },
                  { a: 'papyrus', b: 'Ancient Egyptians made paper from it.' }
                ] },
              { type: 'truefalse', title: 'Fact check',
                statements: [
                  { s: 'A camel stores water in its hump.', answer: false, explain: 'The hump stores fat. The camel\'s body uses it when there is no food.' },
                  { s: 'The fennec fox looks for food at night.', answer: true },
                  { s: 'Nile crocodiles live in the river.', answer: true }
                ] },
              { type: 'blanks', title: 'Complete the camel snapshot',
                text: 'Use the words in the box.',
                sentence: 'The camel [[lives]] in the desert.\nThe weather there is hot and [[dry]].\nIts [[hump]] stores fat.\nIt has wide feet, so it can walk on [[sand]] easily.',
                bank: [ 'lives', 'dry', 'hump', 'sand' ],
                explain: 'The camel = it, so "lives". Deserts are hot and dry. The hump stores fat. Wide feet are good for sand.' },
              { type: 'order', title: 'Make your snapshot',
                text: 'Put the steps in order.',
                items: [ 'Choose one animal or plant from Egypt.', 'Find or draw a picture.', 'Write three easy facts.', 'Make your card and color it.', 'Share it with the class.' ],
                explain: 'Choose, picture, facts, make, share.' },
              { type: 'speak', title: 'Present your snapshot',
                prompt: 'Choose an animal or plant from Egypt. Say where it lives, what the weather is like there and one special thing about it.',
                model: 'My snapshot is about the Nile crocodile. It lives in the Nile and in Lake Nasser. The weather there is hot and sunny. The special thing is that it is very dangerous. It has strong jaws and it can stay under the water for a long time.',
                audio: 'media/english/u2l5-speak.mp3', seconds: 45,
                checklist: [ 'Where it lives', 'The weather there', 'One special thing' ] }
            ],
            recap: [
              'A wildlife snapshot is a small fact card about one animal or plant.',
              'Three easy facts: where it lives, the weather there, one special thing.',
              'Use the present simple for facts: it lives, it eats, it has.'
            ]
          }
        ],
        quiz: [
          { type: 'mcq', q: 'Hills of sand in the desert are called...', options: [ 'waterfalls', 'sand dunes', 'lakes', 'fossils' ], answer: 1, explain: 'There are big sand dunes in Wadi El Rayan.', lesson: 'u2l4' },
          { type: 'mcq', q: 'Which word shows the order in a story?', options: [ 'Finally', 'Because', 'Very', 'But' ], answer: 0, explain: 'first, next, then and finally show the order of events.', lesson: 'u2l4' },
          { type: 'truefalse', q: 'A camel stores water in its hump.', answer: false, explain: 'The hump stores fat, not water.', lesson: 'u2l5' },
          { type: 'mcq', q: 'In a wildlife snapshot, "It lives in the desert" answers the question...', options: [ 'What does it eat?', 'Where does it live?', 'What\'s the weather like?', 'How big is it?' ], answer: 1, explain: 'The place answers "Where does it live?".', lesson: 'u2l5' },
          { type: 'mcq', q: 'Plants that grow where we don\'t want them are...', options: [ 'herbs', 'weeds', 'flowers', 'seeds' ], answer: 1, explain: 'We pull out weeds because they take water from other plants.', lesson: 'u2l1' },
          { type: 'mcq', q: 'We make a red drink from...', options: [ 'basil', 'mint', 'hibiscus', 'parsley' ], answer: 2, explain: 'Hibiscus (karkadeh) flowers make a red drink.', lesson: 'u2l1' },
          { type: 'mcq', q: 'Look! The children ___ in the park.', options: [ 'play', 'are playing', 'is playing', 'plays' ], answer: 1, explain: 'Look! → now → are + playing.', lesson: 'u2l2' },
          { type: 'mcq', q: 'She ___ her jacket now. It\'s warm.', options: [ 'isn\'t wearing', 'aren\'t wearing', 'not wearing', 'don\'t wear' ], answer: 0, explain: 'she → is not (isn\'t) + wearing.', lesson: 'u2l2' },
          { type: 'truefalse', q: '"Omar plays football every Friday" is in the present continuous.', answer: false, explain: '"every Friday" is a habit, so it is the present simple.', lesson: 'u2l2' },
          { type: 'mcq', q: 'Choose the correct question.', options: [ 'Are you watching TV?', 'Do you watching TV?', 'Is you watching TV?', 'You are watching TV?' ], answer: 0, explain: 'Are + you + watching...?', lesson: 'u2l2' },
          { type: 'truefalse', q: 'In Egypt, the Nile flows from south to north.', answer: true, explain: 'It flows north, into the Mediterranean Sea.', lesson: 'u2l3' },
          { type: 'mcq', q: 'Which word has the /ɪ/ sound, as in "fish"?', options: [ 'bed', 'milk', 'desk', 'red' ], answer: 1, explain: 'milk has a short /ɪ/. bed, desk and red have /e/.', lesson: 'u2l3' }
        ]
      },

      /* ------------------------------------------------------------------ UNIT 3 */
      {
        id: 'u3', no: 3, theme: 1,
        title: { en: 'Community Builders', ar: 'بُناة المجتمع' },
        summary: { en: 'Learn about jobs that help our community, and talk about ability with can, can\'t and able to.', ar: 'تتعرف على المهن التي تخدم المجتمع، وتعبّر عن القدرة باستخدام can و can\'t و able to.' },
        image: PIC('om-mechanic.svg'),
        lessons: [
          {
            id: 'u3l1', no: '1',
            title: { en: 'Jobs in Our Community', ar: 'المهن في مجتمعنا' },
            minutes: 15, ready: true,
            objectives: [
              'Name eight jobs that help the community',
              'Understand a conversation about jobs',
              'Say which job you want to do and why'
            ],
            vocab: [
              { en: 'paramedic', ar: 'مسعف' }, { en: 'architect', ar: 'مهندس معماري' }, { en: 'mechanic', ar: 'ميكانيكي' },
              { en: 'tailor', ar: 'خياط' }, { en: 'community', ar: 'مجتمع' }, { en: 'emergency', ar: 'حالة طارئة' }
            ],
            slides: [
              { type: 'cards', title: 'Jobs that help us',
                text: 'Listen and repeat. Who does what?',
                cards: [
                  card('paramedic', 'helps sick or hurt people and drives an ambulance', 'مسعف', 'om-ambulance.svg', 'The paramedic helped my grandfather.'),
                  card('architect', 'designs buildings like homes and schools', 'مهندس معماري', 'om-construction.svg', 'An architect drew the plan of our new school.'),
                  card('water engineer', 'makes sure people get clean water', 'مهندس موارد مائية', 'om-potable.svg', 'Water engineers bring clean water to villages.'),
                  card('mechanic', 'fixes cars and other vehicles', 'ميكانيكي', 'om-mechanic.svg', 'The mechanic fixed our car in one hour.'),
                  card('tailor', 'makes and fixes clothes', 'خياط', 'om-needle.svg', 'The tailor made a new dress for my sister.'),
                  card('delivery worker', 'brings food and packages to people', 'عامل توصيل', 'om-scooter.svg', 'The delivery worker came on a motorbike.'),
                  card('street cleaner', 'keeps our streets clean', 'عامل نظافة', 'om-broom.svg', 'Street cleaners start work very early.'),
                  card('traffic officer', 'controls the traffic and helps people cross the road', 'ضابط مرور', 'om-police.svg', 'The traffic officer stopped the cars for us.')
                ] },
              { type: 'match', title: 'More new words',
                text: 'Match each word to its meaning.',
                pairs: [
                  { a: 'community', b: 'people who live or work in the same place' },
                  { a: 'research', b: 'looking for information to learn more' },
                  { a: 'vehicle', b: 'a car, a bus, a bike or a truck' },
                  { a: 'emergency', b: 'a sudden, dangerous time that needs help fast' },
                  { a: 'brave', b: 'not afraid to do difficult things' }
                ] },
              { type: 'audio', title: 'Listen: our school project',
                text: 'Salma and Karim talk about jobs. Listen.',
                src: 'media/english/u3l1-dialogue.mp3', image: PIC('om-ambulance.svg'),
                listenFor: [ 'What Karim is doing', 'Who helped Salma\'s grandfather', 'The jobs Salma and Karim want' ],
                transcript: [
                  { who: 'Salma', t: 'Karim, what are you reading?' },
                  { who: 'Karim', t: 'A book about jobs. I\'m doing research for our project, "People who build our community".' },
                  { who: 'Salma', t: 'Last week, my grandfather felt very ill. The paramedics came in ten minutes. They were calm and brave.' },
                  { who: 'Karim', t: 'Paramedics help people in emergencies. What do you want to be when you grow up?' },
                  { who: 'Salma', t: 'A water engineer. I want every village to have clean water.' },
                  { who: 'Karim', t: 'Great! I want to be a mechanic. I love fixing things, like my bike and my dad\'s car.' },
                  { who: 'Salma', t: 'Then you can fix the school bus too!' }
                ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'Why does Karim want to be a mechanic?',
                options: [ 'He loves fixing things.', 'He wants to drive a bus.', 'He likes wearing a uniform.', 'His grandfather is a mechanic.' ], answer: 0,
                explain: 'Karim says: "I love fixing things, like my bike and my dad\'s car."' },
              { type: 'truefalse', title: 'True or false?',
                statements: [
                  { s: 'Karim is doing research for a school project.', answer: true },
                  { s: 'The paramedics came quickly.', answer: true, explain: 'They came in ten minutes.' },
                  { s: 'Salma wants to be a tailor.', answer: false, explain: 'She wants to be a water engineer.' }
                ] },
              { type: 'input', title: 'Who is it?',
                question: 'A person who makes and fixes clothes is a ___.',
                answer: 'tailor', accept: [ 'tailor', 'a tailor' ],
                explain: 'A tailor makes and fixes clothes.' },
              { type: 'blanks', title: 'Complete the sentences',
                text: 'Use the words in the box. One word is extra.',
                sentence: 'The [[architect]] drew a plan for the new hospital.\nEarly every morning, [[street cleaners]] sweep our road.\nThe [[delivery worker]] brought our food on his motorbike.\nThe [[traffic officer]] stopped the cars so the children could cross.\nCall 123 in an [[emergency]].',
                bank: [ 'architect', 'street cleaners', 'delivery worker', 'traffic officer', 'emergency', 'mechanic' ],
                explain: '123 is the ambulance number in Egypt. Call it in an emergency.' },
              { type: 'sort', title: 'What do they do?',
                groups: [ 'Builds or fixes things', 'Keeps people safe or healthy' ],
                items: [
                  { t: 'mechanic', g: 0 }, { t: 'architect', g: 0 }, { t: 'tailor', g: 0 },
                  { t: 'paramedic', g: 1 }, { t: 'traffic officer', g: 1 }, { t: 'doctor', g: 1 }
                ],
                explain: 'Mechanics, architects and tailors make or fix things. Paramedics, doctors and traffic officers keep us safe and healthy.' },
              { type: 'speak', title: 'Your turn: my future job',
                prompt: 'Which job do you want to do when you grow up? Why is it important for the community?',
                model: 'When I grow up, I want to be an architect. Architects design schools, hospitals and homes. This job is important because everyone needs a safe and beautiful place to live and learn.',
                audio: 'media/english/u3l1-speak.mp3', seconds: 40,
                checklist: [ 'Name the job', 'Say what the person does', 'Say why it is important: because...' ] }
            ],
            recap: [
              'Paramedics, architects, water engineers, mechanics, tailors, delivery workers, street cleaners and traffic officers build our community.',
              'An emergency needs help fast: call 123 for an ambulance.',
              'Every job is important.'
            ]
          },
          {
            id: 'u3l2', no: '2',
            title: { en: 'Let\'s Help Our Community: can, can\'t, able to', ar: 'لنساعد مجتمعنا: can و can\'t و able to' },
            minutes: 18, ready: true,
            objectives: [
              'Understand a meeting about problems near a school',
              'Talk about ability with can, can\'t and be able to',
              'Suggest ways to help your community'
            ],
            vocab: [ { en: 'can', ar: 'يستطيع' }, { en: 'can\'t', ar: 'لا يستطيع' }, { en: 'be able to', ar: 'يكون قادرًا على' } ],
            slides: [
              { type: 'reveal', title: 'Problems near our school',
                text: 'Look at each problem. Can you help?',
                cards: [
                  { h: 'Rubbish', t: 'There are plastic bags and bottles in the park next to the school.', icon: PIC('om-wastebasket.svg') },
                  { h: 'Fast cars', t: 'Cars drive fast near the school gate in the morning.', icon: PIC('om-trafficlight.svg') },
                  { h: 'A dripping tap', t: 'A tap in the playground drips all day.', icon: PIC('om-droplet.svg') }
                ] },
              { type: 'audio', title: 'Listen: the school council',
                text: 'Mariam and Ali talk about problems near their school.',
                src: 'media/english/u3l2-dialogue.mp3', image: PIC('om-trafficlight.svg'),
                listenFor: [ 'Two problems near the school', 'Who is able to stand at the gate', 'What Ali can bring' ],
                transcript: [
                  { who: 'Mariam', t: 'Today we\'re talking about problems near our school. Ali?' },
                  { who: 'Ali', t: 'The traffic near the gate is busy and dangerous. Small children can\'t cross the road safely.' },
                  { who: 'Mariam', t: 'What can we do?' },
                  { who: 'Ali', t: 'We can make signs: "Drive slowly!" And the traffic officer is able to stand at the gate at eight o\'clock. I asked him.' },
                  { who: 'Mariam', t: 'Great! The second problem is rubbish in the park.' },
                  { who: 'Ali', t: 'I can bring rubbish bags, and my brother is able to bring gloves.' },
                  { who: 'Mariam', t: 'And our art group can make posters. When we all help, things get better!' }
                ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'What is the first problem?',
                options: [ 'Rubbish in the classroom', 'Busy, dangerous traffic near the gate', 'A broken school bus', 'No posters in the school' ], answer: 1,
                explain: 'Ali says the traffic near the gate is busy and dangerous.' },
              { type: 'concept', title: 'Grammar: can, can\'t, be able to',
                text: 'We use these words to talk about ability.',
                image: PIC('om-bike.svg'),
                hint: { en: 'can = be able to', ar: 'can و be able to معناهما: يستطيع.' },
                points: [
                  { h: 'can + verb', t: 'I **can** swim. She **can** speak English.' },
                  { h: 'can\'t + verb', t: 'My little brother **can\'t** read yet.' },
                  { h: 'am / is / are able to + verb', t: 'He **is able to** fix bikes. They **are able to** help.' },
                  { h: 'Questions', t: '**Can** you ride a bike? Yes, I can. / No, I can\'t.' }
                ],
                note: 'After can: no "to" and no -s. She can **swim**. After able, always use "to": She is able **to swim**.' },
              { type: 'table', title: 'can or be able to',
                head: [ '', 'can', 'be able to' ],
                rows: [
                  [ 'I', 'I can help.', 'I am able to help.' ],
                  [ 'she', 'She can help.', 'She is able to help.' ],
                  [ 'they (negative)', 'They can\'t help.', 'They aren\'t able to help.' ],
                  [ 'question', 'Can you help?', 'Are you able to help?' ]
                ] },
              { type: 'blanks', title: 'Choose the right words',
                text: 'Use the words in the box.',
                sentence: 'A fish [[can]] swim, but it [[can\'t]] walk.\nMy sister [[is able to]] ride a bike now.\nWe [[are able to]] clean the park on Friday.',
                bank: [ 'can', 'can\'t', 'is able to', 'are able to' ],
                explain: 'she → is able to; we → are able to.' },
              { type: 'spot', title: 'Listen and find the mistake',
                audio: 'media/english/u3l2-spot.mp3',
                passage: 'My brother can fixes our neighbor\'s bike.',
                question: 'Which word is wrong?',
                options: [ 'brother', 'can', 'fixes', 'bike' ], answer: 2,
                explain: 'After can, the verb has no -s: My brother can **fix** our neighbor\'s bike.' },
              { type: 'order', title: 'Build a sentence',
                items: [ 'They', 'are able to', 'plant', 'trees', 'in the park.' ],
                explain: 'They are able to plant trees in the park.' },
              { type: 'truefalse', title: 'Grammar check',
                statements: [
                  { s: 'We say "She can swims."', answer: false, explain: 'No -s after can: She can swim.' },
                  { s: '"I am able to help" means "I can help".', answer: true },
                  { s: '"Can you ride a bike?" is a correct question.', answer: true },
                  { s: 'The negative of can is "don\'t can".', answer: false, explain: 'The negative is can\'t (cannot).' }
                ] },
              { type: 'speak', title: 'Your turn: I can help',
                prompt: 'Say three things you can do to help your community, and one thing you can\'t do yet.',
                model: 'I can pick up rubbish in the park. I can help my grandmother carry her bags. I am able to make posters about saving water. I can\'t drive a car yet, but I can ride my bike to school!',
                audio: 'media/english/u3l2-speak.mp3', seconds: 40,
                checklist: [ 'can + verb', 'be able to + verb', 'can\'t + verb' ] }
            ],
            recap: [
              'can / can\'t + verb: I can swim. He can\'t drive.',
              'am / is / are able to + verb has the same meaning as can.',
              'When we all help, our community gets better.'
            ]
          },
          {
            id: 'u3l3', no: '3',
            title: { en: 'The Proud Rose: a Story and Word Stress', ar: 'الوردة المغرورة: قصة ونبر الكلمات' },
            minutes: 18, ready: true,
            objectives: [
              'Listen to a story and find its moral',
              'Use story words: petals, thorns, peck, unpleasant, embarrassed',
              'Count syllables and find the stressed syllable in a word'
            ],
            vocab: [
              { en: 'petals', ar: 'بتلات الزهرة' }, { en: 'thorns', ar: 'أشواك' }, { en: 'cactus', ar: 'نبات الصبار' },
              { en: 'peck', ar: 'ينقر بالمنقار' }, { en: 'unpleasant', ar: 'غير لطيف / قبيح' }, { en: 'embarrassed', ar: 'محرج' }, { en: 'refreshed', ar: 'منتعش' }
            ],
            slides: [
              { type: 'cards', title: 'Story words',
                text: 'Listen and repeat.',
                cards: [
                  card('petals', 'the soft, colored parts of a flower', 'بتلات الزهرة', 'om-blossom.svg', 'The rose has soft red petals.'),
                  card('thorns', 'sharp points on the stem of a plant', 'أشواك', 'om-rose.svg', 'Be careful! Roses have thorns.'),
                  card('cactus', 'a desert plant with thick skin and sharp spines', 'نبات الصبار', 'om-cactus.svg', 'A cactus can live without rain for months.'),
                  card('peck', 'hit or pick up something with a beak', 'ينقر بالمنقار', 'om-bird.svg', 'The little bird pecks at the seeds.'),
                  card('unpleasant', 'not nice', 'غير لطيف / قبيح', 'om-nauseated.svg', 'The old fish had an unpleasant smell.'),
                  card('embarrassed', 'feeling silly or ashamed in front of others', 'محرج', 'om-flushed.svg', 'I felt embarrassed when I fell in class.'),
                  card('refreshed', 'feeling fresh and strong again', 'منتعش', 'om-droplet.svg', 'After a cold drink, I felt refreshed.')
                ] },
              { type: 'audio', title: 'Listen: The Proud Rose, part 1',
                text: 'Our own telling of an old story. Listen to the beginning and the middle.',
                src: 'media/english/u3l3-story1.mp3', image: PIC('om-rose.svg'),
                listenFor: [ 'Where the rose grew', 'What the rose said about the cactus', 'What happened in the summer' ],
                transcript: [
                  { who: 'Narrator', t: 'Once upon a time, a beautiful red rose grew at the edge of a quiet desert. Her petals were soft and bright, and every morning they sparkled in the sun.' },
                  { who: 'Narrator', t: 'Next to the rose lived an old cactus. He was green and rough, and he was covered in thorns.' },
                  { who: 'Rose', t: 'Look at you, Cactus! You are so unpleasant to look at. Why do you live next to me?' },
                  { who: 'Narrator', t: 'The cactus didn\'t answer. He just stood quietly in the sun. Every day, the rose made fun of him again.' },
                  { who: 'Narrator', t: 'Then the long, hot summer came. There was no rain for weeks. The ground dried up, and the rose became weak. Her petals started to fall.' }
                ] },
              { type: 'mcq', title: 'Check part 1',
                question: 'Why did the rose make fun of the cactus?',
                options: [ 'Because he was very tall.', 'Because he was rough and covered in thorns.', 'Because he took her water.', 'Because he was a flower too.' ], answer: 1,
                explain: 'The rose judged the cactus by how he looked: green, rough and covered in thorns.' },
              { type: 'audio', title: 'Listen: The Proud Rose, part 2',
                text: 'How does the story end?',
                src: 'media/english/u3l3-story2.mp3', image: PIC('om-cactus.svg'),
                listenFor: [ 'What the birds did', 'How the cactus helped the rose', 'How the rose felt at the end' ],
                transcript: [
                  { who: 'Narrator', t: 'One morning, the rose saw some little birds. They flew to the cactus and pecked small holes in his thick skin. Then they drank the water inside.' },
                  { who: 'Rose', t: 'Cactus, doesn\'t that hurt? And why do you have water when I have none?' },
                  { who: 'Cactus', t: 'It hurts a little, but I keep water inside me for dry days. I am happy to share it.' },
                  { who: 'Narrator', t: 'The rose felt very embarrassed. She looked at the ground.' },
                  { who: 'Rose', t: 'I was mean to you, but you are kind. Please, can you help me too?' },
                  { who: 'Narrator', t: 'The cactus asked a bird to carry a little water in its beak to the rose. Soon the rose felt refreshed. From that day on, the rose and the cactus were good friends, and the rose never made fun of anyone again.' }
                ] },
              { type: 'order', title: 'Put the story in order',
                items: [
                  'A proud rose grew next to a cactus in the desert.',
                  'The rose made fun of the cactus every day.',
                  'There was no rain, and the rose became weak.',
                  'The birds drank water from the cactus.',
                  'The rose felt embarrassed and asked for help.',
                  'A bird carried water to the rose, and they became friends.'
                ],
                explain: 'Beginning: the proud rose. Middle: the dry summer and the birds. End: the rose learns her lesson.' },
              { type: 'mcq', title: 'The moral',
                question: 'What is the moral of the story?',
                options: [ 'Roses are better than cactuses.', 'Don\'t judge others by how they look.', 'Birds like water.', 'Summer is the best season.' ], answer: 1,
                explain: 'The cactus was not beautiful, but he was kind and helpful. We should not judge people by how they look.' },
              { type: 'concept', title: 'Sounds: syllables and word stress',
                text: 'A syllable is a part of a word with one vowel sound. In a long word, one syllable is louder and longer: the stressed syllable.',
                hint: { en: 'Clap the syllables. The loud one is stressed.', ar: 'صفّق مع كل مقطع. المقطع الذي تنطقه بصوت أعلى وأطول هو المقطع المنبور.' },
                points: [
                  { h: '1 syllable', t: 'rose, bird, sun' },
                  { h: '2 syllables, stress on the 1st', t: '**CAC**-tus, **PET**-als, **TAI**-lor, **TRAF**-fic' },
                  { h: '3 syllables, stress on the 1st', t: '**BEAU**-ti-ful, **OF**-fi-cer, **AR**-chi-tect' },
                  { h: 'Stress on the 2nd syllable', t: 'me-**CHAN**-ic, un-**PLEAS**-ant, em-**BAR**-rassed' }
                ],
                note: 'Most two-syllable nouns have the stress on the first syllable.' },
              { type: 'cards', title: 'Listen for the stress',
                text: 'Listen. Which syllable is louder?',
                cards: [
                  card('traffic', 'TRAF-fic: stress on syllable 1', 'النبر على المقطع الأول', 'om-trafficlight.svg', 'There is a lot of traffic in the morning.'),
                  card('beautiful', 'BEAU-ti-ful: stress on syllable 1', 'النبر على المقطع الأول', 'om-blossom.svg', 'What a beautiful flower!'),
                  card('mechanic', 'me-CHAN-ic: stress on syllable 2', 'النبر على المقطع الثاني', 'om-mechanic.svg', 'The mechanic fixed our car.'),
                  card('officer', 'OF-fi-cer: stress on syllable 1', 'النبر على المقطع الأول', 'om-police.svg', 'The police officer helped us.')
                ] },
              { type: 'sort', title: 'Where is the stress?',
                text: 'Say each word aloud. Sort it by its stressed syllable.',
                groups: [ 'Stress on syllable 1', 'Stress on syllable 2' ],
                items: [
                  { t: 'cactus', g: 0 }, { t: 'petals', g: 0 }, { t: 'tailor', g: 0 }, { t: 'vehicle', g: 0 },
                  { t: 'mechanic', g: 1 }, { t: 'unpleasant', g: 1 }, { t: 'embarrassed', g: 1 }, { t: 'refreshed', g: 1 }
                ],
                explain: 'CAC-tus, PET-als, TAI-lor, VE-hi-cle. me-CHAN-ic, un-PLEAS-ant, em-BAR-rassed, re-FRESHED.' },
              { type: 'speak', title: 'Your turn: retell the story',
                prompt: 'Retell "The Proud Rose" in your own words. Say the moral at the end.',
                model: 'A proud rose lived next to a cactus in the desert. She made fun of him because he had thorns. In the summer, there was no rain and the rose became weak. She saw birds drinking water from the cactus. She felt embarrassed and asked for help. The cactus helped her, and they became friends. The moral is: don\'t judge others by how they look.',
                audio: 'media/english/u3l3-speak.mp3', seconds: 60,
                checklist: [ 'Beginning, middle and end', 'Past simple verbs', 'The moral' ] }
            ],
            recap: [
              'The proud rose learned not to judge the cactus by how he looked.',
              'Moral: be kind, and don\'t judge others by how they look.',
              'Stressed syllables are louder and longer: CAC-tus, me-CHAN-ic.'
            ]
          },
          {
            id: 'u3l4', no: '4',
            title: { en: 'A Biography of an Egyptian Hero', ar: 'سيرة ذاتية لبطل مصري' },
            minutes: 18, ready: true,
            objectives: [
              'Listen to a short biography of Dr. Mostafa El-Sayed',
              'Learn the tips for writing a biography',
              'Use the past simple to tell the story of a life in time order'
            ],
            vocab: [
              { en: 'biography', ar: 'سيرة ذاتية' }, { en: 'scientist', ar: 'عالِم' }, { en: 'chemistry', ar: 'الكيمياء' },
              { en: 'nanoscience', ar: 'علم النانو' }, { en: 'cancer', ar: 'السرطان' }, { en: 'award', ar: 'جائزة' }, { en: 'brilliant', ar: 'عبقري / لامع' }
            ],
            slides: [
              { type: 'cards', title: 'New words: a scientist\'s life',
                text: 'Tap each card and repeat.',
                cards: [
                  card('biography', 'the true story of a person\'s life', 'سيرة ذاتية', 'om-book.svg', 'I read a biography of a famous doctor.'),
                  card('scientist', 'a person who studies science', 'عالِم', 'om-scientist.svg', 'The scientist works in a lab.'),
                  card('chemistry', 'the science of what things are made of', 'الكيمياء', 'om-testtube.svg', 'He studied chemistry at university.'),
                  card('nanoscience', 'the science of very, very tiny things', 'علم النانو', 'om-microscope.svg', 'Nanoscience studies things smaller than a cell.'),
                  card('award', 'a prize for doing something very well', 'جائزة', 'om-medal.svg', 'She won an award for her research.'),
                  card('brilliant', 'very clever', 'عبقري / لامع', 'om-bulb.svg', 'He is a brilliant scientist.')
                ] },
              { type: 'audio', title: 'Listen: Egyptian Heroes',
                text: 'Listen to the school radio. Today\'s hero is a famous Egyptian scientist.',
                src: 'media/english/u3l4-radio.mp3', image: PIC('om-scientist.svg'),
                listenFor: [ 'Where and when he was born', 'What he studied', 'How his work helps sick people' ],
                transcript: [
                  { who: 'Host', t: 'Good morning! This is "Egyptian Heroes" on our school radio. Over to you, Ahmed.' },
                  { who: 'Ahmed', t: 'Dr. Mostafa El-Sayed was born in 1933 in Zifta, in Gharbia. As a boy, he loved asking questions.' },
                  { who: 'Ahmed', t: 'He studied chemistry at Ain Shams University in Cairo. Later, he travelled to the United States to continue his studies.' },
                  { who: 'Ahmed', t: 'He became a global expert in nanoscience, the science of very tiny things. A rule in chemistry is named after him.' },
                  { who: 'Ahmed', t: 'His team found a way to use tiny particles of gold to find cancer cells and to help destroy them. This research gives hope to many sick people.' },
                  { who: 'Ahmed', t: 'In 2007, he received the National Medal of Science, the highest science award in the United States. He makes every Egyptian proud.' },
                  { who: 'Host', t: 'What a great hero!' }
                ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'What did Dr. Mostafa El-Sayed study at Ain Shams University?',
                options: [ 'medicine', 'chemistry', 'history', 'engineering' ], answer: 1,
                explain: 'Ahmed says: "He studied chemistry at Ain Shams University in Cairo."' },
              { type: 'truefalse', title: 'True or false?',
                statements: [
                  { s: 'Dr. El-Sayed was born in Zifta, in Gharbia.', answer: true },
                  { s: 'He became an expert in nanoscience.', answer: true },
                  { s: 'His team used tiny particles of silver to fight cancer.', answer: false, explain: 'They used tiny particles of gold.' },
                  { s: 'He received the National Medal of Science in 1997.', answer: false, explain: 'He received it in 2007.' }
                ] },
              { type: 'table', title: 'Tips for writing a biography',
                text: 'See how each tip works in the biography you heard.',
                hint: { en: 'A biography tells a real person\'s life in time order.', ar: 'السيرة الذاتية تحكي حياة شخص حقيقي بالترتيب الزمني.' },
                head: [ 'Tip', 'Example' ],
                rows: [
                  [ 'Start with key facts.', 'Dr. Mostafa El-Sayed was born in 1933 in Zifta.' ],
                  [ 'Tell about their early life.', 'As a boy, he loved learning and asking questions.' ],
                  [ 'Say what they did.', 'He studied chemistry and became an expert in nanoscience.' ],
                  [ 'Use the right time order.', 'in 1933... later... in 2007' ],
                  [ 'Add fun facts.', 'A rule in chemistry is named after him.' ],
                  [ 'End with their impact.', 'His research gives hope to many sick people.' ]
                ],
                note: 'Use clear, simple language and the past simple.' },
              { type: 'order', title: 'Another hero: Dr. Magdi Yacoub',
                text: 'Dr. Magdi Yacoub is a famous Egyptian heart surgeon. Put his life in time order.',
                items: [
                  'He was born in 1935 in Belbeis, in Sharqia.',
                  'He studied medicine at Cairo University.',
                  'He moved to Britain and became a famous heart surgeon.',
                  'In 2009, he opened a heart hospital in Aswan for children and adults.',
                  'Today, his work still helps people with heart problems.'
                ],
                explain: 'Born, studied, moved and worked, opened the Aswan heart hospital, and his impact today.' },
              { type: 'blanks', title: 'Biography verbs',
                text: 'Use the words in the box.',
                sentence: 'Dr. Magdi Yacoub [[was]] born in 1935.\nHe [[studied]] medicine at Cairo University.\nHe [[became]] a famous heart surgeon.\nHe [[opened]] a heart hospital in Aswan in 2009.',
                bank: [ 'was', 'studied', 'became', 'opened' ],
                explain: 'A biography tells the past: was born, studied, became (become), opened.' },
              { type: 'spot', title: 'Listen and find the mistake',
                text: 'Listen, then read. One word is wrong.',
                audio: 'media/english/u3l4-spot.mp3',
                passage: 'Dr. El-Sayed was born in 1933 and study chemistry in Cairo.',
                question: 'Which word is wrong?',
                options: [ 'was', 'born', 'study', 'chemistry' ], answer: 2,
                explain: 'This happened in the past, so we need the past simple: he **studied** chemistry.' },
              { type: 'sort', title: 'Early life, work or impact?',
                groups: [ 'Early life', 'What they did', 'Impact' ],
                items: [
                  { t: 'He was born in a small town.', g: 0 },
                  { t: 'As a girl, she loved drawing.', g: 0 },
                  { t: 'He studied medicine.', g: 1 },
                  { t: 'She designed new buildings.', g: 1 },
                  { t: 'Her work inspired many young people.', g: 2 },
                  { t: 'His hospital saved thousands of lives.', g: 2 }
                ],
                explain: 'Early life: birth and childhood. Then what the person did. The impact is how they changed other people\'s lives.' },
              { type: 'speak', title: 'Your turn: an Egyptian hero',
                prompt: 'Tell a short biography of an Egyptian hero you admire. Use the past simple and time order.',
                model: 'Dr. Magdi Yacoub is my hero. He was born in 1935 in Sharqia. He studied medicine at Cairo University. Then he moved to Britain and became a famous heart surgeon. In 2009, he opened a heart hospital in Aswan. His work helps many children with heart problems.',
                audio: 'media/english/u3l4-speak.mp3', seconds: 60,
                checklist: [ 'Key facts: name, when and where born', 'What the person did', 'Time order and past simple', 'Their impact' ] }
            ],
            recap: [
              'A biography is the true story of a person\'s life, told in time order.',
              'Dr. Mostafa El-Sayed is an Egyptian expert in nanoscience who used gold to fight cancer.',
              'Biography tips: key facts, early life, what they did, impact.'
            ]
          },
          {
            id: 'u3l5', no: '5',
            title: { en: 'Think and Create: Let\'s Solve a Community Problem', ar: 'فكّر وابتكر: لنحلّ مشكلة في مجتمعنا' },
            minutes: 17, ready: true,
            objectives: [
              'Understand the causes and effects of food waste',
              'Suggest solutions with should, can and because',
              'Plan and present a solution to a community problem'
            ],
            vocab: [
              { en: 'food waste', ar: 'إهدار الطعام' }, { en: 'leftovers', ar: 'بقايا الطعام' }, { en: 'throw away', ar: 'يتخلص من / يرمي' },
              { en: 'donate', ar: 'يتبرع' }, { en: 'food bank', ar: 'بنك الطعام' }, { en: 'properly', ar: 'بشكل صحيح' }
            ],
            slides: [
              { type: 'cards', title: 'New words: food waste',
                text: 'Tap each card and repeat.',
                cards: [
                  card('food waste', 'good food that people throw away', 'إهدار الطعام', 'om-wastebasket.svg', 'Food waste is a big problem in many countries.'),
                  card('leftovers', 'food that is not eaten after a meal', 'بقايا الطعام', 'om-takeout.svg', 'We eat the leftovers for dinner.'),
                  card('donate', 'give something to help people', 'يتبرع', 'om-gift.svg', 'Our school donates food to poor families.'),
                  card('food bank', 'a place that collects food and gives it to people who need it', 'بنك الطعام', 'om-canned.svg', 'The food bank gives meals to families.'),
                  card('plan meals', 'decide what to cook before you shop', 'يخطط للوجبات', 'om-memo.svg', 'Mum plans meals for the whole week.')
                ] },
              { type: 'audio', title: 'Listen: the school council meeting',
                text: 'The school council talks about a problem in the canteen.',
                src: 'media/english/u3l5-council.mp3', image: PIC('om-takeout.svg'),
                listenFor: [ 'What the problem is', 'Why it happens', 'Two solutions' ],
                transcript: [
                  { who: 'Laila', t: 'Our problem today is food waste. Every day, the canteen throws away a lot of sandwiches and fruit.' },
                  { who: 'Omar', t: 'Why does that happen?' },
                  { who: 'Laila', t: 'The canteen makes more food than students eat. And some students take food, but they don\'t finish it.' },
                  { who: 'Hana', t: 'That\'s bad. Good food goes in the bin, and we waste money and water too. More garbage also means more pollution.' },
                  { who: 'Omar', t: 'I have an idea. Students can order their sandwiches the day before. Then the canteen knows how many to make.' },
                  { who: 'Hana', t: 'And we should donate the extra food to a food bank, so families who need it can eat.' },
                  { who: 'Laila', t: 'Great ideas! Let\'s make a poster and tell the head teacher.' }
                ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'What is Omar\'s idea?',
                options: [ 'Close the canteen.', 'Students order their sandwiches the day before.', 'Give the food to animals.', 'Make bigger sandwiches.' ], answer: 1,
                explain: 'Omar says students can order the day before, so the canteen knows how many to make.' },
              { type: 'table', title: 'Food waste: causes, effects and solutions',
                text: 'To solve a problem, ask: Why does it happen? What does it do? How can we fix it?',
                hint: { en: 'Causes = why. Effects = what happens. Solutions = how to fix it.', ar: 'الأسباب = لماذا تحدث المشكلة. الآثار = ماذا ينتج عنها. الحلول = كيف نعالجها.' },
                head: [ 'Causes', 'Effects', 'Solutions' ],
                rows: [
                  [ 'People cook more food than they eat.', 'Good food goes in the bin.', 'Plan meals and cook less.' ],
                  [ 'Restaurants throw away leftovers.', 'Poor families don\'t get enough food.', 'Donate extra food to food banks.' ],
                  [ 'People buy too much at the market.', 'We waste money and water.', 'Shop smart with a list.' ],
                  [ 'Food goes bad in hot weather.', 'More garbage and more pollution.', 'Store food properly, in the fridge.' ]
                ] },
              { type: 'sort', title: 'Cause, effect or solution?',
                groups: [ 'Cause', 'Effect', 'Solution' ],
                items: [
                  { t: 'We buy more bread than we need.', g: 0 },
                  { t: 'People don\'t think about waste.', g: 0 },
                  { t: 'The bins are full of food.', g: 1 },
                  { t: 'Families waste their money.', g: 1 },
                  { t: 'Feed leftovers to animals.', g: 2 },
                  { t: 'Use a shopping list.', g: 2 }
                ],
                explain: 'A cause says why. An effect says what happens. A solution says what we can do.' },
              { type: 'match', title: 'Match the problem to a solution',
                pairs: [
                  { a: 'We cook too much rice.', b: 'Plan meals and cook less.' },
                  { a: 'The restaurant has extra food.', b: 'Donate it to a food bank.' },
                  { a: 'The fruit goes bad in the sun.', b: 'Store it in the fridge.' },
                  { a: 'We forget what we need at the market.', b: 'Write a shopping list.' }
                ] },
              { type: 'blanks', title: 'because or so?',
                text: 'because gives the cause. so gives the result.',
                sentence: 'People throw away food [[because]] they cook too much.\nThere is more garbage, [[so]] there is more pollution.\nWe should plan meals [[because]] it saves money.\nThe canteen had extra sandwiches, [[so]] they donated them.',
                bank: [ 'because', 'so' ],
                explain: 'because + the reason (cause). so + the result (effect).' },
              { type: 'order', title: 'How to solve a community problem',
                items: [ 'Find the problem.', 'Ask why it happens: the causes.', 'Think about its effects.', 'Suggest solutions.', 'Make a plan and share it.' ],
                explain: 'Problem, causes, effects, solutions, then a plan.' },
              { type: 'truefalse', title: 'Think about it',
                statements: [
                  { s: 'Wasting food also wastes the water used to grow it.', answer: true },
                  { s: 'A food bank throws away old food.', answer: false, explain: 'A food bank collects food and gives it to people who need it.' },
                  { s: 'A shopping list can help us waste less food.', answer: true }
                ] },
              { type: 'speak', title: 'Present a solution',
                prompt: 'Choose a problem in your community, like food waste, litter or traffic. Say the problem, one cause, one effect and two solutions.',
                hint: { en: 'Use: The problem is... It happens because... We should... We can...', ar: 'استخدم: The problem is... و It happens because... و We should... و We can...' },
                model: 'The problem in our street is litter. It happens because there are not enough bins. As a result, the street is dirty and it smells bad. We should put more bins in the street. We can also make posters to tell people to keep the street clean.',
                audio: 'media/english/u3l5-speak.mp3', seconds: 50,
                checklist: [ 'The problem', 'One cause and one effect', 'Two solutions with should or can' ] }
            ],
            recap: [
              'To solve a problem, find its causes and effects, then suggest solutions.',
              'Food waste: plan meals, shop smart, donate extra food, store food properly.',
              'because gives a cause; so gives a result.'
            ]
          }
        ],
        quiz: [
          { type: 'mcq', q: 'What is the moral of "The Proud Rose"?', options: [ 'Don\'t judge others by how they look.', 'Roses need a lot of water.', 'Birds are kind.', 'Cactuses are beautiful.' ], answer: 0, explain: 'The rose judged the cactus by his thorns, but he was kind.', lesson: 'u3l3' },
          { type: 'mcq', q: 'Where is the stress in "mechanic"?', options: [ 'ME-chan-ic', 'me-CHAN-ic', 'me-chan-IC' ], answer: 1, explain: 'We say me-CHAN-ic: stress on the second syllable.', lesson: 'u3l3' },
          { type: 'input', q: 'The true story of a person\'s life is a ___.', answer: 'biography', accept: [ 'biography', 'a biography' ], explain: 'A biography tells a real life in time order.', lesson: 'u3l4' },
          { type: 'truefalse', q: 'Dr. Mostafa El-Sayed is an expert in nanoscience.', answer: true, explain: 'His team used tiny gold particles to help fight cancer.', lesson: 'u3l4' },
          { type: 'mcq', q: 'People cook too much, so food goes in the bin. "People cook too much" is the...', options: [ 'cause', 'effect', 'solution' ], answer: 0, explain: 'The cause is why the problem happens.', lesson: 'u3l5' },
          { type: 'mcq', q: 'A restaurant has extra food. What is a good solution?', options: [ 'Throw it away.', 'Donate it to a food bank.', 'Cook more.', 'Leave it in the sun.' ], answer: 1, explain: 'Food banks give food to people who need it.', lesson: 'u3l5' },
          { type: 'mcq', q: 'Who fixes cars and other vehicles?', options: [ 'a tailor', 'a mechanic', 'an architect', 'a paramedic' ], answer: 1, explain: 'A mechanic fixes vehicles.', lesson: 'u3l1' },
          { type: 'mcq', q: 'Who designs buildings?', options: [ 'an architect', 'a street cleaner', 'a delivery worker', 'a traffic officer' ], answer: 0, explain: 'An architect designs homes, schools and hospitals.', lesson: 'u3l1' },
          { type: 'input', q: 'A person who helps sick or hurt people in an ambulance is a ___.', answer: 'paramedic', accept: [ 'paramedic', 'a paramedic' ], explain: 'Paramedics help people in emergencies.', lesson: 'u3l1' },
          { type: 'mcq', q: 'My sister ___ ride a bike. She learned last year.', options: [ 'can', 'cans', 'can to', 'able' ], answer: 0, explain: 'can + verb, with no "to".', lesson: 'u3l2' },
          { type: 'mcq', q: 'They ___ able to clean the park on Friday.', options: [ 'is', 'am', 'are', 'can' ], answer: 2, explain: 'they → are able to.', lesson: 'u3l2' },
          { type: 'input', q: 'Complete with can\'t or can: A fish ___ walk.', answer: 'can\'t', accept: [ 'can\'t', 'cant', 'cannot', 'can not' ], explain: 'A fish can swim, but it can\'t walk.', lesson: 'u3l2' },
        ]
      },

      /* ------------------------------------------------------------------ UNIT 4 */
      {
        id: 'u4', no: 4, theme: 2,
        title: { en: 'Resources Around Us', ar: 'الموارد من حولنا' },
        summary: { en: 'Learn about old and new materials and energy, and give rules and advice with must and should.', ar: 'تتعرف على المواد القديمة والحديثة والطاقة، وتعبّر عن القواعد والنصائح باستخدام must و should.' },
        image: PIC('tutmask.webp'),
        lessons: [
          {
            id: 'u4l1', no: '1',
            title: { en: 'Egypt: Past and Present', ar: 'مصر: الماضي والحاضر' },
            minutes: 15, ready: true,
            objectives: [
              'Name materials the Ancient Egyptians used',
              'Understand a conversation about a history project',
              'Describe a material and what people made with it'
            ],
            vocab: [
              { en: 'granite', ar: 'جرانيت' }, { en: 'gold', ar: 'ذهب' }, { en: 'papyrus', ar: 'ورق البردي' }, { en: 'clay', ar: 'طين / صلصال' },
              { en: 'bricks', ar: 'طوب' }, { en: 'linen', ar: 'كتان' }, { en: 'amulet', ar: 'تميمة' }, { en: 'temple', ar: 'معبد' }
            ],
            slides: [
              { type: 'cards', title: 'Materials from the past',
                text: 'Listen and repeat.',
                cards: [
                  card('granite', 'a very hard stone; Aswan has a lot of it', 'جرانيت', 'om-rock.svg', 'Ancient Egyptians cut huge statues from granite.'),
                  card('gold', 'a yellow, shiny metal', 'ذهب', 'tutmask.webp', 'The mask of Tutankhamun is made of gold.'),
                  card('papyrus', 'a plant by the Nile; people made paper from it', 'ورق البردي', 'om-scroll.svg', 'They wrote stories on papyrus.'),
                  card('clay', 'soft, wet earth that gets hard in a fire', 'طين / صلصال', 'om-amphora.svg', 'People made pots and cups from clay.'),
                  card('bricks', 'blocks of mud or clay for building walls', 'طوب', 'om-brick.svg', 'Their houses were made of mud bricks.'),
                  card('linen', 'a light, cool cloth from the flax plant', 'كتان', 'om-thread.svg', 'Linen clothes are good for hot weather.'),
                  card('amulet', 'a small object people wore for good luck', 'تميمة', 'om-beetle.svg', 'The scarab amulet was very popular.'),
                  card('temple', 'a very big old building for the gods', 'معبد', 'karnak.webp', 'You can visit Karnak Temple in Luxor.')
                ] },
              { type: 'match', title: 'Match the word to its meaning',
                pairs: [
                  { a: 'material', b: 'what we use to make things' },
                  { a: 'ancient', b: 'very old, from a long time ago' },
                  { a: 'modern', b: 'new, from our time' },
                  { a: 'decorate', b: 'make something look nice' },
                  { a: 'survive', b: 'continue to exist for a long time' }
                ] },
              { type: 'audio', title: 'Listen: a history project',
                text: 'Nour and Omar talk about Omar\'s project in the library.',
                src: 'media/english/u4l1-dialogue.mp3', image: PIC('om-scroll.svg'),
                listenFor: [ 'Where Nour saw a papyrus scroll', 'Why people wore linen', 'What they made from granite' ],
                transcript: [
                  { who: 'Nour', t: 'Hi, Omar. Is that your history project?' },
                  { who: 'Omar', t: 'Yes. It\'s about materials the Ancient Egyptians used. Look at this papyrus scroll.' },
                  { who: 'Nour', t: 'I saw a real one at the Egyptian Museum last summer. The writing is still clear!' },
                  { who: 'Omar', t: 'Papyrus survives a long time in dry weather. People also wore linen clothes.' },
                  { who: 'Nour', t: 'Why linen?' },
                  { who: 'Omar', t: 'It comes from the flax plant. It\'s light and cool, so it\'s perfect for hot weather.' },
                  { who: 'Nour', t: 'What about buildings?' },
                  { who: 'Omar', t: 'Houses were made of mud bricks, but temples were made of stone. And they carved huge statues from granite.' },
                  { who: 'Nour', t: 'We still build with bricks and stone today!' }
                ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'Why did Ancient Egyptians wear linen?',
                options: [ 'It is heavy and warm.', 'It is light and cool.', 'It is made of gold.', 'It never gets dirty.' ], answer: 1,
                explain: 'Omar says linen is light and cool, so it is perfect for hot weather.' },
              { type: 'truefalse', title: 'True or false?',
                statements: [
                  { s: 'Houses were made of mud bricks.', answer: true },
                  { s: 'Statues were carved from papyrus.', answer: false, explain: 'They carved statues from granite. Papyrus was for writing.' },
                  { s: 'Nour saw a papyrus scroll at the Egyptian Museum.', answer: true }
                ] },
              { type: 'sort', title: 'What did they use it for?',
                groups: [ 'Building and statues', 'Writing and clothes', 'Jewelry and decoration' ],
                items: [
                  { t: 'granite', g: 0 }, { t: 'mud bricks', g: 0 }, { t: 'stone', g: 0 },
                  { t: 'papyrus', g: 1 }, { t: 'linen', g: 1 },
                  { t: 'gold', g: 2 }, { t: 'colored stones', g: 2 }, { t: 'amulets', g: 2 }
                ],
                explain: 'Stone, bricks and granite for building; papyrus for writing; linen for clothes; gold and colored stones for jewelry.' },
              { type: 'blanks', title: 'Complete the sentences',
                text: 'Use the words in the box. Two words are extra.',
                sentence: 'Ancient Egyptians wrote on [[papyrus]].\nThey made pots from [[clay]].\nThey carved big statues from [[granite]].\nYou can visit old [[temples]] in Luxor.',
                bank: [ 'papyrus', 'clay', 'granite', 'temples', 'linen', 'gold' ],
                explain: 'papyrus for writing, clay for pots, granite for statues, temples in Luxor.' },
              { type: 'input', title: 'Which material?',
                question: 'Which material comes from the flax plant?',
                answer: 'linen', accept: [ 'linen' ],
                explain: 'Linen is a light cloth made from flax.' },
              { type: 'speak', title: 'Your turn: describe a material',
                prompt: 'Choose one material. Say what it is like and what Ancient Egyptians made with it.',
                model: 'This is clay. It is soft and wet, but it gets hard in a fire. Ancient Egyptians used clay to make pots, cups and bricks. We still use clay today.',
                audio: 'media/english/u4l1-speak.mp3', seconds: 40,
                checklist: [ 'Name the material', 'Say what it is like: hard, soft, light...', 'Say what people made with it' ] }
            ],
            recap: [
              'Ancient Egyptians used granite, gold, papyrus, clay, bricks and linen.',
              'Ancient = very old; modern = new.',
              'Some old materials survive today: we still build with bricks and stone.'
            ]
          },
          {
            id: 'u4l2', no: '2',
            title: { en: 'Let\'s Use Energy Wisely: must and should', ar: 'لنستخدم الطاقة بحكمة: must و should' },
            minutes: 18, ready: true,
            objectives: [
              'Read about clean energy and saving energy',
              'Use must and mustn\'t for rules',
              'Use should and shouldn\'t for advice'
            ],
            vocab: [
              { en: 'energy', ar: 'طاقة' }, { en: 'solar panel', ar: 'لوح شمسي' }, { en: 'pollute', ar: 'يلوث' },
              { en: 'waste', ar: 'يهدر' }, { en: 'protect', ar: 'يحمي' }, { en: 'climate', ar: 'مناخ' }
            ],
            slides: [
              { type: 'cards', title: 'Energy words',
                text: 'Listen and repeat.',
                cards: [
                  card('energy', 'the power we use for light, heat and machines', 'طاقة', 'om-bulb.svg', 'We need energy to cook and to light our homes.'),
                  card('solar panel', 'a flat panel that makes electricity from sunlight', 'لوح شمسي', 'om-solar.svg', 'There are solar panels on our school roof.'),
                  card('pollute', 'make air, water or land dirty', 'يلوث', 'om-factory.svg', 'Smoke from cars pollutes the air.'),
                  card('waste', 'use more than you need', 'يهدر', 'om-wastebasket.svg', 'Don\'t waste water or electricity.'),
                  card('protect', 'keep something safe', 'يحمي', 'om-shield.svg', 'We must protect our planet.'),
                  card('climate', 'the usual weather of a place over many years', 'مناخ', 'om-globe.svg', 'Egypt has a hot, dry climate.')
                ] },
              { type: 'concept', title: 'Read: be an Energy Hero!',
                image: PIC('om-solar.svg'),
                points: [
                  { h: 'We need energy', t: 'Every day, we use energy to light our homes, cook food and charge our phones.' },
                  { h: 'Clean energy', t: 'Egypt has a lot of sunshine. Solar panels turn sunlight into electricity, and they don\'t pollute the air.' },
                  { h: 'At home', t: 'Turn off the lights when you leave a room. Close the fridge door quickly. Unplug your charger.' },
                  { h: 'On the road', t: 'Cars burn fuel and pollute the air. For short trips, walk or ride a bike. It\'s good for you, too!' }
                ],
                note: 'Small actions every day can protect our planet and our climate.' },
              { type: 'truefalse', title: 'Read and decide',
                statements: [
                  { s: 'Solar panels pollute the air.', answer: false, explain: 'Solar energy is clean. It doesn\'t pollute.' },
                  { s: 'You should close the fridge door quickly.', answer: true },
                  { s: 'Walking to a place near your home saves energy.', answer: true }
                ] },
              { type: 'concept', title: 'Grammar: must, mustn\'t, should, shouldn\'t',
                hint: { en: 'must = a rule; should = advice', ar: 'must = يجب (قاعدة)، mustn\'t = ممنوع، should = يُفضَّل (نصيحة)، shouldn\'t = لا يُفضَّل' },
                points: [
                  { h: 'must', t: 'A rule, or something very important: You **must** stop at a red light.' },
                  { h: 'mustn\'t', t: 'Not allowed: You **mustn\'t** touch electric wires.' },
                  { h: 'should', t: 'Good advice: You **should** turn off the lights.' },
                  { h: 'shouldn\'t', t: 'Not a good idea: You **shouldn\'t** leave the TV on all night.' }
                ],
                note: 'After must and should, use the verb with no "to": We must **save** water. NOT We must to save water.' },
              { type: 'sort', title: 'Which word fits best?',
                text: 'Rules and laws → must / mustn\'t. Good ideas → should.',
                groups: [ 'You must...', 'You mustn\'t...', 'You should...' ],
                items: [
                  { t: 'stop at a red traffic light', g: 0 }, { t: 'wear a seat belt in the car', g: 0 },
                  { t: 'touch electric wires', g: 1 }, { t: 'throw rubbish in the Nile', g: 1 }, { t: 'run near the swimming pool', g: 1 },
                  { t: 'eat more fruit', g: 2 }, { t: 'go to bed early before an exam', g: 2 }
                ],
                explain: 'Traffic rules are laws: must. Dangerous or not allowed: mustn\'t. Good ideas for you: should.' },
              { type: 'blanks', title: 'Rules and advice',
                text: 'Use the words in the box.',
                sentence: 'You [[mustn\'t]] cross the street when the light is red.\nYou look tired. You [[should]] go to bed early.\nWe [[must]] wear our uniform at school.\nYou [[shouldn\'t]] leave the lights on all night.',
                bank: [ 'must', 'mustn\'t', 'should', 'shouldn\'t' ],
                explain: 'Red light: not allowed → mustn\'t. Tired: advice → should. School rule → must. Bad idea → shouldn\'t.' },
              { type: 'spot', title: 'Listen and find the mistake',
                audio: 'media/english/u4l2-spot.mp3',
                passage: 'We must to turn off the lights when we leave the classroom.',
                question: 'Which word is wrong?',
                options: [ 'must', 'to', 'turn off', 'leave' ], answer: 1,
                explain: 'No "to" after must: We must **turn off** the lights.' },
              { type: 'mcq', title: 'What do you say?',
                question: 'Your friend leaves the fridge door open. What do you say?',
                options: [ 'You mustn\'t close the fridge door.', 'You should close the fridge door quickly.', 'You should leave it open.', 'You must to close it.' ], answer: 1,
                explain: 'This is good advice: You should close the fridge door quickly.' },
              { type: 'speak', title: 'Role-play: an Energy Hero',
                prompt: 'Your friend never turns off the lights or the TV. Give your friend advice.',
                hint: { en: 'Use should, shouldn\'t, must and mustn\'t.', ar: 'قدّم نصيحة لصديقك باستخدام should و shouldn\'t و must و mustn\'t.' },
                model: 'Ziad, you shouldn\'t leave the TV on when you go out. You should turn off the lights, too. Energy isn\'t endless, and we must protect our planet. Let\'s be Energy Heroes together!',
                audio: 'media/english/u4l2-speak.mp3', seconds: 40,
                checklist: [ 'should / shouldn\'t for advice', 'must / mustn\'t for rules', 'A reason: because...' ] }
            ],
            recap: [
              'Solar energy is clean; fuel from cars pollutes the air.',
              'must / mustn\'t = rules. should / shouldn\'t = advice.',
              'After must and should: the verb with no "to".'
            ]
          },
          {
            id: 'u4l3', no: '3',
            title: { en: 'Gifts from Under the Ground and the oo Sounds', ar: 'كنوز من باطن الأرض وصوتا oo' },
            minutes: 18, ready: true,
            objectives: [
              'Learn about minerals, oil and gas from under the ground in Egypt',
              'Say what we use gold, iron, oil and natural gas for',
              'Hear the long oo in food and the short oo in book'
            ],
            vocab: [
              { en: 'minerals', ar: 'معادن' }, { en: 'natural resources', ar: 'الموارد الطبيعية' }, { en: 'gold', ar: 'ذهب' },
              { en: 'iron', ar: 'حديد' }, { en: 'steel', ar: 'صلب' }, { en: 'oil', ar: 'البترول / النفط' }, { en: 'natural gas', ar: 'غاز طبيعي' }, { en: 'valuable', ar: 'قيّم / ثمين' }
            ],
            slides: [
              { type: 'cards', title: 'Gifts from under the ground',
                text: 'Tap each card and repeat.',
                cards: [
                  card('minerals', 'natural things in rocks, like gold and iron', 'معادن', 'om-rock.svg', 'Egypt\'s deserts are rich in minerals.'),
                  card('gold', 'a valuable yellow metal', 'ذهب', 'om-coin.svg', 'The ring is made of gold.'),
                  card('jewelry', 'rings, necklaces and bracelets', 'مجوهرات', 'om-ring.svg', 'Ancient Egyptians made beautiful gold jewelry.'),
                  card('iron', 'a strong grey metal', 'حديد', 'om-magnet.svg', 'Iron is used to make steel.'),
                  card('steel', 'a very strong metal made from iron', 'صلب', 'om-construction.svg', 'Bridges and tall buildings need steel.'),
                  card('oil', 'a thick black liquid from deep under the ground', 'البترول / النفط', 'om-oil.svg', 'Cars and planes need fuel made from oil.'),
                  card('natural gas', 'a gas from under the ground that we burn for energy', 'غاز طبيعي', 'om-fire.svg', 'We cook with natural gas.')
                ] },
              { type: 'audio', title: 'Listen: at the geology museum',
                text: 'Yasmin and Ali visit a museum of rocks and minerals in Cairo. A guide shows them around.',
                src: 'media/english/u4l3-museum.mp3', image: PIC('om-rock.svg'),
                listenFor: [ 'Where Egypt\'s gold comes from', 'What iron is used for', 'Where Egypt finds natural gas' ],
                transcript: [
                  { who: 'Guide', t: 'Welcome! Egypt has many valuable gifts under the ground. We call them natural resources.' },
                  { who: 'Yasmin', t: 'Is this shiny yellow rock gold?' },
                  { who: 'Guide', t: 'Yes. Gold comes from the Eastern Desert, near the Red Sea. The ancient Egyptians made jewelry from it for their kings.' },
                  { who: 'Ali', t: 'And this dark rock?' },
                  { who: 'Guide', t: 'That is iron. Egypt finds iron in the Western Desert. Factories make steel from it, and we use steel to build bridges, buildings and cars.' },
                  { who: 'Yasmin', t: 'What about oil and natural gas?' },
                  { who: 'Guide', t: 'They are deep under the ground and the sea. A very big gas field was found under the Mediterranean Sea in 2015. We use gas for cooking, heating and making electricity.' },
                  { who: 'Ali', t: 'So the ground is full of treasure!' }
                ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'Where does Egypt\'s gold come from?',
                options: [ 'The Western Desert', 'The Eastern Desert, near the Red Sea', 'The Mediterranean Sea', 'The Nile Delta' ], answer: 1,
                explain: 'The guide says: "Gold comes from the Eastern Desert, near the Red Sea."' },
              { type: 'match', title: 'What do we use it for?',
                pairs: [
                  { a: 'gold', b: 'jewelry, like rings and necklaces' },
                  { a: 'iron', b: 'making steel for bridges and cars' },
                  { a: 'oil', b: 'fuel to make cars and planes go' },
                  { a: 'natural gas', b: 'cooking, heating and making electricity' }
                ] },
              { type: 'blanks', title: 'Complete the sentences',
                text: 'Use the words in the box. One word is extra.',
                sentence: 'Gold is a [[valuable]] metal.\nOil is a thick black [[liquid]].\nFactories make [[steel]] from iron.\nWe find many [[minerals]] in rocks.',
                bank: [ 'valuable', 'liquid', 'steel', 'minerals', 'jewelry' ],
                explain: 'valuable = worth a lot. Oil is a liquid. Steel is made from iron. Minerals are found in rocks.' },
              { type: 'concept', title: 'Sounds: two oo sounds',
                text: 'The letters oo can make a long sound or a short sound.',
                hint: { en: 'Long /uː/ as in food. Short /ʊ/ as in book.', ar: 'الحرفان oo لهما نطقان: طويل /uː/ كما في food، وقصير /ʊ/ كما في book.' },
                points: [
                  { h: 'Long /uː/', t: 'food, moon, school, spoon, tooth, zoo, boot' },
                  { h: 'Short /ʊ/', t: 'book, good, foot, wood, look, cook, hook' }
                ],
                note: 'You can\'t see the difference in the spelling. Listen and learn each word.' },
              { type: 'cards', title: 'Listen: long or short oo?',
                text: 'Tap the sound and repeat.',
                cards: [
                  card('spoon', 'long oo /uː/', 'oo طويلة', 'om-spoon.svg', 'Eat your soup with a spoon.'),
                  card('moon', 'long oo /uː/', 'oo طويلة', 'om-moon.svg', 'The moon is bright tonight.'),
                  card('tooth', 'long oo /uː/', 'oo طويلة', 'om-tooth.svg', 'My tooth hurts.'),
                  card('book', 'short oo /ʊ/', 'oo قصيرة', 'om-book.svg', 'This book is about rocks.'),
                  card('foot', 'short oo /ʊ/', 'oo قصيرة', 'om-foot.svg', 'I hurt my foot.'),
                  card('wood', 'short oo /ʊ/', 'oo قصيرة', 'om-wood.svg', 'The table is made of wood.')
                ] },
              { type: 'sort', title: 'Long or short?',
                text: 'Say each word aloud. Sort it by its oo sound.',
                groups: [ 'Long /uː/ like food', 'Short /ʊ/ like book' ],
                items: [
                  { t: 'school', g: 0 }, { t: 'zoo', g: 0 }, { t: 'boot', g: 0 }, { t: 'noodles', g: 0 },
                  { t: 'good', g: 1 }, { t: 'look', g: 1 }, { t: 'cook', g: 1 }, { t: 'hook', g: 1 }
                ],
                explain: 'school, zoo, boot, noodles: long /uː/. good, look, cook, hook: short /ʊ/.' },
              { type: 'mcq', title: 'Listen and choose',
                text: 'Play the sound, then choose.',
                audio: SAY('tooth'),
                question: 'Which word has the same oo sound as "tooth"?',
                options: [ 'foot', 'food', 'wood', 'good' ], answer: 1,
                explain: 'tooth and food have the long /uː/. foot, wood and good have the short /ʊ/.' },
              { type: 'speak', title: 'Your turn: a gift from under the ground',
                prompt: 'Choose gold, iron, oil or natural gas. Say where we find it in Egypt and what we use it for.',
                model: 'Natural gas is a gift from under the ground. Egypt finds it under the Mediterranean Sea. We use it for cooking and heating, and power stations use it to make electricity. It is a very valuable natural resource.',
                audio: 'media/english/u4l3-speak.mp3', seconds: 40,
                checklist: [ 'Name the resource', 'Where we find it', 'What we use it for' ] }
            ],
            recap: [
              'Natural resources from under the ground: gold, iron, oil and natural gas.',
              'Gold makes jewelry, iron makes steel, oil and gas give us energy.',
              'oo can be long (food, moon) or short (book, foot).'
            ]
          },
          {
            id: 'u4l4', no: '4',
            title: { en: 'Man-Made Resources: Doing Research', ar: 'الموارد المصنّعة: كيف نقوم ببحث' },
            minutes: 17, ready: true,
            objectives: [
              'Say what glass, paper, plastic and bricks are made from',
              'Use is made from and are made from',
              'Follow the steps for doing research'
            ],
            vocab: [
              { en: 'man-made', ar: 'من صنع الإنسان' }, { en: 'natural material', ar: 'مادة طبيعية' }, { en: 'research', ar: 'بحث' },
              { en: 'bricks', ar: 'طوب' }, { en: 'glass', ar: 'زجاج' }, { en: 'plastic', ar: 'بلاستيك' }, { en: 'source', ar: 'مصدر' }
            ],
            slides: [
              { type: 'cards', title: 'New words: made by people',
                text: 'Tap each card and repeat.',
                cards: [
                  card('man-made', 'made by people, not by nature', 'من صنع الإنسان', 'om-factory.svg', 'Plastic is a man-made material.'),
                  card('natural material', 'something from nature, like sand, wood or clay', 'مادة طبيعية', 'om-seedling.svg', 'Wood is a natural material.'),
                  card('glass', 'a hard material you can see through', 'زجاج', 'om-glass.svg', 'The window is made of glass.'),
                  card('plastic', 'a light material made from oil', 'بلاستيك', 'om-cup.svg', 'Don\'t throw plastic bottles in the river.'),
                  card('bricks', 'blocks for building walls', 'طوب', 'om-brick.svg', 'The workers built the wall with bricks.'),
                  card('research', 'looking for information to learn about something', 'بحث', 'om-magnifier.svg', 'I did some research on glass.')
                ] },
              { type: 'audio', title: 'Listen: Laila\'s research project',
                text: 'Laila talks to her dad about her school project.',
                src: 'media/english/u4l4-research.mp3', image: PIC('om-magnifier.svg'),
                listenFor: [ 'Laila\'s topic', 'Where she finds information', 'What glass is made from' ],
                transcript: [
                  { who: 'Laila', t: 'Dad, I have to do research about man-made resources. Where do I start?' },
                  { who: 'Father', t: 'First, choose one topic. What do you want to learn about?' },
                  { who: 'Laila', t: 'Glass! We use it every day.' },
                  { who: 'Father', t: 'Good. Now write some questions. What is it made from? How do we make it?' },
                  { who: 'Laila', t: 'OK. Can I just copy a page from the internet?' },
                  { who: 'Father', t: 'No. Use different sources: your school book, a safe website or an adult. Then write notes in your own words.' },
                  { who: 'Laila', t: 'I found it! Glass is made from sand. Factories heat the sand until it becomes a liquid.' },
                  { who: 'Father', t: 'Excellent. Now add a picture and check your spelling.' }
                ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'What is glass made from?',
                options: [ 'wood', 'clay', 'sand', 'oil' ], answer: 2,
                explain: 'Laila says: "Glass is made from sand."' },
              { type: 'sort', title: 'Natural or man-made?',
                groups: [ 'Natural material', 'Man-made resource' ],
                items: [
                  { t: 'sand', g: 0 }, { t: 'wood', g: 0 }, { t: 'clay', g: 0 }, { t: 'oil', g: 0 },
                  { t: 'glass', g: 1 }, { t: 'paper', g: 1 }, { t: 'bricks', g: 1 }, { t: 'plastic', g: 1 }
                ],
                explain: 'Natural materials come from nature. People make man-made resources from them.' },
              { type: 'match', title: 'What is it made from?',
                pairs: [
                  { a: 'glass', b: 'sand' },
                  { a: 'paper', b: 'wood from trees' },
                  { a: 'plastic', b: 'oil' },
                  { a: 'bricks', b: 'clay' },
                  { a: 'steel', b: 'iron' }
                ] },
              { type: 'blanks', title: 'is made from / are made from',
                text: 'Use is for one thing and are for more than one.',
                hint: { en: 'Glass is made from sand. Bricks are made from clay.', ar: 'نستخدم is made from للمفرد و are made from للجمع.' },
                sentence: 'Paper [[is]] made from wood.\nBricks [[are]] made from clay.\nPlastic bottles [[are]] made from oil.\nA glass window [[is]] made from sand.',
                bank: [ 'is', 'are' ],
                explain: 'One thing (paper, a window) → is made from. More than one (bricks, bottles) → are made from.' },
              { type: 'table', title: 'Tips for doing research',
                head: [ 'Step', 'Laila\'s research' ],
                rows: [
                  [ 'Choose your topic.', 'glass' ],
                  [ 'Ask simple questions.', 'What is it made from? How do factories make it?' ],
                  [ 'Use different sources.', 'her school book, a safe website, her dad' ],
                  [ 'Write short notes in your own words.', 'glass = sand + great heat' ],
                  [ 'Organize your ideas.', 'What it is, how we make it, how we use it' ],
                  [ 'Add pictures or drawings.', 'a photo of a glass factory' ],
                  [ 'Check spelling, grammar and punctuation.', 'She reads it again at the end.' ]
                ] },
              { type: 'truefalse', title: 'Good research?',
                statements: [
                  { s: 'Copy a whole page from a website.', answer: false, explain: 'Write short notes in your own words.' },
                  { s: 'Use more than one source.', answer: true },
                  { s: 'Ask an adult to help you find safe websites.', answer: true },
                  { s: 'Never check your spelling.', answer: false, explain: 'Always check spelling, grammar and punctuation at the end.' }
                ] },
              { type: 'order', title: 'Put the research steps in order',
                items: [ 'Choose your topic.', 'Write some simple questions.', 'Look for answers in different sources.', 'Write short notes in your own words.', 'Organize your ideas and add pictures.', 'Check your work.' ],
                explain: 'Topic, questions, sources, notes, organize, check.' },
              { type: 'speak', title: 'Your turn: my research topic',
                prompt: 'Choose a man-made resource: paper, plastic, bricks or steel. Say what it is made from, two questions you will ask and where you will look.',
                model: 'My research topic is paper. Paper is made from wood. My questions are: How do factories make paper? How can we recycle it? I will read my school book, search a safe website and ask my teacher.',
                audio: 'media/english/u4l4-speak.mp3', seconds: 45,
                checklist: [ 'Your topic and what it is made from', 'Two questions', 'Two sources' ] }
            ],
            recap: [
              'Man-made resources are made from natural materials.',
              'Glass is made from sand. Bricks are made from clay.',
              'Research: topic, questions, sources, notes in your own words, check your work.'
            ]
          },
          {
            id: 'u4l5', no: '5',
            title: { en: 'Think and Create: a Fact File About the High Dam', ar: 'فكّر وابتكر: ملف حقائق عن السد العالي' },
            minutes: 16, ready: true,
            objectives: [
              'Read key facts about the High Dam in Aswan',
              'Know how a fact file is organized: title, sub-headings, short sentences',
              'Plan and present a fact file'
            ],
            vocab: [
              { en: 'dam', ar: 'سد' }, { en: 'flooding', ar: 'فيضان' }, { en: 'irrigation', ar: 'ري الأرض' },
              { en: 'drought', ar: 'جفاف' }, { en: 'huge', ar: 'ضخم' }, { en: 'fact file', ar: 'ملف حقائق' }
            ],
            slides: [
              { type: 'concept', title: 'Read: a fact file about the High Dam',
                text: 'A fact file gives key facts under clear sub-headings.',
                image: PIC('highdam.webp'),
                points: [
                  { h: 'Where is it?', t: 'The High Dam is a huge wall across the Nile in Aswan, in the south of Egypt.' },
                  { h: 'When was it built?', t: 'Thousands of workers built it between 1960 and 1970. It officially opened in 1971.' },
                  { h: 'Why was it built?', t: 'To stop flooding, to keep water for dry years and to make electricity.' },
                  { h: 'Amazing facts', t: 'It is about 3.8 kilometers long and 111 meters high. Behind it is Lake Nasser, one of the biggest man-made lakes in the world.' }
                ],
                note: 'Fact file = a title, sub-headings, short sentences and pictures.' },
              { type: 'audio', title: 'Listen: a visit to the High Dam',
                text: 'Karim and Mona visit the High Dam with a guide.',
                src: 'media/english/u4l5-dam.mp3', image: PIC('highdam.webp'),
                listenFor: [ 'What happened before the dam', 'How the dam helps farmers', 'What happened to the Abu Simbel temples' ],
                transcript: [
                  { who: 'Guide', t: 'Here we are on top of the High Dam. On this side is Lake Nasser. On the other side, the Nile flows north to the Mediterranean.' },
                  { who: 'Mona', t: 'Why did Egypt build it?' },
                  { who: 'Guide', t: 'Before the dam, the Nile flooded every summer. Some years, the flood destroyed villages and crops. In other years, there was too little water.' },
                  { who: 'Karim', t: 'And now?' },
                  { who: 'Guide', t: 'Now the dam holds the water in the lake. Farmers get water for irrigation all year, so they can grow crops two or three times a year. The dam also makes electricity for homes and factories.' },
                  { who: 'Mona', t: 'Did the lake cover any old temples?' },
                  { who: 'Guide', t: 'Good question. The water was going to cover the temples of Abu Simbel, so engineers cut them into big blocks and moved them to higher ground.' }
                ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'How does the High Dam help farmers?',
                options: [ 'It gives them water for irrigation all year.', 'It brings a big flood every summer.', 'It moves their crops to Cairo.', 'It makes the land dry.' ], answer: 0,
                explain: 'The guide says: "Farmers get water for irrigation all year."' },
              { type: 'reveal', title: 'Why did Egypt build the High Dam?',
                text: 'Tap each card.',
                cards: [
                  { h: 'To stop flooding', t: 'Big floods used to destroy villages and crops. The dam controls the water.', icon: PIC('om-wave.svg') },
                  { h: 'To store water', t: 'Lake Nasser keeps water for years of drought.', icon: PIC('om-droplet.svg') },
                  { h: 'To make electricity', t: 'The water turns machines inside the dam to make electricity.', icon: PIC('om-bulb.svg') }
                ] },
              { type: 'truefalse', title: 'True or false?',
                statements: [
                  { s: 'The High Dam is in Aswan.', answer: true },
                  { s: 'It was built between 1960 and 1970.', answer: true },
                  { s: 'Lake Nasser is a natural lake.', answer: false, explain: 'It is a man-made lake. It formed behind the dam.' },
                  { s: 'The Abu Simbel temples were moved to save them from the water.', answer: true }
                ] },
              { type: 'match', title: 'Match the sub-heading to the fact',
                pairs: [
                  { a: 'Where is it?', b: 'across the Nile in Aswan' },
                  { a: 'When was it built?', b: 'between 1960 and 1970' },
                  { a: 'Why was it built?', b: 'to control floods and store water' },
                  { a: 'Amazing fact', b: 'Lake Nasser is one of the biggest man-made lakes.' }
                ] },
              { type: 'input', title: 'Quick fact',
                question: 'What is the name of the big lake behind the High Dam? Lake ___',
                answer: 'Nasser', accept: [ 'Nasser', 'Lake Nasser', 'Naser' ],
                explain: 'Lake Nasser formed behind the High Dam.' },
              { type: 'order', title: 'How to make a fact file',
                items: [ 'Ask and answer questions about your topic.', 'Find the key facts.', 'Write short sentences.', 'Add a title and sub-headings.', 'Include pictures.', 'Check spelling and grammar.' ],
                explain: 'Questions, facts, sentences, title and sub-headings, pictures, check.' },
              { type: 'speak', title: 'Present your fact file',
                prompt: 'Present a fact file about the High Dam, or another great place in Egypt. Use sub-headings: Where? When? Why? Amazing facts.',
                model: 'My fact file is about the High Dam. Where is it? It is across the Nile in Aswan. When was it built? It was built between 1960 and 1970. Why was it built? To stop floods, store water and make electricity. Amazing fact: Lake Nasser, behind the dam, is one of the biggest man-made lakes in the world.',
                audio: 'media/english/u4l5-speak.mp3', seconds: 50,
                checklist: [ 'A title', 'Three or four sub-headings', 'Short, clear facts' ] }
            ],
            recap: [
              'The High Dam in Aswan was built between 1960 and 1970.',
              'It stops floods, stores water for irrigation and makes electricity.',
              'A fact file has a title, sub-headings, short sentences and pictures.'
            ]
          }
        ],
        quiz: [
          { type: 'mcq', q: 'Factories make steel from...', options: [ 'gold', 'iron', 'sand', 'oil' ], answer: 1, explain: 'Steel is a strong metal made from iron.', lesson: 'u4l3' },
          { type: 'mcq', q: 'Which word has a short oo, like "book"?', options: [ 'moon', 'food', 'foot', 'spoon' ], answer: 2, explain: 'foot and book have the short /ʊ/.', lesson: 'u4l3' },
          { type: 'mcq', q: 'Glass is made from...', options: [ 'clay', 'sand', 'wood', 'iron' ], answer: 1, explain: 'Factories heat sand to make glass.', lesson: 'u4l4' },
          { type: 'truefalse', q: 'When you do research, you should copy a whole page from a website.', answer: false, explain: 'Write short notes in your own words, and use more than one source.', lesson: 'u4l4' },
          { type: 'input', q: 'The big lake behind the High Dam is Lake ___.', answer: 'Nasser', accept: [ 'Nasser', 'Naser' ], explain: 'Lake Nasser is one of the biggest man-made lakes in the world.', lesson: 'u4l5' },
          { type: 'mcq', q: 'Why did Egypt build the High Dam?', options: [ 'To stop floods and store water', 'To make the Nile flow south', 'To build a new city', 'To catch more fish' ], answer: 0, explain: 'It controls floods, stores water for irrigation and makes electricity.', lesson: 'u4l5' },
          { type: 'mcq', q: 'Ancient Egyptians wrote on...', options: [ 'granite', 'papyrus', 'gold', 'bricks' ], answer: 1, explain: 'Papyrus was their paper.', lesson: 'u4l1' },
          { type: 'mcq', q: 'Which material is a very hard stone from Aswan?', options: [ 'clay', 'linen', 'granite', 'papyrus' ], answer: 2, explain: 'Huge statues were carved from granite.', lesson: 'u4l1' },
          { type: 'input', q: 'Soft, wet earth for making pots is ___.', answer: 'clay', accept: [ 'clay' ], explain: 'Clay gets hard in a fire.', lesson: 'u4l1' },
          { type: 'mcq', q: 'Smoke from cars ___ the air.', options: [ 'protects', 'pollutes', 'saves', 'cleans' ], answer: 1, explain: 'Pollute = make dirty.', lesson: 'u4l2' },
          { type: 'mcq', q: 'You ___ touch electric wires. It\'s dangerous!', options: [ 'should', 'must', 'mustn\'t', 'can' ], answer: 2, explain: 'Not allowed → mustn\'t.', lesson: 'u4l2' },
          { type: 'truefalse', q: '"We must to save water" is correct.', answer: false, explain: 'No "to" after must: We must save water.', lesson: 'u4l2' }
        ]
      },

      /* ------------------------------------------------------------------ UNIT 5 */
      {
        id: 'u5', no: 5, theme: 2,
        title: { en: 'Made in Egypt', ar: 'صُنع في مصر' },
        summary: { en: 'Talk about trips, museums and new cities in Egypt, and use the past simple.', ar: 'تتحدث عن الرحلات والمتاحف والمدن الجديدة في مصر، وتستخدم زمن الماضي البسيط.' },
        image: PIC('gem.webp'),
        lessons: [
          {
            id: 'u5l1', no: '1',
            title: { en: 'A Trip Through Time', ar: 'رحلة عبر الزمن' },
            minutes: 15, ready: true,
            objectives: [
              'Learn travel and museum words',
              'Understand a guided tour of the Grand Egyptian Museum',
              'Ask for help at an information desk'
            ],
            vocab: [
              { en: 'passport', ar: 'جواز سفر' }, { en: 'luggage', ar: 'أمتعة' }, { en: 'souvenir', ar: 'تذكار' }, { en: 'brochure', ar: 'كتيّب' },
              { en: 'exhibition', ar: 'معرض' }, { en: 'guided tour', ar: 'جولة بمرشد' }
            ],
            slides: [
              { type: 'cards', title: 'Travel words',
                text: 'Listen and repeat.',
                cards: [
                  card('passport', 'a small book you need to travel to another country', 'جواز سفر', 'om-passport.svg', 'Don\'t forget your passport at the airport.'),
                  card('luggage', 'the bags and suitcases you take on a trip', 'أمتعة', 'om-luggage.svg', 'Our luggage is very heavy.'),
                  card('souvenir', 'a small thing you buy to remember a place', 'تذكار', 'om-gift.svg', 'I bought a small pyramid as a souvenir.'),
                  card('brochure', 'a small book with pictures and information', 'كتيّب', 'om-map.svg', 'The brochure has a map of the museum.'),
                  card('exhibition', 'a show of special objects in a museum', 'معرض', 'om-picture.svg', 'We saw old jewelry in the exhibition.'),
                  card('travel plan', 'a list of places and times for a trip', 'خطة سفر', 'om-calendar.svg', 'Our teacher gave us a travel plan.'),
                  card('information desk', 'a place where you ask for help', 'مكتب الاستعلامات', 'om-info.svg', 'Ask at the information desk.'),
                  card('guided tour', 'a visit with a person who explains things', 'جولة بمرشد', 'om-flag.svg', 'The guided tour starts at ten.')
                ] },
              { type: 'blanks', title: 'Travel verbs',
                text: 'Use the words in the box. One word is extra.',
                sentence: 'I want to [[book]] a hotel room in Luxor.\nDon\'t forget to [[pack]] your clothes.\nWe [[board]] the plane at gate 5.\nNext summer, we will [[fly]] to Aswan.',
                bank: [ 'book', 'pack', 'board', 'fly', 'visit' ],
                explain: 'book a room, pack clothes, board a plane, fly to a city.' },
              { type: 'audio', title: 'Listen: at the Grand Egyptian Museum',
                text: 'Hana is on a guided tour. Listen to the guide.',
                src: 'media/english/u5l1-dialogue.mp3', image: PIC('gem.webp'),
                listenFor: [ 'Why the museum\'s place is special', 'Where Tutankhamun\'s treasures are', 'Where visitors can ask for help' ],
                transcript: [
                  { who: 'Guide', t: 'Welcome to the Grand Egyptian Museum! My name is Sherif, and I\'m your guide today.' },
                  { who: 'Hana', t: 'Thank you! Why is the museum here, near Giza?' },
                  { who: 'Guide', t: 'From the windows, you can see the Pyramids. The old and the new are side by side.' },
                  { who: 'Hana', t: 'Where are Tutankhamun\'s treasures?' },
                  { who: 'Guide', t: 'Upstairs, in a special exhibition. You can see his golden mask and his jewelry.' },
                  { who: 'Hana', t: 'And if I get lost?' },
                  { who: 'Guide', t: 'Ask at the information desk near the entrance. They have free brochures with a map.' },
                  { who: 'Hana', t: 'Great. After the tour, I want to buy a souvenir for my brother.' },
                  { who: 'Guide', t: 'The gift shop is next to the exit. Enjoy your visit!' }
                ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'Why is the place of the museum special?',
                options: [ 'It is in the middle of the sea.', 'You can see the Pyramids from it.', 'It is under the ground.', 'It is next to the airport.' ], answer: 1,
                explain: 'The guide says you can see the Pyramids from the windows.' },
              { type: 'truefalse', title: 'True or false?',
                statements: [
                  { s: 'The guide\'s name is Sherif.', answer: true },
                  { s: 'Tutankhamun\'s treasures are in the garden.', answer: false, explain: 'They are upstairs, in a special exhibition.' },
                  { s: 'The brochures have a map.', answer: true },
                  { s: 'Hana wants to buy a souvenir for her sister.', answer: false, explain: 'It is for her brother.' }
                ] },
              { type: 'match', title: 'Match the word to its meaning',
                pairs: [
                  { a: 'passport', b: 'you need it to travel to another country' },
                  { a: 'brochure', b: 'a small book with pictures and information' },
                  { a: 'exhibition', b: 'a show of special objects' },
                  { a: 'guided tour', b: 'a visit with a person who explains' },
                  { a: 'luggage', b: 'the bags you take on a trip' }
                ] },
              { type: 'order', title: 'Plan a trip',
                text: 'Put the steps in order.',
                items: [ 'Make a travel plan.', 'Book the tickets and the hotel.', 'Pack your luggage.', 'Board the plane or the train.', 'Take a guided tour of the city.', 'Buy souvenirs for your family.' ],
                explain: 'Plan, book, pack, board, visit, and buy souvenirs at the end.' },
              { type: 'speak', title: 'Role-play: at the information desk',
                prompt: 'You are at the museum information desk. Ask where the exhibition is, when the next tour starts, and for a brochure.',
                hint: { en: 'Start with "Excuse me" and use "please".', ar: 'ابدأ بـ Excuse me واستخدم please لتكون مهذبًا.' },
                model: 'Excuse me. I want to see Tutankhamun\'s treasures. Where is the exhibition, please? What time does the next guided tour start? Can I have a brochure with a map, please? Thank you very much!',
                audio: 'media/english/u5l1-speak.mp3', seconds: 40,
                checklist: [ 'Excuse me... please', 'A Where question', 'A What time question' ] }
            ],
            recap: [
              'Travel words: passport, luggage, souvenir, brochure, travel plan.',
              'Museum words: exhibition, guided tour, information desk.',
              'Travel verbs: book, pack, board, fly.'
            ]
          },
          {
            id: 'u5l2', no: '2',
            title: { en: 'A Dream Comes True: the Past Simple', ar: 'حلم يتحقق: الماضي البسيط' },
            minutes: 18, ready: true,
            objectives: [
              'Read about Al Galala, a new city in Egypt',
              'Use the past simple: regular and irregular verbs',
              'Make negatives and questions with did'
            ],
            vocab: [ { en: 'cable car', ar: 'تلفريك' }, { en: 'sustainable', ar: 'مستدام' }, { en: 'plateau', ar: 'هضبة' } ],
            slides: [
              { type: 'concept', title: 'Read: Al Galala, a city on the mountain',
                image: PIC('galala.webp'),
                points: [
                  { h: 'In the past', t: 'Not long ago, the Galala mountains near Ain Sokhna were empty. There were no homes and no people.' },
                  { h: 'A big plan', t: 'In 2015, Egypt started to build a new city there. Workers built roads, hotels, homes and a university.' },
                  { h: 'Today', t: 'Today, Al Galala has beaches, a water park and a cable car. From the cable car, visitors see the mountains and the Red Sea.' },
                  { h: 'Learning', t: 'Galala University opened in 2020. Students from Egypt and other countries study medicine and engineering there.' }
                ],
                note: 'Al Galala is one of Egypt\'s new smart cities.' },
              { type: 'truefalse', title: 'Read and decide',
                statements: [
                  { s: 'In the past, there were many homes on the mountain.', answer: false, explain: 'It was empty. There were no homes.' },
                  { s: 'Al Galala has a cable car.', answer: true },
                  { s: 'Only Egyptian students study at Galala University.', answer: false, explain: 'Students from other countries study there too.' }
                ] },
              { type: 'concept', title: 'Grammar: the past simple',
                text: 'We use the past simple for actions that finished in the past.',
                hint: { en: 'Time words: yesterday, last week, ago, in 2015', ar: 'نستخدم الماضي البسيط لحدث انتهى في الماضي. كلمات دالة: yesterday و last week و ago.' },
                points: [
                  { h: 'Regular verbs: + ed', t: 'We **visited** Al Galala last summer. play → played, study → studied, stop → stopped' },
                  { h: 'Irregular verbs', t: 'go → went, see → saw, buy → bought, eat → ate, take → took' },
                  { h: 'Negative', t: 'didn\'t + verb: We **didn\'t go** by train.' },
                  { h: 'Questions', t: '**Did** you **enjoy** the trip? Yes, I did. / No, I didn\'t.' },
                  { h: 'was / were', t: 'The mountain **was** empty. There **were** no roads.' }
                ],
                note: 'After did and didn\'t, use the verb with no -ed: Did you **visit**? NOT Did you visited?' },
              { type: 'table', title: 'Verb forms',
                head: [ 'Verb', 'Past simple', 'Regular or irregular?' ],
                rows: [
                  [ 'visit', 'visited', 'regular' ], [ 'carry', 'carried', 'regular' ], [ 'stop', 'stopped', 'regular' ],
                  [ 'go', 'went', 'irregular' ], [ 'see', 'saw', 'irregular' ], [ 'build', 'built', 'irregular' ],
                  [ 'have', 'had', 'irregular' ], [ 'take', 'took', 'irregular' ]
                ] },
              { type: 'sort', title: 'Regular or irregular?',
                groups: [ 'Regular: -ed', 'Irregular' ],
                items: [
                  { t: 'walked', g: 0 }, { t: 'cried', g: 0 }, { t: 'played', g: 0 }, { t: 'opened', g: 0 },
                  { t: 'went', g: 1 }, { t: 'bought', g: 1 }, { t: 'ate', g: 1 }, { t: 'swam', g: 1 }
                ],
                explain: 'Regular verbs end in -ed. Irregular verbs change in their own way: go → went, buy → bought.' },
              { type: 'blanks', title: 'Write the past simple',
                text: 'Type the correct form of the verb in brackets.',
                sentence: 'We [[visited]] (visit) Al Galala last summer.\nMy brother [[took]] (take) photos from the cable car.\nWe [[didn\'t swim|did not swim]] (not swim) because the water was cold.\n[[Did]] you [[enjoy]] (enjoy) the trip?',
                explain: 'visit → visited, take → took (irregular). Negative: didn\'t + verb. Question: Did + you + verb?' },
              { type: 'spot', title: 'Listen and find the mistake',
                audio: 'media/english/u5l2-spot.mp3',
                passage: 'Last Friday, we go to the beach and played volleyball.',
                question: 'Which word is wrong?',
                options: [ 'Last Friday', 'go', 'beach', 'played' ], answer: 1,
                explain: 'It happened last Friday, so we need the past: we **went** to the beach.' },
              { type: 'order', title: 'Build a question',
                items: [ 'Where', 'did', 'you', 'go', 'last summer?' ],
                explain: 'Where did you go last summer?' },
              { type: 'input', title: 'Irregular verb',
                question: 'Write the past simple of "buy".',
                answer: 'bought', accept: [ 'bought' ],
                explain: 'buy → bought. I bought a souvenir.' },
              { type: 'mcq', title: 'Choose the correct sentence',
                question: 'Which sentence is correct?',
                options: [ 'Did she visited the museum?', 'Did she visit the museum?', 'Does she visited the museum?', 'She did visited the museum.' ], answer: 1,
                explain: 'Did + she + visit (no -ed after did).' }
            ],
            recap: [
              'Past simple for finished actions: visited, played, went, saw.',
              'Negative: didn\'t + verb. Question: Did you + verb?',
              'was / were: The mountain was empty. There were no roads.'
            ]
          },
          {
            id: 'u5l3', no: '3',
            title: { en: 'The Bundle of Sticks and the -ed Sounds', ar: 'حزمة العصي ونطق نهاية -ed' },
            minutes: 18, ready: true,
            objectives: [
              'Listen to an old story and find its moral',
              'Put the events of a story in order',
              'Say the -ed ending of past verbs as /t/, /d/ or /ɪd/'
            ],
            vocab: [
              { en: 'argue', ar: 'يتجادل' }, { en: 'bundle', ar: 'حزمة' }, { en: 'strength', ar: 'قوة' },
              { en: 'wisdom', ar: 'حكمة' }, { en: 'unite', ar: 'يتحد' }
            ],
            slides: [
              { type: 'cards', title: 'Story words',
                text: 'Listen and repeat.',
                cards: [
                  card('argue', 'speak angrily with someone because you don\'t agree', 'يتجادل', 'om-speaking.svg', 'The brothers argued about the farm.'),
                  card('bundle', 'a group of things tied together', 'حزمة', 'om-wood.svg', 'He tied the sticks in a bundle.'),
                  card('strength', 'being strong', 'قوة', 'om-muscle.svg', 'Together, we have great strength.'),
                  card('wisdom', 'knowing how to make good decisions', 'حكمة', 'om-owl.svg', 'Grandpa\'s words are full of wisdom.'),
                  card('unite', 'come together as one group', 'يتحد', 'om-handshake.svg', 'When we unite, we can do anything.')
                ] },
              { type: 'audio', title: 'Listen: The Bundle of Sticks',
                text: 'An old story, told by a village near the Nile.',
                src: 'media/english/u5l3-story.mp3', image: PIC('om-wood.svg'),
                listenFor: [ 'Why the father was worried', 'What happened to the bundle', 'What happened to the single sticks' ],
                transcript: [
                  { who: 'Narrator', t: 'Long ago, in a small village near the Nile, an old farmer lived with his three sons. The sons worked hard, but they argued all the time.' },
                  { who: 'Narrator', t: 'The father was worried. One evening, he called his sons and showed them a bundle of sticks.' },
                  { who: 'Father', t: 'Take this bundle. Can you break it?' },
                  { who: 'Narrator', t: 'Each son pushed and pulled, but nobody could break it.' },
                  { who: 'Father', t: 'Now untie the bundle and take one stick each.' },
                  { who: 'Narrator', t: 'The sons broke the single sticks easily. Snap, snap, snap!' },
                  { who: 'Father', t: 'You are like these sticks. Alone, you are weak. Together, you are strong. Stop arguing and work together.' },
                  { who: 'Narrator', t: 'The sons understood their father\'s wisdom. From that day, they helped each other, and the farm grew greener every year.' }
                ] },
              { type: 'order', title: 'Put the story in order',
                items: [
                  'The three sons argued all the time.',
                  'The father showed them a bundle of sticks.',
                  'Nobody could break the bundle.',
                  'The sons broke the single sticks easily.',
                  'The sons stopped arguing and worked together.'
                ],
                explain: 'Beginning: the problem. Middle: the bundle and the single sticks. End: the sons learn the lesson.' },
              { type: 'mcq', title: 'The moral',
                question: 'What is the moral of the story?',
                options: [ 'Sticks are easy to break.', 'Together we are strong.', 'Farmers should not have sons.', 'It is good to argue.' ], answer: 1,
                explain: 'One stick is weak, but a bundle is strong. People are the same: together we are strong.' },
              { type: 'concept', title: 'Sounds: three ways to say -ed',
                text: 'Past verbs end in -ed, but we say the ending in three ways.',
                hint: { en: 'Listen to the last sound of the verb.', ar: 'نطق -ed يعتمد على آخر صوت في الفعل: /t/ أو /d/ أو /ɪd/.' },
                points: [
                  { h: '/t/', t: 'After p, k, f, s, sh, ch: helped, walked, washed, watched' },
                  { h: '/d/', t: 'After vowels and b, g, v, l, m, n, r, z: played, cleaned, called, loved' },
                  { h: '/ɪd/', t: 'After t and d: wanted, needed, visited, painted' }
                ],
                note: 'Only /ɪd/ adds a new syllable: want → want-ed.' },
              { type: 'cards', title: 'Listen to the -ed endings',
                text: 'Tap the sound and repeat each verb.',
                cards: [
                  card('walked', '-ed sounds like /t/', 'تُنطق /t/', 'om-walk.svg', 'We walked to the museum.'),
                  card('washed', '-ed sounds like /t/', 'تُنطق /t/', 'om-soap.svg', 'I washed my hands.'),
                  card('jumped', '-ed sounds like /t/', 'تُنطق /t/', 'om-kangaroo.svg', 'The kangaroo jumped high.'),
                  card('played', '-ed sounds like /d/', 'تُنطق /d/', 'om-football.svg', 'They played football after school.'),
                  card('cleaned', '-ed sounds like /d/', 'تُنطق /d/', 'om-broom.svg', 'We cleaned the classroom.'),
                  card('called', '-ed sounds like /d/', 'تُنطق /d/', 'om-phone.svg', 'Mum called Grandma last night.'),
                  card('painted', '-ed sounds like /ɪd/', 'تُنطق /ɪd/', 'om-palette.svg', 'Yasmin painted a poster.'),
                  card('visited', '-ed sounds like /ɪd/', 'تُنطق /ɪd/', 'om-museum.svg', 'We visited a small museum.')
                ] },
              { type: 'sort', title: '/t/, /d/ or /ɪd/?',
                text: 'Say each verb aloud. Sort it by its -ed sound.',
                groups: [ '/t/', '/d/', '/ɪd/' ],
                items: [
                  { t: 'cooked', g: 0 }, { t: 'helped', g: 0 }, { t: 'watched', g: 0 },
                  { t: 'loved', g: 1 }, { t: 'opened', g: 1 }, { t: 'stayed', g: 1 },
                  { t: 'started', g: 2 }, { t: 'needed', g: 2 }, { t: 'wanted', g: 2 }
                ],
                explain: 'cook, help, watch end in k, p, ch → /t/. love, open, stay → /d/. start, need, want end in t or d → /ɪd/.' },
              { type: 'mcq', title: 'Listen and choose',
                text: 'Play the sound. How does the -ed sound?',
                audio: SAY('visited'),
                question: 'How do we say the -ed in "visited"?',
                options: [ '/t/', '/d/', '/ɪd/' ], answer: 2,
                explain: 'visit ends in t, so -ed sounds like /ɪd/: vis-it-ed.' },
              { type: 'blanks', title: 'Write the past simple',
                text: 'Type the past form of the verb in brackets.',
                sentence: 'Yesterday, I [[cleaned]] (clean) my room and [[watched]] (watch) a film.\nWe [[wanted]] (want) to visit Grandma, but it [[rained]] (rain) all day.',
                explain: 'All four are regular verbs: add -ed. cleaned /d/, watched /t/, wanted /ɪd/, rained /d/.' },
              { type: 'speak', title: 'Your turn: tell the story',
                prompt: 'Tell the story of the bundle of sticks in your own words. Use past verbs.',
                model: 'An old farmer had three sons. They argued all the time. The father showed them a bundle of sticks, but they couldn\'t break it. Then he gave them one stick each, and they broke them easily. The sons learned that together they are strong.',
                audio: 'media/english/u5l3-speak.mp3', seconds: 50,
                checklist: [ 'Beginning, middle and end', 'Past verbs: argued, showed, broke', 'The moral' ] }
            ],
            recap: [
              'Moral: alone we are weak; together we are strong.',
              '-ed sounds: /t/ (walked), /d/ (played), /ɪd/ (wanted).',
              'Only /ɪd/ adds a syllable, after t and d.'
            ]
          },
          {
            id: 'u5l4', no: '4',
            title: { en: 'Egypt Goes Green: Fact and Opinion', ar: 'مصر تتجه للأخضر: الحقيقة والرأي' },
            minutes: 18, ready: true,
            objectives: [
              'Read a blog post about Benban Solar Park',
              'Tell the difference between a fact and an opinion',
              'Give your opinion with reasons: I think..., because..., In conclusion...'
            ],
            vocab: [
              { en: 'solar energy', ar: 'الطاقة الشمسية' }, { en: 'solar park', ar: 'مجمع للطاقة الشمسية' }, { en: 'sustainable', ar: 'مستدام / صديق للبيئة' },
              { en: 'ideal', ar: 'مثالي / مناسب' }, { en: 'generate', ar: 'يولّد / ينتج' }, { en: 'fact', ar: 'حقيقة' }, { en: 'opinion', ar: 'رأي' }
            ],
            slides: [
              { type: 'cards', title: 'New words: green energy',
                text: 'Tap each card and repeat.',
                cards: [
                  card('solar energy', 'energy that comes from the sun', 'الطاقة الشمسية', 'om-sun.svg', 'Egypt has a lot of solar energy.'),
                  card('solar park', 'a big area with many solar panels', 'مجمع للطاقة الشمسية', 'om-solar.svg', 'Benban is a huge solar park near Aswan.'),
                  card('generate', 'make or produce energy', 'يولّد / ينتج', 'om-bulb.svg', 'Solar panels generate electricity.'),
                  card('sustainable', 'good for the planet and can last for a long time', 'مستدام / صديق للبيئة', 'om-recycle.svg', 'Sun and wind are sustainable sources of energy.'),
                  card('ideal', 'the best for something; perfect', 'مثالي / مناسب', 'om-thumbsup.svg', 'Sunny Aswan is ideal for solar energy.')
                ] },
              { type: 'audio', title: 'Listen and read: a blog post',
                text: 'Mariam wrote a blog post for her school website. Listen and follow.',
                src: 'media/english/u5l4-blog.mp3', image: PIC('om-solar.svg'),
                listenFor: [ 'Where Benban Solar Park is', 'Two good things about it', 'Mariam\'s opinion' ],
                transcript: [
                  { who: 'Mariam', t: 'Why I think Benban is important, by Mariam.' },
                  { who: 'Mariam', t: 'Egypt is a sunny country. The sun shines on most days of the year, so it is ideal for solar energy.' },
                  { who: 'Mariam', t: 'Benban Solar Park is in the desert near Aswan, in Upper Egypt. It is one of the largest solar parks in the world. It has more than thirty solar stations with millions of solar panels.' },
                  { who: 'Mariam', t: 'In my opinion, Benban is an amazing project. First, it generates clean electricity for homes, schools and factories. Second, it doesn\'t pollute the air like oil and gas. Third, it gives jobs to engineers and workers from the villages nearby.' },
                  { who: 'Mariam', t: 'In conclusion, I believe every sunny country should build solar parks like Benban. It is a big step toward a cleaner future!' }
                ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'Why is Egypt ideal for solar energy?',
                options: [ 'Because it rains a lot.', 'Because the sun shines on most days.', 'Because it has a lot of oil.', 'Because it is cold.' ], answer: 1,
                explain: 'Mariam writes: "The sun shines on most days of the year, so it is ideal for solar energy."' },
              { type: 'concept', title: 'Fact or opinion?',
                text: 'A fact is true and you can check it. An opinion is what someone thinks or feels.',
                hint: { en: 'Fact = we can prove it. Opinion = what a person thinks.', ar: 'الحقيقة يمكن إثباتها والتحقق منها. الرأي هو ما يفكر فيه أو يشعر به شخص ما.' },
                points: [
                  { h: 'Fact', t: 'Benban Solar Park is near Aswan. (You can check it on a map.)' },
                  { h: 'Opinion', t: 'Benban is an amazing project. (Someone thinks this. Others may not agree.)' },
                  { h: 'Opinion words', t: 'I think, I believe, in my opinion, I feel, should' },
                  { h: 'Adjectives of opinion', t: 'amazing, beautiful, boring, the best, smart, terrible' }
                ] },
              { type: 'sort', title: 'Sort: fact or opinion?',
                groups: [ 'Fact', 'Opinion' ],
                items: [
                  { t: 'Aswan is in the south of Egypt.', g: 0 },
                  { t: 'Solar panels turn sunlight into electricity.', g: 0 },
                  { t: 'Benban has more than thirty solar stations.', g: 0 },
                  { t: 'The sun is a source of energy.', g: 0 },
                  { t: 'Solar panels look beautiful.', g: 1 },
                  { t: 'I think everyone should use solar energy.', g: 1 },
                  { t: 'Benban is the best project in Egypt.', g: 1 },
                  { t: 'Summer is the most boring season.', g: 1 }
                ],
                explain: 'Facts can be checked. Opinions use words like I think, should, beautiful, the best, boring.' },
              { type: 'spot', title: 'Find the opinion',
                text: 'Listen, then read. One word shows an opinion.',
                audio: 'media/english/u5l4-spot.mp3',
                passage: 'Benban Solar Park was finished in 2019. It is a fantastic place.',
                question: 'Which word shows an opinion?',
                options: [ 'finished', '2019', 'fantastic', 'place' ], answer: 2,
                explain: '"Fantastic" is what the writer thinks. "Finished in 2019" is a fact you can check.' },
              { type: 'table', title: 'How to write your opinion',
                text: 'Look at the parts of Mariam\'s blog post.',
                head: [ 'Part', 'Example' ],
                rows: [
                  [ 'Opinion starter', 'In my opinion, Benban is an amazing project.' ],
                  [ 'Reasons', 'It generates clean electricity. It doesn\'t pollute the air.' ],
                  [ 'Examples and facts', 'It has more than thirty solar stations.' ],
                  [ 'Order words', 'First, Second, Third, In conclusion' ],
                  [ 'Strong adjectives', 'amazing, clean, important' ],
                  [ 'I and we', 'I believe..., We should...' ]
                ] },
              { type: 'blanks', title: 'Complete the opinion paragraph',
                text: 'Use the words in the box.',
                sentence: '[[I think]] our school should have solar panels.\n[[First]], they generate clean electricity.\nSecond, they save money [[because]] the sun is free.\n[[In conclusion]], solar panels are a smart idea.',
                bank: [ 'I think', 'First', 'because', 'In conclusion' ],
                explain: 'Start with your opinion, give reasons in order, use because, and finish with In conclusion.' },
              { type: 'truefalse', title: 'Check your understanding',
                statements: [
                  { s: '"Benban is near Aswan" is a fact.', answer: true },
                  { s: '"Solar energy is the most exciting topic" is a fact.', answer: false, explain: 'It is an opinion. Some people may not agree.' },
                  { s: 'An opinion paragraph should give reasons.', answer: true }
                ] },
              { type: 'speak', title: 'Your turn: give your opinion',
                prompt: 'Should every school in Egypt have solar panels? Give your opinion and two reasons.',
                hint: { en: 'I think..., First..., Second..., In conclusion...', ar: 'ابدأ برأيك ثم اذكر سببين، واختم بقولك In conclusion.' },
                model: 'In my opinion, every school in Egypt should have solar panels. First, Egypt is a sunny country, so the panels can generate a lot of electricity. Second, solar energy doesn\'t pollute the air. In conclusion, solar panels are good for our schools and our planet.',
                audio: 'media/english/u5l4-speak.mp3', seconds: 50,
                checklist: [ 'An opinion starter', 'Two reasons', 'First, Second, In conclusion' ] }
            ],
            recap: [
              'A fact can be checked; an opinion is what someone thinks.',
              'Opinion words: I think, I believe, in my opinion, should, the best.',
              'Benban Solar Park near Aswan generates clean electricity from the sun.'
            ]
          },
          {
            id: 'u5l5', no: '5',
            title: { en: 'Think and Create: a Display Board About a Museum Object', ar: 'فكّر وابتكر: لوحة عرض عن قطعة في المتحف' },
            minutes: 17, ready: true,
            objectives: [
              'Read a display board about the Lotus Chalice',
              'Use was made, was found and was used to describe an old object',
              'Plan and present a display board about a museum object'
            ],
            vocab: [
              { en: 'chalice', ar: 'كأس' }, { en: 'alabaster', ar: 'المرمر' }, { en: 'tomb', ar: 'مقبرة' },
              { en: 'ceremony', ar: 'احتفال / طقس' }, { en: 'symbol', ar: 'رمز' }, { en: 'eternal life', ar: 'حياة أبدية' }
            ],
            slides: [
              { type: 'cards', title: 'New words: museum objects',
                text: 'Tap each card and repeat.',
                cards: [
                  card('chalice', 'a special cup', 'كأس', 'chalice.webp', 'The chalice is shaped like a flower.'),
                  card('alabaster', 'a smooth, white stone', 'المرمر', 'om-rock.svg', 'This vase is made of alabaster.'),
                  card('tomb', 'a place where a dead person is buried', 'مقبرة', 'om-pyramid.svg', 'Tutankhamun\'s tomb is in the Valley of the Kings.'),
                  card('ceremony', 'a special event with fixed actions', 'احتفال / طقس', 'om-calendar.svg', 'The prize ceremony is on Thursday.'),
                  card('symbol', 'a picture or thing that means something else', 'رمز', 'om-lotus.svg', 'The lotus flower was a symbol of new life.')
                ] },
              { type: 'concept', title: 'Read: a model display board',
                text: 'This display board answers six questions about one object.',
                image: PIC('chalice.webp'),
                points: [
                  { h: 'What is it?', t: 'The Lotus Chalice, a cup that belonged to King Tutankhamun.' },
                  { h: 'What does it look like?', t: 'It is made of white alabaster. It looks like an open lotus flower, with two handles.' },
                  { h: 'Where was it found?', t: 'It was found in Tutankhamun\'s tomb in Luxor in 1922.' },
                  { h: 'Where is it now?', t: 'It is in the Grand Egyptian Museum in Giza.' },
                  { h: 'What was it used for? What does it mean?', t: 'It was probably used in special ceremonies. The lotus was a symbol of eternal life. The words on the cup wish the king millions of years of life.' }
                ],
                note: 'Some people call it the Wishing Cup.' },
              { type: 'audio', title: 'Listen: Ziad\'s display board',
                text: 'Ziad presents a display board about a giant statue.',
                src: 'media/english/u5l5-statue.mp3', image: PIC('gem.webp'),
                listenFor: [ 'What the statue is made of', 'Where it stood before', 'Where it is now' ],
                transcript: [
                  { who: 'Ziad', t: 'My display board is about the great statue of King Ramesses the Second.' },
                  { who: 'Ziad', t: 'It is about eleven meters tall, and it is made of red granite. It is more than three thousand years old.' },
                  { who: 'Ziad', t: 'It was found near the old city of Memphis, south of Cairo. For about fifty years, it stood in a busy square in Cairo, near the railway station.' },
                  { who: 'Ziad', t: 'In 2006, it was moved to Giza, and in 2018 it was placed in the Grand Egyptian Museum. Now it welcomes visitors in the great hall.' },
                  { who: 'Ziad', t: 'The statue shows that Ramesses was a strong and powerful king.' }
                ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'What is the statue of Ramesses the Second made of?',
                options: [ 'alabaster', 'gold', 'red granite', 'wood' ], answer: 2,
                explain: 'Ziad says: "It is made of red granite."' },
              { type: 'table', title: 'Plan a display board',
                text: 'Both boards answer the same questions.',
                head: [ 'Question', 'Lotus Chalice', 'Statue of Ramesses II' ],
                rows: [
                  [ 'What is it made of?', 'white alabaster', 'red granite' ],
                  [ 'What does it look like?', 'an open lotus flower with two handles', 'a giant standing king' ],
                  [ 'Where was it found?', 'in Tutankhamun\'s tomb in Luxor', 'near Memphis, south of Cairo' ],
                  [ 'Where is it now?', 'the Grand Egyptian Museum', 'the Grand Egyptian Museum' ]
                ] },
              { type: 'match', title: 'Match the word to its meaning',
                pairs: [
                  { a: 'alabaster', b: 'a smooth, white stone' },
                  { a: 'ceremony', b: 'a special event with fixed actions' },
                  { a: 'symbol', b: 'a thing that means something else' },
                  { a: 'eternal life', b: 'life that never ends' },
                  { a: 'tomb', b: 'a place where a dead person is buried' }
                ] },
              { type: 'blanks', title: 'was made, was found, was used',
                text: 'We use was + a past verb when we don\'t know or don\'t need to say who did it.',
                hint: { en: 'It was found in a tomb. (We don\'t say who found it.)', ar: 'نستخدم was + الفعل في التصريف الثالث عندما لا نهتم بمن قام بالفعل.' },
                sentence: 'The chalice [[was made]] of alabaster.\nIt [[was found]] in Tutankhamun\'s tomb.\nIt [[was used]] in special ceremonies.',
                bank: [ 'was made', 'was found', 'was used' ],
                explain: 'made of = the material; found = discovered; used = what people did with it.' },
              { type: 'order', title: 'How to make a display board',
                items: [ 'Choose one museum object.', 'Write a clear title.', 'Add a picture or a drawing.', 'Write short sentences: what it is, where it was found, where it is now.', 'Say what it was used for or what it means.', 'Present your board to the class.' ],
                explain: 'Object, title, picture, facts, meaning, present.' },
              { type: 'truefalse', title: 'True or false?',
                statements: [
                  { s: 'The Lotus Chalice is made of gold.', answer: false, explain: 'It is made of white alabaster.' },
                  { s: 'The lotus flower was a symbol of eternal life.', answer: true },
                  { s: 'The statue of Ramesses II is now in the Grand Egyptian Museum.', answer: true }
                ] },
              { type: 'speak', title: 'Present your display board',
                prompt: 'Choose an object from an Egyptian museum. Say what it is, what it looks like, where it was found, where it is now and what it means.',
                model: 'My display board is about Tutankhamun\'s golden mask. It is made of gold and blue stones. It was found in the king\'s tomb in Luxor in 1925. Millions of people come to see it. It shows the face of the young king, and it is a symbol of ancient Egypt.',
                audio: 'media/english/u5l5-speak.mp3', seconds: 50,
                checklist: [ 'What it is and what it looks like', 'Where it was found', 'Where it is now', 'What it was used for or what it means' ] }
            ],
            recap: [
              'A display board has a title, a picture and short facts about one object.',
              'The Lotus Chalice is made of alabaster and was found in Tutankhamun\'s tomb.',
              'It was made, it was found, it was used: we don\'t need to say who did it.'
            ]
          }
        ],
        quiz: [
          { type: 'mcq', q: 'Which sentence is an opinion?', options: [ 'Benban is near Aswan.', 'Solar panels make electricity.', 'Benban is the best place in Egypt.', 'Egypt is a sunny country.' ], answer: 2, explain: '"The best" is what someone thinks. Others may not agree.', lesson: 'u5l4' },
          { type: 'truefalse', q: 'A fact is something you can check.', answer: true, explain: 'Facts can be checked; opinions are what people think.', lesson: 'u5l4' },
          { type: 'mcq', q: 'The Lotus Chalice is made of...', options: [ 'gold', 'alabaster', 'granite', 'glass' ], answer: 1, explain: 'It is made of white alabaster, a smooth stone.', lesson: 'u5l5' },
          { type: 'mcq', q: 'The chalice ___ in Tutankhamun\'s tomb.', options: [ 'found', 'was found', 'were found', 'is find' ], answer: 1, explain: 'One object, in the past: it was found.', lesson: 'u5l5' },
          { type: 'mcq', q: 'You need a ___ to travel to another country.', options: [ 'brochure', 'passport', 'souvenir', 'luggage' ], answer: 1, explain: 'A passport is your travel document.', lesson: 'u5l1' },
          { type: 'mcq', q: 'I bought a small pyramid as a ___ from the gift shop.', options: [ 'souvenir', 'travel plan', 'passport', 'desk' ], answer: 0, explain: 'A souvenir helps you remember a place.', lesson: 'u5l1' },
          { type: 'input', q: 'Complete: Let\'s ___ our clothes in the suitcase.', answer: 'pack', accept: [ 'pack' ], explain: 'pack your clothes / pack your luggage.', lesson: 'u5l1' },
          { type: 'mcq', q: 'We ___ Al Galala last summer.', options: [ 'visit', 'visits', 'visited', 'visiting' ], answer: 2, explain: 'last summer → past simple: visited.', lesson: 'u5l2' },
          { type: 'mcq', q: 'The past simple of "see" is...', options: [ 'seed', 'saw', 'seen', 'sees' ], answer: 1, explain: 'see is irregular: see → saw.', lesson: 'u5l2' },
          { type: 'truefalse', q: '"Did you enjoyed the trip?" is correct.', answer: false, explain: 'After did, no -ed: Did you enjoy the trip?', lesson: 'u5l2' },
          { type: 'mcq', q: 'What is the moral of "The Bundle of Sticks"?', options: [ 'Together we are strong.', 'Sticks are easy to break.', 'It is good to argue.' ], answer: 0, explain: 'One stick is weak; a bundle is strong.', lesson: 'u5l3' },
          { type: 'mcq', q: 'How do we say the -ed in "wanted"?', options: [ '/t/', '/d/', '/ɪd/' ], answer: 2, explain: 'want ends in t, so -ed sounds like /ɪd/.', lesson: 'u5l3' }
        ]
      },

      /* ------------------------------------------------------------------ UNIT 6 */
      {
        id: 'u6', no: 6, theme: 2,
        title: { en: 'The Water Savers', ar: 'حُماة المياه' },
        summary: { en: 'Learn water words, listen to a story about saving water and find the story elements.', ar: 'تتعلم كلمات عن المياه، وتستمع إلى قصة عن ترشيد المياه، وتحدد عناصر القصة.' },
        image: PIC('puddle.webp'),
        lessons: [
          {
            id: 'u6l1', no: '1',
            title: { en: 'Water Words', ar: 'كلمات عن المياه' },
            minutes: 14, ready: true,
            objectives: [
              'Learn words for water problems: drip, leak, overflow, puddle',
              'Understand why water is precious',
              'Say how to save water at home'
            ],
            vocab: [
              { en: 'drip', ar: 'يقطر' }, { en: 'tap', ar: 'صنبور' }, { en: 'leak', ar: 'تسريب' }, { en: 'hose', ar: 'خرطوم' },
              { en: 'puddle', ar: 'بركة ماء صغيرة' }, { en: 'overflow', ar: 'يفيض' }, { en: 'precious', ar: 'ثمين' }
            ],
            slides: [
              { type: 'cards', title: 'Water words',
                text: 'Listen and repeat.',
                cards: [
                  card('drip', 'fall in small drops', 'يقطر', 'om-droplet.svg', 'The old tap drips all night.'),
                  card('tap', 'you turn it on to get water', 'صنبور / حنفية', 'om-potable.svg', 'Turn off the tap!'),
                  card('leak', 'water comes out of a small hole or crack', 'تسريب', 'hoseleak.webp', 'There is a leak under the tap.'),
                  card('hose', 'a long, soft pipe for watering a garden', 'خرطوم', 'hose.webp', 'Dad washes the car with a hose.'),
                  card('puddle', 'a small pool of water on the ground', 'بركة ماء صغيرة', 'puddle.webp', 'After the rain, there are puddles everywhere.'),
                  card('overflow', 'go over the top because it is too full', 'يفيض', 'om-bathtub.svg', 'The sink overflowed and the floor got wet.'),
                  card('hallway', 'a long, narrow space between rooms', 'ممر / رواق', 'om-door.svg', 'There is a puddle in the school hallway.')
                ] },
              { type: 'match', title: 'More story words',
                text: 'You will need these words in the story.',
                pairs: [
                  { a: 'precious', b: 'very valuable; we must protect it' },
                  { a: 'resources', b: 'natural things we use, like water and energy' },
                  { a: 'fix', b: 'repair something broken' },
                  { a: 'curious', b: 'wanting to know more' },
                  { a: 'cheerful', b: 'happy and bright' }
                ] },
              { type: 'reveal', title: 'Where does the water go?',
                text: 'Tap each card. Some numbers may surprise you!',
                cards: [
                  { h: 'A dripping tap', t: 'One dripping tap can waste more than ten liters of water a day.', icon: PIC('om-droplet.svg') },
                  { h: 'A running tap', t: 'If the tap runs while you brush your teeth, you waste about six liters every minute.', icon: PIC('om-potable.svg') },
                  { h: 'A hose', t: 'A hose uses a lot of water. A watering can or a bucket uses much less.', icon: PIC('om-seedling.svg') }
                ] },
              { type: 'mcq', title: 'Listen and choose',
                text: 'Play the sound. Which word do you hear?',
                audio: SAY('puddle'),
                question: 'Which word do you hear?',
                options: [ 'puddle', 'pipe', 'hose', 'drip' ], answer: 0,
                explain: 'You heard "puddle": a small pool of water on the ground.' },
              { type: 'blanks', title: 'Complete the sentences',
                text: 'Use the words in the box. Two words are extra.',
                sentence: 'Turn off the [[tap]] while you brush your teeth.\nThe old pipe has a [[leak]], so the floor is wet.\nAfter the rain, there was a big [[puddle]] near the gate.\nThe sink [[overflowed]] because nobody turned off the water.',
                bank: [ 'tap', 'leak', 'puddle', 'overflowed', 'hose', 'drips' ],
                explain: 'turn off the tap, a leak in the pipe, a puddle after rain, the sink overflowed.' },
              { type: 'truefalse', title: 'True or false?',
                statements: [
                  { s: 'A hose is a long, soft pipe.', answer: true },
                  { s: 'Water is a precious resource.', answer: true },
                  { s: 'A puddle is a kind of tap.', answer: false, explain: 'A puddle is a small pool of water on the ground.' }
                ] },
              { type: 'input', title: 'Spell it',
                question: 'When a tap is broken, the plumber comes to f _ _ it. Write the word.',
                answer: 'fix', accept: [ 'fix' ],
                explain: 'fix = repair something broken.' },
              { type: 'speak', title: 'Your turn: save water at home',
                prompt: 'Say where people waste water in your home and how to fix it.',
                model: 'In my home, the kitchen tap drips at night. We should fix it. My brother leaves the water running when he brushes his teeth. He should turn off the tap. Every drop is precious!',
                audio: 'media/english/u6l1-speak.mp3', seconds: 40,
                checklist: [ 'One water problem', 'One way to fix it', 'should + verb' ] }
            ],
            recap: [
              'drip, leak, overflow and puddle are words for water problems.',
              'Water is a precious resource: we must not waste it.',
              'Turn off the tap and fix leaks fast.'
            ]
          },
          {
            id: 'u6l2', no: '2',
            title: { en: 'Story: The Drop Detectives', ar: 'قصة: مُحقِّقو القطرات' },
            minutes: 18, ready: true,
            objectives: [
              'Listen to and understand a short story',
              'Put the events of the story in order',
              'Find the characters, setting, problem, solution and moral'
            ],
            vocab: [ { en: 'characters', ar: 'الشخصيات' }, { en: 'setting', ar: 'الزمان والمكان' }, { en: 'moral', ar: 'المغزى / العبرة' } ],
            slides: [
              { type: 'audio', title: 'Listen: The Drop Detectives, part 1',
                text: 'A story about three friends at a school in Luxor.',
                src: 'media/english/u6l2-story1.mp3', image: PIC('om-droplet.svg'),
                listenFor: [ 'What Mona notices', 'How the friends measure the water' ],
                transcript: [
                  { who: 'Narrator', t: 'It was a hot morning at a primary school in Luxor. Mona, Tarek and Yasmin were washing their hands after P.E.' },
                  { who: 'Narrator', t: 'Mona turned off her tap, but the water didn\'t stop. Drip, drip, drip.' },
                  { who: 'Mona', t: 'Listen! This tap is dripping. How much water does it waste?' },
                  { who: 'Tarek', t: 'Let\'s find out! We can be detectives: the Drop Detectives!' },
                  { who: 'Narrator', t: 'Tarek put a cup under the tap. After one hour, the cup was full.' },
                  { who: 'Yasmin', t: 'A full cup every hour! That\'s a lot of water in one day.' },
                  { who: 'Narrator', t: 'The friends walked around the school with a notebook. They found a leaky pipe in the hallway, a hose that was running in the garden, and a big puddle near the gate.' }
                ] },
              { type: 'mcq', title: 'Check part 1',
                question: 'How did the friends measure the wasted water?',
                options: [ 'They counted the drops one by one.', 'They put a cup under the tap for one hour.', 'They asked the head teacher.', 'They used a hose.' ], answer: 1,
                explain: 'Tarek put a cup under the tap. After one hour, it was full.' },
              { type: 'audio', title: 'Listen: The Drop Detectives, part 2',
                text: 'What do the friends do next?',
                src: 'media/english/u6l2-story2.mp3', image: PIC('om-memo.svg'),
                listenFor: [ 'Who fixes the tap and the pipe', 'What Yasmin makes', 'What happens at the end of the month' ],
                transcript: [
                  { who: 'Narrator', t: 'The friends told Uncle Sayed, the school caretaker.' },
                  { who: 'Uncle Sayed', t: 'Thank you, children. Water is precious. I can fix the tap and the pipe today.' },
                  { who: 'Narrator', t: 'Some students laughed at them. "It\'s only a few drops," a boy said. But the friends didn\'t stop.' },
                  { who: 'Narrator', t: 'Yasmin drew cheerful posters: "Save every drop!" and "Turn it off!" Tarek took photos, and Mona wrote a short report for the head teacher.' },
                  { who: 'Narrator', t: 'At the end of the month, the school used much less water. The head teacher gave the Drop Detectives a prize, and soon every class had its own water helper.' }
                ] },
              { type: 'truefalse', title: 'Check part 2',
                statements: [
                  { s: 'Uncle Sayed is the school caretaker.', answer: true },
                  { s: 'Everyone liked the project from the start.', answer: false, explain: 'Some students laughed at them.' },
                  { s: 'Yasmin drew posters.', answer: true },
                  { s: 'At the end of the month, the school used more water.', answer: false, explain: 'It used much less water.' }
                ] },
              { type: 'order', title: 'Put the story in order',
                items: [
                  'Mona heard a tap dripping.',
                  'Tarek put a cup under the tap.',
                  'The friends found a leaky pipe and a puddle.',
                  'Uncle Sayed fixed the tap and the pipe.',
                  'Yasmin made posters and Mona wrote a report.',
                  'The head teacher gave them a prize.'
                ],
                explain: 'Problem first, then the plan, the help, the posters, and the happy ending.' },
              { type: 'match', title: 'Who did what?',
                pairs: [
                  { a: 'Mona', b: 'heard the tap and wrote a report' },
                  { a: 'Tarek', b: 'had the detective idea and took photos' },
                  { a: 'Yasmin', b: 'drew cheerful posters' },
                  { a: 'Uncle Sayed', b: 'fixed the tap and the pipe' },
                  { a: 'The head teacher', b: 'gave the friends a prize' }
                ] },
              { type: 'reveal', title: 'Story elements',
                text: 'Every story has these parts. Tap each one.',
                hint: { en: 'Characters, setting, problem, solution, moral', ar: 'عناصر القصة: الشخصيات، الزمان والمكان، المشكلة، الحل، المغزى' },
                cards: [
                  { h: 'Characters', t: 'Mona, Tarek, Yasmin, Uncle Sayed and the head teacher.' },
                  { h: 'Setting', t: 'A primary school in Luxor, on a hot morning.' },
                  { h: 'Problem and solution', t: 'The school wasted water. The friends found the leaks, got them fixed and told everyone to save water.' },
                  { h: 'Moral', t: 'Small actions and teamwork can make a big difference.' }
                ] },
              { type: 'mcq', title: 'The moral',
                question: 'What is the moral of the story?',
                options: [ 'Water is only for drinking.', 'Small actions and teamwork make a big difference.', 'Never talk to the caretaker.', 'Posters are more important than water.' ], answer: 1,
                explain: 'Three friends and a few small actions saved a lot of water for the whole school.' },
              { type: 'speak', title: 'Your turn: retell the story',
                prompt: 'Retell the story in four or five sentences.',
                hint: { en: 'Use first, then, next and finally.', ar: 'أعد حكي القصة بكلماتك مستخدمًا first و then و next و finally.' },
                model: 'First, Mona heard a tap dripping at school. Then, the friends measured the water with a cup and found more leaks. Next, Uncle Sayed fixed the tap and the pipe, and Yasmin made posters. Finally, the school saved a lot of water, and the friends got a prize.',
                audio: 'media/english/u6l2-speak.mp3', seconds: 50,
                checklist: [ 'Beginning: the problem', 'Middle: what the friends did', 'End: what happened', 'Past simple verbs' ] }
            ],
            recap: [
              'Characters: Mona, Tarek, Yasmin, Uncle Sayed. Setting: a school in Luxor.',
              'Problem: wasted water. Solution: find the leaks, fix them, tell everyone.',
              'Moral: small actions and teamwork make a big difference.'
            ]
          },
          {
            id: 'u6l3', no: '3',
            title: { en: 'Write and Share: a Save Water Poster', ar: 'اكتب وشارك: ملصق عن ترشيد المياه' },
            minutes: 16, ready: true,
            objectives: [
              'Know the parts of a save water poster',
              'Give tips with imperatives: Turn off..., Don\'t leave...',
              'Plan and present your own poster'
            ],
            vocab: [
              { en: 'slogan', ar: 'شعار' }, { en: 'tip', ar: 'نصيحة' }, { en: 'waste', ar: 'يهدر' },
              { en: 'every drop counts', ar: 'كل قطرة مهمة' }, { en: 'bucket', ar: 'دلو / جردل' }
            ],
            slides: [
              { type: 'concept', title: 'What makes a great poster?',
                text: 'A save water poster tells people what to do in a few words.',
                hint: { en: 'Slogan, picture, tips, and a message for everyone.', ar: 'الملصق الجيد فيه شعار قصير، وصورة، ونصائح، ورسالة تدعو الجميع للعمل.' },
                icon: PIC('om-droplet.svg'),
                points: [
                  { h: 'A slogan', t: 'A short, catchy line at the top: "Every drop counts!"' },
                  { h: 'A picture', t: 'A tap, a drop or a plant: something people see at once.' },
                  { h: 'Three tips', t: 'Short instructions: "Turn off the tap." "Fix leaks fast."' },
                  { h: 'A message for everyone', t: 'At the bottom: "Be a Water Saver!"' }
                ] },
              { type: 'diagram', title: 'Look at a model poster',
                text: 'Tap each number.',
                image: 'media/english/u6l3-poster.svg',
                spots: [
                  { x: 50, y: 8, h: 'Slogan', t: 'Short and easy to remember.' },
                  { x: 50, y: 30, h: 'Picture', t: 'A big drop. People understand it from far away.' },
                  { x: 50, y: 64, h: 'Tips', t: 'Three tips. Each one starts with a verb: Turn, Fix, Use.' },
                  { x: 50, y: 91, h: 'Message for everyone', t: 'It asks everyone to act.' }
                ] },
              { type: 'audio', title: 'Listen: planning a poster',
                text: 'Mona and Tarek plan a new poster for their school.',
                src: 'media/english/u6l3-plan.mp3', image: PIC('om-palette.svg'),
                listenFor: [ 'Their slogan', 'Their three tips', 'Where they will put the poster' ],
                transcript: [
                  { who: 'Mona', t: 'We need a new poster for the school bathrooms. What\'s our slogan?' },
                  { who: 'Tarek', t: 'How about "Every drop counts"? It\'s short and easy to remember.' },
                  { who: 'Mona', t: 'Perfect. Now the tips. "Turn off the tap while you wash your hands."' },
                  { who: 'Tarek', t: 'And "Don\'t leave the water running." Then "Tell a teacher about leaks."' },
                  { who: 'Mona', t: 'Good. I can draw a big blue drop with a happy face.' },
                  { who: 'Tarek', t: 'Let\'s put the poster next to every sink, so everyone can see it.' }
                ] },
              { type: 'mcq', title: 'Check your listening',
                question: 'Where will they put the poster?',
                options: [ 'In the playground', 'Next to every sink', 'On the school bus', 'In the library' ], answer: 1,
                explain: 'Tarek says: "Let\'s put the poster next to every sink."' },
              { type: 'table', title: 'Grammar: giving tips',
                text: 'For tips and instructions, start with the verb. Don\'t use "you".',
                hint: { en: 'Do: verb first. Don\'t: Don\'t + verb.', ar: 'في النصائح والتعليمات نبدأ بالفعل مباشرة. وللنفي نستخدم Don\'t + الفعل.' },
                head: [ 'Do', 'Don\'t' ],
                rows: [
                  [ 'Turn off the tap.', 'Don\'t leave the tap running.' ],
                  [ 'Fix leaks fast.', 'Don\'t ignore a dripping tap.' ],
                  [ 'Use a bucket to wash the car.', 'Don\'t use a hose.' ],
                  [ 'Take a short shower.', 'Don\'t fill the bath to the top.' ]
                ] },
              { type: 'sort', title: 'Saves water or wastes water?',
                groups: [ 'Saves water', 'Wastes water' ],
                items: [
                  { t: 'Water plants in the evening.', g: 0 },
                  { t: 'Fix a leaking pipe.', g: 0 },
                  { t: 'Use a watering can.', g: 0 },
                  { t: 'Leave the tap running.', g: 1 },
                  { t: 'Wash the car with a hose.', g: 1 },
                  { t: 'Let the sink overflow.', g: 1 }
                ],
                explain: 'In the evening, less water dries up in the sun. A watering can uses less water than a hose.' },
              { type: 'blanks', title: 'Write the tips',
                text: 'Use the words in the box.',
                sentence: '[[Turn]] off the tap while you brush your teeth.\n[[Fix]] dripping taps fast.\n[[Don\'t]] wash the car with a hose.\n[[Use]] a bucket instead.',
                bank: [ 'Turn', 'Fix', 'Don\'t', 'Use' ],
                explain: 'Tips start with the verb: Turn, Fix, Use. Negative tips start with Don\'t.' },
              { type: 'spot', title: 'Listen and find the mistake',
                text: 'Listen, then read. One word is wrong.',
                audio: 'media/english/u6l3-spot.mp3',
                passage: 'Save water! Don\'t leaving the tap on.',
                question: 'Which word is wrong?',
                options: [ 'Save', 'Don\'t', 'leaving', 'tap' ], answer: 2,
                explain: 'After Don\'t, use the verb with no -ing: Don\'t **leave** the tap on.' },
              { type: 'order', title: 'Build a slogan',
                items: [ 'Every drop', 'counts,', 'so turn off', 'the tap!' ],
                explain: 'Every drop counts, so turn off the tap!' },
              { type: 'speak', title: 'Present your poster',
                prompt: 'Present your own save water poster. Say your slogan, describe your picture and give three tips.',
                model: 'My poster says: "Save water, save life!" In the middle, there is a big tap with one drop. My tips are: Turn off the tap while you brush your teeth. Fix leaks fast. Don\'t wash the car with a hose. At the bottom, it says: "Be a Water Saver!"',
                audio: 'media/english/u6l3-speak.mp3', seconds: 50,
                checklist: [ 'A slogan', 'Your picture', 'Three tips with a verb first', 'A message for everyone' ] }
            ],
            recap: [
              'A save water poster has a slogan, a picture, tips and a message for everyone.',
              'Tips start with a verb: Turn off the tap. Don\'t leave it running.',
              'Every drop counts!'
            ]
          }
        ],
        quiz: [
          { type: 'mcq', q: 'Which is a good tip for a save water poster?', options: [ 'Leave the tap running.', 'Turn off the tap.', 'Wash the car with a hose.', 'Fill the bath to the top.' ], answer: 1, explain: 'Tips start with a verb: Turn off the tap.', lesson: 'u6l3' },
          { type: 'mcq', q: 'Choose the correct tip.', options: [ 'Don\'t leaving the tap on.', 'Don\'t leave the tap on.', 'No leave the tap on.', 'You don\'t leaves the tap on.' ], answer: 1, explain: 'Don\'t + verb: Don\'t leave the tap on.', lesson: 'u6l3' },
          { type: 'truefalse', q: 'A slogan is a short, catchy line, like "Every drop counts!"', answer: true, explain: 'A slogan is easy to remember.', lesson: 'u6l3' },
          { type: 'mcq', q: 'A small pool of water on the ground is a...', options: [ 'hose', 'puddle', 'tap', 'pipe' ], answer: 1, explain: 'After rain, there are puddles.', lesson: 'u6l1' },
          { type: 'mcq', q: 'The sink was too full, so the water...', options: [ 'dripped', 'overflowed', 'fixed', 'leaked' ], answer: 1, explain: 'overflow = go over the top because it is too full.', lesson: 'u6l1' },
          { type: 'input', q: 'Complete: Turn off the ___ while you brush your teeth.', answer: 'tap', accept: [ 'tap' ], explain: 'Turning off the tap saves about six liters a minute.', lesson: 'u6l1' },
          { type: 'truefalse', q: '"Precious" means very valuable.', answer: true, explain: 'Water is precious, so we must protect it.', lesson: 'u6l1' },
          { type: 'mcq', q: 'In the story, who fixed the tap and the pipe?', options: [ 'Mona', 'Uncle Sayed', 'The head teacher', 'Yasmin' ], answer: 1, explain: 'Uncle Sayed, the school caretaker, fixed them.', lesson: 'u6l2' },
          { type: 'mcq', q: 'What is the setting of the story?', options: [ 'A beach in Alexandria', 'A primary school in Luxor', 'A museum in Giza', 'A farm in Fayoum' ], answer: 1, explain: 'The setting is the place and time: a school in Luxor on a hot morning.', lesson: 'u6l2' },
          { type: 'truefalse', q: 'The moral of a story is the lesson we learn from it.', answer: true, explain: 'Here: small actions and teamwork make a big difference.', lesson: 'u6l2' },
          { type: 'mcq', q: 'What did Yasmin make?', options: [ 'A report', 'Photos', 'Posters', 'A cup' ], answer: 2, explain: 'Yasmin drew cheerful posters.', lesson: 'u6l2' },
        ]
      }
    ]
  });
})(window.G6);
