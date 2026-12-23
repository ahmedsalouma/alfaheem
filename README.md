# Alfaheem (الفهيم) · Grade 6, first term (demo)

A static learning app for **Grade 6 primary, first term**, following the Egyptian curriculum, for six
subjects: **Mathematics**, **Science**, **English**, **Connect Plus** (the language-schools English book),
**Arabic** and **Social studies**. It is a demo: content is written for this project (it is not the official
textbook) and every picture, sound and video is open-licensed or made for the demo.

## Open it

Double-click `index.html`. No server, no build step and no internet connection are needed. It works in
current Chrome, Edge, Firefox and Safari, on a computer or a tablet.

- The **عربي / English** button switches the interface and the Mathematics and Science lessons between
  Arabic (right to left) and English. English and Connect Plus lessons stay in English (with Arabic help
  where useful); Arabic and Social studies lessons stay in Arabic.
- The moon button switches between light and dark colours.
- Progress (points, stars, streak, badges) is kept in the browser only (`localStorage`). "Reset my
  progress" at the bottom of the home page clears it. Recordings made on Speak slides are never saved or
  uploaded.

## Pages

| Page | What it shows |
| --- | --- |
| `index.html` | Home: points, level, day streak, stars, "continue", the six subjects, this week, unit badges |
| `subject.html?s=math` | The units and lessons of one subject (`math`, `science`, `english`, `connect`, `arabic`, `social`), with stars and the unit quizzes |
| `lesson.html?s=math&l=u1l1` | The lesson player: an intro slide, the lesson slides, a recap slide with stars |
| `quiz.html?s=math&u=u1` | A unit quiz: shuffled questions, 70% to earn the unit badge, links back to the lessons to review |
| `credits.html` | Where every picture, sound, video, icon and the font come from, with their licences |

## How a lesson works

- 19 slide types: explain (`concept`, `example`, `reveal`, `cards`, `table`, `diagram`, `chart`),
  watch and listen (`video`, `audio`), answer (`mcq`, `input`, `truefalse`, `match`, `sort`, `order`,
  `blanks`, `numberline`, `spot`) and speak (`speak`).
- Slides the student must answer block **Next** until they are right. Right at the first try: 10 points;
  right after a retry: 5 points. After two wrong tries the answer is shown.
- Finishing a lesson gives 20 points and 1 to 3 stars (by how many answers were right at the first try).
  Every 200 points is a new level.

## Change the content

Lessons are plain JavaScript data in `assets/data/` (`math.js`, `science.js` with `science.a.js` and
`science.b.js`, `english.js`, `connect.js`, `arabic.js`, `social.js`); credits are in
`assets/data/credits-*.js`. A part file such as `science.b.js` replaces lessons of its subject by id with
`G6.lessons('science', [...])` and a unit quiz with `G6.quiz('science', 'u5', [...])`. The format is described in [CONTENT-FORMAT.md](CONTENT-FORMAT.md). After a change,
run:

```
node tools/validate.js            (all subjects)
node tools/validate.js math       (one subject)
```

It lists every problem by subject, unit, lesson and slide, and checks that every media file exists and is
credited.

## Folders

```
index.html, subject.html, lesson.html, quiz.html, credits.html
assets/app.css          styles (light and dark)
assets/app.js           shared code, home, subject, quiz and credits pages
assets/lesson.js        the lesson player and all slide types
assets/icons.js         interface icons (Lucide, ISC licence)
assets/fonts.css, assets/fonts/   Baloo Bhaijaan 2 (SIL Open Font License)
assets/icons/           illustration icons (OpenMoji, CC BY-SA 4.0) and subject icons
assets/img/             the Alfaheem logo (alfaheem-logo.png 512 px, alfaheem-192.png, favicon.png), supplied by the project owner
assets/data/            lesson content and credits
media/<subject>/        pictures, sounds and videos of each subject
tools/validate.js       content checker
material/               reference study guides (scanned, copyrighted; not in git, see below)
```

## Reference material

`material/` holds the commercial study guides used as references (El-Moasser Math, Science, English and
Connect Plus; Selah El-Telmeez Arabic and Social studies, term 1, 2027). They were used only for the unit
and lesson structure, terminology and level; no text, exercise or picture was copied from them. The folder
is in `.gitignore` and must not be committed.
