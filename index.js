const API_KEY = "PDR7TLT7FA4CJ28CUJX3FG5NF";

const form = document.querySelector('.search-form');
const loadingEl = document.querySelector('.loading-section');

const errorEl = document.querySelector('.error-section');
const errorTextEl = document.querySelector('.error-text');

const locEl = document.querySelector('.location-text');
const tempEl = document.querySelector('.temp-text');
const conditionEl = document.querySelector('.condition-text');
const lowSpanEl = document.querySelector('.low-temp span');
const highSpanEl = document.querySelector('.high-temp span');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const rawInput = event.target.elements['user-weather-input'].value;
  const location = cleanInput(rawInput);

  if(!location) return;

  hideError();
  showLoading();

  try {
    const rawWeatherData = await getWeatherData(location);
    const formattedWeatherData = formatWeatherData(rawWeatherData);
    renderWeatherCard(formattedWeatherData);
    form.reset();
  } catch (err){
    console.error(err);
    showError('Could not find that location. Please try again.');
  } finally {
    hideLoading();
  }

})

function cleanInput(input){
  return input.trim();
}

function showLoading(){
  loadingEl.classList.remove('hidden');
}

function hideLoading(){
  loadingEl.classList.add('hidden');
}

function showError(message){
  errorEl.classList.remove('hidden');
  errorTextEl.textContent = message;
}

function hideError(){
  errorEl.classList.add('hidden');
  errorTextEl.textContent = '';
}

async function getWeatherData(location){
  const encodedLocation = encodeURIComponent(location);
  const weatherRequestUrl = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodedLocation}?key=${API_KEY}`;
  
  const response = await fetch(weatherRequestUrl);

  if(!response.ok) {
    throw new Error(`Request Failure: Server responded with a status code of ${response.status}`);
  }

  const weatherData = await response.json();
  return weatherData;
}

function formatWeatherData(rawWeatherDataObject){
  const formattedWeatherObject = {
    location: rawWeatherDataObject.resolvedAddress.split(",")[0].trim(),
    condition: rawWeatherDataObject.currentConditions.conditions.split(',')[0].trim(),
    temp: Math.round(rawWeatherDataObject.currentConditions.temp),
    high: Math.round(rawWeatherDataObject.days[0].tempmax),
    low: Math.round(rawWeatherDataObject.days[0].tempmin),
  }

  return formattedWeatherObject;
}

function renderWeatherCard(formattedWeatherData){
  locEl.textContent = formattedWeatherData.location;
  tempEl.textContent = `${formattedWeatherData.temp}°F`;
  conditionEl.textContent = formattedWeatherData.condition;
  lowSpanEl.textContent = formattedWeatherData.low;
  highSpanEl.textContent = formattedWeatherData.high;
}