
/* =========================
   MOBILE NAVIGATION
========================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("show");

        const icon = menuToggle.querySelector("i");

        if (icon) {
            icon.setAttribute(
                "data-lucide",
                navMenu.classList.contains("show") ? "x" : "menu"
            );

            if (window.lucide) {
                lucide.createIcons();
            }
        }
    });

    document.querySelectorAll("#navMenu a").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("show");
        });
    });
}


/* =========================
   SCROLL REVEAL
========================= */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                revealObserver.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("active");
    });

}


/* =========================
   CURRENT YEAR
========================= */

document.querySelectorAll(".current-year").forEach(element => {
    element.textContent = new Date().getFullYear();
});


/* =========================
   LUCIDE ICONS
========================= */

if (window.lucide) {
    lucide.createIcons();
}
