
const menu = [
  {
    id: "espresso", name: "Espresso", category: "coffee", price: 2,
    description: "Small cup, bold focus.", image: "menu-espresso.svg"
  },
  {
    id: "vanilla-latte", name: "Vanilla Latte", category: "coffee", price: 3.5,
    description: "Espresso, milk and vanilla.", image: "menu-latte.svg"
  },
  {
    id: "cookie", name: "Cookie", category: "bakery", price: 1.25,
    description: "A chocolate-chip study snack.", image: "menu-cookie.svg"
  },
  {
    id: "americano", name: "Americano", category: "coffee", price: 2.5,
    description: "Espresso with hot water.", image: "menu-americano.svg"
  },
  {
    id: "mocha", name: "Mocha", category: "coffee", price: 3.75,
    description: "Coffee with milk and chocolate.", image: "menu-mocha.svg"
  },
  {
    id: "lemon-cookie", name: "Lemon Cookie", category: "bakery", price: 1.5,
    description: "A buttery cookie with lemon.", image: "menu-lemon-cookie.svg"
  }
];

// DOM 
const cardsContainer = document.getElementById("menu-cards");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const noMatchesMessage = document.getElementById("no-matches");

const favoritesList = document.getElementById("favorites-list");
const favoritesEmpty = document.getElementById("favorites-empty");
const favoritesCount = document.getElementById("favorites-count");
const favoritesMessage = document.getElementById("favorites-message");

// State
let currentFilter = "all";
let favorites = [];
let favoriteMessageTimer = null;

//  search + category filter 
function getVisibleItems() {
  const query = searchInput.value.trim().toLowerCase();

  return menu.filter(function (item) {
    const matchesCategory = currentFilter === "all" || item.category === currentFilter;
    const matchesSearch = item.name.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });
}

// Render menu cards
function renderMenu() {
  cardsContainer.innerHTML = "";
  const visibleItems = getVisibleItems();

  noMatchesMessage.hidden = visibleItems.length !== 0;

  visibleItems.forEach(function (item) {
    const article = document.createElement("article");

    const img = document.createElement("img");
    img.src = "images/" + item.image;
    img.alt = item.name;

    const name = document.createElement("h3");
    name.textContent = item.name;

    const description = document.createElement("p");
    description.textContent = item.description;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = "$" + item.price.toFixed(2);

    const favoriteBtn = document.createElement("button");
    favoriteBtn.type = "button";
    favoriteBtn.className = "favorite-btn";
    favoriteBtn.textContent = "Add to Favorites";
    favoriteBtn.addEventListener("click", function () {
      addFavorite(item.id);
    });

    article.appendChild(img);
    article.appendChild(name);
    article.appendChild(description);
    article.appendChild(price);
    article.appendChild(favoriteBtn);

    cardsContainer.appendChild(article);
  });
}

// Show message 
function showFavoriteMessage(text) {
  favoritesMessage.textContent = text;
  favoritesMessage.hidden = false;

  clearTimeout(favoriteMessageTimer);
  favoriteMessageTimer = setTimeout(function () {
    favoritesMessage.hidden = true;
  }, 2000);
}

// Favorites: add 
function addFavorite(id) {
  const item = menu.find(function (menuItem) {
    return menuItem.id === id;
  });

  if (!item) return;

  if (favorites.includes(id)) {
    showFavoriteMessage(item.name + " is already in favorites.");
    return;
  }

  favorites.push(id);
  renderFavorites();
  showFavoriteMessage(item.name + " added to favorites.");
}

// Favorites: remove
function removeFavorite(id) {
  const item = menu.find(function (menuItem) {
    return menuItem.id === id;
  });

  favorites = favorites.filter(function (favoriteId) {
    return favoriteId !== id;
  });

  renderFavorites();

  if (item) {
    showFavoriteMessage(item.name + " removed from favorites.");
  }
}

// Render favorites list (
function renderFavorites() {
  favoritesList.innerHTML = "";
  favoritesCount.textContent = favorites.length;

  if (favorites.length === 0) {
    favoritesEmpty.hidden = false;
    return;
  }

  favoritesEmpty.hidden = true;

  favorites.forEach(function (id) {
    const item = menu.find(function (menuItem) {
      return menuItem.id === id;
    });

    if (!item) return;

    const li = document.createElement("li");

    const label = document.createElement("span");
    label.textContent = item.name;

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "remove-favorite-btn";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", function () {
      removeFavorite(id);
    });

    li.appendChild(label);
    li.appendChild(removeBtn);
    favoritesList.appendChild(li);
  });
}

// Search input updates while typing
searchInput.addEventListener("input", renderMenu);

// Category dropdown changes filter
categoryFilter.addEventListener("change", function () {
  currentFilter = categoryFilter.value;
  renderMenu();
});


renderMenu();
renderFavorites();