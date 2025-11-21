// Productos
const PRODUCTS = [
  { id:1, title:'Traje de baño competitivo - Hombre', price:1299, cat:'traje', img:'img/traje-de-baño-hombre.jpg' },
  { id:2, title:'Gorro de natación silicon - Adulto', price:129, cat:'gorro', img:'img/gorra-natación.jpg' },
  { id:3, title:'Gafas profesionales (goggles)', price:349, cat:'goggle', img:'img/equipamiento-especializado-de-natación.jpg' },
  { id:4, title:'Aletas entrenamiento', price:499, cat:'equipo', img:'img/aletas-natación.jpg' },
  { id:5, title:'Pull buoy espuma', price:199, cat:'equipo', img:'img/pull-buoy.jpg' },
  { id:6, title:'Toalla microfibra', price:249, cat:'accesorio', img:'img/accesorios-natación.jpg' }
];

// Promos (subset)
const PROMOS = [
  {id:'p1', title:'20% en Trajes seleccionados', subtitle:'Solo esta semana', img:'img/competencia-natacion.jpg'},
  {id:'p2', title:'Envío gratis > $1000', subtitle:'Aplica en México', img:'img/envios.jpg'}
];

// --- Render promos
const promoGrid = document.getElementById('promo-grid');
PROMOS.forEach(p=>{
  const div = document.createElement('div');
  div.className='promo';
  div.innerHTML = `<img src="${p.img}" alt="${p.title}" style="width:100%;height:130px;object-fit:cover;border-radius:8px"/><h4>${p.title}</h4><p>${p.subtitle}</p>`;
  promoGrid.appendChild(div);
});

// --- Render products
const productGrid = document.getElementById('product-grid');
function renderProducts(list){
  productGrid.innerHTML='';
  list.forEach(p=>{
    const card = document.createElement('div');
    card.className='product';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.title}" onerror="this.src='img/placeholder.jpg'">
      <h4>${p.title}</h4>
      <div class="price">$${(p.price).toFixed(2)}</div>
      <div class="actions">
        <button class="btn add" data-id="${p.id}">Agregar</button>
        <button class="btn" onclick="viewDetails(${p.id})">Ver</button>
      </div>`;
    productGrid.appendChild(card);
  });
}
renderProducts(PRODUCTS);

// --- Search & filter
document.getElementById('search').addEventListener('input', e=>{
  const q = e.target.value.toLowerCase();
  const cat = document.getElementById('category-filter').value;
  const filtered = PRODUCTS.filter(p=> (p.title.toLowerCase().includes(q) || q==='') && (cat? p.cat===cat : true));
  renderProducts(filtered);
});
document.getElementById('category-filter').addEventListener('change', ()=>{
  document.getElementById('search').dispatchEvent(new Event('input'));
});

// --- Product details (simple)
function viewDetails(id){
  const p = PRODUCTS.find(x=>x.id===id);
  alert(`${p.title}\nPrecio: $${p.price.toFixed(2)}\nCategoría: ${p.cat}`);
}

// --- Cart logic (localStorage)
let CART = JSON.parse(localStorage.getItem('cart_alaguatodos')||'[]');
const cartToggle = document.getElementById('cart-toggle');
const cartEl = document.getElementById('cart');
const cartCount = document.getElementById('cart-count');
const cartItemsEl = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');

function saveCart(){ localStorage.setItem('cart_alaguatodos', JSON.stringify(CART)); renderCart(); }
function addToCart(id){
  const p = PRODUCTS.find(x=>x.id===id);
  const existing = CART.find(i=>i.id===id);
  if(existing) existing.qty++;
  else CART.push({id:p.id, title:p.title, price:p.price, img:p.img, qty:1});
  saveCart();
  showToast('Producto agregado al carrito');
}
function removeFromCart(id){
  CART = CART.filter(i=>i.id!==id);
  saveCart();
}
function changeQty(id, delta){
  const it = CART.find(i=>i.id===id);
  if(!it) return;
  it.qty += delta;
  if(it.qty<1) removeFromCart(id);
  saveCart();
}
function renderCart(){
  cartItemsEl.innerHTML='';
  let total=0;
  CART.forEach(i=>{
    total += i.price * i.qty;
    const div = document.createElement('div');
    div.className='cart-item';
    div.innerHTML = `<img src="${i.img}" onerror="this.src='img/placeholder.jpg'"><div style="flex:1"><strong>${i.title}</strong><div>$${i.price.toFixed(2)} x ${i.qty}</div><div style="margin-top:6px"><button class='btn' onclick='changeQty(${i.id}, -1)'>-</button><button class='btn' onclick='changeQty(${i.id}, 1)'>+</button><button class='btn' onclick='removeFromCart(${i.id})'>Eliminar</button></div></div>`;
    cartItemsEl.appendChild(div);
  });
  cartTotalEl.textContent = total.toFixed(2);
  cartCount.textContent = CART.reduce((s,i)=>s+i.qty,0);
}
renderCart();

// delegate add buttons
document.addEventListener('click', e=>{
  if(e.target.matches('.add')){
    const id = parseInt(e.target.getAttribute('data-id'));
    addToCart(id);
  }
});

cartToggle.addEventListener('click', ()=>{
  cartEl.classList.add('open');
});
document.getElementById('close-cart').addEventListener('click', ()=> cartEl.classList.remove('open'));
document.getElementById('clear-cart').addEventListener('click', ()=>{ CART=[]; saveCart(); showToast('Carrito vaciado'); });
document.getElementById('checkout').addEventListener('click', ()=>{
  if(CART.length===0){ showToast('El carrito está vacío'); return; }
  // Simular pedido
  CART = []; saveCart();
  showToast('Pedido simulado: Gracias por tu compra (esto es una demo)');
});

// Toast
const toast = document.getElementById('toast');
function showToast(msg){
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(()=> toast.classList.remove('show'), 2200);
}

// --- Gallery permanente
const galleryGrid = document.getElementById('gallery-grid');

const GALLERY_IMAGES = [
  "img/infantes-nadando.jpg",
  "img/instalaciones-piscina.jpg",
  "img/hombre-saliendo-piscina.jpg",
  "img/equipo-de-natación.jpg",
  "img/persona-nadando.jpg",
  "img/niño-nadando.jpg",
];

function renderPermanentGallery(){
  galleryGrid.innerHTML = '';
  GALLERY_IMAGES.forEach((src, idx)=>{
    const div = document.createElement('div');
    div.className = 'thumb';
    div.innerHTML = `<img src="${src}" alt="Imagen ${idx+1}"><p>Imagen ${idx+1}</p>`;
    galleryGrid.appendChild(div);
  });
}

renderPermanentGallery();

// Accessibility: simple contact form handler
document.getElementById('contact-form').addEventListener('submit', e=>{
  e.preventDefault();
  showToast('Mensaje enviado (simulado). Gracias!');
  e.target.reset();
});
