/* MaeMetrics product-site kit — shared behaviour (no dependencies).
   - scroll progress bar + nav "scrolled" state
   - reveal-on-scroll (.reveal, data-d stagger) with a hard fallback so
     nothing can stay hidden if IntersectionObserver is missing or slow
   - spotlight hover on .tile/.fcard/.spotlight (sets --mx/--my)
   Reduced motion: reveals show instantly, listeners still harmless. */
(function () {
  document.documentElement.classList.add('js');
  var reduce = false;
  try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  /* Scroll progress + sticky nav state */
  var prog = document.querySelector('.progress');
  var nav = document.querySelector('.nav');
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    if (prog) prog.style.transform = 'scaleX(' + (max > 0 ? h.scrollTop / max : 0) + ')';
    if (nav) nav.classList.toggle('scrolled', h.scrollTop > 8);
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* Reveal on scroll */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) { entries[i].target.classList.add('in'); io.unobserve(entries[i].target); }
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }
  /* guarantee: nothing stays hidden (slow devices, missed frames, print) */
  setTimeout(function () {
    document.querySelectorAll('.reveal:not(.in)').forEach(function (el) { el.classList.add('in'); });
  }, 4000);

  /* Pointer spotlight on tiles */
  function bindSpotlight() {
    document.querySelectorAll('.tile, .spotlight').forEach(function (t) {
      if (t.__spot) return;
      t.__spot = true;
      t.addEventListener('pointermove', function (ev) {
        var r = t.getBoundingClientRect();
        t.style.setProperty('--mx', (ev.clientX - r.left) + 'px');
        t.style.setProperty('--my', (ev.clientY - r.top) + 'px');
      });
    });
  }
  bindSpotlight();

  /* Card keyboard/pointer reveal for hash links landing mid-page */
  if (location.hash) setTimeout(onScroll, 50);
})();
