// Merge full progress snapshots. Per-writer counters make replays idempotent.
(function (root) {
  'use strict';
  function later(a, b) {
    return !b || (a && a.date >= b.date) ? a : b;
  }

  function counters(q) {
    if (!q) return {};
    // Stable identity for a pre-sync quiz when a migration is retried.
    return q.counts || { ['legacy-' + q.latest.date]: q.attempts };
  }

  function mergeQuiz(a, b) {
    const latest = later(a?.latest, b?.latest);
    const best = [a?.best, b?.best].filter(Boolean).sort((x, y) =>
      y.pct - x.pct || y.date.localeCompare(x.date))[0];
    const counts = { ...counters(a) };
    for (const [id, n] of Object.entries(counters(b))) counts[id] = Math.max(counts[id] || 0, n);
    return { title: (latest === a?.latest ? a : b).title, completed: true, latest, best, counts,
      attempts: Object.values(counts).reduce((sum, n) => sum + n, 0) };
  }

  function merge(a, b) {
    const out = { version: 1, lessons: {}, quizzes: {}, sections: {}, removed: {} };
    const reset = [a.resetAt, b.resetAt].filter(Boolean).sort().pop();
    if (reset) out.resetAt = reset;
    const fresh = item => item && (!reset || item.date > reset);
    for (const source of [a, b]) {
      for (const [id, item] of Object.entries(source.removed || {})) {
        if (fresh(item)) out.removed[id] = later(item, out.removed[id]);
      }
      for (const [id, item] of Object.entries(source.lessons)) {
        if (fresh(item) && item.completed) out.lessons[id] = later(item, out.lessons[id]);
      }
      for (const [id, q] of Object.entries(source.quizzes)) {
        if (!fresh(q.latest)) continue;
        // Don't resurrect a best score from before a remote reset.
        const valid = fresh(q.best) ? q : { ...q, best: q.latest, counts: { [q.latest.date]: 1 } };
        out.quizzes[id] = mergeQuiz(out.quizzes[id], valid);
      }
      for (const [id, item] of Object.entries(source.sections)) {
        if (fresh(item)) out.sections[id] = later(item, out.sections[id]);
      }
      if (fresh(source.position)) out.position = later(source.position, out.position);
    }
    // An explicit undo differs from a missing completion on a second device.
    for (const [id, item] of Object.entries(out.removed)) {
      if (item.date >= out.lessons[id]?.date) delete out.lessons[id];
      else if (out.lessons[id]) delete out.removed[id];
    }
    return out;
  }
  if (typeof module !== 'undefined') module.exports = merge;
  else root.mergeProgress = merge;
})(globalThis);
