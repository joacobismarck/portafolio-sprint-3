export const header = `
  <header>
    <div class="container">

      <h1><a href="index.html">JP</a></h1>

      <div id="weather-widget" class="weather-widget">
        Cargando clima...
      </div>

      <button id="theme-toggle" class="theme-toggle" aria-label="Cambiar tema">
        <span class="sun-icon">☀️</span>
        <span class="moon-icon">🌙</span>
      </button>

      <button class="menu-toggle" aria-label="Abrir menú">
        ☰
      </button>

      <nav class="nav-links">
        <ul>
          <li><a href="about.html">About</a></li>
          <li><a href="index.html#skills">Skills</a></li>
          <li><a href="index.html#cheatsheets">Cheatsheets</a></li>
          <li><a href="index.html#projects">Proyectos</a></li>
          <li><a href="recursos.html">Recursos</a></li>
          <li><a href="contacto.html">Contacto</a></li>
        </ul>
      </nav>

    </div>
  </header>
`;

export const footer = `
  <footer>
    <div class="container">
      <p>© ${new Date().getFullYear()} Joaquín Perdomo. Todos los derechos reservados.</p>
    </div>
  </footer>
`;