
// =========================
// DARK MODE
// =========================

const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "☀️";
    } else {
        themeButton.textContent = "🌙";
    }

});

// =========================
// NAVIGATION
// =========================

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {
        console.log("Navigation:", link.textContent);
    });

});

// =========================
// WELCOME MESSAGE
// =========================

console.log("Welcome to Sweet Salsabil!");
console.log("Website loaded successfully.");
