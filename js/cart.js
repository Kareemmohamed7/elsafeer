/**
 * LocalStorage Cart Management
 */
function getCart() {
  return JSON.parse(localStorage.getItem('al_safir_cart')) || [];
}

function saveCart(cart) {
  localStorage.setItem('al_safir_cart', JSON.stringify(cart));
  updateCartCount();
}

function addToCart(product, quantity = 1) {
  let cart = getCart();
  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    const newQty = existing.quantity + quantity;
    if (newQty > product.stock) {
      showToast(`عذرًا! لا يمكنك تجاوز الكمية المتاحة (${product.stock})`);
      return false;
    }
    existing.quantity = newQty;
  } else {
    if (quantity > product.stock) {
      showToast(`عذرًا! لا يمكنك تجاوز الكمية المتاحة (${product.stock})`);
      return false;
    }
    cart.push({ ...product, quantity });
  }

  saveCart(cart);
  showToast('تمت إضافة المنتج إلى السلة بنجاح');
  return true;
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== productId);
  saveCart(cart);
  showToast('تمت إزالة المنتج من السلة');
}

function updateCartQuantity(productId, newQty) {
  let cart = getCart();
  const item = cart.find(item => item.id === productId);
  if (item && newQty <= item.stock && newQty > 0) {
    item.quantity = newQty;
    saveCart(cart);
  }
}

function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  document.querySelectorAll('.cart-count-badge').forEach(el => el.textContent = count);
}

function addCartHandler(productId, btnElement) {
  const card = btnElement.closest('.product-card');
  const qtyInput = card.querySelector('.qty-input');
  const qty = parseInt(qtyInput.value) || 1;

  fetchProductById(productId).then(product => {
    addToCart(product, qty);
  });
}