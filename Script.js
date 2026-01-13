function searchProducts() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const products = document.querySelectorAll(".product-card");

  products.forEach(product => {
    const title = product.querySelector("h3").innerText.toLowerCase();
    if (title.includes(input)) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
}

/* Live search while typing */
document.getElementById("searchInput").addEventListener("keyup", searchProducts);

/* ===================== CAROUSEL ===================== */
let index = 0;
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

function showSlide(i) {
  slides.forEach(slide => slide.classList.remove("active"));
  dots.forEach(dot => dot.classList.remove("active"));
  slides[i].classList.add("active");
  dots[i].classList.add("active");
}

function nextSlide() {
  index = (index + 1) % slides.length;
  showSlide(index);
}

function prevSlide() {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
}

function goToSlide(i) {
  index = i;
  showSlide(index);
}

setInterval(nextSlide, 4000); // Auto-slide every 4 sec


/* ===================== WISHLIST ===================== */
const hearts = document.querySelectorAll(".heart");
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
updateWishlistCount();

hearts.forEach((heart, i) => {
  heart.addEventListener("click", () => {
    heart.classList.toggle("active");

    const productCard = heart.closest(".product-card");
    const name = productCard.querySelector("h3").innerText;
    const price = productCard.querySelector("p").innerText;
    const image = productCard.querySelector("img").src;

    const item = { name, price, image };

    if (heart.classList.contains("active")) {
      wishlist.push(item);
    } else {
      wishlist = wishlist.filter(p => p.name !== name);
    }

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    updateWishlistCount();
  });
});

function updateWishlistCount() {
  document.getElementById("wishlist-count").innerText = wishlist.length;
}
function addToWishlist(product) {
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  // check product already exists
  if (!wishlist.some(item => item.id === product.id)) {
    wishlist.push(product);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }

  updateWishlistCount();
}

function updateWishlistCount() {
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  document.getElementById("wishlistCount").innerText = wishlist.length;
}


/* ===================== CART ===================== */
let cart = JSON.parse(localStorage.getItem("cart")) || [];
updateCartCount();

const cartButtons = document.querySelectorAll(".cart-btn");
cartButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const productCard = btn.closest(".product-card");
    const name = productCard.querySelector("h3").innerText;
    const price = productCard.querySelector("p").innerText;
    const image = productCard.querySelector("img").src;

    cart.push({ name, price, image, qty: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert("Added to Cart!");
  });
});

function updateCartCount() {
  document.getElementById("cart-count").innerText = cart.length;
}
