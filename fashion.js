// Products data
let products = [
   {id:1, name:"Short Kurti", category:"Top",  price:79999, rating:4.5, image:"https://i.pinimg.com/1200x/5d/70/7f/5d707fd6735cf211bb7fcae37ea11e7c.jpg"},
  {id:2, name:"Line Shirt", category:"Shirt",  price:69999, rating:4.3, image:"https://i.pinimg.com/736x/9f/d5/45/9fd545ea96d7e35e6dad4f156c4ee77d.jpg"},
  {id:3, name:"Brown Tshirt", category:"T-shirt", price:59999, rating:4.4, image:"https://i.pinimg.com/1200x/96/10/e7/9610e708e0d1506cddd1804b563b3222.jpg"},
  {id:4, name:"T-shirt Cotton", category:"T-shirt",  price:39999, rating:4.0, image:"https://i.pinimg.com/1200x/7a/4b/42/7a4b42d4b8326b76d1288b2743099ab3.jpg"},
  {id:5, name:"Shirt & Trousers", category:"Shirt",  price:29999, rating:3.9, image:"https://i.pinimg.com/736x/05/b1/03/05b1032aa49cef5a9d4ab06e8c5470b9.jpg"},
  {id:6, name:"Shirt & Trousers", category:"Shirt", price:31999, rating:4.1, image:"https://i.pinimg.com/736x/3b/b3/54/3bb3545602a6425fe4e4da72cb66d97f.jpg"},

  // party Wear and traditional wear
  {id:7, name:"Black Party Wear", category:"Party Wear", price:55000, rating:4.2, image:"https://i.pinimg.com/1200x/d0/08/11/d008117059f660fb9c09120e2801d473.jpg"},
  {id:8, name:"Kurta And Pants", category:"Party Wear", price:95000, rating:4.7, image:"https://i.pinimg.com/736x/17/21/fd/1721fdb20b55333c216e9368c7a61920.jpg"},
  {id:9, name:"Peshwa Kurta", category:"kurta",  price:60000, rating:4.1, image:"https://i.pinimg.com/1200x/3f/17/7b/3f177b9d310e860512cf287362fb2faf.jpg"},
  {id:10, name:"Weeding Kurta", category:"Kutra",  price:45000, rating:4.0, image:"https://i.pinimg.com/1200x/5d/b2/53/5db253b3d9208161b374c41ae30628c8.jpg"},

  // Traditonal Wear
  {id:11, name:"Maharashtrian Sadi", category:"Sadi", brand:"Weeding Bridge", price:65000, rating:4.3, image:"https://i.pinimg.com/736x/af/2d/99/af2d99fcfaeb366e41dec510c9530236.jpg", size:"L XL\"", Color: "Royal Blue"},
  {id:12, name:"Anarkali Dress", category:"Dress", brand:"Shanaya", price:75000, rating:4.5, image:"https://i.pinimg.com/1200x/6f/86/fb/6f86fbdd2ac17aaeb75cee0f035b353f.jpg", size:"S,M,XL,L,XXL\"", Color: "White"},

  // Party Wear
  {id:13, name:"Westran Lehenga", category:"Party Wear",  price:1999, rating:4.0, image:"https://i.pinimg.com/1200x/9b/d2/a3/9bd2a33178890ed8fc7a032feb0555f9.jpg"},
  {id:14, name:"Short One piece", category:"Party wear",  price:24999, rating:4.6, image:"https://i.pinimg.com/736x/87/ed/e9/87ede9854445d3e17f381efa8a4bd21c.jpg"},

  // Party Wear
  {id:15, name:"Sleeve Top & Fit Pants", category:"party Wear", brand:"Shein", price:39999, rating:4.7, image:"https://i.pinimg.com/1200x/25/6e/0c/256e0c33413fa927e7786b7f5b240f96.jpg"},
  {id:16, name:"Sequin Party Dress", category:"party Wear", brand:"Shein", price:24999, rating:4.5, image:"https://i.pinimg.com/1200x/18/51/8b/18518babaf2477780dafe603053c612c.jpg"},

  // kids traditional
  {id:17, name:"Magenta Pattu Pavadai Dress", category:"Accessories", brand:"Handmade Narayanpet Cotton", price:1999, rating:4.2, image:"https://i.pinimg.com/1200x/46/48/b6/4648b6e8048e2ed726d15eb73bc9d174.jpg"},
  {id:18, name:"Green Kura Pajama", category:"Kurta", brand:"Kids Ethnic Wear", price:2999, rating:4.3, image:"https://i.pinimg.com/736x/47/a1/60/47a160f8d7465b15c671200b7d737087.jpg"},
  {id:19, name:"Party Wear Lehenga Choli", category:"lehenga Choli", brand:"Seasons Chennai", price:1299, rating:4.0, image:"https://i.pinimg.com/1200x/c7/58/37/c75837d8a3476515bd04d06b5f0e63a6.jpg"},
  {id:20, name:"Dhoti Kurta", category:"kurta", brand:"Utsav Fashion", price:3499, rating:4.5, image:"https://i.pinimg.com/1200x/57/78/21/5778214652c27635dfa1b9c1be7aa1ce.jpg"},
  {id:15, name:"Sleeve Top & Fit Pants", category:"party Wear", brand:"Shein", price:39999, rating:4.7, image:"https://i.pinimg.com/1200x/25/6e/0c/256e0c33413fa927e7786b7f5b240f96.jpg"},
  {id:16, name:"Sequin Party Dress", category:"party Wear", brand:"Shein", price:24999, rating:4.5, image:"https://i.pinimg.com/1200x/18/51/8b/18518babaf2477780dafe603053c612c.jpg"},
  {id:11, name:"Maharashtrian Sadi", category:"Sadi", brand:"Weeding Bridge", price:65000, rating:4.3, image:"https://i.pinimg.com/736x/af/2d/99/af2d99fcfaeb366e41dec510c9530236.jpg", size:"L XL\"", Color: "Royal Blue"},
  {id:12, name:"Anarkali Dress", category:"Dress", brand:"Shanaya", price:75000, rating:4.5, image:"https://i.pinimg.com/1200x/6f/86/fb/6f86fbdd2ac17aaeb75cee0f035b353f.jpg", size:"S,M,XL,L,XXL\"", Color: "White"},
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