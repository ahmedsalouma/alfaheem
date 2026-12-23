/* Loaded first. Each data file calls G6.subject(), G6.lessons(), G6.quiz() or G6.credit(). */
window.G6 = {
  subjects: [],
  credits: [],
  subject: function (s) { this.subjects.push(s); },
  credit: function (c) { this.credits.push(c); },
  find: function (sid) {
    var s = this.subjects.filter(function (x) { return x.id === sid; })[0];
    if (!s) throw new Error('G6: load ' + sid + '.js before adding to it');
    return s;
  },
  // Replace lessons (matched by id) with full lessons from another file, e.g. science.u2.js.
  lessons: function (sid, list) {
    var s = this.find(sid);
    list.forEach(function (l) {
      var found = false;
      s.units.forEach(function (u) { u.lessons.forEach(function (old, i) { if (old.id === l.id) { u.lessons[i] = l; found = true; } }); });
      if (!found) throw new Error('G6.lessons: ' + sid + ' has no lesson ' + l.id);
    });
  },
  // Replace the whole quiz of one unit.
  quiz: function (sid, uid, list) {
    var u = this.find(sid).units.filter(function (x) { return x.id === uid; })[0];
    if (!u) throw new Error('G6.quiz: ' + sid + ' has no unit ' + uid);
    u.quiz = list;
  }
};
