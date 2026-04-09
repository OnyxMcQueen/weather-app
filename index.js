const API_KEY = "PDR7TLT7FA4CJ28CUJX3FG5NF";

const form = document.querySelector('.search-form');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const rawInput = event.target.elements['user-weather-input'].value;
  const location = cleanInput(rawInput);

  if(!location) return;

  try {
    const rawWeatherData = await getWeatherData(location);
    const formattedWeatherData = formatWeatherData(rawWeatherData);
    console.log(formattedWeatherData);
  } catch (err){
    console.err(err);
  }

})

function cleanInput(input){
  return input.trim();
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
    location: rawWeatherDataObject.resolvedAddress,
    condition: rawWeatherDataObject.currentConditions.conditions.split(',')[0].trim(),
    temp: Math.round(rawWeatherDataObject.currentConditions.temp),
    high: Math.round(rawWeatherDataObject.days[0].tempmax),
    low: Math.round(rawWeatherDataObject.days[0].tempmin),
  }

  return formattedWeatherObject;
}