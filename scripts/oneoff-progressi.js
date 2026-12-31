/* One-off: aggiunge il salvataggio/caricamento dei progressi su file.
   Uso: node scripts/oneoff-progressi.js content | version */
const fs = require("fs");
const mode = process.argv[2];

function read(p) { return fs.readFileSync(p, "utf8"); }
function write(p, s) { fs.writeFileSync(p, s); }
function rep(file, from, to) {
  const s = read(file);
  if (s.indexOf(from) === -1) {
    console.error("NOT FOUND in " + file + ": " + from.slice(0, 80));
    process.exit(1);
  }
  write(file, s.split(from).join(to));
}

if (mode === "content") {
  write("js/progress-file.js", `/* Il Gufo Perché — salvataggio e caricamento dei progressi su file.
   I progressi restano nel browser (localStorage); qui si possono esportare
   in un file JSON e reimportare su un altro dispositivo per riprendere il gioco. */
(function () {
  "use strict";

  var KEY = "gufo-perche-v2";
  var MITI_KEY = "gufo-perche-miti-v1";
  var BANDS = ["5-7", "8-10", "media", "famiglia"];
  var APP_ID = "il-gufo-perche";
  var KIND = "progressi";
  var FORMAT = 1;

  function ui(key, fallback) {
    var it = (window.GUFO_I18N && window.GUFO_I18N.it) || {};
    return (it.ui && it.ui[key]) || fallback;
  }

  function el(id) { return document.getElementById(id); }

  function readJSON(key) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return null;
      var data = JSON.parse(raw);
      return (data && typeof data === "object" && !Array.isArray(data)) ? data : null;
    } catch (e) { return null; }
  }

  function isObj(v) {
    return !!v && typeof v === "object" && !Array.isArray(v);
  }

  function cleanProgress(p) {
    var out = { lang: "it", sound: true, band: null, theme: null, choices: {}, reflections: {} };
    if (!isObj(p)) return out;
    if (p.sound === false) out.sound = false;
    if (typeof p.band === "string" && BANDS.indexOf(p.band) !== -1) out.band = p.band;
    if (typeof p.theme === "string" || p.theme === null) out.theme = p.theme;
    if (isObj(p.choices)) {
      BANDS.forEach(function (b) {
        if (!isObj(p.choices[b])) return;
        var c = {};
        Object.keys(p.choices[b]).forEach(function (id) {
          var v = p.choices[b][id];
          if (typeof v === "number" && isFinite(v) && Math.floor(v) === v && v >= 0 && v <= 2) c[id] = v;
        });
        out.choices[b] = c;
      });
    }
    if (isObj(p.reflections)) {
      BANDS.forEach(function (b) {
        if (!isObj(p.reflections[b])) return;
        var r = {};
        Object.keys(p.reflections[b]).forEach(function (id) {
          var v = p.reflections[b][id];
          if (typeof v === "string") r[id] = v.slice(0, 5000);
        });
        out.reflections[b] = r;
      });
    }
    return out;
  }

  function cleanMyths(m) {
    var out = {};
    if (!isObj(m)) return out;
    Object.keys(m).forEach(function (k) {
      if (/^[A-Za-z0-9_-]{1,60}$/.test(k) && m[k]) out[k] = true;
    });
    return out;
  }

  function showMsg(text) {
    var m = el("progressMsg");
    if (!m) return;
    m.textContent = text;
    m.hidden = false;
  }

  function today() {
    var d = new Date();
    function p(n) { return (n < 10 ? "0" : "") + n; }
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
  }

  function exportProgress(ev) {
    if (ev) ev.preventDefault();
    var data = {
      app: APP_ID,
      kind: KIND,
      format: FORMAT,
      exportedAt: new Date().toISOString(),
      progress: cleanProgress(readJSON(KEY)),
      myths: cleanMyths(readJSON(MITI_KEY))
    };
    try {
      var blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "gufo-perche-progressi-" + today() + ".json";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      showMsg(ui("progressExported", "File dei progressi creato: lo trovi tra i file scaricati."));
    } catch (e) {
      showMsg(ui("progressExportError", "Non è stato possibile creare il file dei progressi."));
    }
  }

  function importText(text) {
    var data;
    try { data = JSON.parse(text); } catch (e) { data = null; }
    if (!isObj(data) || data.app !== APP_ID || data.kind !== KIND || data.format !== FORMAT || !isObj(data.progress)) {
      showMsg(ui("progressError", "Il file non è valido: i progressi non sono stati toccati."));
      return;
    }
    var progress = cleanProgress(data.progress);
    var myths = cleanMyths(data.myths);
    if (!window.confirm(ui("progressConfirmImport", "Vuoi sostituire i progressi di questo dispositivo con quelli del file?"))) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(progress));
      localStorage.setItem(MITI_KEY, JSON.stringify(myths));
    } catch (e) {
      showMsg(ui("progressError", "Il file non è valido: i progressi non sono stati toccati."));
      return;
    }
    showMsg(ui("progressImported", "Progressi caricati. Il gioco si riapre…"));
    setTimeout(function () { location.reload(); }, 700);
  }

  function bind() {
    var exportBtn = el("exportProgressBtn");
    var importBtn = el("importProgressBtn");
    var input = el("importProgressInput");
    if (!exportBtn || !importBtn || !input) return;

    exportBtn.addEventListener("click", exportProgress);

    importBtn.addEventListener("click", function (ev) {
      ev.preventDefault();
      input.value = "";
      input.click();
    });

    input.addEventListener("change", function () {
      var file = input.files && input.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () { importText(String(reader.result || "")); };
      reader.onerror = function () {
        showMsg(ui("progressError", "Il file non è valido: i progressi non sono stati toccati."));
      };
      reader.readAsText(file);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bind);
  } else {
    bind();
  }
})();
`);

  rep("index.html",
    '      <div id="aboutBody"></div>\n      <p class="about-version" data-i18n="version">Versione 1.7.22</p>',
    '      <div id="aboutBody"></div>\n' +
    '      <p class="about-sheets" id="aboutProgress">\n' +
    '        <a class="wiki-link" href="#" id="exportProgressBtn" data-i18n="progressExport">Salva i progressi in un file</a>\n' +
    '        ·\n' +
    '        <a class="wiki-link" href="#" id="importProgressBtn" data-i18n="progressImport">Carica i progressi da un file</a>\n' +
    '      </p>\n' +
    '      <p class="about-sheets" id="progressMsg" role="status" aria-live="polite" hidden></p>\n' +
    '      <input type="file" id="importProgressInput" accept=".json,application/json" hidden>\n' +
    '      <p class="about-version" data-i18n="version">Versione 1.7.25</p>');
  rep("index.html",
    '  <script src="js/app.js"></script>\n',
    '  <script src="js/app.js"></script>\n  <script src="js/progress-file.js"></script>\n');

  rep("js/content.it.js",
    '    version: "Versione 1.7.24"',
    '    progressExport: "Salva i progressi in un file",\n' +
    '    progressImport: "Carica i progressi da un file",\n' +
    '    progressExported: "File dei progressi creato: lo trovi tra i file scaricati.",\n' +
    '    progressExportError: "Non è stato possibile creare il file dei progressi.",\n' +
    '    progressConfirmImport: "Vuoi sostituire i progressi di questo dispositivo con quelli del file?",\n' +
    '    progressImported: "Progressi caricati. Il gioco si riapre…",\n' +
    '    progressError: "Il file non è valido: i progressi non sono stati toccati.",\n' +
    '    version: "Versione 1.7.24"');

  rep("sw.js",
    '  "./js/app.js",\n',
    '  "./js/app.js",\n  "./js/progress-file.js",\n');

  rep("README.md",
    'js/app.js                     logica del gioco, temi, suoni, PWA',
    'js/app.js                     logica del gioco, temi, suoni, PWA\njs/progress-file.js          salvataggio e caricamento dei progressi su file');
  console.log("content ok");
} else if (mode === "version") {
  rep("js/content.it.js", 'version: "Versione 1.7.24"', 'version: "Versione 1.7.25"');
  rep("sw.js", 'var VERSION = "gufo-perche-v1.7.24";', 'var VERSION = "gufo-perche-v1.7.25";');
  console.log("version ok");
} else {
  console.error("mode mancante");
  process.exit(1);
}
