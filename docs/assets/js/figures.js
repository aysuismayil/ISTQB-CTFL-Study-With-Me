/* Tables, state transition diagrams and calculations for questions and lessons.
   table:  { type: 'table', caption, columns: ['', 'R1'], rows: [['Member', 'T']] }   first cell of a row = row heading
   states: { type: 'states', caption, start: 'New', states: [{ name: 'New', col: 0, row: 0 }], transitions: [['New', 'pay', 'Paid']] }
   Every diagram also has a table with the same information. */
(function (root) {
  'use strict';

  /* Returns a list of problems. Empty list = figure is valid. Also used by tools/check-questions.js. */
  function validate(f) {
    var errors = [];
    if (!f || (f.type !== 'table' && f.type !== 'states')) return ['Figure: type must be table or states'];
    if (!f.caption) errors.push('Figure: caption is missing');
    if (f.type === 'table') {
      if (!Array.isArray(f.columns) || !Array.isArray(f.rows) || !f.rows.length) return errors.concat('Figure: columns and rows are missing');
      f.rows.forEach(function (r, i) {
        if (r.length !== f.columns.length) errors.push('Figure: row ' + (i + 1) + ' has ' + r.length + ' cells, not ' + f.columns.length);
      });
      return errors;
    }
    if (!Array.isArray(f.states) || !Array.isArray(f.transitions)) return errors.concat('Figure: states and transitions are missing');
    var names = f.states.map(function (s) { return s.name; });
    var places = f.states.map(function (s) { return s.col + ',' + s.row; });
    var seen = {};
    if (new Set(names).size !== names.length) errors.push('Figure: a state is there twice');
    if (new Set(places).size !== places.length) errors.push('Figure: two states are in the same place');
    if (names.indexOf(f.start) < 0) errors.push('Figure: start state "' + f.start + '" does not exist');
    f.transitions.forEach(function (t) {
      [t[0], t[2]].forEach(function (n) { if (names.indexOf(n) < 0) errors.push('Figure: state "' + n + '" does not exist'); });
      var key = t[0] + ' + ' + t[1];
      if (seen[key]) errors.push('Figure: "' + key + '" goes to two states');
      seen[key] = true;
    });
    return errors;
  }

  function calculationText(c) {
    return 'Calculation: ' + c.expression.replace(/\*/g, '×').replace(/\//g, '÷') + ' = ' + c.result;
  }

  function el(tag, attrs, children, ns) {
    var node = ns ? document.createElementNS(ns, tag) : document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    (children || []).forEach(function (c) { node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return node;
  }

  function table(captionId, columns, rows) {
    return el('table', { class: 'figure-table', 'aria-labelledby': captionId }, [
      el('thead', {}, [el('tr', {}, columns.map(function (c) { return c ? el('th', { scope: 'col' }, [c]) : el('td', {}, []); }))]),
      el('tbody', {}, rows.map(function (r) {
        return el('tr', {}, r.map(function (c, i) { return i ? el('td', {}, [c]) : el('th', { scope: 'row' }, [c]); }));
      }))
    ]);
  }

  /* Wide content scrolls inside its own box. The box takes keyboard focus, so arrow keys can scroll it. */
  function scrollBox(captionId, child) {
    return el('div', { class: 'table-wrap', role: 'region', 'aria-labelledby': captionId, tabindex: '0' }, [child]);
  }

  /* The caption is outside the box, so it does not move when the table scrolls. */
  function captionLine(text) { return el('p', { class: 'figure-caption', id: 'figure-' + (++counter) }, [text]); }

  var W = 96, H = 46, GAP_X = 164, GAP_Y = 112, LEFT = 34, PAD = 8, TOP = 36;
  var counter = 0;

  function diagram(f) {
    var NS = 'http://www.w3.org/2000/svg';
    var at = {}, id = 'arrow-' + (++counter);
    var cols = Math.max.apply(null, f.states.map(function (s) { return s.col; }));
    var rows = Math.max.apply(null, f.states.map(function (s) { return s.row; }));
    var width = cols * GAP_X + W + LEFT + PAD, height = rows * GAP_Y + H + TOP + PAD;
    f.states.forEach(function (s) { at[s.name] = { x: LEFT + W / 2 + s.col * GAP_X, y: TOP + H / 2 + s.row * GAP_Y }; });
    function s(tag, attrs, children) { return el(tag, attrs, children, NS); }
    function text(x, y, value, cls) { return s('text', { x: x, y: y, class: cls, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, [value]); }
    /* Point where a line from the middle of a box leaves the box. */
    function edge(p, dx, dy) {
      var k = Math.min(dx ? (W / 2 + 3) / Math.abs(dx) : Infinity, dy ? (H / 2 + 3) / Math.abs(dy) : Infinity);
      return { x: p.x + dx * k, y: p.y + dy * k };
    }
    var parts = [s('defs', {}, [s('marker', { id: id, viewBox: '0 0 10 10', refX: '9', refY: '5', markerWidth: '7', markerHeight: '7', orient: 'auto-start-reverse' }, [s('path', { d: 'M0 0L10 5L0 10z', class: 'figure-arrow' })])])];
    var labels = [];
    f.transitions.forEach(function (t) {
      var a = at[t[0]], b = at[t[2]], d, lx, ly;
      if (t[0] === t[2]) {
        var top = a.y - H / 2 - 3;
        d = 'M' + (a.x - 18) + ' ' + top + 'C' + (a.x - 24) + ' ' + (top - 28) + ' ' + (a.x + 24) + ' ' + (top - 28) + ' ' + (a.x + 18) + ' ' + top;
        lx = a.x; ly = top - 22;
      } else {
        var dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy);
        var back = f.transitions.some(function (u) { return u[0] === t[2] && u[2] === t[0]; });
        var bend = back ? 12 : 0, ox = -dy / len * bend, oy = dx / len * bend;
        var p = edge(a, dx, dy), q = edge(b, -dx, -dy);
        d = 'M' + (p.x + ox) + ' ' + (p.y + oy) + 'L' + (q.x + ox) + ' ' + (q.y + oy);
        lx = (p.x + q.x) / 2 + ox; ly = (p.y + q.y) / 2 + oy;
        if (Math.abs(dy) < 1) ly += oy > 0 ? 13 : -13; // beside the line, so the arrow stays visible
      }
      parts.push(s('path', { d: d, class: 'figure-line', 'marker-end': 'url(#' + id + ')' }));
      var w = t[1].length * 7.6 + 8;
      labels.push(s('rect', { x: lx - w / 2, y: ly - 10, width: w, height: 20, rx: 6, class: 'figure-label-bg' }), text(lx, ly, t[1], 'figure-label'));
    });
    var st = at[f.start];
    parts.push(s('circle', { cx: st.x - W / 2 - 25, cy: st.y, r: 5, class: 'figure-arrow' }), s('path', { d: 'M' + (st.x - W / 2 - 20) + ' ' + st.y + 'H' + (st.x - W / 2 - 3), class: 'figure-line', 'marker-end': 'url(#' + id + ')' }));
    f.states.forEach(function (n) {
      var p = at[n.name];
      parts.push(s('rect', { x: p.x - W / 2, y: p.y - H / 2, width: W, height: H, rx: 12, class: 'figure-state' }), text(p.x, p.y, n.name, 'figure-name'));
    });
    return s('svg', { viewBox: '0 0 ' + width + ' ' + height, width: width, height: height, class: 'figure-svg', role: 'img', 'aria-label': f.caption + '. The table below has the same information.' }, parts.concat(labels));
  }

  /* view = { open: true } keeps the text version open when a quiz draws the question again. */
  function render(f, view) {
    if (validate(f).length) return null;
    var title = captionLine(f.caption);
    if (f.type === 'table') return el('div', { class: 'figure' }, [title, scrollBox(title.id, table(title.id, f.columns, f.rows))]);
    var start = captionLine('Start state: ' + f.start);
    var details = el('details', { class: 'figure-text' }, [
      el('summary', {}, ['Show the diagram as a table']), start,
      scrollBox(start.id, table(start.id, ['From', 'Event', 'To'], f.transitions))
    ]);
    if (view) {
      details.open = !!view.open;
      details.addEventListener('toggle', function () { view.open = details.open; });
    }
    return el('div', { class: 'figure' }, [title, scrollBox(title.id, diagram(f)), details]);
  }

  var api = { validate: validate, render: render, calculationText: calculationText };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Figures = api;
})(typeof window !== 'undefined' ? window : this);
