const API_KEY = 'bd5e378503939ddaee76f12ad7a97608'
const form = document.querySelector("form")
const search = document.querySelector("#search")
const weather = document.querySelector("#weather")
const loading = document.querySelector("#loading")

const getWeather = async (city) => {
    loading.style.display = 'block';
    weather.style.display = 'none';
    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
        const response = await fetch(url);
        const data = await response.json();
        showWeather(data);
    } catch (error) {
        showError(`Error: ${error.message}`);
    } finally {
        loading.style.display = 'none';
    }
};

const showWeather = (data) => {
    if (data.cod === "404") {
        showError("City not found");
        return;
    }
    if (data.cod !== 200) {
        showError(`Error: ${data.message}`);
        return;
    }
    weather.style.display = 'flex';
    weather.innerHTML = `
        <div class="weather-icon">
            <img src="https://openweathermap.org/img/w/${data.weather[0].icon}.png" alt="Weather Icon">
        </div>
        <div class="weather-info">
            <h2 class="temp">${Math.round(data.main.temp)}°C</h2>
            <h4 class="desc">${data.weather[0].description}</h4>
            <div class="details">
                <p>Humidity: <span>${data.main.humidity}</span>%</p>
                <p>Wind Speed: <span>${data.wind.speed}</span> m/s</p>
                <p>Feels Like: <span>${Math.round(data.main.feels_like)}</span>°C</p>
            </div>
        </div>
    `;
};

const showError = (message) => {
    weather.style.display = 'flex';
    weather.innerHTML = `
        <div class="weather-info" style="text-align: center; width: 100%;">
            <h2 style="color: #ff6b6b;">${message}</h2>
        </div>
    `;
};

form.addEventListener("submit", function(event) {
    event.preventDefault();
    const city = search.value.trim();
    if (city === "") {
        showError("Please enter a city name");
        return;
    }
    getWeather(city);
});

form.addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Form submitted");
    if (search.value.trim() === "") return;
    getWeather(search.value);
});