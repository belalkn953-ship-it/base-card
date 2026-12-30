/* Independent section visibility fallback.
   Keeps the storefront layout navigable even if a later third-party script fails. */
(function () {
  'use strict';
  var sectionAliases = { games: 'shop' };
  function renderSection() {
    var hash = (window.location.hash || '').slice(1);
    var name = sectionAliases[hash] || hash;
    var sections = document.querySelectorAll('main [data-main-section]');
    var home = document.getElementById('sectionHome');
    var known = false;

    if (name) {
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].getAttribute('data-main-section') === name) {
          known = true;
          break;
        }
      }
    }

    var active = known ? name : '';
    document.body.classList.toggle('inside-section', !!active);

    for (var j = 0; j < sections.length; j++) {
      var show = !!active && sections[j].getAttribute('data-main-section') === active;
      sections[j].classList.toggle('section-hidden', !show);
      sections[j].style.display = show ? 'block' : 'none';
      sections[j].setAttribute('aria-hidden', show ? 'false' : 'true');
    }

    if (home) {
      home.classList.toggle('section-hidden', !!active);
      home.style.display = active ? 'none' : 'block';
      home.setAttribute('aria-hidden', active ? 'true' : 'false');
    }

    var back = document.getElementById('sectionBack');
    if (back) {
      back.classList.toggle('hidden', !active);
      back.style.display = active ? 'flex' : 'none';
    }
  }

  window.addEventListener('hashchange', renderSection);
  window.addEventListener('popstate', renderSection);
  renderSection();
})();
