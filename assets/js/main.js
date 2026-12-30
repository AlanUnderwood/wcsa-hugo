document.querySelectorAll(".navbar-burger").forEach((burger) => {
  burger.addEventListener("click", () => {
    const menu = document.getElementById(burger.dataset.target);
    const active = burger.classList.toggle("is-active");

    menu?.classList.toggle("is-active", active);
    burger.setAttribute("aria-expanded", String(active));
  });
});
