/* Gufo Perché — logica del gioco */
(function () {
  "use strict";

  var I18N = window.GUFO_I18N || {};
  var LANGS = window.GUFO_LANGS || ["it"];
  var BANDS = window.GUFO_BANDS || ["5-7", "8-10", "media"];
  var DEFAULT_LANG = window.GUFO_DEFAULT_LANG || "it";
  var STORAGE_KEY = "gufo-perche-v2";

  var state = {
    lang: DEFAULT_LANG,
    sound: true,
    band: null,    // fascia scelta: "5-7" | "8-10" | "media"
    choices: {},   // { fascia: { cardId: optionIndex } }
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

  function bandMeta(key) {
    return (content.bands && content.bands[key]) || {};
  }

  function isBand(key) {
    return BANDS.indexOf(key) !== -1 && content.bands && content.bands[key];
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        lang: state.lang,
        sound: state.sound,
        band: state.band,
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
        if (typeof data.band === "string" && BANDS.indexOf(data.band) !== -1) state.band = data.band;
        if (data.choices && typeof data.choices === "object") {
          BANDS.forEach(function (b) {
            if (data.choices[b] && typeof data.choices[b] === "object") state.choices[b] = data.choices[b];
          });
        }
      }
    } catch (e) { /* dati corrotti: si riparte da zero */ }
  }

  function detectLang() {
    /* Il gioco è solo in italiano. */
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
    if (!$("gameScreen").hidden && state.band) renderCard(state.current, false);
    if (!$("finaleScreen").hidden && state.band) renderFinale();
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
      nodes[i].innerHTML = linkify(t(nodes[i].getAttribute("data-i18n")));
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
    document.title = "Gufo Perché — " + t("eyebrow");
  }

  function renderAbout() {
    var a = content.about;
    var html = '<p>' + linkify(a.p1) + '</p><p>' + linkify(a.p2) + '</p>';
    if (a.whys && a.whys.length) {
      html += '<h3 class="about-whys-title">' + linkify(a.whysTitle || "") + '</h3><div class="about-whys">';
      a.whys.forEach(function (w) {
        html += '<div class="about-why"><p class="why-q">' + linkify(w.q) + '</p>' +
          '<p class="why-a">' + linkify(w.a) + '</p></div>';
      });
      html += '</div>';
    }
    html += '<p>' + linkify(a.p3);
    if (a.privacyLink) {
      html += ' <a class="wiki-link" href="PRIVACY.md" target="_blank" rel="noopener noreferrer">' +
        escapeHtml(a.privacyLink) + '</a>';
    }
    if (a.p3More) html += ' ' + linkify(a.p3More);
    html += '</p>';
    html += '<ul class="about-tips">';
    a.tips.forEach(function (tip) { html += '<li>' + linkify(tip) + '</li>'; });
    html += '</ul>';
    if (a.license) {
      html += '<p class="about-license">' + linkify(a.license) +
        ' <a class="wiki-link" href="LICENSE.md" target="_blank" rel="noopener noreferrer">' +
        escapeHtml(a.licenseLink || "Licenza") + '</a></p>';
    }
    html += '<p class="about-credit">' + linkify(a.credit) + '</p>';
    $("aboutBody").innerHTML = html;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- filosofi: link a Wikipedia (in una nuova scheda) ---------- */

  /* Nome come compare nei testi -> voce di it.wikipedia.org */
  var PHILOSOPHERS = {
    "Socrate": "Socrate",
    "Platone": "Platone",
    "Aristotele": "Aristotele",
    "Cartesio": "Cartesio",
    "Kant": "Immanuel_Kant",
    "Hegel": "Georg_Wilhelm_Friedrich_Hegel",
    "Leibniz": "Gottfried_Wilhelm_Leibniz",
    "Epicuro": "Epicuro",
    "Seneca": "Seneca",
    "Pascal": "Blaise_Pascal",
    "Agostino": "Agostino_d%27Ippona",
    "Tommaso d’Aquino": "Tommaso_d%27Aquino",
    "Locke": "John_Locke",
    "Hume": "David_Hume",
    "Kierkegaard": "S%C3%B8ren_Kierkegaard",
    "Simone de Beauvoir": "Simone_de_Beauvoir",
    "Sartre": "Jean-Paul_Sartre",
    "Hannah Arendt": "Hannah_Arendt",
    "Peter Singer": "Peter_Singer",
    "Matthew Lipman": "Matthew_Lipman",
    "Bauman": "Zygmunt_Bauman"
  };

  /* Regex unica: i nomi più lunghi vengono prima, così «Simone de Beauvoir»
     non viene spezzato in due link. */
  var PHILO_NAMES = Object.keys(PHILOSOPHERS).sort(function (a, b) { return b.length - a.length; });
  var PHILO_RE = new RegExp("(^|[^A-Za-zÀ-ÿ])(" + PHILO_NAMES.join("|") + ")(?![A-Za-zÀ-ÿ])", "g");

  /* Trasforma il testo semplice in HTML sicuro, con i link ai filosofi. */
  function linkify(text) {
    var safe = escapeHtml(text);
    return safe.replace(PHILO_RE, function (match, before, name) {
      if (!Object.prototype.hasOwnProperty.call(PHILOSOPHERS, name)) return match;
      return before + '<a class="wiki-link" href="https://it.wikipedia.org/wiki/' + PHILOSOPHERS[name] +
        '" target="_blank" rel="noopener noreferrer" title="' + escapeHtml(name) + ' su Wikipedia">' + name + '</a>';
    });
  }

  /* ---------- stato del gioco ---------- */

  function bandData(key) {
    return content.bands[key];
  }

  function bandChoices(key) {
    if (!state.choices[key]) state.choices[key] = {};
    return state.choices[key];
  }

  function cards(key) {
    var b = key || state.band;
    return (b && bandData(b) && bandData(b).cards) || [];
  }

  function firstOpenIndex(key) {
    var b = key || state.band;
    var list = cards(b);
    var chosen = state.choices[b] || {};
    for (var i = 0; i < list.length; i++) {
      if (chosen[list[i].id] === undefined) return i;
    }
    return -1;
  }

  function totalStars(key) {
    var b = key || state.band;
    var sum = 0;
    var chosen = state.choices[b] || {};
    cards(b).forEach(function (c) {
      var idx = chosen[c.id];
      if (idx !== undefined && c.options[idx]) sum += c.options[idx].stars;
    });
    return sum;
  }

  function maxStars(key) {
    return cards(key).reduce(function (acc, c) {
      return acc + Math.max.apply(null, c.options.map(function (o) { return o.stars; }));
    }, 0);
  }

  function doneCount(key) {
    var b = key || state.band;
    var chosen = state.choices[b] || {};
    var n = 0;
    cards(b).forEach(function (c) { if (chosen[c.id] !== undefined) n++; });
    return n;
  }

  function allDone() {
    var n = 0;
    BANDS.forEach(function (b) { n += doneCount(b); });
    return n;
  }

  function allStars() {
    var n = 0;
    BANDS.forEach(function (b) { n += totalStars(b); });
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
    var done = allDone();
    $("homeStats").hidden = done === 0;
    $("resetBtn").hidden = done === 0;
    $("statStars").textContent = allStars();
    $("statDone").textContent = done + " / " + BANDS.reduce(function (n, b) { return n + cards(b).length; }, 0);

    var chooser = $("bandChooser");
    chooser.innerHTML = "";
    BANDS.forEach(function (b, idx) {
      var meta = bandMeta(b);
      var list = cards(b);
      var d = doneCount(b);
      var finished = list.length > 0 && d === list.length;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "band-card band-" + idx;
      btn.setAttribute("data-band", b);
      var metaText = d + " / " + list.length + (d > 0 ? " · ★ " + totalStars(b) : "");
      var go = finished ? t("toMap") : (d > 0 ? t("continue") : t("start"));
      btn.innerHTML =
        '<span class="band-badge"></span>' +
        '<span class="band-name"></span>' +
        '<span class="band-desc"></span>' +
        '<span class="band-foot">' +
          '<span class="band-meta"></span>' +
          '<span class="band-go">' + escapeHtml(go) + ' <span aria-hidden="true">→</span></span>' +
        '</span>';
      btn.querySelector(".band-badge").textContent = meta.label || b;
      btn.querySelector(".band-name").textContent = meta.name || "";
      btn.querySelector(".band-desc").textContent = meta.desc || "";
      btn.querySelector(".band-meta").textContent = metaText;
      btn.addEventListener("click", function () {
        playClick();
        openBand(b);
      });
      chooser.appendChild(btn);
    });
  }

  /* Apre un percorso: se è già finito mostra il finale, altrimenti la prima tappa aperta. */
  function openBand(b) {
    if (!isBand(b)) return;
    state.band = b;
    state.current = 0;
    save();
    var open = firstOpenIndex(b);
    if (open === -1) {
      renderTrail();
      renderFinale();
      show("finaleScreen");
    } else {
      goTo(open);
    }
  }

  function renderTrail() {
    var list = cards();
    var nav = $("trail");
    nav.innerHTML = "";
    if (!state.band) return;
    var open = firstOpenIndex();
    var reach = open === -1 ? list.length - 1 : open;
    list.forEach(function (c, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "trail-dot";
      var isDone = state.choices[state.band] && state.choices[state.band][c.id] !== undefined;
      if (isDone) b.classList.add("done");
      if (i === state.current && !$("gameScreen").hidden) b.classList.add("current");
      if (i > reach) {
        b.classList.add("locked");
        b.disabled = true;
        b.textContent = "🔒";
        b.setAttribute("aria-label", c.title + " (bloccata)");
      } else {
        b.textContent = isDone
          ? (list[i].options[state.choices[state.band][c.id]].stars === 2 ? "★" : "✓")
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
    if (!c) return;
    var total = cards().length;
    var meta = bandMeta(state.band);
    $("gameBand").textContent = (meta.label || "") + (meta.name ? " · " + meta.name : "");
    $("cardIcon").textContent = c.icon;
    $("cardTheme").textContent = c.theme;
    $("cardTitle").textContent = c.title;
    $("cardSituation").textContent = c.situation;
    $("owlQuestion").textContent = c.question;

    $("progressLabel").textContent = (i + 1) + " / " + total;
    $("progressFill").style.width = Math.round(((i + 1) / total) * 100) + "%";

    var chosen = state.choices[state.band] ? state.choices[state.band][c.id] : undefined;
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
    $("feedbackText").innerHTML = linkify(opt.feedback);
    var whyBox = $("feedbackWhy");
    if (c.why && whyBox) {
      $("feedbackWhyQ").innerHTML = linkify(c.why.q);
      $("feedbackWhyA").innerHTML = linkify(c.why.a);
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
    if (!c) return;
    var chosen = bandChoices(state.band);
    if (chosen[c.id] !== undefined) return;
    chosen[c.id] = oi;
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
    var list = cards();
    var open = firstOpenIndex();
    /* Se tutte le tappe sono state fatte, si va al finale. Altrimenti alla prossima aperta. */
    if (doneCount() >= list.length) {
      renderFinale();
      show("finaleScreen");
      playFinale();
    } else if (open !== -1) {
      goTo(open);
    }
  }

  function renderFinale() {
    if (!state.band) return;
    var got = totalStars();
    var max = maxStars();
    var ratio = max > 0 ? got / max : 0;
    var rank = rankFor(ratio);
    var meta = bandMeta(state.band);
    $("finaleRank").textContent = rank.name + " · " + (meta.label || "") + " · " + got + " / " + max + " ★";
    $("finaleText").textContent = rank.text;
    $("finaleQuote").innerHTML = linkify(rank.quote);

    var round = Math.round(ratio * 5);
    var starsHtml = "";
    for (var s = 0; s < 5; s++) {
      starsHtml += '<span class="' + (s < round ? "on" : "off") + '">' + (s < round ? "★" : "☆") + "</span>";
    }
    $("finaleStars").innerHTML = starsHtml;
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
    $("resetBtn").addEventListener("click", function () {
      if (!window.confirm(t("confirmReset"))) return;
      state.choices = {};
      state.current = 0;
      save();
      renderHome();
      toast(t("resetDone"));
    });

    $("backHomeBtn").addEventListener("click", function () {
      playClick();
      renderHome();
      show("homeScreen");
    });

    $("nextBtn").addEventListener("click", next);

    $("replayBtn").addEventListener("click", function () {
      state.choices[state.band] = {};
      state.current = 0;
      save();
      renderHome();
      renderTrail();
      goTo(0);
    });

    $("finaleHomeBtn").addEventListener("click", function () {
      playClick();
      renderHome();
      show("homeScreen");
    });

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
