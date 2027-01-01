/* Il Gufo Perché — sezione «I miti della filosofia» (miti.html).
   Mostra i dodici miti e ricorda quali sono già stati letti. */
(function () {
  "use strict";

  var I18N = window.GUFO_I18N || {};
  var STORE_LANG = "gufo-perche-v2";
  var lang = "it";
  try {
    var raw = localStorage.getItem(STORE_LANG);
    if (raw) { var d = JSON.parse(raw); if (d && d.lang && I18N[d.lang]) lang = d.lang; }
  } catch (e) { }
  var C = I18N[lang] || I18N.it || {};
  var M = C.miti || (I18N.it && I18N.it.miti) || { cards: [] };
  var STORE = "gufo-perche-miti-v1";
  var root = document.getElementById("miti");
  var read = {};

  /* Nomi nei testi -> voce di it.wikipedia.org (link in una nuova scheda). */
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
    "Tommaso": "Tommaso_d%27Aquino",
    "Locke": "John_Locke",
    "Hume": "David_Hume",
    "Kierkegaard": "S%C3%B8ren_Kierkegaard",
    "Simone de Beauvoir": "Simone_de_Beauvoir",
    "Sartre": "Jean-Paul_Sartre",
    "Hannah Arendt": "Hannah_Arendt",
    "Peter Singer": "Peter_Singer",
    "Singer": "Peter_Singer",
    "Matthew Lipman": "Matthew_Lipman",
    "Lipman": "Matthew_Lipman",
    "Ann Margaret Sharp": "Philosophy_for_Children",
    "Zygmunt Bauman": "Zygmunt_Bauman",
    "Bauman": "Zygmunt_Bauman",
    "Eraclito": "Eraclito",
    "Cesare Beccaria": "Cesare_Beccaria",
    "Beccaria": "Cesare_Beccaria",
    "Thoreau": "Henry_David_Thoreau",
    "Gandhi": "Mahatma_Gandhi",
    "Albert Camus": "Albert_Camus",
    "Sofocle": "Sofocle",
    "Thomas Hobbes": "Thomas_Hobbes",
    "Hobbes": "Thomas_Hobbes",
    "Ovidio": "Ovidio",
    "Protagora": "Protagora",
    "Eschilo": "Eschilo",
    "Esiodo": "Esiodo",
    "Plutarco": "Plutarco",
    "Camus": "Albert_Camus",
    "Omero": "Omero"
  };

  var PHILOSOPHERS_EN = {
    "Socrates": "Socrates",
    "Plato": "Plato",
    "Aristotle": "Aristotle",
    "Descartes": "Ren%C3%A9_Descartes",
    "Kant": "Immanuel_Kant",
    "Hegel": "Georg_Wilhelm_Friedrich_Hegel",
    "Leibniz": "Gottfried_Wilhelm_Leibniz",
    "Epicurus": "Epicurus",
    "Seneca": "Seneca",
    "Pascal": "Blaise_Pascal",
    "Augustine": "Augustine_of_Hippo",
    "Thomas Aquinas": "Thomas_Aquinas",
    "Aquinas": "Thomas_Aquinas",
    "Locke": "John_Locke",
    "Hume": "David_Hume",
    "Kierkegaard": "S%C3%B8ren_Kierkegaard",
    "Simone de Beauvoir": "Simone_de_Beauvoir",
    "Sartre": "Jean-Paul_Sartre",
    "Hannah Arendt": "Hannah_Arendt",
    "Peter Singer": "Peter_Singer",
    "Singer": "Peter_Singer",
    "Matthew Lipman": "Matthew_Lipman",
    "Lipman": "Matthew_Lipman",
    "Ann Margaret Sharp": "Philosophy_for_Children",
    "Zygmunt Bauman": "Zygmunt_Bauman",
    "Bauman": "Zygmunt_Bauman",
    "Heraclitus": "Heraclitus",
    "Beccaria": "Cesare_Beccaria",
    "Cesare Beccaria": "Cesare_Beccaria",
    "Thoreau": "Henry_David_Thoreau",
    "Gandhi": "Mahatma_Gandhi",
    "Albert Camus": "Albert_Camus",
    "Camus": "Albert_Camus",
    "Sophocles": "Sophocles",
    "Thomas Hobbes": "Thomas_Hobbes",
    "Hobbes": "Thomas_Hobbes",
    "Ovid": "Ovid",
    "Protagoras": "Protagoras",
    "Aeschylus": "Aeschylus",
    "Hesiod": "Hesiod",
    "Plutarch": "Plutarch",
    "Homer": "Homer"
  };
  var NAMES = Object.keys(PHILOSOPHERS).concat(Object.keys(PHILOSOPHERS_EN)).sort(function (a, b) { return b.length - a.length; });
  var PHILO_RE = new RegExp("(^|[^A-Za-zÀ-ÿ])(" + NAMES.join("|") + ")(?![A-Za-zÀ-ÿ])", "g");

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function linkify(text) {
    var safe = esc(text);
    var map = (lang === "en") ? PHILOSOPHERS_EN : PHILOSOPHERS;
    var base = (lang === "en") ? "https://en.wikipedia.org/wiki/" : "https://it.wikipedia.org/wiki/";
    return safe.replace(PHILO_RE, function (match, before, name) {
      if (!Object.prototype.hasOwnProperty.call(map, name)) return match;
      return before + '<a class="wiki-link" href="' + base + map[name] +
        '" target="_blank" rel="noopener noreferrer" title="' + esc(name) + ' on Wikipedia">' + name + '</a>';
    });
  }

  function bandLabel(b) {
    return (C.bands && C.bands[b] && C.bands[b].label) || b || "";
  }

  function ui(key, fallback) {
    return (C.ui && C.ui[key]) || fallback;
  }

  function loadRead() {
    try {
      var raw = localStorage.getItem(STORE);
      if (!raw) return;
      var data = JSON.parse(raw);
      if (data && typeof data === "object") {
        Object.keys(data).forEach(function (k) { if (data[k]) read[k] = true; });
      }
    } catch (e) { /* nessun salvataggio: si riparte da zero */ }
  }

  function saveRead() {
    try { localStorage.setItem(STORE, JSON.stringify(read)); } catch (e) { /* localStorage non disponibile */ }
  }

  function countRead() {
    var n = 0;
    (M.cards || []).forEach(function (c) { if (read[c.id]) n++; });
    return n;
  }

  function countText() {
    return countRead() + " / " + (M.cards || []).length + " " + (M.readCount || "miti letti");
  }

  function footHtml() {
    return '<footer class="scheda-foot">' +
      '<p><strong>Il Gufo Perché</strong> — gioco educativo gratuito, senza pubblicità e senza cookie; statistiche di visita aggregate con GoatCounter. ' +
      'I testi sono originali: contenuti con licenza CC BY-NC-SA 4.0, codice con licenza MIT. ' +
      '<a href="licenza.html" target="_blank" rel="noopener noreferrer">Licenza</a> · ' +
      '<a href="privacy.html" target="_blank" rel="noopener noreferrer">Nota privacy</a>. ' +
      'Il gioco è online su https://dipalmal.github.io/nottola/</p></footer>';
  }

  function cardHtml(c, i) {
    var done = !!read[c.id];
    var html = '<article class="scheda-card mito-card" id="mito-' + esc(c.id) + '">' +
      '<header class="scheda-card-head"><span class="scheda-num" aria-hidden="true">' + (i + 1) + '</span>' +
      '<div><p class="scheda-theme">' + esc(c.theme) + ' · ' + esc(bandLabel(c.band)) + '</p>' +
      '<h2>' + esc(c.title) + '</h2></div>' +
      '<span class="mito-icon" aria-hidden="true">' + esc(c.icon || "📜") + '</span></header>';
    if (c.source) {
      html += '<p class="mito-meta">' + esc(M.sourceLabel || "Da") + ': ' + linkify(c.source) + '</p>';
    }
    html += '<p class="scheda-situation">' + linkify(c.story) + '</p>' +
      '<p class="mito-idea"><span class="mito-label">' + esc(M.ideaLabel || "L’idea") + '</span>' + linkify(c.idea) + '</p>' +
      '<div class="scheda-why"><p class="scheda-why-q">' + esc(ui("whyLabel", "Il perché del gufo")) + ': ' + linkify(c.why.q) + '</p>' +
      '<p>' + linkify(c.why.a) + '</p></div>' +
      '<p class="scheda-question mito-question"><span aria-hidden="true">🦉</span> ' +
      '<span class="mito-label-q">' + esc(M.questionLabel || "Domanda per pensare") + ':</span> ' + linkify(c.question) + '</p>' +
      '<div class="mito-actions"><button type="button" class="mito-read' + (done ? " active" : "") + '" data-mito="' + esc(c.id) + '" aria-pressed="' + (done ? "true" : "false") + '">' +
      esc(done ? (M.readDone || "✓ Letto") : (M.read || "Segna come letto")) + '</button></div>' +
      '</article>';
    return html;
  }

  function render() {
    var list = M.cards || [];
    var html = '<nav class="scheda-nav" aria-label="Miti">' +
      '<a class="scheda-tab" href="./">← Torna al gioco</a>' +
      '<a class="scheda-tab scheda-back" href="scheda.html?band=miti" target="_blank" rel="noopener noreferrer">🖨 ' +
      esc(M.sheetLink || "Scheda stampabile dei miti") + '</a></nav>' +
      '<h1 class="scheda-title">' + esc(M.title || "I miti della filosofia") + '</h1>' +
      '<p class="scheda-lead">' + esc(ui("aboutTitle", "Per genitori e insegnanti")) + ' · ' + list.length + ' miti</p>' +
      '<p class="scheda-legend">' + esc(M.legend || "") + '</p>' +
      '<div class="mito-actions-row"><span class="mito-count" id="mitiCount">' + esc(countText()) + '</span></div>';
    list.forEach(function (c, i) { html += cardHtml(c, i); });
    html += footHtml();
    root.innerHTML = html;
    document.title = (M.title || "I miti della filosofia") + " — Il Gufo Perché";
  }

  root.addEventListener("click", function (e) {
    var target = e.target;
    var btn = target && target.closest ? target.closest(".mito-read") : null;
    if (!btn) return;
    var id = btn.getAttribute("data-mito");
    if (!id) return;
    read[id] = !read[id];
    if (!read[id]) delete read[id];
    saveRead();
    var done = !!read[id];
    btn.classList.toggle("active", done);
    btn.setAttribute("aria-pressed", done ? "true" : "false");
    btn.textContent = done ? (M.readDone || "✓ Letto") : (M.read || "Segna come letto");
    var cEl = document.getElementById("mitiCount");
    if (cEl) cEl.textContent = countText();
  });

  loadRead();
  render();
})();
