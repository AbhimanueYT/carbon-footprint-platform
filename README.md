# EcoPath | Carbon Footprint Tracker & Reduction Planner

EcoPath is a premium, interactive, and gamified web application designed to help individuals calculate, understand, and reduce their carbon footprint. Featuring glassmorphism aesthetics, responsive layouts, interactive charts, and real-time habit planning, EcoPath empowers people to make actionable commitments towards sustainability.

---

## 🌟 Key Features

1. **Interactive Form Wizard**:
   - **Transport**: Calculate emissions from cars (gasoline, diesel, hybrid, EV), public transit, and flights.
   - **Home**: Track electricity usage, heating source efficiency, and deductions for home solar panels.
   - **Diet & Food**: Weigh agricultural emissions of meat-based vs. vegan/vegetarian diets and account for local food sourcing and waste habits.
   - **Shopping & Waste**: Measure emissions from purchasing apparel/electronics alongside committed recycling offsets.
2. **Dynamic Dashboard & Visualizations**:
   - **Circular Gauge**: Responsive dashboard showing carbon intensity rating.
   - **Emissions Breakdown (Doughnut Chart)**: Visual breakdown of emissions across Transport, Home, Diet, and Shopping via a customized Chart.js interface.
   - **Benchmark Comparison (Bar Chart)**: Compares your footprint directly against global average indicators, national averages, and the Paris Climate Agreement Target (2.0t).
3. **Habits & Reduction Planner**:
   - Filterable, actionable eco-challenges (Easy, Medium, Hard).
   - Real-time **Impact Savings Tracker** that dynamically adjusts your projected emissions as you select habits.
4. **Tailored Insights & Advice**:
   - Instantly identifies your highest emissions source and generates priority focus advice and suggestions.
5. **Gamified Achievement System**:
   - Unlock badges (e.g., "Eco-Explorer", "Green Chef", "Zero-Waste Wizard", "Carbon Halver") stored locally to track your eco-journey.
6. **Premium UI/UX Design**:
   - Obsidian dark theme with glowing backdrop particles, premium typography (Outfit & Inter), glassmorphism styling, and a seamless light/dark mode engine.
   - LocalStorage persistence to save carbon scores, planner inputs, and achievements.

---

## 🧮 Emission Calculation Formulas

EcoPath uses carbon coefficients derived from standard environmental research databases (GHG Protocol, EPA, DEFRA):

### 1. Transportation ($E_{trans}$)
$$E_{trans} = \left(\frac{D_{car} \times F_{type}}{1000}\right) + \left(\frac{D_{public} \times 0.04}{1000}\right) + (H_{flights} \times 0.12)$$
*   $D_{car}$: Annual car distance (km)
*   $F_{type}$: Engine factor (Gasoline: `0.18`, Diesel: `0.17`, Hybrid: `0.08`, EV: `0.03` kg $CO_2$/km)
*   $D_{public}$: Transit distance (km)
*   $H_{flights}$: Flying hours ($120$ kg $CO_2$ per hour)

### 2. Home Energy ($E_{home}$)
$$E_{home} = \left(\frac{C_{electricity} \times 12 \times 0.40}{1000}\right) + \left(\frac{C_{heating} \times 12 \times F_{heating}}{1000}\right) - (P_{solar} \times 1.2)$$
*   $C_{electricity}$: Monthly electricity (kWh)
*   $C_{heating}$: Monthly heating (kWh)
*   $F_{heating}$: Fuel factor (Gas: `0.20`, Heating Oil: `0.25`, Electricity: `0.10`)
*   $P_{solar}$: Solar panel factor (Saves $1.2$ tonnes/year if active)

### 3. Diet & Food ($E_{diet}$)
$$E_{diet} = F_{diet} + F_{waste} - R_{local}$$
*   $F_{diet}$: Diet base (Heavy Meat: `3.3`, Average: `2.5`, Pescatarian: `1.7`, Vegetarian: `1.5`, Vegan: `1.1` tonnes/year)
*   $F_{waste}$: Food waste factor (High: `0.3`, Medium: `0.1`, Low: `0` tonnes/year)
*   $R_{local}$: Local food offset (Saves up to `0.2` tonnes/year based on local percentage)

### 4. Shopping & Waste ($E_{shopping}$)
$$E_{shopping} = (N_{clothes} \times 0.010) + (N_{electronics} \times 0.100) - R_{recycling}$$
*   $N_{clothes}$: Apparel purchased per year
*   $N_{electronics}$: Gadgets purchased per year
*   $R_{recycling}$: Recycling offset (Committed: `0.30`, Partial: `0.10`, None: `0` tonnes/year)

---

## 🛠️ Installation & Running Locally

EcoPath is built entirely client-side with no dependencies or build steps, which makes it fast to start and easy to host:

### Option A: Open directly in your browser
Simply locate and double-click the `index.html` file in your system's explorer or terminal to open it in Chrome, Safari, Firefox, or Edge.

### Option B: Local Static Server (Recommended)
Running through a local web server ensures modules, scripts, and fonts load correctly.
*   **VS Code**: Right-click `index.html` and click **Open with Live Server**.
*   **Python**: Run the following command in the project directory:
    ```bash
    python -m http.server 8000
    ```
    Then visit `http://localhost:8000` in your web browser.
*   **Node.js**: Run `npx serve` in the project root directory.

---

## 📂 Codebase Structure

```
c:\Users\abhim\OneDrive\Documents\Mini Project\Carbon Footprint/
├── index.html       # Single Page Application layout, DOM containers
├── style.css        # Premium UI design variables, animations, glassmorphic layout
├── app.js           # Formulas, Chart.js integrations, badge engines, state persistence
└── .gitignore       # Exclude standard system and workspace configs from Git
```

---

## 📜 License

This project is licensed under the MIT License. Feel free to use and expand upon it to spread eco-awareness!
