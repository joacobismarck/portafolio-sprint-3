export default function getWeather() {
  const widget = document.querySelector("#weather-widget");

  if (!widget) return;

  widget.textContent = "Cargando clima...";

  async function fetchWeather(location) {
    try {
      const response = await fetch(
        `https://portfolio-weather.perdomojoaquin675.workers.dev/?q=${encodeURIComponent(location)}`
      );

      if (!response.ok) {
        throw new Error("Error al obtener el clima");
      }

      const data = await response.json();

      widget.innerHTML = `
        <div class="weather-top">
          <img
            src="https:${data.current.condition.icon}"
            alt="${data.current.condition.text}"
            width="40"
          >
          <span>${Math.round(data.current.temp_c)}°C</span>
        </div>

        <span class="weather-city">
          ${data.location.name}
        </span>
      `;

    } catch (error) {
      console.error(error);
      widget.textContent = "Clima no disponible";
    }
  }

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        fetchWeather(`${lat},${lon}`);
      },
      () => {
        fetchWeather("Barcelona");
      },
      {
        enableHighAccuracy: false,
        timeout: 5000,
        maximumAge: 300000
      }
    );
  } else {
    fetchWeather("Barcelona");
  }
}