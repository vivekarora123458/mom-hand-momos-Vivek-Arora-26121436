// ---------- Mobile menu ----------
const menuButton = document.getElementById("menu-button");
const navLinks = document.getElementById("nav-links");

menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("open");
});

// Close the menu after a link is tapped
const allLinks = navLinks.getElementsByTagName("a");

for (const link of allLinks) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("open");
    });
}

// ---------- Menu data: [type, half price, full price] ----------
const menuItems = [
    { name: "Steam Momos", prices: [["Veg", 40, 70], ["Soya", 40, 70], ["Chicken", 50, 90], ["Paneer", 60, 100]] },
    { name: "Fried Momos", prices: [["Veg", 50, 80], ["Soya", 50, 80], ["Chicken", 60, 100], ["Paneer", 70, 120]] },
    { name: "KFC Momos", prices: [["Veg", 70, 110], ["Soya", 70, 110], ["Chicken", 80, 120], ["Paneer", 100, 150]] },
    { name: "KFC Gravy Momos", prices: [["Veg", 90, 120], ["Soya", 90, 120], ["Chicken", 100, 150], ["Paneer", 120, 170]] },
    { name: "Gravy Momos", prices: [["Veg", 70, 100], ["Soya", 70, 100], ["Chicken", 80, 140], ["Paneer", 90, 160]] },
    { name: "Tandoori Momos", prices: [["Veg", 70, 100], ["Soya", 70, 100], ["Chicken", 80, 130], ["Paneer", 100, 150]] },
    { name: "Afgani Momos", prices: [["Veg", 110, 160], ["Soya", 110, 160], ["Chicken", 120, 190], ["Paneer", 130, 200]] },
    { name: "KFC Malai Momos", prices: [["Veg", 140, 180], ["Soya", 140, 180], ["Chicken", 150, 200], ["Paneer", 160, 230]] },
    { name: "Tandoori Malai Momos", prices: [["Veg", 120, 150], ["Soya", 120, 150], ["Chicken", 130, 170], ["Paneer", 140, 190]] },
    { name: "Manchurian Momos", prices: [["Veg", 70, 100], ["Soya", 70, 100], ["Chicken", 90, 130], ["Paneer", 100, 140]] },
    { name: "Chilli Momos", prices: [["Veg", 70, 100], ["Soya", 70, 100], ["Chicken", 90, 130], ["Paneer", 100, 140]] },
    { name: "Tandoori Gravy Momos", prices: [["Veg", 90, 140], ["Soya", 90, 140], ["Chicken", 120, 160], ["Paneer", 130, 170]] },
    { name: "Creamy Momos", prices: [["Veg", 90, 110], ["Soya", 90, 110], ["Chicken", 110, 140], ["Paneer", 120, 150]] },
    { name: "Tandoori Afgani Momos", prices: [["Veg", 120, 150], ["Soya", 120, 150], ["Chicken", 130, 170], ["Paneer", 140, 190]] },
    { name: "Roasted Afgani Momos", prices: [["Veg", 100, 150], ["Soya", 100, 150], ["Chicken", 140, 200], ["Paneer", 160, 230]] },
    { name: "KFC Afgani Momos", prices: [["Veg", 140, 180], ["Soya", 140, 180], ["Chicken", 150, 200], ["Paneer", 160, 230]] }
];

// ---------- Pop ups ----------
const pricePopup = document.getElementById("price-popup");
const imagePopup = document.getElementById("image-popup");
const popupTitle = document.getElementById("popup-title");
const popupBody = document.getElementById("popup-body");

// Hide every pop up
function hidePopups() {
    pricePopup.classList.remove("show");
    imagePopup.classList.remove("show");
}

// Fill the price pop up with one momo type and show it
function openPricePopup(item) {
    popupTitle.textContent = item.name;
    popupBody.innerHTML = "";

    for (const row of item.prices) {
        let dotClass = "veg";
        if (row[0] === "Chicken") {
            dotClass = "nonveg";
        }
        popupBody.innerHTML += `<tr><td><span class="${dotClass}"></span>${row[0]}</td><td>&#8377;${row[1]}</td><td>&#8377;${row[2]}</td></tr>`;
    }

    pricePopup.classList.add("show");
}

// ---------- Build the menu cards ----------
const menuCards = document.getElementById("menu-cards");

for (const item of menuItems) {
    const card = document.createElement("button");
    card.setAttribute("type", "button");
    card.classList.add("menu-card");
    card.innerHTML = `<span class="card-title">${item.name}</span><span class="card-price">from &#8377;${item.prices[0][1]}</span>`;

    card.addEventListener("click", function () {
        openPricePopup(item);
    });

    menuCards.appendChild(card);
}

// Open the big menu photo
const menuPhoto = document.getElementById("menu-photo");

menuPhoto.addEventListener("click", function () {
    imagePopup.classList.add("show");
});

// Close buttons
const closeButtons = document.getElementsByClassName("popup-close");

for (const button of closeButtons) {
    button.addEventListener("click", hidePopups);
}

// Clicking the dark area outside the white box also closes the pop up
const allPopups = document.getElementsByClassName("popup");

for (const popup of allPopups) {
    popup.addEventListener("click", function (e) {
        if (e.target === popup) {
            hidePopups();
        }
    });
}
