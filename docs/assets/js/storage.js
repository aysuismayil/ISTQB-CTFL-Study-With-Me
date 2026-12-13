/* The original v1 key stays guest-only. Account caches are isolated by user id. */
(function (root) {
  'use strict';

  var KEY = 'istqb-ctfl-swm:progress:v1';


  function emptyProgress() {
    return { version: 1, lessons: {}, quizzes: {}, sections: {} };
  }

  function makeStore(backend, key, onChange) {
    var KEY = key || 'istqb-ctfl-swm:progress:v1';
    var memoryFallback = null;
    var writer = root.crypto?.randomUUID?.() || Date.now() + '-' + Math.random();
    function read() {
      try {
        var raw = memoryFallback || (backend && backend.getItem(KEY));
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

    function write(data, silent) {
      var raw = JSON.stringify(data);
      try {
        if (backend) backend.setItem(KEY, raw);
        memoryFallback = backend ? null : raw;
        return true;
      } catch (e) {
        memoryFallback = raw;
        return false;
      } finally {
        if (!silent && onChange) onChange();
      }
    }

    return {
      KEY: KEY,
      get: read,
      replace: function (data) { return write(data, true); },
      durable: function () { return !!backend && !memoryFallback; },
      savePosition: function (path) {
        var p = read();
        p.position = { path: path, date: new Date().toISOString() };
        write(p);
      },

      setLessonComplete: function (topicId, done) {
        var p = read();
        if (done) p.lessons[topicId] = { completed: true, date: new Date().toISOString() };
        else {
          delete p.lessons[topicId];
          if (key) {
            p.removed = p.removed || {};
            p.removed[topicId] = { date: new Date().toISOString() };
          }
        }
        if (done && p.removed) delete p.removed[topicId];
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
        if (!q.counts) q.counts = q.latest ? { ['legacy-' + q.latest.date]: q.attempts } : {};
        q.counts[writer] = (q.counts[writer] || 0) + 1;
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
        if (key) return write({ ...emptyProgress(), resetAt: new Date().toISOString() });
        this.clear();
      },
      clear: function () {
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

  var guest = makeStore(backend);
  var api = { guest: guest, KEY: KEY, current: guest,
    account: function (id, changed) { return makeStore(backend, KEY + ':' + id, changed); }
  };
  ['get', 'setLessonComplete', 'isLessonComplete', 'recordQuiz', 'weakSections', 'reset', 'savePosition'].forEach(function (method) {
    api[method] = function () { return api.current[method].apply(api.current, arguments); };
  });
  api.makeStore = makeStore;
  api.storageAvailable = !!backend;

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Progress = api;
})(typeof window !== 'undefined' ? window : globalThis);
