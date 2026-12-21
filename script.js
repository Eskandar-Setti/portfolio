// 1. Aktuelles Jahr im Footer anzeigen
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Menü auf kleinen Bildschirmen öffnen und schließen
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

function setMenu(open) {
    navMenu.classList.toggle("open", open);
    // aria-expanded sagt Screenreadern, ob das Menü offen ist
    menuToggle.setAttribute("aria-expanded", open);
}

menuToggle.addEventListener("click", () => {
    setMenu(!navMenu.classList.contains("open"));
});

// Nach dem Klick auf einen Link schließt sich das Menü wieder
navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
});

// Die Escape-Taste schließt das Menü ebenfalls
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("open")) {
        setMenu(false);
        menuToggle.focus();
    }
});
