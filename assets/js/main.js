/* EL GHAWY MARITIME - homepage demo
   Small progressive enhancement: mobile menu toggle.
   The page works without this script; links still jump to sections. */
(function () {
  'use strict';

  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('site-nav');
  if (!toggle || !menu) {
    return;
  }

  var mobileQuery = window.matchMedia('(max-width: 899px)');

  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (mobileQuery.matches) {
      menu.hidden = !open;
    }
  }

  function syncToViewport() {
    // Desktop: the menu is always visible and the toggle is hidden.
    if (!mobileQuery.matches) {
      menu.hidden = false;
      toggle.setAttribute('aria-expanded', 'false');
    } else {
      setOpen(false);
    }
  }

  toggle.addEventListener('click', function () {
    var isOpen = toggle.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  // Close the mobile menu after choosing a link.
  menu.addEventListener('click', function (event) {
    if (event.target.closest('a') && mobileQuery.matches) {
      setOpen(false);
    }
  });

  // Close with the Escape key.
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });

  if (typeof mobileQuery.addEventListener === 'function') {
    mobileQuery.addEventListener('change', syncToViewport);
  } else {
    mobileQuery.addListener(syncToViewport);
  }

  syncToViewport();
})();
