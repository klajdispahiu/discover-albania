/**
 * explore.js — Search, category filtering, sorting, and Favorites persistence
 * for Discover Albania's Explore catalog.
 */
document.addEventListener("DOMContentLoaded", () => {
  setupMobileNav();

  const FAVORITES_KEY = "discoverAlbania_favorites_v1";
  const allDestinations = Array.isArray(window.DESTINATIONS) ? window.DESTINATIONS : [];

  // Filter & UI State
  const state = {
    searchQuery: "",
    selectedCategory: "All",
    sortBy: "featured"
  };

  // DOM Elements
  const searchInput = document.getElementById("destination-search");
  const sortSelect = document.getElementById("destination-sort");
  const categoryButtons = Array.from(document.querySelectorAll(".filter-pill"));
  const resultsCount = document.getElementById("results-count");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");
  const emptyStateSection = document.getElementById("explore-empty-state");
  const emptyResetBtn = document.getElementById("empty-reset-btn");
  const grid = document.getElementById("explore-destinations-grid");

  // Favorites Storage Helper (with try/catch error handling)
  function getSavedFavorites() {
    try {
      const raw = localStorage.getItem(FAVORITES_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      console.warn("Unable to read favorites from localStorage:", err);
      return [];
    }
  }

  function toggleFavorite(destinationId) {
    try {
      const favorites = getSavedFavorites();
      const index = favorites.indexOf(destinationId);

      if (index === -1) {
        favorites.push(destinationId);
      } else {
        favorites.splice(index, 1);
      }

      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
      return index === -1; // returns true if now favorited
    } catch (err) {
      console.warn("Unable to update favorites in localStorage:", err);
      return false;
    }
  }

  // Apply ?category=... query parameter if coming from index.html category cards
  function applyInitialCategoryFromURL() {
    const params = new URLSearchParams(window.location.search);
    const categoryParam = params.get("category");
    if (!categoryParam) return;

    const matchingBtn = categoryButtons.find(
      (btn) => btn.dataset.category.toLowerCase() === categoryParam.toLowerCase()
    );

    if (matchingBtn) {
      setActiveCategory(matchingBtn.dataset.category);
    }
  }

  function setActiveCategory(category) {
    state.selectedCategory = category;
    categoryButtons.forEach((btn) => {
      const isMatch = btn.dataset.category === category;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });
  }

  // Filter and Sort Pipeline
  function getFilteredAndSortedDestinations() {
    const query = state.searchQuery.trim().toLowerCase();

    const filtered = allDestinations.filter((dest) => {
      const matchesCategory =
        state.selectedCategory === "All" || dest.category === state.selectedCategory;

      const matchesSearch =
        query === "" ||
        dest.name.toLowerCase().includes(query) ||
        dest.region.toLowerCase().includes(query) ||
        dest.description.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });

    const sorted = [...filtered];
    if (state.sortBy === "price-asc") {
      sorted.sort((a, b) => a.pricePerNight - b.pricePerNight);
    } else if (state.sortBy === "price-desc") {
      sorted.sort((a, b) => b.pricePerNight - a.pricePerNight);
    } else if (state.sortBy === "rating-desc") {
      sorted.sort((a, b) => b.rating - a.rating);
    }

    return sorted;
  }

  // Render Cards
  function render() {
    const visibleList = getFilteredAndSortedDestinations();
    const favorites = getSavedFavorites();
    const hasActiveFilters =
      state.searchQuery.trim() !== "" ||
      state.selectedCategory !== "All" ||
      state.sortBy !== "featured";

    resetFiltersBtn.hidden = !hasActiveFilters;
    resultsCount.textContent = `Showing ${visibleList.length} of ${allDestinations.length} ${
      allDestinations.length === 1 ? "destination" : "destinations"
    }`;

    // Clear container first to prevent duplicate cards
    grid.innerHTML = "";

    if (visibleList.length === 0) {
      emptyStateSection.hidden = false;
      grid.hidden = true;
      return;
    }

    emptyStateSection.hidden = true;
    grid.hidden = false;

    visibleList.forEach((dest) => {
      const isFav = favorites.includes(dest.id);

      const article = document.createElement("article");
      article.className = "card destination-card";
      article.innerHTML = `
        <div class="card-media">
          <img src="${dest.coverImage}" alt="${dest.name} in ${dest.region}" loading="lazy" width="400" height="225" onerror="this.style.display='none'" />
          <span class="badge card-badge">${dest.category}</span>
          <button
            type="button"
            class="fav-icon-btn ${isFav ? "is-favorited" : ""}"
            data-id="${dest.id}"
            aria-label="${isFav ? "Remove" : "Save"} ${dest.name} ${isFav ? "from" : "to"} favorites"
            aria-pressed="${String(isFav)}"
            title="${isFav ? "Saved in Favorites" : "Save to Favorites"}"
          >
            ${isFav ? "♥" : "♡"}
          </button>
        </div>
        <div class="card-body">
          <div class="card-title-row">
            <h3>${dest.name}</h3>
            <span class="rating" aria-label="Rating ${dest.rating} out of 5">★ ${dest.rating.toFixed(1)}</span>
          </div>
          <p class="card-region">${dest.region}</p>
          <p class="card-desc">${dest.description}</p>
        </div>
        <div class="card-footer">
          <span class="price">From <strong>€${dest.pricePerNight}</strong> / night</span>
          <div class="card-actions">
            <a href="planner.html?add=${encodeURIComponent(dest.id)}" class="btn btn-outline btn-sm" title="Add directly to Trip Planner">+ Plan</a>
            <a href="destination.html?id=${encodeURIComponent(dest.id)}" class="btn btn-primary btn-sm">Details</a>
          </div>
        </div>
      `;

      const favBtn = article.querySelector(".fav-icon-btn");
      favBtn.addEventListener("click", () => {
        const nowFavorited = toggleFavorite(dest.id);
        favBtn.classList.toggle("is-favorited", nowFavorited);
        favBtn.setAttribute("aria-pressed", String(nowFavorited));
        favBtn.setAttribute(
          "aria-label",
          `${nowFavorited ? "Remove" : "Save"} ${dest.name} ${nowFavorited ? "from" : "to"} favorites`
        );
        favBtn.title = nowFavorited ? "Saved in Favorites" : "Save to Favorites";
        favBtn.textContent = nowFavorited ? "♥" : "♡";
      });

      grid.appendChild(article);
    });
  }

  function resetAllFilters() {
    state.searchQuery = "";
    state.sortBy = "featured";
    searchInput.value = "";
    sortSelect.value = "featured";
    setActiveCategory("All");
    render();
  }

  // Event Listeners
  searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    render();
  });

  sortSelect.addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    render();
  });

  categoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setActiveCategory(btn.dataset.category);
      render();
    });
  });

  resetFiltersBtn.addEventListener("click", resetAllFilters);
  emptyResetBtn.addEventListener("click", resetAllFilters);

  applyInitialCategoryFromURL();
  render();
});

function setupMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}