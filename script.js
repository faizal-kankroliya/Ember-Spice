/* ── CART STATE ─────────────────────────────── */
  let cart = [];   // [{id, name, price, img, qty}]

  function cartKey(name) { return name.replace(/\s+/g,'_'); }

  function addToCart(name, price, img, btn) {
    const key = cartKey(name);
    const existing = cart.find(i => i.id === key);
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ id: key, name, price, img, qty: 1 });
    }
    renderCart();
    // Badge pop animation
    const badge = document.getElementById('cartBadge');
    badge.classList.remove('cart-pop');
    void badge.offsetWidth;
    badge.classList.add('cart-pop');
    // Visual feedback on button
    const orig = btn.innerHTML;
    btn.innerHTML = '<i class="bi bi-check2 me-1"></i>Added!';
    btn.style.background = 'var(--ember)';
    btn.style.color = '#fff';
    setTimeout(() => { btn.innerHTML = orig; btn.style.background=''; btn.style.color=''; }, 1200);
  }

  function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
    renderCart();
  }

  function removeItem(id) {
    cart = cart.filter(i => i.id !== id);
    renderCart();
  }

  function clearCart() {
    cart = [];
    renderCart();
  }

  function renderCart() {
    const totalQty = cart.reduce((s, i) => s + i.qty, 0);
    const subtotal  = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const total     = subtotal + (subtotal > 0 ? 60 : 0);

    // Badge
    const badge = document.getElementById('cartBadge');
    badge.textContent = totalQty;
    badge.style.display = totalQty > 0 ? 'flex' : 'none';

    // Empty state
    document.getElementById('cartEmpty').style.display = cart.length === 0 ? 'block' : 'none';
    document.getElementById('cartFooter').style.display = cart.length === 0 ? 'none' : 'block';

    // Items
    const container = document.getElementById('cartItems');
    container.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}"/>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">₹ ${(item.price * item.qty).toLocaleString('en-IN')}</div>
          <div class="qty-ctrl">
            <button class="qty-btn" onclick="changeQty('${item.id}',-1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty('${item.id}',1)">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeItem('${item.id}')" title="Remove"><i class="bi bi-trash3"></i></button>
      </div>
    `).join('');

    // Totals
    document.getElementById('cartSubtotal').textContent = '₹ ' + subtotal.toLocaleString('en-IN');
    document.getElementById('cartTotal').textContent    = '₹ ' + total.toLocaleString('en-IN');
  }

  function openCart()  {
    document.getElementById('cartDrawer').classList.add('open');
    document.getElementById('cartOverlay').classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeCart() {
    document.getElementById('cartDrawer').classList.remove('open');
    document.getElementById('cartOverlay').classList.remove('open');
    document.body.style.overflow = '';
  }

  function checkoutCart() {
    if (cart.length === 0) return;
    closeCart();
    setTimeout(() => alert('🎉 Order placed! We\'ll confirm within 10 minutes. Thank you!'), 400);
    cart = [];
    renderCart();
  }

  /* ── ORDER MODAL (kept for hero button) ─────── */
  function submitOrder() {
    const modal = bootstrap.Modal.getInstance(document.getElementById('orderModal'));
    modal.hide();
    setTimeout(() => alert('🎉 Order placed! We\'ll call to confirm within 10 minutes.'), 400);
  }

  // Contact form
  document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('✅ Your reservation request has been received! We\'ll confirm within 2 hours.');
    this.reset();
  });

  // Active nav on scroll
  const sections = document.querySelectorAll('section[id], div[id="home"]');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  });