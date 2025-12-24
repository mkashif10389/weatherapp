const serch = document.querySelector(".serch");
const button = document.querySelector(".btn");
const temp = document.querySelector(".temp");
const city = document.querySelector(".city");
const humidity = document.querySelector(".humidity");
const wind = document.querySelector(".wind");
const weather_image = document.querySelector(".weather-image");
const errorMsg = document.querySelector(".error-msg");

async function cheackWeather(cityName) {
    const api_key = "e4d9db5f622cf2b62cb9b5cba0e01b82";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${api_key}&units=metric`;

    try {
        const res = await fetch(url);
        if (!res.ok) throw new Error("City not found");

        const weather_data = await res.json();

        temp.innerHTML = `${weather_data.main.temp}°C`;
        city.innerHTML = weather_data.name;
        humidity.innerHTML = `Humidity: ${weather_data.main.humidity}%`;
        wind.innerHTML = `Wind: ${weather_data.wind.speed} km/h`;

        const iconCode = weather_data.weather[0].icon;
        weather_image.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

        errorMsg.innerHTML = ""; // Clear previous errors
    } catch (error) {
        errorMsg.innerHTML = error.message;
        temp.innerHTML = "--°C";
        city.innerHTML = "City Name";
        humidity.innerHTML = "Humidity: --%";
        wind.innerHTML = "Wind: -- km/h";
        weather_image.src = "default.png"; // default image if error
    }
}

button.addEventListener("click", () => {
    const cityName = serch.value.trim();
    if (cityName) {
        cheackWeather(cityName);
    } else {
        errorMsg.innerHTML = "Please enter a city name!";
    }
});
