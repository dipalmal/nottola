/* Gufo Perché — registro delle lingue.
   Ogni lingua vive in un file separato (content.<codice>.js) e si registra
   dentro window.GUFO_I18N. */
window.GUFO_I18N = window.GUFO_I18N || {};

window.GUFO_LANGS = ["it", "en", "es", "fr"];

window.GUFO_LANG_NAMES = {
  it: "Italiano",
  en: "English",
  es: "Español",
  fr: "Français"
};

/* Lingua predefinita: italiano. */
window.GUFO_DEFAULT_LANG = "it";
