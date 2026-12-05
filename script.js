const PRODUCTS = [
  {
    id: 'classic-burger',
    name: 'Classic Beef Burger',
    description: 'Smash-grilled patty, sharp cheddar, and house sauce.',
    price: 299,
    restaurantId: 'corner-grill',
    category: 'burgers',
    cuisine: 'American',
    rating: '4.8',
    time: '20–25 min',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85',
    badge: 'Bestseller'
  },
  {
    id: 'pepperoni-pizza',
    name: 'Pepperoni Feast Pizza',
    description: 'Stone-baked crust, mozzarella, and spicy pepperoni.',
    price: 550,
    restaurantId: 'basil-brick',
    category: 'pizza',
    cuisine: 'Italian',
    rating: '4.9',
    time: '25–30 min',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=900&q=85',
    badge: 'Popular'
  },
  {
    id: 'chicken-biryani',
    name: 'Chicken Biryani',
    description: 'Fragrant basmati rice layered with warming spices.',
    price: 400,
    restaurantId: 'tandoor-house',
    category: 'indian',
    cuisine: 'Indian',
    rating: '4.9',
    time: '30–35 min',
    image: 'https://images.unsplash.com/photo-1563379091339-03246963d51a?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 'garden-salad',
    name: 'Garden Fresh Salad',
    description: 'Crisp greens, seasonal vegetables, and citrus dressing.',
    price: 280,
    restaurantId: 'green-table',
    category: 'healthy',
    cuisine: 'Fresh',
    rating: '4.7',
    time: '15–20 min',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85',
    badge: 'Fresh pick'
  },
  {
    id: 'crispy-fries',
    name: 'Crispy French Fries',
    description: 'Golden, crunchy fries with a pinch of sea salt.',
    price: 120,
    restaurantId: 'corner-grill',
    category: 'burgers',
    cuisine: 'American',
    rating: '4.6',
    time: '15–20 min',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 'paneer-tikka',
    name: 'Paneer Tikka',
    description: 'Smoky tandoor-grilled paneer with mint chutney.',
    price: 350,
    restaurantId: 'tandoor-house',
    category: 'indian',
    cuisine: 'Indian',
    rating: '4.8',
    time: '25–30 min',
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=900&q=85',
    badge: 'Vegetarian'
  },
  {
    id: 'chicken-alfredo',
    name: 'Creamy Chicken Alfredo',
    description: 'Silky parmesan sauce tossed with tender chicken.',
    price: 480,
    restaurantId: 'basil-brick',
    category: 'pasta',
    cuisine: 'Italian',
    rating: '4.7',
    time: '25–30 min',
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 'lava-cake',
    name: 'Molten Chocolate Cake',
    description: 'Warm chocolate cake with a gooey center.',
    price: 250,
    restaurantId: 'sugar-studio',
    category: 'desserts',
    cuisine: 'Dessert',
    rating: '4.9',
    time: '15–20 min',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85',
    badge: 'Sweet favorite'
  },
  {
    id: 'sushi-platter',
    name: 'Assorted Sushi Platter',
    description: 'A colorful selection of freshly rolled favorites.',
    price: 750,
    restaurantId: 'sushi-lane',
    category: 'sushi',
    cuisine: 'Japanese',
    rating: '4.8',
    time: '30–35 min',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 'chicken-tacos',
    name: 'Spicy Chicken Tacos',
    description: 'Soft tortillas, smoky chicken, and a bright salsa.',
    price: 320,
    restaurantId: 'taco-club',
    category: 'tacos',
    cuisine: 'Mexican',
    rating: '4.7',
    time: '20–25 min',
    image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 'veggie-noodles',
    name: 'Veggie Stir-fry Noodles',
    description: 'Wok-tossed noodles with crunchy seasonal vegetables.',
    price: 390,
    restaurantId: 'green-table',
    category: 'healthy',
    cuisine: 'Asian',
    rating: '4.6',
    time: '20–25 min',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=85',
    badge: 'Vegetarian'
  },
  {
    id: 'blueberry-cheesecake',
    name: 'Blueberry Cheesecake',
    description: 'Creamy cheesecake finished with blueberry compote.',
    price: 300,
    restaurantId: 'sugar-studio',
    category: 'desserts',
    cuisine: 'Dessert',
    rating: '4.8',
    time: '10–15 min',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=85'
  }
];

const RESTAURANTS = [
  {
    id: 'corner-grill',
    name: 'The Corner Grill',
    description: 'Comfort-food classics, made fresh and stacked generously.',
    cuisines: ['American', 'Burgers'],
    rating: 4.8,
    ratingCount: 320,
    deliveryMinutes: 25,
    deliveryRange: '20–25 min',
    priceLevel: 1,
    area: 'Indiranagar · sample listing',
    isOpen: true,
    popularity: 96,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1000&q=85',
    productIds: ['classic-burger', 'crispy-fries']
  },
  {
    id: 'basil-brick',
    name: 'Basil & Brick',
    description: 'Wood-fired favorites and comforting plates with an Italian touch.',
    cuisines: ['Italian', 'Pizza'],
    rating: 4.9,
    ratingCount: 248,
    deliveryMinutes: 32,
    deliveryRange: '25–35 min',
    priceLevel: 2,
    area: 'Koramangala · sample listing',
    isOpen: true,
    popularity: 98,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1000&q=85',
    productIds: ['pepperoni-pizza', 'chicken-alfredo']
  },
  {
    id: 'tandoor-house',
    name: 'Tandoor House',
    description: 'A sample menu of aromatic biryanis and tandoor-grilled plates.',
    cuisines: ['Indian', 'Tandoor'],
    rating: 4.7,
    ratingCount: 186,
    deliveryMinutes: 30,
    deliveryRange: '25–30 min',
    priceLevel: 1,
    area: 'Jayanagar · sample listing',
    isOpen: true,
    popularity: 88,
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=1000&q=85',
    productIds: ['chicken-biryani', 'paneer-tikka']
  },
  {
    id: 'green-table',
    name: 'The Green Table',
    description: 'Bright, fresh bowls and feel-good meals for an easy lunch.',
    cuisines: ['Healthy', 'Asian'],
    rating: 4.6,
    ratingCount: 142,
    deliveryMinutes: 22,
    deliveryRange: '18–25 min',
    priceLevel: 1,
    area: 'HSR Layout · sample listing',
    isOpen: true,
    popularity: 82,
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85',
    productIds: ['garden-salad', 'veggie-noodles']
  },
  {
    id: 'sushi-lane',
    name: 'Sushi Lane',
    description: 'A sample selection of carefully rolled Japanese favorites.',
    cuisines: ['Japanese', 'Sushi'],
    rating: 4.9,
    ratingCount: 94,
    deliveryMinutes: 35,
    deliveryRange: '30–35 min',
    priceLevel: 3,
    area: 'Whitefield · sample listing',
    isOpen: false,
    popularity: 78,
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1000&q=85',
    productIds: ['sushi-platter']
  },
  {
    id: 'taco-club',
    name: 'Taco Club',
    description: 'Smoky, zesty Mexican-inspired bites with a little kick.',
    cuisines: ['Mexican', 'Tacos'],
    rating: 4.5,
    ratingCount: 116,
    deliveryMinutes: 28,
    deliveryRange: '25–30 min',
    priceLevel: 1,
    area: 'MG Road · sample listing',
    isOpen: true,
    popularity: 73,
    image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=1000&q=85',
    productIds: ['chicken-tacos']
  },
  {
    id: 'sugar-studio',
    name: 'Sugar Studio',
    description: 'A sweet little stop for rich, celebratory dessert favorites.',
    cuisines: ['Dessert', 'Bakery'],
    rating: 4.8,
    ratingCount: 203,
    deliveryMinutes: 20,
    deliveryRange: '15–20 min',
    priceLevel: 1,
    area: 'Malleshwaram · sample listing',
    isOpen: true,
    popularity: 91,
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1000&q=85',
    productIds: ['lava-cake', 'blueberry-cheesecake']
  }
];

const CART_STORAGE_KEY = 'foodiehub-cart-v1';
const FAVORITES_STORAGE_KEY = 'foodiehub-favorites-v1';
const HOTEL_API_BASE_URL = (window.FOODIEHUB_API_BASE_URL || 'http://127.0.0.1:8000/api/v1').replace(/\/+$/, '');
const productById = new Map(PRODUCTS.map((product) => [product.id, product]));
const restaurantById = new Map(RESTAURANTS.map((restaurant) => [restaurant.id, restaurant]));
const hotelById = new Map();
let cart = [];
let favorites = new Set();
let currentUser = null;
let selectedHotel = null;
let selectedRooms = [];
let activeCategory = 'all';
let activeRestaurantId = 'all';
let favoritesOnly = false;
let visibleRestaurantLimit = 6;
let toastTimer;
let lastFocusedElement = null;

const foodGrid = document.getElementById('foodGrid');
const restaurantGrid = document.getElementById('restaurantGrid');
const foodSearch = document.getElementById('foodSearch');
const resultsCount = document.getElementById('resultsCount');
const restaurantResultsCount = document.getElementById('restaurantResultsCount');
const emptyState = document.getElementById('emptyState');
const restaurantEmptyState = document.getElementById('restaurantEmptyState');
const activeFilters = document.getElementById('activeFilters');
const activeFilterLabel = document.getElementById('activeFilterLabel');
const cartModal = document.getElementById('cartModal');
const authModal = document.getElementById('authModal');
const cartItemsList = document.getElementById('cartItemsList');
const cartEmpty = document.getElementById('cartEmpty');
const cartSummary = document.getElementById('cartSummary');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const cartItemCount = document.getElementById('cartItemCount');
const toast = document.getElementById('toast');
const restaurantModal = document.getElementById('restaurantModal');
const stayBookingModal = document.getElementById('stayBookingModal');
const hotelGrid = document.getElementById('hotelGrid');
const hotelSearchForm = document.getElementById('hotelSearchForm');
const hotelCheckIn = document.getElementById('hotelCheckIn');
const hotelCheckOut = document.getElementById('hotelCheckOut');
const hotelGuests = document.getElementById('hotelGuests');
const stayBookingForm = document.getElementById('stayBookingForm');
const roomTypeSelect = document.getElementById('roomTypeSelect');

document.addEventListener('DOMContentLoaded', initializeApp);

function initializeApp() {
  cart = loadCart();
  favorites = loadFavorites();
  renderRestaurants();
  renderProducts();
  updateCartDisplay();
  renderCartItems();
  document.getElementById('currentYear').textContent = String(new Date().getFullYear());
  initializeStaySearch();
  hotelSearchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    loadHotels();
  });
  hotelCheckIn.addEventListener('change', updateCheckoutMinimum);
  roomTypeSelect.addEventListener('change', updateBookingPriceSummary);
  stayBookingForm.addEventListener('submit', submitStayBooking);
  loadHotels();

  document.querySelectorAll('.hero-visual img, .feature-art img').forEach((image) => {
    image.addEventListener('error', () => {
      image.remove();
      image.parentElement.classList.add('image-unavailable');
    }, { once: true });
  });

  foodSearch.addEventListener('input', () => {
    document.getElementById('clearSearch').classList.toggle('hidden', foodSearch.value.length === 0);
    renderProducts();
  });

  document.getElementById('searchForm').addEventListener('submit', (event) => {
    event.preventDefault();
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('restaurantSearch').addEventListener('input', () => {
    visibleRestaurantLimit = 6;
    renderRestaurants();
  });
  ['cuisineFilter', 'ratingFilter', 'priceFilter', 'deliveryFilter', 'restaurantSort', 'openNowFilter']
    .forEach((id) => document.getElementById(id).addEventListener('change', () => {
      visibleRestaurantLimit = 6;
      renderRestaurants();
    }));
  document.getElementById('clearRestaurantFilters').addEventListener('click', clearRestaurantFilters);
  document.getElementById('restaurantEmptyReset').addEventListener('click', clearRestaurantFilters);
  document.getElementById('showMoreRestaurants').addEventListener('click', () => {
    visibleRestaurantLimit += 6;
    renderRestaurants();
  });

  document.getElementById('clearSearch').addEventListener('click', clearFilters);
  document.getElementById('resetFilters').addEventListener('click', clearFilters);
  document.getElementById('emptyReset').addEventListener('click', clearFilters);
  document.getElementById('menuSort').addEventListener('change', renderProducts);
  document.getElementById('favoritesToggle').addEventListener('click', toggleFavoritesView);
  document.getElementById('cartButton').addEventListener('click', showCart);
  document.getElementById('clearCartButton').addEventListener('click', clearCart);
  document.getElementById('checkoutButton').addEventListener('click', checkout);
  document.getElementById('loginBtn').addEventListener('click', () => showAuth('login'));
  document.getElementById('registerBtn').addEventListener('click', () => showAuth('register'));
  window.addEventListener('foodiehub:auth-state', (event) => {
    currentUser = event.detail;
    if (currentUser) closeModal(authModal);
  });

  document.addEventListener('click', handleDocumentClick);
  document.addEventListener('keydown', handleKeydown);
}

function loadCart() {
  try {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    if (!savedCart) return [];

    const parsedCart = JSON.parse(savedCart);
    if (!Array.isArray(parsedCart)) {
      throw new TypeError('Saved cart must be an array.');
    }

    const validatedItems = new Map();
    parsedCart.forEach((item) => {
      if (!item || !productById.has(item.id) || !Number.isInteger(item.quantity)) return;
      if (item.quantity < 1 || item.quantity > 99) return;
      validatedItems.set(item.id, Math.min(99, (validatedItems.get(item.id) || 0) + item.quantity));
    });

    return Array.from(validatedItems, ([id, quantity]) => ({ id, quantity }));
  } catch (error) {
    console.error('Unable to load the saved FoodieHub cart.', error);
    showToast('Your saved cart could not be loaded.');
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    console.error('Unable to save the FoodieHub cart.', error);
    showToast('Your browser could not save the cart.');
  }
}

function loadFavorites() {
  try {
    const savedFavorites = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!savedFavorites) return new Set();

    const parsedFavorites = JSON.parse(savedFavorites);
    if (!Array.isArray(parsedFavorites)) {
      throw new TypeError('Saved favorites must be an array.');
    }

    return new Set(parsedFavorites.filter((id) => typeof id === 'string' && productById.has(id)));
  } catch (error) {
    console.error('Unable to load saved FoodieHub favorites.', error);
    showToast('Your saved favorites could not be loaded.');
    return new Set();
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(Array.from(favorites)));
  } catch (error) {
    console.error('Unable to save FoodieHub favorites.', error);
    showToast('Your browser could not save favorites.');
  }
}

function renderProducts() {
  const query = foodSearch.value.trim().toLocaleLowerCase();
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = activeCategory === 'all'
      || product.category === activeCategory
      || (activeCategory === 'burgers' && product.category === 'sides');
    const restaurant = restaurantById.get(product.restaurantId);
    const searchableText = `${product.name} ${product.description} ${product.cuisine} ${product.category} ${restaurant?.name || ''} ${restaurant?.cuisines.join(' ') || ''}`.toLocaleLowerCase();
    const matchesRestaurant = activeRestaurantId === 'all' || product.restaurantId === activeRestaurantId;
    const matchesFavorites = !favoritesOnly || favorites.has(product.id);
    return matchesCategory && matchesRestaurant && matchesFavorites && searchableText.includes(query);
  });
  const sortBy = document.getElementById('menuSort').value;
  const comparators = {
    recommended: () => 0,
    rating: (a, b) => Number(b.rating) - Number(a.rating) || a.name.localeCompare(b.name),
    'price-low': (a, b) => a.price - b.price || a.name.localeCompare(b.name),
    'price-high': (a, b) => b.price - a.price || a.name.localeCompare(b.name)
  };
  const visibleProducts = filteredProducts.sort(comparators[sortBy] || comparators.recommended);

  foodGrid.replaceChildren(...visibleProducts.map(createProductCard));
  resultsCount.textContent = `${visibleProducts.length} ${visibleProducts.length === 1 ? 'dish' : 'dishes'}`;
  emptyState.classList.toggle('hidden', visibleProducts.length !== 0);
  foodGrid.classList.toggle('hidden', visibleProducts.length === 0);
  document.getElementById('emptyTitle').textContent = favoritesOnly && favorites.size === 0
    ? 'No favorites saved yet'
    : 'No dishes found';
  document.getElementById('emptyDescription').textContent = favoritesOnly && favorites.size === 0
    ? 'Tap the heart on a dish to save it here for later.'
    : 'Try a different search or clear your filters.';
  const menuTitle = document.getElementById('menu-title');
  const menuDescription = document.getElementById('menuDescription');
  const selectedRestaurant = restaurantById.get(activeRestaurantId);
  menuTitle.textContent = favoritesOnly
    ? 'Your saved dishes'
    : selectedRestaurant ? `${selectedRestaurant.name} menu` : 'Popular picks';
  menuDescription.textContent = favoritesOnly
    ? 'Your favorites are saved in this browser on this device.'
    : selectedRestaurant
    ? `A sample of the dishes listed by ${selectedRestaurant.name}.`
    : 'A sample of the dishes waiting to become your new favorites.';
  document.getElementById('favoritesToggle').setAttribute('aria-pressed', String(favoritesOnly));
  document.getElementById('favoritesToggle').classList.toggle('selected', favoritesOnly);
  document.getElementById('favoritesLabel').textContent = favoritesOnly ? 'All dishes' : 'Favorites';
  document.getElementById('favoritesCount').textContent = String(favorites.size);

  const hasFilters = activeCategory !== 'all' || activeRestaurantId !== 'all' || favoritesOnly || query.length > 0;
  activeFilters.classList.toggle('hidden', !hasFilters);
  if (hasFilters) {
    const categoryName = activeCategory === 'all' ? '' : activeCategory.replace('-', ' ');
    const restaurantName = selectedRestaurant ? selectedRestaurant.name : '';
    activeFilterLabel.textContent = [categoryName, restaurantName, favoritesOnly && 'favorites', query && `“${query}”`].filter(Boolean).join(' · ');
  }
}

function toggleFavoritesView() {
  favoritesOnly = !favoritesOnly;
  if (favoritesOnly) {
    activeCategory = 'all';
    activeRestaurantId = 'all';
    document.querySelectorAll('[data-filter]').forEach((button) => {
      const selected = button.dataset.filter === 'all';
      button.classList.toggle('selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
  }
  renderProducts();
  document.getElementById('menu').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function toggleFavorite(productId) {
  const product = productById.get(productId);
  if (!product) return;

  if (favorites.has(productId)) {
    favorites.delete(productId);
    showToast(`${product.name} removed from favorites.`);
  } else {
    favorites.add(productId);
    showToast(`${product.name} saved to favorites.`);
  }
  saveFavorites();
  renderProducts();
}

function getVisibleRestaurants() {
  const query = document.getElementById('restaurantSearch').value.trim().toLocaleLowerCase();
  const cuisine = document.getElementById('cuisineFilter').value;
  const minimumRating = Number(document.getElementById('ratingFilter').value);
  const maximumPriceLevel = Number(document.getElementById('priceFilter').value);
  const maximumDeliveryMinutes = Number(document.getElementById('deliveryFilter').value);
  const openOnly = document.getElementById('openNowFilter').checked;
  const sortBy = document.getElementById('restaurantSort').value;

  const filteredRestaurants = RESTAURANTS.filter((restaurant) => {
    const searchableText = `${restaurant.name} ${restaurant.description} ${restaurant.cuisines.join(' ')} ${restaurant.area}`.toLocaleLowerCase();
    return searchableText.includes(query)
      && (cuisine === 'all' || restaurant.cuisines.some((item) => item.toLocaleLowerCase() === cuisine.toLocaleLowerCase()))
      && restaurant.rating >= minimumRating
      && (!maximumPriceLevel || restaurant.priceLevel === maximumPriceLevel)
      && (!maximumDeliveryMinutes || restaurant.deliveryMinutes <= maximumDeliveryMinutes)
      && (!openOnly || restaurant.isOpen);
  });

  const comparators = {
    popular: (a, b) => b.popularity - a.popularity,
    rating: (a, b) => b.rating - a.rating || b.ratingCount - a.ratingCount,
    delivery: (a, b) => a.deliveryMinutes - b.deliveryMinutes,
    'price-low': (a, b) => a.priceLevel - b.priceLevel || b.rating - a.rating,
    'price-high': (a, b) => b.priceLevel - a.priceLevel || b.rating - a.rating
  };
  return filteredRestaurants.sort(comparators[sortBy] || comparators.popular);
}

function renderRestaurants() {
  const restaurants = getVisibleRestaurants();
  const page = restaurants.slice(0, visibleRestaurantLimit);
  restaurantGrid.replaceChildren(...page.map(createRestaurantCard));
  restaurantResultsCount.textContent = `${restaurants.length} sample ${restaurants.length === 1 ? 'restaurant' : 'restaurants'}`;
  restaurantEmptyState.classList.toggle('hidden', restaurants.length !== 0);
  restaurantGrid.classList.toggle('hidden', restaurants.length === 0);
  document.getElementById('showMoreRestaurants').classList.toggle('hidden', restaurants.length <= visibleRestaurantLimit);
}

function createRestaurantCard(restaurant) {
  const card = document.createElement('article');
  card.className = 'restaurant-card';

  const cover = document.createElement('div');
  cover.className = 'restaurant-cover';
  cover.dataset.fallback = restaurant.name.slice(0, 1);
  const image = document.createElement('img');
  image.src = restaurant.image;
  image.alt = `${restaurant.name} sample listing`;
  image.loading = 'lazy';
  image.decoding = 'async';
  image.addEventListener('error', () => {
    image.remove();
    cover.classList.add('image-unavailable');
  }, { once: true });
  cover.append(image);

  const status = document.createElement('span');
  status.className = `restaurant-status ${restaurant.isOpen ? 'status-open' : 'status-closed'}`;
  status.textContent = restaurant.isOpen ? 'Sample open' : 'Sample closed';
  cover.append(status);

  const details = document.createElement('div');
  details.className = 'restaurant-card-content';
  const top = document.createElement('div');
  top.className = 'restaurant-card-top';
  const title = document.createElement('h3');
  title.textContent = restaurant.name;
  const rating = document.createElement('span');
  rating.className = 'restaurant-rating';
  rating.innerHTML = `<span aria-hidden="true">★</span> ${restaurant.rating.toFixed(1)}`;
  top.append(title, rating);

  const cuisines = document.createElement('p');
  cuisines.className = 'restaurant-cuisines';
  cuisines.textContent = restaurant.cuisines.join(' · ');
  const info = document.createElement('div');
  info.className = 'restaurant-info-row';
  const area = document.createElement('span');
  area.textContent = restaurant.area;
  const timing = document.createElement('span');
  timing.textContent = restaurant.deliveryRange;
  info.append(area, timing);

  const bottom = document.createElement('div');
  bottom.className = 'restaurant-card-bottom';
  const price = document.createElement('span');
  price.className = 'restaurant-price';
  price.textContent = `${'₹'.repeat(restaurant.priceLevel)} · sample price`;
  const detailsButton = document.createElement('button');
  detailsButton.className = 'restaurant-detail-button';
  detailsButton.type = 'button';
  detailsButton.dataset.restaurantDetails = restaurant.id;
  detailsButton.textContent = 'View menu';
  bottom.append(price, detailsButton);

  details.append(top, cuisines, info, bottom);
  card.append(cover, details);
  return card;
}

function clearRestaurantFilters() {
  document.getElementById('restaurantSearch').value = '';
  document.getElementById('cuisineFilter').value = 'all';
  document.getElementById('ratingFilter').value = '0';
  document.getElementById('priceFilter').value = '0';
  document.getElementById('deliveryFilter').value = '0';
  document.getElementById('restaurantSort').value = 'popular';
  document.getElementById('openNowFilter').checked = false;
  visibleRestaurantLimit = 6;
  renderRestaurants();
}

function showRestaurantDetails(restaurantId) {
  const restaurant = restaurantById.get(restaurantId);
  if (!restaurant) return;

  const content = document.getElementById('restaurantDetailContent');
  content.replaceChildren();

  const cover = document.createElement('div');
  cover.className = 'detail-cover';
  cover.dataset.fallback = restaurant.name.slice(0, 1);
  const image = document.createElement('img');
  image.src = restaurant.image;
  image.alt = `${restaurant.name} sample listing`;
  image.addEventListener('error', () => {
    image.remove();
    cover.classList.add('image-unavailable');
  }, { once: true });
  cover.append(image);

  const header = document.createElement('div');
  header.className = 'restaurant-detail-header';
  const eyebrow = document.createElement('span');
  eyebrow.className = 'eyebrow';
  eyebrow.textContent = 'SAMPLE RESTAURANT';
  const title = document.createElement('h2');
  title.id = 'restaurantDetailTitle';
  title.textContent = restaurant.name;
  const metadata = document.createElement('p');
  metadata.className = 'restaurant-detail-meta';
  metadata.textContent = `${restaurant.cuisines.join(' · ')}  |  ★ ${restaurant.rating.toFixed(1)} (${restaurant.ratingCount} sample ratings)  |  ${restaurant.deliveryRange}`;
  const area = document.createElement('p');
  area.className = 'restaurant-detail-area';
  area.textContent = restaurant.area;
  const status = document.createElement('span');
  status.className = `restaurant-status ${restaurant.isOpen ? 'status-open' : 'status-closed'}`;
  status.textContent = restaurant.isOpen ? 'Sample listing: open' : 'Sample listing: closed';
  header.append(eyebrow, title, metadata, area, status);

  const menuHeader = document.createElement('div');
  menuHeader.className = 'detail-menu-heading';
  const menuTitle = document.createElement('h3');
  menuTitle.textContent = 'Sample menu';
  const menuNote = document.createElement('span');
  menuNote.textContent = 'Prices shown in INR';
  menuHeader.append(menuTitle, menuNote);

  const menu = document.createElement('div');
  menu.className = 'restaurant-detail-menu';
  restaurant.productIds.map((id) => productById.get(id)).filter(Boolean).forEach((product) => {
    const row = document.createElement('article');
    row.className = 'detail-menu-item';
    const itemText = document.createElement('div');
    const name = document.createElement('h4');
    name.textContent = product.name;
    const description = document.createElement('p');
    description.textContent = product.description;
    itemText.append(name, description);
    const actions = document.createElement('div');
    actions.className = 'detail-menu-actions';
    const price = document.createElement('strong');
    price.textContent = formatRupees(product.price);
    const add = document.createElement('button');
    add.type = 'button';
    add.className = 'add-to-cart-button';
    add.dataset.addProduct = product.id;
    add.setAttribute('aria-label', `Add ${product.name} to cart`);
    add.innerHTML = '<span aria-hidden="true">+</span> Add';
    actions.append(price, add);
    row.append(itemText, actions);
    menu.append(row);
  });

  const browseButton = document.createElement('button');
  browseButton.type = 'button';
  browseButton.className = 'button button-primary detail-browse-button';
  browseButton.dataset.restaurantMenu = restaurant.id;
  browseButton.textContent = `Browse ${restaurant.name} menu`;

  content.append(cover, header, menuHeader, menu, browseButton);
  openModal(restaurantModal);
}

function createProductCard(product) {
  const card = document.createElement('article');
  card.className = 'food-card';

  const imageWrap = document.createElement('div');
  imageWrap.className = 'food-image-wrap';
  imageWrap.dataset.fallback = {
    pizza: '🍕',
    burgers: '🍔',
    indian: '🍛',
    healthy: '🥗',
    pasta: '🍝',
    desserts: '🍰',
    sushi: '🍣',
    tacos: '🌮'
  }[product.category] || '🍽️';
  const image = document.createElement('img');
  image.src = product.image;
  image.alt = product.name;
  image.loading = 'lazy';
  image.decoding = 'async';
  image.addEventListener('error', () => {
    image.remove();
    imageWrap.classList.add('image-unavailable');
  }, { once: true });
  imageWrap.append(image);

  if (product.badge) {
    const badge = document.createElement('span');
    badge.className = 'food-badge';
    badge.textContent = product.badge;
    imageWrap.append(badge);
  }

  const favoriteButton = document.createElement('button');
  favoriteButton.className = `favorite-button${favorites.has(product.id) ? ' is-favorite' : ''}`;
  favoriteButton.type = 'button';
  favoriteButton.dataset.toggleFavorite = product.id;
  favoriteButton.setAttribute('aria-label', favorites.has(product.id)
    ? `Remove ${product.name} from favorites`
    : `Save ${product.name} to favorites`);
  favoriteButton.setAttribute('aria-pressed', String(favorites.has(product.id)));
  favoriteButton.innerHTML = '<span aria-hidden="true">♥</span>';
  imageWrap.append(favoriteButton);

  const details = document.createElement('div');
  details.className = 'food-details';
  const metadata = document.createElement('div');
  metadata.className = 'food-meta';
  metadata.innerHTML = `<span class="food-cuisine">${escapeHtml(product.cuisine)}</span><span class="food-rating"><span aria-hidden="true">★</span> ${escapeHtml(product.rating)}</span>`;

  const title = document.createElement('h3');
  title.textContent = product.name;
  const description = document.createElement('p');
  description.className = 'food-description';
  description.textContent = product.description;

  const footer = document.createElement('div');
  footer.className = 'food-card-footer';
  const price = document.createElement('strong');
  price.className = 'food-price';
  price.textContent = formatRupees(product.price);
  const addButton = document.createElement('button');
  addButton.className = 'add-to-cart-button';
  addButton.type = 'button';
  addButton.dataset.addProduct = product.id;
  addButton.setAttribute('aria-label', `Add ${product.name} to cart`);
  addButton.innerHTML = '<span aria-hidden="true">+</span> Add';
  footer.append(price, addButton);

  const prepTime = document.createElement('span');
  prepTime.className = 'prep-time';
  prepTime.innerHTML = `<span aria-hidden="true">◷</span> ${escapeHtml(product.time)}`;
  details.append(metadata, title, description, footer, prepTime);
  card.append(imageWrap, details);
  return card;
}

function handleDocumentClick(event) {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;

  const categoryButton = target.closest('[data-filter]');
  if (categoryButton) {
    activeCategory = categoryButton.dataset.filter;
    activeRestaurantId = 'all';
    document.querySelectorAll('[data-filter]').forEach((button) => {
      const selected = button === categoryButton;
      button.classList.toggle('selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    renderProducts();
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }

  const restaurantDetailsButton = target.closest('[data-restaurant-details]');
  if (restaurantDetailsButton) {
    showRestaurantDetails(restaurantDetailsButton.dataset.restaurantDetails);
    return;
  }

  const restaurantMenuButton = target.closest('[data-restaurant-menu]');
  if (restaurantMenuButton) {
    activeRestaurantId = restaurantMenuButton.dataset.restaurantMenu;
    activeCategory = 'all';
    favoritesOnly = false;
    document.querySelectorAll('[data-filter]').forEach((button) => {
      const selected = button.dataset.filter === 'all';
      button.classList.toggle('selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    closeModal(restaurantModal);
    renderProducts();
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }

  const addButton = target.closest('[data-add-product]');
  if (addButton) {
    addToCart(addButton.dataset.addProduct);
    return;
  }

  const bookHotelButton = target.closest('[data-book-hotel]');
  if (bookHotelButton) {
    openStayBooking(bookHotelButton.dataset.bookHotel);
    return;
  }

  const favoriteButton = target.closest('[data-toggle-favorite]');
  if (favoriteButton) {
    toggleFavorite(favoriteButton.dataset.toggleFavorite);
    return;
  }

  const quantityButton = target.closest('[data-cart-action]');
  if (quantityButton) {
    updateCartQuantity(quantityButton.dataset.productId, quantityButton.dataset.cartAction);
    return;
  }

  const closeButton = target.closest('[data-close-modal]');
  if (closeButton) {
    closeModal(closeButton.closest('.modal'));
    return;
  }

  const authViewButton = target.closest('[data-auth-view]');
  if (authViewButton) {
    setAuthView(authViewButton.dataset.authView);
  }
}

function handleKeydown(event) {
  if (event.key !== 'Escape') return;
  if (!authModal.classList.contains('hidden')) closeModal(authModal);
  if (!cartModal.classList.contains('hidden')) closeModal(cartModal);
  if (!restaurantModal.classList.contains('hidden')) closeModal(restaurantModal);
  if (!stayBookingModal.classList.contains('hidden')) closeModal(stayBookingModal);
}

function clearFilters() {
  activeCategory = 'all';
  activeRestaurantId = 'all';
  favoritesOnly = false;
  foodSearch.value = '';
  document.getElementById('menuSort').value = 'recommended';
  document.getElementById('clearSearch').classList.add('hidden');
  document.querySelectorAll('[data-filter]').forEach((button) => {
    const selected = button.dataset.filter === 'all';
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  renderProducts();
}

function addToCart(productId) {
  if (!productById.has(productId)) return;
  const existingItem = cart.find((item) => item.id === productId);
  if (existingItem) {
    if (existingItem.quantity >= 99) {
      showToast('You can add up to 99 of one dish.');
      return;
    }
    existingItem.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }

  saveCart();
  updateCartDisplay();
  renderCartItems();
  showToast(`${productById.get(productId).name} added to your cart.`);
}

function updateCartQuantity(productId, action) {
  const item = cart.find((cartItem) => cartItem.id === productId);
  if (!item) return;

  if (action === 'increase' && item.quantity < 99) {
    item.quantity += 1;
  } else if (action === 'decrease') {
    item.quantity -= 1;
    if (item.quantity < 1) cart = cart.filter((cartItem) => cartItem.id !== productId);
  } else if (action === 'remove') {
    cart = cart.filter((cartItem) => cartItem.id !== productId);
  } else {
    return;
  }

  saveCart();
  updateCartDisplay();
  renderCartItems();
}

function updateCartDisplay() {
  const quantity = cart.reduce((total, item) => total + item.quantity, 0);
  cartCount.textContent = String(quantity);
  cartItemCount.textContent = quantity ? `(${quantity})` : '';
}

function renderCartItems() {
  cartItemsList.replaceChildren();
  const hasItems = cart.length > 0;
  cartEmpty.classList.toggle('hidden', hasItems);
  cartSummary.classList.toggle('hidden', !hasItems);
  cartItemsList.classList.toggle('hidden', !hasItems);

  let subtotal = 0;
  cart.forEach((item) => {
    const product = productById.get(item.id);
    if (!product) return;
    subtotal += product.price * item.quantity;

    const row = document.createElement('article');
    row.className = 'cart-item';
    const image = document.createElement('img');
    image.src = product.image;
    image.alt = '';
    image.loading = 'lazy';

    const details = document.createElement('div');
    details.className = 'cart-item-details';
    const name = document.createElement('h3');
    name.textContent = product.name;
    const unitPrice = document.createElement('span');
    unitPrice.className = 'cart-unit-price';
    unitPrice.textContent = `${formatRupees(product.price)} each`;
    details.append(name, unitPrice);

    const controls = document.createElement('div');
    controls.className = 'quantity-controls';
    controls.setAttribute('aria-label', `Quantity for ${product.name}`);
    controls.append(
      createCartActionButton('decrease', product.id, 'Decrease quantity', '−'),
      Object.assign(document.createElement('span'), { className: 'quantity-value', textContent: String(item.quantity) }),
      createCartActionButton('increase', product.id, 'Increase quantity', '+'),
      createCartActionButton('remove', product.id, 'Remove item', '×')
    );

    const lineTotal = document.createElement('strong');
    lineTotal.className = 'cart-line-total';
    lineTotal.textContent = formatRupees(product.price * item.quantity);
    row.append(image, details, controls, lineTotal);
    cartItemsList.append(row);
  });

  cartTotal.textContent = formatRupees(subtotal);
}

function createCartActionButton(action, productId, label, text) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = `quantity-button${action === 'remove' ? ' remove-quantity' : ''}`;
  button.dataset.cartAction = action;
  button.dataset.productId = productId;
  button.setAttribute('aria-label', label);
  button.textContent = text;
  return button;
}

function showCart() {
  openModal(cartModal);
  renderCartItems();
}

function showAuth(view) {
  setAuthView(view);
  openModal(authModal);
}

function setAuthView(view) {
  const isRegister = view === 'register';
  document.getElementById('loginForm').classList.toggle('hidden', isRegister);
  document.getElementById('registerForm').classList.toggle('hidden', !isRegister);
  document.getElementById('authTitle').textContent = isRegister ? 'Let’s get you started.' : 'Good to see you.';
  window.setTimeout(() => {
    document.querySelector(isRegister ? '#registerName' : '#loginEmail').focus();
  }, 0);
}

function openModal(modal) {
  lastFocusedElement = document.activeElement;
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  modal.querySelector('input, button')?.focus();
}

function closeModal(modal) {
  if (!modal) return;
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
  if (authModal.classList.contains('hidden')
    && cartModal.classList.contains('hidden')
    && restaurantModal.classList.contains('hidden')
    && stayBookingModal.classList.contains('hidden')) {
    document.body.classList.remove('modal-open');
    if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
  }
}

function initializeStaySearch() {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  hotelCheckIn.min = toDateInputValue(today);
  hotelCheckIn.value = toDateInputValue(today);
  hotelCheckOut.min = toDateInputValue(tomorrow);
  hotelCheckOut.value = toDateInputValue(tomorrow);
}

function toDateInputValue(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function updateCheckoutMinimum() {
  if (!hotelCheckIn.value) return;
  const dayAfterCheckIn = new Date(`${hotelCheckIn.value}T12:00:00`);
  dayAfterCheckIn.setDate(dayAfterCheckIn.getDate() + 1);
  const minimumCheckout = toDateInputValue(dayAfterCheckIn);
  hotelCheckOut.min = minimumCheckout;
  if (hotelCheckOut.value < minimumCheckout) hotelCheckOut.value = minimumCheckout;
}

function hotelSearchParams() {
  const params = new URLSearchParams({
    check_in: hotelCheckIn.value,
    check_out: hotelCheckOut.value,
    guests: hotelGuests.value
  });
  const city = document.getElementById('hotelCity').value.trim();
  if (city) params.set('city', city);
  return params;
}

async function requestStayApi(path, options) {
  const response = await fetch(`${HOTEL_API_BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  let payload;
  try {
    payload = await response.json();
  } catch (error) {
    throw new Error(`The hotel API returned an unreadable response (${response.status}).`);
  }
  if (!response.ok) {
    const detail = typeof payload.detail === 'string' ? payload.detail : `Request failed (${response.status}).`;
    throw new Error(detail);
  }
  return payload;
}

async function loadHotels() {
  const searchStatus = document.getElementById('hotelSearchStatus');
  searchStatus.textContent = 'Searching sample stays…';
  document.getElementById('hotelEmptyState').classList.add('hidden');
  try {
    const hotels = await requestStayApi(`/hotels?${hotelSearchParams()}`);
    hotelById.clear();
    hotels.forEach((hotel) => hotelById.set(hotel.id, hotel));
    hotelGrid.replaceChildren(...hotels.map(createHotelCard));
    document.getElementById('hotelResultsCount').textContent = `${hotels.length} ${hotels.length === 1 ? 'stay' : 'stays'}`;
    document.getElementById('hotelEmptyState').classList.toggle('hidden', hotels.length > 0);
    searchStatus.textContent = hotels.length
      ? 'Sample availability for your selected dates. Prices are illustrative and no payment is collected.'
      : 'No stays match those dates and guest count.';
  } catch (error) {
    hotelGrid.replaceChildren();
    document.getElementById('hotelResultsCount').textContent = '';
    document.getElementById('hotelEmptyState').classList.add('hidden');
    searchStatus.textContent = `Hotel search is unavailable. Start the FastAPI service and try again. ${error.message}`;
  }
}

function createHotelCard(hotel) {
  const card = document.createElement('article');
  card.className = 'hotel-card';
  const cover = document.createElement('div');
  cover.className = 'hotel-cover';
  cover.dataset.fallback = hotel.name.charAt(0);

  const image = document.createElement('img');
  image.src = hotel.image;
  image.alt = `${hotel.name} in ${hotel.city}`;
  image.loading = 'lazy';
  image.addEventListener('error', () => {
    image.remove();
    cover.classList.add('image-unavailable');
  }, { once: true });

  const rating = document.createElement('span');
  rating.className = 'hotel-rating';
  rating.textContent = `★ ${hotel.rating.toFixed(1)} · ${hotel.rating_count} reviews`;
  cover.append(image, rating);

  const content = document.createElement('div');
  content.className = 'hotel-card-content';
  const heading = document.createElement('div');
  heading.className = 'hotel-card-heading';
  const name = document.createElement('h3');
  name.textContent = hotel.name;
  const location = document.createElement('span');
  location.className = 'hotel-location';
  location.textContent = `${hotel.city} · ${hotel.region}`;
  heading.append(name, location);

  const description = document.createElement('p');
  description.className = 'hotel-description';
  description.textContent = hotel.description;

  const amenities = document.createElement('ul');
  amenities.className = 'hotel-amenities';
  hotel.amenities.slice(0, 3).forEach((amenity) => {
    const item = document.createElement('li');
    item.textContent = amenity;
    amenities.append(item);
  });

  const footer = document.createElement('div');
  footer.className = 'hotel-card-footer';
  const price = document.createElement('p');
  price.className = 'hotel-price';
  price.append(document.createTextNode('From '));
  const amount = document.createElement('strong');
  amount.textContent = formatRupees(hotel.starting_price);
  price.append(amount, document.createTextNode(' / night'));
  const availability = document.createElement('span');
  availability.className = 'hotel-availability';
  availability.textContent = `${hotel.available_rooms} room${hotel.available_rooms === 1 ? '' : 's'} available`;
  footer.append(price, availability);

  const bookButton = document.createElement('button');
  bookButton.type = 'button';
  bookButton.className = 'button button-outline hotel-book-button';
  bookButton.dataset.bookHotel = hotel.id;
  bookButton.textContent = 'Choose a room';

  content.append(heading, description, amenities, footer, bookButton);
  card.append(cover, content);
  return card;
}

async function openStayBooking(hotelId) {
  selectedHotel = hotelById.get(hotelId);
  if (!selectedHotel) return;

  document.getElementById('stayBookingTitle').textContent = `Stay at ${selectedHotel.name}`;
  document.getElementById('stayBookingSummary').textContent = `${selectedHotel.city} · ${formatStayDate(hotelCheckIn.value)} – ${formatStayDate(hotelCheckOut.value)} · ${hotelGuests.value} guest${hotelGuests.value === '1' ? '' : 's'}`;
  document.getElementById('stayBookingError').classList.add('hidden');
  document.getElementById('stayBookingConfirmation').classList.add('hidden');
  stayBookingForm.classList.remove('hidden');
  stayBookingForm.reset();
  selectedRooms = [];
  roomTypeSelect.replaceChildren();
  document.getElementById('confirmStayBooking').disabled = false;
  document.getElementById('bookingGuestName').value = currentUser ? currentUser.username : '';
  document.getElementById('bookingGuestEmail').value = currentUser ? currentUser.email || '' : '';
  document.getElementById('bookingPriceSummary').textContent = '';
  openModal(stayBookingModal);

  try {
    const params = hotelSearchParams();
    selectedRooms = await requestStayApi(`/hotels/${encodeURIComponent(hotelId)}/rooms?${params}`);
    roomTypeSelect.replaceChildren();
    selectedRooms.forEach((room) => {
      const option = document.createElement('option');
      option.value = room.id;
      option.textContent = `${room.name} · ${formatRupees(room.nightly_rate)} / night · ${room.available_rooms} available`;
      roomTypeSelect.append(option);
    });
    if (selectedRooms.length === 0) {
      throw new Error('No rooms are available for this stay. Search again for other dates.');
    }
    document.getElementById('roomTypeDescription').textContent = selectedRooms[0].description;
    updateBookingPriceSummary();
  } catch (error) {
    document.getElementById('stayBookingError').textContent = error.message;
    document.getElementById('stayBookingError').classList.remove('hidden');
    document.getElementById('confirmStayBooking').disabled = true;
  }
}

function formatStayDate(value) {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(new Date(`${value}T00:00:00Z`));
}

function selectedStayNights() {
  const checkIn = new Date(`${hotelCheckIn.value}T00:00:00Z`);
  const checkOut = new Date(`${hotelCheckOut.value}T00:00:00Z`);
  return Math.round((checkOut - checkIn) / 86400000);
}

function updateBookingPriceSummary() {
  const room = selectedRooms.find((option) => option.id === roomTypeSelect.value);
  if (!room) return;
  document.getElementById('roomTypeDescription').textContent = room.description;
  const nights = selectedStayNights();
  document.getElementById('bookingPriceSummary').textContent = `${nights} night${nights === 1 ? '' : 's'} · estimated total ${formatRupees(room.nightly_rate * nights)}. No payment is collected.`;
}

async function submitStayBooking(event) {
  event.preventDefault();
  if (!selectedHotel) return;

  const submitButton = document.getElementById('confirmStayBooking');
  const errorMessage = document.getElementById('stayBookingError');
  errorMessage.classList.add('hidden');
  submitButton.disabled = true;
  try {
    const booking = await requestStayApi('/reservations', {
      method: 'POST',
      body: JSON.stringify({
        hotel_id: selectedHotel.id,
        room_type_id: roomTypeSelect.value,
        guest_name: document.getElementById('bookingGuestName').value,
        guest_email: document.getElementById('bookingGuestEmail').value,
        check_in: hotelCheckIn.value,
        check_out: hotelCheckOut.value,
        guests: Number(hotelGuests.value)
      })
    });
    renderStayConfirmation(booking);
    stayBookingForm.classList.add('hidden');
    await loadHotels();
  } catch (error) {
    errorMessage.textContent = error.message;
    errorMessage.classList.remove('hidden');
    submitButton.disabled = false;
  }
}

function renderStayConfirmation(booking) {
  const confirmation = document.getElementById('stayBookingConfirmation');
  confirmation.replaceChildren();
  const title = document.createElement('h3');
  title.textContent = 'Your sample stay is reserved!';
  const details = document.createElement('p');
  details.textContent = `${booking.hotel_name} · ${booking.room_name}`;
  const dates = document.createElement('p');
  dates.textContent = `${formatStayDate(booking.check_in)} – ${formatStayDate(booking.check_out)} · ${booking.nights} night${booking.nights === 1 ? '' : 's'}`;
  const reference = document.createElement('p');
  reference.className = 'booking-reference';
  reference.textContent = `Confirmation code: ${booking.reference}`;
  const total = document.createElement('p');
  total.textContent = `Sample total: ${formatRupees(booking.total_price)} · no payment collected`;
  confirmation.append(title, details, dates, reference, total);
  confirmation.classList.remove('hidden');
  document.getElementById('confirmStayBooking').disabled = false;
}

function clearCart() {
  if (cart.length === 0) return;
  cart = [];
  saveCart();
  updateCartDisplay();
  renderCartItems();
  showToast('Your cart has been cleared.');
}

function checkout() {
  if (cart.length === 0) {
    showToast('Add something to your cart before printing a receipt.');
    return;
  }

  const receiptWindow = window.open('', '_blank');
  if (!receiptWindow) {
    showToast('Allow pop-ups to print your demo receipt.');
    return;
  }
  receiptWindow.opener = null;

  const rows = cart.map((item) => {
    const product = productById.get(item.id);
    return `<tr><td>${escapeHtml(product.name)}</td><td>${item.quantity}</td><td>${formatRupees(product.price)}</td><td>${formatRupees(product.price * item.quantity)}</td></tr>`;
  }).join('');
  const subtotal = cart.reduce((sum, item) => sum + productById.get(item.id).price * item.quantity, 0);
  const customerName = currentUser ? currentUser.username : 'Guest';

  receiptWindow.document.write(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>FoodieHub demo receipt</title><style>body{font:16px Arial,sans-serif;max-width:760px;margin:40px auto;padding:0 20px;color:#29251f}h1{color:#e65d32}table{width:100%;border-collapse:collapse;margin:24px 0}th,td{text-align:left;padding:12px;border-bottom:1px solid #ddd}.total{text-align:right;font-size:1.2rem;font-weight:bold}.notice{padding:12px;background:#fff3e8;border-radius:8px}</style></head><body><h1>FoodieHub</h1><p class="notice">Demo receipt only. This is not a real order or payment.</p><p>Customer: ${escapeHtml(customerName)}</p><p>${escapeHtml(new Date().toLocaleString())}</p><table><thead><tr><th>Dish</th><th>Qty</th><th>Unit price</th><th>Subtotal</th></tr></thead><tbody>${rows}</tbody></table><p class="total">Subtotal: ${formatRupees(subtotal)}</p></body></html>`);
  receiptWindow.document.close();
  window.setTimeout(() => receiptWindow.print(), 300);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 3200);
}

function formatRupees(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}
