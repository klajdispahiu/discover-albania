/**
 * favorites.js — Saved Destinations controller for favorites.html
 * Reads and updates favorite destination IDs stored in localStorage.
 */
document.addEventListener("DOMContentLoaded", () => {
  setupMobileNav();

  const FAVORITES_KEY = "discoverAlbania_favorites_v1";
  const LEGACY_KEY = "discoverAlbania_favorites";
  const catalog = getDestinationsCatalog();

  const gridEl = document.getElementById("favorites-grid");
  const emptyStateEl = document.getElementById("favorites-empty-state");
  const countBadgeEl = document.getElementById("favorites-count-badge");
  const clearAllBtn = document.getElementById("clear-favorites-btn");

  function getFavoriteIds() {
    try {
      const raw = localStorage.getItem(FAVORITES_KEY) || localStorage.getItem(LEGACY_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.map((item) => (typeof item === "object" && item !== null ? String(item.id) : String(item)));
    } catch (err) {
      console.warn("Failed to read favorites from localStorage:", err);
      return [];
    }
  }

  function saveFavoriteIds(ids) {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
    } catch (err) {
      console.warn("Failed to save favorites to localStorage:", err);
    }
  }

  function removeFavorite(id) {
    const updated = getFavoriteIds().filter((favId) => favId !== String(id));
    saveFavoriteIds(updated);
    renderFavorites();
  }

  function renderFavorites() {
    const favoriteIds = getFavoriteIds();
    const savedDestinations = catalog.filter((dest) => favoriteIds.includes(String(dest.id)));

    countBadgeEl.textContent = `${savedDestinations.length} saved`;
    gridEl.innerHTML = "";

    if (savedDestinations.length === 0) {
      emptyStateEl.hidden = false;
      clearAllBtn.hidden = true;
      return;
    }

    emptyStateEl.hidden = true;
    clearAllBtn.hidden = false;

    savedDestinations.forEach((dest) => {
      const rate = Number(dest.nightlyRate ?? dest.pricePerNight ?? dest.price ?? 0);
      const imageSrc = dest.image || dest.imageUrl || "images/logo.svg";

      const card = document.createElement("article");
      card.className = "favorite-card";

      const media = document.createElement("div");
      media.className = "favorite-card-media";

      const img = document.createElement("img");
      img.src = imageSrc;
      img.alt = dest.name;
      img.loading = "lazy";

      const regionTag = document.createElement("span");
      regionTag.className = "favorite-region-tag";
      regionTag.textContent = dest.region || "Albania";

      media.appendChild(img);
      media.appendChild(regionTag);

      const body = document.createElement("div");
      body.className = "favorite-card-body";

      const title = document.createElement("h2");
      title.textContent = dest.name;

      const price = document.createElement("div");
      price.className = "favorite-price";
      price.textContent = `From €${rate.toFixed(2)} / night`;

      const desc = document.createElement("p");
      desc.className = "favorite-desc";
      desc.textContent = dest.description || "Explore this destination in Albania.";

      const actions = document.createElement("div");
      actions.className = "favorite-card-actions";

      const planLink = document.createElement("a");
      planLink.href = `planner.html?add=${encodeURIComponent(dest.id)}`;
      planLink.className = "btn btn-primary btn-sm";
      planLink.textContent = "Add to Planner";

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "btn btn-danger-outline btn-sm";
      removeBtn.textContent = "Remove";
      removeBtn.setAttribute("aria-label", `Remove ${dest.name} from favorites`);
      removeBtn.addEventListener("click", () => removeFavorite(dest.id));

      actions.appendChild(planLink);
      actions.appendChild(removeBtn);

      body.appendChild(title);
      body.appendChild(price);
      body.appendChild(desc);
      body.appendChild(actions);

      card.appendChild(media);
      card.appendChild(body);
      gridEl.appendChild(card);
    });
  }

  clearAllBtn.addEventListener("click", () => {
    saveFavoriteIds([]);
    renderFavorites();
  });

  renderFavorites();
});

function getDestinationsCatalog() {
  if (Array.isArray(window.DESTINATIONS)) return window.DESTINATIONS;
  if (typeof DESTINATIONS !== "undefined" && Array.isArray(DESTINATIONS)) return DESTINATIONS;
  return [];
}

function setupMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}