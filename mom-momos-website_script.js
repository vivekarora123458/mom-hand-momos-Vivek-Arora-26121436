const menuItems = [
  {
    id: 1,
    name: "Classic Veg Steamed Momos",
    category: "steamed",
    price: 119,
    emoji: "🥟",
    desc: "Finely chopped cabbage, carrots, spring onions, and ginger wrapped in delicate dough (8 pcs)."
  },
  {
    id: 2,
    name: "Juicy Chicken Steamed Momos",
    category: "steamed",
    price: 149,
    emoji: "🍗",
    desc: "Tender minced chicken seasoned with Himalayan herbs and caramelized onions (8 pcs)."
  },
  {
    id: 3,
    name: "Crispy Paneer Kurkure Momos",
    category: "fried",
    price: 169,
    emoji: "🧀",
    desc: "Crunchy golden-fried dumplings stuffed with spiced cottage cheese and mint (8 pcs)."
  },
  {
    id: 4,
    name: "Fiery Tandoori Malai Momos",
    category: "tandoori",
    price: 189,
    emoji: "🔥",
    desc: "Char-grilled in a clay oven with smoky yogurt marinade, cream, and chaat masala (8 pcs)."
  },
  {
    id: 5,
    name: "Spicy Schezwan Fried Momos",
    category: "fried",
    price: 159,
    emoji: "🌶️",
    desc: "Golden fried momos tossed in house-made Sichuan pepper and roasted garlic glaze (8 pcs)."
  },
  {
    id: 6,
    name: "Smoky Chicken Tikka Momos",
    category: "tandoori",
    price: 199,
    emoji: " skewers",
    desc: "Tandoor-roasted chicken momos brushed with herb butter and served with mint chutney (8 pcs)."
  }
];

// Fix emoji for item 6 cleanly
menuItems[5].emoji = "🍢";

let cart = [];

const menuGrid = document.getElementById("menuGrid");
const filterTabs = document.getElementById("filterTabs");
const cartModal = document.getElementById("cartModal");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartItemsContainer = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const contactForm = document.getElementById("contactForm");

function renderMenu(filter = "all") {
  const filtered = filter === "all"
    ? menuItems
    : menuItems.filter(item => item.category === filter);

  menuGrid.innerHTML = filtered.map(item => `
    <div class="menu-card">
      <div>
        <div class="menu-card-top">
          <span class="item-emoji">${item.emoji}</span>
          <span class="item-tag">${item.category}</span>
        </div>
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
      </div>
      <div class="menu-card-footer">
        <span class="item-price">₹${item.price}</span>
        <button class="add-btn" onclick="addToCart(${item.id})">+ Add</button>
      </div>
    </div>
  `).join("");
}

function addToCart(id) {
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    const product = menuItems.find(item => item.id === id);
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  updateCartUI();
}

function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCountEl.textContent = totalCount;
  cartTotalEl.textContent = `₹${totalPrice}`;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p class="empty-msg">Your cart is empty. Add some delicious momos!</p>`;
    return;
  }

  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong>
        <div>₹${item.price} × ${item.qty}</div>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
        <span>${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
      </div>
    </div>
  `).join("");
}

filterTabs.addEventListener("click", (e) => {
  if (!e.target.classList.contains("filter-btn")) return;
  document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
  e.target.classList.add("active");
  renderMenu(e.target.dataset.filter);
});

openCartBtn.addEventListener("click", () => cartModal.classList.add("open"));
closeCartBtn.addEventListener("click", () => cartModal.classList.remove("open"));
cartModal.addEventListener("click", (e) => {
  if (e.target === cartModal) cartModal.classList.remove("open");
});

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Please add at least one item to your cart first!");
    return;
  }
  alert("Thank you for ordering from Mom Momos! Your steaming hot order is being prepared.");
  cart = [];
  updateCartUI();
  cartModal.classList.remove("open");
});

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thanks for reaching out to Mom Momos! We will contact you shortly.");
  contactForm.reset();
});

// Initial render
renderMenu();
