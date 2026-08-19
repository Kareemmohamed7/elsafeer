/**
 * LocalStorage Favourite Management
 */
function getFavourites() {
  return JSON.parse(localStorage.getItem('al_safir_favs')) || [];
}

function saveFavourites(favs) {
  localStorage.setItem('al_safir_favs', JSON.stringify(favs));
  updateFavouriteCount();
}

function isFavourite(productId) {
  const favs = getFavourites();
  return favs.some(item => item.id === productId);
}

function toggleFavHandler(productId) {
  let favs = getFavourites();
  const exists = favs.some(item => item.id === productId);

  fetchProductById(productId).then(product => {
    if (exists) {
      favs = favs.filter(item => item.id !== productId);
      saveFavourites(favs);
      showToast('تمت إزالة المنتج من المفضلة');
    } else {
      favs.push(product);
      saveFavourites(favs);
      showToast('تمت إضافة المنتج إلى المفضلة');
    }
    
    // UI update sync
    document.querySelectorAll(`.product-card[data-id="${productId}"] .fav-card-btn`).forEach(btn => {
      btn.classList.toggle('active', !exists);
      btn.classList.add('pulse-animation');
      setTimeout(() => btn.classList.remove('pulse-animation'), 400);
    });

    if (window.location.pathname.includes('favourite.html')) {
      renderFavouritesPage();
    }
  });
}

function updateFavouriteCount() {
  const favs = getFavourites();
  document.querySelectorAll('.fav-count-badge').forEach(el => el.textContent = favs.length);
}