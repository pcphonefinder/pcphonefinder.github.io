// Language switcher shared by every page (English / Korean).
(function () {
  var KEY = "ppf-lang";

  function readSaved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(v) {
    try { localStorage.setItem(KEY, v); } catch (e) { /* private mode etc. */ }
  }
  function detect() {
    try {
      var q = new URLSearchParams(location.search).get("lang");
      if (q === "ko" || q === "en") return q;
    } catch (e) { /* old browser */ }
    var s = readSaved();
    if (s === "ko" || s === "en") return s;
    var langs = navigator.languages || [navigator.language || "en"];
    for (var i = 0; i < langs.length; i++) {
      if (/^ko/i.test(langs[i])) return "ko";
      if (/^en/i.test(langs[i])) return "en";
    }
    return "en";
  }

  function apply(lang) {
    var dict = (window.I18N || {})[lang] || {};
    document.documentElement.lang = lang;
    var i, els;
    els = document.querySelectorAll("[data-i18n]");
    for (i = 0; i < els.length; i++) {
      var k = els[i].getAttribute("data-i18n");
      if (dict[k] != null) els[i].textContent = dict[k];
    }
    els = document.querySelectorAll("[data-i18n-html]");
    for (i = 0; i < els.length; i++) {
      var h = els[i].getAttribute("data-i18n-html");
      if (dict[h] != null) els[i].innerHTML = dict[h];
    }
    els = document.querySelectorAll("[data-i18n-aria]");
    for (i = 0; i < els.length; i++) {
      var a = els[i].getAttribute("data-i18n-aria");
      if (dict[a] != null) els[i].setAttribute("aria-label", dict[a]);
    }
    els = document.querySelectorAll("[data-lang]");
    for (i = 0; i < els.length; i++) {
      els[i].hidden = els[i].getAttribute("data-lang") !== lang;
    }
    if (dict._title) document.title = dict._title;
    var md = document.querySelector('meta[name="description"]');
    if (md && dict._desc) md.setAttribute("content", dict._desc);
    var btn = document.getElementById("lang-btn");
    if (btn) btn.textContent = lang === "ko" ? "English" : "한국어";
    if (typeof window.onLangApplied === "function") window.onLangApplied(lang, dict);
  }

  var current = detect();
  apply(current);

  document.addEventListener("click", function (e) {
    var t = e.target;
    while (t && t !== document) {
      if (t.id === "lang-btn") {
        current = current === "ko" ? "en" : "ko";
        save(current);
        apply(current);
        return;
      }
      t = t.parentNode;
    }
  });
})();
