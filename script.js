(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var year = document.getElementById('currentYear');
    if (year) year.textContent = new Date().getFullYear();

    var header = document.getElementById('siteHeader');
    var toggle = document.querySelector('.nav-toggle');
    if (header && toggle) {
      var setOpen = function (open) {
        header.classList.toggle('nav-open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      };
      toggle.addEventListener('click', function (e) {
        e.stopPropagation();
        setOpen(!header.classList.contains('nav-open'));
      });
      document.addEventListener('click', function (e) {
        if (!header.contains(e.target)) setOpen(false);
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') setOpen(false);
      });
    }

    document.querySelectorAll('.toggle[data-target]').forEach(function (button) {
      button.addEventListener('click', function () {
        var box = document.querySelector(button.getAttribute('data-target'));
        if (!box) return;
        var open = box.classList.toggle('show');
        button.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
  });
})();
