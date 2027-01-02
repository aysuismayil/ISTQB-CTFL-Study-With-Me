/* ISTQB CTFL — Study With Me: router and pages. */
(function () {
  'use strict';

  var REPO = 'https://github.com/aysuismayil/ISTQB-CTFL-Study-With-Me';
  var REPO_FILE = REPO + '/blob/main/';
  var OFFICIAL_CTFL = 'https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/';
  var OFFICIAL_GLOSSARY = 'https://glossary.istqb.org/';

  var app = document.getElementById('app');
  var cache = {};
  var refreshLesson = null;
  var refreshRings = null;
  var visits = 0; // goes up by one each time the visitor opens a page
  var firstRender = true; // don't move focus on first page load, so the skip link stays first

  /* Reviewer preview: open the site with ?review=1 to see Draft questions. Never shown to normal visitors. */
  var reviewMode = false;
  try {
    var qp = new URLSearchParams(location.search).get('review');
    if (qp === '1') sessionStorage.setItem('swm-review', '1');
    if (qp === '0') sessionStorage.removeItem('swm-review');
    reviewMode = sessionStorage.getItem('swm-review') === '1';
  } catch (e) { reviewMode = new URLSearchParams(location.search).get('review') === '1'; }

  function setReviewMode(on) {
    reviewMode = on;
    try { if (on) sessionStorage.setItem('swm-review', '1'); else sessionStorage.removeItem('swm-review'); } catch (e) { /* ignore */ }
  }

  /* Labels for a published chapter that has not been verified yet */
  function reviewBadge(ch) {
    if (ch.complete) return ch.coachReview === 'Confirmed' ? badge('Reviewed', 'done') : badge('Coach review pending', 'warn');
    return badge('Reviewer preview — not verified', 'warn');
  }

  /* Names the chapters in a sentence: "Chapters 01, 02 and 03", "Chapters 04–06", "Chapter 05". */
  function chapterNames(list, range) {
    var n = list.map(function (ch) { return pad(ch.number); });
    if (n.length < 2) return 'Chapter ' + n.join('');
    return 'Chapters ' + (range && n.length > 2 && list[n.length - 1].number - list[0].number === n.length - 1 ? n[0] + '–' + n[n.length - 1] : n.slice(0, -1).join(', ') + ' and ' + n[n.length - 1]);
  }
  function available(syl) { return syl.chapters.filter(function (ch) { return ch.status === 'Available'; }); }
  function comingSoon(syl) {
    var rest = syl.chapters.filter(function (ch) { return ch.status !== 'Available'; });
    return rest.length ? chapterNames(rest, true) + (rest.length > 1 ? ' are' : ' is') + ' Coming Soon.' : '';
  }
  function coachPending(syl) {
    var open = available(syl).filter(function (ch) { return ch.coachReview !== 'Confirmed'; });
    return open.length ? open : null;
  }
  /* Says honestly who checked the content, and how to report a mistake. */
  function contentNote(id, approved) {
    return h('p', { class: 'notice', id: 'content-note' }, ['Unofficial, AI-assisted study material. ' + (approved ? 'An independent reviewer has approved it.' : 'It was checked against the syllabus with AI support. No independent reviewer has approved it yet.') + ' ', QuizUI.reportLink(id)]);
  }
  function loadChapters(syl) { return Promise.all(available(syl).map(function (ch) { return load(ch.contentFile); })); }

  /* A lesson is public-ready only when a reviewer verified it and added the printed page number. */
  function topicVerified(t) { return t.reviewStatus === 'Verified' && !!t.syllabusPage; }

  /* ---------- helpers ---------- */

  function h(tag, attrs, children) {
    var el = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'class') el.className = attrs[k];
      else if (k === 'text') el.textContent = attrs[k];
      else if (k.indexOf('on') === 0) el.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== false && attrs[k] !== null && attrs[k] !== undefined) el.setAttribute(k, attrs[k] === true ? '' : attrs[k]);
    });
    (children || []).forEach(function (c) {
      if (c === null || c === undefined || c === false) return;
      el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return el;
  }
  function ext(href, text) { return h('a', { href: href, target: '_blank', rel: 'noopener' }, [text]); }
  function badge(text, kind) { return h('span', { class: 'badge' + (kind ? ' ' + kind : ''), text: text }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function load(path) {
    if (!cache[path] && location.protocol === 'file:' && window.SWM_DATA && window.SWM_DATA[path]) {
      // Opened by double-click: browsers block fetch() on file:// pages, so use the bundled copy.
      cache[path] = Promise.resolve(JSON.parse(JSON.stringify(window.SWM_DATA[path])));
    }
    if (!cache[path]) {
      cache[path] = fetch('data/' + path, { cache: 'no-cache' }).then(function (r) {
        if (!r.ok) throw new Error('Could not load ' + path + ' (HTTP ' + r.status + ')');
        return r.json();
      }).catch(function (e) { delete cache[path]; throw e; });
    }
    /* A page that the visitor has already left must not draw over the new one (slow connection). */
    var visit = visits;
    var gone = function () { return new Promise(function () {}); };
    return cache[path].then(function (d) { return visit === visits ? d : gone(); }, function (e) { if (visit === visits) throw e; return gone(); });
  }

  function statusBadge(ch) {
    return ch.status === 'Available' ? badge('Available') : badge('Coming Soon', 'soon');
  }

  function setPage(title, nodes) {
    refreshLesson = null;
    refreshRings = null;
    QuizUI.stop();
    app.innerHTML = '';
    var h1 = h('h1', { tabindex: '-1', text: title });
    app.appendChild(h1);
    nodes.forEach(function (n) { if (n) app.appendChild(n); });
    wideTables();
    document.title = title + ' — ISTQB CTFL Study With Me';
    if (!firstRender) { h1.focus(); window.scrollTo(0, 0); }
    firstRender = false;
  }

  /* A table that is wider than the screen can be scrolled with the keyboard too. */
  function wideTables() {
    app.querySelectorAll('.table-wrap:not([role])').forEach(function (box) {
      if (box.scrollWidth > box.clientWidth) box.tabIndex = 0; else box.removeAttribute('tabindex');
    });
  }

  function showError(err) {
    setPage('Something went wrong', [
      h('div', { class: 'notice warn', role: 'alert' }, [
        h('p', { text: err.message }),
        h('p', { text: 'If you opened index.html straight from your computer, start a small local web server instead (see the README). Browsers block data files on file:// pages.' })
      ])
    ]);
  }

  /* ---------- navigation ---------- */

  var NAV = [
    ['#/home', 'Home'],
    ['#/study-plan', 'Study Plan'],
    ['group', 'Syllabus chapters'],
    ['#/chapter/1', 'Chapter 01 — Fundamentals of Testing', 1],
    ['#/chapter/2', 'Chapter 02 — Testing Throughout the SDLC', 2],
    ['#/chapter/3', 'Chapter 03 — Static Testing', 3],
    ['#/chapter/4', 'Chapter 04 — Test Analysis and Design', 4],
    ['#/chapter/5', 'Chapter 05 — Managing the Test Activities', 5],
    ['#/chapter/6', 'Chapter 06 — Test Tools', 6],
    ['#/coverage', 'Learning Objective Coverage'],
    ['group', 'Practice'],
    ['#/quizzes', 'Interactive Quizzes'],
    ['#/practice-exams', 'Practice Exams'],
    ['#/examples', 'Practical QA Examples'],
    ['#/glossary', 'Glossary'],
    ['group', 'More'],
    ['#/resources', 'Official Resources'],
    ['#/progress', 'My Progress'],
    ['#/report', 'Report an Issue']
  ];

  // Decorative line icons. Links retain their own accessible labels.
  var paths = {
    home: 'M3 10L12 3l9 7v11h-6v-7H9v7H3Z',
    'study-plan': 'M3 6h18v15H3zM7 3v6m10-6v6M3 11h18M8 16l2 2 5-5',
    coverage: 'M9 5H4v16h16V5h-5M9 3h6v5H9zM8 14l3 3 5-6',
    quizzes: 'M3 3h18v15H9l-6 4zM9 9a3 3 0 1 1 4 3l-1 1m0 2v.1',
    'practice-exams': 'M5 3h14v18H5zM9 8h6m-6 4h6m-6 4h3',
    examples: 'M3 7h18v13H3zM8 7V4h8v3M3 12h18m-9 0v3',
    glossary: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
    resources: 'M10 5H4v15h15v-6M13 3h8v8m0-8L10 14',
    progress: 'M4 20v-6m7 6V9m7 11V4',
    report: 'M4 22V4q4-2 8 0t8 0v10q-4 2-8 0t-8 0',
    lock: 'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3',
    arrow: 'M4 12h16m-6-6 6 6-6 6',
    layers: 'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
    tools: 'M3 6h18M3 12h18M3 18h18M7 4v4m10 2v4M9 16v4'
  };

  function icon(name) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('class', 'icon');
    var path = document.createElementNS(ns, 'path');
    path.setAttribute('d', paths[name]);
    svg.appendChild(path);
    return svg;
  }

  function buildNav(syl) {
    var ul = document.getElementById('nav-list');
    ul.innerHTML = '';
    NAV.forEach(function (n) {
      if (n[0] === 'group') { ul.appendChild(h('li', { class: 'nav-group', text: n[1] })); return; }
      var a = h('a', { href: n[0] });
      if (n[2]) {
        var ch = syl.chapters[n[2] - 1];
        a.appendChild(h('span', { class: 'number', text: pad(n[2]) }));
        a.appendChild(h('span', { text: n[1].split(' — ')[1] }));
        if (ch && ch.status !== 'Available') {
          a.appendChild(icon('lock'));
          a.appendChild(h('span', { class: 'sr-only', text: '(Coming Soon)' }));
          a.title = 'Coming Soon';
        }
      } else {
        a.appendChild(icon(n[0].slice(2)));
        a.appendChild(document.createTextNode(n[1]));
      }
      ul.appendChild(h('li', {}, [a]));
    });
  }

  function markNav() {
    var hash = location.hash || '#/home';
    var base = hash.split('?')[0];
    var parts = base.split('/');
    var key = parts[1] === 'mock' ? '#/practice-exams' : parts[1] === 'chapter' ? '#/chapter/' + parts[2] : parts[1] === 'quiz' ? '#/quizzes' : '#/' + (parts[1] || 'home');
    document.querySelectorAll('#nav-list a').forEach(function (a) {
      if (a.getAttribute('href') === key) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  // Skip link: move focus to main content without changing the hash route.
  document.querySelector('.skip-link').addEventListener('click', function (e) {
    e.preventDefault();
    var m = document.getElementById('main');
    m.focus();
    m.scrollIntoView();
  });

  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a') && nav.classList.contains('open')) {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  /* ---------- shared data ---------- */

  function loadAllQuestions() {
    return load('question-sets.json').then(function (m) {
      return Promise.all(m.sets.map(function (s) {
        return load(s.file).then(function (d) {
          var rep = QuizEngine.validateSet(d.questions);
          if (rep.invalid.length && window.console) console.warn('Invalid questions skipped in ' + s.id, rep.invalid);
          return { set: s, all: rep.valid, invalid: rep.invalid };
        });
      }));
    });
  }

  /* ---------- official sample exams (links only, never official questions) ---------- */

  function pct(a, b) { return Math.round((a / b) * 100); }

  function sampleExamCards(se) {
    return h('div', { class: 'grid', id: 'sample-exam-cards' }, se.exams.map(function (ex) {
      return h('div', { class: 'card sample-exam' }, [
        h('h3', { text: ex.name }),
        h('p', {}, [badge('Official ISTQB'), ' ', ex.status === 'Coming Soon' ? badge('Coming Soon', 'soon') : badge(ex.status)]),
        h('ul', {}, [
          h('li', { text: ex.questions + ' questions' }),
          h('li', { text: ex.minutes + ' minutes' }),
          h('li', { text: 'Official passing score: ' + ex.passScore + '/' + ex.questions + ' (' + pct(ex.passScore, ex.questions) + '%)' }),
          h('li', { text: 'Recommended readiness target: ' + ex.readinessTarget + '/' + ex.questions + ' (' + pct(ex.readinessTarget, ex.questions) + '%)' }),
          h('li', { text: 'Status: ' + ex.status })
        ]),
        ex.officialUrl && ex.officialAnswersUrl ? h('p', {}, [ext(ex.officialUrl, 'Questions PDF'), ' · ', ext(ex.officialAnswersUrl, 'Answers PDF')]) : h('p', { class: 'lead', text: 'Official link: coming soon' })
      ]);
    }));
  }

  function sampleExamTotal(se) {
    return se.exams.reduce(function (a, e) { return a + e.questions; }, 0);
  }

  function officialVsOriginal() {
    return h('div', { class: 'grid', id: 'official-vs-original' }, [
      h('div', { class: 'card' }, [
        h('h3', {}, ['Our chapter quizzes ', badge('Unofficial', 'soon')]),
        h('ul', {}, [
          h('li', { text: 'Original questions written for this project' }),
          h('li', { text: 'Interactive on this site: Study Mode and Exam Mode' }),
          h('li', { text: 'Short practice for one chapter or section' })
        ])
      ]),
      h('div', { class: 'card' }, [
        h('h3', {}, ['Official sample exams ', badge('Official ISTQB')]),
        h('ul', {}, [
          h('li', { text: 'Written and published by ISTQB' }),
          h('li', { text: 'Taken from the official ISTQB materials, not on this site' }),
          h('li', { text: 'Full exams: 40 questions, 60 minutes, all six chapters' })
        ])
      ])
    ]);
  }

  /* ---------- pages ---------- */

  function pageHome(syl) {
    return Promise.all([load('sample-exams.json'), practiceCounts()]).then(function (r) { renderHome(syl, r[0], r[1]); });
  }

  /* Public practice questions per chapter, counted from the question files. null = files could not be loaded. */
  function practiceCounts() {
    return loadAllQuestions().then(function (sets) {
      return sets.reduce(function (counts, s) {
        counts[s.set.chapter] = (counts[s.set.chapter] || 0) + QuizEngine.filterForQuiz(s.all, {}).length;
        return counts;
      }, {});
    }).catch(function () { return null; });
  }

  function chapterMetrics(ch, exam, counts) {
    var practice = counts ? String(counts[ch.number] || 0) : 'Not loaded';
    return h('dl', { class: 'chapter-metrics' }, [
      ['Learning Objectives', String(ch.learningObjectives.length)],
      ['Official Exam Questions', ch.examQuestions + ' of ' + exam.questions],
      ['Available Practice Questions', practice]
    ].map(function (m) { return h('div', {}, [h('dt', { text: m[0] }), h('dd', { text: m[1] })]); }));
  }

  // Use the same completed lesson IDs as My Progress. No separate stored total.
  function completionMeter(label, sections) {
    var done = sections.filter(function (section) { return Progress.isLessonComplete(section.id); }).length;
    return h('div', { class: 'completion-meter' }, [
      h('strong', { text: label }),
      h('span', { text: done + ' / ' + sections.length + ' lessons' }),
      h('progress', { max: sections.length, value: done, 'aria-label': label })
    ]);
  }

  function renderHome(syl, se, counts) {
    var ex = syl.exam;
    var chapters = h('div', { class: 'grid chapters' }, syl.chapters.map(function (ch) {
      return h('div', { class: 'card' }, [
        h('div', { class: 'chapter-label' }, [
          icon(['glossary', 'layers', 'coverage', 'tools', 'examples', 'practice-exams'][ch.number - 1]),
          'Chapter ' + pad(ch.number),
          h('span', { class: 'ring', 'data-chapter': ch.number, role: 'img' },
            ch.status === 'Available' ? [] : [icon('lock')])
        ]),
        h('h3', {}, [h('a', { href: '#/chapter/' + ch.number }, [ch.title])]),
        h('p', {}, [statusBadge(ch), ' ', ch.status === 'Available' ? reviewBadge(ch) : null]),
        chapterMetrics(ch, ex, counts)
      ]);
    }));

    var distRows = syl.chapters.map(function (ch) {
      return h('tr', {}, [h('td', { text: 'Chapter ' + ch.number + ' — ' + ch.title }), h('td', { text: String(ch.examQuestions) })]);
    });
    var total = syl.chapters.reduce(function (a, c) { return a + c.examQuestions; }, 0);
    distRows.push(h('tr', {}, [h('th', { text: 'Total' }), h('th', { text: String(total) })]));

    setPage('ISTQB CTFL — Study With Me', [
      h('section', { class: 'hero' }, [
        h('div', { class: 'forest', 'aria-hidden': 'true' }),
        h('div', { id: 'cert-card' }, [
          h('p', { class: 'version' }, [icon('layers'), 'Based on the official ', h('strong', { id: 'syllabus-version', text: 'Syllabus v' + syl.syllabusVersion })]),
          h('p', { id: 'cert-name', text: syl.certification })
        ]),
        h('p', { class: 'lead', text: 'Learn. Practice. Improve. Prepare together.' }),
        h('div', { class: 'btn-row' }, [
          h('a', { class: 'btn', href: '#/chapter/1' }, ['Start Chapter 01', icon('arrow')]),
          h('a', { class: 'btn secondary', href: '#/progress' }, [icon('progress'), 'My progress'])
        ])
      ]),
      h('div', { class: 'section-title' }, [
        h('h2', { text: 'The six syllabus chapters' }),
        h('a', { href: '#/coverage' }, ['See syllabus coverage', icon('arrow')])
      ]),
      chapters,
      h('p', { id: 'metrics-note', text: 'Official Exam Questions shows how many questions from the chapter are in the real exam. Those questions are not on this site. Available Practice Questions are original and unofficial.' }),
      h('p', { text: 'Hi, I\'m Aysu Ismayilzada, a QA Engineer. This is my independent study project and learning journal for the CTFL exam. The goal is to cover the full syllabus — every chapter and every learning objective — not just collect practice questions.' }),
      h('p', { class: 'notice', id: 'release-plan', text: comingSoon(syl) ? chapterNames(available(syl)) + ' are available, with original practice questions for each chapter. ' + comingSoon(syl) : 'All six chapters are available, with original practice questions for each chapter.' }),
      h('section', { id: 'final-exam-prep', 'aria-labelledby': 'final-exam-prep-title' }, [
        h('h2', { id: 'final-exam-prep-title', text: se.title }),
        h('p', { text: se.intro }),
        sampleExamCards(se),
        h('p', { class: 'score-big', style: 'font-size:1.2rem', id: 'sample-exam-total', text: 'Total: ' + sampleExamTotal(se) + ' official practice questions (' + se.exams.length + ' exams × 40)' }),
        h('p', { text: se.note + ' ' + se.readinessTargetNote }),
        officialVsOriginal(),
        h('div', { class: 'btn-row' }, [h('a', { class: 'btn secondary', href: '#/practice-exams' }, ['See the full preparation roadmap'])])
      ]),
      h('h2', { text: 'About the exam' }),
      h('div', { class: 'table-wrap' }, [h('table', {}, [
        h('tbody', {}, [
          h('tr', {}, [h('th', { text: 'Questions' }), h('td', { text: ex.questions + ' multiple choice' })]),
          h('tr', {}, [h('th', { text: 'Time' }), h('td', { text: ex.minutes + ' minutes (more time may be given to non-native speakers — check the official rules)' })]),
          h('tr', {}, [h('th', { text: 'Official passing score' }), h('td', { text: ex.passScore + ' / ' + ex.questions + ' (65%)' })]),
          h('tr', {}, [h('th', { text: 'My personal readiness target' }), h('td', { text: ex.readinessTarget + ' / ' + ex.questions + ' on three fresh mock exams (not an official rule)' })])
        ])
      ])]),
      h('h2', { text: 'Exam questions per chapter' }),
      h('div', { class: 'table-wrap' }, [h('table', { id: 'distribution-table' }, [
        h('thead', {}, [h('tr', {}, [h('th', { text: 'Chapter' }), h('th', { text: 'Questions' })])]),
        h('tbody', {}, distRows)
      ])]),
      ex.distributionVerified ? h('p', { id: 'distribution-source', text: 'Source: ISTQB Exam Structures & Rules Tables v1.21, CTFL v4.0 table. Always check the latest official document.' }) : h('p', { class: 'notice warn', text: 'Not verified yet: this split must still be checked against the official ISTQB "Exam Structures and Rules Tables". Always check the official document.' }),
      h('p', {}, ['Official documents: ', ext(OFFICIAL_CTFL, 'ISTQB CTFL v4.0 page')])
    ]);
    refreshRings = function () {
      var lessons = Progress.get().lessons;
      chapters.querySelectorAll('.ring').forEach(function (ring) {
        var chapter = syl.chapters.find(function (ch) { return ch.number === Number(ring.dataset.chapter); });
        var done = chapter.sections.filter(function (section) { return lessons[section.id]; }).length;
        var pct = Math.round(100 * done / chapter.sections.length);
        var locked = chapter.status !== 'Available';
        ring.style.setProperty('--complete', pct + '%');
        ring.setAttribute('aria-label', locked ? 'Coming soon' : done + ' of ' + chapter.sections.length + ' lessons completed');
        if (!locked) ring.textContent = pct + '%';
      });
    };
    refreshRings();
  }

  function pageStudyPlan() {
    var phases = [
      ['Phase 1 — First read', ['Read the whole syllabus once', 'Write short notes per chapter in my own words', 'Start the glossary']],
      ['Phase 2 — Deep study, chapter by chapter', ['Read each section again, slowly', 'Check every learning objective and its K-level', 'Link each topic to real QA work', 'Extra time for Chapters 4 and 5']],
      ['Phase 3 — Practice', ['Chapter practice quizzes on this site', 'Practice EP, BVA, decision tables, and state transitions', 'Official Sample Exams A, B, C, D (on the ISTQB site)', 'Log every wrong answer in the error log']],
      ['Phase 4 — Final check', ['Read the syllabus one more time', 'Review the error log and glossary', 'Score 34+/40 on three fresh, independent mock exams', 'Then book the real exam']]
    ];
    setPage('Study Plan', [
      h('p', { class: 'lead', text: 'A simple plan I can actually stick to.' }),
      h('div', { class: 'phases' }, phases.map(function (p) {
        return h('div', { class: 'card' }, [h('h3', { text: p[0] }), h('ul', {}, p[1].map(function (i) { return h('li', { text: i }); }))]);
      })),
      h('h2', { text: 'Weekly routine' }),
      h('div', { class: 'table-wrap' }, [h('table', {}, [h('tbody', {}, [
        ['Mon–Wed', 'Read and take notes'], ['Thu', 'Practice questions on that week\'s chapter'], ['Fri', 'Review wrong answers'], ['Weekend', 'Short review or one mock exam']
      ].map(function (r) { return h('tr', {}, [h('th', { text: r[0] }), h('td', { text: r[1] })]); }))])]),
      h('p', {}, ['Full plan and templates: ', ext(REPO_FILE + 'study-plan/README.md', 'study-plan on GitHub')])
    ]);
  }

  function loTable(ch, counts) {
    return h('div', { class: 'table-wrap' }, [h('table', {}, [
      h('thead', {}, [h('tr', {}, ['Code', 'K-level', 'Learning objective', 'Verified?'].map(function (t) { return h('th', { text: t }); }))]),
      h('tbody', {}, ch.learningObjectives.map(function (lo) {
        return h('tr', {}, [h('td', { text: lo.code }), h('td', { text: lo.kLevel }), h('td', { text: lo.text }), h('td', {}, [lo.verified ? badge('Verified', 'done') : badge('Not verified yet', 'warn')])]);
      }))
    ])]);
  }

  function pageChapter(syl, num, topicId) {
    var ch = syl.chapters[num - 1];
    if (!ch) return pageNotFound();
    var title = 'Chapter ' + pad(ch.number) + ' — ' + ch.title;

    if (!ch.contentFile || (ch.status !== 'Available' && !reviewMode)) {
      return setPage(title, [
        h('p', {}, [statusBadge(ch)]),
        h('div', { class: 'notice', text: 'Coming Soon. Lessons for this chapter are not published yet. Below is the chapter outline so you can see what it will cover.' }),
        h('p', { text: 'Exam questions from this chapter: ' + ch.examQuestions }),
        h('h2', { text: 'Sections' }),
        h('ul', {}, ch.sections.map(function (s) { return h('li', { text: s.id + ' ' + s.title }); })),
        h('h2', { text: 'Learning objectives' }),
        loTable(ch),
        syl.loListVerified ? null : h('p', { class: 'notice warn', text: 'The learning objective list still needs to be checked against the official Syllabus v' + syl.syllabusVersion + '.' }),
        h('p', {}, ['My notes so far: ', ext(REPO_FILE + ch.repoFolder + '/README.md', 'chapter folder on GitHub')])
      ]);
    }

    return load(ch.contentFile).then(function (content) {
      if (topicId) return pageTopic(syl, ch, content, topicId);
      var topics = h('div', {}, content.topics.map(function (t) {
        var done = Progress.isLessonComplete(t.id);
        return h('div', { class: 'card' }, [
          h('h3', {}, [h('a', { href: '#/chapter/' + num + '/' + t.id }, [t.id + ' ' + t.title])]),
          t.subsections.length ? h('p', { text: t.subsections.map(function (s) { return s.id + ' ' + s.title; }).join(' · ') }) : null,
          h('p', {}, [done ? badge('Lesson completed', 'done') : badge('Not completed yet', 'soon'), ' ', topicVerified(t) ? null : badge('Reviewer preview', 'warn')])
        ]);
      }));
      var finished = content.topics.length && content.topics.every(function (t) { return Progress.isLessonComplete(t.id); });
      setPage(title, [
        h('p', {}, [statusBadge(ch), ' ', reviewBadge(ch), finished ? badge('Chapter completed', 'done') : null]),
        h('p', { class: 'lead', text: 'Exam questions from this chapter: ' + ch.examQuestions + ' of 40.' }),
        ch.complete ? null : h('div', { class: 'notice warn', id: 'reviewer-preview-notice', text: 'Reviewer preview: this chapter is a first draft, not a completed public lesson. It is not marked complete until its content has been reviewed against the official syllabus. No independent coach has approved it yet.' }),
        ch.complete ? contentNote('Chapter ' + pad(num), ch.coachReview === 'Confirmed') : null,
        completionMeter('Chapter progress', content.topics),
        h('h2', { text: 'Lessons' }),
        topics,
        h('div', { class: 'btn-row' }, [h('a', { class: 'btn', href: '#/quiz/ch' + pad(num) + '-practice' }, ['Start chapter practice quiz'])]),
        h('h2', { text: 'Learning objectives' }),
        loTable(ch)
      ]);
    });
  }

  function pageTopic(syl, ch, content, topicId) {
    var idx = content.topics.findIndex(function (t) { return t.id === topicId; });
    var t = content.topics[idx];
    if (!t) return pageNotFound();
    Progress.savePosition('#/chapter/' + ch.number + '/' + t.id);
    var los = ch.learningObjectives.filter(function (lo) { return lo.section.indexOf(t.id + '.') === 0 || lo.section === t.id; });

    var doneBtn = h('button', { type: 'button', class: 'btn secondary', id: 'btn-lesson-done', 'aria-pressed': Progress.isLessonComplete(t.id) ? 'true' : 'false' });
    function paintDone() {
      var d = Progress.isLessonComplete(t.id);
      doneBtn.textContent = d ? '✓ Lesson completed (undo)' : 'Mark lesson as completed';
      doneBtn.setAttribute('aria-pressed', d ? 'true' : 'false');
    }
    doneBtn.addEventListener('click', function () { Progress.setLessonComplete(t.id, !Progress.isLessonComplete(t.id)); paintDone(); });
    paintDone();

    var prev = content.topics[idx - 1], next = content.topics[idx + 1];
    var nodes = [
      h('p', {}, [h('a', { href: '#/chapter/' + ch.number }, ['← Chapter ' + pad(ch.number) + ' — ' + ch.title])]),
      topicVerified(t) ? null : h('p', { class: 'notice warn', id: 'lesson-review-notice', text: 'Reviewer preview: draft lesson, not yet verified against the official syllabus.' }),
      topicVerified(t) ? contentNote('Lesson ' + t.id, !!(t.review && t.review.coach)) : null,
      h('div', { class: 'lesson-meta' }, [
        badge('Syllabus v' + syl.syllabusVersion + ', section ' + t.syllabusSection),
        t.syllabusPage ? badge('Printed page ' + t.syllabusPage, 'done') : badge('Page number: not verified yet', 'warn'),
        topicVerified(t) ? null : badge('Reviewer preview — not verified', 'warn')
      ]),
      h('section', { class: 'lesson-section' }, [
        h('h2', { text: '1. Learning objectives' }),
        h('ul', {}, los.map(function (lo) {
          return h('li', {}, [lo.code + ' (' + lo.kLevel + ') ' + lo.text + ' ', lo.verified ? null : badge('not verified yet', 'warn')]);
        }))
      ]),
      h('section', { class: 'lesson-section' }, [h('h2', { text: '2. Simple explanation' })].concat(
        t.explanation.map(function (blk) {
          return h('div', {}, [h('h3', { text: blk.heading })].concat(blk.paragraphs.map(function (p) { return h('p', { text: p }); }), blk.figure ? Figures.render(blk.figure) : []));
        })
      )),
      h('section', { class: 'lesson-section card' }, [
        h('h2', { style: 'margin-top:0', text: '3. Practical QA example: ' + t.example.title }),
        h('ol', {}, t.example.steps.map(function (s) { return h('li', { text: s }); }))
      ]),
      h('section', { class: 'lesson-section' }, [
        h('h2', { text: '4. Important terms' }),
        h('dl', { class: 'term-list' }, [].concat.apply([], t.terms.map(function (x) { return [h('dt', { text: x.term }), h('dd', { text: x.meaning })]; }))),
        h('p', {}, ['Official definitions: ', ext(OFFICIAL_GLOSSARY, 'ISTQB Glossary')])
      ]),
      h('section', { class: 'lesson-section' }, [h('h2', { text: '5. Common mistakes' }), h('ul', {}, t.mistakes.map(function (m) { return h('li', { text: m }); }))]),
      h('section', { class: 'lesson-section' }, [h('h2', { text: '6. Exam tips' }), h('ul', {}, t.examTips.map(function (m) { return h('li', { text: m }); }))]),
      h('section', { class: 'lesson-section' }, [
        h('h2', { text: '7–8. Official syllabus reference' }),
        h('p', { text: 'ISTQB CTFL Syllabus v' + syl.syllabusVersion + ', section ' + t.syllabusSection + ' — ' + t.title + '.' }),
        h('p', { text: t.syllabusPage ? 'Printed page: ' + t.syllabusPage : 'Printed page number: not verified yet. It will be added after checking the official PDF.' }),
        h('p', {}, ['Get the syllabus: ', ext(OFFICIAL_CTFL, 'official ISTQB CTFL page')])
      ]),
      t.officialSampleRefs && t.officialSampleRefs.length ? h('section', { class: 'lesson-section' }, [
        h('h2', { text: 'Matching official sample questions' }),
        h('p', { text: 'These question numbers in the official A–D PDFs match this lesson. Read them on ISTQB, then use the answer keys on the official CTFL page. Their text is not copied here.' }),
        h('ul', {}, t.officialSampleRefs.map(function (r) { return h('li', {}, [ext(r.url, r.label), ' · ', ext(r.answerUrl, 'Answers PDF')]); }))
      ]) : null,
      h('section', { class: 'lesson-section' }, [
        h('h2', { text: '9. Practice' }),
        h('div', { class: 'btn-row' }, [
          h('a', { class: 'btn', id: 'btn-topic-quiz', href: '#/quiz/ch' + pad(ch.number) + '-practice?section=' + t.quizSection }, ['Start Practice Quiz']),
          doneBtn
        ])
      ]),
      t.resources && t.resources.length ? h('section', { class: 'lesson-section' }, [
        h('h2', { text: 'More practice and study links' }),
        h('p', { text: 'External practice is unofficial unless marked ISTQB. Check answers against the current syllabus.' }),
        h('ul', {}, t.resources.map(function (r) { return h('li', {}, [ext(r.url, r.label)]); }))
      ]) : null,
      h('nav', { class: 'topic-nav', 'aria-label': 'Lesson navigation' }, [
        prev ? h('a', { class: 'btn secondary', href: '#/chapter/' + ch.number + '/' + prev.id }, ['← ' + prev.id + ' ' + prev.title]) : h('span'),
        next ? h('a', { class: 'btn secondary', href: '#/chapter/' + ch.number + '/' + next.id }, [next.id + ' ' + next.title + ' →']) : h('span')
      ])
    ];
    setPage(t.id + ' ' + t.title, nodes);
    refreshLesson = paintDone;
  }

  function coverageCell(v, link) {
    if (v === 'done') return badge('Checked', 'done');
    if (v === 'draft') return badge('Draft', 'warn');
    if (v === 'repo') return h('span', {}, [badge('Draft', 'warn'), ' ', link ? ext(REPO_FILE + link, 'repo example') : null]);
    return badge('Not yet', 'soon');
  }

  function pageCoverage(syl) {
    return loadAllQuestions().then(function (sets) {
      var byLo = {};
      sets.forEach(function (s) {
        s.all.forEach(function (q) {
          var k = q.learningObjective;
          byLo[k] = byLo[k] || { verified: 0, draft: 0 };
          if (q.reviewStatus === 'Verified') byLo[k].verified++;
          else if (q.reviewStatus !== 'Archived') byLo[k].draft++;
        });
      });
      var all = [].concat.apply([], syl.chapters.map(function (c) { return c.learningObjectives; }));
      var withNotes = all.filter(function (lo) { return lo.coverage.studyNotes !== 'none'; }).length;
      var withEx = all.filter(function (lo) { return lo.coverage.practicalExample !== 'none'; }).length;
      var withQ = all.filter(function (lo) { return byLo[lo.code] && byLo[lo.code].verified > 0; }).length;
      var fully = all.filter(function (lo) { return lo.coverage.studyNotes === 'done' && lo.coverage.practicalExample === 'done' && byLo[lo.code] && byLo[lo.code].verified > 0 && lo.verified; }).length;

      var summary = h('div', { class: 'table-wrap' }, [h('table', { id: 'coverage-summary' }, [h('tbody', {}, [
        ['Learning objectives in the syllabus list', all.length],
        ['With study notes (draft or checked)', withNotes + ' / ' + all.length],
        ['With a practical example (draft or checked)', withEx + ' / ' + all.length],
        ['With at least one checked practice question', withQ + ' / ' + all.length],
        ['Fully covered and checked against the syllabus', fully + ' / ' + all.length]
      ].map(function (r) { return h('tr', {}, [h('th', { text: r[0] }), h('td', { text: String(r[1]) })]); }))])]);

      var tables = syl.chapters.map(function (ch) {
        return h('section', {}, [
          h('h2', {}, ['Chapter ' + pad(ch.number) + ' — ' + ch.title + ' ', statusBadge(ch)]),
          h('div', { class: 'table-wrap' }, [h('table', { class: 'coverage-table' }, [
            h('thead', {}, [h('tr', {}, ['LO', 'K', 'Learning objective', 'Study notes', 'Practical example', 'Checked questions', 'Draft questions', 'LO checked vs syllabus'].map(function (t) { return h('th', { scope: 'col', text: t }); }))]),
            h('tbody', {}, ch.learningObjectives.map(function (lo) {
              var c = byLo[lo.code] || { verified: 0, draft: 0 };
              return h('tr', {}, [
                h('td', { text: lo.code }), h('td', { text: lo.kLevel }), h('td', { text: lo.text }),
                h('td', {}, [coverageCell(lo.coverage.studyNotes)]),
                h('td', {}, [coverageCell(lo.coverage.practicalExample, lo.coverage.exampleLink)]),
                h('td', {}, [c.verified ? badge(String(c.verified), 'done') : badge('0', 'soon')]),
                h('td', { text: String(c.draft) }),
                h('td', {}, [lo.verified ? badge('Yes', 'done') : badge('Not yet', 'warn')])
              ]);
            }))
          ])])
        ]);
      });

      setPage('Learning Objective Coverage Matrix', [
        h('p', { class: 'lead', text: 'Goal: every official learning objective covered by study notes, a practical example, and practice questions.' }),
        h('p', { text: '"Draft" means written but not checked yet. "Checked" means compared with the official syllabus. ' + (coachPending(syl) ? 'An independent coach review of ' + chapterNames(coachPending(syl)) + ' is still pending.' : 'An independent coach has reviewed all available chapters.') }),
        syl.loListVerified ? null : h('div', { class: 'notice warn', text: 'The learning objective list (codes, K-levels, wording) still needs to be checked against the official Syllabus v' + syl.syllabusVersion + '.' }),
        summary
      ].concat(tables));
    });
  }

  function pageQuizzes(syl) {
    return loadAllQuestions().then(function (sets) {
      var cards = sets.filter(function (s) {
        // Draft chapters stay hidden from visitors.
        return reviewMode || QuizEngine.filterForQuiz(s.all, {}).length;
      }).map(function (s) {
        var verified = QuizEngine.filterForQuiz(s.all, {}).length;
        var preview = QuizEngine.filterForQuiz(s.all, { includeDrafts: true }).length;
        var usable = reviewMode ? preview : verified;
        return h('div', { class: 'card' }, [
          h('h3', { text: s.set.title }),
          h('p', {}, [badge('Chapter practice'), ' ', badge('Unofficial', 'soon')]),
          h('p', { text: verified + ' practice question(s), checked against the syllabus. ' + (preview - verified) + ' draft(s).' }),
          usable ? h('a', { class: 'btn', href: '#/quiz/' + s.set.id }, ['Open quiz']) :
            h('p', { class: 'notice', text: 'No verified questions yet. Questions appear here after they are checked against the official syllabus.' })
        ]);
      });
      setPage('Interactive Quizzes', [
        reviewMode ? h('div', { class: 'notice warn', role: 'status', id: 'review-banner' }, [
          h('strong', { text: 'Reviewer preview is ON. ' }), 'Draft questions are shown so they can be checked. They are not verified. ',
          h('button', { type: 'button', class: 'btn secondary', id: 'btn-review-off', onclick: function () { setReviewMode(false); route(); } }, ['Turn off reviewer preview'])
        ]) : null,
        !reviewMode && window.SWM_PREVIEW_BUILD ? h('div', { class: 'notice', id: 'review-toggle' }, [
          'This is a private reviewer build. ',
          h('button', { type: 'button', class: 'btn secondary', id: 'btn-review-on', onclick: function () { setReviewMode(true); route(); } }, ['Turn on reviewer preview (show Draft questions)'])
        ]) : null,
        h('p', { class: 'lead', text: 'Short chapter practice. This is not a full mock exam.' }),
        h('ul', {}, [
          h('li', { text: 'Study Mode: one question at a time, instant feedback, and an explanation for every option.' }),
          h('li', { text: 'Exam Mode: no answers until you submit, optional timer, mark questions for review, then review your mistakes.' })
        ]),
        h('p', { text: 'All questions here are original and unofficial. They were compared with the official syllabus. ' + (coachPending(syl) ? 'An independent coach review is still pending, so tell me if you find a mistake.' : 'An independent coach has reviewed them. Please tell me if you still find a mistake.') })
      ].concat(cards));
    });
  }

  function pageQuiz(setId, params) {
    return loadAllQuestions().then(function (sets) {
      var entry = sets.find(function (s) { return s.set.id === setId; });
      if (!entry) return pageNotFound();
      var section = params.get('section');
      var questions = QuizEngine.filterForQuiz(entry.all, { includeDrafts: reviewMode, section: section });
      var title = entry.set.title + (section ? ' — section ' + section : '');

      if (!questions.length) {
        return setPage(title, [
          h('div', { class: 'notice', id: 'no-questions', text: 'No verified questions for this ' + (section ? 'section' : 'quiz') + ' yet. They will appear after review against the official syllabus.' }),
          h('p', {}, [h('a', { href: '#/quizzes' }, ['← Back to quizzes'])])
        ]);
      }

      var modeStudy = h('input', { type: 'radio', name: 'mode', id: 'mode-study', value: 'study', checked: true });
      var modeExam = h('input', { type: 'radio', name: 'mode', id: 'mode-exam', value: 'exam' });
      var minutes = h('input', { type: 'number', id: 'timer-minutes', min: '0', max: '180', step: '1', value: String(entry.set.defaultMinutes || 15) });
      var area = h('div', { id: 'quiz-area' });

      function begin() {
        var mode = modeExam.checked ? 'exam' : 'study';
        var mins = Math.max(0, Math.min(180, parseInt(minutes.value, 10) || 0));
        setup.hidden = true;
        QuizUI.start(area, {
          set: entry.set, questions: questions, mode: mode, timeMinutes: mins,
          onDone: function (res) {
            Progress.recordQuiz({ setId: entry.set.id + (section ? '#' + section : ''), title: title, mode: mode, correct: res.correct, total: res.total, bySection: res.bySection });
          },
          restart: function () { QuizUI.stop(); area.innerHTML = ''; setup.hidden = false; document.getElementById('btn-start').focus(); }
        });
      }

      var setup = h('div', { class: 'card', id: 'quiz-setup' }, [
        h('p', { text: questions.length + ' question(s). Original, unofficial practice questions.' }),
        h('fieldset', { class: 'options' }, [
          h('legend', { style: 'font-weight:700', text: 'Choose a mode' }),
          h('label', { class: 'option', for: 'mode-study' }, [modeStudy, h('span', {}, [h('strong', { text: 'Study Mode' }), h('span', { class: 'opt-why', text: 'See if you are right after each question, with explanations.' })])]),
          h('label', { class: 'option', for: 'mode-exam' }, [modeExam, h('span', {}, [h('strong', { text: 'Exam Mode' }), h('span', { class: 'opt-why', text: 'Answers are hidden until you submit. Timer and mark-for-review.' })])])
        ]),
        h('label', { class: 'field', for: 'timer-minutes' }, ['Exam Mode timer (minutes, 0 = no timer):', minutes]),
        h('div', { class: 'btn-row' }, [h('button', { type: 'button', class: 'btn', id: 'btn-start', onclick: begin }, ['Start quiz'])])
      ]);

      setPage(title, [
        reviewMode ? h('div', { class: 'notice warn', role: 'status', text: 'Reviewer preview: these may include Draft questions that are not verified yet.' }) : null,
        h('p', {}, [badge('Chapter practice — not a full mock exam'), ' ', badge('Unofficial', 'soon')]),
        setup,
        area
      ]);
    });
  }

  /* Original mock exams. Drafts are visible only in the reviewer preview, and their results are not saved. */
  function visibleMocks(manifest) {
    return (manifest.mockExams || []).filter(function (m) { return reviewMode || m.status === 'Available'; });
  }

  function pageMock(id) {
    return load('question-sets.json').then(function (manifest) {
      var mock = visibleMocks(manifest).find(function (m) { return m.id === id; });
      if (!mock) return pageNotFound();
      return load(mock.file).then(function (data) {
        var exam = QuizEngine.MOCK_EXAM, draft = mock.status !== 'Available', area = h('div', { id: 'quiz-area' });
        var questions = QuizEngine.filterForQuiz(QuizEngine.validateSet(data.questions).valid, { includeDrafts: draft });
        if (questions.length !== exam.questions) throw new Error(mock.title + ' is not complete: ' + questions.length + ' of ' + exam.questions + ' questions.');
        var setup = h('div', { class: 'card', id: 'quiz-setup' }, [
          h('ul', {}, [
            h('li', { text: exam.questions + ' questions from all six chapters, ' + exam.minutes + ' minutes' }),
            h('li', { text: 'You pass with ' + exam.passScore + ' of ' + exam.questions + '. A good personal target is ' + exam.readinessTarget + '.' }),
            h('li', { text: 'Answers and explanations are hidden until you submit' }),
            h('li', { text: 'At the end of the time, the exam is submitted automatically' })
          ]),
          h('div', { class: 'btn-row' }, [h('button', { type: 'button', class: 'btn', id: 'btn-start', onclick: function () {
            setup.hidden = true;
            QuizUI.start(area, { set: mock, questions: questions, mode: 'exam', timeMinutes: exam.minutes, passScore: exam.passScore, targetScore: exam.readinessTarget,
              // One or two questions per section say little about a section, so weak topics stay based on the chapter quizzes.
              onDone: function (res) { if (!draft) Progress.recordQuiz({ setId: mock.id, title: mock.title, mode: 'exam', correct: res.correct, total: res.questionCount, bySection: {} }); },
              restart: function () { QuizUI.stop(); area.innerHTML = ''; setup.hidden = false; document.getElementById('btn-start').focus(); } });
          } }, ['Start mock exam'])])
        ]);
        setPage(mock.title, [
          h('p', {}, [h('a', { href: '#/practice-exams' }, ['← Practice Exams'])]),
          draft ? h('div', { class: 'notice warn', role: 'status', text: 'Reviewer preview: no independent coach has approved this exam yet. Your result is not saved.' }) : null,
          h('p', {}, [badge('Unofficial', 'soon'), ' ', badge('Original questions')]),
          draft ? null : contentNote(mock.title, questions.every(function (q) { return q.review && q.review.coach; })),
          setup, area
        ]);
      });
    });
  }

  function pagePracticeExams(syl) {
    return Promise.all([load('sample-exams.json'), load('question-sets.json')]).then(function (r) {
      var se = r[0], mocks = visibleMocks(r[1]);
      var m = syl.exam;
      function step(n, title, kind, body) {
        return h('li', { class: 'card roadmap-step' }, [h('h3', {}, ['Step ' + n + ': ' + title + ' ', kind])].concat(body));
      }
      setPage('Practice Exams', [
        h('p', { class: 'lead', text: 'Your preparation roadmap: learn each chapter, practice with our chapter quizzes, then test yourself with the four official ISTQB sample exams.' }),
        h('ol', { id: 'prep-roadmap', style: 'list-style:none;padding:0;margin:0' }, [
          step(1, 'Learn each chapter', badge('This site'), [
            h('p', { text: 'Read the available lessons together with the official syllabus. ' + comingSoon(syl) }),
            h('div', { class: 'btn-row' }, available(syl).map(function (ch) {
              return h('a', { class: 'btn secondary', href: '#/chapter/' + ch.number }, ['Go to Chapter ' + pad(ch.number)]);
            }))
          ]),
          step(2, 'Practice with chapter quizzes', badge('Unofficial', 'soon'), [
            h('p', { text: 'Short, original quizzes for one chapter or section, with Study Mode and Exam Mode. They help you learn. They are not official exams.' }),
            h('a', { class: 'btn secondary', href: '#/quizzes' }, ['Go to chapter quizzes'])
          ]),
          step(3, 'Take the four official sample exams', badge('Official ISTQB'), [
            h('p', { text: se.intro }),
            sampleExamCards(se),
            h('p', { class: 'score-big', style: 'font-size:1.2rem', text: 'Total: ' + sampleExamTotal(se) + ' official practice questions' }),
            h('p', { text: se.note })
          ]),
          step(4, 'Review every mistake', badge('This site'), [
            h('p', { text: 'After each exam, go back to the right syllabus section for every wrong answer. Log the exam name and question number only, never the question text.' }),
            h('p', {}, [ext(REPO_FILE + 'error-log/README.md', 'Error log on GitHub'), ' · ', ext(REPO_FILE + 'practice-exams/README.md', 'My logged exam results')])
          ]),
          step(5, 'Check your readiness', badge('Recommendation', 'soon'), [
            h('p', { text: 'Official passing score: ' + m.passScore + '/' + m.questions + ' (' + pct(m.passScore, m.questions) + '%). Recommended readiness target: ' + m.readinessTarget + '/' + m.questions + ' (' + pct(m.readinessTarget, m.questions) + '%) on fresh exams before booking the real exam.' }),
            h('p', { text: se.readinessTargetNote })
          ])
        ]),
        mocks.length ? h('section', { id: 'mock-exams' }, [
          h('h2', { text: 'Original mock exams' }),
          h('p', { text: 'Full practice exams with original questions. They are unofficial and separate from the official sample exams above.' }),
          h('div', { class: 'grid' }, mocks.map(function (mock) {
            return h('div', { class: 'card' }, [
              h('h3', { text: mock.title }),
              h('p', {}, [badge('Unofficial', 'soon'), ' ', mock.status === 'Available' ? badge('Available') : badge('Reviewer preview', 'warn')]),
              h('p', { text: m.questions + ' questions, ' + m.minutes + ' minutes' }),
              h('a', { class: 'btn secondary', href: '#/mock/' + mock.id }, ['Open ' + mock.title])
            ]);
          }))
        ]) : null,
        h('h2', { text: 'Official vs. original questions' }),
        officialVsOriginal(),
        h('p', {}, ['Official documents: ', ext(OFFICIAL_CTFL, 'ISTQB CTFL v4.0 page')])
      ]);
    });
  }

  function pageExamples() {
    var items = [
      ['Equivalence Partitioning + Boundary Value Analysis', 'practical-qa-examples/ep-bva-example.md', 'Number of guests field (1 to 10) in a demo booking app.', 'FL-4.2.1, FL-4.2.2'],
      ['Decision Table Testing', 'practical-qa-examples/decision-table-example.md', 'Member and coupon discounts.', 'FL-4.2.3'],
      ['State Transition Testing', 'practical-qa-examples/state-transition-example.md', 'Login lockout after 3 wrong passwords.', 'FL-4.2.4']
    ];
    setPage('Practical QA Examples', [
      h('p', { class: 'lead', text: 'My own made-up examples that connect the syllabus to real QA work. They are not exam questions.' }),
      h('div', { class: 'grid' }, items.map(function (i) {
        return h('div', { class: 'card' }, [h('h3', { text: i[0] }), h('p', { text: i[2] }), h('p', {}, [badge(i[3])]), ext(REPO_FILE + i[1], 'Read the example')]);
      })),
      h('h2', { text: 'Chapter 01 examples' }),
      h('p', { text: 'Each Chapter 01 lesson has its own practical example: login bugs, checkout discounts, regression suites, registration test cases, and Jira bug reports.' }),
      h('p', {}, [h('a', { href: '#/chapter/1' }, ['Go to Chapter 01'])])
    ]);
  }

  function pageGlossary(syl) {
    return Promise.all([load('glossary.json'), loadChapters(syl)]).then(function (r) {
      var terms = r[0].terms.slice();
      var seen = {};
      terms.forEach(function (t) { seen[t.term.toLowerCase()] = true; });
      r[1].forEach(function (content) { content.topics.forEach(function (tp) {
        tp.terms.forEach(function (t) {
          if (!seen[t.term.toLowerCase()]) { seen[t.term.toLowerCase()] = true; terms.push({ term: t.term, meaning: t.meaning, chapter: content.chapter }); }
        });
      }); });
      terms.sort(function (a, b) { return a.term.localeCompare(b.term); });
      setPage('Glossary', [
        h('p', { class: 'lead', text: 'Key terms in simple words.' }),
        h('div', { class: 'notice' }, ['The exam uses official ISTQB definitions. Always check the ', ext(OFFICIAL_GLOSSARY, 'official ISTQB Glossary'), '.']),
        h('div', { class: 'table-wrap' }, [h('table', {}, [
          h('thead', {}, [h('tr', {}, ['Term', 'Simple explanation', 'Chapter'].map(function (t) { return h('th', { text: t }); }))]),
          h('tbody', {}, terms.map(function (t) { return h('tr', {}, [h('td', { text: t.term }), h('td', { text: t.meaning }), h('td', { text: String(t.chapter) })]); }))
        ])])
      ]);
    });
  }

  function pageResources() {
    var rows = [
      ['ISTQB CTFL v4.0 page (syllabus v4.0.1, sample exams, exam structure and rules)', OFFICIAL_CTFL],
      ['ISTQB Glossary', OFFICIAL_GLOSSARY],
      ['ASTQB — exam information', 'https://astqb.org/istqb-exam/'],
      ['AT*SQA — educational resources', 'https://atsqa.org/educational-resources']
    ];
    setPage('Official Resources', [
      h('p', { class: 'lead', text: 'Always study from the official documents. This site only links to them. ISTQB PDFs are not uploaded here.' }),
      h('ul', {}, rows.map(function (r) { return h('li', {}, [ext(r[1], r[0])]); })),
      h('h2', { text: 'Third-party practice (not official)' }),
      h('p', { text: 'These may not match the real exam or the newest syllabus. If something disagrees with the syllabus, the syllabus wins.' }),
      h('ul', {}, [
        h('li', {}, [ext('https://istqb.expandtesting.com/istqb-foundation-level/quiz-sample-1/exam?lang=en', 'Expand Testing — CTFL sample quiz')]),
        h('li', {}, [ext('https://trustedinstitute.com/topic/istqb-ctfl/testing-throughout-sdlc/', 'TrustEd Institute — Chapter 2 practice')]),
        h('li', {}, [ext('https://mockexamnetwork.com/exams/istqb-foundation/', 'Mock Exam Network — CTFL v4.0 practice')])
      ]),
      h('h2', { text: 'Extra video playlists' }),
      h('p', { text: 'Shared by Aysu. Check video explanations against the current syllabus; the playlist versions have not been verified.' }),
      h('ul', {}, [
        h('li', {}, [ext('https://www.youtube.com/watch?v=g_6HGXqTkw0&list=PLL34mf651faPON2szXlzCsTTYl3mh3s-T', 'Video playlist 1')]),
        h('li', {}, [ext('https://www.youtube.com/watch?v=Kal6nTTm2Vs&list=PLL34mf651faPxnFJqvdrJ7IwzZiYKA-WK', 'Video playlist 2')]),
        h('li', {}, [ext('https://www.youtube.com/watch?v=bIbkdmHJoHs&list=PLj5VKaW115t0LT-7DICjHkGuxdTEqFI91', 'Video playlist 3')])
      ]),
      h('p', {}, ['More details: ', ext(REPO_FILE + 'resources/README.md', 'resources on GitHub')])
    ]);
  }

  function pageProgress(syl) {
    return loadChapters(syl).then(function (contents) {
      var p = Progress.get();
      var lessonIds = contents.flatMap(function (c) { return c.topics.map(function (t) { return t.id; }); });
      var doneLessons = lessonIds.filter(function (id) { return p.lessons[id]; });
      var quizIds = Object.keys(p.quizzes);
      var weak = Progress.weakSections();
      var latest = null, best = null, attempts = 0;
      quizIds.forEach(function (id) {
        var q = p.quizzes[id];
        attempts += q.attempts;
        if (q.latest && (!latest || q.latest.date > latest.date)) latest = Object.assign({ title: q.title }, q.latest);
        if (q.best && (!best || q.best.pct > best.pct)) best = Object.assign({ title: q.title }, q.best);
      });

      var confirmBox = h('div', { id: 'reset-confirm', hidden: true, class: 'notice warn', role: 'alertdialog', 'aria-label': 'Confirm reset' }, [
        h('p', { text: Progress.current === Progress.guest ? 'Delete all saved progress in this browser? This cannot be undone.' : 'Reset progress on all your devices? This cannot be undone.' }),
        h('div', { class: 'btn-row' }, [
          h('button', { type: 'button', class: 'btn danger', id: 'btn-reset-yes', onclick: function () { Progress.reset(); route(); } }, ['Yes, reset my progress']),
          h('button', { type: 'button', class: 'btn secondary', id: 'btn-reset-no', onclick: function () { confirmBox.hidden = true; document.getElementById('btn-reset').focus(); } }, ['Cancel'])
        ])
      ]);

      function fmt(e) { return e ? e.correct + ' / ' + e.total + ' (' + e.pct + '%) — ' + e.title + ', ' + e.mode + ' mode' : 'No quiz yet'; }

      var resume = contents.flatMap(function (c) { return c.topics; }).find(function (topic) { return p.position?.path === '#/chapter/' + topic.id.split('.')[0] + '/' + topic.id; });
      setPage('My Progress', [
        completionMeter('Overall progress', available(syl).flatMap(function (ch) { return ch.sections; })),
        resume ? h('a', { class: 'btn secondary', href: p.position.path, text: 'Resume lesson ' + resume.id + ' — ' + resume.title }) : null,
        h('div', { class: 'notice' }, [
          Progress.current === Progress.guest ? 'Guest progress is saved in this browser only.' : 'Your account syncs completed lessons and quiz scores across devices.',
          Progress.storageAvailable ? null : h('strong', { text: ' Saving is blocked in this browser, so progress will be lost when you close the page.' })
        ]),
        h('div', { class: 'table-wrap' }, [h('table', { id: 'progress-table' }, [h('tbody', {}, [
          ['Completed lessons (available chapters)', doneLessons.length + ' / ' + lessonIds.length + (doneLessons.length ? ' — ' + doneLessons.join(', ') : '')],
          ['Completed quizzes', String(quizIds.length)],
          ['Latest quiz score', fmt(latest)],
          ['Best quiz score', fmt(best)],
          ['Number of attempts', String(attempts)],
          ['Topics that need improvement', weak.length ? weak.join(', ') + ' (latest result below 65%)' : 'None yet'],
          ['Personal readiness target', syl.exam.readinessTarget + ' / ' + syl.exam.questions + ' on three fresh mock exams (official pass mark: ' + syl.exam.passScore + ' / ' + syl.exam.questions + ')']
        ].map(function (r) { return h('tr', {}, [h('th', { scope: 'row', text: r[0] }), h('td', { text: r[1] })]); }))])]),
        h('div', { class: 'btn-row' }, [h('button', { type: 'button', class: 'btn secondary', id: 'btn-reset', onclick: function () { confirmBox.hidden = false; document.getElementById('btn-reset-no').focus(); } }, ['Reset progress'])]),
        confirmBox
      ]);
    });
  }

  function pageReport() {
    var base = REPO + '/issues/new?template=';
    setPage('Report an Issue', [
      h('p', { class: 'lead', text: 'Found a bug, a mistake in the content, or have an idea? Please open a GitHub issue.' }),
      h('div', { class: 'grid' }, [
        h('div', { class: 'card' }, [h('h3', { text: 'Bug report' }), h('p', { text: 'Something on the website does not work.' }), ext(base + 'bug_report.md', 'Report a bug')]),
        h('div', { class: 'card' }, [h('h3', { text: 'Content correction' }), h('p', { text: 'A lesson, question, or reference looks wrong.' }), ext(base + 'content_correction.md', 'Suggest a correction')]),
        h('div', { class: 'card' }, [h('h3', { text: 'Feature request' }), h('p', { text: 'An idea to make studying better.' }), ext(base + 'feature_request.md', 'Request a feature')])
      ]),
      h('p', { class: 'notice warn', text: 'Please never share real exam questions or exam dumps.' })
    ]);
  }

  function pageNotFound() {
    setPage('Page not found', [h('p', {}, ['This page does not exist. ', h('a', { href: '#/home' }, ['Go to Home'])])]);
  }

  /* ---------- router ---------- */

  function route() {
    visits++;
    var hash = location.hash || '#/home';
    var qIndex = hash.indexOf('?');
    var path = (qIndex >= 0 ? hash.slice(0, qIndex) : hash).replace(/^#\/?/, '');
    var params = new URLSearchParams(qIndex >= 0 ? hash.slice(qIndex + 1) : '');
    var parts = path.split('/');
    markNav();

    load('syllabus.json').then(function (syl) {
      if (!document.getElementById('nav-list').children.length) { buildNav(syl); markNav(); }
      switch (parts[0] || 'home') {
        case 'home': return pageHome(syl);
        case 'study-plan': return pageStudyPlan();
        case 'chapter': return pageChapter(syl, parseInt(parts[1], 10), parts[2]);
        case 'coverage': return pageCoverage(syl);
        case 'quizzes': return pageQuizzes(syl);
        case 'quiz': return pageQuiz(parts[1], params);
        case 'mock': return pageMock(parts[1]);
        case 'practice-exams': return pagePracticeExams(syl);
        case 'examples': return pageExamples();
        case 'glossary': return pageGlossary(syl);
        case 'resources': return pageResources();
        case 'progress': return pageProgress(syl);
        case 'report': return pageReport();
        default: return pageNotFound();
      }
    }).catch(showError);
  }

  // Only fine pointers need the card edge highlight.
  if (matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
    app.addEventListener('pointermove', function (event) {
      var card = event.target.closest('.card');
      if (!card) return;
      var rect = card.getBoundingClientRect();
      card.style.setProperty('--x', event.clientX - rect.left + 'px');
      card.style.setProperty('--y', event.clientY - rect.top + 'px');
    });
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('resize', wideTables);
  window.addEventListener('progress-refresh', function () {
    // Never restart an active quiz or move a reader back to the top of a lesson.
    if (location.hash === '#/progress' || location.hash === '#/chapter/1') route();
    else if (refreshLesson) refreshLesson();
    else if (refreshRings) refreshRings();
  });
  route();
})();
