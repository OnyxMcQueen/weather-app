function formatWeatherData(rawWeatherDataObject) {
  const formattedWeatherObject = {
    location: rawWeatherDataObject.resolvedAddress.split(",")[0].trim(),
    condition: rawWeatherDataObject.currentConditions.conditions
      .split(",")[0]
      .trim(),
    temp: Math.round(rawWeatherDataObject.currentConditions.temp),
    high: Math.round(rawWeatherDataObject.days[0].tempmax),
    low: Math.round(rawWeatherDataObject.days[0].tempmin),
  };

  return formattedWeatherObject;
}

export { formatWeatherData };
