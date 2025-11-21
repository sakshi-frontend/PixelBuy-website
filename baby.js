// fashion.js
// NexaKart — Baby products (24 items) + filtering, sorting, cart, wishlist
// Drop this file into the same folder and ensure your HTML includes:
// <script src="./fashion.js"></script>

// -----------------------------
// DATA: 24 Baby Products (Option B)
// -----------------------------
const products = [
  // Baby Clothes
  { id: 101, name: "Baby Cotton Onesie (0-6M)", category: "Baby Clothes", brand: "LittlePeach", price: 399, rating: 4.5, image: "https://i.pinimg.com/1200x/48/53/13/485313a5dd959b287db72d5a9af473b7.jpg" },
  { id: 102, name: "Baby Romper (6-12M)", category: "Baby Clothes", brand: "TinyTogs", price: 549, rating: 4.6, image: "https://i.pinimg.com/1200x/76/8f/a7/768fa701fd96ef08779e52abea3f6dbf.jpg" },
  { id: 103, name: "Baby Sweater Knit (12-24M)", category: "Baby Clothes", brand: "CuddleCare", price: 799, rating: 4.4, image: "https://i.pinimg.com/1200x/37/71/09/377109c74d05e6aacb2df1940790fb80.jpg" },

  // Baby Footwear
  { id: 104, name: "Soft Baby Booties (0-6M)", category: "Baby Footwear", brand: "TinyToes", price: 299, rating: 4.3, image: "https://i.pinimg.com/1200x/45/fa/4a/45fa4aa710e7a168e8d746052f51b52a.jpg" },
  { id: 105, name: "First Walker Shoes", category: "Baby Footwear", brand: "FirstSteps", price: 999, rating: 4.5, image: "https://i.pinimg.com/1200x/72/49/f2/7249f22818e7d4059bffbcfd140a072e.jpg" },

  // Baby Toys
  { id: 106, name: "Soft Rattle Set", category: "Baby Toys", brand: "PlayMates", price: 199, rating: 4.2, image: "https://i.pinimg.com/1200x/4c/93/c9/4c93c9d541e1148a3a214e5fe181210a.jpg" },
  { id: 107, name: "Activity Gym Play Mat", category: "Baby Toys", brand: "LittlePlay", price: 1299, rating: 4.6, image: "https://i.pinimg.com/1200x/e5/68/32/e568322c593238da746d71ff5bb840a3.jpg" },
  { id: 108, name: "Stacking Cups Toy", category: "Baby Toys", brand: "SmartKids", price: 249, rating: 4.4, image: "https://i.pinimg.com/1200x/2a/f8/00/2af800cdf3536b2d5ca418d18fa8f8ce.jpg" },

  // Baby Diapers
  { id: 109, name: "SuperDry Baby Diapers - M (40 pcs)", category: "Diapers", brand: "BabyDry", price: 499, rating: 4.3, image: "https://i.pinimg.com/1200x/b9/d2/45/b9d245e6eea13b977f9c4268be4e5d76.jpg" },
  { id: 110, name: "UltraComfort Diapers - L (36 pcs)", category: "Diapers", brand: "SoftNJoy", price: 649, rating: 4.5, image: "https://i.pinimg.com/736x/7e/de/30/7ede302677ca9d2883276640e191b464.jpg" },

  // Baby Wipes
  { id: 111, name: "Gentle Baby Wipes (80)", category: "Wipes", brand: "PureWipe", price: 129, rating: 4.4, image:"https://i.pinimg.com/1200x/16/c3/8e/16c38e63210d00d45f0235cc473a8e03.jpg" },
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
// localStorage state
let cart = JSON.parse(localStorage.getItem('sk_cart') || '[]');
let wish = JSON.parse(localStorage.getItem('sk_wish') || '[]');

// DOM refs
const productsGrid = document.getElementById('productsGrid');
const categoryFilter = document.getElementById('categoryFilter');
const brandFilter = document.getElementById('brandFilter');
const priceFilter = document.getElementById('priceFilter');
const sortSelect = document.getElementById('sortSelect');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const cartBtn = document.getElementById('cartBtn');
const wishBtn = document.getElementById('wishBtn');
const cartCountEl = document.getElementById('cartCount');
const wishCountEl = document.getElementById('wishCount');

// populate brands
function populateBrands(){
  const brands = Array.from(new Set(products.map(p=>p.brand))).filter(Boolean).sort();
  brandFilter.innerHTML = '<option value="all">All</option>' + brands.map(b=>`<option value="${b}">${b}</option>`).join('');
}

// render products
function renderProducts(list){
  if(!list.length){
    productsGrid.innerHTML = '<div class="product-card"><h4 style="padding:20px;color:var(--muted)">No products found</h4></div>';
    return;
  }
  productsGrid.innerHTML = list.map(p=>`
    <div class="product-card" data-id="${p.id}">
      <img src="${p.image}" alt="${escapeHtml(p.name)}">
      <h4>${escapeHtml(p.name)}</h4>
      <p>${escapeHtml(p.brand)}</p>
      <p class="price">₹${p.price}</p>
      <div class="buttons">
        <button class="btn-buy" data-id="${p.id}">⚡Buy Now</button>
        <button class="btn-cart" data-id="${p.id}">🛒Add to Cart</button>
        <button class="btn-wish" data-id="${p.id}">❤️ Wishlist</button>
      </div>
    </div>
  `).join('');
}

// escape helper
function escapeHtml(s){ return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'); }

// apply filters + search + sort
function applyFilters(){
  let out = products.slice();
  const cat = categoryFilter.value;
  const br = brandFilter.value;
  const pr = priceFilter.value;
  const q = (searchInput && searchInput.value || '').trim().toLowerCase();

  if(cat !== 'all') out = out.filter(p=>p.category === cat);
  if(br !== 'all') out = out.filter(p=>p.brand === br);
  if(pr !== 'all'){
    const [min,max] = pr.split('-').map(Number);
    out = out.filter(p=>p.price >= min && p.price <= max);
  }
  if(q.length) out = out.filter(p=> p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || (p.category||'').toLowerCase().includes(q));

  // sort
  const s = sortSelect.value;
  if(s === 'low') out.sort((a,b)=>a.price-b.price);
  if(s === 'high') out.sort((a,b)=>b.price-a.price);
  if(s === 'rating') out.sort((a,b)=>b.rating-b.rating);

  renderProducts(out);
}

// cart / wishlist logic (delegated)
document.addEventListener('click', (e)=>{
  const buy = e.target.closest('.btn-buy');
  const cartBtnEl = e.target.closest('.btn-cart');
  const wishBtnEl = e.target.closest('.btn-wish');

  if(buy){
    const id = Number(buy.dataset.id);
    const p = products.find(x=>x.id===id);
    if(p) alert(`Buy now: ${p.name}\nPrice: ₹${p.price}\n\n(Demo — no checkout)`);
  }

  if(cartBtnEl){
    const id = Number(cartBtnEl.dataset.id);
    const p = products.find(x=>x.id===id);
    if(!p) return;
    const found = cart.find(x=>x.id===id);
    if(found) found.qty = (found.qty||1)+1;
    else cart.push({...p, qty:1});
    localStorage.setItem('sk_cart', JSON.stringify(cart));
    updateCounts();
    alert(`${p.name} added to cart`);
  }

  if(wishBtnEl){
    const id = Number(wishBtnEl.dataset.id);
    const p = products.find(x=>x.id===id);
    if(!p) return;
    if(!wish.find(x=>x.id===id)) wish.push(p);
    localStorage.setItem('sk_wish', JSON.stringify(wish));
    updateCounts();
    alert(`${p.name} added to wishlist`);
  }
});

// header buttons
cartBtn && cartBtn.addEventListener('click', ()=>{
  if(!cart.length) return alert('Cart empty');
  const text = cart.map(i=>`${i.name} — ₹${i.price} × ${i.qty}`).join('\n');
  alert('Cart:\n' + text);
});
wishBtn && wishBtn.addEventListener('click', ()=>{
  if(!wish.length) return alert('Wishlist empty');
  const text = wish.map(i=>`${i.name} — ₹${i.price}`).join('\n');
  alert('Wishlist:\n' + text);
});

// update counts
function updateCounts(){
  cartCountEl.textContent = cart.reduce((s,i)=>s+(i.qty||1),0);
  wishCountEl.textContent = wish.length;
}

// attach listeners
categoryFilter.addEventListener('change', applyFilters);
brandFilter.addEventListener('change', applyFilters);
priceFilter.addEventListener('change', applyFilters);
sortSelect.addEventListener('change', applyFilters);
searchBtn && searchBtn.addEventListener('click', applyFilters);
searchInput && searchInput.addEventListener('keyup', (e)=>{ if(e.key==='Enter') applyFilters(); });

// init
populateBrands();
renderProducts(products);
updateCounts();
