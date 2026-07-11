/* فضيات خوخة — motion layer. Vanilla, transform/opacity only, 60fps. */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Condensing sticky header ---------- */
  var header = document.getElementById("siteHeader");
  var lastCondensed = null;
  function onScrollHeader() {
    var condensed = window.scrollY > 24;
    if (condensed !== lastCondensed) {
      header.classList.toggle("condensed", condensed);
      lastCondensed = condensed;
    }
  }
  onScrollHeader();

  /* ---------- Scroll-reveal via IntersectionObserver ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

    /* subtle per-group stagger for card grids */
    reveals.forEach(function (el) {
      var parent = el.parentElement;
      if (parent && (parent.classList.contains("col-grid") || parent.classList.contains("gal-grid"))) {
        var i = Array.prototype.indexOf.call(parent.children, el);
        el.style.transitionDelay = Math.min(i * 70, 420) + "ms";
      }
      io.observe(el);
    });
  }

  /* ---------- Gentle gallery parallax (rAF, transform only) ---------- */
  var parallax = Array.prototype.slice.call(document.querySelectorAll("[data-parallax] img"));
  var ticking = false;

  function applyParallax() {
    var vh = window.innerHeight;
    parallax.forEach(function (img) {
      var rect = img.getBoundingClientRect();
      if (rect.bottom < -40 || rect.top > vh + 40) return;
      var center = rect.top + rect.height / 2;
      var offset = (center - vh / 2) / vh;      // -0.5 .. 0.5
      var shift = Math.max(-14, Math.min(14, -offset * 22));
      img.style.transform = "translate3d(0," + shift.toFixed(2) + "px,0) scale(1.06)";
    });
    ticking = false;
  }

  function requestTick() {
    if (!ticking) { window.requestAnimationFrame(applyParallax); ticking = true; }
  }

  /* ---------- Unified scroll handler ---------- */
  function onScroll() {
    onScrollHeader();
    if (!reduce && parallax.length) requestTick();
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", function () { if (!reduce) requestTick(); }, { passive: true });

  if (!reduce && parallax.length) {
    parallax.forEach(function (img) { img.style.willChange = "transform"; });
    applyParallax();
  }

  /* ---------- Smooth-scroll for in-page anchors (RTL-safe, offset for header) ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = link.getAttribute("href");
      if (id === "#" || id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.pageYOffset - 64;
      window.scrollTo({ top: top, behavior: reduce ? "auto" : "smooth" });
      history.replaceState(null, "", id);
    });
  });
})();
