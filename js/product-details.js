/**
 * Product Details Page Logic
 */
function initProductDetailsPage() {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id');
  const container = document.getElementById('productDetailsContainer');

  if (!productId || !container) return;

  container.innerHTML = '<div class="skeleton-card" style="height: 400px; grid-column: span 2;"></div>';

  fetchProductById(productId).then(product => {
    const isOutOfStock = product.stock === 0;
    const isFav = isFavourite(product.id);

    container.innerHTML = `
      <div>
        <img src="${product.image}" alt="${product.name}" class="details-image" />
      </div>
      <div>
        <h1 style="font-size: 2rem; margin-bottom: 1rem;">${product.name}</h1>
        <p style="font-size: 1.5rem; font-weight: bold; color: var(--primary-dark); margin-bottom: 1rem;">${product.price} جنيه</p>
        <p style="margin-bottom: 1.5rem; color: var(--text-muted);">
          الحالة: ${isOutOfStock ? '<span style="color: red; font-weight: bold;">غير متاح</span>' : `<span style="color: green; font-weight: bold;">متاح (متوفر ${product.stock} قطعة)</span>`}
        </p>

        <div style="display: flex; gap: 1rem; align-items: center; margin-bottom: 2rem;">
          <div class="quantity-control" style="scale: 1.2; transform-origin: right center;">
            <button class="qty-btn" onclick="decrementQty(this)" ${isOutOfStock ? 'disabled' : ''}>-</button>
            <input type="number" class="qty-input" value="1" min="1" max="${product.stock}" id="detailsQty" readonly disabled />
            <button class="qty-btn" onclick="incrementQty(this, ${product.stock})" ${isOutOfStock ? 'disabled' : ''}>+</button>
          </div>
        </div>

        <div style="display: flex; gap: 1rem;">
          <button class="add-cart-btn" style="padding: 12px 24px; font-size: 1.1rem;" onclick="addCartFromDetails(${product.id})" ${isOutOfStock ? 'disabled' : ''}>
            🛒 إضافة إلى السلة
          </button>
          <button class="icon-btn fav-card-btn ${isFav ? 'active' : ''}" style="position: static; width: 50px; height: 50px;" onclick="toggleFavHandler(${product.id})">
            ❤️
          </button>
        </div>
      </div>
    `;
  }).catch(() => {
    container.innerHTML = '<p class="error-message">حدث خطأ أثناء تحميل تفاصيل المنتج.</p>';
  });
}

function addCartFromDetails(productId) {
  const qty = parseInt(document.getElementById('detailsQty').value) || 1;
  fetchProductById(productId).then(product => {
    addToCart(product, qty);
  });
}