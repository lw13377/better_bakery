// main.js

// ---- Cart State (localStorage) ----
const CART_KEY = 'bakedBlissCart';

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCart(item) {
  const cart = getCart();
  const existing = cart.find(i => i.id === item.id);
  if (existing) { existing.qty += 1; }
  else { cart.push({ ...item, qty: 1 }); }
  saveCart(cart);
  updateCartBadge();
  animateBadge();
}

function removeFromCart(id) {
  saveCart(getCart().filter(i => i.id !== id));
  updateCartBadge();
}

function updateQty(id, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart(cart);
  updateCartBadge();
}

function getCartTotal() {
  return getCart().reduce((sum, i) => sum + i.price * i.qty, 0);
}

function getCartCount() {
  return getCart().reduce((sum, i) => sum + i.qty, 0);
}

function updateCartBadge() {
  const badge = document.getElementById('cart-badge');
  if (!badge) return;
  const count = getCartCount();
  badge.textContent = count;
  badge.classList.toggle('show', count > 0);
}

function animateBadge() {
  const badge = document.getElementById('cart-badge');
  if (!badge) return;
  badge.classList.remove('show');
  void badge.offsetWidth;
  badge.classList.add('show');
}

// ---- Cart Sidebar ----
function openCart() {
  document.getElementById('cart-sidebar')?.classList.add('open');
  document.getElementById('cart-overlay')?.classList.add('show');
  renderCartSidebar();
}

function closeCart() {
  document.getElementById('cart-sidebar')?.classList.remove('open');
  document.getElementById('cart-overlay')?.classList.remove('show');
}

function escapeHtml(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

function renderCartSidebar() {
  const items = getCart();
  const container = document.getElementById('cart-items');
  const footer = document.getElementById('cart-footer');
  if (!container) return;

  if (items.length === 0) {
    container.innerHTML = `<div class="cart-empty">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
      <p>Your bag is empty</p>
      <a href="menu.html" class="btn-gold" style="margin-top:16px;display:inline-block">Explore Menu</a>
    </div>`;
    if (footer) footer.style.display = 'none';
    return;
  }

  if (footer) footer.style.display = 'block';
  container.innerHTML = items.map(item => `
    <div class="cart-item" data-id="${escapeHtml(item.id)}">
      <div class="cart-item-img"><img src="${escapeHtml(item.img)}" alt="${escapeHtml(item.name)}" style="height:60px"></div>
      <div class="cart-item-info">
        <div class="cart-item-name">${escapeHtml(item.name)}</div>
        <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" data-action="dec" data-id="${escapeHtml(item.id)}">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" data-action="inc" data-id="${escapeHtml(item.id)}">+</button>
        </div>
      </div>
      <button class="cart-remove" data-action="remove" data-id="${escapeHtml(item.id)}">×</button>
    </div>
  `).join('');

  // Event delegation - attach once on container
  container.onclick = (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const id = btn.dataset.id;
    const action = btn.dataset.action;
    if (action === 'dec') { updateQty(id, -1); renderCartSidebar(); }
    else if (action === 'inc') { updateQty(id, 1); renderCartSidebar(); }
    else if (action === 'remove') { removeFromCart(id); renderCartSidebar(); }
  };

  const subtotal = getCartTotal();
  const subtotalEl = document.getElementById('cart-subtotal');
  const grandEl = document.getElementById('cart-grand');
  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  if (grandEl) grandEl.textContent = `$${subtotal.toFixed(2)}`;
}

window.changeQty = function(id, delta) { updateQty(id, delta); renderCartSidebar(); };
window.removeItem = function(id) { removeFromCart(id); renderCartSidebar(); };

// ---- Navbar Scroll ----
function initNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// ---- Scroll Animations ----
function initScrollAnimations() {
  const els = document.querySelectorAll('.fade-up');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(el => obs.observe(el));
}

// ---- Confetti ----
function launchConfetti() {
  const colors = ['#d4a017','#f0c040','#fdf6e3','#e8b84b','#fff'];
  for (let i = 0; i < 80; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    el.style.cssText = `left:${Math.random()*100}vw;top:-10px;background:${colors[Math.floor(Math.random()*colors.length)]};transform:rotate(${Math.random()*360}deg);animation-delay:${Math.random()*0.8}s;animation-duration:${2.5+Math.random()*1.5}s`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 4000);
  }
}

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollAnimations();
  updateCartBadge();

  document.getElementById('cart-btn')?.addEventListener('click', openCart);
  document.getElementById('cart-overlay')?.addEventListener('click', closeCart);
  document.getElementById('cart-close')?.addEventListener('click', closeCart);
});

// Expose globals
window.addToCart = addToCart;
window.openCart = openCart;
window.closeCart = closeCart;
window.launchConfetti = launchConfetti;
window.getCart = getCart;
window.getCartTotal = getCartTotal;
window.updateQty = updateQty;
window.removeFromCart = removeFromCart;
window.updateCartBadge = updateCartBadge;
window.renderCartSidebar = renderCartSidebar;
window.initScrollAnimations = initScrollAnimations;
window.getCartCount = getCartCount;
window.saveCart = saveCart;
window.animateBadge = animateBadge;
window.initNavbar = initNavbar;
