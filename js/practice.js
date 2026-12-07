const results = document.querySelector("#results");

// Show the results on the page
function show(text) {
    const li = document.createElement("li");
    li.textContent = text;
    results.appendChild(li);
}

// Task 1: Variables
const studentName = "Humaira";
const city = "Toronto";
let visits = 0;

visits = visits + 1;

show(`Hello, ${studentName} from ${city}. Visits: ${visits}`);

// Task 2: Function and if
function ticketLabel(age) {
    if (age < 12) {
        return "Child";
    } else if (age < 65) {
        return "Adult";
    } else {
        return "Senior";
    }
}

show(ticketLabel(8));
show(ticketLabel(30));
show(ticketLabel(70));

// Task 3: Array of places
const places = [
    "Santorini",
    "Athens",
    "Mykonos",
    "Crete",
    "Rhodes"
];

show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);

for (const place of places) {
    show(place);
}

// Task 4: Array of objects
const cafeItems = [
    { title: "Matcha Latte", category: "Drinks", price: 6 },
    { title: "Croissant", category: "Snacks", price: 4 },
    { title: "Lemonade", category: "Drinks", price: 5 },
    { title: "Avocado Toast", category: "Meals", price: 8 }
];

for (const item of cafeItems) {
    show(`${item.title}: $${item.price}`);
}

// Task 5: Add up the prices
function totalPrice(items) {
    let total = 0;

    for (const item of items) {
        total = total + item.price;
    }

    return total;
}

show(`Total price: $${totalPrice(cafeItems)}`);