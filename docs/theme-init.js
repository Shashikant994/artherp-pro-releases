(() => {
  try {
    const savedTheme = localStorage.getItem("arth-theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      document.documentElement.dataset.theme = savedTheme;
    }
    const savedLang = localStorage.getItem("arth-lang");
    if (savedLang === "hi" || savedLang === "en") {
      document.documentElement.lang = savedLang;
      document.documentElement.dataset.lang = savedLang;
    } else {
      document.documentElement.dataset.lang = "en";
    }
  } catch {}
})();
