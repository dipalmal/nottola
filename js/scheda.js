/* Il Gufo Perché — scheda didattica stampabile (scheda.html?band=5-7).
   Mostra le domande di un sentiero con le tre possibilità (tutte sostenibili),
   il commento neutro del gufo per ogni possibilità, «Il perché del gufo»
   e uno spazio per la riflessione. */
(function () {
  "use strict";

  var I18N = window.GUFO_I18N || {};
  var STORE_LANG = "gufo-perche-v2";
  var lang = "it";
  try { var raw = localStorage.getItem(STORE_LANG); if (raw) { var d = JSON.parse(raw); if (d && d.lang && I18N[d.lang]) lang = d.lang; } } catch (e) { }
  var C = I18N[lang] || I18N.it || {};
  var BANDS = window.GUFO_BANDS || [];
  var root = document.getElementById("sheet");

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* Nomi di filosofi e autori antichi nei testi -> voce di it.wikipedia.org.
     Ann Margaret Sharp non ha una voce propria: rimanda alla pagina
     sulla Philosophy for Children, che ne parla insieme a Lipman. */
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

  var PHILO_NAMES = Object.keys(PHILOSOPHERS).concat(Object.keys(PHILOSOPHERS_EN)).sort(function (a, b) { return b.length - a.length; });
  var PHILO_RE = new RegExp("(^|[^A-Za-zÀ-ÿ])(" + PHILO_NAMES.join("|") + ")(?![A-Za-zÀ-ÿ])", "g");

  /* Testo semplice -> HTML sicuro, con i link ai filosofi. */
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

  function param(name) {
    var m = new RegExp("[?&]" + name + "=([^&]*)").exec(location.search);
    return m ? decodeURIComponent(m[1].replace(/\+/g, " ")) : "";
  }

  function meta(b) { return (C.bands && C.bands[b]) || {}; }
  function ui(key, fallback) { return (C.ui && C.ui[key]) || fallback; }
  function schedaUrl(b) { return "scheda.html?band=" + encodeURIComponent(b); }

  function navHtml(active) {
    var html = '<nav class="scheda-nav" aria-label="Sentieri">';
    BANDS.forEach(function (b) {
      var m = meta(b);
      html += '<a class="scheda-tab' + (b === active ? " active" : "") + '" href="' + schedaUrl(b) + '"' +
        (b === active ? ' aria-current="page"' : "") + '>' + esc(m.label || b) + '</a>';
    });
    html += '<a class="scheda-tab' + (active === "miti" ? " active" : "") + '" href="' + schedaUrl("miti") + '"' +
      (active === "miti" ? ' aria-current="page"' : "") + '>Miti</a>';
    html += '<a class="scheda-tab scheda-back" href="./">← Torna al gioco</a></nav>';
    return html;
  }

  function footHtml() {
    return '<footer class="scheda-foot">' +
      '<p><strong>Il Gufo Perché</strong> — gioco educativo gratuito, senza pubblicità e senza cookie; statistiche di visita aggregate con GoatCounter. ' +
      'I testi sono originali: contenuti con licenza CC BY-NC-SA 4.0, codice con licenza MIT. ' +
      '<a href="licenza.html" target="_blank" rel="noopener noreferrer">Licenza</a> · ' +
      '<a href="privacy.html" target="_blank" rel="noopener noreferrer">Nota privacy</a>. ' +
      'Il gioco è online su https://dipalmal.github.io/nottola/</p></footer>';
  }

  /* Mescola le tre possibilità, come nel gioco, così l’ordine non è fisso. */
  function mixedOptions(options) {
    var order = options.map(function (_, idx) { return idx; });
    for (var k = order.length - 1; k > 0; k--) {
      var j = Math.floor(Math.random() * (k + 1));
      var tmp = order[k];
      order[k] = order[j];
      order[j] = tmp;
    }
    return order.map(function (idx) { return options[idx]; });
  }

  function linesHtml(n) {
    var h = '<div class="scheda-lines" aria-hidden="true">';
    for (var i = 0; i < n; i++) h += "<span></span>";
    return h + "</div>";
  }

  /* Riquadro per la riflessione personale: la domanda della fascia e righe per scrivere. */
  function reflectionHtml(prompt) {
    return '<div class="scheda-reflection">' +
      '<p class="scheda-reflection-title">' + esc(ui("sheetReflectionTitle", "La mia riflessione")) + '</p>' +
      (prompt ? '<p class="scheda-reflection-prompt">' + esc(prompt) + '</p>' : '') +
      linesHtml(3) + '</div>';
  }

  function cardsHtml(band) {
    var list = meta(band).cards || [];
    var html = "";
    list.forEach(function (c, i) {
      html += '<section class="scheda-card">' +
        '<header class="scheda-card-head"><span class="scheda-num" aria-hidden="true">' + (i + 1) + '</span>' +
        '<div><p class="scheda-theme">' + esc(c.theme) + '</p><h2>' + esc(c.title) + '</h2></div></header>' +
        '<p class="scheda-situation">' + linkify(c.situation) + '</p>' +
        '<p class="scheda-question"><span aria-hidden="true">🦉</span> ' + linkify(c.question) + '</p>' +
        '<ol class="scheda-options">';
      mixedOptions(c.options).forEach(function (o) {
        html += '<li><p class="scheda-option-text">' + linkify(o.text) + '</p>' +
          '<p class="scheda-option-feedback"><span class="scheda-feedback-label">' +
          esc(ui("sheetFeedbackLabel", "Il gufo commenta")) + ':</span> ' + linkify(o.feedback || "") + '</p></li>';
      });
      html += '</ol>';
      if (c.why && c.why.a) {
        html += '<div class="scheda-why"><p class="scheda-why-q">' + esc(ui("whyLabel", "Il perché del gufo")) + ': ' +
          linkify(c.why.q) + '</p><p>' + linkify(c.why.a) + '</p></div>';
      }
      html += reflectionHtml(meta(band).reflection || ui("reflectionPrompt", "E tu, cosa ne pensi adesso? Prova a scrivere il tuo pensiero."));
      html += '</section>';
    });
    return html;
  }

  function renderIndex() {
    var html = '<nav class="scheda-nav" aria-label="Sentieri">' +
      '<a class="scheda-tab scheda-back" href="./">← Torna al gioco</a></nav>' +
      '<h1 class="scheda-title">Schede didattiche stampabili</h1>' +
      '<p class="scheda-intro">Scegli un sentiero: si apre una scheda pronta da stampare con le domande, le tre possibilità (tutte sostenibili) con il commento neutro del gufo, «Il perché del gufo» e uno spazio per la riflessione personale. ' +
      'Ogni scheda si può usare a scuola o a casa; per giocare online torna al <a href="./">gioco</a>.</p><ul class="scheda-intro">';
    BANDS.forEach(function (b) {
      var m = meta(b);
      var n = (m.cards || []).length;
      html += '<li><a class="scheda-tab" href="' + schedaUrl(b) + '">' + esc(m.label || b) + '</a> — ' +
        esc(m.name || "") + ' (' + n + ' domande)</li>';
    });
    var mitiN = ((C.miti && C.miti.cards) || []).length;
    html += '<li><a class="scheda-tab" href="' + schedaUrl("miti") + '">I miti della filosofia</a> — ' +
      'racconto, idea, perché del gufo e domanda aperta (' + mitiN + ' miti)</li>';
    html += '</ul>' + footHtml();
    root.innerHTML = html;
    document.title = "Schede didattiche — Il Gufo Perché";
  }

  function renderBand(band) {
    var m = meta(band);
    var list = m.cards || [];
    var html = navHtml(band) +
      '<h1 class="scheda-title">' + esc(m.label || band) + (m.name ? ' — ' + esc(m.name) : '') + '</h1>' +
      '<p class="scheda-lead">' + esc(ui("aboutTitle", "Per genitori e insegnanti")) + ' · scheda didattica stampabile · ' +
      list.length + ' domande</p>' +
      '<p class="scheda-legend">Leggete la situazione e la domanda. Ognuno sceglie la possibilità che gli sembra migliore, poi si leggono i commenti del gufo: sono neutri, nessuno è un verdetto e nessuna scelta viene bocciata. ' +
      'Ogni possibilità è una posizione che si può sostenere: confrontate le ragioni e provate a dire che cosa vi farebbe cambiare idea. Poi c’è «Il perché del gufo» e, alla fine, la riflessione personale da scrivere nello spazio apposito.' +
      (band === "famiglia" ? ' Questo sentiero è pensato per giocare insieme, bambini e adulti.' : '') + '</p>' +
      '<div class="scheda-actions"><button type="button" class="scheda-print" id="printBtn">Stampa questa scheda</button></div>' +
      cardsHtml(band) + footHtml();
    root.innerHTML = html;
    document.title = "Scheda didattica — " + (m.label || band) + " — Il Gufo Perché";
    var btn = document.getElementById("printBtn");
    if (btn) btn.addEventListener("click", function () { window.print(); });
  }

  function mitiCardsHtml() {
    var M = C.miti || { cards: [] };
    var html = "";
    (M.cards || []).forEach(function (c, i) {
      var band = meta(c.band).label || c.band || "";
      html += '<section class="scheda-card mito-card">' +
        '<header class="scheda-card-head"><span class="scheda-num" aria-hidden="true">' + (i + 1) + '</span>' +
        '<div><p class="scheda-theme">' + esc(c.theme) + (band ? ' · ' + esc(band) : '') + '</p>' +
        '<h2>' + esc(c.title) + '</h2></div></header>' +
        (c.source ? '<p class="mito-meta">' + esc(M.sourceLabel || "Da") + ': ' + linkify(c.source) + '</p>' : '') +
        '<p class="scheda-situation">' + linkify(c.story) + '</p>' +
        '<p class="mito-idea"><span class="mito-label">' + esc(M.ideaLabel || "L’idea") + '</span>' + linkify(c.idea) + '</p>' +
        (c.why && c.why.a ? '<div class="scheda-why"><p class="scheda-why-q">' + esc(ui("whyLabel", "Il perché del gufo")) + ': ' +
          linkify(c.why.q) + '</p><p>' + linkify(c.why.a) + '</p></div>' : '') +
        '<p class="scheda-question mito-question"><span aria-hidden="true">🦉</span> ' + esc(M.questionLabel || "Domanda per pensare") +
        ': ' + linkify(c.question) + '</p>' +
        reflectionHtml(c.question) +
        '</section>';
    });
    return html;
  }

  function renderMiti() {
    var M = C.miti || { cards: [] };
    var list = M.cards || [];
    var html = navHtml("miti") +
      '<h1 class="scheda-title">' + esc(M.title || "I miti della filosofia") + '</h1>' +
      '<p class="scheda-lead">' + esc(ui("aboutTitle", "Per genitori e insegnanti")) + ' · scheda didattica stampabile · ' +
      list.length + ' miti</p>' +
      '<p class="scheda-legend">' + esc(M.legend || "") + '</p>' +
      '<div class="scheda-actions"><button type="button" class="scheda-print" id="printBtn">Stampa questa scheda</button></div>' +
      mitiCardsHtml() + footHtml();
    root.innerHTML = html;
    document.title = "Scheda didattica — I miti della filosofia — Il Gufo Perché";
    var btn = document.getElementById("printBtn");
    if (btn) btn.addEventListener("click", function () { window.print(); });
  }

  var requested = param("band");
  if (requested === "miti") {
    renderMiti();
  } else if (BANDS.indexOf(requested) !== -1) {
    renderBand(requested);
  } else {
    renderIndex();
  }
})();
