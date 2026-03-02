// components.js — shared navbar and footer injected on every page

const NAVBAR_HTML = `
<nav id="navbar">
  <a href="index.html" class="nav-logo">
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="20" cy="22" rx="14" ry="8" fill="#d4a017" opacity="0.2"/>
      <path d="M8 22 Q20 10 32 22" stroke="#d4a017" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <rect x="10" y="22" width="20" height="8" rx="3" fill="#d4a017" opacity="0.8"/>
      <path d="M14 17 Q16 13 20 13 Q24 13 26 17" stroke="#d4a017" stroke-width="1.5" fill="none"/>
    </svg>
    <div class="nav-logo-text">Baked<br>Bliss</div>
  </a>
  <ul class="nav-links">
    <li><a href="index.html" data-page="home">Home</a></li>
    <li><a href="menu.html" data-page="menu">Menu</a></li>
    <li><a href="gallery.html" data-page="gallery">Gallery</a></li>
    <li><a href="cart.html" data-page="cart">Order</a></li>
  </ul>
  <div class="nav-icons">
    <button id="cart-btn" aria-label="Open cart" style="position:relative">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
      <span id="cart-badge"></span>
    </button>
  </div>
</nav>
<div id="cart-overlay" class="cart-overlay"></div>
<aside id="cart-sidebar" class="cart-sidebar" role="dialog" aria-modal="true" aria-label="Shopping cart">
  <div class="cart-header">
    <h3>Your Bag</h3>
    <button class="cart-close" id="cart-close" aria-label="Close cart">×</button>
  </div>
  <div class="cart-items" id="cart-items"></div>
  <div class="cart-footer" id="cart-footer" style="display:none">
    <div class="cart-total-line"><span>Subtotal</span><span id="cart-subtotal">$0.00</span></div>
    <div class="cart-total-line grand"><span>Total</span><span id="cart-grand">$0.00</span></div>
    <a href="cart.html" class="btn-gold cart-checkout-btn" style="display:block;text-align:center;margin-top:16px;padding:14px">View Bag &amp; Checkout</a>
  </div>
</aside>
`;

const FOOTER_HTML = `
<footer>
  <div>
    <h4>Baked Bliss</h4>
    <p>Artisan breads and daily delights,<br>baked fresh every morning with love.</p>
    <div class="social-icons">
      <a href="#" aria-label="Instagram">&#128248;</a>
      <a href="#" aria-label="Facebook">&#128216;</a>
      <a href="#" aria-label="TikTok">&#127925;</a>
    </div>
  </div>
  <div>
    <h4>Quick Links</h4>
    <a href="index.html" style="display:block">Home</a>
    <a href="menu.html" style="display:block">Menu</a>
    <a href="gallery.html" style="display:block">Gallery</a>
    <a href="cart.html" style="display:block">Order Now</a>
  </div>
  <div>
    <h4>Hours</h4>
    <p>Mon&ndash;Fri: 7am &ndash; 7pm<br>Sat&ndash;Sun: 8am &ndash; 5pm</p>
  </div>
  <div>
    <h4>Visit Us</h4>
    <p>123 Honey Lane<br>Brooklyn, NY 11201<br>(718) 555-0182</p>
  </div>
  <div class="footer-bottom" style="grid-column:1/-1">
    <p>&copy; 2026 Baked Bliss. All rights reserved. Made with love.</p>
  </div>
</footer>
`;

// Inject components into page
const navbarRoot = document.getElementById('navbar-root');
const footerRoot = document.getElementById('footer-root');

if (navbarRoot) navbarRoot.innerHTML = NAVBAR_HTML;
if (footerRoot) footerRoot.innerHTML = FOOTER_HTML;

// Highlight active nav link based on current page filename
document.querySelectorAll('.nav-links a[data-page]').forEach(a => {
  const page = a.dataset.page;
  const filename = window.location.pathname.split('/').pop();
  const isHome = page === 'home' && (filename === 'index.html' || filename === '' || filename === '/');
  const isOther = page !== 'home' && filename === `${page}.html`;
  if (isHome || isOther) a.classList.add('active');
});
