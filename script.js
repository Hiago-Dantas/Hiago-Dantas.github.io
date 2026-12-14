(function () {
  var root = document.documentElement;
  var titles = {
    "pt-BR": "Hiago Dantas · DBA & Engenheiro de Dados",
    "en": "Hiago Dantas · DBA & Data Engineer"
  };

  function setLang(lang) {
    root.lang = lang;
    document.title = titles[lang];
    localStorage.setItem("lang", lang);
  }
  setLang(root.lang === "en" ? "en" : "pt-BR");

  document.getElementById("lang-toggle").addEventListener("click", function () {
    setLang(root.lang === "en" ? "pt-BR" : "en");
  });

  document.getElementById("theme-toggle").addEventListener("click", function () {
    var next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("theme", next);
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".metric, .section h2, .skill-group, .job, .card, .plain li").forEach(function (el) {
      el.classList.add("reveal");
      observer.observe(el);
    });
  }
})();
