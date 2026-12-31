/* One-off: nuova scheda didattica (js/scheda.js) e README. */
const fs = require("fs");
function rep(file, from, to) {
  let s = fs.readFileSync(file, "utf8");
  if (s.indexOf(from) === -1) { console.error("NOT FOUND in " + file + ": " + from.slice(0, 80)); process.exit(1); }
  fs.writeFileSync(file, s.split(from).join(to));
}

rep("js/scheda.js",
"/* Il Gufo Perché — scheda didattica stampabile (scheda.html?band=5-7).\n   Mostra le domande di un sentiero con le tre possibilità e «Il perché del gufo». */",
"/* Il Gufo Perché — scheda didattica stampabile (scheda.html?band=5-7).\n   Mostra le domande di un sentiero con le tre possibilità, il commento neutro\n   del gufo per ogni possibilità, «Il perché del gufo» e uno spazio per la riflessione. */");

rep("js/scheda.js",
"  function cardsHtml(band) {",
"  function linesHtml(n) {\n    var h = '<div class=\"scheda-lines\" aria-hidden=\"true\">';\n    for (var i = 0; i < n; i++) h += \"<span></span>\";\n    return h + \"</div>\";\n  }\n\n  /* Riquadro per la riflessione personale: la domanda della fascia e righe per scrivere. */\n  function reflectionHtml(prompt) {\n    return '<div class=\"scheda-reflection\">' +\n      '<p class=\"scheda-reflection-title\">' + esc(ui(\"sheetReflectionTitle\", \"La mia riflessione\")) + '</p>' +\n      (prompt ? '<p class=\"scheda-reflection-prompt\">' + esc(prompt) + '</p>' : '') +\n      linesHtml(3) + '</div>';\n  }\n\n  function cardsHtml(band) {");

rep("js/scheda.js",
"      mixedOptions(c.options).forEach(function (o) {\n        html += '<li>' + esc(o.text) + '</li>';\n      });\n      html += '</ol>';\n      if (c.why && c.why.a) {\n        html += '<div class=\"scheda-why\"><p class=\"scheda-why-q\">' + esc(ui(\"whyLabel\", \"Il perché del gufo\")) + ': ' +\n          esc(c.why.q) + '</p><p>' + esc(c.why.a) + '</p></div>';\n      }\n      html += '</section>';",
"      mixedOptions(c.options).forEach(function (o) {\n        html += '<li><p class=\"scheda-option-text\">' + esc(o.text) + '</p>' +\n          '<p class=\"scheda-option-feedback\"><span class=\"scheda-feedback-label\">' +\n          esc(ui(\"sheetFeedbackLabel\", \"Il gufo commenta\")) + ':</span> ' + esc(o.feedback || \"\") + '</p></li>';\n      });\n      html += '</ol>';\n      if (c.why && c.why.a) {\n        html += '<div class=\"scheda-why\"><p class=\"scheda-why-q\">' + esc(ui(\"whyLabel\", \"Il perché del gufo\")) + ': ' +\n          esc(c.why.q) + '</p><p>' + esc(c.why.a) + '</p></div>';\n      }\n      html += reflectionHtml(meta(band).reflection || ui(\"reflectionPrompt\", \"E tu, cosa ne pensi adesso? Prova a scrivere il tuo pensiero.\"));\n      html += '</section>';");

rep("js/scheda.js",
"      '<p class=\"scheda-intro\">Scegli un sentiero: si apre una scheda pronta da stampare con le domande, le tre possibilità e «Il perché del gufo». ' +",
"      '<p class=\"scheda-intro\">Scegli un sentiero: si apre una scheda pronta da stampare con le domande, le tre possibilità con il commento neutro del gufo, «Il perché del gufo» e uno spazio per la riflessione personale. ' +");

rep("js/scheda.js",
"      '<p class=\"scheda-legend\">Leggete la situazione, scegliete insieme tra le tre possibilità e poi confrontatevi con «Il perché del gufo». ' +\n      'Nessuna risposta è sbagliata: ogni scelta riceve una spiegazione. Una stella per la risposta, una per la riflessione personale.' +\n      (band === \"famiglia\" ? ' Questo sentiero è pensato per giocare insieme, bambini e adulti.' : '') + '</p>' +",
"      '<p class=\"scheda-legend\">Leggete la situazione e la domanda. Ognuno sceglie una possibilità, poi si leggono i commenti del gufo: sono neutri, nessuno è un verdetto e nessuna scelta viene bocciata. ' +\n      'Ogni commento apre un punto di vista diverso: confrontate le ragioni. Poi c’è «Il perché del gufo» e, alla fine, la riflessione personale da scrivere nello spazio apposito.' +\n      (band === \"famiglia\" ? ' Questo sentiero è pensato per giocare insieme, bambini e adulti.' : '') + '</p>' +");

rep("js/scheda.js",
"        '<p class=\"scheda-question mito-question\"><span aria-hidden=\"true\">🦉</span> ' + esc(M.questionLabel || \"Domanda per pensare\") +\n        ': ' + esc(c.question) + '</p>' +\n        '</section>';",
"        '<p class=\"scheda-question mito-question\"><span aria-hidden=\"true\">🦉</span> ' + esc(M.questionLabel || \"Domanda per pensare\") +\n        ': ' + esc(c.question) + '</p>' +\n        reflectionHtml(\"\") +\n        '</section>';");

rep("README.md",
"Per ogni sentiero c’è una scheda pronta da stampare: le domande con le tre possibilità e «Il perché del gufo». Si apre dalla finestra «Per genitori e insegnanti» oppure da `scheda.html` (per esempio `scheda.html?band=8-10`, `scheda.html?band=famiglia`). C’è anche la scheda dei miti in `scheda.html?band=miti`. La pagina ha il pulsante «Stampa questa scheda» e uno stile di stampa dedicato. Anche nella scheda le tre possibilità sono mescolate a ogni apertura, come nel gioco.",
"Per ogni sentiero c’è una scheda pronta da stampare che segue il metodo del gioco:\n\n- la situazione, la domanda e le tre possibilità, mescolate a ogni apertura come nel gioco;\n- per ogni possibilità il **commento neutro del gufo**: spiega un punto di vista e non dà verdetti, e nessuna scelta viene bocciata;\n- **«Il perché del gufo»** con la domanda del perché e l’idea del filosofo;\n- un riquadro **«La mia riflessione»** con la domanda di riflessione della fascia e tre righe per scrivere il proprio pensiero.\n\nSi apre dalla finestra «Per genitori e insegnanti» oppure da `scheda.html` (per esempio `scheda.html?band=8-10`, `scheda.html?band=famiglia`). C’è anche la scheda dei miti in `scheda.html?band=miti`, con il riquadro per la riflessione dopo la domanda aperta. La pagina ha il pulsante «Stampa questa scheda» e uno stile di stampa dedicato.");
console.log("a ok");
