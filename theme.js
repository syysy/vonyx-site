(function () {
  var STORAGE_KEY = 'vonyx_theme';
  var root = document.documentElement;
  var mq = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');

  function getInitialTheme() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (_) {}
    return mq && mq.matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    var btn = document.getElementById('themeToggle');
    if (!btn) return;
    var isDark = theme === 'dark';
    var t = window.VonyxI18n && window.VonyxI18n.t;
    btn.setAttribute('aria-pressed', String(isDark));
    btn.setAttribute(
      'aria-label',
      t
        ? t(isDark ? 'theme.aria.toLight' : 'theme.aria.toDark')
        : (isDark ? 'Activer le mode clair' : 'Activer le mode sombre')
    );
    btn.textContent = t
      ? t(isDark ? 'theme.light' : 'theme.dark')
      : (isDark ? '☀ Clair' : '☾ Sombre');
  }

  applyTheme(getInitialTheme());

  document.addEventListener('vonyx:langchange', function () {
    applyTheme(root.dataset.theme || getInitialTheme());
  });

  document.addEventListener('DOMContentLoaded', function () {
    applyTheme(root.dataset.theme || getInitialTheme());
    var btn = document.getElementById('themeToggle');
    if (btn) {
      btn.addEventListener('click', function () {
        var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch (_) {}
        applyTheme(next);
      });
    }
    if (mq && mq.addEventListener) {
      mq.addEventListener('change', function (e) {
        try {
          if (localStorage.getItem(STORAGE_KEY)) return;
        } catch (_) {}
        applyTheme(e.matches ? 'dark' : 'light');
      });
    }
  });
})();
