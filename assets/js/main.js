document.querySelectorAll(".navbar-burger").forEach((burger) => {
  burger.addEventListener("click", () => {
    const menu = document.getElementById(burger.dataset.target);
    const active = burger.classList.toggle("is-active");

    menu?.classList.toggle("is-active", active);
    burger.setAttribute("aria-expanded", String(active));
  });
});

const themeToggle = document.getElementById("theme-toggle");

const updateThemeToggle = () => {
  if (!themeToggle) return;

  const theme = document.documentElement.dataset.theme || "light";
  const nextTheme = theme === "dark" ? "light" : "dark";
  const icon = document.getElementById("theme-toggle-icon");

  themeToggle.classList.toggle("is-light", theme !== "dark");
  themeToggle.classList.toggle("is-dark", theme === "dark");
  themeToggle.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
  themeToggle.title = `Switch to ${nextTheme} theme`;
  if (icon) {
    icon.classList.toggle("fa-sun", theme === "dark");
    icon.classList.toggle("fa-moon", theme !== "dark");
  }
};

updateThemeToggle();

themeToggle?.addEventListener("click", () => {
  const currentTheme = document.documentElement.dataset.theme || "light";
  const nextTheme = currentTheme === "dark" ? "light" : "dark";

  document.documentElement.dataset.theme = nextTheme;

  try {
    localStorage.setItem("theme", nextTheme);
  } catch {}

  updateThemeToggle();
});
