import { header, footer } from "./templates/template.js";
import darkMode from "./utils/darkMode.js";
import menu from "./utils/menu.js";
import skillsList from "./utils/skillsList.js";
import cheatsheetsList from "./utils/cheatsheetsList.js";
import resourcesGenerator from "./utils/resourcesGenerator.js";
import projectsList from "./utils/projectsList.js";

const headerContainer = document.querySelector("#header");
const footerContainer = document.querySelector("#footer");

if (headerContainer) {
  headerContainer.innerHTML = header;
}

if (footerContainer) {
  footerContainer.innerHTML = footer;
}

darkMode();
menu();
skillsList();
cheatsheetsList();
resourcesGenerator();
projectsList();

// Sprint 6 - Widget meteorológico
import("./utils/weather.js")
  .then(({ default: getWeather }) => {
    getWeather();
  })
  .catch(() => {
    const widget = document.querySelector("#weather-widget");

    if (widget) {
      widget.textContent = "Clima no disponible";
    }
  });