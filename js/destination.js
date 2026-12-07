/**
 * destination.js — Dynamic Destination Details page, interactive photo gallery,
 * Favorites persistence, and live stop cost estimator.
 */
document.addEventListener("DOMContentLoaded", () => {
  setupMobileNav();

  const FAVORITES_KEY = "discoverAlbania_favorites_v1";
  const allDestinations = Array.isArray(window.DESTINATIONS) ? window.DESTINATIONS : [];

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id");
  const destination = allDestinations.find((item) => item.id === requestedId);

  const notFoundSection = document.getElementById("destination-not-found");
  const detailView = document.getElementById("destination-detail-view");

  if (!destination) {
    notFoundSection.hidden = false;
    detailView.hidden = true;
    document.title = "Destination Not Found | Discover Albania";
    return;
  }

  // Favorites Storage Helpers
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

  function isDestinationFavorited(id) {
    return getSavedFavorites().includes(id);
  }

  function toggleFavorite(id) {
    try {
      const favorites = getSavedFavorites();
      const idx = favorites.indexOf(id);
      if (idx === -1) {
        favorites.push(id);
      } else {
        favorites.splice(idx, 1);
      }
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
      return idx === -1;
    } catch (err) {
      console.warn("Unable to save favorites to localStorage:", err);
      return false;
    }
  }

  // Populate Header & Overview Metadata
  document.title = `${destination.name} | Discover Albania`;
  document.getElementById("breadcrumb-current").textContent = destination.name;
  document.getElementById("dest-category").textContent = destination.category;
  document.getElementById("dest-rating").textContent = `★ ${destination.rating.toFixed(1)}`;
  document.getElementById("dest-title").textContent = destination.name;
  document.getElementById("dest-region").textContent = destination.region;
  document.getElementById("dest-description").textContent = destination.description;

  document.getElementById("highlight-category").textContent = destination.category;
  document.getElementById("highlight-rate").textContent = `€${destination.pricePerNight} / night`;
  document.getElementById("highlight-activities-count").textContent = `${destination.activities.length} available`;
  document.getElementById("sidebar-nightly-rate").textContent = `€${destination.pricePerNight}`;

  // Favorite Button Sync
  const favBtn = document.getElementById("detail-fav-btn");
  function syncFavButtonUI(saved) {
    favBtn.setAttribute("aria-pressed", String(saved));
    favBtn.classList.toggle("is-saved-btn", saved);
    favBtn.textContent = saved ? "♥ Saved in Favorites" : "♡ Save to Favorites";
  }

  syncFavButtonUI(isDestinationFavorited(destination.id));
  favBtn.addEventListener("click", () => {
    const nowSaved = toggleFavorite(destination.id);
    syncFavButtonUI(nowSaved);
  });

  // Interactive Photo Gallery
  const images =
    Array.isArray(destination.galleryImages) && destination.galleryImages.length > 0
      ? destination.galleryImages
      : [destination.coverImage];

  const activeImg = document.getElementById("gallery-active-img");
  const galleryCaption = document.getElementById("gallery-caption");
  const thumbsContainer = document.getElementById("gallery-thumbs");

  function selectGalleryImage(index) {
    const src = images[index];
    activeImg.style.display = "block";
    activeImg.src = src;
    activeImg.alt = `${destination.name} view ${index + 1}`;
    activeImg.onerror = () => {
      activeImg.style.display = "none";
    };

    galleryCaption.textContent = `${destination.name} • Photo ${index + 1} of ${images.length}`;

    const thumbButtons = thumbsContainer.querySelectorAll(".gallery-thumb-btn");
    thumbButtons.forEach((btn, i) => {
      const isSelected = i === index;
      btn.classList.toggle("is-selected", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });
  }

  thumbsContainer.innerHTML = "";
  images.forEach((imgSrc, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "gallery-thumb-btn";
    btn.setAttribute("aria-label", `View photo ${index + 1} of ${destination.name}`);
    btn.setAttribute("aria-pressed", index === 0 ? "true" : "false");
    btn.innerHTML = `<img src="${imgSrc}" alt="" loading="lazy" width="160" height="100" onerror="this.style.display='none'" />`;
    btn.addEventListener("click", () => selectGalleryImage(index));
    thumbsContainer.appendChild(btn);
  });

  selectGalleryImage(0);

  // Activities Checklist & Live Cost Estimator
  const activitiesContainer = document.getElementById("activities-checklist");
  const nightsInput = document.getElementById("est-nights");
  const travelersInput = document.getElementById("est-travelers");
  const stayLabel = document.getElementById("breakdown-stay-label");
  const stayCostEl = document.getElementById("breakdown-stay-cost");
  const actLabel = document.getElementById("breakdown-act-label");
  const actCostEl = document.getElementById("breakdown-act-cost");
  const totalCostEl = document.getElementById("breakdown-total-cost");
  const addToPlannerBtn = document.getElementById("add-to-planner-btn");

  const selectedActivityIds = new Set();

  if (destination.activities.length === 0) {
    activitiesContainer.innerHTML = `<p class="card-region">No paid activities listed for this stop.</p>`;
  } else {
    activitiesContainer.innerHTML = "";
    destination.activities.forEach((act) => {
      const label = document.createElement("label");
      label.className = "activity-item";
      label.innerHTML = `
        <span class="activity-left">
          <input type="checkbox" value="${act.id}" data-price="${act.price}" />
          <span class="activity-name">${act.name}</span>
        </span>
        <span class="activity-price">+ €${act.price} / person</span>
      `;

      const checkbox = label.querySelector("input");
      checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
          selectedActivityIds.add(act.id);
          label.classList.add("is-checked");
        } else {
          selectedActivityIds.delete(act.id);
          label.classList.remove("is-checked");
        }
        recalculateEstimate();
      });

      activitiesContainer.appendChild(label);
    });
  }

  function recalculateEstimate() {
    const nights = Math.max(1, Math.min(30, parseInt(nightsInput.value, 10) || 1));
    const travelers = Math.max(1, Math.min(20, parseInt(travelersInput.value, 10) || 1));

    const staySubtotal = destination.pricePerNight * nights;

    let perPersonActivityTotal = 0;
    destination.activities.forEach((act) => {
      if (selectedActivityIds.has(act.id)) {
        perPersonActivityTotal += act.price;
      }
    });
    const activitiesSubtotal = perPersonActivityTotal * travelers;
    const grandTotal = staySubtotal + activitiesSubtotal;

    stayLabel.textContent = `Accommodation (${nights} ${nights === 1 ? "night" : "nights"})`;
    stayCostEl.textContent = `€${staySubtotal.toLocaleString()}`;

    const count = selectedActivityIds.size;
    actLabel.textContent = `Activities (${count} selected × ${travelers} ${
      travelers === 1 ? "traveler" : "travelers"
    })`;
    actCostEl.textContent = `€${activitiesSubtotal.toLocaleString()}`;
    totalCostEl.textContent = `€${grandTotal.toLocaleString()}`;

    // Build Trip Planner URL with selected stop, nights, travelers, and activity IDs
    const plannerParams = new URLSearchParams();
    plannerParams.set("add", destination.id);
    plannerParams.set("nights", String(nights));
    plannerParams.set("travelers", String(travelers));
    if (selectedActivityIds.size > 0) {
      plannerParams.set("activities", Array.from(selectedActivityIds).join(","));
    }
    addToPlannerBtn.href = `planner.html?${plannerParams.toString()}`;
  }

  nightsInput.addEventListener("input", recalculateEstimate);
  travelersInput.addEventListener("input", recalculateEstimate);
  recalculateEstimate();

  // Related Destinations (same category first, then top rated)
  const relatedGrid = document.getElementById("related-destinations-grid");
  const sameCategory = allDestinations.filter(
    (d) => d.id !== destination.id && d.category === destination.category
  );
  const others = allDestinations.filter(
    (d) => d.id !== destination.id && d.category !== destination.category
  );
  const relatedList = [...sameCategory, ...others].slice(0, 3);

  relatedGrid.innerHTML = relatedList
    .map(
      (item) => `
      <article class="card destination-card">
        <div class="card-media">
          <img src="${item.coverImage}" alt="${item.name} in ${item.region}" loading="lazy" width="400" height="225" onerror="this.style.display='none'" />
          <span class="badge card-badge">${item.category}</span>
        </div>
        <div class="card-body">
          <div class="card-title-row">
            <h3>${item.name}</h3>
            <span class="rating">★ ${item.rating.toFixed(1)}</span>
          </div>
          <p class="card-region">${item.region}</p>
          <p class="card-desc">${item.description}</p>
        </div>
        <div class="card-footer">
          <span class="price">From <strong>€${item.pricePerNight}</strong> / night</span>
          <a href="destination.html?id=${encodeURIComponent(item.id)}" class="btn btn-primary btn-sm">View Details</a>
        </div>
      </article>
    `
    )
    .join("");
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