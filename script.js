// PAGE ROUTING
function showPage(pageId) {
  document.querySelectorAll(".page").forEach((sec) => (sec.style.display = "none"));
  document.getElementById(pageId).style.display = "block";
  if (pageId === "dashboard") showWeather();
}

window.onload = function () {
  showPage("login");
};

// LOGIN/SIGNUP (dummy)
document.getElementById("login-form").onsubmit = function (e) {
  e.preventDefault();
  showPage("dashboard");
};

document.getElementById("signup-form").onsubmit = function (e) {
  e.preventDefault();
  showPage("dashboard");
};

// SIMULATE SOIL SENSOR READINGS
document.getElementById("simulate-sensor").onclick = function () {
  // Random simulate pH 4.5 - 8.5
  let simulatedPh = (Math.random() * 4 + 4.5).toFixed(1);
  // Random moisture 10 - 90%
  let simulatedMoisture = Math.floor(Math.random() * 80 + 10);

  document.getElementById("soil-ph").value = simulatedPh;
  document.getElementById("soil-moisture").value = simulatedMoisture;
};

// WEATHER SIMULATION
function showWeather() {
  let forecasts = [
    "Light rain expected tomorrow, temp 22°C",
    "Sunny next 3 days, temp 25–28°C",
    "Humidity rising, possible showers Friday",
    "Dry days ahead, temp 30°C",
  ];
  let rand = Math.floor(Math.random() * forecasts.length);
  document.getElementById("weather-info").innerText = forecasts[rand];
}

// RECOMMENDATION LOGIC INCLUDING AUTOMATION SIMULATION
function generateRecommendations(ph, moisture, crop, location) {
  let fertilizer = "",
    dosage = "",
    irrigation = "",
    phAlert = "";

  // Fertilizer/Dosage logic by ph
  if (ph < 6) {
    fertilizer = "Apply lime-based fertilizer";
    dosage = "Dosage: 50 kg/ha";
  } else if (ph > 7.5) {
    fertilizer = "Use sulfur fertilizer";
    dosage = "Dosage: 40 kg/ha";
  } else {
    fertilizer = "Use balanced NPK fertilizer";
    dosage = "Dosage: 80 kg/ha";
  }

  // Irrigation control based on moisture
  if (moisture < 35) {
    irrigation = "🚰 Soil moisture low. Starting AUTOMATIC irrigation now.";
  } else if (moisture < 60) {
    irrigation = "💧 Soil moisture moderate. Light irrigation recommended soon.";
  } else {
    irrigation = "🌱 Soil moisture is adequate. No irrigation needed currently.";
  }

  // pH alert based on crop type
  const phRanges = {
    wheat: [6.0, 7.5],
    rice: [5.0, 6.5],
    corn: [5.5, 7.0],
    arecanut: [5.0, 6.0],
    coconut: [5.5, 7.0],
  };

  if (phRanges[crop]) {
    let [minPh, maxPh] = phRanges[crop];
    if (ph < minPh || ph > maxPh) {
      phAlert = `⚠️ pH (${ph}) is out of ideal range for ${crop.toUpperCase()} (Ideal: ${minPh} - ${maxPh}). Consider soil treatment.`;
    }
  }

  // Crop-specific irrigation notes
  let cropMsg = "";
  if (crop === "rice")
    cropMsg = "Flood irrigation is preferred for rice cultivation.";
  if (crop === "corn")
    cropMsg = "Corn requires steady moisture at the root zone.";
  if (crop === "arecanut")
    cropMsg = "Arecanut grows best in moist, well-drained soils.";
  if (crop === "coconut") cropMsg = "Coconut needs regular irrigation, especially in dry seasons.";

  document.getElementById("recommendations-output").innerHTML = `
    <div class="card">
      <h3>Fertilizer Recommendation</h3>
      <p>${fertilizer}</p>
      <p><b>${dosage}</b></p>
    </div>
    <div class="card">
      <h3>Irrigation Schedule</h3>
      <p>${irrigation}</p>
      <p>${cropMsg}</p>
    </div>
    <div class="card">
      <h3>Soil pH Alert</h3>
      <p>${phAlert || "pH levels are within optimal range."}</p>
    </div>
    <div class="card">
      <h3>Location</h3>
      <p>${location}</p>
    </div>
  `;
}

// SOIL/CROP DATA FORM SUBMIT
document.getElementById("field-data-form").onsubmit = function (e) {
  e.preventDefault();
  const ph = parseFloat(document.getElementById("soil-ph").value);
  const moisture = parseInt(document.getElementById("soil-moisture").value);
  const crop = document.getElementById("crop-type").value;
  const location = document.getElementById("location").value;

  // Validate simulated sensor data present
  if (isNaN(ph) || isNaN(moisture)) {
    alert("Please simulate sensor readings first.");
    return;
  }

  // Show recommendations
  generateRecommendations(ph, moisture, crop, location);
  showPage("recommendations");
};
