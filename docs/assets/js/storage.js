/* Study progress, saved only in this browser (LocalStorage).
   No personal data is collected. If LocalStorage is blocked,
   progress lives in memory until the page is closed. */
(function (root) {
  'use strict';

  var KEY = 'istqb-ctfl-swm:progress:v1';
  var memoryFallback = null;

  function emptyProgress() {
    return { version: 1, lessons: {}, quizzes: {}, sections: {} };
  }

  function makeStore(backend) {
    function read() {
      try {
        var raw = backend ? backend.getItem(KEY) : memoryFallback;
        if (!raw) return emptyProgress();
        var data = JSON.parse(raw);
        if (!data || data.version !== 1) return emptyProgress();
        data.lessons = data.lessons || {};
        data.quizzes = data.quizzes || {};
        data.sections = data.sections || {};
        return data;
      } catch (e) {
        return emptyProgress();
      }
    }

    function write(data) {
      var raw = JSON.stringify(data);
      try {
        if (backend) backend.setItem(KEY, raw); else memoryFallback = raw;
        return true;
      } catch (e) {
        memoryFallback = raw;
        return false;
      }
    }

    return {
      KEY: KEY,
      get: read,

      setLessonComplete: function (topicId, done) {
        var p = read();
        if (done) p.lessons[topicId] = { completed: true, date: new Date().toISOString() };
        else delete p.lessons[topicId];
        write(p);
        return p;
      },

      isLessonComplete: function (topicId) {
        return !!read().lessons[topicId];
      },

      /* result: { setId, title, mode, correct, total, bySection: { '1.1': {correct, total} } } */
      recordQuiz: function (result) {
        var p = read();
        var q = p.quizzes[result.setId] || { title: result.title, attempts: 0, best: null, latest: null, completed: false };
        var pct = result.total ? Math.round((result.correct / result.total) * 100) : 0;
        var entry = { correct: result.correct, total: result.total, pct: pct, mode: result.mode, date: new Date().toISOString() };
        q.title = result.title;
        q.attempts += 1;
        q.latest = entry;
        if (!q.best || pct > q.best.pct) q.best = entry;
        q.completed = true;
        p.quizzes[result.setId] = q;
        Object.keys(result.bySection || {}).forEach(function (sec) {
          p.sections[sec] = { correct: result.bySection[sec].correct, total: result.bySection[sec].total, date: entry.date };
        });
        write(p);
        return p;
      },

      /* Sections where the latest result is below the threshold (default 65%, same ratio as 26/40). */
      weakSections: function (threshold) {
        var t = typeof threshold === 'number' ? threshold : 65;
        var p = read();
        return Object.keys(p.sections).filter(function (sec) {
          var s = p.sections[sec];
          return s.total > 0 && (s.correct / s.total) * 100 < t;
        }).sort();
      },

      reset: function () {
        try { if (backend) backend.removeItem(KEY); } catch (e) { /* ignore */ }
        memoryFallback = null;
      }
    };
  }

  var backend = null;
  try {
    if (root.localStorage) {
      root.localStorage.setItem('__swm_test', '1');
      root.localStorage.removeItem('__swm_test');
      backend = root.localStorage;
    }
  } catch (e) {
    backend = null;
  }

  var api = makeStore(backend);
  api.makeStore = makeStore;
  api.storageAvailable = !!backend;

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Progress = api;
})(typeof window !== 'undefined' ? window : globalThis);
