const weatherForm = document.querySelector(".weatherForm");
const cityInput = document.querySelector(".cityInput");
const card = document.querySelector(".card");
const apiKey = "91541fe0b6499f204df2b5ff12f8ee9e";


weatherForm.addEventListener("submit", async event => { 
    event.preventDefault();
    const cityName = cityInput.value;
    if(cityName) { 
        try { 
            const weatherData = await fetchWeatherData(cityName);
            displayWeatherInfo(weatherData);
        } catch(error){
            console.error(error);
            displayError(error);
        }
    } else { 
        displayError("Please enter a city");
    }
})

async function fetchWeatherData(city) {
    const apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(apiURL);
    if(!response.ok) {
        throw new Error(`Could not fetch weather data for "${city}"`);
    }
    return await response.json();
}
function displayWeatherInfo(data) { 
    const {name: city,
            main: {temp, humidity}, 
            weather: [{ description, id}]
    } = data;
    card.textContent = "";
    card.style.display = "flex";

    const cityDisplay = document.createElement("h1");
    const tempDisplay = document.createElement("p");
    const humidDisplay = document.createElement("p");
    const descDisplay = document.createElement("p");
    const weatherEmoji = document.createElement("p");

    cityDisplay.textContent = city; 
    tempDisplay.textContent = `temperature: ${temp.toFixed(1)}°C`;
    humidDisplay.textContent = `Humidity: ${humidity}%`;
    descDisplay.textContent = description;
    weatherEmoji.textContent = getWeatherEmoji(id);

    cityDisplay.classList.add("city_name");
    humidDisplay.classList.add("degree_value");
    tempDisplay.classList.add("temperature");
    descDisplay.classList.add("description");
    weatherEmoji.classList.add("emoji");

    card.appendChild(weatherEmoji);
    card.appendChild(cityDisplay);
    card.appendChild(tempDisplay);
    card.appendChild(humidDisplay);
    card.appendChild(descDisplay);
}
function getWeatherEmoji(weatherId) { 
    switch(true) {
        case (weatherId >= 200 && weatherId < 300):
            return "⛈️";
        case (weatherId >= 300 && weatherId < 400):
            return "🌧️";
        case (weatherId >= 500 && weatherId < 600):
            return "🌧️";
        case (weatherId >= 600 && weatherId < 700):
            return "❄️";
        case (weatherId >= 700 && weatherId < 800):
            return "🌫️";
        case (weatherId === 800):
            return "☀️";
        case (weatherId > 800):
            return "☁️";
        default:
            return "🌡️";
    }
}
function displayError(message) { 
    const errorDisplay = document.createElement('p');
    errorDisplay.textContent = message;
    errorDisplay.classList.add("errorDisplay");
    card.textContent = "";
    card.style.display = "flex";
    card.appendChild(errorDisplay);
}