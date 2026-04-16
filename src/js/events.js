import { getWeatherData } from "./api.js";
import {
  showLoading,
  hideLoading,
  showError,
  hideError,
  renderWeatherCard,
} from "./ui.js";
import { cleanInput } from "./utils.js";
import { formatWeatherData } from "./weather.js";

function initEvents() {
  setupFormSubmit();
}

function setupFormSubmit() {
  const form = document.querySelector(".search-form");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const rawInput = event.target.elements["user-weather-input"].value;
    const location = cleanInput(rawInput);

    if (!location) {
      showError(
        "You Need To Type In A Location Name In Order To Display The Weather",
      );
      return;
    }

    hideError();
    showLoading();

    try {
      const rawWeatherData = await getWeatherData(location);
      const formattedWeatherData = formatWeatherData(rawWeatherData);
      renderWeatherCard(formattedWeatherData);
      form.reset();
    } catch (err) {
      console.error(err);
      showError("Could not find that location. Please try again.");
    } finally {
      hideLoading();
    }
  });
}

export { initEvents };
