/**
 * Application Entry point and Component Initializers
 */
document.addEventListener('DOMContentLoaded', () => {
  initHeaderAndNav();
  updateCartCount();
  updateFavouriteCount();
  initToast();

  // Page specific execution
  if (document.getElementById('homePage')) initHomePage();
  if (document.getElementById('categoryPage')) initCategoryPage();
  if (document.getElementById('cartPage')) renderCartPage();
  if (document.getElementById('favPage')) renderFavouritesPage();
  if (document.getElementById('productDetailsContainer')) initProductDetailsPage();

  initContactValidation();
});

/* Header Nav Sync */
function initHeaderAndNav() {
  const hamburger = document.getElementById('hamburgerBtn');
  const mobileNav = document.getElementById('mobileNav');
  const overlay = document.getElementById('overlay');
  const closeNav = document.getElementById('closeNavBtn');

  function toggleNav() {
    mobileNav.classList.toggle('active');
    overlay.classList.toggle('active');
  }

  if (hamburger) hamburger.addEventListener('click', toggleNav);
  if (closeNav) closeNav.addEventListener('click', toggleNav);
  if (overlay) overlay.addEventListener('click', toggleNav);
}

/* Toast Utility */
function initToast() {
  const toast = document.createElement('div');
  toast.id = 'toast';
  toast.className = 'toast-notification';
  document.body.appendChild(toast);
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

/* Home Page Paginated Loader */
const pageState = {
  cleaning: { page: 1, limit: 4, initial: 8 },
  paper: { page: 1, limit: 4, initial: 8 },
  cosmetics: { page: 1, limit: 4, initial: 8 },
  household: { page: 1, limit: 4, initial: 8 }
};

function initHomePage() {
  ['cleaning', 'paper', 'cosmetics', 'household'].forEach(category => {
    loadHomeCategoryProducts(category);
  });
}

function loadHomeCategoryProducts(category) {
  const grid = document.getElementById(`${category}-grid`);
  const btn = document.getElementById(`${category}-btn`);
  if (!grid) return;

  grid.appendChild(createSkeletonCards(4));

  fetchProductsByCategory(category).then(products => {
    grid.innerHTML = ''; // clear skeletons
    const countToDisplay = pageState[category].initial + (pageState[category].page - 1) * pageState[category].limit;
    const itemsToRender = products.slice(0, countToDisplay);

    itemsToRender.forEach(p => grid.appendChild(createProductCard(p)));

    if (countToDisplay >= products.length) {
      btn.textContent = 'عرض كل المنتجات';
      btn.onclick = () => window.location.href = `${category}.html`;
    } else {
      btn.textContent = 'عرض المزيد';
      btn.onclick = () => {
        pageState[category].page++;
        loadHomeCategoryProducts(category);
      };
    }
  }).catch(err => {
    grid.innerHTML = `<div>حدث خطأ أثناء تحميل المنتجات <button onclick="loadHomeCategoryProducts('${category}')">إعادة المحاولة</button></div>`;
  });
}

/* Dedicated Category Pages */
function initCategoryPage() {
  const cat = document.getElementById('categoryPage').dataset.category;
  const grid = document.getElementById('category-products-grid');

  if (!grid || !cat) return;
  grid.appendChild(createSkeletonCards(8));

  fetchProductsByCategory(cat).then(products => {
    grid.innerHTML = '';
    if (products.length === 0) {
      grid.innerHTML = '<p>لا توجد منتجات متاحة حاليًا</p>';
      return;
    }
    products.forEach(p => grid.appendChild(createProductCard(p)));
  }).catch(() => {
    grid.innerHTML = '<div>حدث خطأ أثناء تحميل المنتجات <button onclick="initCategoryPage()">إعادة المحاولة</button></div>';
  });
}

/* Cart Page Renderer */
function renderCartPage() {
  const container = document.getElementById('cartPageContainer');
  const cart = getCart();

  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h2>السلة فارغة</h2>
        <br>
        <a href="index.html" class="btn-primary-outline">تصفح المنتجات</a>
      </div>
    `;
    return;
  }

  let total = 0;
  let rowsHtml = cart.map(item => {
    const subtotal = item.price * item.quantity;
    total += subtotal;
    return `
      <tr>
        <td><img src="${item.image}" width="50" style="border-radius:4px" /> ${item.name}</td>
        <td>${item.price} جنيه</td>
        <td>
          <div class="quantity-control" style="width: 100px;">
            <button class="qty-btn" onclick="updateCartItemQty(${item.id}, ${item.quantity - 1})">-</button>
            <input type="number" class="qty-input" value="${item.quantity}" readonly disabled />
            <button class="qty-btn" onclick="updateCartItemQty(${item.id}, ${item.quantity + 1})" ${item.quantity >= item.stock ? 'disabled' : ''}>+</button>
          </div>
        </td>
        <td>${subtotal} جنيه</td>
        <td><button onclick="removeCartItem(${item.id})" style="color:red; font-size: 1.2rem;">🗑️</button></td>
      </tr>
    `;
  }).join('');

  container.innerHTML = `
    <table class="cart-table">
      <thead>
        <tr>
          <th>المنتج</th>
          <th>السعر</th>
          <th>الكمية</th>
          <th>المجموع</th>
          <th>إزالة</th>
        </tr>
      </thead>
      <tbody>${rowsHtml}</tbody>
    </table>
    <div class="cart-summary">
      <div class="summary-row">
        <span>إجمالي الطلب:</span>
        <span>${total} جنيه</span>
      </div>
      <button class="submit-btn" onclick="showToast('تم تسجيل طلبك بنجاح!')">إتمام الطلب</button>
    </div>
  `;
}

function updateCartItemQty(id, newQty) {
  if (newQty < 1) return;
  updateCartQuantity(id, newQty);
  renderCartPage();
}

function removeCartItem(id) {
  removeFromCart(id);
  renderCartPage();
}

/* Favourite Page Renderer */
function renderFavouritesPage() {
  const container = document.getElementById('favPageContainer');
  const favs = getFavourites();

  if (!container) return;

  if (favs.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h2>لا توجد منتجات في المفضلة</h2>
        <br>
        <a href="index.html" class="btn-primary-outline">تصفح المنتجات</a>
      </div>
    `;
    return;
  }

  container.innerHTML = '<div class="product-grid" id="favGrid"></div>';
  const grid = document.getElementById('favGrid');
  favs.forEach(p => grid.appendChild(createProductCard(p)));
}
// 



// button down to up
document.addEventListener("DOMContentLoaded", () => {
  const backToTopBtn = document.getElementById("backToTop");

  if (backToTopBtn) {
    // 1. مراقبة التمرير للأسفل حتى 1000px
    window.addEventListener("scroll", () => {
      if (window.scrollY >= 500) {
        backToTopBtn.classList.add("active");
      } else {
        backToTopBtn.classList.remove("active");
      }
    });

    // 2. التمرير للأعلى بشكل سلس عند الضغط
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }
});