// Header dropdowns: only one open at a time; close on outside click or Escape.
(function () {
  var buttons = document.querySelectorAll('[data-dropdown]');
  function closeAll(except) {
    buttons.forEach(function (b) {
      if (b === except) return;
      b.setAttribute('aria-expanded', 'false');
      var p = document.getElementById(b.getAttribute('data-dropdown'));
      if (p) p.hidden = true;
    });
  }
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var panel = document.getElementById(btn.getAttribute('data-dropdown'));
      var open = btn.getAttribute('aria-expanded') === 'true';
      closeAll(btn);
      btn.setAttribute('aria-expanded', String(!open));
      panel.hidden = open;
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('[data-dropdown-panel]')) closeAll();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAll();
  });

  // Accordions: within a [data-accordion] group, one item open at a time.
  document.querySelectorAll('[data-accordion]').forEach(function (group) {
    var toggles = group.querySelectorAll('[data-toggle]');
    toggles.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var open = btn.getAttribute('aria-expanded') === 'true';
        toggles.forEach(function (b) {
          b.setAttribute('aria-expanded', 'false');
          document.getElementById(b.getAttribute('data-toggle')).hidden = true;
          var m = b.querySelector('[data-mark]');
          if (m) m.textContent = '+';
        });
        if (!open) {
          btn.setAttribute('aria-expanded', 'true');
          document.getElementById(btn.getAttribute('data-toggle')).hidden = false;
          var m = btn.querySelector('[data-mark]');
          if (m) m.textContent = '−';
        }
      });
    });
  });
})();
