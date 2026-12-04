import { resources } from "../data/resources.js";

export default function resourcesGenerator() {
  const tabsContainer = document.querySelector("#resources-tabs");
  const contentContainer = document.querySelector("#resources-content");

  if (!tabsContainer || !contentContainer) return;

  // Generar las pestañas
  tabsContainer.innerHTML = resources.map((resource, index) => `
    <button
      type="button"
      class="resource-tab ${index === 0 ? "active" : ""}"
      data-index="${index}"
    >
      ${resource.category}
    </button>
  `).join("");

  // Generar los paneles de contenido
  contentContainer.innerHTML = resources.map((resource, index) => `
    <div class="resource-panel ${index === 0 ? "active" : ""}">
      ${resource.items.map((item) => `
        <article class="resource-card">
          <h3>
            <a href="${item.url}" target="_blank" rel="noopener noreferrer">
              ${item.title} ↗
            </a>
          </h3>

          <p>${item.note}</p>
        </article>
      `).join("")}
    </div>
  `).join("");

  const tabs = tabsContainer.querySelectorAll(".resource-tab");
  const panels = contentContainer.querySelectorAll(".resource-panel");

  // Cambiar de pestaña
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {

      tabs.forEach((item) => item.classList.remove("active"));
      panels.forEach((panel) => panel.classList.remove("active"));

      tab.classList.add("active");
      panels[index].classList.add("active");

    });
  });
}