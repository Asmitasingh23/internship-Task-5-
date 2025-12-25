
// Product data (could come from API in real app)
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 1999,
    desc: "Lightweight, noise-isolating headphones with 20 hours battery.",
    img: "headphones.jpeg"
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 2499,
    desc: "Track your fitness, sleep and notifications on the go.",
    img: "smartwatch.jpg"
  },
  {
    id: 3,
    name: "mechanicalKeyboard.webp",
    price: 3499,
    desc: "Tactile switches with RGB backlight and compact design.",
    img: "keyboard.webp"
  },
  {
    id: 4,
    name: "Portable Speaker",
    price: 1599,
    desc: "Water-resistant Bluetooth speaker with deep bass.",
    img: "portable speaker.webp"
  }
];

const productList = document.getElementById("product-list");
const cartBtn = document.getElementById("cart-btn");
const cartModal = document.getElementById("cart-modal");
const closeCartBtn = document.getElementById("close-cart");
const cartItemsEl = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const cartTotalEl = document.getElementById("cart-total");
const yearEl = document.getElementById("year");
const form = document.getElementById("newsletter-form");
const formMessage = document.getElementById("form-message");

let cart = [];

// Render products dynamically
function renderProducts() {
  const fragment = document.createDocumentFragment();

  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const img = document.createElement("img");
    img.src = product.img;
    img.alt = product.name;
    img.loading = "lazy";

    const title = document.createElement("h3");
    title.className = "product-title";
    title.textContent = product.name;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = `₹${product.price}`;

    const desc = document.createElement("p");
    desc.className = "product-desc";
    desc.textContent = product.desc;

    const btn = document.createElement("button");
    btn.className = "btn-primary";
    btn.textContent = "Add to Cart";
    btn.addEventListener("click", () => addToCart(product.id));

    card.append(img, title, price, desc, btn);
    fragment.appendChild(card);
  });

  productList.appendChild(fragment);
}

// Cart logic
function addToCart(productId) {
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    const product = products.find((p) => p.id === productId);
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
}

function updateCartUI() {
  cartItemsEl.innerHTML = "";

  let total = 0;
  cart.forEach((item) => {
    total += item.price * item.qty;
    const li = document.createElement("li");
    li.textContent = `${item.name} x ${item.qty}`;
    cartItemsEl.appendChild(li);
  });

  cartCountEl.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  cartTotalEl.textContent = total.toString();
}

// Modal handlers
cartBtn.addEventListener("click", () => {
  cartModal.classList.add("open");
  cartModal.setAttribute("aria-hidden", "false");
});

closeCartBtn.addEventListener("click", () => {
  cartModal.classList.remove("open");
  cartModal.setAttribute("aria-hidden", "true");
});

cartModal.addEventListener("click", (e) => {
  if (e.target === cartModal) {
    cartModal.classList.remove("open");
    cartModal.setAttribute("aria-hidden", "true");
  }
});

// Newsletter form
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = form.email.value.trim();
  if (!email) return;

  formMessage.textContent = "Thanks for subscribing!";
  formMessage.style.color = "green";
  form.reset();
});

// Footer year
yearEl.textContent = new Date().getFullYear();

// Initial render
renderProducts();
