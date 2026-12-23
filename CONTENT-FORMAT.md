# Grade 6 · First term: content format

All lesson content is plain JavaScript data in `assets/data/`. There are no spreadsheets and no build
step: edit a file, save, refresh the browser. Run `node tools/validate.js` after every change; it lists
every problem by subject, unit, lesson and slide.

One file per subject:

| File | Subject |
| --- | --- |
| `assets/data/math.js` | Mathematics |
| `assets/data/science.js` | Science |
| `assets/data/english.js` | English |
| `assets/data/connect.js` | Connect Plus (the language-schools English book) |
| `assets/data/arabic.js` | Arabic language (اللغة العربية) |
| `assets/data/social.js` | Social studies (الدراسات الاجتماعية) |
| `assets/data/credits-<subject>.js`, `credits-common.js` | Where every picture, sound, video and icon came from, and its licence |

Media lives in `media/<subject>/`, shared pictures in `media/common/`, icons in `assets/icons/` (subject icons in `assets/icons/<subject>/`).

---

## 1. Text

Every text field is either a plain string (the same in both languages) or a pair:

```js
title: { en: 'Divisibility', ar: 'قابلية القسمة' }
```

- Mathematics and Science are written in both languages. The English follows the language-school
  books; the Arabic follows the Arabic-school books (official Arabic terms, Western digits are fine
  inside expressions).
- Arabic and Social studies lessons are written in Arabic only (`contentLang: 'ar'`): the lesson stays
  Arabic and right-to-left even when the app is in English. Titles (subject, unit, lesson) and quiz
  questions' `q` are still `{ en, ar }` so the maps read in both languages; every other text is a plain
  Arabic string.
- English and Connect Plus lessons are written in English only, because English is what is being learned. Where an
  instruction may confuse a young learner, add an Arabic hint with `hint: { en: '…', ar: '…' }` on the
  slide.
- Write to the student: "you", short sentences, one idea per sentence. A Grade 6 student is 11 or 12.

Small markup works inside any text:

| Write | Shows |
| --- | --- |
| `**word**` | **bold** |
| `x^2`, `10^{3}` | a power (superscript) |
| `{3/4}` | a stacked fraction |
| `[[blank]]` | only inside a `blanks` slide: a gap to fill (see 3.13) |
| `\n` | a new line |

---

## 2. A subject file

```js
G6.subject({
  id: 'math',                       // math | science | english | connect | arabic | social
  title: { en: 'Mathematics', ar: 'الرياضيات' },
  color: 'blue',                    // blue | green | orange | purple | red | teal (the subject's colour in the app)
  icon: 'assets/icons/subject-math.svg',
  contentLang: null,                // 'en' (English, Connect Plus) or 'ar' (Arabic, Social studies): lesson text stays in that language
  source: { en: 'Egyptian curriculum, Grade 6 primary, first term 2026/2027', ar: '…' },
  units: [ /* see below */ ],
});
```

A **unit**:

```js
{
  id: 'u1', no: 1, theme: 1,        // theme: number of the theme in the book (Math has themes 1 and 2)
  title: { en: 'Divisibility, Factors and Multiples', ar: 'قابلية القسمة والعوامل والمضاعفات' },
  summary: { en: 'One sentence a student understands.', ar: '…' },
  image: 'media/math/u1-cover.webp',        // optional cover picture
  lessons: [ /* see below */ ],
  quiz: [ /* unit quiz questions, see section 4 */ ],
}
```

A **lesson**:

```js
{
  id: 'u1l1',                       // unique inside the subject
  no: '1',                          // as in the book: '1', '1 & 2', '4 to 6'
  title: { en: 'Divisibility', ar: 'قابلية القسمة' },
  minutes: 12,
  ready: true,                      // false = listed on the map as "coming soon", slides not needed
  objectives: [ { en: 'Use the divisibility rules for 2, 3, 5, 6, 9 and 10', ar: '…' }, … ],  // 2 to 4
  vocab: [ { en: 'factor', ar: 'عامل' }, … ],                    // optional key words of the lesson
  slides: [ /* section 3 */ ],
  recap: [ { en: 'One sentence to remember', ar: '…' }, … ],   // 2 to 4
}
```

The app adds the first slide (title, objectives, key words) and the last slide (recap, stars, next
lesson) by itself. Do not write them.

A ready lesson has **6 to 12 slides**, with at least two slides the student must answer (sections 3.7 to
3.15) and at least one picture, video or sound.

---

## 3. Slide types

Every slide has a `type` and a `title`. Most also take an optional `text` (one or two sentences under the
title) and an optional `tip` (a short line from the guide character). Fields marked * are required.

Slides **3.7 to 3.15 must be answered** before the student can continue. A right answer at the first try
gives 10 XP; a wrong answer shows the explanation and lets the student try again for 5 XP.

### 3.1 `concept`: explain an idea

```js
{ type: 'concept', title*, text,
  points: [ { h: 'Rule for 2', t: 'The ones digit is 0, 2, 4, 6 or 8.' }, … ],   // 2 to 5
  image: 'media/math/candies.webp',            // or icon: 'assets/icons/….svg'
  note: { en: 'A number is divisible by …', ar: '…' } }   // optional highlighted rule or definition
```

### 3.2 `example`: a worked example, one step at a time

```js
{ type: 'example', title*, problem*: 'Is 4,326 divisible by 3?',
  steps*: [ 'Add the digits: 4 + 3 + 2 + 6 = 15', '15 is divisible by 3', … ],   // 2 to 6, shown one by one
  answer*: 'Yes, 4,326 is divisible by 3.' }
```

### 3.3 `reveal`: tap cards to open them (all must be opened)

```js
{ type: 'reveal', title*, text,
  cards*: [ { h: 'Prime', t: 'Exactly two factors: 1 and itself.', icon: 'assets/icons/….svg' }, … ] }  // 2 to 4
```

### 3.4 `cards`: flashcards that turn over (key words, with sound)

```js
{ type: 'cards', title*, text,
  cards*: [ { front: 'cell', back: { en: 'The smallest unit of life', ar: 'الخلية: أصغر وحدة في الكائن الحي' },
              image: 'media/science/cell.webp', audio: 'media/english/cell.mp3', example: 'Plants are made of cells.' }, … ] }  // 3 to 8
```

### 3.5 `video`: a video with chapters

```js
{ type: 'video', title*, text,
  src*: 'media/science/plant-cell.mp4', poster: 'media/science/plant-cell.webp',
  chapters: [ { at: '0:00', h: 'What a cell is' }, { at: '0:42', h: 'Plant cells' } ],   // times go up
  transcript: [ { at: '0:00', t: 'Every living thing …' }, … ] }                         // optional, shown as captions too
```

Watching to the end gives 10 XP. A video never blocks the student.

### 3.6 `audio`: listen (English listening, or a narrated explanation)

```js
{ type: 'audio', title*, text, src*: 'media/english/u1-dialogue.mp3', image,
  transcript: [ { who: 'Nour', t: 'Hi! Where are you from?' }, … ],   // shown after listening, or on request
  listenFor: [ 'Where Nour lives', 'Her favourite hobby' ] }           // optional
```

### 3.7 `mcq`: one question, three or four options

```js
{ type: 'mcq', title*: 'Check', question*: 'Which number is divisible by 9?',
  options*: [ '1,234', '4,563', '2,005', '7,771' ], answer*: 1,      // index of the right option, from 0
  explain*: '4 + 5 + 6 + 3 = 18, and 18 is divisible by 9.', image, audio }
```

### 3.8 `input`: type the answer

```js
{ type: 'input', title*, question*: 'Find the G.C.F of 18 and 24.',
  answer*: '6', accept: [ '6' ],          // all accepted answers, compared without spaces and case
  unit: 'cm', hint, explain* }
```

For a number, write it the simple way (`'-3.5'`, `'3/4'`). `1/2`, `0.5` and `.5` are all accepted when
`answer` is `'0.5'` or `'1/2'`.

### 3.9 `truefalse`: decide for each statement

```js
{ type: 'truefalse', title*, statements*: [ { s: 'Every even number is divisible by 4.', answer: false,
    explain: '6 is even but not divisible by 4.' }, … ] }    // 2 to 5
```

### 3.10 `match`: match each item to its partner

```js
{ type: 'match', title*, text, pairs*: [ { a: 'prime', b: '13' }, { a: 'composite', b: '15' }, … ],   // 3 to 5
  explain }
```

The right column is shuffled. The student drags, or taps an item then a slot.

### 3.11 `sort`: put each item in the right group

```js
{ type: 'sort', title*, groups*: [ 'Prime', 'Composite' ],             // 2 or 3
  items*: [ { t: '17', g: 0 }, { t: '21', g: 1 }, … ], explain }        // 4 to 8; g = index of its group
```

### 3.12 `order`: put the items in order

```js
{ type: 'order', title*, text: 'From the smallest to the largest.',
  items*: [ '-4', '-1.5', '0', '{3/4}', '2' ], explain }   // written in the right order; shown shuffled
```

### 3.13 `blanks`: fill the gaps

```js
{ type: 'blanks', title*, text: 'Use the words in the box.',
  sentence*: 'She [[plays|is playing]] tennis every Friday.\nThey [[are]] at school now.',
  bank: [ 'plays', 'are', 'went' ],       // optional word box; without it the student types
  explain }
```

`[[a|b]]` accepts a or b. Several sentences: separate with `\n`.

### 3.14 `numberline`: put a point on the number line

```js
{ type: 'numberline', title*, question*: 'Put -2.5 on the number line.',
  min*: -5, max*: 5, step*: 0.5,            // ticks; labels on whole numbers
  answer*: -2.5,                            // where the point must go (snaps to the step)
  show: [ { at: 3, label: 'A' } ],          // optional points already drawn
  explain* }
```

### 3.15 `spot`: listen or read, then find the mistake

```js
{ type: 'spot', title*, text, audio, passage: 'Yesterday I go to the park …',
  question*: 'Which word is wrong?', options*: [ 'Yesterday', 'go', 'park' ], answer*: 1, explain* }
```

### 3.16 `chart`: a chart drawn from numbers

```js
{ type: 'chart', title*, text,
  kind*: 'bar',                    // bar | histogram | dot | box | line
  labels: [ 'Mon', 'Tue', … ], values: [ 12, 15, … ],                 // bar, line, histogram (labels = intervals '10-19')
  data: [ 3, 5, 5, 6, 7, 9, 12 ],                                     // dot plot and box plot: the raw numbers
  axis: { en: 'Number of students', ar: 'عدد التلاميذ' },
  note: 'What the chart shows, in one sentence.' }
```

The app works out the five numbers of a box plot (minimum, Q1, median, Q3, maximum) from `data`.

### 3.17 `diagram`: a labelled picture (tap a number to read about it)

```js
{ type: 'diagram', title*, text, image*: 'media/science/plant-cell.webp',
  spots*: [ { x: 42, y: 30, h: 'Nucleus', t: 'Controls what the cell does.' }, … ] }   // x, y in % of the picture
```

### 3.18 `table`: compare in rows and columns

```js
{ type: 'table', title*, text, head*: [ '', 'Plant cell', 'Animal cell' ],
  rows*: [ [ 'Cell wall', '✔', '✘' ], … ], note }
```

### 3.19 `speak`: say it aloud (recorded in the browser, never uploaded)

```js
{ type: 'speak', title*, prompt*: 'Introduce yourself in three sentences.',
  model: 'Hello, my name is …', audio: 'media/english/u1-model.mp3', seconds: 30,
  checklist: [ 'Your name', 'Your age', 'One hobby' ] }
```

Finishing a recording gives 10 XP.

---

## 4. Unit quiz

Each unit ends with a quiz of **8 to 12 questions**. The student needs **70%** to earn the unit badge and
can retry at once; each try shuffles the questions and the options.

```js
quiz: [
  { type: 'mcq', q: { en: '…', ar: '…' }, options: [ … ], answer: 2, explain: { … }, lesson: 'u1l2' },
  { type: 'input', q: '…', answer: '36', accept: [ '36' ], explain: '…', lesson: 'u1l4' },
  { type: 'truefalse', q: '…', answer: true, explain: '…', lesson: 'u1l1' },
]
```

`lesson` names the lesson that teaches the answer; after the quiz the student is sent back to it.

---

## 5. Media and credits

- Use only media you may share: public domain, CC0, CC BY or CC BY-SA (Wikimedia Commons, NASA,
  Openverse and similar), or media made for this project. No YouTube downloads, no pictures copied from
  textbooks or from sites without a licence.
- Pictures: `.webp` or `.svg`, at most 1200 px wide and about 200 KB. Video: `.mp4` (H.264 and AAC),
  under 2 minutes and about 6 MB. Sound: `.mp3`, under 1 minute.
- No real child's name, face or voice. A photo of people needs a licence that allows it and must show
  nothing private.
- Every file gets one entry in the credits file of its subject (`assets/data/credits-<subject>.js`; icons and
  shared pictures in `credits-common.js`):

```js
G6.credit({ file: 'media/science/plant-cell.webp', title: 'Plant cell structure',
  author: 'LadyofHats (Mariana Ruiz)', license: 'Public domain', url: 'https://commons.wikimedia.org/wiki/File:…' });
```

  A file made for this project uses `author: 'Made for this demo'` and says how in `title`, for example
  "Narration, computer voice".
