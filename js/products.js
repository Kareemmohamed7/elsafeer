/**
 * Shared Product Card UI Generator
 */
function createProductCard(product) {
  const isFav = isFavourite(product.id);
  const isOutOfStock = product.stock === 0;

  const card = document.createElement('div');
  card.className = 'product-card';
  card.dataset.id = product.id;

  card.innerHTML = `
    ${isOutOfStock ? `<span class="stock-badge">غير متاح</span>` : ''}
    <button class="fav-card-btn ${isFav ? 'active' : ''}" onclick="event.stopPropagation(); toggleFavHandler(${product.id})">
      ❤️
    </button>
    <a href="product.html?id=${product.id}" class="card-img-wrapper">
      <img src="${product.image}" alt="${product.name}" loading="lazy" />
    </a>
    <a href="product.html?id=${product.id}">
      <h3 class="product-title">${product.name}</h3>
    </a>
    <div class="product-meta">
      <span class="product-price">${product.price} جنيه</span>
      <span class="product-stock">${isOutOfStock ? 'انتهى من المخزن' : `متوفر: ${product.stock}`}</span>
    </div>
    <div class="card-actions">
      <div class="quantity-control">
        <button class="qty-btn" onclick="decrementQty(this)" ${isOutOfStock ? 'disabled' : ''}>-</button>
        <input type="number" class="qty-input" value="1" min="1" max="${product.stock}" readonly disabled />
        <button class="qty-btn" onclick="incrementQty(this, ${product.stock})" ${isOutOfStock ? 'disabled' : ''}>+</button>
      </div>
      <button class="add-cart-btn" onclick="addCartHandler(${product.id}, this)" ${isOutOfStock ? 'disabled' : ''}>
        🛒 إضافة
      </button>
    </div>
  `;

  return card;
}

function incrementQty(btn, max) {
  const input = btn.previousElementSibling;
  let current = parseInt(input.value);
  if (current < max) input.value = current + 1;
}

function decrementQty(btn) {
  const input = btn.nextElementSibling;
  let current = parseInt(input.value);
  if (current > 1) input.value = current - 1;
}

function createSkeletonCards(count = 4) {
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const skel = document.createElement('div');
    skel.className = 'skeleton-card';
    frag.appendChild(skel);
  }
  return frag;
}