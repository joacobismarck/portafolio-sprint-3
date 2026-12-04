import { skills } from "../data/skills.js";

export default function skillsList() {
  const container = document.querySelector("#skills-list");

  if (!container) return;

  const masteredSkills = skills.filter(
    (skill) => skill.state === "dominada"
  );

  container.innerHTML = masteredSkills.map((skill) => `
    <article class="skill-card">
      <img src="${skill.icon}" alt="${skill.name}" width="50">

      <h3>${skill.name}</h3>

      <p class="skill-level">${skill.level}</p>

      <p>${skill.description}</p>

      <div class="skill-tags">
        ${skill.tags.map((tag) => `
          <span>${tag}</span>
        `).join("")}
      </div>
    </article>
  `).join("");
}