/* ============================================================
   IMPRESSIVE REAL ESTATE LLC — Interactions
   Intro gate, nav, reveals, counters, carousel, WhatsApp form
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Configuration (edit WhatsApp messages here) ---------- */
  var WHATSAPP_NUMBER = "971507465012"; // +971 50 746 5012
  var waLink = function (msg) {
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);
  };
  window.ire = { waLink: waLink };

  /* ============================================================
     INTRO GATE — shows once per session (unless reduced motion)
     ============================================================ */
  var intro = document.getElementById("intro");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var introShown = sessionStorage.getItem("ire-intro-shown");

  function splitLetters(el) {
    var text = el.textContent;
    el.textContent = "";
    text.split("").forEach(function (ch) {
      var s = document.createElement("span");
      s.className = "letter";
      s.textContent = ch === " " ? "\u00A0" : ch;
      el.appendChild(s);
    });
  }

  function closeIntro() {
    if (!intro) return;
    intro.classList.add("done");
    sessionStorage.setItem("ire-intro-shown", "1");
    document.body.style.overflow = "";
  }

  if (intro) {
    var wordEl = intro.querySelector(".intro__word");
    if (wordEl) splitLetters(wordEl);

    if (reduceMotion || introShown) {
      intro.classList.add("done");
      document.body.style.overflow = "";
    } else {
      document.body.style.overflow = "hidden";
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          intro.classList.add("playing");
        });
      });

      var skipBtn = intro.querySelector(".intro__skip");
      var enterBtn = intro.querySelector(".intro__enter");
      if (skipBtn) skipBtn.addEventListener("click", closeIntro);
      if (enterBtn) enterBtn.addEventListener("click", closeIntro);
      // Auto-advance fallback after the sequence completes (~4.6s)
      setTimeout(closeIntro, 5200);
      // Escape key also closes
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeIntro();
      });
    }
  }

  /* ============================================================
     STICKY NAV
     ============================================================ */
  var nav = document.querySelector(".nav");
  var burger = document.querySelector(".nav__burger");
  var navLinks = document.querySelector(".nav__links");

  function onScroll() {
    if (nav) nav.classList.toggle("scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (burger && navLinks) {
    burger.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      burger.classList.toggle("open", open);
      document.body.style.overflow = open ? "hidden" : "";
    });
    navLinks.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        navLinks.classList.remove("open");
        burger.classList.remove("open");
        document.body.style.overflow = "";
      }
    });
  }

  /* ============================================================
     REVEAL ON SCROLL
     ============================================================ */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
    // Safety net: never leave content hidden
    setTimeout(function () {
      revealEls.forEach(function (el) { el.classList.add("in"); });
    }, 6000);
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ============================================================
     ANIMATED COUNTERS
     ============================================================ */
  var counters = document.querySelectorAll("[data-count]");
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var decimals = (el.getAttribute("data-decimals") || "0").length;
    var dur = 1800;
    var start = null;
    function tick(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  var countersDone = false;
  function snapCounters() {
    if (countersDone) return;
    countersDone = true;
    counters.forEach(function (el) {
      el.textContent = el.getAttribute("data-count");
    });
  }
  if ("IntersectionObserver" in window && counters.length) {
    var cio = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            animateCount(en.target);
            cio.unobserve(en.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach(function (el) { cio.observe(el); });
    // Safety net: never leave counters at 0
    setTimeout(snapCounters, 5000);
  } else {
    snapCounters();
  }

  /* ============================================================
     TESTIMONIAL CAROUSEL
     ============================================================ */
  var track = document.querySelector(".tst-track");
  var prevBtn = document.querySelector(".tst-prev");
  var nextBtn = document.querySelector(".tst-next");
  if (track && prevBtn && nextBtn) {
    function slide(dir) {
      var card = track.querySelector(".tst");
      if (!card) return;
      var step = card.offsetWidth + 24; // card + gap
      track.scrollBy({ left: dir * step, behavior: "smooth" });
    }
    prevBtn.addEventListener("click", function () { slide(-1); });
    nextBtn.addEventListener("click", function () { slide(1); });
  }

  /* ============================================================
     CONTACT FORM → WHATSAPP
     ============================================================ */
  var form = document.getElementById("enquiryForm");
  var success = document.getElementById("formSuccess");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      var name = (fd.get("name") || "").trim();
      var phone = (fd.get("phone") || "").trim();
      var interest = (fd.get("interest") || "Property in Dubai").trim();
      var area = (fd.get("area") || "").trim();
      var budget = (fd.get("budget") || "").trim();
      var message = (fd.get("message") || "").trim();

      var lines = [
        "Hello Impressive Real Estate, I would like to enquire about properties in Dubai.",
        "",
        "Name: " + name,
        "Phone: " + phone,
        "I'm interested in: " + interest,
        "Preferred area: " + (area || "Not specified"),
        "Budget: " + (budget || "Not specified"),
        "Message: " + (message || "—")
      ];
      var url = waLink(lines.join("\n"));

      if (success) {
        success.classList.add("show");
        success.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      form.reset();
      // Open WhatsApp in a new tab (allow popup blockers to see the user gesture)
      var w = window.open(url, "_blank");
      if (!w) window.location.href = url;
    });
  }

  /* ============================================================
     MISC
     ============================================================ */
  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Image fallback → branded placeholder
  document.querySelectorAll("img[data-fallback]").forEach(function (img) {
    var swap = function () {
      var fb = img.getAttribute("data-fallback");
      if (fb && img.src.indexOf(fb) === -1) {
        img.src = fb;
        img.style.objectFit = "cover";
      }
    };
    // Race guard: the image may have already failed before this listener attached
    if (img.complete && img.naturalWidth === 0) {
      swap();
    } else {
      img.addEventListener("error", swap);
    }
  });
})();
