let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

const container = document.getElementById("wishlist-items");

function loadWishlist() {
    container.innerHTML = "";

    if (wishlist.length === 0) {
        container.innerHTML = "<h3>No items in wishlist 😢</h3>";
        return;
    }

    wishlist.forEach((item, index) => {
        container.innerHTML += `
            <div class="wishlist-card">
                <img src="${item.img}" />
                <h3>${item.name}</h3>
                <p>${item.price}</p>
                <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });
}

function removeItem(i) {
    wishlist.splice(i, 1);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    loadWishlist();
}

loadWishlist();
