// Products data
let products = [
  // Snacks
  {id: 1, name: "Lays Classic Salted", category: "Snacks", brand: "Lays", price: 20, image: "https://i.pinimg.com/736x/d1/72/a2/d172a2724ffe166f8afd0a1818fb4ef5.jpg"},
  {id: 2, name: "Kurkure Masala Munch", category: "Snacks", brand: "Kurkure", price: 10, image: "https://i.pinimg.com/1200x/aa/7d/90/aa7d9006cf18f54944deeb08b8cb3860.jpg"},
  {id: 3, name: "Bingo Mad Angles", category: "Snacks", brand: "Bingo", price: 25, image: "https://i.pinimg.com/1200x/ea/4b/84/ea4b843bcf92ff792de4d26118b92b3a.jpg"},

  // Beverages
  {id: 4, name: "Coca Cola 750ml", category: "Beverages", brand: "Coca Cola", price: 40, image: "https://i.pinimg.com/1200x/03/fb/b6/03fbb621b3cc39b66c656d2df4f11fe6.jpg"},
  {id: 5, name: "Pepsi 1L", category: "Beverages", brand: "Pepsi", price: 45, image: "https://i.pinimg.com/736x/ed/ba/2b/edba2b60bf152468ac746c25012e0d40.jpg"},
  {id: 6, name: "Frooti Mango Drink", category: "Beverages", brand: "Frooti", price: 20, image: "https://i.pinimg.com/736x/2a/84/53/2a84539a6be583897582cdd6c87d2fdf.jpg"},

  // Dairy
  {id: 7, name: "Amul Milk 1L", category: "Dairy", brand: "Amul", price: 65, image: "https://i.pinimg.com/736x/b2/c4/6b/b2c46b74e2c56606dd5c2b4eac1ad313.jpg"},
  {id: 8, name: "Mother Dairy Curd", category: "Dairy", brand: "Mother Dairy", price: 55, image: "https://i.pinimg.com/736x/7e/73/26/7e73265842276309965dd1c60fa12a9f.jpg"},
  {id: 9, name: "Amul Butter 100g", category: "Dairy", brand: "Amul", price: 52, image: "https://i.pinimg.com/736x/a0/ab/41/a0ab41aea14872e820e92e97649c7299.jpg"},

  // Fruits
  {id: 10, name: "Fresh Apples 1kg", category: "Fruits", brand: "Fresh Farm", price: 120, image: "https://i.pinimg.com/736x/3b/92/a6/3b92a642155107de1c6165107866e68a.jpg"},
  {id: 11, name: "Bananas 1 Dozen", category: "Fruits", brand: "Fresh Farm", price: 45, image: "https://i.pinimg.com/1200x/42/d7/2a/42d72a0bf2973fcf5d3bc5f5556e882a.jpg"},

  // Vegetables
  {id: 12, name: "Tomatoes 1kg", category: "Vegetables", brand: "Green Fresh", price: 30, image: "https://i.pinimg.com/736x/3d/13/33/3d1333d0fa22ee8d426f681ee9a3d588.jpg"},
  {id: 13, name: "Potatoes 1kg", category: "Vegetables", brand: "Green Fresh", price: 28, image: "https://i.pinimg.com/736x/b4/78/8b/b4788b6c6dfd27c3ac4cebb674b16519.jpg"},

  // Bakery
  {id: 14, name: "Britannia Bread", category: "Bakery", brand: "Britannia", price: 35, image: "https://i.pinimg.com/736x/b0/94/67/b094675270d3a38432f86674265e310f.jpg"},
  {id: 15, name: "Chocolate Muffins", category: "Bakery", brand: "Fresh Bakers", price: 50, image: "https://i.pinimg.com/1200x/34/94/c2/3494c2b1572fe41c357aa5672609574e.jpg"},

  // Frozen Foods
  {id: 16, name: "McCain French Fries", category: "Frozen", brand: "McCain", price: 110, image: "https://i.pinimg.com/736x/cd/45/49/cd45491f0f5390b519c702b56a29989f.jpg"},
  {id: 17, name: "Frozen Sweet Corn", category: "Frozen", brand: "Safal", price: 90, image: "https://i.pinimg.com/736x/6a/df/57/6adf57b6a3010431b21e9ee11263b93b.jpg"},

  // Instant Foods
  {id: 18, name: "Maggi Noodles 280g", category: "Instant", brand: "Maggi", price: 52, image: "https://i.pinimg.com/736x/f0/dc/63/f0dc631ac5a54aaa7e447aaab9b14c6e.jpg"},
  {id: 19, name: "Pasta Instant Mix", category: "Instant", brand: "Yippee", price: 65, image: "https://i.pinimg.com/736x/e4/f0/6c/e4f06c112be0d4d5fdd78d30f00d81a1.jpg"},

  {id: 20, name: "Oreo Chocolate Biscuit", category: "Snacks", brand: "Oreo", price: 30, image: "https://i.pinimg.com/1200x/63/d2/67/63d267281675158b5da6589a7bdaa8cc.jpg"},

  {id: 21, name: "Tropicana Orange Juice", category: "Beverages", brand: "Tropicana", price: 60, image: "https://i.pinimg.com/736x/db/cf/3c/dbcf3c2411b9ad373e5eacd88b831cb6.jpg"},

  {id: 22, name: "Amul Cheese Slices", category: "Dairy", brand: "Amul", price: 85, image: "https://i.pinimg.com/1200x/1a/ca/05/1aca0533caffff95156d1d48dd029dbd.jpg"},

  {id: 23, name: "Mango 1kg", category: "Fruits", brand: "Fresh Farm", price: 150, image: "https://i.pinimg.com/1200x/ae/5e/fd/ae5efde337b8a5b225cbad4005745200.jpg"},

  {id: 24, name: "Britannia Cake Slice", category: "Bakery", brand: "Britannia", price: 25, image: "https://i.pinimg.com/1200x/07/3d/18/073d18b0dc9da0c431ca3fcc557fa3b2.jpg"}
];

// GET BRANDS
function populateBrands() {
  let brands = [...new Set(products.map(p => p.brand))];
  document.getElementById("brandFilter").innerHTML = `<option value="all">All</option>`;
  brands.forEach(b => {
    document.getElementById("brandFilter").innerHTML += `<option value="${b}">${b}</option>`;
  });
}

// DISPLAY PRODUCTS
function displayProducts(list) {
  let html = "";
  
  list.forEach(p => {
    html += `
      <div class="product-card">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p class="brand">${p.brand}</p>
        <p class="price">₹${p.price}</p>
        <p class="rating">⭐ ${p.rating}</p>
        <div class="btns">
          <button onclick="addToCart('${p.name}', ${p.price}, '${p.image}')">🛒 Add to Cart</button>
          <button onclick="addToWishlist(${p.id}, '${p.name}', ${p.price}, '${p.image}', '${p.brand}', ${p.rating})">❤️ Wishlist</button>
          <button onclick="buyNow(${p.id})">⚡ Buy Now</button>
        </div>
      </div>`;
  });
  
  document.getElementById("productsGrid").innerHTML = html;
}

// FILTER + SORT
function applyFilterSort() {
  let list = [...products];
  
  let cat = document.getElementById("categoryFilter").value;
  if (cat !== "all") list = list.filter(p => p.category === cat);
  
  let br = document.getElementById("brandFilter").value;
  if (br !== "all") list = list.filter(p => p.brand === br);
  
  let pr = document.getElementById("priceFilter").value;
  if (pr !== "all") {
    let [min, max] = pr.split("-").map(Number);
    list = list.filter(p => p.price >= min && p.price <= max);
  }
  
  let sort = document.getElementById("sortSelect").value;
  if (sort === "low") list.sort((a,b) => a.price - b.price);
  if (sort === "high") list.sort((a,b) => b.price - a.price);
  if (sort === "rating") list.sort((a,b) => b.rating - a.rating);
  
  displayProducts(list);
}

// CART FUNCTIONS
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function addToCart(name, price, image) {
  let cart = getCart();
  let existing = cart.find(item => item.name === name);
  
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, image, qty: 1 });
  }
  
  saveCart(cart);
  alert("Added to cart!");
}

function updateCartCount() {
  let cart = getCart();
  let total = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cart-count").textContent = total;
}

// WISHLIST FUNCTIONS
function getWishlist() {
  return JSON.parse(localStorage.getItem("wishlist")) || [];
}

function saveWishlist(wishlist) {
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  updateWishlistCount();
}

function addToWishlist(id, name, price, image, brand, rating) {
  let wishlist = getWishlist();
  
  // Convert id to string for comparison
  let productId = String(id);
  let exists = wishlist.find(item => String(item.id) === productId);
  
  if (exists) {
    alert("Already in wishlist!");
  } else {
    wishlist.push({ 
      id: productId, 
      name: name, 
      price: price, 
      image: image, 
      brand: brand, 
      rating: rating 
    });
    saveWishlist(wishlist);
    alert("Added to wishlist!");
  }
}

function updateWishlistCount() {
  let wishlist = getWishlist();
  document.getElementById("wishlistCount").textContent = wishlist.length;
}

function buyNow(id) {
  alert("Proceeding to checkout for product ID: " + id);
}

// INIT
document.getElementById("categoryFilter").onchange = applyFilterSort;
document.getElementById("brandFilter").onchange = applyFilterSort;
document.getElementById("priceFilter").onchange = applyFilterSort;
document.getElementById("sortSelect").onchange = applyFilterSort;

populateBrands();
applyFilterSort();
updateCartCount();
updateWishlistCount();