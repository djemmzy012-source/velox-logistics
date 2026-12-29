/* Velox Logistics shared language preferences and navigation translations. */
(function () {
  "use strict";
  const STORAGE_KEY = "veloxLanguage";
  const supported = ["en", "de", "fr", "ru", "zh"];
  const nav = {
    en: {home:"Home",services:"Services",freight:"Freight",customs:"Customs",logistics:"Logistics",about:"About",contact:"Contact",locations:"Locations",tracking:"Track & Trace",customsHelp:"Customs Help",track:"Track",ship:"Ship Now",quickQuote:"Quick Quote"},
    de: {home:"Startseite",services:"Dienstleistungen",freight:"Fracht",customs:"Zoll",logistics:"Logistik",about:"Über uns",contact:"Kontakt",locations:"Standorte",tracking:"Sendungsverfolgung",customsHelp:"Zollhilfe",track:"Verfolgen",ship:"Jetzt versenden",quickQuote:"Schnellangebot"},
    fr: {home:"Accueil",services:"Services",freight:"Fret",customs:"Douanes",logistics:"Logistique",about:"À propos",contact:"Contact",locations:"Agences",tracking:"Suivi",customsHelp:"Aide douanière",track:"Suivre",ship:"Envoyer",quickQuote:"Devis rapide"},
    ru: {home:"Главная",services:"Услуги",freight:"Грузоперевозки",customs:"Таможня",logistics:"Логистика",about:"О компании",contact:"Контакты",locations:"Отделения",tracking:"Отслеживание",customsHelp:"Помощь по таможне",track:"Отследить",ship:"Отправить",quickQuote:"Быстрый расчёт"},
    zh: {home:"首页",services:"服务",freight:"货运",customs:"海关",logistics:"物流",about:"关于我们",contact:"联系",locations:"网点",tracking:"货件追踪",customsHelp:"海关帮助",track:"追踪",ship:"立即寄件",quickQuote:"快速报价"}
  };
  const routeKeys = {
    "index.html":"home","services.html":"services","freight.html":"freight","customs.html":"customs",
    "logistics.html":"logistics","about.html":"about","support.html":"contact","contact.html":"contact",
    "locations.html":"locations","tracking.html":"tracking","quick-quote.html":"quickQuote"
  };
  function getLanguage() {
    try { const value = localStorage.getItem(STORAGE_KEY); if (supported.includes(value)) return value; } catch (_) {}
    return "en";
  }
  function ensureLanguageSelector() {
    if (document.querySelector("#langSelect,#mobileLangSelect,.drawer-language-select,.lang-select,.velox-language-switcher")) return;
    const host = document.querySelector(".nav-actions") || document.querySelector(".main-nav .container") || document.querySelector("header");
    if (!host) return;
    const select = document.createElement("select");
    select.className = "velox-language-switcher lang-select";
    select.setAttribute("aria-label", "Choose website language");
    select.style.cssText = "padding:8px 9px;border:1px solid #d8e0e9;border-radius:5px;background:#fff;color:#24364b;font:600 11px Inter,Arial,sans-serif;max-width:118px";
    [["en","English"],["de","Deutsch"],["fr","Français"],["ru","Русский"],["zh","中文"]].forEach(function (item) {
      const option = document.createElement("option"); option.value = item[0]; option.textContent = item[1]; select.appendChild(option);
    });
    host.insertBefore(select, host.firstChild);
  }
  function setSelectors(lang) {
    document.querySelectorAll("#langSelect,#mobileLangSelect,.drawer-language-select,.lang-select,.velox-language-switcher").forEach(function (select) {
      if ([...select.options].some(option => option.value === lang)) select.value = lang;
    });
  }
  function translateNavigation(lang) {
    const words = nav[lang] || nav.en;
    document.querySelectorAll(".nav-links a[href],.nav-actions a[href],.mobile-drawer-quote").forEach(function (link) {
      const href = (link.getAttribute("href") || "").split("#")[0].split("?")[0].split("/").pop();
      let key = routeKeys[href];
      if (link.classList.contains("mobile-drawer-quote")) key = href === "quick-quote.html" ? "quickQuote" : "ship";
      if (link.classList.contains("btn-track")) key = "track";
      if (link.classList.contains("btn-ship")) key = "ship";
      if (!key || !words[key]) return;
      const textNode = [...link.childNodes].find(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
      if (textNode) textNode.textContent = " " + words[key] + " ";
      else if (!link.querySelector("i,svg")) link.textContent = words[key];
    });
  }
  function apply(lang, persist) {
    if (!supported.includes(lang)) lang = "en";
    setSelectors(lang);
    translateNavigation(lang);
    if (persist) { try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {} }
    if (typeof window.changeLanguage === "function") {
      try { window.changeLanguage(false, lang); } catch (_) { try { window.changeLanguage(); } catch (_) {} }
    }
  }
  document.addEventListener("change", function (event) {
    const select = event.target;
    if (!select.matches("#langSelect,#mobileLangSelect,.drawer-language-select,.lang-select,.velox-language-switcher")) return;
    apply(select.value, true);
  });
  document.addEventListener("DOMContentLoaded", function () {
    ensureLanguageSelector();
    const lang = getLanguage();
    apply(lang, false);
  });
  if (document.readyState !== "loading") { ensureLanguageSelector(); apply(getLanguage(), false); }
  window.veloxSetLanguage = function (lang) { apply(lang, true); };
})();