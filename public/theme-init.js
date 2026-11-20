(() => {
  const root = document.documentElement;
  let theme = "system";

  try {
    const savedTheme = localStorage.getItem("md-theme");
    if (savedTheme === "light" || savedTheme === "dark" || savedTheme === "system") {
      theme = savedTheme;
    }
  } catch {}

  let resolvedTheme = theme;

  if (theme === "system") {
    resolvedTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  const isDark = resolvedTheme === "dark";
  root.classList.toggle("dark", isDark);
  root.dataset.theme = resolvedTheme;
  root.style.colorScheme = resolvedTheme;
})();
