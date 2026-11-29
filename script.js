const menuToggle = document.getElementById("menuToggle");

const nav = document.getElementById("nav");

// Mobile menu toggle
menuToggle.addEventListener("click", function () {

    const isOpen = nav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});

// Close menu after clicking a link
nav.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", function () {

        nav.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});

// Scroll progress bar
window.addEventListener("scroll", function () {

    const pageHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress =
        pageHeight > 0
        ? (window.scrollY / pageHeight) * 100
        : 0;

    document.getElementById("progress").style.width =
        progress + "%";

});