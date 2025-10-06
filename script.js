const apiKey = "ac98ba7a30918d4f8e5480ecc525f8c2";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherInfo = document.getElementById("weatherInfo");
const errorMessage = document.getElementById("errorMessage");
const initialMessage = document.getElementById("initialMessage");

const cityNameEl = document.getElementById("cityName");
const weatherIconEl = document.getElementById("weatherIcon");
const temperatureEl = document.getElementById("temperature");
const descriptionEl = document.getElementById("description");
const humidityEl = document.getElementById("humidity");
const windSpeedEl = document.getElementById("windSpeed");

// Inisialisasi peta kosong
let map;

// Event klik cari
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) getWeather(city);
});

cityInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") {
    const city = cityInput.value.trim();
    if (city) getWeather(city);
  }
});

// Ambil data cuaca dari API
async function getWeather(city) {
  weatherInfo.classList.add("hidden");
  errorMessage.classList.add("hidden");
  initialMessage.classList.add("hidden");

  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=id`;

  try {
    const res = await fetch(apiUrl);
    if (!res.ok) throw new Error("Kota tidak ditemukan");
    const data = await res.json();
    updateUI(data);
  } catch (err) {
    errorMessage.classList.remove("hidden");
  }
}

// Perbarui tampilan UI
function updateUI(data) {
  const { name, main, weather, wind, coord } = data;

  cityNameEl.textContent = name;
  temperatureEl.textContent = `${Math.round(main.temp)}°C`;
  descriptionEl.textContent = weather[0].description;
  humidityEl.textContent = `${main.humidity}%`;
  windSpeedEl.textContent = `${wind.speed} km/h`;
  weatherIconEl.src = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

  weatherInfo.classList.remove("hidden");

  // Tampilkan peta dengan posisi kota
  showMap(coord.lat, coord.lon, name);
}

// Fungsi tampilkan peta
function showMap(lat, lon, cityName) {
  // Jika peta sudah dibuat, ubah posisinya
  if (map) {
    map.setView([lat, lon], 10);
    L.marker([lat, lon]).addTo(map).bindPopup(`<b>${cityName}</b>`).openPopup();
  } else {
    // Buat peta baru
    map = L.map("map").setView([lat, lon], 10);

    // Gunakan layer dari OpenStreetMap
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>',
    }).addTo(map);

    L.marker([lat, lon]).addTo(map).bindPopup(`<b>${cityName}</b>`).openPopup();
  }
}
