/* ==========================================================================
   Natalia Rosa — scripts do site (JS puro, sem dependências)
   ========================================================================== */
(function () {
  "use strict";

  /* ---------- CONFIGURAÇÃO — TROCAR ---------- */
  // Número do WhatsApp com DDI + DDD, só dígitos.
  var WHATSAPP_NUMBER = "5511999999999"; // TROCAR pelo número real
  var WHATSAPP_DEFAULT_MSG = "Olá, Natalia! Vim pelo site e gostaria de conversar sobre um projeto.";

  var THEMES = { "1": "Terracota", "2": "Pêssego", "3": "Verde" };
  var THEME_COLORS = { "1": "#A3553E", "2": "#F7D1B9", "3": "#567671" };
  var STORAGE_KEY = "nr-theme";

  var root = document.documentElement;
  root.classList.add("js");

  function waLink(msg) {
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg || WHATSAPP_DEFAULT_MSG);
  }

  /* ---------- Tema / logo ---------- */
  function currentTheme() {
    var t = root.getAttribute("data-theme");
    return THEMES[t] ? t : "1";
  }

  function renderLogos(theme) {
    var logos = window.NR_LOGOS && window.NR_LOGOS[theme];
    if (!logos) return;
    document.querySelectorAll("[data-logo]").forEach(function (el) {
      var kind = el.getAttribute("data-logo");
      if (logos[kind]) el.innerHTML = logos[kind];
    });
  }

  function renderSwitcherLogos() {
    if (!window.NR_LOGOS) return;
    document.querySelectorAll("[data-logo-fixed]").forEach(function (el) {
      var parts = el.getAttribute("data-logo-fixed").split(":");
      var logo = window.NR_LOGOS[parts[0]] && window.NR_LOGOS[parts[0]][parts[1]];
      if (logo) el.innerHTML = logo;
    });
  }

  function setTheme(theme, persist) {
    if (!THEMES[theme]) theme = "1";
    root.setAttribute("data-theme", theme);
    if (persist !== false) {
      try { localStorage.setItem(STORAGE_KEY, theme); } catch (e) { /* modo privado */ }
    }
    renderLogos(theme);
    document.querySelectorAll("[data-set-theme]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-set-theme") === theme));
    });
    var label = document.querySelector("[data-theme-name]");
    if (label) label.textContent = THEMES[theme];
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", THEME_COLORS[theme]);
  }

  // ?tema=2 na URL permite enviar um link já com a proposta escolhida
  var urlTheme = new URLSearchParams(location.search).get("tema");
  setTheme(THEMES[urlTheme] ? urlTheme : currentTheme(), !!THEMES[urlTheme]);
  renderSwitcherLogos();

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-set-theme]");
    if (btn) setTheme(btn.getAttribute("data-set-theme"));
  });

  var switcher = document.querySelector(".theme-switcher");
  if (switcher) {
    var head = switcher.querySelector(".theme-switcher-head");
    var pref = null;
    try { pref = localStorage.getItem("nr-switcher-collapsed"); } catch (e) {}
    // no celular começa recolhido para não cobrir o conteúdo
    if (pref === "1" || (pref === null && window.innerWidth < 600)) switcher.classList.add("is-collapsed");
    head.setAttribute("aria-expanded", String(!switcher.classList.contains("is-collapsed")));
    head.addEventListener("click", function () {
      var collapsed = switcher.classList.toggle("is-collapsed");
      head.setAttribute("aria-expanded", String(!collapsed));
      try { localStorage.setItem("nr-switcher-collapsed", collapsed ? "1" : "0"); } catch (e) {}
    });
  }

  /* ---------- Links de WhatsApp ---------- */
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    a.href = waLink(a.getAttribute("data-wa") || WHATSAPP_DEFAULT_MSG);
    a.target = "_blank";
    a.rel = "noopener";
  });

  /* ---------- Header ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var navToggle = document.querySelector(".nav-toggle");
  if (navToggle) {
    navToggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    document.querySelectorAll(".nav a").forEach(function (a) {
      a.addEventListener("click", function () {
        document.body.classList.remove("nav-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Revelar ao rolar ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Contadores ---------- */
  var counters = document.querySelectorAll("[data-count]");
  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var prefix = el.getAttribute("data-prefix") || "";
    var start = null, dur = 1600;
    function tick(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + Math.round(target * eased);
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    counters.forEach(function (el) { el.textContent = (el.getAttribute("data-prefix") || "") + el.getAttribute("data-count"); });
  } else if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { animateCount(en.target); cio.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  /* ---------- Parallax leve ---------- */
  var parallax = document.querySelectorAll("[data-parallax]");
  if (parallax.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var ticking = false;
    var update = function () {
      parallax.forEach(function (img) {
        var r = img.parentElement.getBoundingClientRect();
        var progress = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
        img.style.transform = "translateY(" + (progress * -60 - 40) + "px)";
      });
      ticking = false;
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    update();
  }

  /* ---------- Ano no rodapé ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Modal de orçamento (5 etapas → WhatsApp) ---------- */
  var modal = document.getElementById("orcamento");
  if (modal) {
    var form = modal.querySelector("form");
    var steps = Array.prototype.slice.call(form.querySelectorAll(".form-step"));
    var bar = modal.querySelector(".progress span");
    var stepLabel = modal.querySelector("[data-step-label]");
    var errorEl = modal.querySelector(".error");
    var btnBack = modal.querySelector("[data-back]");
    var btnNext = modal.querySelector("[data-next]");
    var btnSend = modal.querySelector("[data-send]");
    var success = modal.querySelector(".form-success");
    var actions = modal.querySelector(".form-actions");
    var progressWrap = modal.querySelector(".progress");
    var index = 0;
    var lastFocus = null;

    var showStep = function (i) {
      index = i;
      steps.forEach(function (s, n) { s.classList.toggle("is-active", n === i); });
      bar.style.width = ((i + 1) / steps.length * 100) + "%";
      stepLabel.textContent = "Etapa " + (i + 1) + " de " + steps.length;
      btnBack.hidden = i === 0;
      btnNext.hidden = i === steps.length - 1;
      btnSend.hidden = i !== steps.length - 1;
      errorEl.textContent = "";
      var first = steps[i].querySelector("input, select, textarea");
      if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 60);
    };

    var validateStep = function (i) {
      var s = steps[i];
      var groups = {};
      var msg = "";
      s.querySelectorAll("[required]").forEach(function (el) {
        if (msg) return;
        if (el.type === "radio" || el.type === "checkbox" && el.name && s.querySelectorAll('[name="' + el.name + '"]').length > 1) {
          if (groups[el.name]) return;
          groups[el.name] = true;
          if (!s.querySelector('[name="' + el.name + '"]:checked')) msg = el.getAttribute("data-error") || "Escolha uma opção para continuar.";
        } else if (el.type === "checkbox") {
          if (!el.checked) msg = el.getAttribute("data-error") || "Marque esta opção para continuar.";
        } else if (!el.value.trim() || (el.pattern && !new RegExp("^(?:" + el.pattern + ")$").test(el.value.trim())) || (el.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()))) {
          msg = el.getAttribute("data-error") || "Preencha este campo para continuar.";
          el.focus();
        }
      });
      // grupo de checkboxes com mínimo de 1 marcado
      s.querySelectorAll("[data-min-one]").forEach(function (g) {
        if (msg) return;
        if (!g.querySelector("input:checked")) msg = g.getAttribute("data-min-one");
      });
      errorEl.textContent = msg;
      return !msg;
    };

    var values = function (name) {
      return Array.prototype.map.call(form.querySelectorAll('[name="' + name + '"]:checked'), function (i) { return i.value; }).join(", ");
    };
    var val = function (name) { var el = form.elements[name]; return el ? el.value.trim() : ""; };

    var buildMessage = function () {
      return [
        "Olá, Natalia! Vim pelo site e gostaria de um orçamento.",
        "",
        "*Nome:* " + val("nome"),
        "*Imóvel:* " + values("imovel"),
        "*Serviços:* " + values("servico"),
        "*Metragem:* " + val("metragem"),
        "*Bairro/cidade:* " + val("local"),
        "*Momento:* " + values("momento"),
        "*Quando quer começar:* " + val("prazo"),
        val("detalhes") ? "*Detalhes:* " + val("detalhes") : null,
        "*WhatsApp:* " + val("whatsapp"),
        "*E-mail:* " + val("email")
      ].filter(function (l) { return l !== null; }).join("\n");
    };

    var openModal = function () {
      lastFocus = document.activeElement;
      form.reset();
      form.hidden = false;
      success.classList.remove("is-active");
      actions.hidden = false;
      progressWrap.hidden = false;
      stepLabel.hidden = false;
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      showStep(0);
    };
    var closeModal = function () {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocus) lastFocus.focus();
    };

    document.addEventListener("click", function (e) {
      if (e.target.closest("[data-quote]")) { e.preventDefault(); openModal(); }
    });
    modal.querySelectorAll("[data-close]").forEach(function (b) { b.addEventListener("click", closeModal); });
    document.addEventListener("keydown", function (e) {
      if (!modal.classList.contains("is-open")) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "Tab") { // mantém o foco dentro do modal
        var f = modal.querySelectorAll("button:not([hidden]), input, select, textarea, a[href]");
        f = Array.prototype.filter.call(f, function (el) { return el.offsetParent !== null; });
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });

    btnNext.addEventListener("click", function () { if (validateStep(index)) showStep(index + 1); });
    btnBack.addEventListener("click", function () { showStep(index - 1); });
    form.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && e.target.tagName !== "TEXTAREA") {
        e.preventDefault();
        (index === steps.length - 1 ? btnSend : btnNext).click();
      }
    });
    // avança sozinho ao escolher em etapas de escolha única
    form.addEventListener("change", function (e) {
      if (e.target.type === "radio" && steps[index].hasAttribute("data-auto-next")) {
        setTimeout(function () { if (validateStep(index)) showStep(index + 1); }, 220);
      }
    });

    // máscara simples de telefone (11) 99999-9999
    var phone = form.elements.whatsapp;
    if (phone) phone.addEventListener("input", function () {
      var d = phone.value.replace(/\D/g, "").slice(0, 11);
      var out = d;
      if (d.length > 2) out = "(" + d.slice(0, 2) + ") " + d.slice(2);
      if (d.length > 7) out = "(" + d.slice(0, 2) + ") " + d.slice(2, d.length - 4) + "-" + d.slice(d.length - 4);
      phone.value = out;
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validateStep(index)) return;
      var link = waLink(buildMessage());
      window.open(link, "_blank", "noopener");
      form.hidden = true;
      actions.hidden = true;
      progressWrap.hidden = true;
      stepLabel.hidden = true;
      success.classList.add("is-active");
      var fallback = success.querySelector("[data-wa-fallback]");
      if (fallback) fallback.href = link;
    });

    // exposto para testes manuais no console
    window.NR_buildQuoteMessage = buildMessage;
  }

  /* ---------- Lightbox ---------- */
  var galleryLinks = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));
  if (galleryLinks.length) {
    var lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Galeria de fotos");
    lb.innerHTML =
      '<img alt="">' +
      '<button class="lb-close" type="button" aria-label="Fechar">×</button>' +
      '<button class="lb-prev" type="button" aria-label="Foto anterior">‹</button>' +
      '<button class="lb-next" type="button" aria-label="Próxima foto">›</button>' +
      '<div class="lb-count"></div>';
    document.body.appendChild(lb);
    var lbImg = lb.querySelector("img");
    var lbCount = lb.querySelector(".lb-count");
    var cur = 0;
    var lbLast = null;

    var show = function (i) {
      cur = (i + galleryLinks.length) % galleryLinks.length;
      var a = galleryLinks[cur];
      lbImg.src = a.getAttribute("href");
      var thumb = a.querySelector("img");
      lbImg.alt = thumb ? thumb.alt : "";
      lbCount.textContent = (cur + 1) + " / " + galleryLinks.length;
    };
    var openLb = function (i) {
      lbLast = document.activeElement;
      show(i);
      lb.classList.add("is-open");
      document.body.style.overflow = "hidden";
      lb.querySelector(".lb-close").focus();
    };
    var closeLb = function () {
      lb.classList.remove("is-open");
      document.body.style.overflow = "";
      if (lbLast) lbLast.focus();
    };

    galleryLinks.forEach(function (a, i) {
      a.addEventListener("click", function (e) { e.preventDefault(); openLb(i); });
    });
    lb.querySelector(".lb-close").addEventListener("click", closeLb);
    lb.querySelector(".lb-prev").addEventListener("click", function () { show(cur - 1); });
    lb.querySelector(".lb-next").addEventListener("click", function () { show(cur + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowLeft") show(cur - 1);
      if (e.key === "ArrowRight") show(cur + 1);
    });
    // swipe no celular
    var sx = null;
    lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
      sx = null;
    });
  }
})();
