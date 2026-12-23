/* Alfaheem · Grade 6, first term — shared code and the home, subject, quiz and credits pages.
   Plain browser JavaScript; works from file:// with no server. */
(function () {
  'use strict';

  var STORE = 'g6-term1-v1';
  var PREFS = 'g6-prefs';

  /* ---------------- interface words ---------------- */
  var UI = {
    appName: { en: 'Alfaheem', ar: 'الفهيم' },
    term: { en: 'Grade 6 primary · First term', ar: 'الصف السادس الابتدائي · الترم الأول' },
    hello: { en: 'Welcome to Alfaheem!', ar: 'أهلًا بك في الفهيم!' },
    helloBack: { en: 'Welcome back!', ar: 'أهلًا بعودتك!' },
    helloSub: { en: 'Pick a subject and learn something new today.', ar: 'اختر مادة وتعلّم شيئًا جديدًا اليوم.' },
    helloSubBack: { en: 'Carry on from where you stopped, or pick another subject.', ar: 'تابع من حيث توقفت، أو اختر مادة أخرى.' },
    continueBtn: { en: 'Continue learning', ar: 'تابع التعلّم' },
    startBtn: { en: 'Start learning', ar: 'ابدأ التعلّم' },
    upNext: { en: 'Up next', ar: 'الدرس التالي' },
    start: { en: 'Start', ar: 'ابدأ' },
    open: { en: 'Open', ar: 'افتح' },
    allSubjects: { en: 'All subjects', ar: 'كل المواد' },
    complete: { en: 'complete', ar: 'مكتمل' },
    allDone: { en: 'All lessons done. Great work!', ar: 'أنهيت كل الدروس. عمل رائع!' },
    weekNote: { en: 'Learn a little every day to keep your streak going.', ar: 'تعلّم قليلًا كل يوم لتحافظ على أيامك المتتالية.' },
    badgesOf: { en: '{n} of {m}', ar: '{n} من {m}' },
    xp: { en: 'XP', ar: 'نقطة' },
    xpLong: { en: 'Points (XP)', ar: 'النقاط' },
    level: { en: 'Level', ar: 'المستوى' },
    streak: { en: 'Day streak', ar: 'أيام متتالية' },
    stars: { en: 'Stars', ar: 'النجوم' },
    lessonsDone: { en: 'lessons done', ar: 'دروس مكتملة' },
    subjects: { en: 'My subjects', ar: 'موادي' },
    continue: { en: 'Continue', ar: 'تابع' },
    startHere: { en: 'Start here', ar: 'ابدأ من هنا' },
    badges: { en: 'Unit badges', ar: 'أوسمة الوحدات' },
    thisWeek: { en: 'This week', ar: 'هذا الأسبوع' },
    units: { en: 'units', ar: 'وحدات' },
    lessons: { en: 'lessons', ar: 'دروس' },
    unit: { en: 'Unit', ar: 'الوحدة' },
    concept: { en: 'Concept', ar: 'المفهوم' },
    theme: { en: 'Theme', ar: 'المحور' },
    lesson: { en: 'Lesson', ar: 'الدرس' },
    lessonsL: { en: 'Lessons', ar: 'الدروس' },
    min: { en: 'min', ar: 'دقيقة' },
    soon: { en: 'Coming soon', ar: 'قريبًا' },
    done: { en: 'Done', ar: 'تم' },
    unitQuiz: { en: 'Unit quiz', ar: 'اختبار الوحدة' },
    quizInfo: { en: '{n} questions · pass with 70%', ar: '{n} أسئلة · النجاح من 70%' },
    best: { en: 'Best', ar: 'الأفضل' },
    home: { en: 'Home', ar: 'الرئيسية' },
    credits: { en: 'Credits', ar: 'المصادر' },
    creditsTitle: { en: 'Where the pictures, sounds and videos come from', ar: 'مصادر الصور والأصوات والفيديوهات' },
    creditsSub: { en: 'Every file is free to share under the licence shown, or was made for this demo.', ar: 'كل ملف مسموح بمشاركته وفق الترخيص المذكور، أو صُنع لهذا العرض.' },
    file: { en: 'File', ar: 'الملف' },
    titleL: { en: 'Title', ar: 'العنوان' },
    author: { en: 'Author', ar: 'المؤلف' },
    licence: { en: 'Licence', ar: 'الترخيص' },
    source: { en: 'Source', ar: 'المصدر' },
    common: { en: 'App: font and icons', ar: 'التطبيق: الخط والأيقونات' },
    reset: { en: 'Reset my progress', ar: 'مسح تقدّمي' },
    resetQ: { en: 'Start again from zero? Your points and stars will be removed.', ar: 'هل تريد البدء من جديد؟ ستُحذف نقاطك ونجومك.' },
    demo: { en: 'Demo for learning. Content follows the Egyptian curriculum; it is not the official textbook.', ar: 'عرض تجريبي للتعلّم. المحتوى يتبع المنهج المصري وليس الكتاب المدرسي الرسمي.' },
    noData: { en: 'This subject is not ready yet.', ar: 'هذه المادة ليست جاهزة بعد.' },
    notFound: { en: 'Lesson not found.', ar: 'لم يتم العثور على الدرس.' },
    back: { en: 'Back', ar: 'رجوع' },
    next: { en: 'Next', ar: 'التالي' },
    check: { en: 'Check', ar: 'تحقّق' },
    tryAgain: { en: 'Try again', ar: 'حاول مرة أخرى' },
    finish: { en: 'Finish', ar: 'إنهاء' },
    question: { en: 'Question', ar: 'السؤال' },
    of: { en: 'of', ar: 'من' },
    right: { en: 'Correct!', ar: 'إجابة صحيحة!' },
    wrong: { en: 'Not quite.', ar: 'ليست صحيحة.' },
    answerWas: { en: 'The answer:', ar: 'الإجابة:' },
    passed: { en: 'You earned the badge!', ar: 'لقد ربحت الوسام!' },
    notPassed: { en: 'Almost there! You need 70%.', ar: 'اقتربت! تحتاج إلى 70%.' },
    retry: { en: 'Try the quiz again', ar: 'أعد الاختبار' },
    backTo: { en: 'Back to', ar: 'العودة إلى' },
    review: { en: 'Review', ar: 'راجع' },
    quizStart: { en: 'Start the quiz', ar: 'ابدأ الاختبار' },
    quizIntro: { en: 'Answer each question. The questions come in a new order every time.', ar: 'أجب عن كل سؤال. ترتيب الأسئلة يتغيّر في كل مرة.' },
    trueL: { en: 'True', ar: 'صح' },
    falseL: { en: 'False', ar: 'خطأ' },
    typeHere: { en: 'Your answer', ar: 'إجابتك' },
    lang: { en: 'عربي', ar: 'English' },
    langTitle: { en: 'Switch to Arabic', ar: 'التبديل إلى الإنجليزية' },
    dark: { en: 'Dark or light colours', ar: 'ألوان داكنة أو فاتحة' }
  };

  var app = {};
  window.App = app;

  /* ---------------- preferences ---------------- */
  function loadJSON(key, def) {
    try { var v = JSON.parse(localStorage.getItem(key)); return v && typeof v === 'object' ? v : def; } catch (e) { return def; }
  }
  var prefs = loadJSON(PREFS, {});
  app.lang = prefs.lang === 'ar' ? 'ar' : 'en';
  app.theme = prefs.theme === 'dark' ? 'dark' : 'light';
  function savePrefs() { try { localStorage.setItem(PREFS, JSON.stringify({ lang: app.lang, theme: app.theme })); } catch (e) { /* private mode */ } }

  /* ---------------- progress ---------------- */
  var state = loadJSON(STORE, null) || { xp: 0, days: [], lessons: {}, quizzes: {}, last: null };
  state.days = state.days || []; state.lessons = state.lessons || {}; state.quizzes = state.quizzes || {};
  app.state = state;
  app.save = function () { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { /* ignore */ } };
  function today() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  app.addXP = function (n) {
    if (!n) return;
    state.xp = (state.xp || 0) + n;
    var t = today();
    if (state.days.indexOf(t) < 0) { state.days.push(t); if (state.days.length > 60) state.days.shift(); }
    app.save();
    var el = document.createElement('div');
    el.className = 'xpfloat'; el.textContent = '+' + n + ' ' + app.t(UI.xp);
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 1700);
    var chip = document.getElementById('xpChip');
    if (chip) chip.lastChild.textContent = ' ' + state.xp;
  };
  app.streak = function () {
    var set = {}; state.days.forEach(function (d) { set[d] = 1; });
    var d = new Date(), n = 0;
    if (!set[today()]) d.setDate(d.getDate() - 1);
    while (true) {
      var k = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
      if (!set[k]) break; n++; d.setDate(d.getDate() - 1);
    }
    return n;
  };
  app.level = function () { return 1 + Math.floor((state.xp || 0) / 200); };
  app.lessonRec = function (sid, lid) { return state.lessons[sid + '/' + lid] || null; };
  app.quizRec = function (sid, uid) { return state.quizzes[sid + '/' + uid] || null; };

  /* ---------------- data helpers ---------------- */
  app.UI = UI;
  app.subjects = function () {
    var order = ['math', 'science', 'english', 'connect', 'arabic', 'social'];
    return (window.G6 ? G6.subjects : []).slice().sort(function (a, b) { return order.indexOf(a.id) - order.indexOf(b.id); });
  };
  app.subject = function (id) { return app.subjects().filter(function (s) { return s.id === id; })[0] || null; };
  app.findLesson = function (s, lid) {
    for (var i = 0; i < s.units.length; i++) {
      var u = s.units[i];
      for (var j = 0; j < u.lessons.length; j++) if (u.lessons[j].id === lid) return { unit: u, lesson: u.lessons[j], ui: i, li: j };
    }
    return null;
  };
  app.nextLesson = function (s, lid) {
    var all = [];
    s.units.forEach(function (u) { u.lessons.forEach(function (l) { if (l.ready) all.push({ unit: u, lesson: l }); }); });
    for (var i = 0; i < all.length; i++) if (all[i].lesson.id === lid) return all[i + 1] || null;
    return null;
  };
  app.subjectStats = function (s) {
    var ready = 0, done = 0, stars = 0, total = 0;
    s.units.forEach(function (u) {
      u.lessons.forEach(function (l) {
        total++;
        if (!l.ready) return;
        ready++;
        var r = app.lessonRec(s.id, l.id);
        if (r && r.done) { done++; stars += r.stars || 0; }
      });
    });
    return { ready: ready, done: done, stars: stars, total: total, pct: ready ? Math.round(done * 100 / ready) : 0 };
  };

  /* ---------------- text ---------------- */
  app.t = function (v, lang) {
    if (v == null) return '';
    if (typeof v === 'string' || typeof v === 'number') return String(v);
    lang = lang || app.lang;
    return v[lang] != null ? v[lang] : (v.en != null ? v.en : (v.ar || ''));
  };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  app.esc = esc;
  // Expressions such as "4 + 3 = 7" or "-2.5" stay left-to-right inside Arabic sentences.
  var MATH_RUN = /[-−(]?[A-Za-z0-9.,{}\/^_]+\)?(?:\s*[-−+×÷=<>≤≥:]\s*[-−(]?[A-Za-z0-9.,{}\/^_]+\)?)+|(^|[\s(،:])([-−]\d[\d.,]*)/g;
  function isolateMath(s) {
    return s.replace(MATH_RUN, function (m, pre, neg) {
      if (neg) return pre + '⁦' + neg + '⁩';
      if (!/\d/.test(m)) return m;
      return '⁦' + m + '⁩';
    });
  }
  // **bold**, x^2, 10^{3}, {3/4}, new lines. `rtl` = the text sits in a right-to-left block.
  app.md = function (v, rtl, lang) {
    var s = app.t(v, lang || undefined);
    if (rtl === undefined) rtl = app.lang === 'ar';
    if (rtl && /[0-9]/.test(s)) s = isolateMath(s);
    s = esc(s);
    s = s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
    s = s.replace(/\^\{([^}]*)\}/g, '<sup>$1</sup>');
    s = s.replace(/\^(-?[A-Za-z0-9.]+)/g, '<sup>$1</sup>');
    s = s.replace(/\{\s*(-?[A-Za-z0-9.]+)\s*\/\s*([A-Za-z0-9.]+)\s*\}/g, '<span class="frac"><span>$1</span><span>$2</span></span>');
    s = s.replace(/\n/g, '<br>');
    return s;
  };
  app.fill = function (v, vars) { return app.t(v).replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; }); };

  /* ---------------- DOM helpers ---------------- */
  app.h = function (tag, attrs, html) {
    var el = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (attrs[k] == null || attrs[k] === false) continue;
      if (k === 'class') el.className = attrs[k];
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), attrs[k]);
      else el.setAttribute(k, attrs[k] === true ? '' : attrs[k]);
    }
    if (html != null) el.innerHTML = html;
    return el;
  };
  app.icon = function (name, cls) {
    var inner = (window.ICONS && ICONS[name]) || '';
    return '<svg class="ico ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>';
  };
  app.pic = function (name) { return 'assets/icons/' + name + '.svg'; };
  app.LOGO = 'assets/img/alfaheem-192.png';
  app.subjectIcon = function (s) {
    var fallback = { math: 'abacus', science: 'microscope', english: 'abc', connect: 'speech', arabic: 'book', social: 'earth' }[s.id] || 'book';
    return '<img src="' + esc(s.icon || app.pic(fallback)) + '" alt="" onerror="this.onerror=null;this.src=\'' + app.pic(fallback) + '\'">';
  };
  app.colorClass = function (s) { return 's-' + ({ blue: 'blue', green: 'green', orange: 'orange', purple: 'purple', red: 'red', teal: 'teal' }[s && s.color] || 'blue'); };
  app.starsHTML = function (n) {
    var h = '<span class="stars" aria-label="' + n + ' / 3">';
    for (var i = 0; i < 3; i++) h += '<img src="' + app.pic('star') + '" alt=""' + (i < n ? '' : ' class="off"') + '>';
    return h + '</span>';
  };
  app.shuffle = function (a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  };
  app.qs = function (k) { var m = new RegExp('[?&]' + k + '=([^&#]*)').exec(location.search); return m ? decodeURIComponent(m[1]) : null; };

  /* ---------------- answer checking ---------------- */
  function normal(s) {
    s = String(s == null ? '' : s).trim().toLowerCase();
    s = s.replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 0x660); });
    s = s.replace(/[۰-۹]/g, function (d) { return String(d.charCodeAt(0) - 0x6f0); });
    s = s.replace(/[٫]/g, '.').replace(/[−–—]/g, '-').replace(/[÷]/g, '/').replace(/[’‘]/g, "'");
    s = s.replace(/(\d),(?=\d{3}\b)/g, '$1');
    s = s.replace(/^(-?)(\d+)\s+(\d+)\s*\/\s*(\d+)$/, '$1$2+$3/$4'); // mixed number 2 7/12
    s = s.replace(/\s+/g, '').replace(/[.!?]+$/, '');
    return s;
  }
  function num(s) {
    if (/^[-+]?(\d+\.?\d*|\.\d+)$/.test(s)) return parseFloat(s);
    var mx = /^(-?)(\d+)\+(\d+)\/(\d+)$/.exec(s);
    if (mx && +mx[4]) return (mx[1] ? -1 : 1) * (+mx[2] + mx[3] / mx[4]);
    var m = /^([-+]?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/.exec(s);
    if (m && parseFloat(m[2]) !== 0) return parseFloat(m[1]) / parseFloat(m[2]);
    return null;
  }
  app.same = function (given, answer, accept) {
    var g = normal(given);
    if (!g) return false;
    var all = [answer].concat(accept || []);
    for (var i = 0; i < all.length; i++) {
      var a = normal(app.t(all[i], 'en'));
      var a2 = normal(app.t(all[i], 'ar'));
      if (g === a || g === a2) return true;
      var x = num(g), y = num(a);
      if (x != null && y != null && Math.abs(x - y) < 1e-9) return true;
    }
    return false;
  };

  /* ---------------- page frame ---------------- */
  app.applyPrefs = function () {
    document.documentElement.lang = app.lang;
    document.documentElement.dir = app.lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('data-theme', app.theme);
  };
  app.applyPrefs();

  app.topBar = function (extra) {
    var bar = app.h('header', { class: 'top' });
    var page = document.body.getAttribute('data-page');
    bar.innerHTML =
      '<a class="brand" href="index.html"><img src="' + app.LOGO + '" alt=""><span>' + esc(app.t(UI.appName)) +
      '<small>' + esc(app.t(UI.term)) + '</small></span></a>' +
      '<nav class="top__nav"><a href="index.html"' + (page === 'home' ? ' class="on"' : '') + '>' + app.icon('house') + esc(app.t(UI.home)) + '</a>' +
      '<a href="credits.html"' + (page === 'credits' ? ' class="on"' : '') + '>' + app.icon('copyright') + esc(app.t(UI.credits)) + '</a></nav>' +
      (extra || '') + '<span class="top__sp"></span>' +
      '<span class="chip hide-s" title="' + esc(app.t(UI.streak)) + '"><img src="' + app.pic('fire') + '" alt="">' + app.streak() + '</span>' +
      '<span class="chip" id="xpChip" title="' + esc(app.t(UI.xpLong)) + '"><img src="' + app.pic('glow') + '" alt=""> ' + (state.xp || 0) + '</span>';
    bar.appendChild(app.prefButtons());
    return bar;
  };
  app.prefButtons = function () {
    var box = app.h('span', { class: 'row', style: 'gap:8px' });
    box.appendChild(app.h('button', { class: 'ibtn', title: app.t(UI.langTitle), onclick: function () { app.lang = app.lang === 'ar' ? 'en' : 'ar'; savePrefs(); location.reload(); } },
      app.icon('languages') + '<span>' + esc(app.t(UI.lang)) + '</span>'));
    box.appendChild(app.h('button', { class: 'ibtn', title: app.t(UI.dark), 'aria-label': app.t(UI.dark), onclick: function () {
      app.theme = app.theme === 'dark' ? 'light' : 'dark'; savePrefs(); app.applyPrefs();
      this.innerHTML = app.icon(app.theme === 'dark' ? 'sun' : 'moon');
    } }, app.icon(app.theme === 'dark' ? 'sun' : 'moon')));
    return box;
  };
  function footer() {
    return '<footer class="foot"><span class="foot__brand"><img src="' + app.LOGO + '" alt=""><span>' + esc(app.t(UI.demo)) + '</span></span><span class="row">' +
      '<a href="credits.html">' + esc(app.t(UI.credits)) + '</a>' +
      '<a href="#" id="resetLink">' + esc(app.t(UI.reset)) + '</a></span></footer>';
  }
  function wireFooter(root) {
    var r = root.querySelector('#resetLink');
    if (r) r.addEventListener('click', function (e) {
      e.preventDefault();
      if (confirm(app.t(UI.resetQ))) { localStorage.removeItem(STORE); location.reload(); }
    });
  }

  /* ---------------- home ---------------- */
  function pageHome() {
    document.title = app.t(UI.appName) + ' · ' + app.t(UI.term);
    document.body.appendChild(app.topBar());
    var main = app.h('main', { class: 'wrap' });
    var subs = app.subjects();
    var allDone = 0, allStars = 0;
    subs.forEach(function (s) { var st = app.subjectStats(s); allDone += st.done; allStars += st.stars; });

    // the lesson to continue with
    var cont = null;
    if (state.last) {
      var s0 = app.subject(state.last.s), f0 = s0 && app.findLesson(s0, state.last.l);
      if (f0) {
        var rec = app.lessonRec(s0.id, f0.lesson.id);
        var target = rec && rec.done ? app.nextLesson(s0, f0.lesson.id) : f0;
        if (target) cont = { s: s0, l: target.lesson, u: target.unit };
      }
    }
    if (!cont && subs[0]) {
      var first = app.nextUp(subs[0]);
      if (first) cont = { s: subs[0], l: first.lesson, u: first.unit };
    }
    var back = !!state.last;
    var h = '<section class="hero"><div class="hero__id"><img class="hero__logo" src="' + app.LOGO + '" alt="' + esc(app.t(UI.appName)) + '"><div>' +
      '<span class="hero__kicker">' + esc(app.t(UI.term)) + '</span><h1>' + esc(app.t(back ? UI.helloBack : UI.hello)) + '</h1><p>' +
      esc(app.t(back ? UI.helloSubBack : UI.helloSub)) + '</p></div></div>';
    if (cont) {
      h += '<a class="hero__cta ' + app.colorClass(cont.s) + '" href="lesson.html?s=' + cont.s.id + '&l=' + cont.l.id + '"><small>' + app.icon('play') +
        esc(app.t(back ? UI.continue : UI.startHere)) + '</small><b>' + app.md(cont.l.title) + '</b><span>' + esc(app.t(cont.s.title)) + ' · ' +
        esc(app.t(UI.unit)) + ' ' + cont.u.no + '</span><span class="btn btn--gold">' + esc(app.t(back ? UI.continueBtn : UI.startBtn)) +
        app.icon('chevron-right', 'flip') + '</span></a>';
    }
    h += '<div class="hero__stats">' + stat('glow', state.xp || 0, UI.xpLong) + stat('rocket', app.level(), UI.level) +
      stat('fire', app.streak(), UI.streak) + stat('star', allStars, UI.stars) + '</div></section>';

    h += '<div class="sec-h"><h2>' + esc(app.t(UI.subjects)) + '</h2><span class="muted">' + allDone + ' ' + esc(app.t(UI.lessonsDone)) + '</span></div><section class="subjects">';
    if (!subs.length) h += '<div class="card empty" style="grid-column:1/-1"><img src="' + app.pic('thinking') + '" alt="">' + esc(app.t(UI.noData)) + '</div>';
    subs.forEach(function (s) {
      var st = app.subjectStats(s);
      h += '<a class="card subj ' + app.colorClass(s) + '" href="subject.html?s=' + s.id + '"><div class="subj__head"><span class="subj__icon">' + app.subjectIcon(s) +
        '</span><div><h3>' + esc(app.t(s.title)) + '</h3><div class="subj__meta">' + s.units.length + ' ' + esc(app.t(UI.units)) + ' · ' + st.total + ' ' +
        esc(app.t(UI.lessons)) + '</div></div></div><div class="subj__prog"><div class="bar"><i style="width:' + st.pct + '%"></i></div><span>' + st.pct + '%</span></div>' +
        '<div class="subj__foot"><span>' + st.done + ' / ' + st.ready + ' ' + esc(app.t(UI.done)) + ' · ' + st.stars + ' ★</span><span class="subj__go">' +
        esc(app.t(st.done ? UI.continue : UI.open)) + app.icon('chevron-right', 'flip') + '</span></div></a>';
    });
    h += '</section>';

    // week
    var days = app.lang === 'ar' ? ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'] : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    var wk = '', d = new Date(), tk = today(); d.setDate(d.getDate() - d.getDay());
    for (var i = 0; i < 7; i++) {
      var key = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
      wk += '<span class="' + (state.days.indexOf(key) >= 0 ? 'on' : '') + (key === tk ? ' today' : '') + '">' + days[i] + '</span>';
      d.setDate(d.getDate() + 1);
    }
    h += '<div class="home-grid"><div><div class="sec-h"><h2>' + esc(app.t(UI.thisWeek)) + '</h2></div><div class="card panel"><div class="week">' + wk +
      '</div><p class="streak-note">' + esc(app.t(UI.weekNote)) + '</p></div></div>';

    // badges: one row per subject
    var b = '';
    subs.forEach(function (s) {
      var got = 0, medals = '';
      s.units.forEach(function (u) {
        var q = app.quizRec(s.id, u.id), ok = q && q.passed;
        if (ok) got++;
        medals += '<img src="' + app.pic('medal') + '" alt=""' + (ok ? '' : ' class="off"') + ' title="' + esc(app.t(UI.unit)) + ' ' + u.no + ' · ' + esc(app.t(u.title)) + '">';
      });
      b += '<a class="brow ' + app.colorClass(s) + '" href="subject.html?s=' + s.id + '"><span class="brow__icon">' + app.subjectIcon(s) + '</span><span><b>' + esc(app.t(s.title)) +
        '</b><span class="brow__medals">' + medals + '</span></span><span class="brow__n">' + esc(app.fill(UI.badgesOf, { n: got, m: s.units.length })) + '</span></a>';
    });
    if (b) h += '<div><div class="sec-h"><h2>' + esc(app.t(UI.badges)) + '</h2></div><div class="card panel brows">' + b + '</div></div>';
    h += '</div>' + footer();
    main.innerHTML = h;
    document.body.appendChild(main);
    wireFooter(main);
  }
  // first ready lesson that is not done yet
  app.nextUp = function (s) {
    var r = null;
    s.units.some(function (u) { return u.lessons.some(function (l) { if (l.ready && !(app.lessonRec(s.id, l.id) || {}).done) { r = { unit: u, lesson: l }; return true; } }); });
    return r;
  };
  function unitStats(s, u) {
    var ready = 0, done = 0;
    u.lessons.forEach(function (l) { if (!l.ready) return; ready++; var r = app.lessonRec(s.id, l.id); if (r && r.done) done++; });
    return { ready: ready, done: done, pct: ready ? Math.round(done * 100 / ready) : 0 };
  }
  function dotNo(no, i) {
    var n = String(app.t(no || String(i + 1)));
    return n.indexOf('·') >= 0 ? n.split('·').pop().trim() : n.split(/\s/)[0];
  }
  function stat(icon, value, label) {
    return '<div class="hstat"><img src="' + app.pic(icon) + '" alt=""><div><b>' + value + '</b><span>' + esc(app.t(label)) + '</span></div></div>';
  }

  /* ---------------- subject ---------------- */
  function pageSubject() {
    var s = app.subject(app.qs('s'));
    document.body.appendChild(app.topBar());
    var main = app.h('main', { class: 'wrap' });
    document.body.appendChild(main);
    if (!s) { main.innerHTML = '<div class="card empty"><img src="' + app.pic('thinking') + '" alt="">' + esc(app.t(UI.noData)) + '</div>'; return; }
    document.title = app.t(s.title) + ' · ' + app.t(UI.appName);
    document.body.classList.add(app.colorClass(s));
    var st = app.subjectStats(s), nx = app.nextUp(s);
    var h = '<nav class="crumbs"><a href="index.html">' + app.icon('house') + esc(app.t(UI.home)) + '</a>' + app.icon('chevron-right', 'flip') +
      '<span>' + esc(app.t(s.title)) + '</span></nav>';
    h += '<section class="card shead"><span class="subj__icon">' + app.subjectIcon(s) + '</span><div><h1>' + esc(app.t(s.title)) + '</h1><p>' +
      esc(app.t(s.source || UI.term)) + '</p><div class="shead__next">' +
      (nx ? '<a class="btn btn--gold" href="lesson.html?s=' + s.id + '&l=' + nx.lesson.id + '">' + app.icon('play') + esc(app.t(st.done ? UI.continue : UI.start)) + '</a><span>' +
        esc(app.t(UI.upNext)) + ': ' + app.md(nx.lesson.title) + '</span>' : '<span>' + esc(app.t(UI.allDone)) + '</span>') +
      '</div></div><div class="ring" style="--p:' + st.pct + '" title="' + st.done + ' / ' + st.ready + '"><b>' + st.pct + '%<small>' + esc(app.t(UI.complete)) + '</small></b></div></section>';
    // quick links to the units
    h += '<nav class="ujump">';
    s.units.forEach(function (u) {
      var us = unitStats(s, u);
      h += '<a href="#' + u.id + '" class="' + (us.ready && us.done === us.ready ? 'done' : '') + '" title="' + esc(app.t(u.title)) + '"><b>' + (us.ready && us.done === us.ready ? app.icon('check') : esc(u.no)) +
        '</b><span>' + app.md(u.title) + '</span></a>';
    });
    h += '</nav>';
    var lastTheme = null;
    s.units.forEach(function (u) {
      var us = unitStats(s, u);
      if (u.theme && u.theme !== lastTheme) { lastTheme = u.theme; h += '<h3 class="theme-h">' + (u.themeTitle ? app.md(u.themeTitle) : esc(app.t(UI.theme)) + ' ' + u.theme) + '</h3>'; }
      h += '<section class="card unit" id="' + u.id + '"><div class="unit__head"><div class="unit__no">' + esc(app.t(UI.unit)) + '<b>' + u.no + '</b></div><div><h2>' +
        app.md(u.title) + '</h2>' + (u.summary ? '<p>' + app.md(u.summary) + '</p>' : '') + (us.done ? '<div class="unit__meta"><div class="bar"><i style="width:' + us.pct + '%"></i></div><span>' +
        us.done + ' / ' + us.ready + ' ' + esc(app.t(UI.done)) + '</span></div>' : '') + '</div>' +
        (u.image ? '<img class="unit__cover" src="' + esc(u.image) + '" alt="">' : '') + '</div><ul class="lessons">';
      var lastConcept = null;
      u.lessons.forEach(function (l, i) {
        if (l.concept && l.concept !== lastConcept) {
          lastConcept = l.concept;
          var c = (s.concepts || []).filter(function (x) { return x.no === l.concept; })[0];
          h += '<li class="concept-h">' + esc(app.t(UI.concept)) + ' ' + esc(l.concept) + (c ? ' · ' + app.md(c.title) : '') + '</li>';
        }
        var rec = app.lessonRec(s.id, l.id);
        var meta = esc(app.t(UI.lesson)) + ' ' + esc(app.t(l.no || String(i + 1))) + (l.minutes ? ' · ' + l.minutes + ' ' + esc(app.t(UI.min)) : '');
        if (!l.ready) {
          h += '<li><div class="lrow soon"><span class="lrow__dot">' + app.icon('lock') + '</span><span class="lrow__t"><b>' + app.md(l.title) + '</b><span>' + meta +
            '</span></span><span class="lrow__end"><span class="tag">' + esc(app.t(UI.soon)) + '</span></span></div></li>';
        } else {
          var isNext = nx && nx.lesson === l;
          h += '<li><a class="lrow' + (rec && rec.done ? ' done' : '') + (isNext ? ' next' : '') + '" href="lesson.html?s=' + s.id + '&l=' + l.id + '"><span class="lrow__dot">' +
            (rec && rec.done ? app.icon('check') : esc(dotNo(l.no, i))) + '</span><span class="lrow__t"><b>' + app.md(l.title) + '</b><span>' + meta +
            '</span></span><span class="lrow__end">' + (rec && rec.done ? app.starsHTML(rec.stars || 0) : isNext ? '<span class="pill">' + app.icon('play') + esc(app.t(UI.start)) + '</span>' :
            app.icon('chevron-right', 'flip')) + '</span></a></li>';
        }
      });
      if (u.quiz && u.quiz.length) {
        var q = app.quizRec(s.id, u.id);
        h += '<li><a class="lrow quiz" href="quiz.html?s=' + s.id + '&u=' + u.id + '"><span class="lrow__dot"><img src="' + app.pic(q && q.passed ? 'medal' : 'trophy') +
          '" alt=""></span><span class="lrow__t"><b>' + esc(app.t(UI.unitQuiz)) + '</b><span>' + esc(app.fill(UI.quizInfo, { n: u.quiz.length })) + '</span></span><span class="lrow__end">' +
          (q ? '<span class="tag ' + (q.passed ? 'good' : '') + '">' + esc(app.t(UI.best)) + ' ' + q.best + '%</span>' : app.icon('chevron-right', 'flip')) + '</span></a></li>';
      }
      h += '</ul></section>';
    });
    h += footer();
    main.innerHTML = h;
    wireFooter(main);
    if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
  }

  /* ---------------- unit quiz ---------------- */
  function pageQuiz() {
    var s = app.subject(app.qs('s'));
    var u = s && s.units.filter(function (x) { return x.id === app.qs('u'); })[0];
    document.body.appendChild(app.topBar());
    var main = app.h('main', { class: 'wrap', style: 'max-width:820px' });
    document.body.appendChild(main);
    if (!u || !u.quiz || !u.quiz.length) { main.innerHTML = '<div class="card empty"><img src="' + app.pic('thinking') + '" alt="">' + esc(app.t(UI.notFound)) + '</div>'; return; }
    document.body.classList.add(app.colorClass(s));
    document.title = app.t(UI.unitQuiz) + ' · ' + app.t(u.title);
    var clang = s.contentLang === 'en' || s.contentLang === 'ar' ? s.contentLang : null;
    var rtlContent = clang ? clang === 'ar' : app.lang === 'ar';
    var cdir = clang ? ' dir="' + (rtlContent ? 'rtl' : 'ltr') + '" lang="' + clang + '"' : '';
    function qmd(v) { return app.md(v, rtlContent, clang); }
    var uidir = app.lang === 'ar' ? 'rtl' : 'ltr';

    function intro() {
      main.innerHTML = '<section class="card score"><img class="big" src="' + app.pic('trophy') + '" alt=""><h2>' + esc(app.t(UI.unitQuiz)) + '</h2><p class="muted" style="font-size:19px;margin:0">' +
        esc(app.t(UI.unit)) + ' ' + u.no + ' · ' + app.md(u.title) + '</p><p>' + esc(app.fill(UI.quizInfo, { n: u.quiz.length })) + '<br>' + esc(app.t(UI.quizIntro)) + '</p>' +
        '<div class="row" style="justify-content:center"><a class="btn btn--ghost" href="subject.html?s=' + s.id + '#' + u.id + '">' + app.icon('chevron-left', 'flip') + esc(app.t(UI.back)) +
        '</a><button class="btn btn--sub" id="go">' + esc(app.t(UI.quizStart)) + app.icon('chevron-right', 'flip') + '</button></div></section>';
      main.querySelector('#go').onclick = run;
    }
    function run() {
      var qs = app.shuffle(u.quiz).map(function (q) {
        var c = { q: q };
        if (q.type === 'mcq') {
          var idx = app.shuffle(q.options.map(function (o, i) { return i; }));
          c.order = idx;
        }
        return c;
      });
      var i = 0, results = [];
      function show() {
        var c = qs[i], q = c.q;
        var h = '<div class="qhead"><b>' + esc(app.t(UI.question)) + ' ' + (i + 1) + ' ' + esc(app.t(UI.of)) + ' ' + qs.length + '</b><div class="prog">';
        for (var k = 0; k < qs.length; k++) h += '<i class="' + (k < i ? 'done' : k === i ? 'now' : '') + '"></i>';
        h += '</div></div><section class="card slide"' + cdir + '><div class="q">' + qmd(q.q) + '</div><div id="ans"></div><div id="fb"></div></section>' +
          '<div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn btn--sub" id="nx" hidden>' + esc(app.t(i === qs.length - 1 ? UI.finish : UI.next)) +
          app.icon('chevron-right', 'flip') + '</button></div>';
        main.innerHTML = h;
        var ans = main.querySelector('#ans'), fb = main.querySelector('#fb'), nx = main.querySelector('#nx');
        function done(ok, shown) {
          results.push({ q: q, ok: ok });
          fb.innerHTML = '<div class="fb ' + (ok ? 'good' : 'bad') + '">' + app.icon(ok ? 'circle-check' : 'circle-x') + '<div><b class="fbh" dir="' + uidir + '">' + esc(app.t(ok ? UI.right : UI.wrong)) + '</b>' +
            (!ok && shown ? '<span dir="' + uidir + '">' + esc(app.t(UI.answerWas)) + '</span> ' + shown + '<br>' : '') + (q.explain ? qmd(q.explain) : '') + '</div></div>';
          nx.hidden = false; nx.focus();
        }
        if (q.type === 'mcq') {
          var box = app.h('div', { class: 'opts' });
          c.order.forEach(function (oi, k) {
            var b = app.h('button', { class: 'opt' }, '<span class="k">' + 'ABCD'[k] + '</span><span>' + qmd(q.options[oi]) + '</span>');
            b.onclick = function () {
              var ok = oi === q.answer;
              box.querySelectorAll('.opt').forEach(function (x) { x.disabled = true; });
              b.classList.add(ok ? 'right' : 'wrong');
              if (!ok) box.children[c.order.indexOf(q.answer)].classList.add('right');
              done(ok);
            };
            box.appendChild(b);
          });
          ans.appendChild(box);
        } else if (q.type === 'truefalse') {
          var row = app.h('div', { class: 'opts' });
          [true, false].forEach(function (v) {
            var b = app.h('button', { class: 'opt' }, '<span class="k">' + app.icon(v ? 'check' : 'x') + '</span><span dir="' + uidir + '">' + esc(app.t(v ? UI.trueL : UI.falseL)) + '</span>');
            b.onclick = function () {
              var ok = v === q.answer;
              row.querySelectorAll('.opt').forEach(function (x) { x.disabled = true; });
              b.classList.add(ok ? 'right' : 'wrong');
              if (!ok) row.children[q.answer ? 0 : 1].classList.add('right');
              done(ok);
            };
            row.appendChild(b);
          });
          ans.appendChild(row);
        } else {
          var f = app.h('form', { class: 'inp' });
          f.innerHTML = '<input autocomplete="off" aria-label="' + esc(app.t(UI.typeHere)) + '" placeholder="' + esc(app.t(UI.typeHere)) + '">' + (q.unit ? '<span class="unit">' + app.md(q.unit) + '</span>' : '') +
            '<button class="btn btn--sub">' + esc(app.t(UI.check)) + '</button>';
          f.onsubmit = function (e) {
            e.preventDefault();
            var inp = f.querySelector('input'); if (!inp.value.trim()) return;
            var ok = app.same(inp.value, q.answer, q.accept);
            inp.classList.add(ok ? 'right' : 'wrong'); inp.disabled = true; f.querySelector('button').disabled = true;
            done(ok, app.md(q.answer, false));
          };
          ans.appendChild(f);
          f.querySelector('input').focus();
        }
        nx.onclick = function () { i++; if (i < qs.length) show(); else finish(results); };
      }
      show();
    }
    function finish(results) {
      var right = results.filter(function (r) { return r.ok; }).length;
      var pct = Math.round(right * 100 / results.length), pass = pct >= 70;
      var key = s.id + '/' + u.id, rec = state.quizzes[key] || { best: 0, passed: false, tries: 0 };
      var firstPass = pass && !rec.passed;
      rec.tries++; rec.best = Math.max(rec.best, pct); rec.passed = rec.passed || pass; state.quizzes[key] = rec; app.save();
      var gain = right * 5 + (firstPass ? 50 : 0);
      var h = '<section class="card score"><img class="big" src="' + app.pic(pass ? 'medal' : 'target') + '" alt=""><div class="pct">' + pct + '%</div><h2>' +
        esc(app.t(pass ? UI.passed : UI.notPassed)) + '</h2><p class="muted">' + right + ' / ' + results.length + '</p><ul class="review">';
      results.forEach(function (r) {
        var f = r.q.lesson && app.findLesson(s, r.q.lesson);
        h += '<li>' + app.icon(r.ok ? 'circle-check' : 'circle-x', r.ok ? 'ok' : 'no') + '<span' + cdir + '>' + qmd(r.q.q) + '</span>' +
          (!r.ok && f && f.lesson.ready ? '<a class="ibtn" href="lesson.html?s=' + s.id + '&l=' + f.lesson.id + '">' + app.icon('book-open') + esc(app.t(UI.review)) + '</a>' : '<span></span>') + '</li>';
      });
      h += '</ul><div class="row" style="justify-content:center;margin-top:20px"><a class="btn btn--ghost" href="subject.html?s=' + s.id + '#' + u.id + '">' + esc(app.t(UI.backTo)) + ' ' +
        esc(app.t(s.title)) + '</a><button class="btn btn--sub" id="again">' + app.icon('rotate-ccw') + esc(app.t(UI.retry)) + '</button></div></section>';
      main.innerHTML = h;
      main.querySelector('#again').onclick = run;
      app.addXP(gain);
    }
    intro();
  }

  /* ---------------- credits ---------------- */
  function pageCredits() {
    document.title = app.t(UI.credits) + ' · ' + app.t(UI.appName);
    document.body.appendChild(app.topBar());
    var main = app.h('main', { class: 'wrap' });
    var list = (window.G6 ? G6.credits : []);
    var groups = [];
    app.subjects().forEach(function (s) { groups.push({ key: s.id, title: app.t(s.title) }); });
    groups.push({ key: 'common', title: app.t(UI.common) });
    function groupOf(c) {
      var m = /^media\/(\w+)\//.exec(c.file) || /^assets\/icons\/(\w+)\//.exec(c.file);
      return m && m[1] !== 'common' ? m[1] : 'common';
    }
    var h = '<section class="card hello"><img class="hello__pic" src="' + app.pic('books') + '" alt=""><div><h1>' + esc(app.t(UI.creditsTitle)) + '</h1><p>' + esc(app.t(UI.creditsSub)) +
      '</p></div></section>';
    groups.forEach(function (g) {
      var items = list.filter(function (c) { return groupOf(c) === g.key; });
      if (!items.length) return;
      h += '<div class="sec-h"><h2>' + esc(g.title) + '</h2><span class="muted">' + items.length + '</span></div><div class="card tbl-wrap"><table class="cred"><thead><tr><th></th><th>' +
        esc(app.t(UI.titleL)) + '</th><th>' + esc(app.t(UI.author)) + '</th><th>' + esc(app.t(UI.licence)) + '</th><th>' + esc(app.t(UI.source)) + '</th></tr></thead><tbody>';
      items.forEach(function (c) {
        var isImg = /\.(webp|svg|png|jpe?g|gif)$/i.test(c.file);
        var kind = /\.mp4$/i.test(c.file) ? 'video' : /\.mp3$/i.test(c.file) ? 'headphones' : /\.(css|js|woff2)$/i.test(c.file) ? 'file-text' : 'image';
        h += '<tr><td>' + (isImg ? '<img class="th" loading="lazy" src="' + esc(c.file) + '" alt="">' : '<span class="ibtn" style="pointer-events:none">' + app.icon(kind) + '</span>') + '</td><td>' +
          esc(app.t(c.title)) + '<br><code>' + esc(c.file) + '</code></td><td>' + esc(app.t(c.author)) + '</td><td>' + esc(c.license) + '</td><td>' +
          (c.url ? '<a href="' + esc(c.url) + '" target="_blank" rel="noopener">' + app.icon('external-link') + '</a>' : '') + '</td></tr>';
      });
      h += '</tbody></table></div>';
    });
    h += footer();
    main.innerHTML = h;
    document.body.appendChild(main);
    wireFooter(main);
  }

  /* ---------------- start ---------------- */
  document.addEventListener('DOMContentLoaded', function () {
    var page = document.body.getAttribute('data-page');
    if (page === 'home') pageHome();
    else if (page === 'subject') pageSubject();
    else if (page === 'quiz') pageQuiz();
    else if (page === 'credits') pageCredits();
    else if (page === 'lesson' && app.startLesson) app.startLesson();
  });
})();
