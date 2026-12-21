(function () {
  var patterns = {
    '4-2': { dots: [1, 1, 1, 1, 0, 0, 1], labelKey: 'home.cycle.4-2.label', metaKey: 'home.cycle.4-2.meta' },
    '3-3': { dots: [1, 1, 1, 0, 0, 0, 1], labelKey: 'home.cycle.3-3.label', metaKey: 'home.cycle.3-3.meta' },
    'week': { dots: [1, 1, 1, 1, 1, 0, 0], labelKey: 'home.cycle.week.label', metaKey: 'home.cycle.week.meta' },
  };
  var activeCycle = '4-2';

  function init() {
    var buttons = document.querySelectorAll('.cycle-btn');
    var dots = document.querySelectorAll('#weekStrip .day-dot');
    var shiftLabel = document.getElementById('shiftLabel');
    var shiftMeta = document.getElementById('shiftMeta');
    if (!buttons.length || !shiftLabel || !shiftMeta) return;

    function renderCycle(cycleId) {
      var cfg = patterns[cycleId];
      if (!cfg) return;
      activeCycle = cycleId;
      var t = window.VonyxI18n && window.VonyxI18n.t;
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.cycle === cycleId)); });
      dots.forEach(function (dot, i) {
        dot.className = 'day-dot ' + (cfg.dots[i] ? 'is-on' : 'is-off');
      });
      if (t) {
        shiftLabel.textContent = t(cfg.labelKey);
        shiftMeta.textContent = t(cfg.metaKey);
      }
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        renderCycle(btn.dataset.cycle);
      });
    });

    document.addEventListener('vonyx:langchange', function () {
      renderCycle(activeCycle);
    });

    renderCycle(activeCycle);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
