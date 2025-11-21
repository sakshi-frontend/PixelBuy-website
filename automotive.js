let products = [
  // Car Accessories
  {name: "Car Seat Cover", brand: "AutoCraft", category: "Car Accessories", price: 1299, rating: 4.4, image: "https://i.pinimg.com/1200x/99/87/7c/99877c83833510e95ee9e925f1571a8a.jpg"},
  {name: "Car Mobile Holder", brand: "Portronics", category: "Car Accessories", price: 499, rating: 4.2, image: "https://i.pinimg.com/1200x/67/df/9b/67df9b00bf7e2a39025b0b02d14958a5.jpg"},
  {name: "Car Dashboard Perfume", brand: "Godrej Aer", category: "Car Accessories", price: 349, rating: 4.3, image: "https://i.pinimg.com/736x/59/b1/34/59b1348a0d21c4289d78ed511491b863.jpg"},
  {name: "Car Vacuum Cleaner", brand: "Eureka Forbes", category: "Car Accessories", price: 1899, rating: 4.5, image: "https://i.pinimg.com/736x/58/a1/f5/58a1f5f9a72e9b95a7c3b527712a0183.jpg"},
  {name: "Car Sunshade Set", brand: "Auto Hub", category: "Car Accessories", price: 599, rating: 4.1, image: "https://i.pinimg.com/1200x/cc/b9/6f/ccb96f02bc3ceb602f4980f2adb45577.jpg"},

  // Bike Accessories
  {name: "Bike Chain Lube", brand: "Motul", category: "Bike Accessories", price: 699, rating: 4.6, image: "https://i.pinimg.com/736x/61/ca/dd/61cadd750f12f145a34341f0d3ffb810.jpg"},
  {name: "Bike Handle Grip", brand: "TVS", category: "Bike Accessories", price: 299, rating: 4.2, image: "https://i.pinimg.com/1200x/4b/cd/c0/4bcdc00990a9dfe4cc5681299bd9013d.jpg"},
  {name: "Bike Phone Holder", brand: "BOBO", category: "Bike Accessories", price: 799, rating: 4.3, image: "https://i.pinimg.com/1200x/a0/00/49/a0004971d846a5562c4e54642df914ed.jpg"},
  {name: "Premium Bike Cover", brand: "Aura", category: "Bike Accessories", price: 999, rating: 4.4, image: "https://i.pinimg.com/1200x/e2/14/92/e214927f60566e8ba972bfc48208243b.jpg"},
  {name: "Bike Fog Lights", brand: "Hella", category: "Bike Accessories", price: 1499, rating: 4.4, image: "https://i.pinimg.com/1200x/ca/46/8a/ca468a3e7d11735bc595e3d9244a94f7.jpg"},

  // Helmets & Riding Gear
  {name: "Bike Helmet", brand: "Vega", category: "Helmets & Riding Gear", price: 1599, rating: 4.5, image: "https://i.pinimg.com/1200x/53/35/02/533502544bf07ae8e8e9de37c6158a05.jpg"},
  {name: "Riding Gloves", brand: "Studds", category: "Helmets & Riding Gear", price: 799, rating: 4.1, image: "https://i.pinimg.com/1200x/a5/1d/d6/a51dd61f5dc377812e615f1c6a1e31d0.jpg"},
  {name: "Riding Jacket", brand: "Rynox", category: "Helmets & Riding Gear", price: 5499, rating: 4.7, image: "https://i.pinimg.com/1200x/e8/84/ad/e884ad0054abb9f50eff804c04f9fc2a.jpg"},
  {name: "Elbow & Knee Guards Set", brand: "XTS", category: "Helmets & Riding Gear", price: 1999, rating: 4.3, image: "https://i.pinimg.com/1200x/15/31/d1/1531d1d1a3ac49ea6ac699d8a948ad35.jpg"},
  {name: "Riding Boots", brand: "Axor", category: "Helmets & Riding Gear", price: 4799, rating: 4.6, image: "https://i.pinimg.com/1200x/ad/2b/19/ad2b19a39dace5c0c7d9e763fa903c9c.jpg"},

  // Car Care & Cleaning
  {name: "Car Shampoo", brand: "3M", category: "Car Care & Cleaning", price: 549, rating: 4.3, image: "https://i.pinimg.com/1200x/b8/aa/75/b8aa75f1fa73e51ec78eca288ab3f310.jpg"},
  {name: "Microfiber Cleaning Cloth", brand: "Jopasu", category: "Car Care & Cleaning", price: 299, rating: 4.4, image: "https://i.pinimg.com/736x/d8/eb/a9/d8eba91d5e206f4fd5892a64d53cf165.jpg"},
  {name: "Car Tyre Polish", brand: "Formula 1", category: "Car Care & Cleaning", price: 499, rating: 4.2, image: "https://i.pinimg.com/736x/be/7a/0c/be7a0c83f7e075c74b91aebd9326f3b3.jpg"},
  {name: "Car Seat Cover", brand: "AutoCraft", category: "Car Accessories", price: 1299, rating: 4.4, image: "https://i.pinimg.com/1200x/f7/5c/e1/f75ce11d3a54d435c921b105e4dafd52.jpg"},
  {name: "Car Mobile Holder", brand: "Portronics", category: "Car Accessories", price: 499, rating: 4.2, image: "https://i.pinimg.com/1200x/27/06/5f/27065f21b0d832e6b297bc8280236031.jpg"},
  {name: "Car Dashboard Perfume", brand: "Godrej Aer", category: "Car Accessories", price: 349, rating: 4.3, image: "https://i.pinimg.com/1200x/e2/be/ca/e2beca7057a15e62e203dd3f4d42abf8.jpg"},
  {name: "Car Vacuum Cleaner", brand: "Eureka Forbes", category: "Car Accessories", price: 1899, rating: 4.5, image: "https://i.pinimg.com/1200x/ea/b7/4d/eab74dea9c58a56e01a07ce4b937dbc1.jpg"},
  {name: "Car Sunshade Set", brand: "Auto Hub", category: "Car Accessories", price: 599, rating: 4.1, image: "https://i.pinimg.com/1200x/cc/99/db/cc99dbe2f7f45b8f8b645cf740bf5dd2.jpg"},
  {name: "Bike Chain Lube", brand: "Motul", category: "Bike Accessories", price: 699, rating: 4.6, image: "https://i.pinimg.com/736x/c7/bf/06/c7bf0642a9815892c6752e67c6f79495.jpg"},
];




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
