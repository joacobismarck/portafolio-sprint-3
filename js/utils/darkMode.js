export default function darkMode() {
  const button = document.querySelector("#theme-toggle");

  if (!button) return;

  // Recuperar el tema guardado
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
  }

  // Cambiar y guardar el tema
  button.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    localStorage.setItem("theme", isDark ? "dark" : "light");
  });
}