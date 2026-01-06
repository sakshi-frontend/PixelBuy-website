// Products data
let products = [
  // 1-5 Dog Food
  {id:1,name:"Royal Canin Adult Dog Food 3kg",brand:"Royal Canin",category:"Dog Food",price:2199,rating:4.6,image:"https://i.pinimg.com/1200x/20/83/08/208308dc6015c9ddb54fa7f42302158d.jpg"},
  {id:2,name:"Pedigree Adult Dry Dog Food 2.5kg",brand:"Pedigree",category:"Dog Food",price:1299,rating:4.3,image:"https://i.pinimg.com/1200x/f1/df/b2/f1dfb23f6e3b2bdac7f3fb0ebec18afd.jpg"},
  {id:3,name:"Drools Super Adult 3kg",brand:"Drools",category:"Dog Food",price:1899,rating:4.2,image:"https://i.pinimg.com/1200x/b8/c5/6a/b8c56a52574e704a69978fdac7feea72.jpg"},
  {id:4,name:"Hill's Science Diet Puppy 2kg",brand:"Hill's",category:"Dog Food",price:2499,rating:4.7,image:"https://i.pinimg.com/736x/0a/a9/40/0aa940e514150dc8a6a66ba7a70dcb06.jpg"},
  {id:5,name:"Farmina N&D Chicken & Pomegranate 2.5kg",brand:"Farmina",category:"Dog Food",price:2899,rating:4.8,image:"https://i.pinimg.com/736x/06/2d/96/062d96698fd321040babb9e2f288b3e5.jpg"},

  // 6-10 Cat Food
  {id:6,name:"Whiskas Adult Chicken 1.8kg",brand:"Whiskas",category:"Cat Food",price:799,rating:4.1,image:"https://i.pinimg.com/1200x/05/0c/00/050c00c0c9365a419de42990ebef5f58.jpg"},
  {id:7,name:"Royal Canin Indoor Adult 2kg",brand:"Royal Canin",category:"Cat Food",price:1599,rating:4.5,image:"https://i.pinimg.com/736x/10/55/e7/1055e71a2bdd31a952fdf7fde39daa81.jpg"},
  {id:8,name:"Me-O Adult Cat Food 2kg",brand:"Me-O",category:"Cat Food",price:999,rating:4.0,image:"https://i.pinimg.com/736x/95/66/63/9566635f1346fdd768df105088abbbfa.jpg"},
  {id:9,name:"Hill's Science Diet Cat 1.5kg",brand:"Hill's",category:"Cat Food",price:1799,rating:4.6,image:"https://i.pinimg.com/736x/df/56/1b/df561b2179b1e3148b1ce67a56caf91b.jpg"},
  {id:10,name:"Purepet Neuter Care Cat 2kg",brand:"Purina",category:"Cat Food",price:1199,rating:4.2,image:"https://i.pinimg.com/736x/51/4d/36/514d36399689e36f9a3c261a51778618.jpg"},

  // 11-14 Toys
  {id:11,name:"KONG Classic Dog Toy (M)",brand:"KONG",category:"Toys",price:899,rating:4.7,image:"https://i.pinimg.com/1200x/3b/a1/a7/3ba1a7246aeeb1e3816e1af4acd0bccf.jpg"},
  {id:12,name:"Cat Teaser Wand Toy",brand:"PetFun",category:"Toys",price:249,rating:4.3,image:"https://i.pinimg.com/1200x/45/bd/f5/45bdf51e37964ba2a5e8c9bfbe11707d.jpg"},
  {id:13,name:"Squeaky Plush Dog Toy",brand:"PawHut",category:"Toys",price:399,rating:4.1,image:"https://i.pinimg.com/736x/16/c5/9f/16c59f1fa9a6520e8a5646d1d8055b00.jpg"},
  {id:14,name:"Interactive Laser Cat Toy",brand:"PetSafe",category:"Toys",price:599,rating:4.4,image:"https://i.pinimg.com/736x/78/b5/ab/78b5abd93655f896a0c48738aa4abae4.jpg"},

  // 15-17 Grooming
  {id:15,name:"Pet Shampoo (Anti-flea) 500ml",brand:"Arava",category:"Grooming",price:299,rating:4.0,image:"https://i.pinimg.com/1200x/d3/4e/f5/d34ef5f2810875ae8787b8fb54d10b27.jpg"},
  {id:16,name:"Furminator Deshedding Brush",brand:"Furminator",category:"Grooming",price:1599,rating:4.6,image:"https://i.pinimg.com/1200x/b0/1b/77/b01b775f64ce1df08573b293ea2a3ff9.jpg"},
  {id:17,name:"Pet Nail Clipper with Guard",brand:"Savic",category:"Grooming",price:349,rating:4.2,image:"https://i.pinimg.com/1200x/b7/fe/7d/b7fe7d2eb4fed1c2a45b253b76161574.jpg"},

  // 18-20 Beds
  {id:18,name:"Orthopedic Dog Bed Medium",brand:"BedsRUs",category:"Beds",price:2599,rating:4.5,image:"https://i.pinimg.com/1200x/8f/24/d9/8f24d936aa5978451937015d18b0c817.jpg"},
  {id:19,name:"Cat Cave Bed Cozy",brand:"Purrfect",category:"Beds",price:1299,rating:4.3,image:"https://i.pinimg.com/1200x/16/ce/4f/16ce4f667aeb654f77dcebca442c10ab.jpg"},
  {id:20,name:"Washable Pet Mat",brand:"HomePaws",category:"Beds",price:499,rating:4.1,image:"https://i.pinimg.com/736x/44/22/c0/4422c0b3133322a414a0be5900de80c0.jpg"},

  // 21-22 Treats
  {id:21,name:"Pedigree Tasty Treats 800g",brand:"Pedigree",category:"Treats",price:399,rating:4.2,image:"https://i.pinimg.com/1200x/a2/ac/d3/a2acd333fb9edaea45c983000b499d99.jpg"},
  {id:22,name:"Dreamies Cat Treats Chicken 60g",brand:"Dreamies",category:"Treats",price:99,rating:4.4,image:"https://i.pinimg.com/1200x/8f/2c/70/8f2c70ee6a237df5dbf8f7300994fe25.jpg"},

  // 23 Collars
  {id:23,name:"Reflective Dog Collar (M)",brand:"NexStyle",category:"Collars",price:249,rating:4.0,image:"https://i.pinimg.com/1200x/ab/7b/72/ab7b72a835d672c510781cdcd1c5c355.jpg"},

  // 24-25 Litter & Litter Boxes
  {id:24,name:"Cat Litter Clumping 5kg",brand:"CatFresh",category:"Litter Box",price:599,rating:4.3,image:"https://i.pinimg.com/736x/0c/04/04/0c0404d33ce71b9aa51705888acf0728.jpg"},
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