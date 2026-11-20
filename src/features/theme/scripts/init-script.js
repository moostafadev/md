(function () {
  var KEY = "md-theme";
  var root = document.documentElement;

  function resolve() {
    var stored = null;

    try {
      stored = localStorage.getItem(KEY);
    } catch {}

    var dark =
      stored === "dark" ||
      (stored !== "light" &&
        matchMedia("(prefers-color-scheme: dark)").matches);

    return dark ? "dark" : "light";
  }

  function apply() {
    var theme = resolve();
    var dark = theme === "dark";

    if (root.classList.contains("dark") !== dark) {
      root.classList.toggle("dark", dark);
    }
    if (root.dataset.theme !== theme) root.dataset.theme = theme;
    if (root.style.colorScheme !== theme) root.style.colorScheme = theme;
  }

  apply();

  new MutationObserver(apply).observe(root, {
    attributes: true,
    attributeFilter: ["class", "data-theme", "style"],
  });
})();
