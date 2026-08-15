# 🌤️ Weather App

A simple weather application built with HTML, CSS, and Vanilla JavaScript using the OpenWeather API.

Users can search for a city and view its current temperature, weather description, humidity, and wind speed.

## 🚀 Features

* Search weather by city name
* Displays current temperature
* Displays weather condition
* Shows humidity
* Shows wind speed
* Handles invalid city names
* Handles network errors
* Loading status while fetching data
* Responsive UI

## 🌐 API Used

This project uses the **OpenWeather API** to retrieve current weather data.

The application uses the Fetch API and `async/await` to communicate with the weather service.

## 🛠️ Technologies Used

* HTML5
* CSS3
* JavaScript
* Fetch API
* Async/Await
* OpenWeather API
* DOM Manipulation

## 📚 JavaScript Concepts Practiced

* DOM selection
* Event listeners
* Functions
* `fetch()`
* Promises
* `async/await`
* `try...catch`
* Template literals
* API response handling
* Conditional statements
* Dynamic DOM updates

## 🔐 API Key Security

The API key is stored in a separate `conf.js` file and should **not be committed to GitHub**.

Add `conf.js` to `.gitignore`:

```text
conf.js
```

Example structure:

```text
weather-app/
├── index.html
├── style.css
├── script.js
├── conf.js
└── .gitignore
```

The `conf.js` file should contain your local API key:

```js
const apikey = "YOUR_API_KEY";
```

## ▶️ How to Run

1. Clone the repository.
2. Create a `conf.js` file in the project folder.
3. Add your OpenWeather API key.
4. Open `index.html` in your browser.
5. Enter a city name and search.

## 🔮 Future Improvements

* Add weather icons
* Add 5-day forecast
* Add user's current location
* Add recent searches
* Add temperature unit conversion
* Improve error handling
