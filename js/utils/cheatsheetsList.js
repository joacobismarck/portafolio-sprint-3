import { cheatsheets } from "../data/cheatsheets.js";

export default function cheatsheetsList() {
  const container = document.querySelector("#cheatsheets-list");

  if (!container) return;

  container.innerHTML = cheatsheets.map((cheatsheet) => `
    <a href="${cheatsheet.link}" class="cheatsheet-card">

      <img
        src="${cheatsheet.icon}"
        alt="${cheatsheet.name}"
        width="60"
      >

      <h3>${cheatsheet.name}</h3>

      <p>Consultar guía rápida</p>

    </a>
  `).join("");
}
