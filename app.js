// EcoPath Application Logic

/* ==========================================================================
   1. STATIC DATABASE CONFIGURATIONS
   ========================================================================== */

// Curated challenges array
const CHALLENGES = [
  {
    id: "led-bulbs",
    title: "Switch to LED Bulbs",
    desc: "Replace conventional incandescent bulbs with energy-efficient LEDs. They use 75% less energy and last 25 times longer.",
    savings: 0.15,
    difficulty: "easy",
    icon: "lightbulb"
  },
  {
    id: "unplug-devices",
    title: "Unplug Idle Devices",
    desc: "Electronics consume 'vampire power' even when turned off. Unplug chargers, TVs, and computers when not in use.",
    savings: 0.08,
    difficulty: "easy",
    icon: "power"
  },
  {
    id: "line-dry",
    title: "Line Dry Clothes",
    desc: "Hang your laundry to dry naturally instead of using a tumble dryer. Tumble dryers are major household energy hogs.",
    savings: 0.20,
    difficulty: "easy",
    icon: "wind"
  },
  {
    id: "meatless-mondays",
    title: "Meatless Mondays",
    desc: "Cut out meat just one day a week and transition to plant-based meals. Reduces agricultural demand dramatically.",
    savings: 0.25,
    difficulty: "easy",
    icon: "utensils"
  },
  {
    id: "reduce-thermostat",
    title: "Lower Thermostat 1°C",
    desc: "Turn down your heating by just 1 degree Celsius during winter (or up in summer). Saves significant heating bill energy.",
    savings: 0.25,
    difficulty: "medium",
    icon: "thermometer-snowflake"
  },
  {
    id: "carpool-transit",
    title: "Commute Car-Free 2 Days/Wk",
    desc: "Leave your car at home two days a week and walk, cycle, or take public transit for your daily work commute.",
    savings: 0.60,
    difficulty: "medium",
    icon: "train"
  },
  {
    id: "no-flights-year",
    title: "Fly Less: Local Vacations",
    desc: "Swap one medium/long haul flight for a local vacation reachable by train or eco-conscious travel alternatives.",
    savings: 0.80,
    difficulty: "medium",
    icon: "plane-takeoff"
  },
  {
    id: "renewables-grid",
    title: "Switch to Renewable Power",
    desc: "Sign up for a green power plan through your utility company or purchase carbon-offset energy certificates.",
    savings: 1.50,
    difficulty: "hard",
    icon: "sun"
  },
  {
    id: "buy-no-new-clothes",
    title: "Thrift & Second-Hand Clothes",
    desc: "Commit to purchasing only second-hand or thrift apparel for the next year. Combats fast-fashion manufacturing emissions.",
    savings: 0.15,
    difficulty: "easy",
    icon: "shirt"
  },
  {
    id: "repair-electronics",
    title: "Repair & Extend Electronics",
    desc: "Keep your smartphone or laptop for an extra 2 years instead of upgrading. Saves critical mineral refinement carbon.",
    savings: 0.12,
    difficulty: "medium",
    icon: "wrench"
  },
  {
    id: "go-fully-vegan",
    title: "Adopt a Fully Vegan Diet",
    desc: "Switch to a 100% plant-based diet. Eliminates livestock emissions, saving enormous land and water footprints.",
    savings: 1.20,
    difficulty: "hard",
    icon: "sprout"
  }
];

// Achievements / Badges Database
const BADGES = [
  {
    id: "explorer",
    title: "Eco-Explorer",
    desc: "Calculated your footprint for the first time.",
    icon: "compass",
    condition: "Has calculated initial footprint"
  },
  {
    id: "chef",
    title: "Green Chef",
    desc: "Keep dietary food footprint under 1.6 tonnes.",
    icon: "utensils-cross",
    condition: "Diet score <= 1.6 tonnes"
  },
  {
    id: "transit",
    title: "Transit Champion",
    desc: "Keep transportation footprint under 0.8 tonnes.",
    icon: "bike",
    condition: "Transport score <= 0.8 tonnes"
  },
  {
    id: "wizard",
    title: "Zero-Waste Wizard",
    desc: "Commit to full recycling and minimal electronics purchasing.",
    icon: "recycle",
    condition: "Shopping score <= 0.25 tonnes"
  },
  {
    id: "savior",
    title: "Carbon Crusader",
    desc: "Commit to reduction planner actions saving over 1.2 tonnes of CO2e.",
    icon: "shield-alert",
    condition: "Plan savings >= 1.2 tonnes"
  },
  {
    id: "halver",
    title: "Carbon Halver",
    desc: "Create a plan that cuts your carbon footprint by 50% or more.",
    icon: "flame-kindling",
    condition: "Plan reduction percent >= 50%"
  }
];

/* ==========================================================================
   2. APPLICATION STATE MANAGEMENT
   ========================================================================== */
const state = {
  currentStep: 1,
  theme: "dark",
  isCalculated: false,
  userInput: {
    hasCar: "yes",
    carDist: 12000,
    fuelType: "gasoline",
    publicDist: 3000,
    flightHours: 10,
    electricity: 350,
    heatingFuel: "gas",
    heatingUsage: 400,
    solarPanels: false,
    diet: "heavy-meat",
    foodWaste: "medium",
    localFood: 30,
    clothing: 15,
    electronics: 2,
    recycling: "partial"
  },
  emissions: {
    transport: 0,
    home: 0,
    diet: 0,
    shopping: 0,
    total: 0
  },
  activeChallenges: [], // challenge IDs
  unlockedBadges: [] // badge IDs
};

// Chart instances
let categoryChartInstance = null;
let comparisonChartInstance = null;

/* ==========================================================================
   3. INITIALIZATION & THEME ENGINE
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  loadStateFromLocalStorage();
  bindUIEvents();
  renderChallengesDeck();
  renderBadgesDeck();
  lucide.createIcons();
});

// Setup Dark/Light mode theme
function initTheme() {
  const savedTheme = localStorage.getItem("ecopath-theme");
  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    state.theme = "light";
  } else {
    document.body.classList.remove("light-theme");
    state.theme = "dark";
  }
}

function toggleTheme() {
  if (state.theme === "dark") {
    document.body.classList.add("light-theme");
    state.theme = "light";
    localStorage.setItem("ecopath-theme", "light");
  } else {
    document.body.classList.remove("light-theme");
    state.theme = "dark";
    localStorage.setItem("ecopath-theme", "dark");
  }
  // Update charts font colors if charts exist
  if (state.isCalculated) {
    updateChartsThemes();
  }
}

// Persist data in localStorage
function saveStateToLocalStorage() {
  localStorage.setItem("ecopath-state-calculated", state.isCalculated);
  localStorage.setItem("ecopath-state-inputs", JSON.stringify(state.userInput));
  localStorage.setItem("ecopath-state-emissions", JSON.stringify(state.emissions));
  localStorage.setItem("ecopath-state-challenges", JSON.stringify(state.activeChallenges));
  localStorage.setItem("ecopath-state-badges", JSON.stringify(state.unlockedBadges));
}

// Load data on startup
function loadStateFromLocalStorage() {
  const isCalcSaved = localStorage.getItem("ecopath-state-calculated");
  if (isCalcSaved === "true") {
    state.isCalculated = true;
    state.userInput = JSON.parse(localStorage.getItem("ecopath-state-inputs"));
    state.emissions = JSON.parse(localStorage.getItem("ecopath-state-emissions"));
    state.activeChallenges = JSON.parse(localStorage.getItem("ecopath-state-challenges")) || [];
    state.unlockedBadges = JSON.parse(localStorage.getItem("ecopath-state-badges")) || [];
    
    // Sync slider DOM elements with retrieved values
    syncFormInputsFromState();
    
    // Direct display dashboard
    transitionToScreen("dashboard-screen");
    document.getElementById("skip-to-dashboard-btn").classList.remove("hidden");
    
    // Calculate and trigger graphs
    updateDashboardUI();
    checkAllBadgeUnlocks();
  }
}

// Populates form controls to match loaded values
function syncFormInputsFromState() {
  // Transport
  setRadioValue("hasCar", state.userInput.hasCar);
  setInputValue("car-dist", state.userInput.carDist);
  setRadioValue("fuelType", state.userInput.fuelType);
  setInputValue("public-dist", state.userInput.publicDist);
  setInputValue("flight-hours", state.userInput.flightHours);
  
  // Home
  setInputValue("electricity", state.userInput.electricity);
  setRadioValue("heatingFuel", state.userInput.heatingFuel);
  setInputValue("heating-usage", state.userInput.heatingUsage);
  document.getElementById("solar-panels").checked = state.userInput.solarPanels;
  
  // Diet
  setRadioValue("diet", state.userInput.diet);
  setRadioValue("foodWaste", state.userInput.foodWaste);
  setInputValue("local-food", state.userInput.localFood);
  
  // Shopping
  setInputValue("clothing", state.userInput.clothing);
  setInputValue("electronics", state.userInput.electronics);
  setRadioValue("recycling", state.userInput.recycling);

  // Run dynamic input display rules (like showing/hiding car panel)
  toggleInputsConditionalDisplay();
  updateSliderValueLabels();
}

function setRadioValue(name, value) {
  const element = document.querySelector(`input[name="${name}"][value="${value}"]`);
  if (element) element.checked = true;
}

function setInputValue(id, value) {
  const element = document.getElementById(id);
  if (element) element.value = value;
}

/* ==========================================================================
   4. USER INTERACTION & BINDINGS
   ========================================================================== */
function bindUIEvents() {
  // Theme Toggle Button
  document.getElementById("theme-toggle").addEventListener("click", toggleTheme);

  // Hero Landing Buttons
  document.getElementById("start-calc-btn").addEventListener("click", () => {
    transitionToScreen("wizard-screen");
    state.currentStep = 1;
    updateWizardProgress();
  });
  
  document.getElementById("skip-to-dashboard-btn").addEventListener("click", () => {
    transitionToScreen("dashboard-screen");
  });

  // Recalculate Button
  document.getElementById("recalculate-btn").addEventListener("click", () => {
    transitionToScreen("wizard-screen");
    state.currentStep = 1;
    updateWizardProgress();
  });

  // Slider update event listeners
  const rangeInputs = document.querySelectorAll(".custom-slider");
  rangeInputs.forEach(input => {
    input.addEventListener("input", (e) => {
      document.getElementById(`${e.target.id}-val`).innerText = Number(e.target.value).toLocaleString();
      // Save changes to state dynamic input storage immediately
      state.userInput[e.target.name] = e.target.type === "range" ? Number(e.target.value) : e.target.value;
    });
  });

  // Radio inputs update state on changes
  const radioInputs = document.querySelectorAll('#footprint-form input[type="radio"]');
  radioInputs.forEach(radio => {
    radio.addEventListener("change", (e) => {
      state.userInput[e.target.name] = e.target.value;
      toggleInputsConditionalDisplay();
    });
  });

  // Checkbox inputs
  document.getElementById("solar-panels").addEventListener("change", (e) => {
    state.userInput.solarPanels = e.target.checked;
  });

  // Wizard Nav Buttons
  document.getElementById("next-step-btn").addEventListener("click", handleNextStep);
  document.getElementById("prev-step-btn").addEventListener("click", handlePrevStep);
  document.getElementById("footprint-form").addEventListener("submit", handleSubmitWizard);

  // Tab Panel Switching
  const tabItems = document.querySelectorAll(".tab-item");
  tabItems.forEach(tab => {
    tab.addEventListener("click", () => {
      // Toggle active states on buttons
      tabItems.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      // Show matching panel
      const targetTab = tab.dataset.tab;
      const panels = document.querySelectorAll(".tab-pane");
      panels.forEach(panel => {
        if (panel.id === `tab-${targetTab}`) {
          panel.classList.add("active");
        } else {
          panel.classList.remove("active");
        }
      });
    });
  });

  // Action plan filtration chips
  const filterChips = document.querySelectorAll(".filter-chip");
  filterChips.forEach(chip => {
    chip.addEventListener("click", () => {
      filterChips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      filterChallenges(chip.dataset.difficulty);
    });
  });
}

// Synchronizes the text element outputs alongside their sliders on load
function updateSliderValueLabels() {
  const sliders = [
    { id: "car-dist", labelId: "car-dist-val" },
    { id: "public-dist", labelId: "public-dist-val" },
    { id: "flight-hours", labelId: "flight-hours-val" },
    { id: "electricity", labelId: "electricity-val" },
    { id: "heating-usage", labelId: "heating-usage-val" },
    { id: "local-food", labelId: "local-food-val" },
    { id: "clothing", labelId: "clothing-val" },
    { id: "electronics", labelId: "electronics-val" }
  ];
  sliders.forEach(s => {
    const el = document.getElementById(s.id);
    const label = document.getElementById(s.labelId);
    if (el && label) {
      label.innerText = Number(el.value).toLocaleString();
    }
  });
}

// Handle inputs hiding based on toggles (e.g. no car -> hides distance/fuel type)
function toggleInputsConditionalDisplay() {
  const carWrapper = document.getElementById("car-inputs-wrapper");
  const hasCarVal = document.querySelector('input[name="hasCar"]:checked').value;
  if (hasCarVal === "no") {
    carWrapper.classList.add("hidden");
  } else {
    carWrapper.classList.remove("hidden");
  }

  const heatingWrapper = document.getElementById("heating-usage-wrapper");
  const heatingFuelVal = document.querySelector('input[name="heatingFuel"]:checked').value;
  if (heatingFuelVal === "none") {
    heatingWrapper.classList.add("hidden");
  } else {
    heatingWrapper.classList.remove("hidden");
  }
}

// Transitions main page panels
function transitionToScreen(screenId) {
  const screens = ["hero-screen", "wizard-screen", "dashboard-screen"];
  screens.forEach(id => {
    const el = document.getElementById(id);
    if (id === screenId) {
      el.classList.remove("hidden");
    } else {
      el.classList.add("hidden");
    }
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ==========================================================================
   5. WIZARD STEP NAVIGATION
   ========================================================================== */
function handleNextStep() {
  if (state.currentStep < 4) {
    state.currentStep++;
    updateWizardProgress();
  }
}

function handlePrevStep() {
  if (state.currentStep > 1) {
    state.currentStep--;
    updateWizardProgress();
  }
}

function updateWizardProgress() {
  // Show/Hide Panels
  const stepPanels = document.querySelectorAll(".wizard-step-panel");
  stepPanels.forEach(panel => {
    if (Number(panel.dataset.step) === state.currentStep) {
      panel.classList.add("active");
    } else {
      panel.classList.remove("active");
    }
  });

  // Update Indicator dots
  const dots = document.querySelectorAll(".step-dot");
  dots.forEach(dot => {
    const stepNum = Number(dot.dataset.step);
    dot.classList.remove("active", "completed");
    
    if (stepNum === state.currentStep) {
      dot.classList.add("active");
    } else if (stepNum < state.currentStep) {
      dot.classList.add("completed");
    }
  });

  // Fill line percentage
  const fillPercent = ((state.currentStep - 1) / 3) * 100;
  document.getElementById("wizard-progress-fill").style.width = `${fillPercent}%`;

  // Buttons Configuration
  const prevBtn = document.getElementById("prev-step-btn");
  const nextBtn = document.getElementById("next-step-btn");
  const submitBtn = document.getElementById("submit-calc-btn");

  if (state.currentStep === 1) {
    prevBtn.classList.add("disabled");
    prevBtn.setAttribute("disabled", "true");
  } else {
    prevBtn.classList.remove("disabled");
    prevBtn.removeAttribute("disabled");
  }

  if (state.currentStep === 4) {
    nextBtn.classList.add("hidden");
    submitBtn.classList.remove("hidden");
  } else {
    nextBtn.classList.remove("hidden");
    submitBtn.classList.add("hidden");
  }
}

function handleSubmitWizard(e) {
  e.preventDefault();
  
  // Parse inputs
  parseAllFormValues();

  // Run Calculations
  calculateFootprint();

  // Mark State
  state.isCalculated = true;

  // Unlocks first calculation badge
  unlockBadge("explorer");

  // Save State
  saveStateToLocalStorage();

  // UI Updates
  updateDashboardUI();
  checkAllBadgeUnlocks();

  // Transition to dashboard page
  transitionToScreen("dashboard-screen");
  document.getElementById("skip-to-dashboard-btn").classList.remove("hidden");
}

function parseAllFormValues() {
  // Transport
  state.userInput.hasCar = document.querySelector('input[name="hasCar"]:checked').value;
  state.userInput.carDist = Number(document.getElementById("car-dist").value);
  state.userInput.fuelType = document.querySelector('input[name="fuelType"]:checked').value;
  state.userInput.publicDist = Number(document.getElementById("public-dist").value);
  state.userInput.flightHours = Number(document.getElementById("flight-hours").value);

  // Home
  state.userInput.electricity = Number(document.getElementById("electricity").value);
  state.userInput.heatingFuel = document.querySelector('input[name="heatingFuel"]:checked').value;
  state.userInput.heatingUsage = Number(document.getElementById("heating-usage").value);
  state.userInput.solarPanels = document.getElementById("solar-panels").checked;

  // Diet
  state.userInput.diet = document.querySelector('input[name="diet"]:checked').value;
  state.userInput.foodWaste = document.querySelector('input[name="foodWaste"]:checked').value;
  state.userInput.localFood = Number(document.getElementById("local-food").value);

  // Shopping
  state.userInput.clothing = Number(document.getElementById("clothing").value);
  state.userInput.electronics = Number(document.getElementById("electronics").value);
  state.userInput.recycling = document.querySelector('input[name="recycling"]:checked').value;
}

/* ==========================================================================
   6. CALCULATOR & EMISSIONS FORMULAS
   ========================================================================== */
function calculateFootprint() {
  // 1. TRANSPORT CALCULATION
  let transportEmissions = 0;
  if (state.userInput.hasCar === "yes") {
    let fuelFactor = 0.18; // Default Gasoline (Petrol) kg CO2/km
    if (state.userInput.fuelType === "diesel") fuelFactor = 0.17;
    else if (state.userInput.fuelType === "hybrid") fuelFactor = 0.08;
    else if (state.userInput.fuelType === "electric") fuelFactor = 0.03;
    
    transportEmissions += (state.userInput.carDist * fuelFactor) / 1000;
  }
  // Public Transit
  transportEmissions += (state.userInput.publicDist * 0.04) / 1000;
  // Flights
  transportEmissions += (state.userInput.flightHours * 0.12);

  // 2. HOME ENERGY CALCULATION
  let homeEmissions = 0;
  // Electricity: Monthly to annual, 0.40 kg CO2 per kWh
  homeEmissions += (state.userInput.electricity * 12 * 0.40) / 1000;
  // Heating
  if (state.userInput.heatingFuel !== "none") {
    let heatingFactor = 0.20; // Default natural gas
    if (state.userInput.heatingFuel === "oil") heatingFactor = 0.25;
    else if (state.userInput.heatingFuel === "electricity") heatingFactor = 0.10; // assuming standard heating factor/heat pump offset
    
    homeEmissions += (state.userInput.heatingUsage * 12 * heatingFactor) / 1000;
  }
  // Solar Panel offset
  if (state.userInput.solarPanels) {
    homeEmissions = Math.max(0, homeEmissions - 1.2); // Saves 1.2 tonnes per year
  }

  // 3. DIET & FOOD CALCULATION
  let dietEmissions = 0;
  // Diet baseline emissions factor
  const dietFactors = {
    "heavy-meat": 3.3,
    "medium-meat": 2.5,
    "low-meat": 1.7,
    "vegetarian": 1.5,
    "vegan": 1.1
  };
  dietEmissions += dietFactors[state.userInput.diet] || 2.5;
  // Local sourcing reduction (saves up to 10% of diet emissions if 100% local)
  const localReduction = (state.userInput.localFood / 100) * 0.2;
  dietEmissions = Math.max(0.5, dietEmissions - localReduction);
  // Waste additions
  const wasteFactors = {
    "high": 0.3,
    "medium": 0.1,
    "low": 0
  };
  dietEmissions += wasteFactors[state.userInput.foodWaste] || 0.1;

  // 4. SHOPPING & WASTE CALCULATION
  let shoppingEmissions = 0;
  // Clothing
  shoppingEmissions += (state.userInput.clothing * 0.010); // 10kg CO2 per clothing item
  // Electronics
  shoppingEmissions += (state.userInput.electronics * 0.100); // 100kg CO2 per phone/laptop
  // Recycling offset
  const recyclingOffsets = {
    "none": 0,
    "partial": 0.10,
    "full": 0.30
  };
  shoppingEmissions = Math.max(0.1, shoppingEmissions - (recyclingOffsets[state.userInput.recycling] || 0.1));

  // 5. SUMMARIZE TOTALS
  state.emissions.transport = Number(transportEmissions.toFixed(2));
  state.emissions.home = Number(homeEmissions.toFixed(2));
  state.emissions.diet = Number(dietEmissions.toFixed(2));
  state.emissions.shopping = Number(shoppingEmissions.toFixed(2));
  
  const total = transportEmissions + homeEmissions + dietEmissions + shoppingEmissions;
  state.emissions.total = Number(total.toFixed(2));
}

/* ==========================================================================
   7. DASHBOARD UI UPDATES
   ========================================================================== */
function updateDashboardUI() {
  // Update Numeric Stats
  document.getElementById("overview-tonnes-val").innerText = state.emissions.total.toFixed(2);
  
  // Rating Rating Metric calculation
  let rating = "High Impact";
  let badgeClass = "badge-danger";
  
  if (state.emissions.total <= 3.0) {
    rating = "Eco-Hero";
    badgeClass = "badge-low";
  } else if (state.emissions.total <= 6.5) {
    rating = "Eco-Conscious";
    badgeClass = "badge-medium";
  } else if (state.emissions.total <= 12.0) {
    rating = "Developing Green";
    badgeClass = "badge-warning";
  }
  
  document.getElementById("user-score-rating").innerText = rating;
  
  const ratingBadge = document.getElementById("rating-badge");
  ratingBadge.innerText = rating;
  ratingBadge.className = `badge ${badgeClass}`;

  // Recalculate radial circular gauge offset
  const maxBenchmark = 20.0; // Max visual range of the meter
  const fillRatio = Math.min(1.0, state.emissions.total / maxBenchmark);
  const strokeDashArray = 264; // 2 * PI * r (42)
  const offset = strokeDashArray * (1 - fillRatio);
  const gaugeFillBar = document.getElementById("emissions-gauge-bar");
  
  // Set stroke color matching emission intensity
  let strokeColor = "#10b981"; // Green
  if (state.emissions.total > 12.0) strokeColor = "#ef4444"; // Red
  else if (state.emissions.total > 6.5) strokeColor = "#f59e0b"; // Yellow
  else if (state.emissions.total > 3.0) strokeColor = "#3b82f6"; // Blue
  
  gaugeFillBar.style.stroke = strokeColor;
  gaugeFillBar.style.strokeDashoffset = offset;

  // Render Charts
  renderCharts();

  // Render Action impact planner
  updateActionPlannerStats();

  // Render insights content
  updateInsightsPane();
}

/* ==========================================================================
   8. CHARTJS INTEGRATION (DOUHGNUT & BAR GRAPH)
   ========================================================================== */
function renderCharts() {
  const isLight = state.theme === "light";
  const labelColor = isLight ? "#4b5563" : "#9ca3af";
  const gridColor = isLight ? "rgba(0, 0, 0, 0.06)" : "rgba(255, 255, 255, 0.06)";

  // A. Category Doughnut Chart
  const categoryCanvas = document.getElementById("categoryChart");
  if (!categoryCanvas) return;
  const catCtx = categoryCanvas.getContext("2d");

  // Create segments color gradients
  const gTransport = catCtx.createLinearGradient(0, 0, 0, 200);
  gTransport.addColorStop(0, "#3b82f6");
  gTransport.addColorStop(1, "#1d4ed8");

  const gHome = catCtx.createLinearGradient(0, 0, 0, 200);
  gHome.addColorStop(0, "#f59e0b");
  gHome.addColorStop(1, "#d97706");

  const gDiet = catCtx.createLinearGradient(0, 0, 0, 200);
  gDiet.addColorStop(0, "#ec4899");
  gDiet.addColorStop(1, "#be185d");

  const gShopping = catCtx.createLinearGradient(0, 0, 0, 200);
  gShopping.addColorStop(0, "#14b8a6");
  gShopping.addColorStop(1, "#0f766e");

  const categoryData = {
    labels: ["Transport", "Home Energy", "Diet & Food", "Shopping"],
    datasets: [{
      data: [
        state.emissions.transport,
        state.emissions.home,
        state.emissions.diet,
        state.emissions.shopping
      ],
      backgroundColor: [gTransport, gHome, gDiet, gShopping],
      borderWidth: 0,
      hoverOffset: 12
    }]
  };

  if (categoryChartInstance) {
    categoryChartInstance.destroy();
  }

  categoryChartInstance = new Chart(catCtx, {
    type: 'doughnut',
    data: categoryData,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'right',
          labels: {
            color: labelColor,
            font: { family: 'Inter', size: 12, weight: '600' },
            padding: 16
          }
        },
        tooltip: {
          backgroundColor: isLight ? "rgba(255, 255, 255, 0.95)" : "rgba(11, 15, 25, 0.95)",
          titleColor: isLight ? "#111827" : "#fff",
          bodyColor: isLight ? "#374151" : "#d1d5db",
          borderColor: isLight ? "rgba(0, 0, 0, 0.08)" : "rgba(255, 255, 255, 0.08)",
          borderWidth: 1,
          padding: 12,
          callbacks: {
            label: function(context) {
              const val = context.raw || 0;
              const pct = ((val / state.emissions.total) * 100).toFixed(0);
              return ` ${context.label}: ${val.toFixed(2)} t (${pct}%)`;
            }
          }
        }
      },
      cutout: '68%'
    }
  });

  // B. Benchmark Comparison Bar Chart
  const comparisonCanvas = document.getElementById("comparisonChart");
  if (!comparisonCanvas) return;
  const compCtx = comparisonCanvas.getContext("2d");

  // Determine user bar gradient styling based on how they compare
  const gUser = compCtx.createLinearGradient(0, 0, 0, 200);
  if (state.emissions.total <= 4.8) {
    gUser.addColorStop(0, "#10b981");
    gUser.addColorStop(1, "#059669");
  } else if (state.emissions.total <= 12.0) {
    gUser.addColorStop(0, "#3b82f6");
    gUser.addColorStop(1, "#2563eb");
  } else {
    gUser.addColorStop(0, "#ef4444");
    gUser.addColorStop(1, "#dc2626");
  }

  const comparisonData = {
    labels: ["You", "Paris Target", "Global Avg", "US Avg"],
    datasets: [{
      label: 'Annual Footprint (Tonnes CO2e)',
      data: [state.emissions.total, 2.0, 4.8, 16.0],
      backgroundColor: [
        gUser,
        "rgba(16, 185, 129, 0.35)", // Paris Target
        "rgba(59, 130, 246, 0.25)", // Global Avg
        "rgba(239, 68, 68, 0.25)"  // US Avg
      ],
      borderRadius: 8,
      borderWidth: 0,
      barThickness: 28
    }]
  };

  if (comparisonChartInstance) {
    comparisonChartInstance.destroy();
  }

  comparisonChartInstance = new Chart(compCtx, {
    type: 'bar',
    data: comparisonData,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            color: labelColor,
            font: { family: 'Outfit', size: 12, weight: '600' }
          }
        },
        y: {
          grid: { color: gridColor },
          ticks: {
            color: labelColor,
            font: { family: 'Inter', size: 11 }
          }
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: isLight ? "rgba(255, 255, 255, 0.95)" : "rgba(11, 15, 25, 0.95)",
          titleColor: isLight ? "#111827" : "#fff",
          bodyColor: isLight ? "#374151" : "#d1d5db",
          borderColor: isLight ? "rgba(0, 0, 0, 0.08)" : "rgba(255, 255, 255, 0.08)",
          borderWidth: 1,
          padding: 12,
          callbacks: {
            label: function(context) {
              return ` ${context.raw.toFixed(2)} tonnes CO₂e`;
            }
          }
        }
      }
    }
  });
}

function updateChartsThemes() {
  renderCharts();
}

/* ==========================================================================
   9. CHALLENGES & ACTION PLANNER
   ========================================================================== */
function renderChallengesDeck() {
  const container = document.getElementById("challenges-deck-container");
  if (!container) return;

  container.innerHTML = "";

  CHALLENGES.forEach(c => {
    // Generate class styling representing effort
    const effortTheme = c.difficulty === "easy" ? "easy-theme" : c.difficulty === "medium" ? "medium-theme" : "hard-theme";
    const isChecked = state.activeChallenges.includes(c.id);

    const card = document.createElement("div");
    card.className = `glass-panel challenge-card ${effortTheme} ${isChecked ? 'selected' : ''}`;
    card.dataset.id = c.id;
    card.dataset.difficulty = c.difficulty;

    card.innerHTML = `
      <div class="challenge-top">
        <div class="challenge-icon-box">
          <i data-lucide="${c.icon}"></i>
        </div>
        <div class="btn-checkbox">
          <i data-lucide="check"></i>
        </div>
      </div>
      <div>
        <h3>${c.title}</h3>
        <p>${c.desc}</p>
      </div>
      <div class="challenge-meta">
        <span class="savings">
          <i data-lucide="arrow-down-to-line"></i>
          -${c.savings.toFixed(2)} t CO₂e/yr
        </span>
        <span class="difficulty-badge">${c.difficulty}</span>
      </div>
    `;

    card.addEventListener("click", () => toggleChallengeSelection(c.id));
    container.appendChild(card);
  });
}

function toggleChallengeSelection(challengeId) {
  const index = state.activeChallenges.indexOf(challengeId);
  if (index === -1) {
    state.activeChallenges.push(challengeId);
  } else {
    state.activeChallenges.splice(index, 1);
  }

  // Update localStorage
  saveStateToLocalStorage();

  // Re-render challenges UI selection styles
  const cardElements = document.querySelectorAll(".challenge-card");
  cardElements.forEach(card => {
    if (card.dataset.id === challengeId) {
      if (state.activeChallenges.includes(challengeId)) {
        card.classList.add("selected");
      } else {
        card.classList.remove("selected");
      }
    }
  });

  // Recalculate impact numbers
  updateActionPlannerStats();
  checkAllBadgeUnlocks();
  updateOverviewGaugeOverlay();
}

function filterChallenges(difficulty) {
  const cards = document.querySelectorAll(".challenge-card");
  cards.forEach(card => {
    if (difficulty === "all" || card.dataset.difficulty === difficulty) {
      card.classList.remove("hidden");
    } else {
      card.classList.add("hidden");
    }
  });
}

// Recalculate savings of plan
function updateActionPlannerStats() {
  let totalSaved = 0;
  state.activeChallenges.forEach(id => {
    const item = CHALLENGES.find(c => c.id === id);
    if (item) totalSaved += item.savings;
  });

  const percentReduced = state.emissions.total > 0 ? (totalSaved / state.emissions.total) * 100 : 0;
  const projectedFootprint = Math.max(0.2, state.emissions.total - totalSaved);

  // Update planner panel UI variables
  document.getElementById("planner-saved-val").innerText = totalSaved.toFixed(2);
  document.getElementById("planner-percent-val").innerText = `${percentReduced.toFixed(0)}%`;
  document.getElementById("planner-projected-val").innerText = projectedFootprint.toFixed(2);

  // Update active pill indicator
  document.getElementById("challenges-active-count").innerText = state.activeChallenges.length;

  // Update Overview Panel widgets
  document.getElementById("overview-savings-val").innerText = totalSaved.toFixed(2);
  document.getElementById("projected-footprint-val").innerText = projectedFootprint.toFixed(2);

  const fillIndicator = document.getElementById("savings-progress-fill");
  const savingsPercentText = document.getElementById("savings-percent-text");
  
  fillIndicator.style.width = `${Math.min(100, percentReduced)}%`;
  savingsPercentText.innerText = `${percentReduced.toFixed(0)}% reduction`;
}

// Simple gauge helper for quick inline savings update
function updateOverviewGaugeOverlay() {
  // Simple callback updates metric cards directly on selection
  let totalSaved = 0;
  state.activeChallenges.forEach(id => {
    const item = CHALLENGES.find(c => c.id === id);
    if (item) totalSaved += item.savings;
  });
  const percentReduced = state.emissions.total > 0 ? (totalSaved / state.emissions.total) * 100 : 0;
  const projectedFootprint = Math.max(0.2, state.emissions.total - totalSaved);
  document.getElementById("overview-savings-val").innerText = totalSaved.toFixed(2);
  document.getElementById("projected-footprint-val").innerText = projectedFootprint.toFixed(2);
}

/* ==========================================================================
   10. INSIGHTS & FOCUS PANEL
   ========================================================================== */
function updateInsightsPane() {
  // Find highest category
  const categories = [
    { name: "Transport", score: state.emissions.transport, icon: "car", desc: "Your transportation habits make up the largest fraction of your carbon output. Prioritizing electric transport, public transit, biking, or reducing flights will unlock the fastest reductions." },
    { name: "Home Energy", score: state.emissions.home, icon: "home", desc: "Heating and electrical usage at home dominate your carbon emissions. You can make an immense difference by sealing windows, using smart thermostats, line-drying clothes, or installing solar panels." },
    { name: "Diet & Food", score: state.emissions.diet, icon: "utensils", desc: "Agriculture and global shipping logistics compose a large portion of your footprint. Committing to low-meat or plant-based days and avoiding food waste are the highest impact choices here." },
    { name: "Shopping", score: state.emissions.shopping, icon: "shopping-bag", desc: "Retail manufacturing and electronics processing create large upstream carbon outputs. Extending the life of your appliances, switching to second-hand clothing, and fully recycling helps trim this down." }
  ];

  categories.sort((a, b) => b.score - a.score);
  const primaryFocus = categories[0];

  // Update Focus Banner Title & Icon
  document.getElementById("focus-area-title").innerText = `${primaryFocus.name} Emissions`;
  document.getElementById("focus-area-desc").innerText = primaryFocus.desc;
  
  const iconBox = document.getElementById("focus-banner-icon-container");
  iconBox.innerHTML = `<i data-lucide="${primaryFocus.icon}"></i>`;

  // Inject tailored details suggestions accordions
  const accordionContainer = document.getElementById("tailored-suggestions-accordion");
  if (!accordionContainer) return;

  accordionContainer.innerHTML = "";

  // Set detailed recommendations array
  const suggestions = [
    {
      category: "Transport",
      title: "Optimize Your Commutes",
      desc: "For car drives, keeping tires inflated saves 3% of fuel. Swap solo drives for carpooling, bike for short trips under 5km, or look into electric/hybrid models when replacing your vehicle."
    },
    {
      category: "Home Energy",
      title: "Maximize Home Appliance Efficiency",
      desc: "Washing laundry at 30°C instead of 40°C saves 40% of electricity per load. Lowering refrigerator cooling slightly and using high efficiency smart power strips limits silent phantom power leaks."
    },
    {
      category: "Diet & Food",
      title: "Adopt Low Carbon Meal Preparation",
      desc: "Livestock agriculture accounts for 14% of global greenhouse gases. Transitioning even partially away from beef/lamb towards poultry or beans slices meal footprints up to 80% per meal."
    },
    {
      category: "Shopping",
      title: "Embrace Circular Buying Habits",
      desc: "Fast fashion yields 10% of global emissions. Renting clothes for formal events, choosing robust repairs over immediate replacements, and selling discarded items online extends the lifespans of goods."
    }
  ];

  suggestions.forEach((item, idx) => {
    const isMatch = item.category === primaryFocus.name;
    const accordionItem = document.createElement("div");
    accordionItem.className = `accordion-item ${isMatch ? 'active' : ''}`;

    accordionItem.innerHTML = `
      <div class="accordion-header">
        <span>${item.title}</span>
        <i data-lucide="chevron-down" class="accordion-icon"></i>
      </div>
      <div class="accordion-content" style="${isMatch ? 'max-height: 150px; margin-top: 12px;' : ''}">
        <p>${item.desc}</p>
      </div>
    `;

    accordionItem.querySelector(".accordion-header").addEventListener("click", () => {
      // Toggle active accordion panel
      const isActive = accordionItem.classList.contains("active");
      
      // Close other accordions
      document.querySelectorAll(".accordion-item").forEach(el => {
        el.classList.remove("active");
        el.querySelector(".accordion-content").style.max-height = "0px";
        el.querySelector(".accordion-content").style.marginTop = "0px";
      });

      if (!isActive) {
        accordionItem.classList.add("active");
        const content = accordionItem.querySelector(".accordion-content");
        content.style.max-height = "150px";
        content.style.marginTop = "12px";
      }
    });

    accordionContainer.appendChild(accordionItem);
  });

  lucide.createIcons();
}

/* ==========================================================================
   11. BADGE ACHIEVEMENT SYSTEM
   ========================================================================== */
function renderBadgesDeck() {
  const container = document.getElementById("badges-container");
  if (!container) return;

  container.innerHTML = "";

  BADGES.forEach(badge => {
    const isUnlocked = state.unlockedBadges.includes(badge.id);
    const item = document.createElement("div");
    item.className = `glass-panel badge-item ${isUnlocked ? 'unlocked' : ''}`;
    item.setAttribute("data-badge", badge.id);

    item.innerHTML = `
      <div class="badge-graphic">
        <i data-lucide="${badge.icon}"></i>
        <div class="badge-lock-indicator">
          <i data-lucide="${isUnlocked ? 'check' : 'lock'}"></i>
        </div>
      </div>
      <h3>${badge.title}</h3>
      <p>${badge.desc}</p>
    `;

    container.appendChild(item);
  });

  // Update header count
  document.getElementById("badge-count").innerText = state.unlockedBadges.length;
}

function unlockBadge(badgeId) {
  if (!state.unlockedBadges.includes(badgeId)) {
    state.unlockedBadges.push(badgeId);
    saveStateToLocalStorage();
    
    // Refresh GUI list
    renderBadgesDeck();
    lucide.createIcons();
  }
}

function checkAllBadgeUnlocks() {
  if (!state.isCalculated) return;

  // Badge 1: Calculator completed (Eco-Explorer)
  unlockBadge("explorer");

  // Badge 2: Green Chef (Diet <= 1.6 tonnes)
  if (state.emissions.diet <= 1.6) {
    unlockBadge("chef");
  }

  // Badge 3: Transit Champion (Transport <= 0.8 tonnes)
  if (state.emissions.transport <= 0.8) {
    unlockBadge("transit");
  }

  // Badge 4: Zero-Waste Wizard (Shopping <= 0.25 tonnes)
  if (state.emissions.shopping <= 0.25) {
    unlockBadge("wizard");
  }

  // Calculate Planner values for conditions
  let totalSaved = 0;
  state.activeChallenges.forEach(id => {
    const item = CHALLENGES.find(c => c.id === id);
    if (item) totalSaved += item.savings;
  });
  const percentSaved = state.emissions.total > 0 ? (totalSaved / state.emissions.total) * 100 : 0;

  // Badge 5: Carbon Crusader (Savings >= 1.2 tonnes)
  if (totalSaved >= 1.2) {
    unlockBadge("savior");
  }

  // Badge 6: Carbon Halver (Cut carbon footprint by 50% or more)
  if (percentSaved >= 50) {
    unlockBadge("halver");
  }
}
