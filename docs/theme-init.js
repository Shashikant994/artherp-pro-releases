(() => {
  try {
    const saved = localStorage.getItem("arth-theme");
    if (saved === "dark" || saved === "light") {
      document.documentElement.dataset.theme = saved;
    }
  } catch {}
})();
