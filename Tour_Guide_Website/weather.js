function searchWeather() {
    var locationInput = document.getElementById('location-input').value;
    var weatherContainer = document.getElementById('weather-container');
    weatherContainer.innerHTML = ''; // Clear previous results

    var apiKey = ''; // Replace with your OpenWeatherMap API key
    var apiUrl = 'https://api.openweathermap.org/data/2.5/weather?q=' + locationInput + '&appid=' + apiKey + '&units=metric';

    fetch(apiUrl)
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            displayWeather(data);
        })
        .catch(function(error) {
            console.log('Error fetching weather data:', error);
            weatherContainer.innerHTML = '<p>Failed to fetch weather data. Please try again later.</p>';
        });
}

function displayWeather(data) {
    var weatherContainer = document.getElementById('weather-container');

    var weatherInfo = document.createElement('div');
    weatherInfo.classList.add('weather-info');

    var location = document.createElement('p');
    location.textContent = 'Location: ' + data.name + ', ' + data.sys.country;
    weatherInfo.appendChild(location);

    var temperature = document.createElement('p');
    temperature.textContent = 'Temperature: ' + data.main.temp + '°C';
    weatherInfo.appendChild(temperature);

    var weatherDescription = document.createElement('p');
    weatherDescription.textContent = 'Weather: ' + data.weather[0].description;
    weatherInfo.appendChild(weatherDescription);

    var humidity = document.createElement('p');
    humidity.textContent = 'Humidity: ' + data.main.humidity + '%';
    weatherInfo.appendChild(humidity);

    var windSpeed = document.createElement('p');
    windSpeed.textContent = 'Wind Speed: ' + data.wind.speed + ' m/s';
    weatherInfo.appendChild(windSpeed);

    weatherContainer.appendChild(weatherInfo);
}
