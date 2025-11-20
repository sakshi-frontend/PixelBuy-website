// -----------------------------
// LOAD CART FROM LOCALSTORAGE
// -----------------------------
function getCart() {
    return JSON.parse(localStorage.getItem("cartItems")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cartItems", JSON.stringify(cart));
}


// -----------------------------
// UPDATE CART COUNT (HEADER)
// -----------------------------
function updateCartCount() {
    const cart = getCart();
    const countElement = document.getElementById("cart-count");

    if (countElement) {
        countElement.textContent = cart.length;
    }
}
updateCartCount();


// -----------------------------
// ADD TO CART (USED ON ALL PAGES)
// -----------------------------
document.addEventListener("click", function (event) {
    if (event.target.classList.contains("cart-btn")) {
        const productCard = event.target.closest(".product-card");

        const product = {
            name: productCard.querySelector("h3").textContent,
            price: productCard.querySelector("p").textContent.replace("₹", "").trim(),
            image: productCard.querySelector("img").src
        };

        let cart = getCart();
        cart.push(product);
        saveCart(cart);

        updateCartCount();
        alert("Added to cart!");
    }
});


// -----------------------------
// DISPLAY ITEMS IN CART PAGE
// -----------------------------
function renderCartItems() {
    const cart = getCart();
    const cartContainer = document.getElementById("cartItems");
    const totalAmount = document.getElementById("totalAmount");

    if (!cartContainer) return;

    cartContainer.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += parseFloat(item.price);

        const productHTML = `
            <div class="cart-card">
                <img src="${item.image}" alt="">
                <h3>${item.name}</h3>
                <p>₹ ${item.price}</p>
                <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
            </div>
        `;
        cartContainer.innerHTML += productHTML;
    });

    totalAmount.textContent = total;
}

renderCartItems();


// -----------------------------
// REMOVE PRODUCT FROM CART
// -----------------------------
function removeItem(index) {
    let cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);

    updateCartCount();
    renderCartItems();
}
