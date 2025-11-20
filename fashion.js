// Products data
let products = [
  // Phones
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
  {id:20, name:"Dhoti Kurta", category:"kurta", brand:"Utsav Fashion", price:3499, rating:4.5, image:"https://i.pinimg.com/1200x/57/78/21/5778214652c27635dfa1b9c1be7aa1ce.jpg"}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

// DOM Elements
const productsGrid = document.getElementById("productsGrid");
const categoryFilter = document.getElementById("categoryFilter");
const brandFilter = document.getElementById("brandFilter");
const priceFilter = document.getElementById("priceFilter");
const sortSelect = document.getElementById("sortSelect");
const cartCount = document.getElementById("cartCount");

// Populate brands dynamically
function populateBrands() {
  let brands = ["All"];
  products.forEach(p => {
    if (!brands.includes(p.brand)) brands.push(p.brand);
  });
  brandFilter.innerHTML = brands.map(b => `<option value="${b}">${b}</option>`).join("");
}

// Render products
function renderProducts(list) {
  productsGrid.innerHTML = list.map(p => `
    <div class="product-card">
      <img src="${p.image}" alt="${p.name}">
      <h4>${p.name}</h4>
      <p>₹ ${p.price}</p>
      <button class="btn-wishlist" onclick="addWishlist(${p.id})">❤️ Wishlist</button>
      <button class="btn-cart" onclick="addCart(${p.id})">🛒 Buy Now</button>
    </div>
  `).join("");
}

// Add to Cart
function addCart(id){
  const product = products.find(p=>p.id===id);
  let existing = cart.find(p=>p.id===id);
  if(existing){
    existing.qty += 1;
  }else{
    cart.push({...product, qty:1});
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

// Add to Wishlist
function addWishlist(id){
  const product = products.find(p=>p.id===id);
  if(!wishlist.find(p=>p.id===id)) wishlist.push(product);
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  alert(product.name + " added to wishlist!");
}

// Update cart count
function updateCartCount(){
  cartCount.innerText = cart.reduce((acc,p)=>acc+p.qty,0);
}

// Filter products
function filterProducts(){
  let filtered = [...products];
  const cat = categoryFilter.value;
  const brand = brandFilter.value;
  const price = priceFilter.value;

  if(cat!=="all") filtered = filtered.filter(p=>p.category===cat);
  if(brand!=="All") filtered = filtered.filter(p=>p.brand===brand);
  if(price!=="all"){
    let [min,max] = price.split("-").map(Number);
    filtered = filtered.filter(p=>p.price>=min && p.price<=max);
  }

  // Sort
  const sortVal = sortSelect.value;
  if(sortVal==="low") filtered.sort((a,b)=>a.price-b.price);
  else if(sortVal==="high") filtered.sort((a,b)=>b.price-a.price);
  else if(sortVal==="rating") filtered.sort((a,b)=>b.rating-b.rating);

  renderProducts(filtered);
}

// Event listeners
categoryFilter.addEventListener("change", filterProducts);
brandFilter.addEventListener("change", filterProducts);
priceFilter.addEventListener("change", filterProducts);
sortSelect.addEventListener("change", filterProducts);

// Init
populateBrands();
renderProducts(products);
updateCartCount();
