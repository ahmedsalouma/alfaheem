// Checks the lesson data in assets/data against CONTENT-FORMAT.md.
//   node tools/validate.js            all subjects
//   node tools/validate.js science    one subject (its data file and its credits file)
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const DATA = path.join(ROOT, 'assets', 'data');
const only = process.argv[2];
const errors = [], warnings = [];
const err = (w, m) => errors.push(w + ': ' + m);
const warn = (w, m) => warnings.push(w + ': ' + m);

const ctx = { console };
ctx.window = ctx; // as in a browser: window.G6 is also the global G6
vm.createContext(ctx);
const files = fs.readdirSync(DATA).filter((f) => f.endsWith('.js') && f !== '_boot.js')
  .sort((a, b) => { a = a.slice(0, -3); b = b.slice(0, -3); return a < b ? -1 : a > b ? 1 : 0; }); // science.js before science.a.js, as the pages load them
vm.runInContext(fs.readFileSync(path.join(DATA, '_boot.js'), 'utf8'), ctx, { filename: '_boot.js' });
for (const f of files) {
  // <subject>.js, then its parts <subject>.<part>.js (sorted after it), and its credits files
  if (only && f !== only + '.js' && !f.startsWith(only + '.') && !f.startsWith('credits-' + only + '.') && f !== 'credits-common.js') { continue; }
  try { vm.runInContext(fs.readFileSync(path.join(DATA, f), 'utf8'), ctx, { filename: f }); }
  catch (e) { err(f, 'does not load: ' + e.message); }
}
const G6 = ctx.window.G6;

const SUBJECTS = ['math', 'science', 'english', 'connect', 'arabic', 'social'];
// math, science: every text { en, ar }. english, connect: English text. arabic, social: Arabic text (titles still { en, ar }).
const BILINGUAL = { math: true, science: true, english: false, connect: false, arabic: false, social: false };
const ARABIC_TEXT = { arabic: true, social: true };
const ANSWERED = ['mcq', 'input', 'truefalse', 'match', 'sort', 'order', 'blanks', 'numberline', 'spot'];
const MEDIA_SLIDES = ['video', 'audio', 'diagram', 'cards'];
const TYPES = ['concept', 'example', 'reveal', 'cards', 'video', 'audio', 'mcq', 'input', 'truefalse', 'match',
  'sort', 'order', 'blanks', 'numberline', 'spot', 'chart', 'diagram', 'table', 'speak'];
const usedFiles = new Set();

function isText(v) { return typeof v === 'string' ? v.trim() !== '' : !!(v && typeof v === 'object' && typeof v.en === 'string' && v.en.trim()); }
function text(w, v, field, subject, required) {
  if (v == null || v === '') { if (required) { err(w, field + ' is missing'); } return; }
  if (!isText(v)) { err(w, field + ' must be a string or { en, ar }'); return; }
  if (typeof v === 'object') {
    if (BILINGUAL[subject] && !(v.ar && v.ar.trim())) { warn(w, field + ': Arabic is missing'); }
    for (const lang of ['en', 'ar']) { if (v[lang]) { brackets(w + ' ' + field, v[lang]); } }
  } else {
    if (BILINGUAL[subject] && (v.match(/[A-Za-z]{2,}/g) || []).length >= 3) {
      warn(w, field + ' is English only ("' + v.slice(0, 40) + '…"); write { en, ar }');
    }
    if (ARABIC_TEXT[subject] && !/[\u0600-\u06FF]/.test(v) && (v.match(/[A-Za-z]{2,}/g) || []).length >= 3) {
      warn(w, field + ' should be in Arabic ("' + v.slice(0, 40) + '…")');
    }
    brackets(w + ' ' + field, v);
  }
}
function brackets(w, s) {
  if ((s.match(/\{/g) || []).length !== (s.match(/\}/g) || []).length) { err(w, 'unbalanced { } in "' + s.slice(0, 50) + '"'); }
  if (/\[\[/.test(s) && !/\]\]/.test(s)) { err(w, 'unclosed [[ in "' + s.slice(0, 50) + '"'); }
}
function file(w, f, kinds) {
  if (!f) { return; }
  if (/^https?:/i.test(f)) { warn(w, 'online file ' + f + ' will not play without the internet'); return; }
  const ext = path.extname(f).toLowerCase();
  if (kinds && !kinds.includes(ext)) { err(w, f + ' should be one of ' + kinds.join(', ')); }
  const full = path.join(ROOT, f);
  if (!fs.existsSync(full)) { err(w, 'file not found: ' + f); return; }
  usedFiles.add(f.replace(/\\/g, '/'));
  const kb = fs.statSync(full).size / 1024;
  const limit = ext === '.mp4' || ext === '.webm' ? 8000 : ext === '.mp3' || ext === '.ogg' ? 1500 : 400;
  if (kb > limit) { warn(w, f + ' is ' + Math.round(kb) + ' KB (aim for under ' + limit + ' KB)'); }
}
const IMG = ['.webp', '.svg', '.png', '.jpg', '.jpeg'], VID = ['.mp4', '.webm'], AUD = ['.mp3', '.ogg', '.m4a', '.wav'];
function secs(t) { const m = /^(\d+):([0-5]\d)$/.exec(t || ''); return m ? +m[1] * 60 + +m[2] : null; }
function times(w, list, field) {
  let last = -1;
  (list || []).forEach((x, i) => {
    const s = secs(x.at);
    if (s === null) { err(w, field + ' ' + (i + 1) + ': "at" must be m:ss'); return; }
    if (s <= last && i) { err(w, field + ' times must go up'); }
    last = s;
  });
}
function count(w, list, field, lo, hi) {
  if (!Array.isArray(list)) { err(w, field + ' must be a list'); return false; }
  if (list.length < lo || list.length > hi) { err(w, field + ' has ' + list.length + ' entries; expected ' + lo + ' to ' + hi); }
  return true;
}
function numberOf(s) {
  s = String(s).replace(/\s/g, '').replace('−', '-');
  const f = /^(-?\d+)\/(\d+)$/.exec(s);
  if (f) { return +f[1] / +f[2]; }
  return /^-?(\d+\.?\d*|\.\d+)$/.test(s) ? parseFloat(s) : NaN;
}

function slide(w, s, subject) {
  if (!TYPES.includes(s.type)) { err(w, 'unknown type "' + s.type + '"'); return; }
  const T = (v, f, req) => text(w, v, f, subject, req);
  T(s.title, 'title', true); T(s.text, 'text'); T(s.tip, 'tip'); T(s.hint, 'hint');
  if (s.image) { file(w, s.image, IMG); }
  if (s.icon) { file(w, s.icon, ['.svg', '.webp', '.png']); }
  if (s.audio && s.type !== 'cards') { file(w, s.audio, AUD); }
  switch (s.type) {
    case 'concept':
      if (s.points && count(w, s.points, 'points', 1, 5)) { s.points.forEach((p, i) => { T(p.h, 'point ' + (i + 1) + ' h', true); T(p.t, 'point ' + (i + 1) + ' t'); }); }
      T(s.note, 'note');
      if (!s.points && !s.note && !s.text) { err(w, 'a concept needs text, points or a note'); }
      break;
    case 'example':
      T(s.problem, 'problem', true); T(s.answer, 'answer', true);
      if (count(w, s.steps, 'steps', 1, 6)) { s.steps.forEach((x, i) => T(x, 'step ' + (i + 1), true)); }
      break;
    case 'reveal':
      if (count(w, s.cards, 'cards', 2, 4)) { s.cards.forEach((c, i) => { T(c.h, 'card ' + (i + 1) + ' h', true); T(c.t, 'card ' + (i + 1) + ' t', true); if (c.icon) { file(w, c.icon, IMG); } if (c.image) { file(w, c.image, IMG); } }); }
      break;
    case 'cards':
      if (count(w, s.cards, 'cards', 2, 8)) {
        s.cards.forEach((c, i) => { T(c.front, 'card ' + (i + 1) + ' front', true); T(c.back, 'card ' + (i + 1) + ' back', true); T(c.example, 'card ' + (i + 1) + ' example'); file(w, c.image, IMG); file(w, c.audio, AUD); });
      }
      break;
    case 'video':
      if (!s.src) { err(w, 'src is missing'); } else { file(w, s.src, VID); }
      if (s.poster) { file(w, s.poster, IMG); }
      times(w, s.chapters, 'chapter'); times(w, s.transcript, 'transcript line');
      (s.chapters || []).forEach((c, i) => T(c.h, 'chapter ' + (i + 1), true));
      (s.transcript || []).forEach((c, i) => T(c.t, 'transcript ' + (i + 1), true));
      break;
    case 'audio':
      if (!s.src) { err(w, 'src is missing'); } else { file(w, s.src, AUD); }
      (s.transcript || []).forEach((c, i) => T(c.t, 'transcript ' + (i + 1), true));
      (s.listenFor || []).forEach((c, i) => T(c, 'listenFor ' + (i + 1), true));
      break;
    case 'mcq': case 'spot':
      T(s.question, 'question', true); T(s.explain, 'explain', true); T(s.passage, 'passage');
      if (count(w, s.options, 'options', 2, 5)) {
        s.options.forEach((o, i) => T(o, 'option ' + (i + 1), true));
        if (!(Number.isInteger(s.answer) && s.answer >= 0 && s.answer < s.options.length)) { err(w, 'answer must be the index of an option (0 to ' + (s.options.length - 1) + ')'); }
        const seen = s.options.map((o) => JSON.stringify(o).toLowerCase());
        if (new Set(seen).size !== seen.length) { err(w, 'two options are the same'); }
      }
      if (s.audio) { file(w, s.audio, AUD); }
      break;
    case 'input':
      T(s.question, 'question', true); T(s.explain, 'explain', true);
      if (s.answer == null || String(s.answer).trim() === '') { err(w, 'answer is missing'); }
      break;
    case 'truefalse':
      if (count(w, s.statements, 'statements', 1, 6)) { s.statements.forEach((x, i) => { T(x.s, 'statement ' + (i + 1), true); T(x.explain, 'statement ' + (i + 1) + ' explain'); if (typeof x.answer !== 'boolean') { err(w, 'statement ' + (i + 1) + ': answer must be true or false'); } }); }
      break;
    case 'match':
      if (count(w, s.pairs, 'pairs', 2, 6)) {
        s.pairs.forEach((p, i) => { T(p.a, 'pair ' + (i + 1) + ' a', true); T(p.b, 'pair ' + (i + 1) + ' b', true); });
        const bs = s.pairs.map((p) => JSON.stringify(p.b).toLowerCase());
        if (new Set(bs).size !== bs.length) { err(w, 'two right-hand items are the same, so the match has no single answer'); }
      }
      break;
    case 'sort':
      if (count(w, s.groups, 'groups', 2, 3)) { s.groups.forEach((g, i) => T(g, 'group ' + (i + 1), true)); }
      if (count(w, s.items, 'items', 3, 10)) { s.items.forEach((x, i) => { T(x.t, 'item ' + (i + 1), true); if (!(Number.isInteger(x.g) && x.g >= 0 && x.g < (s.groups || []).length)) { err(w, 'item ' + (i + 1) + ': g must be a group index'); } }); }
      break;
    case 'order':
      if (count(w, s.items, 'items', 3, 7)) { s.items.forEach((x, i) => T(x, 'item ' + (i + 1), true)); }
      break;
    case 'blanks': {
      const sent = typeof s.sentence === 'string' ? s.sentence : s.sentence && s.sentence.en;
      if (!sent || !/\[\[[^\]]+\]\]/.test(sent)) { err(w, 'sentence needs at least one [[gap]]'); }
      if (s.bank) {
        const gaps = (sent.match(/\[\[([^\]]+)\]\]/g) || []).map((g) => g.slice(2, -2).split('|')[0]);
        gaps.forEach((g) => { if (!s.bank.some((b) => (typeof b === 'string' ? b : b.en) === g)) { err(w, 'the word box has no "' + g + '"'); } });
      }
      break;
    }
    case 'numberline':
      T(s.question, 'question', true); T(s.explain, 'explain', true);
      ['min', 'max', 'step', 'answer'].forEach((k) => { if (typeof s[k] !== 'number') { err(w, k + ' must be a number'); } });
      if (s.max <= s.min) { err(w, 'max must be larger than min'); }
      if (s.answer < s.min || s.answer > s.max) { err(w, 'answer is outside the line'); }
      if (Math.abs(((s.answer - s.min) / s.step) - Math.round((s.answer - s.min) / s.step)) > 1e-9) { err(w, 'answer does not sit on a tick (step ' + s.step + ')'); }
      if ((s.max - s.min) / s.step > 40) { err(w, 'too many ticks; use a larger step'); }
      break;
    case 'chart':
      T(s.axis, 'axis'); T(s.note, 'note');
      if (!['bar', 'histogram', 'dot', 'box', 'line'].includes(s.kind)) { err(w, 'kind must be bar, histogram, dot, box or line'); }
      if (['bar', 'histogram', 'line'].includes(s.kind)) {
        if (!Array.isArray(s.values) || !Array.isArray(s.labels) || s.values.length !== s.labels.length) { err(w, 'labels and values must be lists of the same length'); }
        else if (s.values.some((v) => typeof v !== 'number')) { err(w, 'every value must be a number'); }
      } else if (!Array.isArray(s.data) || s.data.length < 3 || s.data.some((v) => typeof v !== 'number')) { err(w, 'data must be a list of at least 3 numbers'); }
      break;
    case 'diagram':
      if (!s.image) { err(w, 'image is missing'); }
      if (count(w, s.spots, 'spots', 2, 8)) { s.spots.forEach((p, i) => { T(p.h, 'spot ' + (i + 1) + ' h', true); T(p.t, 'spot ' + (i + 1) + ' t'); if (!(p.x >= 0 && p.x <= 100 && p.y >= 0 && p.y <= 100)) { err(w, 'spot ' + (i + 1) + ': x and y must be 0 to 100'); } }); }
      break;
    case 'table':
      if (count(w, s.head, 'head', 2, 5) && count(w, s.rows, 'rows', 1, 8)) { s.rows.forEach((r, i) => { if (r.length !== s.head.length) { err(w, 'row ' + (i + 1) + ' has ' + r.length + ' cells, head has ' + s.head.length); } r.forEach((c, j) => T(c, 'row ' + (i + 1) + ' cell ' + (j + 1))); }); }
      T(s.note, 'note');
      break;
    case 'speak':
      T(s.prompt, 'prompt', true); T(s.model, 'model');
      (s.checklist || []).forEach((c, i) => T(c, 'checklist ' + (i + 1), true));
      break;
  }
}

function quizItem(w, q, subject, lessonIds) {
  const T = (v, f, req) => text(w, v, f, subject, req);
  if (!['mcq', 'input', 'truefalse'].includes(q.type)) { err(w, 'quiz type must be mcq, input or truefalse'); return; }
  T(q.q, 'q', true); T(q.explain, 'explain', true);
  if (q.lesson && !lessonIds.includes(q.lesson)) { err(w, 'lesson "' + q.lesson + '" does not exist in this unit'); }
  if (!q.lesson) { warn(w, 'no lesson named'); }
  if (q.image) { file(w, q.image, IMG); }
  if (q.type === 'mcq' && count(w, q.options, 'options', 3, 4)) {
    q.options.forEach((o, i) => T(o, 'option ' + (i + 1), true));
    if (!(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length)) { err(w, 'answer must be an option index'); }
  }
  if (q.type === 'input' && (q.answer == null || String(q.answer) === '')) { err(w, 'answer is missing'); }
  if (q.type === 'truefalse' && typeof q.answer !== 'boolean') { err(w, 'answer must be true or false'); }
}

const summary = [];
for (const s of G6.subjects) {
  const W = s.id || '?';
  if (!SUBJECTS.includes(s.id)) { err(W, 'id must be one of ' + SUBJECTS.join(', ')); }
  if (s.contentLang != null && !['en', 'ar'].includes(s.contentLang)) { err(W, "contentLang must be null, 'en' or 'ar'"); }
  text(W, s.title, 'title', s.id, true);
  if (s.icon) { file(W, s.icon, IMG); }
  const lessonsAll = [];
  let ready = 0, slides = 0, quizzes = 0;
  if (count(W, s.units, 'units', 1, 12)) {
    s.units.forEach((u, ui) => {
      const UW = W + ' unit ' + (u.id || ui + 1);
      text(UW, u.title, 'title', s.id, true); text(UW, u.summary, 'summary', s.id);
      if (u.image) { file(UW, u.image, IMG); }
      const ids = (u.lessons || []).map((l) => l.id);
      (u.lessons || []).forEach((l, li) => {
        const LW = UW + ' lesson ' + (l.id || li + 1);
        if (!l.id) { err(LW, 'id is missing'); }
        if (lessonsAll.includes(l.id)) { err(LW, 'lesson id used twice'); }
        lessonsAll.push(l.id);
        text(LW, l.title, 'title', s.id, true);
        if (!l.ready) { return; }
        ready++;
        if (typeof l.minutes !== 'number') { err(LW, 'minutes must be a number'); }
        if (count(LW, l.objectives, 'objectives', 1, 5)) { l.objectives.forEach((o, i) => text(LW, o, 'objective ' + (i + 1), s.id, true)); }
        if (count(LW, l.recap, 'recap', 1, 5)) { l.recap.forEach((o, i) => text(LW, o, 'recap ' + (i + 1), s.id, true)); }
        (l.vocab || []).forEach((o, i) => text(LW, o, 'vocab ' + (i + 1), s.id, true));
        if (count(LW, l.slides, 'slides', 4, 14)) {
          l.slides.forEach((sl, i) => slide(LW + ' slide ' + (i + 1) + ' (' + sl.type + ')', sl, s.id));
          slides += l.slides.length;
          const asked = l.slides.filter((x) => ANSWERED.includes(x.type)).length;
          if (asked < 2) { warn(LW, 'only ' + asked + ' slide(s) to answer; aim for at least 2'); }
          if (!l.slides.some((x) => MEDIA_SLIDES.includes(x.type) || x.image || x.audio)) { warn(LW, 'no picture, video or sound'); }
        }
      });
      if (u.quiz && u.quiz.length) {
        quizzes++;
        if (u.quiz.length < 6) { warn(UW, 'quiz has ' + u.quiz.length + ' questions; aim for 8 to 12'); }
        u.quiz.forEach((q, i) => quizItem(UW + ' quiz ' + (i + 1), q, s.id, ids));
      } else if ((u.lessons || []).some((l) => l.ready)) { warn(UW, 'no quiz'); }
    });
  }
  summary.push(W.padEnd(8) + ' units ' + s.units.length + ', lessons ' + lessonsAll.length + ' (' + ready + ' ready), slides ' + slides + ', quizzes ' + quizzes);
}

// credits: every media file used has a credit, and every credit points at a file
const credited = new Set();
for (const c of G6.credits) {
  const w = 'credit ' + (c.file || '?');
  if (!c.file || !fs.existsSync(path.join(ROOT, c.file))) { err(w, 'file not found'); }
  ['title', 'author', 'license'].forEach((k) => { if (!c[k]) { err(w, k + ' is missing'); } });
  if (c.author !== 'Made for this demo' && !c.url) { err(w, 'url of the source is missing'); }
  if (credited.has(c.file)) { warn(w, 'credited twice'); }
  credited.add(c.file);
}
for (const f of usedFiles) {
  if (f.startsWith('media/') && !credited.has(f)) { err('credits', 'no credit for ' + f); }
}

console.log(summary.join('\n'));
if (warnings.length) { console.log('\n' + warnings.length + ' warning(s):\n  - ' + warnings.join('\n  - ')); }
if (errors.length) { console.log('\n' + errors.length + ' error(s):\n  x ' + errors.join('\n  x ')); process.exit(1); }
console.log('\nNo errors.');
