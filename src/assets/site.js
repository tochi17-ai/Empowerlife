/* Empower Life Skills — shared behaviour
   Mobile menu, scroll reveal, and the scaffolding rig on the support model. */

(function () {
  'use strict';

  /* ---------------------------------------------------------------
     Mobile navigation
     Opens on button, closes on Escape, on outside click, on link
     activation, and automatically if the viewport widens past the
     breakpoint while the panel is open.
     --------------------------------------------------------------- */
  var toggle = document.querySelector('.navtoggle');
  var nav = document.getElementById('mainnav');

  function closeMenu(returnFocus) {
    if (!nav) return;
    nav.classList.remove('open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    if (returnFocus && toggle) toggle.focus();
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        var first = nav.querySelector('a');
        if (first) first.focus();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) closeMenu(true);
    });

    document.addEventListener('click', function (e) {
      if (nav.classList.contains('open') && !e.target.closest('.masthead')) {
        closeMenu(false);
      }
    });

    Array.prototype.forEach.call(nav.querySelectorAll('a'), function (a) {
      a.addEventListener('click', function () { closeMenu(false); });
    });

    var mq = window.matchMedia('(min-width: 961px)');
    var onChange = function (e) { if (e.matches) closeMenu(false); };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }

  /* ---------------------------------------------------------------
     Scaffolding rig: posts start solid and thin toward independence
     --------------------------------------------------------------- */
  /* The five stops are lifted straight from the logo mark, so the rig reads as
     an extension of the brand rather than a separate graphic. */
  var STOPS = [[19,59,58], [47,83,81], [200,156,61], [218,182,108], [237,224,192]];

  function fade(t) {
    var x = t * (STOPS.length - 1);
    var i = Math.min(Math.floor(x), STOPS.length - 2);
    var f = x - i, a = STOPS[i], b = STOPS[i + 1];
    return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * f) + ','
                  + Math.round(a[1] + (b[1] - a[1]) * f) + ','
                  + Math.round(a[2] + (b[2] - a[2]) * f) + ')';
  }

  var rig = document.querySelector('.posts');
  if (rig && !rig.childElementCount) {
    var count = window.innerWidth < 640 ? 22 : 40;
    for (var i = 0; i < count; i++) {
      var t = i / (count - 1);
      var post = document.createElement('span');
      post.className = 'post';
      post.style.height = (100 - Math.pow(t, 1.5) * 78) + '%';
      post.style.background = fade(t);
      post.style.transitionDelay = (i * 26) + 'ms';
      rig.appendChild(post);
    }
  }

  /* ---------------------------------------------------------------
     Scroll reveal
     --------------------------------------------------------------- */
  var targets = document.querySelectorAll('.rv, .rig');

  if (!('IntersectionObserver' in window)) {
    Array.prototype.forEach.call(targets, function (el) { el.classList.add('on'); });
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('on');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  Array.prototype.forEach.call(targets, function (el) { io.observe(el); });

  /* Safety net: anything already in view after load gets revealed, so a
     failed observer can never leave a section permanently invisible. */
  window.addEventListener('load', function () {
    setTimeout(function () {
      Array.prototype.forEach.call(targets, function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight) el.classList.add('on');
      });
    }, 300);
  });
})();
