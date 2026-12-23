/* Class Six · Term 1 — the lesson player: every slide type of CONTENT-FORMAT.md. */
(function () {
  'use strict';
  var app = window.App, UI = app.UI, h = app.h, esc = app.esc;

  var W = {
    kind: {
      _intro: { en: 'New lesson', ar: 'درس جديد' }, _recap: { en: 'Well done', ar: 'أحسنت' },
      concept: { en: 'Learn', ar: 'تعلّم' }, example: { en: 'Worked example', ar: 'مثال محلول' }, reveal: { en: 'Explore', ar: 'استكشف' },
      cards: { en: 'Key words', ar: 'كلمات مهمة' }, video: { en: 'Watch', ar: 'شاهد' }, audio: { en: 'Listen', ar: 'استمع' },
      mcq: { en: 'Choose', ar: 'اختر' }, input: { en: 'Solve', ar: 'حُلّ' }, truefalse: { en: 'True or false', ar: 'صح أم خطأ' },
      match: { en: 'Match', ar: 'صِل' }, sort: { en: 'Sort', ar: 'صنّف' }, order: { en: 'Put in order', ar: 'رتّب' },
      blanks: { en: 'Fill the gaps', ar: 'أكمل الفراغات' }, numberline: { en: 'Number line', ar: 'خط الأعداد' },
      spot: { en: 'Find the mistake', ar: 'اكتشف الخطأ' }, chart: { en: 'Read the chart', ar: 'اقرأ التمثيل البياني' },
      diagram: { en: 'Look closely', ar: 'تأمّل الصورة' }, table: { en: 'Compare', ar: 'قارن' }, speak: { en: 'Speak', ar: 'تحدّث' }
    },
    kindIcon: {
      _intro: 'sparkles', _recap: 'party-popper', concept: 'lightbulb', example: 'list-ordered', reveal: 'eye', cards: 'layers', video: 'video',
      audio: 'headphones', mcq: 'circle-help', input: 'pencil', truefalse: 'circle-check', match: 'shuffle', sort: 'layers', order: 'list-ordered',
      blanks: 'pencil', numberline: 'target', spot: 'flag', chart: 'chart-column', diagram: 'image', table: 'list-checks', speak: 'mic'
    },
    objectives: { en: 'In this lesson you will', ar: 'في هذا الدرس سوف' },
    keyWords: { en: 'Key words', ar: 'كلمات مهمة' },
    slidesN: { en: '{n} steps', ar: '{n} خطوات' },
    letsGo: { en: 'Ready? Press Next to start.', ar: 'جاهز؟ اضغط التالي لنبدأ.' },
    remember: { en: 'Remember', ar: 'تذكّر' },
    earned: { en: 'You earned {xp} XP in this lesson.', ar: 'ربحت {xp} نقطة في هذا الدرس.' },
    nextLesson: { en: 'Next lesson', ar: 'الدرس التالي' },
    toQuiz: { en: 'Take the unit quiz', ar: 'اختبار الوحدة' },
    toSubject: { en: 'All lessons', ar: 'كل الدروس' },
    answerFirst: { en: 'Answer to continue', ar: 'أجب لتتابع' },
    openAll: { en: 'Open every card to continue', ar: 'افتح كل البطاقات لتتابع' },
    stepOf: { en: '{i} of {n}', ar: '{i} من {n}' },
    nextStep: { en: 'Next step', ar: 'الخطوة التالية' },
    showAnswer: { en: 'Show the answer', ar: 'أظهر الإجابة' },
    tapCard: { en: 'Tap to open', ar: 'اضغط للفتح' },
    tapFlip: { en: 'Tap a card to turn it over.', ar: 'اضغط على البطاقة لقلبها.' },
    transcript: { en: 'Show the words', ar: 'أظهر النص' },
    listenFor: { en: 'Listen for', ar: 'استمع جيدًا إلى' },
    hint: { en: 'Help', ar: 'مساعدة' },
    tryLeft: { en: 'Try again.', ar: 'حاول مرة أخرى.' },
    pool: { en: 'Tap a word, then tap where it goes.', ar: 'اضغط على كلمة ثم على مكانها.' },
    poolEmpty: { en: 'All placed. Press Check.', ar: 'تم وضع الكل. اضغط تحقّق.' },
    tapLine: { en: 'Tap the line to place your point.', ar: 'اضغط على الخط لتضع النقطة.' },
    left: { en: 'Move left', ar: 'حرّك يسارًا' },
    right: { en: 'Move right', ar: 'حرّك يمينًا' },
    up: { en: 'Move up', ar: 'لأعلى' },
    down: { en: 'Move down', ar: 'لأسفل' },
    tapNumber: { en: 'Tap a number on the picture.', ar: 'اضغط على رقم في الصورة.' },
    min: { en: 'Minimum', ar: 'أصغر قيمة' }, q1: { en: 'Lower quartile', ar: 'الربيع الأدنى' }, med: { en: 'Median', ar: 'الوسيط' },
    q3: { en: 'Upper quartile', ar: 'الربيع الأعلى' }, max: { en: 'Maximum', ar: 'أكبر قيمة' },
    record: { en: 'Press to record', ar: 'اضغط للتسجيل' },
    stop: { en: 'Recording… press to stop', ar: 'جارٍ التسجيل… اضغط للإيقاف' },
    again: { en: 'Record again', ar: 'سجّل مرة أخرى' },
    private: { en: 'Your voice stays on this device. It is never uploaded.', ar: 'صوتك يبقى على هذا الجهاز ولا يُرفع إلى أي مكان.' },
    noMic: { en: 'No microphone here. Say it aloud, then press the button.', ar: 'لا يوجد ميكروفون. قلها بصوت عالٍ ثم اضغط الزر.' },
    saidIt: { en: 'I said it aloud', ar: 'قلتها بصوت عالٍ' },
    model: { en: 'Listen to an example', ar: 'استمع إلى مثال' },
    modelText: { en: 'See an example', ar: 'شاهد مثالًا' },
    checklistH: { en: 'Did you say…', ar: 'هل قلت…' },
    wellDone: { en: 'Great job!', ar: 'عمل رائع!' }
  };
  var ANSWERED = { mcq: 1, input: 1, truefalse: 1, match: 1, sort: 1, order: 1, blanks: 1, numberline: 1, spot: 1 };

  app.startLesson = function () {
    var s = app.subject(app.qs('s'));
    var f = s && app.findLesson(s, app.qs('l'));
    if (!f || !f.lesson.ready) {
      document.body.appendChild(app.topBar());
      document.body.appendChild(h('main', { class: 'wrap' }, '<div class="card empty"><img src="' + app.pic('thinking') + '" alt="">' + ut(UI.notFound) +
        '<p><a class="btn" href="index.html">' + ut(UI.home) + '</a></p></div>'));
      return;
    }
    var L = f.lesson, U = f.unit;
    // contentLang 'en' (English, Connect Plus) or 'ar' (Arabic, Social studies): lesson text stays in that language.
    var clang = s.contentLang === 'en' || s.contentLang === 'ar' ? s.contentLang : null;
    var en = clang === 'en';
    var rtl = clang ? clang === 'ar' : app.lang === 'ar';
    var cdir = clang ? { dir: rtl ? 'rtl' : 'ltr', lang: clang } : {};
    var cattr = clang ? ' dir="' + cdir.dir + '" lang="' + clang + '"' : '';
    function md(v) { return app.md(v, rtl, clang); }
    // interface words inside lesson content keep the interface's own direction
    function ut(v) { return '<span dir="' + (app.lang === 'ar' ? 'rtl' : 'ltr') + '">' + esc(app.t(v)) + '</span>'; }
    document.body.classList.add('player', app.colorClass(s));
    document.title = app.t(L.title) + ' · ' + app.t(s.title);
    app.state.last = { s: s.id, l: L.id }; app.save();

    var slides = [{ type: '_intro' }].concat(L.slides || [], [{ type: '_recap' }]);
    var done = {}, els = [], cur = 0, earned = 0, asked = 0, firstTry = 0, recapSaved = false;

    /* top bar */
    var top = h('header', { class: 'ptop' });
    top.innerHTML = '<a class="ibtn" href="subject.html?s=' + s.id + '#' + U.id + '" title="' + esc(app.t(UI.back)) + '" aria-label="' + esc(app.t(UI.back)) + '">' + app.icon('x') + '</a>' +
      '<a href="index.html" class="hide-s" title="' + esc(app.t(UI.appName)) + '"><img class="ptop__logo" src="' + app.LOGO + '" alt="' + esc(app.t(UI.appName)) + '"></a>' +
      '<div class="ptop__title"><b>' + md(L.title) + '</b><span>' + esc(app.t(s.title)) + ' · ' + ut(UI.unit) + ' ' + U.no + ' · ' + ut(UI.lesson) + ' ' + esc(app.t(L.no)) + '</span></div>' +
      '<div class="prog" aria-hidden="true"></div><span class="chip" id="xpChip"><img src="' + app.pic('glow') + '" alt=""> ' + (app.state.xp || 0) + '</span>';
    top.appendChild(app.prefButtons());
    document.body.appendChild(top);
    var prog = top.querySelector('.prog');
    slides.forEach(function () { prog.appendChild(h('i')); });
    var stage = h('main', { class: 'stage' });
    document.body.appendChild(stage);
    var nav = h('nav', { class: 'pnav' });
    nav.innerHTML = '<div class="pnav__in"><button class="btn btn--ghost" id="pv">' + app.icon('chevron-left', 'flip') + '<span>' + ut(UI.back) + '</span></button>' +
      '<span class="pnav__msg" id="msg"></span><button class="btn btn--sub" id="nx"><span>' + ut(UI.next) + '</span>' + app.icon('chevron-right', 'flip') + '</button></div>';
    document.body.appendChild(nav);
    var pv = nav.querySelector('#pv'), nx = nav.querySelector('#nx'), msg = nav.querySelector('#msg');
    pv.onclick = function () { go(cur - 1); };
    nx.onclick = function () {
      if (cur === slides.length - 1) { location.href = 'subject.html?s=' + s.id + '#' + U.id; return; }
      go(cur + 1);
    };
    document.addEventListener('keydown', function (e) {
      if (/INPUT|TEXTAREA|SELECT/.test((e.target.tagName || ''))) return;
      var fwd = app.lang === 'ar' ? 'ArrowLeft' : 'ArrowRight', bwd = app.lang === 'ar' ? 'ArrowRight' : 'ArrowLeft';
      if (e.key === fwd && !nx.disabled) nx.click();
      if (e.key === bwd && !pv.disabled) pv.click();
    });

    function gate(i) { var t = slides[i].type; return !!ANSWERED[t] || t === 'reveal'; }
    function refreshNav() {
      pv.disabled = cur === 0;
      var locked = gate(cur) && !done[cur];
      nx.disabled = locked;
      nx.querySelector('span').textContent = app.t(cur === slides.length - 1 ? UI.finish : UI.next);
      msg.textContent = locked ? app.t(slides[cur].type === 'reveal' ? W.openAll : W.answerFirst) : app.fill(W.stepOf, { i: cur + 1, n: slides.length });
      [].forEach.call(prog.children, function (el, k) { el.className = k === cur ? 'now' : (k < cur || done[k]) ? 'done' : ''; });
    }
    function go(i) {
      if (i < 0 || i >= slides.length) return;
      var old = els[cur];
      if (old) {
        old.querySelectorAll('video,audio').forEach(function (m) { m.pause(); });
        if (old._leave) old._leave();
        old.remove();
      }
      cur = i;
      if (!els[i]) els[i] = build(i);
      else if (slides[i].type === '_recap') { els[i] = build(i); }
      stage.appendChild(els[i]);
      if (!gate(i) && slides[i].type !== '_recap') done[i] = true;
      refreshNav();
      window.scrollTo(0, 0);
    }

    /* context handed to each slide */
    function ctxFor(i, el) {
      return {
        el: el,
        solved: function (tries) {
          if (done[i]) return;
          done[i] = true; asked++;
          var xp = tries ? 5 : 10;
          if (!tries) firstTry++;
          earned += xp; app.addXP(xp);
          refreshNav();
        },
        complete: function () { if (!done[i]) { done[i] = true; refreshNav(); } },
        bonus: function (n) { if (el._bonus) return; el._bonus = true; earned += n; app.addXP(n); }
      };
    }

    function build(i) {
      var sl = slides[i];
      var card = h('section', Object.assign({ class: 'card slide' }, sl.type.charAt(0) === '_' ? {} : cdir));
      var head = '<div class="slide__kind">' + app.icon(W.kindIcon[sl.type] || 'sparkles') + ut(W.kind[sl.type] || sl.type) + '</div>';
      if (sl.type === '_intro') { card.innerHTML = head; intro(card); return card; }
      if (sl.type === '_recap') { card.innerHTML = head; recap(card); return card; }
      head += '<h2>' + md(sl.title) + '</h2>' + (sl.text ? '<p class="slide__text">' + md(sl.text) + '</p>' : '');
      card.innerHTML = head;
      var body = h('div');
      card.appendChild(body);
      var fn = R[sl.type];
      try {
        if (fn) fn(sl, body, ctxFor(i, card));
        else body.innerHTML = '<p class="muted">' + esc(sl.type) + '</p>';
      } catch (err) {
        body.innerHTML = '<p class="fb bad">' + esc(String(err && err.message || err)) + '</p>';
        if (window.console) console.error(err);
      }
      if (sl.hint) {
        card.appendChild(h('details', { class: 'hint', dir: app.lang === 'ar' ? 'rtl' : 'ltr', lang: app.lang },
          '<summary>' + app.icon('lightbulb') + ut(W.hint) + '</summary><p>' + app.md(sl.hint) + '</p>'));
      }
      if (sl.tip) card.appendChild(h('div', { class: 'tip' }, '<img src="' + app.pic('bulb') + '" alt=""><p>' + md(sl.tip) + '</p>'));
      return card;
    }

    /* ---------- intro and recap ---------- */
    function intro(card) {
      var x = '<h2>' + app.md(L.title) + '</h2><div class="intro-meta"><span class="chip">' + ut(UI.unit) + ' ' + U.no + ' · ' + app.md(U.title) + '</span>' +
        (L.minutes ? '<span class="chip">' + app.icon('clock') + L.minutes + ' ' + ut(UI.min) + '</span>' : '') +
        '<span class="chip">' + app.icon('layers') + esc(app.fill(W.slidesN, { n: slides.length })) + '</span></div><div class="split"><div>';
      if (L.objectives && L.objectives.length) {
        x += '<h3 class="mini">' + ut(W.objectives) + '</h3><ul class="objs">';
        L.objectives.forEach(function (o) { x += '<li' + cattr + '>' + app.icon('circle-check') + '<span>' + md(o) + '</span></li>'; });
        x += '</ul>';
      }
      if (L.vocab && L.vocab.length) {
        x += '<h3 class="mini">' + ut(W.keyWords) + '</h3><div class="vocab">';
        L.vocab.forEach(function (v) {
          var mainL = clang || app.lang, main = app.t(v, mainL), other = app.t(v, mainL === 'ar' ? 'en' : 'ar');
          x += '<span><bdi>' + app.md(main, mainL === 'ar') + '</bdi>' + (other && other !== main ? '<small><bdi>' + esc(other) + '</bdi></small>' : '') + '</span>';
        });
        x += '</div>';
      }
      x += '</div><figure class="figure figure--icon">' + app.subjectIcon(s) + '</figure></div>' +
        '<div class="tip"><img src="' + app.pic('bulb') + '" alt=""><p>' + ut(W.letsGo) + '</p></div>';
      card.insertAdjacentHTML('beforeend', x);
    }
    function recap(card) {
      var stars = asked ? (firstTry / asked >= 0.8 ? 3 : firstTry / asked >= 0.5 ? 2 : 1) : 3;
      if (!recapSaved) {
        recapSaved = true;
        var key = s.id + '/' + L.id, rec = app.state.lessons[key] || {};
        var first = !rec.done;
        rec.done = true; rec.stars = Math.max(rec.stars || 0, stars); rec.at = Date.now();
        app.state.lessons[key] = rec; app.save();
        if (first) { earned += 20; app.addXP(20); }
      }
      var nxt = app.nextLesson(s, L.id);
      var lastOfUnit = !nxt || nxt.unit.id !== U.id;
      var x = '<div class="center"><div class="recap-stars">';
      for (var k = 0; k < 3; k++) x += '<img src="' + app.pic('star') + '" alt=""' + (k < stars ? '' : ' class="off"') + '>';
      x += '</div><h2>' + ut(W.wellDone) + '</h2><p class="slide__text">' + esc(app.fill(W.earned, { xp: earned })) + '</p></div>';
      if (L.recap && L.recap.length) {
        x += '<h3 class="mini">' + ut(W.remember) + '</h3><ul class="points"' + cattr + '>';
        L.recap.forEach(function (r) { x += '<li><span>' + md(r) + '</span></li>'; });
        x += '</ul>';
      }
      x += '<div class="row" style="justify-content:center;margin-top:20px">';
      x += '<a class="btn btn--ghost" href="subject.html?s=' + s.id + '#' + U.id + '">' + app.icon('map') + ut(W.toSubject) + '</a>';
      if (U.quiz && U.quiz.length && lastOfUnit) x += '<a class="btn ' + (nxt ? 'btn--ghost' : 'btn--sub') + '" href="quiz.html?s=' + s.id + '&u=' + U.id + '">' + app.icon('trophy') + ut(W.toQuiz) + '</a>';
      if (nxt) x += '<a class="btn btn--sub" href="lesson.html?s=' + s.id + '&l=' + nxt.lesson.id + '">' + ut(W.nextLesson) + app.icon('chevron-right', 'flip') + '</a>';
      x += '</div>';
      card.insertAdjacentHTML('beforeend', x);
    }

    /* ---------- helpers ---------- */
    function fb(box, ok, text, extra) {
      box.innerHTML = '<div class="fb ' + (ok ? 'good' : 'bad') + '">' + app.icon(ok ? 'circle-check' : 'circle-x') + '<div><b class="fbh">' +
        ut(ok ? UI.right : UI.wrong) + (ok ? '' : ' ' + ut(W.tryLeft)) + '</b>' + (text ? md(text) : '') + (extra || '') + '</div></div>';
    }
    function figure(src, cls) {
      return src ? '<figure class="figure ' + (cls || '') + '"><img src="' + esc(src) + '" alt="" loading="lazy"></figure>' : '';
    }
    function miniAudio(src) { return src ? '<audio controls preload="none" src="' + esc(src) + '" style="width:100%;margin:6px 0 12px"></audio>' : ''; }
    function checkBtn(label) { return h('div', { class: 'row check-row' }, '<button class="btn btn--sub" disabled>' + app.icon('check') + ut(label || UI.check) + '</button>'); }
    function say(text) {
      if (!window.speechSynthesis) return;
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text); u.lang = 'en-GB'; u.rate = 0.9;
      speechSynthesis.speak(u);
    }
    function sec(t) { var p = String(t || '0:00').split(':'); return p.length === 2 ? (+p[0]) * 60 + (+p[1]) : +p[0] || 0; }
    function clock(x) { x = Math.max(0, Math.floor(x || 0)); return Math.floor(x / 60) + ':' + (x % 60 < 10 ? '0' : '') + (x % 60); }

    /* tap-to-place board, also drag and drop with a mouse */
    function board(pool, targets, onChange) {
      var sel = null;
      function select(t) { if (sel) sel.classList.remove('sel'); sel = t; if (t) t.classList.add('sel'); }
      function place(t, dest) {
        if (!t || t.classList.contains('right')) return;
        if (dest.single) {
          var there = dest.box.querySelector('.tok');
          if (there && there !== t) { if (there.classList.contains('right')) return; pool.appendChild(there); }
        }
        dest.box.appendChild(t); select(null); onChange();
      }
      function hook(dest) {
        dest.el.addEventListener('click', function (e) {
          var t = e.target.closest('.tok');
          if (t && t !== sel && dest.el.contains(t)) { if (sel) place(sel, dest); else select(t); return; }
          if (sel) place(sel, dest);
        });
        dest.el.addEventListener('dragover', function (e) { e.preventDefault(); dest.el.classList.add('over'); });
        dest.el.addEventListener('dragleave', function () { dest.el.classList.remove('over'); });
        dest.el.addEventListener('drop', function (e) { e.preventDefault(); dest.el.classList.remove('over'); if (sel) place(sel, dest); });
      }
      targets.forEach(hook);
      hook({ el: pool, box: pool, single: false });
      pool.parentNode.addEventListener('dragstart', function (e) {
        var t = e.target.closest && e.target.closest('.tok');
        if (!t || t.classList.contains('right')) { e.preventDefault(); return; }
        select(t); t.classList.add('dragging');
        try { e.dataTransfer.setData('text/plain', 'x'); e.dataTransfer.effectAllowed = 'move'; } catch (err) { /* old browsers */ }
      });
      pool.parentNode.addEventListener('dragend', function (e) { var t = e.target.closest && e.target.closest('.tok'); if (t) t.classList.remove('dragging'); });
      return { select: select };
    }
    function tok(html, id) { var t = h('span', { class: 'tok', draggable: 'true', tabindex: '0', role: 'button', 'data-id': id }, html); t.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); t.click(); } }); return t; }

    /* ---------- slide renderers ---------- */
    var R = {};

    R.concept = function (sl, body) {
      var side = sl.image ? figure(sl.image) : sl.icon ? '<figure class="figure figure--icon"><img src="' + esc(sl.icon) + '" alt=""></figure>' : '';
      var x = '<div class="split' + (side ? '' : ' split--solo') + '"><div>';
      if (sl.points && sl.points.length) {
        x += '<ul class="points">';
        sl.points.forEach(function (p) { x += '<li><span>' + (p.h ? '<b class="ph">' + md(p.h) + '</b>' : '') + md(p.t) + '</span></li>'; });
        x += '</ul>';
      }
      if (sl.note) x += '<div class="note">' + md(sl.note) + '</div>';
      x += '</div>' + side + '</div>';
      body.innerHTML = x;
    };

    R.example = function (sl, body) {
      body.innerHTML = '<div class="problem">' + md(sl.problem) + '</div><ol class="steps"></ol><div class="ans"></div>';
      var ol = body.querySelector('.steps'), ans = body.querySelector('.ans'), k = 0;
      var row = h('div', { class: 'row' });
      var btn = h('button', { class: 'btn btn--sub' }, app.icon('chevron-down') + ut(W.nextStep));
      row.appendChild(btn); body.appendChild(row);
      function step() {
        if (k < sl.steps.length) {
          ol.appendChild(h('li', null, '<b>' + (k + 1) + '</b><span>' + md(sl.steps[k]) + '</span>')); k++;
          if (k === sl.steps.length) btn.innerHTML = app.icon('check') + ut(W.showAnswer);
        } else {
          ans.innerHTML = '<div class="answer">' + md(sl.answer) + '</div>'; row.remove();
        }
      }
      btn.onclick = step;
      step();
    };

    R.reveal = function (sl, body, ctx) {
      var grid = h('div', { class: 'reveal' }), open = 0;
      sl.cards.forEach(function (c) {
        var b = h('button', { class: 'rcard' }, (c.icon ? '<img src="' + esc(c.icon) + '" alt="">' : '') + '<b>' + md(c.h) + '</b><span class="q">' + app.icon('eye') + ut(W.tapCard) + '</span>');
        b.onclick = function () {
          if (b.classList.contains('open')) return;
          b.classList.add('open'); b.querySelector('.q').outerHTML = '<span>' + md(c.t) + '</span>';
          open++; if (open === sl.cards.length) ctx.complete();
        };
        grid.appendChild(b);
      });
      body.appendChild(grid);
    };

    R.cards = function (sl, body) {
      body.insertAdjacentHTML('beforeend', '<p class="muted" style="margin-top:0">' + ut(W.tapFlip) + '</p>');
      var grid = h('div', { class: 'flash' });
      sl.cards.forEach(function (c) {
        var back = typeof c.back === 'object' && c.back ? (en ? '<b>' + app.md(c.back.en, false) + '</b>' + (c.back.ar ? '<span dir="rtl" lang="ar">' + esc(c.back.ar) + '</span>' : '') : md(c.back)) : md(c.back);
        var fc = h('div', { class: 'fcard' }, '<div class="fcard__in"><div class="fcard__f">' + (c.image ? '<img src="' + esc(c.image) + '" alt="" loading="lazy">' : '') + '<b>' + md(c.front) + '</b></div>' +
          '<div class="fcard__b">' + back + (c.example ? '<i>' + md(c.example) + '</i>' : '') + '</div></div>');
        fc.querySelector('.fcard__in').addEventListener('click', function () { fc.classList.toggle('flipped'); });
        if (c.audio || en) {
          var sb = h('button', { class: 'say', title: 'Listen', 'aria-label': 'Listen' }, app.icon('volume-2'));
          sb.onclick = function (e) {
            e.stopPropagation();
            if (c.audio) { var a = new Audio(c.audio); a.play().catch(function () { say(app.t(c.front, 'en')); }); } else say(app.t(c.front, 'en'));
          };
          fc.appendChild(sb);
        }
        grid.appendChild(fc);
      });
      body.appendChild(grid);
    };

    R.video = function (sl, body, ctx) {
      var wrap = h('div', { class: 'vid' });
      var v = h('video', { controls: true, preload: 'metadata', playsinline: true, src: sl.src, poster: sl.poster || null });
      var cap = h('div', { class: 'cap', 'aria-live': 'off' });
      wrap.appendChild(v); wrap.appendChild(cap); body.appendChild(wrap);
      var chs = (sl.chapters || []).map(function (c) { return { at: sec(c.at), h: c.h }; });
      var tr = (sl.transcript || []).map(function (c) { return { at: sec(c.at), t: c.t }; });
      var chBox = null;
      if (chs.length) {
        chBox = h('div', { class: 'chapters' });
        chs.forEach(function (c) {
          var b = h('button', null, '<span>' + clock(c.at) + '</span>' + md(c.h));
          b.onclick = function () { v.currentTime = c.at; v.play(); };
          chBox.appendChild(b);
        });
        body.appendChild(chBox);
      }
      if (tr.length) {
        var d = h('details', { class: 'hint' }, '<summary>' + app.icon('captions') + ut(W.transcript) + '</summary>');
        var list = h('div', { class: 'transcript' });
        tr.forEach(function (c) { list.appendChild(h('p', null, '<b>' + clock(c.at) + '</b>' + md(c.t))); });
        d.appendChild(list); body.appendChild(d);
      }
      v.addEventListener('timeupdate', function () {
        var t = v.currentTime, k;
        if (tr.length) {
          for (k = tr.length - 1; k >= 0 && tr[k].at > t; k--);
          var line = k >= 0 ? md(tr[k].t) : '';
          if (cap._l !== line) { cap._l = line; cap.innerHTML = line; }
        }
        if (chBox) {
          for (k = chs.length - 1; k >= 0 && chs[k].at > t; k--);
          [].forEach.call(chBox.children, function (b, j) { b.classList.toggle('on', j === k); });
        }
      });
      v.addEventListener('ended', function () { ctx.bonus(10); });
    };

    R.audio = function (sl, body) {
      var a = h('audio', { preload: 'metadata', src: sl.src });
      var box = h('div', { class: 'audiobox' });
      box.innerHTML = (sl.image ? '<img src="' + esc(sl.image) + '" alt="">' : '') + '<div class="row" style="flex-wrap:nowrap;gap:16px;width:100%"><button class="playbtn" aria-label="Play">' + app.icon('play') +
        '</button><div class="track" style="flex:1"><div class="bar"><i style="width:0%"></i></div><small>0:00</small></div></div>';
      body.appendChild(box); body.appendChild(a);
      var pb = box.querySelector('.playbtn'), bar = box.querySelector('.bar'), fill = bar.firstChild, tm = box.querySelector('small');
      pb.onclick = function () { if (a.paused) a.play(); else a.pause(); };
      a.addEventListener('play', function () { pb.innerHTML = app.icon('pause'); });
      a.addEventListener('pause', function () { pb.innerHTML = app.icon('play'); });
      a.addEventListener('timeupdate', function () { fill.style.width = (a.duration ? a.currentTime * 100 / a.duration : 0) + '%'; tm.textContent = clock(a.currentTime) + ' / ' + clock(a.duration); });
      a.addEventListener('loadedmetadata', function () { tm.textContent = '0:00 / ' + clock(a.duration); });
      bar.onclick = function (e) {
        var r = bar.getBoundingClientRect(), p = (e.clientX - r.left) / r.width;
        if (getComputedStyle(bar).direction === 'rtl') p = 1 - p;
        if (a.duration) a.currentTime = p * a.duration;
      };
      if (sl.listenFor && sl.listenFor.length) {
        var lf = '<h3 class="mini">' + ut(W.listenFor) + '</h3><ul class="listen">';
        sl.listenFor.forEach(function (x) { lf += '<li>' + md(x) + '</li>'; });
        body.insertAdjacentHTML('beforeend', lf + '</ul>');
      }
      if (sl.transcript && sl.transcript.length) {
        var d = h('details', { class: 'hint' }, '<summary>' + app.icon('file-text') + ut(W.transcript) + '</summary>');
        var list = h('div', { class: 'transcript' });
        sl.transcript.forEach(function (c) { list.appendChild(h('p', null, (c.who ? '<b>' + md(c.who) + ':</b>' : '') + md(c.t))); });
        d.appendChild(list); body.appendChild(d);
        a.addEventListener('ended', function () { d.open = true; });
      }
    };

    function choice(sl, body, ctx) {
      var tries = 0, fbx = h('div');
      if (sl.question) body.insertAdjacentHTML('beforeend', '<div class="q">' + md(sl.question) + '</div>');
      var box = h('div', { class: 'opts' });
      sl.options.forEach(function (o, k) {
        var b = h('button', { class: 'opt' }, '<span class="k">' + 'ABCD'[k] + '</span><span>' + md(o) + '</span>');
        b.onclick = function () {
          if (k === sl.answer) {
            b.classList.add('right');
            box.querySelectorAll('.opt').forEach(function (x) { x.disabled = true; });
            fb(fbx, true, sl.explain); ctx.solved(tries);
          } else {
            tries++; b.classList.remove('wrong'); void b.offsetWidth; b.classList.add('wrong'); b.disabled = true;
            fb(fbx, false, sl.explain);
          }
        };
        box.appendChild(b);
      });
      body.appendChild(box); body.appendChild(fbx);
    }

    R.mcq = function (sl, body, ctx) {
      if (sl.image) body.insertAdjacentHTML('beforeend', figure(sl.image, '') .replace('<figure class="figure ', '<figure style="max-width:520px;margin:0 auto 14px" class="figure '));
      if (sl.audio) body.insertAdjacentHTML('beforeend', miniAudio(sl.audio));
      choice(sl, body, ctx);
    };

    R.spot = function (sl, body, ctx) {
      if (sl.audio) body.insertAdjacentHTML('beforeend', miniAudio(sl.audio));
      if (sl.passage) body.insertAdjacentHTML('beforeend', '<div class="passage">' + md(sl.passage) + '</div>');
      choice(sl, body, ctx);
    };

    R.input = function (sl, body, ctx) {
      var tries = 0, fbx = h('div');
      body.insertAdjacentHTML('beforeend', '<div class="q">' + md(sl.question) + '</div>');
      var f = h('form', { class: 'inp' }, '<input autocomplete="off" inputmode="text" aria-label="' + esc(app.t(UI.typeHere)) + '" placeholder="' + esc(app.t(UI.typeHere)) + '">' +
        (sl.unit ? '<span class="unit">' + md(sl.unit) + '</span>' : '') + '<button class="btn btn--sub">' + app.icon('check') + ut(UI.check) + '</button>');
      body.appendChild(f); body.appendChild(fbx);
      if (sl.hint && typeof sl.hint === 'string') { /* plain hint string: shown under the box */ body.insertAdjacentHTML('beforeend', '<p class="muted">' + md(sl.hint) + '</p>'); }
      var inp = f.querySelector('input');
      inp.addEventListener('input', function () { inp.classList.remove('wrong'); });
      f.onsubmit = function (e) {
        e.preventDefault();
        if (!inp.value.trim()) return;
        if (app.same(inp.value, sl.answer, sl.accept)) {
          inp.classList.remove('wrong'); inp.classList.add('right'); inp.disabled = true; f.querySelector('button').disabled = true;
          fb(fbx, true, sl.explain); ctx.solved(tries);
        } else {
          tries++; inp.classList.remove('wrong'); void inp.offsetWidth; inp.classList.add('wrong');
          fb(fbx, false, sl.explain, tries >= 2 ? '<br>' + ut(UI.answerWas) + ' <b>' + app.md(sl.answer, false) + '</b>' : '');
        }
      };
    };

    R.truefalse = function (sl, body, ctx) {
      var tries = 0, left = sl.statements.length, list = h('div', { class: 'tf' });
      sl.statements.forEach(function (st) {
        var row = h('div', { class: 'tf__row' }, '<span>' + md(st.s) + '</span>');
        var btns = h('div', { class: 'row' }), note = h('small');
        [true, false].forEach(function (v) {
          var b = h('button', { class: 'tfb' }, ut(v ? UI.trueL : UI.falseL));
          b.onclick = function () {
            if (v === st.answer) {
              b.classList.add('right'); row.classList.add('right');
              btns.querySelectorAll('button').forEach(function (x) { x.disabled = true; });
              note.innerHTML = st.explain ? md(st.explain) : '';
              left--; if (!left) ctx.solved(tries);
            } else {
              tries++; b.classList.remove('wrong'); void b.offsetWidth; b.classList.add('wrong'); b.disabled = true;
              note.innerHTML = st.explain ? md(st.explain) : '';
            }
          };
          btns.appendChild(b);
        });
        row.appendChild(btns); row.appendChild(note); list.appendChild(row);
      });
      body.appendChild(list);
    };

    R.match = function (sl, body, ctx) {
      var tries = 0, fbx = h('div');
      var pool = h('div', { class: 'pool', 'data-empty': app.t(W.poolEmpty) });
      body.insertAdjacentHTML('beforeend', '<p class="muted" style="margin-top:0">' + ut(W.pool) + '</p>');
      body.appendChild(pool);
      var grid = h('div', { class: 'pairs' }), targets = [];
      sl.pairs.forEach(function (p, k) {
        var row = h('div', { class: 'pair' }, '<div class="pair__a">' + md(p.a) + '</div>');
        var slot = h('div', { class: 'slot', 'data-k': k });
        row.appendChild(slot); grid.appendChild(row);
        targets.push({ el: slot, box: slot, single: true, k: k });
      });
      body.appendChild(grid);
      var ids = sl.pairs.map(function (p, k) { return k; });
      var order = app.shuffle(ids);
      if (order.length > 1 && order.every(function (v, j) { return v === j; })) order.push(order.shift());
      order.forEach(function (k) { pool.appendChild(tok(md(sl.pairs[k].b), k)); });
      var cb = checkBtn(); body.appendChild(cb); body.appendChild(fbx);
      var btn = cb.querySelector('button');
      board(pool, targets, function () { btn.disabled = !!pool.querySelector('.tok'); fbx.innerHTML = ''; });
      btn.onclick = function () {
        var bad = 0;
        targets.forEach(function (t) {
          var x = t.box.querySelector('.tok'); if (!x || x.classList.contains('right')) return;
          if (+x.getAttribute('data-id') === t.k) { x.classList.add('right'); x.draggable = false; t.el.classList.add('right'); }
          else { bad++; x.classList.add('wrong'); setTimeout(function () { x.classList.remove('wrong'); pool.appendChild(x); }, 450); }
        });
        if (!bad) { fb(fbx, true, sl.explain); btn.disabled = true; ctx.solved(tries); }
        else { tries++; btn.disabled = true; fb(fbx, false, sl.explain); }
      };
    };

    R.sort = function (sl, body, ctx) {
      var tries = 0, fbx = h('div');
      var pool = h('div', { class: 'pool', 'data-empty': app.t(W.poolEmpty) });
      body.insertAdjacentHTML('beforeend', '<p class="muted" style="margin-top:0">' + ut(W.pool) + '</p>');
      body.appendChild(pool);
      var bins = h('div', { class: 'bins' }), targets = [];
      sl.groups.forEach(function (g, k) {
        var bin = h('div', { class: 'bin' }, '<h4>' + md(g) + '</h4>');
        var inner = h('div', { class: 'bin__in' });
        bin.appendChild(inner); bins.appendChild(bin);
        targets.push({ el: bin, box: inner, single: false, k: k });
      });
      body.appendChild(bins);
      app.shuffle(sl.items.map(function (it, k) { return k; })).forEach(function (k) { pool.appendChild(tok(md(sl.items[k].t), k)); });
      var cb = checkBtn(); body.appendChild(cb); body.appendChild(fbx);
      var btn = cb.querySelector('button');
      board(pool, targets, function () { btn.disabled = !!pool.querySelector('.tok'); fbx.innerHTML = ''; });
      btn.onclick = function () {
        var bad = 0;
        targets.forEach(function (t) {
          t.box.querySelectorAll('.tok:not(.right)').forEach(function (x) {
            if (sl.items[+x.getAttribute('data-id')].g === t.k) { x.classList.add('right'); x.draggable = false; }
            else { bad++; x.classList.add('wrong'); setTimeout(function () { x.classList.remove('wrong'); pool.appendChild(x); }, 450); }
          });
        });
        if (!bad) { fb(fbx, true, sl.explain); btn.disabled = true; ctx.solved(tries); }
        else { tries++; btn.disabled = true; fb(fbx, false, sl.explain); }
      };
    };

    R.order = function (sl, body, ctx) {
      var tries = 0, fbx = h('div'), finished = false;
      var ol = h('ol', { class: 'olist' });
      var ord = app.shuffle(sl.items.map(function (x, k) { return k; }));
      if (ord.length > 1 && ord.every(function (v, j) { return v === j; })) ord.reverse();
      function draw() {
        ol.innerHTML = '';
        ord.forEach(function (k, j) {
          var li = h('li', { class: 'oitem', draggable: finished ? null : 'true', 'data-j': j },
            '<span class="n">' + (j + 1) + '</span><span>' + md(sl.items[k]) + '</span>');
          if (!finished) {
            var ctr = h('span', { class: 'row' });
            var up = h('button', { class: 'mv', title: app.t(W.up), 'aria-label': app.t(W.up) }, app.icon('arrow-up'));
            var dn = h('button', { class: 'mv', title: app.t(W.down), 'aria-label': app.t(W.down) }, app.icon('arrow-down'));
            up.disabled = j === 0; dn.disabled = j === ord.length - 1;
            up.onclick = function () { swap(j, j - 1); }; dn.onclick = function () { swap(j, j + 1); };
            ctr.appendChild(up); ctr.appendChild(dn); li.appendChild(ctr);
            li.addEventListener('dragstart', function (e) { ol._from = j; try { e.dataTransfer.setData('text/plain', 'x'); } catch (err) { /* */ } });
            li.addEventListener('dragover', function (e) { e.preventDefault(); });
            li.addEventListener('drop', function (e) { e.preventDefault(); if (ol._from != null && ol._from !== j) { var m = ord.splice(ol._from, 1)[0]; ord.splice(j, 0, m); ol._from = null; fbx.innerHTML = ''; draw(); } });
          } else li.classList.add('right');
          ol.appendChild(li);
        });
      }
      function swap(a, b) { var t = ord[a]; ord[a] = ord[b]; ord[b] = t; fbx.innerHTML = ''; draw(); }
      draw();
      body.appendChild(ol);
      var cb = checkBtn(); body.appendChild(cb); body.appendChild(fbx);
      var btn = cb.querySelector('button'); btn.disabled = false;
      btn.onclick = function () {
        var ok = ord.every(function (k, j) { return k === j; });
        if (ok) { finished = true; draw(); btn.disabled = true; fb(fbx, true, sl.explain); ctx.solved(tries); }
        else {
          tries++;
          [].forEach.call(ol.children, function (li, j) { li.classList.add(ord[j] === j ? 'right' : 'wrong'); });
          fb(fbx, false, sl.explain);
        }
      };
    };

    R.blanks = function (sl, body, ctx) {
      var tries = 0, fbx = h('div'), gaps = [], bank = sl.bank && sl.bank.length ? sl.bank : null, active = null;
      var sent = h('div', { class: 'sentence' });
      String(app.t(sl.sentence)).split('\n').forEach(function (line, li) {
        var p = h('div');
        var parts = line.split(/(\[\[[^\]]+\]\])/);
        parts.forEach(function (part) {
          var m = /^\[\[([^\]]+)\]\]$/.exec(part);
          if (!m) { if (part) p.insertAdjacentHTML('beforeend', app.md(part, rtl)); return; }
          var alts = m[1].split('|');
          var g;
          if (bank) { g = h('button', { class: 'gap', type: 'button' }, '&nbsp;'); g.onclick = function () { gapClick(g); }; }
          else { g = h('input', { class: 'gap', autocomplete: 'off', 'aria-label': app.t(UI.typeHere) }); g.addEventListener('input', update); }
          g._alts = alts; g._val = ''; gaps.push(g); p.appendChild(g);
        });
        sent.appendChild(p);
      });
      body.appendChild(sent);
      var pool = null;
      if (bank) {
        pool = h('div', { class: 'pool', 'data-empty': '', style: 'margin-top:14px' });
        bank.forEach(function (w, k) {
          var t = tok(app.md(w, false), k); t.draggable = false;
          t.onclick = function () { if (!active) active = gaps.filter(function (g) { return !g._val; })[0]; if (active) fillGap(active, t); };
          pool.appendChild(t);
        });
        body.appendChild(pool);
        setActive(gaps[0]);
      }
      function setActive(g) { gaps.forEach(function (x) { x.classList.toggle('act', x === g); }); active = g || null; }
      function fillGap(g, t) {
        if (g._tok) g._tok.hidden = false;
        g._val = app.t(bank[+t.getAttribute('data-id')]); g._tok = t; t.hidden = true;
        g.innerHTML = app.md(g._val, false); g.classList.remove('wrong');
        setActive(gaps.filter(function (x) { return !x._val; })[0]);
        update();
      }
      function gapClick(g) {
        if (g.classList.contains('right')) return;
        if (g._val) { g._tok.hidden = false; g._tok = null; g._val = ''; g.innerHTML = '&nbsp;'; update(); }
        setActive(g);
      }
      var cb = checkBtn(); body.appendChild(cb); body.appendChild(fbx);
      var btn = cb.querySelector('button');
      function val(g) { return bank ? g._val : g.value; }
      function update() { btn.disabled = gaps.some(function (g) { return !String(val(g)).trim(); }); fbx.innerHTML = ''; }
      btn.onclick = function () {
        var bad = 0;
        gaps.forEach(function (g) {
          if (g.classList.contains('right')) return;
          if (app.same(val(g), g._alts[0], g._alts.slice(1))) { g.classList.add('right'); g.classList.remove('act', 'wrong'); if (!bank) g.readOnly = true; }
          else {
            bad++; g.classList.remove('wrong'); void g.offsetWidth; g.classList.add('wrong');
            if (bank) { (function (gg) { setTimeout(function () { if (gg._tok) gg._tok.hidden = false; gg._tok = null; gg._val = ''; gg.innerHTML = '&nbsp;'; gg.classList.remove('wrong'); update(); setActive(gaps.filter(function (x) { return !x._val; })[0]); }, 500); })(g); }
          }
        });
        if (!bad) { fb(fbx, true, sl.explain); btn.disabled = true; ctx.solved(tries); }
        else {
          tries++;
          var reveal = tries >= 2 ? '<br>' + ut(UI.answerWas) + ' ' + gaps.map(function (g) { return '<b>' + esc(g._alts[0]) + '</b>'; }).join(' · ') : '';
          fb(fbx, false, sl.explain, reveal); if (bank) btn.disabled = true;
        }
      };
    };

    R.numberline = function (sl, body, ctx) {
      var tries = 0, fbx = h('div'), val = null;
      body.insertAdjacentHTML('beforeend', '<div class="q">' + md(sl.question) + '</div><p class="muted" style="margin-top:-6px">' + ut(W.tapLine) + '</p>');
      var min = +sl.min, max = +sl.max, step = +sl.step || 1, Wd = 820, pad = 40, y = 70;
      var n = Math.round((max - min) / step);
      function X(v) { return pad + (v - min) / (max - min) * (Wd - 2 * pad); }
      function isInt(v) { return Math.abs(v - Math.round(v)) < 1e-9; }
      function lab(v) { return String(Math.round(v * 1000) / 1000).replace('-', '−'); }
      var svg = '<svg class="nl" viewBox="0 0 ' + Wd + ' 130" role="img" aria-label="' + esc(app.t(sl.question)) + '">';
      svg += '<line class="axis" x1="' + (pad - 26) + '" x2="' + (Wd - pad + 26) + '" y1="' + y + '" y2="' + y + '"/>';
      svg += '<path class="axis" fill="none" d="M' + (pad - 18) + ' ' + (y - 7) + ' L' + (pad - 28) + ' ' + y + ' L' + (pad - 18) + ' ' + (y + 7) + 'M' + (Wd - pad + 18) + ' ' + (y - 7) + ' L' + (Wd - pad + 28) + ' ' + y + ' L' + (Wd - pad + 18) + ' ' + (y + 7) + '"/>';
      var labelAll = step >= 1 && n <= 24;
      for (var k = 0; k <= n; k++) {
        var v = min + k * step, major = isInt(v), x = X(v);
        svg += '<line class="tick' + (major ? ' major' : '') + '" x1="' + x + '" x2="' + x + '" y1="' + (y - (major ? 12 : 7)) + '" y2="' + (y + (major ? 12 : 7)) + '"/>';
        if ((major && (labelAll || n <= 40)) || (!major && labelAll)) svg += '<text x="' + x + '" y="' + (y + 34) + '" text-anchor="middle" font-size="18">' + lab(v) + '</text>';
      }
      (sl.show || []).forEach(function (p) {
        svg += '<circle class="given" cx="' + X(+p.at) + '" cy="' + y + '" r="8"/>' + (p.label ? '<text class="gl" x="' + X(+p.at) + '" y="' + (y - 20) + '" text-anchor="middle" font-size="20">' + esc(app.t(p.label)) + '</text>' : '');
      });
      svg += '<circle class="ghost" r="12" cy="' + y + '" cx="-50"/><circle class="pt" r="12" cy="' + y + '" cx="-50"/></svg>';
      var holder = h('div', { dir: 'ltr' }, svg);
      body.appendChild(holder);
      var el = holder.querySelector('svg'), pt = el.querySelector('.pt'), ghost = el.querySelector('.ghost');
      function snap(v) { v = min + Math.round((v - min) / step) * step; return Math.max(min, Math.min(max, Math.round(v * 1e6) / 1e6)); }
      function fromEvent(e) {
        var r = el.getBoundingClientRect(), sx = (e.clientX - r.left) * Wd / r.width;
        return snap(min + (sx - pad) / (Wd - 2 * pad) * (max - min));
      }
      function set(v) { val = v; pt.setAttribute('cx', X(v)); pt.classList.remove('wrong'); btn.disabled = false; fbx.innerHTML = ''; }
      var locked = false;
      el.addEventListener('pointermove', function (e) { if (!locked) ghost.setAttribute('cx', X(fromEvent(e))); });
      el.addEventListener('pointerleave', function () { ghost.setAttribute('cx', -50); });
      el.addEventListener('pointerdown', function (e) { if (!locked) set(fromEvent(e)); });
      var keys = h('div', { class: 'row', dir: 'ltr', style: 'justify-content:center;margin-top:6px' });
      var lb = h('button', { class: 'mv', title: app.t(W.left), 'aria-label': app.t(W.left) }, app.icon('chevron-left'));
      var rb = h('button', { class: 'mv', title: app.t(W.right), 'aria-label': app.t(W.right) }, app.icon('chevron-right'));
      lb.onclick = function () { if (!locked) set(snap((val == null ? (min + max) / 2 : val) - step)); };
      rb.onclick = function () { if (!locked) set(snap((val == null ? (min + max) / 2 : val) + step)); };
      keys.appendChild(lb); keys.appendChild(rb); body.appendChild(keys);
      var cb = checkBtn(); body.appendChild(cb); body.appendChild(fbx);
      var btn = cb.querySelector('button');
      btn.onclick = function () {
        if (val == null) return;
        if (Math.abs(val - +sl.answer) < step / 2) {
          locked = true; pt.classList.add('right'); btn.disabled = true; ghost.setAttribute('cx', -50);
          fb(fbx, true, sl.explain); ctx.solved(tries);
        } else {
          tries++; pt.classList.add('wrong'); btn.disabled = true;
          fb(fbx, false, sl.explain, tries >= 2 ? '<br>' + ut(UI.answerWas) + ' <b>' + lab(+sl.answer) + '</b>' : '');
        }
      };
    };

    /* ---------- chart ---------- */
    function niceStep(range, count) {
      var raw = range / Math.max(1, count), mag = Math.pow(10, Math.floor(Math.log10(raw || 1))), r = raw / mag;
      return (r <= 1 ? 1 : r <= 2 ? 2 : r <= 2.5 ? 2.5 : r <= 5 ? 5 : 10) * mag;
    }
    function median(a) { var n = a.length, m = Math.floor(n / 2); return n % 2 ? a[m] : (a[m - 1] + a[m]) / 2; }
    function fiveNum(data) {
      var a = data.slice().sort(function (x, y) { return x - y; }), n = a.length, m = Math.floor(n / 2);
      var lo = a.slice(0, m), hi = a.slice(n % 2 ? m + 1 : m);
      return { min: a[0], q1: median(lo.length ? lo : a), med: median(a), q3: median(hi.length ? hi : a), max: a[n - 1] };
    }
    app.fiveNum = fiveNum;
    function fmt(v) { return String(Math.round(v * 100) / 100); }

    R.chart = function (sl, body) {
      var Wd = 720, H = 320, ml = 52, mr = 18, mt = 22, mb = 52, kind = sl.kind;
      var wrap = h('div', { class: 'chart-wrap', dir: 'ltr' });
      var tip = h('div', { class: 'ctip', hidden: true });
      var svg = '';
      var pw = Wd - ml - mr, ph = H - mt - mb;
      if (kind === 'bar' || kind === 'histogram' || kind === 'line') {
        var labels = (sl.labels || []).map(function (x) { return app.t(x); }), vals = (sl.values || []).map(Number);
        var maxV = Math.max.apply(null, vals.concat([0])), stp = niceStep(maxV, 5), top = Math.ceil(maxV / stp) * stp || stp;
        for (var g = 0; g <= top + 1e-9; g += stp) {
          var gy = mt + ph - g / top * ph;
          svg += '<line class="' + (g === 0 ? 'base' : 'grid') + '" x1="' + ml + '" x2="' + (Wd - mr) + '" y1="' + gy + '" y2="' + gy + '"/><text x="' + (ml - 8) + '" y="' + (gy + 4) + '" text-anchor="end">' + fmt(g) + '</text>';
        }
        var band = pw / vals.length;
        if (kind === 'line') {
          var pts = vals.map(function (v, k) { return [ml + band * (k + 0.5), mt + ph - v / top * ph]; });
          svg += '<polyline class="line" points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '"/>';
          pts.forEach(function (p, k) { svg += '<circle class="mark dotm" data-tip="' + esc(labels[k] + ': ' + fmt(vals[k])) + '" cx="' + p[0] + '" cy="' + p[1] + '" r="6"/>'; });
        } else {
          vals.forEach(function (v, k) {
            var bw = kind === 'histogram' ? band - 2 : Math.min(band * 0.6, 64), x = ml + band * k + (band - bw) / 2, y = mt + ph - v / top * ph, hh = mt + ph - y, r = Math.min(4, hh, bw / 2);
            var d = 'M' + x + ' ' + (mt + ph) + 'V' + (y + r) + 'Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + 'H' + (x + bw - r) + 'Q' + (x + bw) + ' ' + y + ' ' + (x + bw) + ' ' + (y + r) + 'V' + (mt + ph) + 'Z';
            svg += '<rect x="' + (ml + band * k) + '" y="' + mt + '" width="' + band + '" height="' + ph + '" fill="transparent" data-for="' + k + '"/>';
            svg += '<path class="mark" data-k="' + k + '" data-tip="' + esc(labels[k] + ': ' + fmt(v)) + '" d="' + d + '"/>';
          });
        }
        labels.forEach(function (l, k) { svg += '<text class="lbl" x="' + (ml + band * (k + 0.5)) + '" y="' + (mt + ph + 22) + '" text-anchor="middle">' + esc(l) + '</text>'; });
      } else if (kind === 'dot' || kind === 'box') {
        var data = (sl.data || []).map(Number), lo = Math.min.apply(null, data), hi = Math.max.apply(null, data);
        var st2 = niceStep(hi - lo || 1, 10), a0 = Math.floor(lo / st2) * st2, a1 = Math.ceil(hi / st2) * st2;
        if (a1 === a0) a1 = a0 + st2;
        var X = function (v) { return ml + (v - a0) / (a1 - a0) * pw; };
        var axisY = H - mb;
        svg += '<line class="base" x1="' + ml + '" x2="' + (Wd - mr) + '" y1="' + axisY + '" y2="' + axisY + '"/>';
        for (var t = a0; t <= a1 + 1e-9; t += st2) svg += '<line class="grid" x1="' + X(t) + '" x2="' + X(t) + '" y1="' + axisY + '" y2="' + (axisY + 6) + '"/><text x="' + X(t) + '" y="' + (axisY + 24) + '" text-anchor="middle">' + fmt(t) + '</text>';
        if (kind === 'dot') {
          var cnt = {}, maxC = 1;
          data.forEach(function (v) { cnt[v] = (cnt[v] || 0) + 1; maxC = Math.max(maxC, cnt[v]); });
          var rr = Math.max(4, Math.min(9, (ph - 10) / maxC / 2 - 1)), seen = {};
          data.slice().sort(function (p, q) { return p - q; }).forEach(function (v) {
            seen[v] = (seen[v] || 0) + 1;
            svg += '<circle class="mark dotm" data-tip="' + esc(fmt(v) + ' × ' + cnt[v]) + '" cx="' + X(v) + '" cy="' + (axisY - rr - 3 - (seen[v] - 1) * (2 * rr + 2)) + '" r="' + rr + '"/>';
          });
        } else {
          var f5 = fiveNum(data), cy = mt + ph / 2, bh = Math.min(90, ph * 0.5);
          svg += '<line class="whisk" x1="' + X(f5.min) + '" x2="' + X(f5.q1) + '" y1="' + cy + '" y2="' + cy + '"/><line class="whisk" x1="' + X(f5.q3) + '" x2="' + X(f5.max) + '" y1="' + cy + '" y2="' + cy + '"/>';
          svg += '<line class="whisk" x1="' + X(f5.min) + '" x2="' + X(f5.min) + '" y1="' + (cy - bh / 4) + '" y2="' + (cy + bh / 4) + '"/><line class="whisk" x1="' + X(f5.max) + '" x2="' + X(f5.max) + '" y1="' + (cy - bh / 4) + '" y2="' + (cy + bh / 4) + '"/>';
          svg += '<rect class="box mark" data-tip="Q1 ' + fmt(f5.q1) + ' · Q3 ' + fmt(f5.q3) + '" x="' + X(f5.q1) + '" y="' + (cy - bh / 2) + '" width="' + Math.max(1, X(f5.q3) - X(f5.q1)) + '" height="' + bh + '" rx="4"/>';
          svg += '<line class="med" x1="' + X(f5.med) + '" x2="' + X(f5.med) + '" y1="' + (cy - bh / 2) + '" y2="' + (cy + bh / 2) + '"/>';
          wrap._five = f5;
        }
      }
      wrap.innerHTML = '<svg class="chart" viewBox="0 0 ' + Wd + ' ' + H + '" role="img" aria-label="' + esc(app.t(sl.title)) + '">' + svg + '</svg>';
      wrap.appendChild(tip);
      body.appendChild(wrap);
      if (sl.axis) body.insertAdjacentHTML('beforeend', '<div class="axis-t">' + md(sl.axis) + '</div>');
      if (wrap._five) {
        var f = wrap._five, five = '<div class="five">';
        [['min', W.min], ['q1', W.q1], ['med', W.med], ['q3', W.q3], ['max', W.max]].forEach(function (p) { five += '<div><b>' + fmt(f[p[0]]) + '</b>' + ut(p[1]) + '</div>'; });
        body.insertAdjacentHTML('beforeend', five + '</div>');
      }
      if (sl.note) body.insertAdjacentHTML('beforeend', '<div class="note">' + md(sl.note) + '</div>');
      var svgEl = wrap.querySelector('svg');
      function show(e, target) {
        var m = target.closest('[data-tip]') || (target.getAttribute('data-for') != null && svgEl.querySelector('[data-k="' + target.getAttribute('data-for') + '"]'));
        svgEl.querySelectorAll('.hl').forEach(function (x) { x.classList.remove('hl'); });
        if (!m) { tip.hidden = true; return; }
        m.classList.add('hl');
        var r = wrap.getBoundingClientRect(), b = m.getBoundingClientRect();
        tip.textContent = m.getAttribute('data-tip'); tip.hidden = false;
        tip.style.left = (b.left + b.width / 2 - r.left) + 'px'; tip.style.top = (b.top - r.top) + 'px';
      }
      svgEl.addEventListener('pointermove', function (e) { show(e, e.target); });
      svgEl.addEventListener('pointerdown', function (e) { show(e, e.target); });
      svgEl.addEventListener('pointerleave', function () { tip.hidden = true; svgEl.querySelectorAll('.hl').forEach(function (x) { x.classList.remove('hl'); }); });
    };

    R.diagram = function (sl, body) {
      var box = h('div', { class: 'dia' });
      var pic = h('div', { class: 'dia__pic' }, '<img src="' + esc(sl.image) + '" alt="">');
      var info = h('div', { class: 'dia__info' }, '<p class="muted">' + ut(W.tapNumber) + '</p>');
      sl.spots.forEach(function (sp, k) {
        var b = h('button', { class: 'hot', style: 'left:' + sp.x + '%;top:' + sp.y + '%', 'aria-label': app.t(sp.h) }, String(k + 1));
        b.onclick = function () {
          pic.querySelectorAll('.hot').forEach(function (x) { x.classList.remove('on'); });
          b.classList.add('on', 'seen');
          info.innerHTML = '<h4>' + (k + 1) + '. ' + md(sp.h) + '</h4><p>' + md(sp.t) + '</p>';
        };
        pic.appendChild(b);
      });
      box.appendChild(pic); box.appendChild(info); body.appendChild(box);
    };

    R.table = function (sl, body) {
      var x = '<div class="tbl-wrap"><table class="tbl"><thead><tr>';
      sl.head.forEach(function (c) { x += '<th scope="col">' + md(c) + '</th>'; });
      x += '</tr></thead><tbody>';
      sl.rows.forEach(function (r) {
        x += '<tr>';
        r.forEach(function (c, k) { x += k === 0 ? '<th scope="row">' + md(c) + '</th>' : '<td>' + md(c) + '</td>'; });
        x += '</tr>';
      });
      x += '</tbody></table></div>' + (sl.note ? '<div class="note">' + md(sl.note) + '</div>' : '');
      body.innerHTML = x;
    };

    R.speak = function (sl, body, ctx) {
      body.insertAdjacentHTML('beforeend', '<div class="q">' + md(sl.prompt) + '</div>');
      var split = h('div', { class: 'split' }), left = h('div'), right = h('div');
      split.appendChild(left); split.appendChild(right); body.appendChild(split);
      var rec = h('div', { class: 'rec' });
      var limit = +sl.seconds || 30;
      rec.innerHTML = '<button class="recbtn" aria-label="' + esc(app.t(W.record)) + '">' + app.icon('mic') + '</button><div class="rec__time">0:00 / ' + clock(limit) + '</div><div class="muted center" id="rs" dir="' + (app.lang === 'ar' ? 'rtl' : 'ltr') + '">' +
        ut(W.record) + '</div><div class="play"></div><small class="muted center">' + app.icon('lock') + ' ' + ut(W.private) + '</small>';
      left.appendChild(rec);
      if (sl.checklist && sl.checklist.length) {
        var cl = '<h3 class="mini">' + ut(W.checklistH) + '</h3><ul class="checklist">';
        sl.checklist.forEach(function (c) { cl += '<li><label><input type="checkbox"> <span>' + md(c) + '</span></label></li>'; });
        right.insertAdjacentHTML('beforeend', cl + '</ul>');
      }
      if (sl.audio) right.insertAdjacentHTML('beforeend', '<h3 class="mini">' + ut(W.model) + '</h3>' + miniAudio(sl.audio));
      if (sl.model) right.insertAdjacentHTML('beforeend', '<details class="hint"><summary>' + app.icon('eye') + ut(W.modelText) + '</summary><div class="model">' + md(sl.model) + '</div></details>');
      var btn = rec.querySelector('.recbtn'), tm = rec.querySelector('.rec__time'), rs = rec.querySelector('#rs'), play = rec.querySelector('.play');
      var mr = null, chunks = [], timer = null, t0 = 0, stream = null, url = null;
      function stopAll() { if (mr && mr.state === 'recording') mr.stop(); if (stream) stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; clearInterval(timer); btn.classList.remove('on'); }
      ctx.el._leave = stopAll;
      function noMic() {
        rs.textContent = app.t(W.noMic); btn.disabled = true;
        var b = h('button', { class: 'btn btn--good' }, app.icon('check') + ut(W.saidIt));
        b.onclick = function () { ctx.bonus(10); b.disabled = true; };
        play.appendChild(b);
      }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) { noMic(); return; }
      btn.onclick = function () {
        if (mr && mr.state === 'recording') { stopAll(); return; }
        navigator.mediaDevices.getUserMedia({ audio: true }).then(function (st) {
          stream = st; chunks = []; mr = new MediaRecorder(st);
          mr.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
          mr.onstop = function () {
            if (url) URL.revokeObjectURL(url);
            url = URL.createObjectURL(new Blob(chunks, { type: mr.mimeType || 'audio/webm' }));
            play.innerHTML = '<audio controls src="' + url + '" style="width:100%"></audio>';
            rs.textContent = app.t(W.again); btn.innerHTML = app.icon('rotate-ccw');
            ctx.bonus(10);
          };
          mr.start(); t0 = Date.now(); btn.classList.add('on'); btn.innerHTML = app.icon('square'); rs.textContent = app.t(W.stop);
          timer = setInterval(function () {
            var x = (Date.now() - t0) / 1000; tm.textContent = clock(x) + ' / ' + clock(limit);
            if (x >= limit) stopAll();
          }, 250);
        }).catch(noMic);
      };
    };

    go(0);
  };
})();
