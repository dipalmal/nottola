/* One-off: stile della scheda, testi nuovi e versione 1.7.26.
   Uso: node scripts/scheda-patch-b.js content | version */
const fs = require("fs");
const mode = process.argv[2];
function rep(file, from, to) {
  let s = fs.readFileSync(file, "utf8");
  if (s.indexOf(from) === -1) { console.error("NOT FOUND in " + file + ": " + from.slice(0, 80)); process.exit(1); }
  fs.writeFileSync(file, s.split(from).join(to));
}
if (mode === "content") {
  rep("css/style.css",
".scheda-options li { margin-bottom: 4px; }\n.scheda-stars { white-space: nowrap; font-weight: 900; color: #a86b00; margin-left: 4px; }",
".scheda-options li { margin-bottom: 8px; }\n.scheda-option-text { margin: 0 0 2px; font-weight: 700; }\n.scheda-option-feedback { margin: 0; font-size: .92em; color: #55538f; line-height: 1.5; }\n.scheda-feedback-label { font-weight: 900; }\n.scheda-stars { white-space: nowrap; font-weight: 900; color: #a86b00; margin-left: 4px; }");
  rep("css/style.css",
".scheda-why .scheda-why-q { font-weight: 900; margin-bottom: 2px; }\n.scheda-foot {",
".scheda-why .scheda-why-q { font-weight: 900; margin-bottom: 2px; }\n.scheda-reflection { margin-top: 10px; border: 2px solid #cfcbe8; border-radius: 10px; padding: 8px 12px 10px; }\n.scheda-reflection-title { margin: 0 0 2px; font-weight: 900; color: #2b2a5e; font-size: .92rem; }\n.scheda-reflection-prompt { margin: 0 0 4px; color: #37356b; line-height: 1.45; font-size: .92rem; }\n.scheda-lines { margin-top: 4px; }\n.scheda-lines span { display: block; height: 1.7em; border-bottom: 1px solid #b9b5d6; }\n.scheda-foot {");
  rep("css/style.css",
"  .scheda-card { border-color: #999; }\n  .scheda-why, .mito-idea { background: #fff; border-color: #999; }",
"  .scheda-card { border-color: #999; }\n  .scheda-why, .mito-idea { background: #fff; border-color: #999; }\n  .scheda-reflection, .scheda-lines span { border-color: #999; }\n  .scheda-option-feedback, .scheda-feedback-label { color: #111 !important; }");
  rep("js/content.it.js",
"    version: \"Versione 1.7.25\"",
"    sheetFeedbackLabel: \"Il gufo commenta\",\n    sheetReflectionTitle: \"La mia riflessione\",\n    version: \"Versione 1.7.25\"");
  console.log("content ok");
} else if (mode === "version") {
  rep("js/content.it.js", 'version: "Versione 1.7.25"', 'version: "Versione 1.7.26"');
  rep("sw.js", 'var VERSION = "gufo-perche-v1.7.25";', 'var VERSION = "gufo-perche-v1.7.26";');
  rep("index.html", 'data-i18n="version">Versione 1.7.25</p>', 'data-i18n="version">Versione 1.7.26</p>');
  console.log("version ok");
} else {
  console.error("mode mancante");
  process.exit(1);
}
