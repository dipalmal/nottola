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
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&quot;", "'": "&#39;" }[c];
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
    "Aristotle": "Aristotele",
    "Descartes": "Rene%C3%A9_Descartes",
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
  var PHILO_RE = new RegExp("(^|[^A-Za-zWÀ-ÿ])(" + PHILO_NAMES.join("|") + ")(?![A-Za-zÀ-ÿ])", "g");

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
        (b === active ? ' aria-current="page"' : "") + '>' + esc(M.label || b) + '</a>';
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
    for (v