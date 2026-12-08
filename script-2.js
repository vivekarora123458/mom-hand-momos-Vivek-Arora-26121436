// =========================================================
// Mom Hand Momos - script.js
// Plain JavaScript only, at the level of the course syllabus.
// =========================================================

// Wait until the page has finished loading (Module 7.4: DOMContentLoaded)
document.addEventListener("DOMContentLoaded", function () {

    // ---------- 1. Mobile navigation toggle ----------
    // classList.toggle adds the class if it is missing, removes it if present.
    let menuButton = document.getElementById("menu-toggle");
    let navLinks = document.getElementById("nav-links");

    // Put the bar back into its closed state.
    function closeMenu() {
        navLinks.classList.remove("open");
        menuButton.innerText = "☰";
        menuButton.setAttribute("aria-label", "Open navigation menu");
    }

    menuButton.addEventListener("click", function () {
        navLinks.classList.toggle("open");

        if (navLinks.classList.contains("open")) {
            menuButton.innerText = "✕";
            menuButton.setAttribute("aria-label", "Close navigation menu");
        } else {
            closeMenu();
        }
    });

    // Close the mobile menu again after a link is clicked.
    let links = document.querySelectorAll(".nav-links a");

    for (let i = 0; i < links.length; i++) {
        links[i].addEventListener("click", function () {
            closeMenu();
        });
    }

    // ---------- 2. Menu filter: All / Veg / Non-veg ----------
    // Each button carries a data-filter value. The class put on the menu
    // list tells the CSS which rows to hide.
    let filterButtons = document.querySelectorAll(".filter-button");
    let menuList = document.getElementById("menu-list");

    for (let i = 0; i < filterButtons.length; i++) {
        filterButtons[i].addEventListener("click", function (e) {
            let choice = e.target.getAttribute("data-filter");

            menuList.classList.remove("show-veg", "show-nonveg");

            if (choice !== "all") {
                menuList.classList.add("show-" + choice);
            }

            // Move the highlighted state onto the button just clicked.
            for (let j = 0; j < filterButtons.length; j++) {
                filterButtons[j].classList.remove("active");
            }

            e.target.classList.add("active");
        });
    }

    // ---------- 3. Back to top button ----------
    // Shows once the visitor has scrolled past the hero (Module 7.4: scroll).
    let topButton = document.getElementById("top-button");

    window.addEventListener("scroll", function () {
        if (window.scrollY > 400) {
            topButton.classList.add("show");
        } else {
            topButton.classList.remove("show");
        }
    });

    topButton.addEventListener("click", function () {
        window.scrollTo(0, 0);
    });
});
