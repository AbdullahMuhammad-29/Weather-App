const apiKey = "5558afe7bda394eebdb21ae838582ecc";
const getWeatherBtn = document.getElementById("getWeatherBtn");
const weatherResult = document.getElementById("weatherResult");
const body = document.body;

const getWeather = async () => {
  const city = document.getElementById("cityInput").value.trim();
  if (!city) {
    weatherResult.innerHTML = `<p class="placeholder">Please enter a city name 🌍</p>`;
    return;
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );
    const data = await response.json();

    if (data.cod === "404") {
      weatherResult.innerHTML = `<p class="placeholder">❌ City not found</p>`;
      return;
    }

    // Destructure data
    const { name, main, weather } = data;
    const icon = weather[0].icon;
    const description = weather[0].description;

    // Change background based on weather
    changeBackground(weather[0].main);

    // Weather card output
    weatherResult.innerHTML = `
      <div class="weather-card">
        <h2>${name}</h2>
        <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${description}">
        <p>🌡️ ${main.temp} °C</p>
        <p>☁️ ${description}</p>
      </div>
    `;
  } catch (error) {
    weatherResult.innerHTML = `<p class="placeholder">⚠️ Error fetching data</p>`;
  }
};

const changeBackground = (condition) => {
  switch (condition.toLowerCase()) {
    case "clear":
      body.style.background = "linear-gradient(135deg, #fceabb, #f8b500)"; // sunny
      break;

    case "clouds":
      body.style.background = "linear-gradient(135deg, #bdc3c7, #2c3e50)"; // cloudy
      break;

    case "rain":
    case "drizzle":
      body.style.background = "linear-gradient(135deg, #00c6fb, #005bea)"; // rainy
      break;

    case "snow":
      body.style.background = "linear-gradient(135deg, #e0eafc, #cfdef3)"; // snowy
      break;

    case "thunderstorm":
      body.style.background = "linear-gradient(135deg, #2b5876, #4e4376)"; // stormy
      break;

    case "mist":
    case "fog":
    case "haze":
      body.style.background = "linear-gradient(135deg, #606c88, #3f4c6b)"; // misty/foggy
      break;

    case "smoke":
      body.style.background = "linear-gradient(135deg, #3e5151, #decba4)"; // smoky
      break;

    case "dust":
    case "sand":
      body.style.background = "linear-gradient(135deg, #cbbacc, #2580b3)"; // dusty/sandy
      break;

    case "ash":
      body.style.background = "linear-gradient(135deg, #606c88, #a0a0a0)"; // volcanic ash
      break;

    case "squall":
      body.style.background = "linear-gradient(135deg, #485563, #29323c)"; // squall winds
      break;

    case "tornado":
      body.style.background = "linear-gradient(135deg, #232526, #414345)"; // tornado
      break;

    default:
      body.style.background = "linear-gradient(135deg, #4facfe, #00f2fe)"; // fallback
  }
};

// Event listener
getWeatherBtn.addEventListener("click", () => getWeather());
