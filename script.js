const cityInput=document.getElementById("cityInput");
const searchBtn=document.getElementById("searchBtn");
const message=document.getElementById("message");
const cityName=document.getElementById("cityName");
const temperature=document.getElementById("temperature");
const description=document.getElementById("description");
const humidity=document.getElementById("humidity");
const wind=document.getElementById("wind");



async function getWeather(city){
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`;

   try {
    const response = await fetch(url);
    const data = await response.json();

    if (response.ok) {
      displayWeather(data);
      message.textContent = "Weather updated.";
    } else {
      message.textContent = `Error: ${data.message}`;
      resetUI();
    }
  } catch (error) {
    console.error("Network failed:", error);
    message.textContent = "Network error. Please check your connection.";
    resetUI();
  }
}
function displayWeather(data) {
        cityName.textContent = `${data.name}, ${data.sys.country}`;
        temperature.textContent = `${Math.round(data.main.temp)}°C`;
        description.textContent = data.weather[0].description;
        humidity.textContent = `Humidity: ${data.main.humidity}%`;
        wind.textContent = `Wind: ${Math.round(data.wind.speed * 3.6)} km/h`;

}

function resetUI() {
    cityName.textContent = "-";
    temperature.textContent = "-";
    description.textContent = "-";
    humidity.textContent = "Humidity: -";
    wind.textContent = "Wind: -";
}

function searchWeather() {
    const city = cityInput.value.trim();

    if (city === "") {
        message.textContent = "Please enter a city name.";
        return;
    }

    message.textContent = "Loading...";
    getWeather(city); 
}


searchBtn.addEventListener("click", function () {
    searchWeather();
});