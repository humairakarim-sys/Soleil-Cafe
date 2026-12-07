// I used Gemini to help organize the java script since my code didnt look super organized and it was kind of bothering me so I used it to make it more readable.

// Part B: Change the page

const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Soleil Café";

const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");
const themeBtn = document.querySelector("#themeBtn");

// Show and hide the welcome note
noteBtn.addEventListener("click", function () {
    note.classList.toggle("d-none");

    if (note.classList.contains("d-none")) {
        noteBtn.textContent = "Show note";
        noteBtn.setAttribute("aria-expanded", "false");
    } else {
        noteBtn.textContent = "Hide note";
        noteBtn.setAttribute("aria-expanded", "true");
    }
});

// Switch between light and dark mode
themeBtn.addEventListener("click", function () {
    const html = document.documentElement;

    if (html.getAttribute("data-bs-theme") === "light") {
        html.setAttribute("data-bs-theme", "dark");
        themeBtn.textContent = "Light mode";
        themeBtn.setAttribute("aria-pressed", "true");
    } else {
        html.setAttribute("data-bs-theme", "light");
        themeBtn.textContent = "Dark mode";
        themeBtn.setAttribute("aria-pressed", "false");
    }
});