/**
 * planner.js — UI controller for planner.html
 * Connects TripManager state and budget calculations to the DOM.
 */
document.addEventListener("DOMContentLoaded", () => {
  setupMobileNav();

  const manager = new TripManager();
  const catalog = getDestinationsCatalog();

  // DOM Elements
  const arrivalInput = document.getElementById("arrival-date");
  const departureInput = document.getElementById("departure-date");
  const travelersInput = document.getElementById("travelers-count");
  const maxBudgetInput = document.getElementById("max-budget");
  const transportInput = document.getElementById("transport-cost");
  const resetBtn = document.getElementById("reset-trip-btn");

  const addDestinationForm = document.getElementById("add-destination-form");
  const destinationSelect = document.getElementById("destination-select");
  const activitiesFieldset = document.getElementById("activities-fieldset");
  const activitiesCheckboxList = document.getElementById("activities-checkbox-list");

  const itineraryList = document.getElementById("itinerary-items-list");
  const itineraryEmptyState = document.getElementById("itinerary-empty-state");
  const itineraryCountBadge = document.getElementById("itinerary-count-badge");

  const errorBanner = document.getElementById("planner-error-banner");
  const errorText = document.getElementById("planner-error-text");

  const overBudgetAlert = document.getElementById("over-budget-alert");
  const overBudgetMessage = document.getElementById("over-budget-message");
  const summaryNights = document.getElementById("summary-nights");
  const summaryTravelers = document.getElementById("summary-travelers");
  const summaryAccommodation = document.getElementById("summary-accommodation");
  const summaryActivities = document.getElementById("summary-activities");
  const summaryTransport = document.getElementById("summary-transport");
  const summaryGrandTotal = document.getElementById("summary-grand-total");
  const summaryRemaining = document.getElementById("summary-remaining");

  function populateDestinations() {
    destinationSelect.innerHTML = '<option value="">-- Select a destination --</option>';
    catalog.forEach((dest) => {
      const rate = Number(dest.nightlyRate ?? dest.pricePerNight ?? dest.price ?? 0);
      const option = document.createElement("option");
      option.value = dest.id;
      option.textContent = `${dest.name} (${dest.region || "Albania"}) — €${rate}/night`;
      destinationSelect.appendChild(option);
    });
  }

  function syncInputsFromState() {
    arrivalInput.value = manager.state.arrivalDate;
    departureInput.value = manager.state.departureDate;
    travelersInput.value = manager.state.travelers;
    maxBudgetInput.value = manager.state.maxBudget;
    transportInput.value = manager.state.transportCost;
  }

  function renderActivitiesForDestination(destinationId) {
    const dest = catalog.find((d) => String(d.id) === String(destinationId));
    const activities = dest && Array.isArray(dest.activities) ? dest.activities : [];

    activitiesCheckboxList.innerHTML = "";

    if (!dest || activities.length === 0) {
      activitiesFieldset.hidden = true;
      return;
    }

    activities.forEach((act, idx) => {
      const actId = act.id || `${dest.id}-act-${idx}`;
      const actName = act.name || act.title || "Activity";
      const actPrice = Number(act.price ?? act.cost ?? 0);

      const label = document.createElement("label");
      label.className = "checkbox-item";

      const left = document.createElement("span");
      left.className = "checkbox-item-left";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.name = "activity";
      checkbox.value = actId;
      checkbox.dataset.name = actName;
      checkbox.dataset.price = String(actPrice);

      const titleSpan = document.createElement("span");
      titleSpan.textContent = actName;

      left.appendChild(checkbox);
      left.appendChild(titleSpan);

      const priceSpan = document.createElement("span");
      priceSpan.className = "price-tag";
      priceSpan.textContent = `+€${actPrice.toFixed(2)} / person`;

      label.appendChild(left);
      label.appendChild(priceSpan);
      activitiesCheckboxList.appendChild(label);
    });

    activitiesFieldset.hidden = false;
  }

  function showError(msg) {
    errorText.textContent = msg;
    errorBanner.hidden = false;
  }

  function clearError() {
    errorText.textContent = "";
    errorBanner.hidden = true;
  }

  function renderItinerary() {
    const items = manager.state.itinerary;
    const nights = manager.getNights();
    const travelers = manager.state.travelers;

    itineraryCountBadge.textContent = `${items.length} ${items.length === 1 ? "stop" : "stops"}`;
    itineraryList.innerHTML = "";

    if (items.length === 0) {
      itineraryEmptyState.hidden = false;
      return;
    }

    itineraryEmptyState.hidden = true;

    items.forEach((item) => {
      const li = document.createElement("li");
      li.className = "itinerary-item";

      const infoDiv = document.createElement("div");
      infoDiv.className = "itinerary-item-info";

      const title = document.createElement("h3");
      title.textContent = item.name;

      const stayCost = item.nightlyRate * nights;
      const meta = document.createElement("p");
      meta.className = "itinerary-meta";
      meta.textContent = `€${item.nightlyRate.toFixed(2)}/night × ${nights} ${
        nights === 1 ? "night" : "nights"
      } = €${stayCost.toFixed(2)}`;

      infoDiv.appendChild(title);
      infoDiv.appendChild(meta);

      if (item.selectedActivities.length > 0) {
        const pills = document.createElement("div");
        pills.className = "activity-pills";
        item.selectedActivities.forEach((act) => {
          const pill = document.createElement("span");
          pill.className = "activity-pill";
          const actTotal = act.price * travelers;
          pill.textContent = `${act.name} (€${act.price} × ${travelers} = €${actTotal.toFixed(2)})`;
          pills.appendChild(pill);
        });
        infoDiv.appendChild(pills);
      }

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "btn btn-danger-outline btn-sm";
      removeBtn.textContent = "Remove";
      removeBtn.setAttribute("aria-label", `Remove ${item.name} from itinerary`);
      removeBtn.addEventListener("click", () => {
        manager.removeDestination(item.instanceId);
        renderAll();
      });

      li.appendChild(infoDiv);
      li.appendChild(removeBtn);
      itineraryList.appendChild(li);
    });
  }

  function renderSummary() {
    const summary = manager.getSummary();

    summaryNights.textContent = `${summary.nights} ${summary.nights === 1 ? "night" : "nights"}`;
    summaryTravelers.textContent = `${summary.travelers} ${
      summary.travelers === 1 ? "traveler" : "travelers"
    }`;
    summaryAccommodation.textContent = formatEuro(summary.accommodationTotal);
    summaryActivities.textContent = formatEuro(summary.activitiesTotal);
    summaryTransport.textContent = formatEuro(summary.transportTotal);
    summaryGrandTotal.textContent = formatEuro(summary.grandTotal);

    if (summary.isOverBudget) {
      const overBy = Math.abs(summary.remainingBudget);
      summaryRemaining.textContent = `-${formatEuro(overBy)} (over budget)`;
      summaryRemaining.classList.add("remaining-negative");
      overBudgetMessage.textContent = `Your estimated total (${formatEuro(
        summary.grandTotal
      )}) exceeds your target budget (${formatEuro(summary.maxBudget)}) by ${formatEuro(overBy)}.`;
      overBudgetAlert.hidden = false;
    } else {
      summaryRemaining.textContent = formatEuro(summary.remainingBudget);
      summaryRemaining.classList.remove("remaining-negative");
      overBudgetAlert.hidden = true;
    }
  }

  function renderAll() {
    renderItinerary();
    renderSummary();
  }

  function handleSettingsChange() {
    const dateValidation = manager.validateDates(arrivalInput.value, departureInput.value);
    if (!dateValidation.valid) {
      showError(dateValidation.message);
    } else {
      clearError();
    }

    manager.updateSettings({
      arrivalDate: arrivalInput.value,
      departureDate: departureInput.value,
      travelers: travelersInput.value,
      maxBudget: maxBudgetInput.value,
      transportCost: transportInput.value
    });

    renderAll();
  }

  [arrivalInput, departureInput, travelersInput, maxBudgetInput, transportInput].forEach((input) => {
    input.addEventListener("input", handleSettingsChange);
    input.addEventListener("change", handleSettingsChange);
  });

  destinationSelect.addEventListener("change", () => {
    clearError();
    renderActivitiesForDestination(destinationSelect.value);
  });

  addDestinationForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const dateCheck = manager.validateDates();
    if (!dateCheck.valid) {
      showError(dateCheck.message);
      return;
    }

    const selectedId = destinationSelect.value;
    if (!selectedId) {
      showError("Please select a destination from the dropdown before adding to your itinerary.");
      return;
    }

    const dest = catalog.find((d) => String(d.id) === String(selectedId));
    if (!dest) {
      showError("Selected destination could not be found.");
      return;
    }

    const checkedBoxes = Array.from(
      activitiesCheckboxList.querySelectorAll('input[type="checkbox"]:checked')
    );
    const selectedActivities = checkedBoxes.map((cb) => ({
      id: cb.value,
      name: cb.dataset.name,
      price: Number(cb.dataset.price || 0)
    }));

    clearError();
    manager.addDestination(dest, selectedActivities);

    destinationSelect.value = "";
    activitiesFieldset.hidden = true;
    activitiesCheckboxList.innerHTML = "";
    renderAll();
  });

  resetBtn.addEventListener("click", () => {
    clearError();
    manager.resetTrip();
    syncInputsFromState();
    destinationSelect.value = "";
    activitiesFieldset.hidden = true;
    renderAll();
  });

  // Support deep-link query params (?add=, ?nights=, ?travelers=, ?activities=)
  function handleIncomingQueryParams() {
    const params = new URLSearchParams(window.location.search);
    const addId = params.get("add");
    const nightsParam = parseInt(params.get("nights"), 10);
    const travelersParam = parseInt(params.get("travelers"), 10);
    const activitiesParam = params.get("activities");

    if (!addId && Number.isNaN(nightsParam) && Number.isNaN(travelersParam)) return;

    const updates = {};
    if (!Number.isNaN(travelersParam) && travelersParam >= 1) {
      updates.travelers = travelersParam;
    }
    if (!Number.isNaN(nightsParam) && nightsParam >= 1 && manager.state.arrivalDate) {
      const start = new Date(`${manager.state.arrivalDate}T00:00:00`);
      if (!Number.isNaN(start.getTime())) {
        const end = new Date(start);
        end.setDate(start.getDate() + nightsParam);
        updates.departureDate = manager.formatDateInput(end);
      }
    }
    if (Object.keys(updates).length > 0) {
      manager.updateSettings(updates);
      syncInputsFromState();
    }

    if (addId) {
      const dest = catalog.find((d) => String(d.id) === String(addId));
      if (dest) {
        let selectedActivities = [];
        if (activitiesParam && Array.isArray(dest.activities)) {
          const wantedIds = activitiesParam.split(",").map((s) => s.trim());
          selectedActivities = dest.activities
            .filter((act, idx) => wantedIds.includes(String(act.id || `${dest.id}-act-${idx}`)))
            .map((act, idx) => ({
              id: act.id || `${dest.id}-act-${idx}`,
              name: act.name || act.title || "Activity",
              price: Number(act.price ?? act.cost ?? 0)
            }));
        }
        manager.addDestination(dest, selectedActivities);
      }
    }

    window.history.replaceState({}, "", "planner.html");
  }

  populateDestinations();
  syncInputsFromState();
  handleIncomingQueryParams();
  renderAll();
});

function formatEuro(amount) {
  return `€${Number(amount || 0).toLocaleString("en-IE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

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