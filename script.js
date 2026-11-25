const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");
const themeToggle = document.querySelector("#theme-toggle");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.querySelector(".sr-only").textContent = isExpanded ? "Abrir menú" : "Cerrar menú";
  siteNav.classList.toggle("is-open", !isExpanded);
});

siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.querySelector(".sr-only").textContent = "Abrir menú";
    siteNav.classList.remove("is-open");
  }
});

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.dataset.theme !== "dark";
  const nextTheme = isDark ? "dark" : "light";
  const nextLabel = isDark ? "Claro" : "Oscuro";
  document.documentElement.dataset.theme = nextTheme;
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", `Cambiar a tema ${nextLabel.toLowerCase()}`);
  themeToggle.querySelector(".theme-toggle-icon").textContent = isDark ? "☀" : "☾";
  themeToggle.querySelector(".theme-toggle-label").textContent = nextLabel;
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

const hourHand = document.querySelector("#hour-hand");
const minuteHand = document.querySelector("#minute-hand");
const secondHand = document.querySelector("#second-hand");
const analogClock = document.querySelector("#analog-clock");

function updateClock() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  hourHand.setAttribute("transform", `rotate(${(hours % 12) * 30 + minutes * 0.5} 60 60)`);
  minuteHand.setAttribute("transform", `rotate(${minutes * 6 + seconds * 0.1} 60 60)`);
  secondHand.setAttribute("transform", `rotate(${seconds * 6} 60 60)`);
  analogClock.setAttribute(
    "aria-label",
    `Hora local: ${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`
  );
}

updateClock();
window.setInterval(updateClock, 1000);
