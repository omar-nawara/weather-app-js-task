let searchInputValue;
let searchBtn = document.querySelector(".search-btn");

async function getWeatherAPI() {
    let response = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=c5ca6bd4da9b4fb9ae1174812242506&q=${searchInputValue}&days=3`
    );
    let data = await response.json();
    showWeatherData(data);
    console.log(data);
}

function getInputValue() {
    searchBtn.addEventListener("click", function () {
        searchInputValue = document.querySelector(".search-input").value;
        getWeatherAPI();
    });
}

getInputValue();

function showWeatherData(weatherData) {
    let container = document.querySelector(".cards");
    let htmlData = `          <div class="row row-cols-sm-1 row-cols-md-2 row-cols-lg-3">
            <div class="card one p-0">
              <div class="head d-flex justify-content-between py-1">
                <p class="m-0">${day(
        weatherData.forecast.forecastday[0].date
    )}</p>
                <p class="m-0">${weatherData.forecast.forecastday[0].date}</p>
              </div>

              <div class="body">
            <h3>${weatherData.location.name} , ${weatherData.location.country
        } </h3>
                <h2>${weatherData.forecast.forecastday[0].day.avgtemp_c}c</h2>
                <img src="${weatherData.forecast.forecastday[0].day.condition.icon
        }" alt="">
                <p>${weatherData.forecast.forecastday[0].day.condition.text}</p>
                <span><i class="fa-solid fa-umbrella"></i>${weatherData.forecast.forecastday[0].day.daily_chance_of_rain
        }%</span>
                <span><i class="fa-solid fa-wind"></i>${weatherData.forecast.forecastday[0].day.maxwind_kph
        }km/h</span>
                <span><i class="fa-solid fa-compass"></i> East</span>
              </div>
            </div>

            <div class="card two p-0">
              <div class="head-two d-flex justify-content-between py-1">
                <p class="m-0 m-auto text-light">${day(
            weatherData.forecast.forecastday[1].date
        )}</p>
              </div>

              <div class="body m-auto">
                <img src="${weatherData.forecast.forecastday[1].day.condition.icon
        }" alt="">
                <p class="text-light fs-4">${weatherData.forecast.forecastday[1].day.maxtemp_c
        }</p>
                <p class="text-light fs-5">${weatherData.forecast.forecastday[1].day.mintemp_c
        }</p>
                <p class="text-primary">${weatherData.forecast.forecastday[1].day.condition.text
        }</p>
              </div>
            </div>

            <div class="card three p-0">
              <div class="head d-flex justify-content-between py-1">
                <p class="m-0 m-auto">${day(
            weatherData.forecast.forecastday[2].date
        )}</p>
              </div>

              <div class="body m-auto">
                <img src="${weatherData.forecast.forecastday[2].day.condition.icon
        }" alt="">
                <p class="text-light fs-4">${weatherData.forecast.forecastday[2].day.maxtemp_c
        }</p>
                <p class="text-light fs-5">${weatherData.forecast.forecastday[2].day.mintemp_c
        }</p>
                <p class="text-primary">${weatherData.forecast.forecastday[2].day.condition.text
        }</p>
              </div>
            </div>
          </div>`;

    container.innerHTML = htmlData;
}

function day(dateString) {
    let date = new Date(dateString);
    let options = { weekday: "long" };
    return date.toLocaleDateString("en-US", options);
}

function getUserLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function (position) {
                // Extract latitude and longitude
                let latitude = position.coords.latitude;
                let longitude = position.coords.longitude;
                searchInputValue = `${latitude} , ${longitude}`;
                getWeatherAPI();
                console.log(searchInputValue);
            },
            function (error) {
                searchInputValue = "cairo";
                getWeatherAPI();
            }
        );
    } else {
        console.error("Geolocation is not supported by this browser.");
    }
}

getUserLocation();