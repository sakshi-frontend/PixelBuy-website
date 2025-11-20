// Products data
const products = [
  // --- MAKEUP ---
  { id: 1, name: "Lakme Lipstick", category: "Makeup", brand: "Lakme", price: 299, rating: 4.4, image: "https://i.pinimg.com/736x/ed/a6/1a/eda61a1830c0cdb4bc5ea5d479754df6.jpg" },
  { id: 2, name: "Maybelline Mascara", category: "Makeup", brand: "Maybelline", price: 399, rating: 4.6, image: "https://i.pinimg.com/1200x/03/61/35/0361356a623e67ca3ba8f0374eb8eceb.jpg" },
  { id: 3, name: "Swiss Beauty Eyeshadow Palette", category: "Makeup", brand: "Swiss Beauty", price: 249, rating: 4.2, image: "https://i.pinimg.com/1200x/03/54/e0/0354e06aed74b11dd96077e24f0ae473.jpg" },
  { id: 4, name: "Lakme Kajal", category: "Makeup", brand: "Lakme", price: 199, rating: 4.5, image: "https://i.pinimg.com/1200x/02/51/c6/0251c66e2867689aa79b8660ee330ac3.jpg" },

  // --- SKINCARE ---
  { id: 5, name: "Mamaearth Face Wash", category: "Skincare", brand: "Mamaearth", price: 349, rating: 4.6, image:"https://i.pinimg.com/736x/ad/aa/31/adaa3188270158f525c3d7d35ff6a230.jpg" },
  { id: 6, name: "Cetaphil Moisturizer", category: "Skincare", brand: "Cetaphil", price: 480, rating: 4.7, image: "https://i.pinimg.com/1200x/86/4a/a8/864aa87bd78bc4f662462fd3748f9439.jpg" },
  { id: 7, name: "Minimalist Vitamin C Serum", category: "Skincare", brand: "Minimalist", price: 699, rating: 4.8, image: "https://i.pinimg.com/736x/8f/47/85/8f4785cb87cdd460ce1f17706852fee5.jpg" },
  { id: 8, name: "Plum Green Tea Night Gel", category: "Skincare", brand: "Plum", price: 575, rating: 4.5, image: "https://i.pinimg.com/736x/84/d3/38/84d338498b2f44765708d353fdd0e808.jpg" },
  { id: 9, name: "Nivea Soft Light Moisturizer", category: "Skincare", brand: "Nivea", price: 180, rating: 4.4, image: "https://i.pinimg.com/1200x/f3/0d/8f/f30d8ff519c5877fa62d797cc7ecc88c.jpg" },

  // --- HAIRCARE ---
  { id: 10, name: "L'Oreal Shampoo", category: "Haircare", brand: "L'Oreal", price: 549, rating: 4.3, image: "https://i.pinimg.com/736x/7e/70/f7/7e70f70d36037470fb214c2f11d17d59.jpg" },
  { id: 11, name: "Dove Hair Fall Rescue Shampoo", category: "Haircare", brand: "Dove", price: 299, rating: 4.5, image: "https://i.pinimg.com/736x/94/c5/52/94c552d43b8fdc7c2567ae632bc21dcc.jpg" },
  { id: 12, name: "WOW Onion Black Seed Oil Shampoo", category: "Haircare", brand: "WOW", price: 449, rating: 4.4, image: "https://i.pinimg.com/1200x/45/aa/20/45aa20425dce27751449033d4ee26cbf.jpg" },
  { id: 13, name: "Tresemme Keratin Conditioner", category: "Haircare", brand: "Tresemme", price: 350, rating: 4.6, image: "https://i.pinimg.com/736x/a1/64/df/a164df4cc189f09fc82d01f7b4c1e592.jpg" },
  { id: 14, name: "Mamaearth Onion Hair Oil", category: "Haircare", brand: "Mamaearth", price: 599, rating: 4.7, image: "https://i.pinimg.com/736x/b7/33/43/b73343f30bdcdf219dfb90d1efb99b1a.jpg" },

  // --- WELLNESS ---
  { id: 15, name: "Biotin Hair Gummies", category: "Wellness", brand: "HK Vitals", price: 699, rating: 4.5, image: "https://i.pinimg.com/1200x/f6/46/56/f646566083af65d985d2b3e255d1a974.jpg" },
  { id: 16, name: "MuscleBlaze Multivitamin", category: "Wellness", brand: "MuscleBlaze", price: 749, rating: 4.4, image: "https://i.pinimg.com/736x/d4/8c/ea/d48cea7c00fcbde415328971b239fb08.jpg" },
  { id: 17, name: "Nutrabox Apple Cider Vinegar", category: "Wellness", brand: "Nutrabox", price: 349, rating: 4.1, image: "https://i.pinimg.com/1200x/17/84/f4/1784f416de3c53edfb3ff3d69009ba09.jpg" },
  { id: 18, name: "Fast&Up Vitamin C", category: "Wellness", brand: "Fast&Up", price: 599, rating: 4.7, image: "https://i.pinimg.com/736x/ca/88/b4/ca88b4c208d7aeee809f9221ee5fe5f8.jpg" },

  // --- EXTRA MAKEUP & SKINCARE ---
  { id: 19, name: "Blue Heaven Primer", category: "Makeup", brand: "Blue Heaven", price: 250, rating: 4.3, image: "https://i.pinimg.com/1200x/b7/91/ba/b791ba2af7200bb6b77a353147f845fd.jpg" },
  { id: 20, name: "Dot & Key Sunscreen", category: "Skincare", brand: "Dot & Key", price: 445, rating: 4.8, image: "https://i.pinimg.com/736x/68/f3/79/68f3791801082228ddaf13065315f1e8.jpg" },
  { id: 21, name: "Mamaearth Ubtan Face Pack", category: "Skincare", brand: "Mamaearth", price: 349, rating: 4.2, image: "https://i.pinimg.com/1200x/84/57/15/8457150cdba1a65e54b75581e588c425.jpg" },
  { id: 22, name: "Tresemme Hair Serum", category: "Haircare", brand: "Tresemme", price: 350, rating: 4.5, image: "https://i.pinimg.com/1200x/7f/93/ed/7f93ede60be1251f1c79a02c2f4952d7.jpg" },
  { id: 23, name: "Plix Glowing Skin Gummies", category: "Wellness", brand: "Plix", price: 799, rating: 4.6, image: "https://i.pinimg.com/1200x/98/a1/0e/98a10eb229ce6e65f636fea04333844c.jpg" },
  { id: 23, name: "Phlips hair dryer", category: "Haircare", brand: "Plix", price: 799, rating: 4.6, image: "https://i.pinimg.com/1200x/b3/87/25/b38725c04e469da6495b42d57b6964b3.jpg" },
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
