/**
 * TripManager — Core state, itinerary, and live budget calculation engine
 * for Discover Albania's Trip Planner.
 */
class TripManager {
  static STORAGE_KEY = "discoverAlbania_tripState_v1";

  constructor() {
    this.state = this.loadFromStorage() || this.getDefaultState();
  }

  getDefaultState() {
    const today = new Date();
    const arrival = new Date(today);
    arrival.setDate(today.getDate() + 14);

    const departure = new Date(arrival);
    departure.setDate(arrival.getDate() + 4);

    return {
      arrivalDate: this.formatDateInput(arrival),
      departureDate: this.formatDateInput(departure),
      travelers: 2,
      maxBudget: 1000,
      transportCost: 120,
      itinerary: [] // Array of { instanceId, destinationId, name, nightlyRate, selectedActivities: [{ id, name, price }] }
    };
  }

  formatDateInput(dateObj) {
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, "0");
    const day = String(dateObj.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  saveToStorage() {
    try {
      localStorage.setItem(TripManager.STORAGE_KEY, JSON.stringify(this.state));
    } catch (err) {
      console.warn("Unable to save trip state to localStorage:", err);
    }
  }

  loadFromStorage() {
    try {
      const raw = localStorage.getItem(TripManager.STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return null;

      return {
        ...this.getDefaultState(),
        ...parsed,
        itinerary: Array.isArray(parsed.itinerary) ? parsed.itinerary : []
      };
    } catch (err) {
      console.warn("Unable to load trip state from localStorage:", err);
      return null;
    }
  }

  updateSettings({ arrivalDate, departureDate, travelers, maxBudget, transportCost }) {
    if (arrivalDate !== undefined) this.state.arrivalDate = arrivalDate;
    if (departureDate !== undefined) this.state.departureDate = departureDate;
    if (travelers !== undefined) this.state.travelers = Math.max(1, parseInt(travelers, 10) || 1);
    if (maxBudget !== undefined) this.state.maxBudget = Math.max(0, parseFloat(maxBudget) || 0);
    if (transportCost !== undefined) this.state.transportCost = Math.max(0, parseFloat(transportCost) || 0);

    this.saveToStorage();
    return this.getSummary();
  }

  validateDates(arrivalDate = this.state.arrivalDate, departureDate = this.state.departureDate) {
    if (!arrivalDate || !departureDate) {
      return { valid: false, message: "Please select both an arrival and departure date." };
    }

    const start = new Date(`${arrivalDate}T00:00:00`);
    const end = new Date(`${departureDate}T00:00:00`);

    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      return { valid: false, message: "Please enter valid calendar dates." };
    }

    if (end <= start) {
      return { valid: false, message: "Departure date must be at least 1 day after your arrival date." };
    }

    return { valid: true, message: "" };
  }

  getNights() {
    const check = this.validateDates();
    if (!check.valid) return 0;

    const start = new Date(`${this.state.arrivalDate}T00:00:00`);
    const end = new Date(`${this.state.departureDate}T00:00:00`);
    const msPerDay = 1000 * 60 * 60 * 24;
    return Math.max(0, Math.round((end - start) / msPerDay));
  }

  addDestination(destination, selectedActivities = []) {
    if (!destination || !destination.id) {
      throw new Error("A valid destination is required.");
    }

    const nightlyRate = Number(
      destination.nightlyRate ?? destination.pricePerNight ?? destination.price ?? 0
    );

    const normalizedActivities = selectedActivities.map((act, idx) => ({
      id: act.id || `${destination.id}-act-${idx}`,
      name: act.name || act.title || "Activity",
      price: Math.max(0, Number(act.price ?? act.cost ?? 0))
    }));

    const item = {
      instanceId: `${destination.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      destinationId: destination.id,
      name: destination.name || destination.title || "Destination",
      region: destination.region || "",
      nightlyRate: Math.max(0, nightlyRate),
      selectedActivities: normalizedActivities
    };

    this.state.itinerary.push(item);
    this.saveToStorage();
    return item;
  }

  removeDestination(instanceId) {
    this.state.itinerary = this.state.itinerary.filter((item) => item.instanceId !== instanceId);
    this.saveToStorage();
    return this.getSummary();
  }

  resetTrip() {
    this.state = this.getDefaultState();
    this.saveToStorage();
    return this.getSummary();
  }

  getSummary() {
    const nights = this.getNights();
    const travelers = Math.max(1, Number(this.state.travelers) || 1);
    const maxBudget = Math.max(0, Number(this.state.maxBudget) || 0);
    const transportTotal = Math.max(0, Number(this.state.transportCost) || 0);

    // Accommodation: sum of each stop's nightlyRate * total trip nights
    const accommodationTotal = this.state.itinerary.reduce((sum, item) => {
      return sum + item.nightlyRate * nights;
    }, 0);

    // Activities: sum of selected activity prices * number of travelers
    const activitiesTotal = this.state.itinerary.reduce((sum, item) => {
      const stopActivitiesPerPerson = item.selectedActivities.reduce(
        (actSum, act) => actSum + act.price,
        0
      );
      return sum + stopActivitiesPerPerson * travelers;
    }, 0);

    const grandTotal = accommodationTotal + activitiesTotal + transportTotal;
    const remainingBudget = maxBudget - grandTotal;
    const isOverBudget = grandTotal > maxBudget;

    return {
      nights,
      travelers,
      maxBudget,
      accommodationTotal,
      activitiesTotal,
      transportTotal,
      grandTotal,
      remainingBudget,
      isOverBudget,
      itineraryCount: this.state.itinerary.length
    };
  }
}

window.TripManager = TripManager;