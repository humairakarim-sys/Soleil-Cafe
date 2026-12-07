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

// Part C: Menu cards

const tourList = document.querySelector("#tourList");
const savedCount = document.querySelector("#savedCount");
const count = document.querySelector("#count");

// Show the price
function priceLabel(price) {
    if (price === 0) {
        return "Free";
    } else if (price < 5) {
        return "Under $5";
    } else {
        return "$" + price;
    }
}

// Create a menu card
function cardHTML(item) {
    return `
        <div class="col-12 md:col-6 lg:col-4">
            <div class="card h-100">
                <div class="card-body">
                    <h2 class="card-title">${item.title}</h2>
                    <p>${item.category}</p>
                    <p>${priceLabel(item.price)}</p>

                    <button type="button"
                        class="btn-solid theme-primary save-btn"
                        data-id="${item.id}"
                        aria-pressed="false">
                        Save
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Display the menu items
tourList.innerHTML = items.map(cardHTML).join("");

count.textContent = `${items.length} menu items`;

// Save and unsave items
tourList.addEventListener("click", function (event) {
    const button = event.target.closest(".save-btn");

    if (!button) {
        return;
    }

    button.classList.toggle("is-saved");

    if (button.classList.contains("is-saved")) {
        button.textContent = "Saved";
        button.setAttribute("aria-pressed", "true");
    } else {
        button.textContent = "Save";
        button.setAttribute("aria-pressed", "false");
    }

    savedCount.textContent =
        tourList.querySelectorAll(".is-saved").length;
});