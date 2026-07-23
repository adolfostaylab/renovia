/* ============================================================
   renovia — main.js  (vanilla, no dependencies)
   ============================================================ */
(function () {
  "use strict";

  /* -----------------------------------------------------------
     CONTACT CONFIG — swap these before shipping.
     · email    : where "Hablemos" / the form / footer mail go.
     · whatsapp : full number, country code first, digits only.
                  ⚠️ PLACEHOLDER — replace with the real line.
     · linkedin : verified in a normal browser (bots get HTTP 999).
     ----------------------------------------------------------- */
  var CONFIG = {
    email: "adolfo@renovia.mx",
    whatsapp: "525534001615", // +52 55 3400 1615 (per brief). ⚠️ confirm the real line before launch.
    linkedin: "https://www.linkedin.com/in/adolfohernande"
  };

  var WA_MSG = {
    es: "Hola, me interesa el inventario disponible.",
    en: "Hi, I'm interested in the available inventory."
  };

  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ===========================================================
     1. LANGUAGE  (ES default · EN secondary)
     =========================================================== */
  var langNodes = $$("[data-es]");
  var currentLang = "es";

  function applyLang(lang) {
    currentLang = lang === "en" ? "en" : "es";
    document.documentElement.lang = currentLang;

    langNodes.forEach(function (el) {
      var val = el.getAttribute("data-" + currentLang);
      if (val == null) return;
      if (el.childElementCount === 0) {
        el.textContent = val;
      } else if (el.tagName === "A" || el.tagName === "BUTTON") {
        el.setAttribute("aria-label", val); // wrapper with icon children
      }
    });

    $$(".lang-btn").forEach(function (b) {
      var on = b.getAttribute("data-lang") === currentLang;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });

    try { localStorage.setItem("renovia-lang", currentLang); } catch (e) {}
    wireContacts(); // refresh prefilled messages for the active language
  }

  $$(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLang(btn.getAttribute("data-lang"));
    });
  });

  var saved = null;
  try { saved = localStorage.getItem("renovia-lang"); } catch (e) {}
  if (!saved && (navigator.language || "").toLowerCase().indexOf("en") === 0) saved = "en";

  /* ===========================================================
     2. CONTACT WIRING  (WhatsApp · email · footer)
     =========================================================== */
  function wireContacts() {
    var msg = encodeURIComponent(WA_MSG[currentLang]);
    var digits = CONFIG.whatsapp.replace(/[^0-9]/g, "");
    var waHref = "https://wa.me/" + digits + "?text=" + msg;

    $$("[data-wa]").forEach(function (a) {
      a.setAttribute("href", waHref);
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");
    });

    var mailSubject = currentLang === "en" ? "renovia — Let's talk" : "renovia — Hablemos";
    $$("[data-email]").forEach(function (a) {
      a.setAttribute("href", "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent(mailSubject));
    });
    $$("[data-email-inline]").forEach(function (a) {
      a.setAttribute("href", "mailto:" + CONFIG.email);
    });
  }

  /* ===========================================================
     3. FINAL FORM → mailto  (a booked call, not a waitlist)
     =========================================================== */
  var form = $("[data-form]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var el = form.elements;
      var val = function (n) { return el[n] && el[n].value ? el[n].value.trim() : ""; };
      var data = {
        name: val("name"),
        company: val("company"),
        role: val("role"),
        contact: val("contact")
      };
      var hint = $("[data-form-hint]");

      if (!data.name || !data.company || !data.contact) {
        if (hint) {
          hint.textContent = currentLang === "en"
            ? "Please add your name, company and a way to reach you."
            : "Añade tu nombre, empresa y un dato de contacto.";
          hint.removeAttribute("data-state");
        }
        return;
      }

      var L = currentLang === "en";
      var subject = L ? "renovia — Call request" : "renovia — Solicitud de llamada";
      var body =
        (L ? "Name" : "Nombre") + ": " + data.name + "\n" +
        (L ? "Hotel / company" : "Hotel o empresa") + ": " + data.company + "\n" +
        (L ? "Role" : "Cargo") + ": " + (data.role || "—") + "\n" +
        (L ? "Contact" : "Contacto") + ": " + data.contact + "\n";

      window.location.href = "mailto:" + CONFIG.email +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      if (hint) {
        hint.textContent = L
          ? "Opening your email client — just hit send."
          : "Abrimos tu correo — solo dale enviar.";
        hint.setAttribute("data-state", "sent");
      }
    });
  }

  /* ===========================================================
     4. NAV — scroll state + mobile menu
     =========================================================== */
  var nav = $("[data-nav]");
  function onScroll() {
    if (nav) nav.setAttribute("data-scrolled", window.scrollY > 8 ? "true" : "false");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var menuBtn = $(".menu-btn");
  var mobileMenu = $("#mobile-menu");
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", function () {
      var open = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", open ? "false" : "true");
      menuBtn.setAttribute("aria-label", open ? "Abrir menú" : "Cerrar menú");
      mobileMenu.hidden = open;
    });
    $$("#mobile-menu a").forEach(function (a) {
      a.addEventListener("click", function () {
        menuBtn.setAttribute("aria-expanded", "false");
        mobileMenu.hidden = true;
      });
    });
  }

  /* ===========================================================
     5. SCROLL REVEALS
     =========================================================== */
  var reveals = $$("[data-reveal]");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ===========================================================
     6. PORTRAIT — reveal only once the real image loads
     =========================================================== */
  var portrait = $("[data-portrait]");
  if (portrait) {
    var img = $(".portrait-img", portrait);
    if (img) {
      var markLoaded = function () {
        if (img.naturalWidth > 1) portrait.classList.add("is-loaded");
      };
      if (img.complete) markLoaded();
      img.addEventListener("load", markLoaded);
      // on error the styled fallback simply stays visible
    }
  }

  /* ===========================================================
     7. LA VÍA — the one orchestrated motion moment
        Assets travel origin(cool) → destination(warm),
        tinting from dormant to recovered along the route.
     =========================================================== */
  function lerp(a, b, t) { return a + (b - a) * t; }
  function mix(c1, c2, t) {
    return "rgb(" +
      Math.round(lerp(c1[0], c2[0], t)) + "," +
      Math.round(lerp(c1[1], c2[1], t)) + "," +
      Math.round(lerp(c1[2], c2[2], t)) + ")";
  }
  var COOL = [203, 219, 209];   // pine-100 #CBDBD1 — dormant, over dark
  var WARM = [217, 183, 126];   // brass-300 #D9B77E — recovered

  function initVia() {
    var svg = $("[data-via]");
    if (!svg) return;
    var group = $(".via-assets", svg);
    var pathEls = ["#viaA", "#viaB", "#viaC"].map(function (id) { return $(id, svg); });
    if (!group || pathEls.some(function (p) { return !p; })) return;

    var svgNS = "http://www.w3.org/2000/svg";
    var lengths = pathEls.map(function (p) { return p.getTotalLength(); });
    var durations = [7600, 9200, 6600];
    var offsets = [0, 0.42, 0.74];

    var assets = pathEls.map(function () {
      var g = document.createElementNS(svgNS, "g");
      var halo = document.createElementNS(svgNS, "circle");
      halo.setAttribute("r", "10");
      halo.setAttribute("class", "via-asset-halo");
      var dot = document.createElementNS(svgNS, "circle");
      dot.setAttribute("r", "4.5");
      dot.setAttribute("class", "via-asset");
      g.appendChild(halo);
      g.appendChild(dot);
      group.appendChild(g);
      return { g: g, dot: dot };
    });

    function place(i, prog) {
      var pt = pathEls[i].getPointAtLength(prog * lengths[i]);
      var a = assets[i];
      a.g.setAttribute("transform", "translate(" + pt.x.toFixed(2) + "," + pt.y.toFixed(2) + ")");
      a.dot.setAttribute("fill", mix(COOL, WARM, prog));
      // soft fade in/out at the route ends
      var op = 1;
      if (prog < 0.08) op = prog / 0.08;
      else if (prog > 0.9) op = (1 - prog) / 0.1;
      a.g.setAttribute("opacity", Math.max(0, Math.min(1, op)).toFixed(3));
    }

    if (prefersReduced) {
      assets.forEach(function (_, i) { place(i, 0.9); });
      return;
    }

    var running = false, start = null, raf = null;
    function frame(now) {
      if (!start) start = now;
      var t = now - start;
      for (var i = 0; i < assets.length; i++) {
        var prog = ((t / durations[i]) + offsets[i]) % 1;
        place(i, prog);
      }
      raf = requestAnimationFrame(frame);
    }
    function run() { if (!running && !document.hidden) { running = true; start = null; raf = requestAnimationFrame(frame); } }
    function stop() { running = false; if (raf) cancelAnimationFrame(raf); }

    // only animate while the hero is on screen
    if ("IntersectionObserver" in window) {
      var vio = new IntersectionObserver(function (entries) {
        entries[0].isIntersecting ? run() : stop();
      }, { threshold: 0.05 });
      vio.observe(svg);
    } else { run(); }

    document.addEventListener("visibilitychange", function () {
      document.hidden ? stop() : run();
    });
  }

  /* ===========================================================
     8. INIT
     =========================================================== */
  applyLang(saved || "es");
  var yearEl = $("[data-year]");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  if (document.readyState === "complete") initVia();
  else window.addEventListener("load", initVia);
})();
