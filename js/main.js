(function () {
  var NAME = "Tu Nombre"; // <- reemplazá por tu nombre (también en <title> de index.html)
  var lang = "es";
  try { lang = localStorage.getItem("lang") || (navigator.language || "es").slice(0, 2); } catch (e) {}
  if (!window.I18N[lang]) lang = "es";

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function renderProjects(t) {
    var box = document.getElementById("project-list");
    box.textContent = "";
    window.PROJECTS.forEach(function (p) {
      var card = el("article", "card");
      card.appendChild(el("h3", "", t["project." + p.key + ".name"]));
      card.appendChild(el("p", "", t["project." + p.key + ".summary"]));
      var ul = el("ul");
      t["project." + p.key + ".points"].forEach(function (pt) { ul.appendChild(el("li", "", pt)); });
      card.appendChild(ul);
      var tags = el("ul", "tags");
      p.tags.forEach(function (tag) { tags.appendChild(el("li", "", tag)); });
      card.appendChild(tags);
      var actions = el("div", "actions");
      var live = el("a", "btn primary", t["project.live"]); live.href = p.live;
      live.target = "_blank"; live.rel = "noopener";
      var repo = el("a", "btn", t["project.repo"]); repo.href = p.repo;
      repo.target = "_blank"; repo.rel = "noopener";
      actions.appendChild(live); actions.appendChild(repo);
      card.appendChild(actions);
      box.appendChild(card);
    });
  }

  function isPlaceholder(s) { return /^\[.*\]$/.test(s); }

  function apply() {
    var t = window.I18N[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (n) {
      var v = t[n.getAttribute("data-i18n")];
      if (v === undefined) return;
      if (isPlaceholder(v)) { n.textContent = ""; var s = el("span", "ph", v); n.appendChild(s); }
      else n.textContent = v;
    });
    renderProjects(t);
    document.getElementById("lang").textContent = lang === "es" ? "EN" : "ES";
    document.getElementById("brand").textContent = NAME;
  }

  document.getElementById("lang").addEventListener("click", function () {
    lang = lang === "es" ? "en" : "es";
    try { localStorage.setItem("lang", lang); } catch (e) {}
    apply();
  });
  document.getElementById("year").textContent = new Date().getFullYear();
  apply();
})();
