/* Il Gufo Perché — salvataggio e caricamento dei progressi su file.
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
    var oldProgress = null;
    var oldMyths = null;
    var readOk = false;
    try {
      oldProgress = localStorage.getItem(KEY);
      oldMyths = localStorage.getItem(MITI_KEY);
      readOk = true;
      var newProgress = JSON.stringify(progress);
      var newMyths = JSON.stringify(myths);
      localStorage.setItem(KEY, newProgress);
      localStorage.setItem(MITI_KEY, newMyths);
      if (localStorage.getItem(KEY) !== newProgress || localStorage.getItem(MITI_KEY) !== newMyths) {
        throw new Error("Verifica del salvataggio non riuscita");
      }
    } catch (e) {
      var restored = false;
      if (readOk) {
        try {
          /* Riscrive solo le voci che sono cambiate: se il salvataggio si è
             fermato a metà, l’altra voce è ancora quella di prima. */
          if (localStorage.getItem(KEY) !== oldProgress) {
            if (oldProgress === null) localStorage.removeItem(KEY); else localStorage.setItem(KEY, oldProgress);
          }
          if (localStorage.getItem(MITI_KEY) !== oldMyths) {
            if (oldMyths === null) localStorage.removeItem(MITI_KEY); else localStorage.setItem(MITI_KEY, oldMyths);
          }
          restored = localStorage.getItem(KEY) === oldProgress && localStorage.getItem(MITI_KEY) === oldMyths;
        } catch (e2) { restored = false; }
      }
      showMsg(restored
        ? ui("progressSaveError", "Non è stato possibile salvare i progressi su questo dispositivo: i dati di prima non sono stati cambiati.")
        : ui("progressSaveLost", "Non è stato possibile salvare i progressi e nemmeno ripristinare quelli di prima. Ricarica la pagina e controlla i progressi."));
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
      /* Toglie il messaggio di un'operazione precedente: se si annulla
         la scelta del file, non resta un avviso che non vale più. */
      var msg = el("progressMsg");
      if (msg) { msg.hidden = true; msg.textContent = ""; }
      input.value = "";
      input.click();
    });

    input.addEventListener("change", function () {
      var file = input.files && input.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () { importText(String(reader.result || "")); };
      reader.onerror = function () {
        showMsg(ui("progressReadError", "Non è stato possibile leggere il file: i progressi non sono stati toccati."));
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
