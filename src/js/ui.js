const locEl = document.querySelector(".location-text");
const tempEl = document.querySelector(".temp-text");
const conditionEl = document.querySelector(".condition-text");
const lowSpanEl = document.querySelector(".low-temp span");
const highSpanEl = document.querySelector(".high-temp span");

const loadingEl = document.querySelector(".loading-section");

const errorEl = document.querySelector(".error-section");
const errorTextEl = document.querySelector(".error-text");

function showLoading() {
  loadingEl.classList.remove("hidden");
}

function hideLoading() {
  loadingEl.classList.add("hidden");
}

function showError(message) {
  errorEl.classList.remove("hidden");
  errorTextEl.textContent = message;
}

function hideError() {
  errorEl.classList.add("hidden");
  errorTextEl.textContent = "";
}

function renderWeatherCard(formattedWeatherData) {
  locEl.textContent = formattedWeatherData.location;
  tempEl.textContent = `${formattedWeatherData.temp}°F`;
  conditionEl.textContent = formattedWeatherData.condition;
  lowSpanEl.textContent = formattedWeatherData.low;
  highSpanEl.textContent = formattedWeatherData.high;
}

export { showLoading, hideLoading, showError, hideError, renderWeatherCard };
