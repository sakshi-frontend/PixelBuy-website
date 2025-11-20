// fashion.js
// NexaKart — Baby products (24 items) + filtering, sorting, cart, wishlist
// Drop this file into the same folder and ensure your HTML includes:
// <script src="./fashion.js"></script>

// -----------------------------
// DATA: 24 Baby Products (Option B)
// -----------------------------
const products = [
  // Baby Clothes
  { id: 101, name: "Baby Cotton Onesie (0-6M)", category: "Baby Clothes", brand: "LittlePeach", price: 399, rating: 4.5, image: "https://i.pinimg.com/736x/7a/45/52/7a4552c6b5a0b2f5a2d5b63e9c9e7f14.jpg" },
  { id: 102, name: "Baby Romper (6-12M)", category: "Baby Clothes", brand: "TinyTogs", price: 549, rating: 4.6, image: "https://i.pinimg.com/736x/9f/4b/53/9f4b53fb8d3b2e68f3f9b474b1d9a3b6.jpg" },
  { id: 103, name: "Baby Sweater Knit (12-24M)", category: "Baby Clothes", brand: "CuddleCare", price: 799, rating: 4.4, image: "https://i.pinimg.com/736x/8a/2c/28/8a2c28b9fc6d023d1b3d479c12e8f1c0.jpg" },

  // Baby Footwear
  { id: 104, name: "Soft Baby Booties (0-6M)", category: "Baby Footwear", brand: "TinyToes", price: 299, rating: 4.3, image: "https://i.pinimg.com/736x/2b/1e/cc/2b1ecc6d2f61b5c1a3c9a8b6fe5e2d40.jpg" },
  { id: 105, name: "First Walker Shoes", category: "Baby Footwear", brand: "FirstSteps", price: 999, rating: 4.5, image: "https://i.pinimg.com/736x/ee/7b/1a/ee7b1a6d9b6a2c7d13b5e5a76b72e1f0.jpg" },

  // Baby Toys
  { id: 106, name: "Soft Rattle Set", category: "Baby Toys", brand: "PlayMates", price: 199, rating: 4.2, image: "https://i.pinimg.com/736x/3c/9b/48/3c9b48d4d3d6f18a2b2a1f2e21b7c5a3.jpg" },
  { id: 107, name: "Activity Gym Play Mat", category: "Baby Toys", brand: "LittlePlay", price: 1299, rating: 4.6, image: "https://i.pinimg.com/736x/6f/02/66/6f0266baf6b3d9f9a7dd4ec0c6a8b7ad.jpg" },
  { id: 108, name: "Stacking Cups Toy", category: "Baby Toys", brand: "SmartKids", price: 249, rating: 4.4, image: "https://i.pinimg.com/736x/57/6a/71/576a71b992a7f8b0e4f0d2a9dd9e5c8b.jpg" },

  // Baby Diapers
  { id: 109, name: "SuperDry Baby Diapers - M (40 pcs)", category: "Diapers", brand: "BabyDry", price: 499, rating: 4.3, image: "https://i.pinimg.com/736x/4e/6b/01/4e6b0166b3f1e8c7f6a1b3d3d2a7c095.jpg" },
  { id: 110, name: "UltraComfort Diapers - L (36 pcs)", category: "Diapers", brand: "SoftNJoy", price: 649, rating: 4.5, image: "https://i.pinimg.com/736x/1d/2a/8e/1d2a8e3b6a7f7b8c6d1a2e4b1f8d3c2d.jpg" },

  // Baby Wipes
  { id: 111, name: "Gentle Baby Wipes (80)", category: "Wipes", brand: "PureWipe", price: 129, rating: 4.4, image: "https://i.pinimg.com/1200x/16/c3/8e/16c38e63210d00d45f0235cc473a8e03.jpg" },
  { id: 112, name: "Aloe Vera Wipes (72)", category: "Wipes", brand: "GreenCare", price: 149, rating: 4.2, image: "https://i.pinimg.com/1200x/92/97/9f/92979f06e4d28ae6490941dea62e4404.jpg" },

  // Baby Food & Formula
  { id: 113, name: "Organic Rice Cereal (200g)", category: "Baby Food & Formula", brand: "NutriBaby", price: 349, rating: 4.6, image: "https://i.pinimg.com/736x/4d/39/43/4d39433b8625cef692240f2e25752f41.jpg" },
  { id: 114, name: "Infant Formula Stage 1 (400g)", category: "Baby Food & Formula", brand: "HappyKids", price: 799, rating: 4.4, image: "https://i.pinimg.com/736x/37/59/0d/37590d0236e3e1f97598ffdc320c589f.jpg" },
  { id: 115, name: "Fruit Puree Pouches (4pcs)", category: "Baby Food & Formula", brand: "FruitNibbles", price: 199, rating: 4.3, image: "https://i.pinimg.com/736x/bf/91/fb/bf91fb0d4d21117681f681f8fb149910.jpg" },

  // Baby Accessories
  { id: 116, name: "Feeding Bottle (150ml)", category: "Accessories", brand: "TinySip", price: 249, rating: 4.2, image: "https://i.pinimg.com/736x/af/94/a2/af94a2c9af8e14fc6a9f1448f1c43b28.jpg" },
  { id: 117, name: "Silicone Bib (2pcs)", category: "Accessories", brand: "EasyMeals", price: 199, rating: 4.1, image: "https://i.pinimg.com/1200x/9e/3e/0c/9e3e0cb82e2ea87eb9df798ddddad32a.jpg" },
  { id: 118, name: "Baby Nail Cutter Kit", category: "Accessories", brand: "CarePlus", price: 149, rating: 4.0, image: "https://i.pinimg.com/1200x/f0/76/48/f07648e7a2732fdac90c0be594bb80a8.jpg" },

  // Baby Skin & Hair Care
  { id: 119, name: "Tear-Free Baby Shampoo", category: "Skin & Hair Care", brand: "BabySoft", price: 199, rating: 4.5, image: "https://i.pinimg.com/1200x/4d/2a/49/4d2a49f08b5cc25cc2301266fd345855.jpg" },
  { id: 120, name: "Gentle Baby Lotion 200ml", category: "Skin & Hair Care", brand: "SoftGlow", price: 249, rating: 4.4, image: "https://i.pinimg.com/1200x/35/88/c9/3588c9db16e18680b1dd81bfe92c9008.jpg" },
  { id: 121, name: "Diaper Rash Cream 50g", category: "Skin & Hair Care", brand: "HealDerm", price: 179, rating: 4.6, image: "https://i.pinimg.com/736x/fc/eb/fb/fcebfb614da7f907217bbdcf3681dbc1.jpg" },

  // Baby Essentials (Bottles, bibs etc) - extras to make 24
  { id: 122, name: "Portable Baby Bottle Warmer", category: "Essentials", brand: "WarmEase", price: 1299, rating: 4.3, image: "https://i.pinimg.com/736x/0e/7a/c3/0e7ac317665785c722b01230637704e7.jpg" },
  { id: 123, name: "Soft Hooded Towel", category: "Essentials", brand: "BathBuddy", price: 499, rating: 4.4, image: "https://i.pinimg.com/1200x/31/83/15/3183151d0270b5c10533e343c10d3f14.jpg" },
  { id: 123, name: "Soft Toys", category: "Toy", brand: "BathBuddy", price: 499, rating: 4.4, image: "https://i.pinimg.com/1200x/4c/28/bb/4c28bb3e1863b206c0bcb0f86080282c.jpg" }
];

// -----------------------------
// STATE (localStorage-backed)
// -----------------------------
let cart = JSON.parse(localStorage.getItem('nexakart_cart') || '[]');
let wish = JSON.parse(localStorage.getItem('nexakart_wish') || '[]');

// -----------------------------
// DOM refs (graceful: may not exist in all HTML variants)
// -----------------------------
const productsGrid = document.getElementById('productsGrid');
const categoryFilter = document.getElementById('categoryFilter');
const brandFilter = document.getElementById('brandFilter');
const priceFilter = document.getElementById('priceFilter');
const sortSelect = document.getElementById('sortSelect');
const searchInput = document.getElementById('search'); // optional search input
const cartCountEl = document.getElementById('cartCount');
const wishCountEl = document.getElementById('wishCount');

// -----------------------------
// UTILITIES
// -----------------------------
function escapeHtml(s){ return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'); }
function saveState(){ localStorage.setItem('nexakart_cart', JSON.stringify(cart)); localStorage.setItem('nexakart_wish', JSON.stringify(wish)); updateCounts(); }

// -----------------------------
// Populate filters dynamically (overwrites existing options)
// -----------------------------
function populateFilters(){
  // categories
  if(categoryFilter){
    const cats = Array.from(new Set(products.map(p=>p.category))).sort();
    categoryFilter.innerHTML = '<option value="all">All</option>' + cats.map(c=>`<option value="${c}">${c}</option>`).join('');
  }
  // brands
  if(brandFilter){
    const brands = Array.from(new Set(products.map(p=>p.brand))).sort();
    brandFilter.innerHTML = '<option value="all">All</option>' + brands.map(b=>`<option value="${b}">${b}</option>`).join('');
  }
  // priceFilter: keep existing if present; otherwise create sensible ranges
  if(priceFilter){
    // detect if current options look default; if so, build ranges suitable for baby products
    const existing = Array.from(priceFilter.options).map(o=>o.value);
    if(existing.length <= 1){
      priceFilter.innerHTML = `
        <option value="all">All</option>
        <option value="0-199">Under ₹200</option>
        <option value="200-499">₹200 - ₹499</option>
        <option value="500-999">₹500 - ₹999</option>
        <option value="1000-999999">₹1000+</option>
      `;
    }
  }
}

// -----------------------------
// Render product grid
// -----------------------------
function renderProducts(list){
  if(!productsGrid) return;
  if(!list || !list.length){
    productsGrid.innerHTML = '<div class="no-results" style="padding:20px;color:#777">No products found.</div>';
    return;
  }

  productsGrid.innerHTML = list.map(p => `
    <div class="product-card" data-id="${p.id}">
      <img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy" style="width:100%;height:160px;object-fit:cover;border-radius:8px;">
      <h4 style="margin:10px 0 4px">${escapeHtml(p.name)}</h4>
      <div style="font-size:13px;color:#666">${escapeHtml(p.brand)}</div>
      <div class="price" style="margin:8px 0;font-weight:700">₹${p.price}</div>
      <div style="color:#ff9f1c;margin-bottom:8px">⭐ ${p.rating}</div>
      <div class="buttons" style="display:flex;gap:8px;">
        <button class="btn-buy" data-id="${p.id}" style="flex:1;padding:8px;border-radius:6px;border:none;background:#2a0845;color:#fff;cursor:pointer">Buy Now</button>
        <button class="btn-cart" data-id="${p.id}" style="padding:8px;border-radius:6px;border:1px solid #ccc;background:#fff;cursor:pointer">Add</button>
        <button class="btn-wish" data-id="${p.id}" style="padding:8px;border-radius:6px;border:1px solid #eee;background:#fff;cursor:pointer">♡</button>
      </div>
    </div>
  `).join('');
}

// -----------------------------
// Filters + sorting + search
// -----------------------------
function applyFilters(){
  let out = products.slice();

  // category
  if(categoryFilter && categoryFilter.value && categoryFilter.value !== 'all'){
    out = out.filter(p => p.category === categoryFilter.value);
  }

  // brand
  if(brandFilter && brandFilter.value && brandFilter.value !== 'all'){
    out = out.filter(p => p.brand === brandFilter.value);
  }

  // price
  if(priceFilter && priceFilter.value && priceFilter.value !== 'all'){
    const val = priceFilter.value;
    // value form: "min-max"
    const parts = val.split('-').map(x => Number(x));
    const min = parts[0] || 0;
    const max = parts[1] || Infinity;
    out = out.filter(p => p.price >= min && p.price <= max);
  }

  // search (if input exists)
  if(searchInput && searchInput.value && searchInput.value.trim()){
    const q = searchInput.value.trim().toLowerCase();
    out = out.filter(p => (
      p.name.toLowerCase().includes(q) ||
      (p.brand && p.brand.toLowerCase().includes(q)) ||
      (p.category && p.category.toLowerCase().includes(q))
    ));
  }

  // sort
  if(sortSelect && sortSelect.value){
    const s = sortSelect.value;
    if(s === 'low') out.sort((a,b) => a.price - b.price);
    else if(s === 'high') out.sort((a,b) => b.price - a.price);
    else if(s === 'rating') out.sort((a,b) => b.rating - a.rating);
    // default: keep original order
  }

  renderProducts(out);
}

// -----------------------------
// Cart & Wishlist functions
// -----------------------------
function addToCartById(id){
  const p = products.find(x => x.id === id);
  if(!p) return;
  const found = cart.find(x => x.id === id);
  if(found) found.qty = (found.qty || 1) + 1;
  else cart.push({...p, qty:1});
  saveState();
  alert(`${p.name} added to cart`);
}

function addToWishById(id){
  const p = products.find(x => x.id === id);
  if(!p) return;
  if(!wish.find(x => x.id === id)) wish.push({...p});
  saveState();
  alert(`${p.name} added to wishlist`);
}

// -----------------------------
// Update counts shown in header (if elements exist)
// -----------------------------
function updateCounts(){
  if(cartCountEl) cartCountEl.textContent = cart.reduce((s,i)=> s + (i.qty||1), 0);
  if(wishCountEl) wishCountEl.textContent = wish.length;
}

// -----------------------------
// Event delegation for product buttons
// -----------------------------
document.addEventListener('click', (ev) => {
  const buy = ev.target.closest && ev.target.closest('.btn-buy');
  const cartBtn = ev.target.closest && ev.target.closest('.btn-cart');
  const wishBtn = ev.target.closest && ev.target.closest('.btn-wish');

  if(buy){
    const id = Number(buy.dataset.id);
    const p = products.find(x=>x.id===id);
    if(p) {
      // demo: open simple alert purchase modal
      alert(`Buy now\n${p.name}\nPrice: ₹${p.price}\n\n(This is a demo — no checkout implemented.)`);
    }
  }

  if(cartBtn){
    const id = Number(cartBtn.dataset.id);
    addToCartById(id);
  }

  if(wishBtn){
    const id = Number(wishBtn.dataset.id);
    addToWishById(id);
  }
});

// -----------------------------
// Attach change listeners for filters
// -----------------------------
if(categoryFilter) categoryFilter.addEventListener('change', applyFilters);
if(brandFilter) brandFilter.addEventListener('change', applyFilters);
if(priceFilter) priceFilter.addEventListener('change', applyFilters);
if(sortSelect) sortSelect.addEventListener('change', applyFilters);
if(searchInput) searchInput.addEventListener('keyup', (e) => { if(e.key === 'Enter') applyFilters(); });

// -----------------------------
// Initialize
// -----------------------------
function init(){
  populateFilters();
  applyFilters(); // will render all products initially
  updateCounts();
}

// run
init();
