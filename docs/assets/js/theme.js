// Apply the preference before first paint, independently of study progress.
(function () {
  'use strict';
  var key = 'swm-theme';
  var root = document.documentElement;
  try {
    if (localStorage.getItem(key) === 'dark') root.dataset.theme = 'dark';
  } catch (e) { /* Storage is optional. */ }

  if (!location.hash || location.hash === '#/home') {
    var art = document.createElement('link');
    art.rel = 'preload';
    art.as = 'image';
    art.href = 'assets/images/' + (root.dataset.theme === 'dark' ? 'evening' : 'morning') + '.webp';
    document.head.appendChild(art);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var button = document.getElementById('theme-toggle');
    button.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
    button.addEventListener('click', function () {
      var dark = root.dataset.theme !== 'dark';
      root.dataset.theme = dark ? 'dark' : 'light';
      button.setAttribute('aria-pressed', String(dark));
      try {
        localStorage.setItem(key, root.dataset.theme);
      } catch (e) { /* Keep the selected theme for this page. */ }
    });
  });
})();
