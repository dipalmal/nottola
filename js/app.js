/* Gufo Perché — logica del gioco */
(function () {
  "use strict";

  var I18N = window.GUFO_I18N || {};
  var LANGS = window.GUFO_LANGS || ["it"];
  var DEFAULT_LANG = window.GUFO_DEFAULT_LANG || "it";
  var STORAGE_KEY = "gufo-perche-v1";

  var state = {
    lang: DEFAULT_LANG,
    sound: true,
    choices: {},   // { cardId: optionIndex }
    current: 0,
    deferredPrompt: null
  };

  var content = null;
  var audioCtx = null;

  /* ---------- utilità ---------- */

  function $(id) { return document.getElementById(id); }

  function t(key) {
    return (content && content.ui && content.ui[key]) || I18N[DEFAULT_LANG].ui[key] || key;
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        lang: state.lang,
        sound: state.sound,
        choices: state.choices
      }));
    } catch (e) { /* localStorage non disponibile: si gioca comunque */ }
  }

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var data = JSON.parse(raw);
      if (data && typeof data === "object") {
        if (typeof data.lang === "string" && LANGS.indexOf(data.lang) !== -1) state.lang = data.lang;
        if (typeof data.sound === "boolean") state.sound = data.sound;
        if (data.choices && typeof data.choices === "object") state.choices = data.choices;
      }
    } catch (e) { /* dati corrotti: si riparte da zero */ }
  }

  function detectLang() {
    var saved = null;
    try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}").lang; } catch (e) {}
    if (saved && LANGS.indexOf(saved) !== -1) return saved;
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i]).toLowerCase().slice(0, 2);
      if (LANGS.indexOf(code) !== -1) return code;
    }
    return DEFAULT_LANG;
  }

  function setLang(lang) {
    state.lang = lang;
    content = I18N[lang] || I18N[DEFAULT_LANG];
    document.documentElement.lang = lang;
    save();
    applyI18n();
    renderOwlAll();
    renderTrail();
    renderHome();
    renderAbout();
    if (!$("gameScreen").hidden) renderCard(state.current, false);
    if (!$("finaleScreen").hidden) renderFinale();
  }

  /* ---------- gufo (SVG) ---------- */

  function owlSVG() {
    return '' +
      '<svg viewBox="0 0 200 200" class="owl-svg" aria-hidden="true" focusable="false">' +
        '<ellipse cx="40" cy="124" rx="17" ry="35" fill="#8a5a34" transform="rotate(12 40 124)"/>' +
        '<ellipse cx="160" cy="124" rx="17" ry="35" fill="#8a5a34" transform="rotate(-12 160 124)"/>' +
        '<path d="M52 64 L45 24 L84 48 Z" fill="#8a5a34"/>' +
        '<path d="M148 64 L155 24 L116 48 Z" fill="#8a5a34"/>' +
        '<ellipse cx="100" cy="112" rx="62" ry="66" fill="#b07a4a"/>' +
        '<ellipse cx="100" cy="138" rx="38" ry="35" fill="#ffe8bf"/>' +
        '<path d="M86 126 q7 8 14 0 M100 126 q7 8 14 0 M93 142 q7 8 14 0 M107 142 q7 8 14 0" stroke="#e3bd80" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<circle cx="76" cy="92" r="26" fill="#fff"/>' +
        '<circle cx="124" cy="92" r="26" fill="#fff"/>' +
        '<g class="owl-pupils">' +
          '<circle cx="80" cy="94" r="11" fill="#2b2a5e"/>' +
          '<circle cx="120" cy="94" r="11" fill="#2b2a5e"/>' +
          '<circle cx="84" cy="90" r="4" fill="#fff"/>' +
          '<circle cx="124" cy="90" r="4" fill="#fff"/>' +
        '</g>' +
        '<circle cx="76" cy="92" r="27" fill="none" stroke="#ffc94d" stroke-width="5"/>' +
        '<circle cx="124" cy="92" r="27" fill="none" stroke="#ffc94d" stroke-width="5"/>' +
        '<path d="M103 92 h-6" stroke="#ffc94d" stroke-width="5"/>' +
        '<path d="M100 105 l-11 12 q11 12 22 0 Z" fill="#ff9f1c"/>' +
        '<path d="M80 176 v-8 M80 176 l-9 6 M80 176 v9 M80 176 l9 6 M120 176 v-8 M120 176 l-9 6 M120 176 v9 M120 176 l9 6" stroke="#ff9f1c" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '</svg>';
  }

  function renderOwlAll() {
    ["owlHome", "owlFinale", "owlMini", "owlFeedback"].forEach(function (id) {
      var el = $(id);
      if (el) el.innerHTML = owlSVG();
    });
  }

  /* ---------- suoni (Web Audio, nessun file) ---------- */

  function tone(freq, start, dur, type, gainValue) {
    if (!state.sound) return;
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      var now = audioCtx.currentTime + start;
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.type = type || "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainValue || 0.08, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (e) { /* audio non disponibile */ }
  }

  function playClick() { tone(520, 0, 0.09, "triangle", 0.06); }
  function playGood() { tone(660, 0, 0.12, "triangle", 0.07); }
  function playGreat() {
    tone(660, 0, 0.13, "triangle", 0.07);
    tone(880, 0.11, 0.16, "triangle", 0.07);
  }
  function playFinale() {
    [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * 0.13, 0.28, "triangle", 0.07); });
  }

  /* ---------- interfaccia statica ---------- */

  function applyI18n() {
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].textContent = t(nodes[i].getAttribute("data-i18n"));
    }
    var titles = document.querySelectorAll("[data-i18n-title]");
    for (var j = 0; j < titles.length; j++) {
      titles[j].title = t(titles[j].getAttribute("data-i18n-title"));
    }
    $("soundBtn").title = state.sound ? t("soundOn") : t("soundOff");
    $("soundBtn").setAttribute("aria-pressed", state.sound ? "true" : "false");
    $("soundBtn").setAttribute("aria-label", state.sound ? t("soundOn") : t("soundOff"));
    $("soundIcon").textContent = state.sound ? "🔊" : "🔇";
    $("aboutBtn").setAttribute("aria-label", t("aboutTitle"));
    $("installBtn").setAttribute("aria-label", t("installTitle"));
    $("langSwitch").setAttribute("aria-label", "Lingua / Language");
    document.title = "Gufo Perché — " + t("eyebrow");

    var langButtons = $("langSwitch").querySelectorAll("button");
    for (var k = 0; k < langButtons.length; k++) {
      var b = langButtons[k];
      var active = b.getAttribute("data-lang") === state.lang;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    }
  }

  function renderAbout() {
    var a = content.about;
    var html = '<p>' + escapeHtml(a.p1) + '</p><p>' + escapeHtml(a.p2) + '</p>';
    if (a.whys && a.whys.length) {
      html += '<h3 class="about-whys-title">' + escapeHtml(a.whysTitle || "") + '</h3><div class="about-whys">';
      a.whys.forEach(function (w) {
        html += '<div class="about-why"><p class="why-q">' + escapeHtml(w.q) + '</p>' +
          '<p class="why-a">' + escapeHtml(w.a) + '</p></div>';
      });
      html += '</div>';
    }
    html += '<p>' + escapeHtml(a.p3) + '</p>';
    html += '<ul class="about-tips">';
    a.tips.forEach(function (tip) { html += '<li>' + escapeHtml(tip) + '</li>'; });
    html += '</ul><p class="about-credit">' + escapeHtml(a.credit) + '</p>';
    $("aboutBody").innerHTML = html;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- stato del gioco ---------- */

  function cards() { return content.cards; }

  function firstOpenIndex() {
    var list = cards();
    for (var i = 0; i < list.length; i++) {
      if (state.choices[list[i].id] === undefined) return i;
    }
    return -1;
  }

  function totalStars() {
    var sum = 0;
    cards().forEach(function (c) {
      var idx = state.choices[c.id];
      if (idx !== undefined && c.options[idx]) sum += c.options[idx].stars;
    });
    return sum;
  }

  function maxStars() {
    return cards().reduce(function (acc, c) {
      return acc + Math.max.apply(null, c.options.map(function (o) { return o.stars; }));
    }, 0);
  }

  function doneCount() {
    var n = 0;
    cards().forEach(function (c) { if (state.choices[c.id] !== undefined) n++; });
    return n;
  }

  function rankFor(ratio) {
    var ranks = content.ranks;
    var chosen = ranks[0];
    for (var i = 0; i < ranks.length; i++) {
      if (ratio >= ranks[i].min) chosen = ranks[i];
    }
    return chosen;
  }

  /* ---------- schermate ---------- */

  function show(screenId) {
    ["homeScreen", "gameScreen", "finaleScreen"].forEach(function (id) {
      $(id).hidden = id !== screenId;
    });
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function renderHome() {
    var done = doneCount();
    var hasProgress = done > 0;
    $("homeStats").hidden = !hasProgress;
    $("resetBtn").hidden = !hasProgress;
    $("statStars").textContent = totalStars();
    $("statDone").textContent = done + " / " + cards().length;
    var startLabel = $("startBtn").querySelector("span");
    startLabel.textContent = hasProgress ? t("continue") : t("start");
  }

  function renderTrail() {
    var list = cards();
    var open = firstOpenIndex();
    var reach = open === -1 ? list.length - 1 : open;
    var nav = $("trail");
    nav.innerHTML = "";
    list.forEach(function (c, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "trail-dot";
      var isDone = state.choices[c.id] !== undefined;
      if (isDone) b.classList.add("done");
      if (i === state.current && !$("gameScreen").hidden) b.classList.add("current");
      if (i > reach) {
        b.classList.add("locked");
        b.disabled = true;
        b.textContent = "🔒";
        b.setAttribute("aria-label", c.title + " (bloccata)");
      } else {
        b.textContent = isDone && state.choices[c.id] !== undefined
          ? (list[i].options[state.choices[c.id]].stars === 2 ? "★" : "✓")
          : String(i + 1);
        b.setAttribute("aria-label", c.title);
        b.addEventListener("click", function () {
          playClick();
          goTo(i, true);
        });
      }
      nav.appendChild(b);
    });
  }

  function goTo(i) {
    state.current = i;
    show("gameScreen");
    renderCard(i, true);
    renderTrail();
  }

  function renderCard(i, scrollToCard) {
    var c = cards()[i];
    var total = cards().length;
    $("cardIcon").textContent = c.icon;
    $("cardTheme").textContent = c.theme;
    $("cardTitle").textContent = c.title;
    $("cardSituation").textContent = c.situation;
    $("owlQuestion").textContent = c.question;

    $("progressLabel").textContent = (i + 1) + " / " + total;
    $("progressFill").style.width = Math.round(((i + 1) / total) * 100) + "%";

    var chosen = state.choices[c.id];
    var optionsEl = $("options");
    optionsEl.innerHTML = "";
    c.options.forEach(function (opt, oi) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option";
      var letter = String.fromCharCode(65 + oi);
      btn.innerHTML = '<span class="option-letter" aria-hidden="true">' + letter + "</span>" +
        '<span class="option-text"></span>';
      btn.querySelector(".option-text").textContent = opt.text;
      if (chosen !== undefined) {
        btn.disabled = true;
        if (oi === chosen) {
          btn.classList.add(opt.stars === 2 ? "chosen-best" : "chosen-good");
        } else {
          btn.classList.add("dimmed");
        }
      } else {
        btn.addEventListener("click", function () { choose(i, oi); });
      }
      optionsEl.appendChild(btn);
    });

    var feedback = $("feedback");
    if (chosen !== undefined) {
      showFeedback(c, chosen, false);
    } else {
      feedback.hidden = true;
    }

    var nextLabel = $("nextLabel");
    nextLabel.setAttribute("data-i18n", i === total - 1 ? "finish" : "next");
    nextLabel.textContent = i === total - 1 ? t("finish") : t("next");

    if (scrollToCard && window.innerWidth < 900) {
      $("card").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function showFeedback(c, oi, animate) {
    var opt = c.options[oi];
    var fb = $("feedback");
    fb.hidden = false;
    var starRow = opt.stars === 2 ? "★★" : "★☆";
    $("feedbackStars").textContent = (opt.stars === 2 ? t("bestChoice") : t("goodChoice")) + " " + starRow;
    $("feedbackStars").className = "feedback-stars " + (opt.stars === 2 ? "best" : "good");
    $("feedbackText").textContent = opt.feedback;
    var whyBox = $("feedbackWhy");
    if (c.why && whyBox) {
      $("feedbackWhyQ").textContent = c.why.q;
      $("feedbackWhyA").textContent = c.why.a;
      whyBox.hidden = false;
    } else if (whyBox) {
      whyBox.hidden = true;
    }
    if (animate) {
      fb.classList.remove("pop");
      void fb.offsetWidth;
      fb.classList.add("pop");
    }
  }

  function choose(i, oi) {
    var c = cards()[i];
    if (state.choices[c.id] !== undefined) return;
    state.choices[c.id] = oi;
    save();
    renderCard(i, false);
    renderTrail();

    var opt = c.options[oi];
    if (opt.stars === 2) { playGreat(); } else { playGood(); }

    var fb = $("feedback");
    if (window.innerWidth < 900) {
      fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    var nextBtn = $("nextBtn");
    try { nextBtn.focus({ preventScroll: true }); } catch (e) { nextBtn.focus(); }
  }

  function next() {
    playClick();
    if (state.current < cards().length - 1) {
      goTo(state.current + 1);
    } else {
      renderFinale();
      show("finaleScreen");
      playFinale();
    }
  }

  function renderFinale() {
    var got = totalStars();
    var max = maxStars();
    var ratio = max > 0 ? got / max : 0;
    var rank = rankFor(ratio);
    $("finaleRank").textContent = rank.name + " · " + got + " / " + max + " ★";
    $("finaleText").textContent = rank.text;
    $("finaleQuote").textContent = rank.quote;

    var round = Math.round(ratio * 5);
    var starsHtml = "";
    for (var s = 0; s < 5; s++) {
      starsHtml += '<span class="' + (s < round ? "on" : "off") + '">' + (s < round ? "★" : "☆") + "</span>";
    }
    $("finaleStars").innerHTML = starsHtml;
  }

  function startOrContinue() {
    playClick();
    var open = firstOpenIndex();
    if (open === -1) {
      renderFinale();
      show("finaleScreen");
    } else {
      goTo(open);
    }
  }

  /* ---------- modale e toast ---------- */

  var toastTimer = null;
  function toast(msg) {
    var el = $("toast");
    el.textContent = msg;
    el.hidden = false;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("show");
      setTimeout(function () { el.hidden = true; }, 300);
    }, 3800);
  }

  function openModal(id) {
    var m = $(id);
    m.hidden = false;
    document.body.classList.add("modal-open");
    var closeBtn = m.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(id) {
    var m = $(id);
    m.hidden = true;
    document.body.classList.remove("modal-open");
    $("aboutBtn").focus();
  }

  /* ---------- PWA ---------- */

  function isStandalone() {
    return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
      window.navigator.standalone === true;
  }

  function isIos() {
    return /iphone|ipad|ipod/i.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  }

  function setupInstall() {
    var btn = $("installBtn");
    if (isStandalone()) { btn.hidden = true; return; }

    if (isIos()) btn.hidden = false;

    window.addEventListener("beforeinstallprompt", function (e) {
      e.preventDefault();
      state.deferredPrompt = e;
      btn.hidden = false;
    });

    window.addEventListener("appinstalled", function () {
      state.deferredPrompt = null;
      btn.hidden = true;
      toast(t("installed"));
    });

    btn.addEventListener("click", function () {
      if (state.deferredPrompt) {
        state.deferredPrompt.prompt();
        state.deferredPrompt.userChoice.then(function () {
          state.deferredPrompt = null;
          if (isStandalone()) btn.hidden = true;
        });
      } else {
        toast(t("installHint"));
      }
    });
  }

  function setupServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    var secure = location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
    if (!secure) return;
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js").then(function (reg) {
        var announce = function () {
          if (!sessionStorage.getItem("gufo-offline-toast")) {
            sessionStorage.setItem("gufo-offline-toast", "1");
            setTimeout(function () { toast(t("offlineReady")); }, 1200);
          }
        };
        if (reg.active) { announce(); return; }
        var worker = reg.installing || reg.waiting;
        if (worker) worker.addEventListener("statechange", function () {
          if (worker.state === "activated") announce();
        });
      }).catch(function () { /* niente service worker: il gioco funziona lo stesso */ });
    });
  }

  /* ---------- eventi ---------- */

  function bindEvents() {
    $("startBtn").addEventListener("click", startOrContinue);
    $("resetBtn").addEventListener("click", function () {
      if (!window.confirm(t("confirmReset"))) return;
      state.choices = {};
      state.current = 0;
      save();
      renderHome();
      renderTrail();
      toast(t("resetDone"));
    });

    $("backHomeBtn").addEventListener("click", function () {
      playClick();
      renderHome();
      renderTrail();
      show("homeScreen");
    });

    $("nextBtn").addEventListener("click", next);

    $("replayBtn").addEventListener("click", function () {
      state.choices = {};
      state.current = 0;
      save();
      renderHome();
      renderTrail();
      goTo(0);
    });

    $("finaleHomeBtn").addEventListener("click", function () {
      playClick();
      renderHome();
      renderTrail();
      show("homeScreen");
    });

    var langButtons = $("langSwitch").querySelectorAll("button");
    for (var i = 0; i < langButtons.length; i++) {
      langButtons[i].addEventListener("click", function () {
        var lang = this.getAttribute("data-lang");
        if (lang === state.lang) return;
        playClick();
        setLang(lang);
      });
    }

    $("soundBtn").addEventListener("click", function () {
      state.sound = !state.sound;
      save();
      applyI18n();
      if (state.sound) playClick();
    });

    $("aboutBtn").addEventListener("click", function () { openModal("aboutModal"); });
    document.querySelectorAll("[data-close]").forEach(function (el) {
      el.addEventListener("click", function () { closeModal(el.getAttribute("data-close")); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !$("aboutModal").hidden) closeModal("aboutModal");
    });
  }

  /* ---------- avvio ---------- */

  function init() {
    load();
    state.lang = detectLang();
    content = I18N[state.lang] || I18N[DEFAULT_LANG];
    document.documentElement.lang = state.lang;
    bindEvents();
    applyI18n();
    renderOwlAll();
    renderAbout();
    renderTrail();
    renderHome();
    show("homeScreen");
    setupInstall();
    setupServiceWorker();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
