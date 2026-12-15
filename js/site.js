(function () {
  var root = document.documentElement;
  var titles = {
    pt: "Alecrim Restaurante | Almoço e catering em Vila Real de Santo António",
    en: "Alecrim Restaurant | Lunch and catering in Vila Real de Santo António"
  };
  var descriptions = {
    pt: "Alecrim, restaurante e take-away em Vila Real de Santo António. Almoço em VRSA, sandes, saladas, hambúrgueres e catering para eventos.",
    en: "Alecrim, a restaurant and take-away in Vila Real de Santo António. Lunch in VRSA, sandwiches, salads, burgers and catering for events."
  };

  var desc = document.querySelector('meta[name="description"]');
  var nav = document.getElementById("nav");
  var toggle = document.querySelector(".nav-toggle");
  var langGroup = document.querySelector(".lang");

  function setLang(lang) {
    if (lang !== "en" && lang !== "pt") lang = "pt";
    root.lang = lang;
    document.title = titles[lang];
    if (desc) desc.setAttribute("content", descriptions[lang]);
    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-set-lang") === lang ? "true" : "false");
    });
    if (langGroup) {
      langGroup.setAttribute("aria-label", lang === "en" ? "Language" : "Idioma");
    }
    document.querySelectorAll("img[data-alt-en]").forEach(function (img) {
      if (!img.getAttribute("data-alt-pt")) img.setAttribute("data-alt-pt", img.alt);
      img.alt = lang === "en" ? img.getAttribute("data-alt-en") : img.getAttribute("data-alt-pt");
    });
    document.querySelectorAll("[data-aria-en]").forEach(function (el) {
      if (!el.getAttribute("data-aria-pt")) el.setAttribute("data-aria-pt", el.getAttribute("aria-label") || "");
      el.setAttribute("aria-label", lang === "en" ? el.getAttribute("data-aria-en") : el.getAttribute("data-aria-pt"));
    });
    document.querySelectorAll("[data-title-en]").forEach(function (el) {
      if (!el.getAttribute("data-title-pt")) el.setAttribute("data-title-pt", el.getAttribute("title") || "");
      var next = lang === "en" ? el.getAttribute("data-title-en") : el.getAttribute("data-title-pt");
      if (el.tagName === "IFRAME") el.title = next;
      else el.setAttribute("title", next);
    });
    try {
      localStorage.setItem("alecrim-lang", lang);
    } catch (e) {}
  }

  document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLang(btn.getAttribute("data-set-lang"));
    });
  });

  setLang(root.lang === "en" ? "en" : "pt");

  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("nav-open");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      if (open) {
        closeNav();
      } else {
        nav.classList.add("is-open");
        toggle.setAttribute("aria-expanded", "true");
        document.body.classList.add("nav-open");
        var first = nav.querySelector("a");
        if (first) first.focus();
      }
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });
  }

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var nodes = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    nodes.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    nodes.forEach(function (el) { io.observe(el); });
  }
})();
