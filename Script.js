// ================= CAROUSEL =================
let index = 0;
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

function showSlide(i) {
    slides.forEach((slide, idx) => {
        slide.classList.remove("active");
        dots[idx].classList.remove("active");
    });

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

setInterval(nextSlide, 4000);
// ================== WISHLIST SYSTEM ==================
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

function updateWishlistCount() {
  document.getElementById("wishlist-count").innerText = wishlist.length;
}

document.querySelectorAll(".wishlist-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const product = btn.parentElement;
    const name = product.querySelector("h3").innerText;
    const price = product.querySelector("p").innerText;
    const img = product.querySelector("img").src;

    // Heart animation
    const heart = btn.querySelector(".heart");
    heart.classList.toggle("active");

    // Add to wishlist only if not duplicate
    if (!wishlist.some(item => item.name === name)) {
      wishlist.push({ name, price, img });
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
    }

    updateWishlistCount();
  });
});

updateWishlistCount();


