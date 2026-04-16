const API_KEY = "PDR7TLT7FA4CJ28CUJX3FG5NF";

async function getWeatherData(location) {
  const encodedLocation = encodeURIComponent(location);
  const weatherRequestUrl = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodedLocation}?key=${API_KEY}`;

  const response = await fetch(weatherRequestUrl);

  if (!response.ok) {
    throw new Error(
      `Request Failure: Server responded with a status code of ${response.status}`,
    );
  }

  const weatherData = await response.json();
  return weatherData;
}

export { getWeatherData };
