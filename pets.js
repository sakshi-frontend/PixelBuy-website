const products = [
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
