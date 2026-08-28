/*==================================================
        WATAVARAN
   Smart Forecasts. Smarter Living.
==================================================*/


//==============================
// OpenWeather API Key
//==============================

const apiKey = "6413f7212c193a7ece7e371f150116c6";


//==============================
// HTML Elements
//==============================

const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");

const weatherResult = document.getElementById("weatherResult");
const weatherDetails = document.getElementById("weatherDetails");
const suggestion = document.getElementById("suggestion");
const quote = document.getElementById("quote");


//==============================
// Button Click
//==============================

searchBtn.addEventListener("click", getWeather);


//==============================
// Enter Key
//==============================

cityInput.addEventListener("keypress", function(event){

    if(event.key === "Enter"){

        getWeather();

    }

});


//==================================================
// MAIN FUNCTION
//==================================================

async function getWeather(){

    const city = cityInput.value.trim();

    if(city === ""){

        alert("Please enter a city.");

        return;

    }

    weatherResult.innerHTML = "<p>Loading...</p>";

    weatherDetails.innerHTML = "";

    suggestion.innerHTML = "";

    try{

        const response = await fetch(

            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`

        );

        const data = await response.json();

        if(data.cod != 200){

            weatherResult.innerHTML =

            "<h3>City Not Found</h3>";

            return;

        }

        displayWeather(data);

    }

    catch(error){

        weatherResult.innerHTML =

        "<h3>Unable to fetch weather.</h3>";

    }

}



//==================================================
// DISPLAY WEATHER
//==================================================

function displayWeather(data){

    const city = data.name;

    saveRecentCity(city);

    const country = data.sys.country;

    const temp = Math.round(data.main.temp);

    const humidity = data.main.humidity;

    const wind = data.wind.speed;

    const pressure = data.main.pressure;

    const visibility = data.visibility / 1000;

    const description = data.weather[0].description;

    const weather = data.weather[0].main;

    const icon = data.weather[0].icon;


    // Sunrise

    const sunrise = new Date(

        data.sys.sunrise * 1000

    ).toLocaleTimeString([],{

        hour:"2-digit",

        minute:"2-digit"

    });


    // Sunset

    const sunset = new Date(

        data.sys.sunset *1000

    ).toLocaleTimeString([],{

        hour:"2-digit",

        minute:"2-digit"

    });

    //-----------------------------------------
    // CARD 1
    //-----------------------------------------

    weatherResult.innerHTML =

    `

    <img
    class="weather-icon"
    src="https://openweathermap.org/img/wn/${icon}@4x.png">

    <div class="temperature">

        ${temp}°C

    </div>

    <div class="condition">

        ${weather}

    </div>

    <div class="city">

        📍 ${city}

    </div>

    <div class="country">

        ${country}

    </div>

    `;



    //-----------------------------------------
    // CARD 2
    //-----------------------------------------

    weatherDetails.innerHTML =

    `

    💧 <b>Humidity :</b> ${humidity}% <br><br>

    💨 <b>Wind Speed :</b> ${wind} m/s <br><br>

    🌡 <b>Pressure :</b> ${pressure} hPa <br><br>

    👁 <b>Visibility :</b> ${visibility} km <br><br>

    📝 <b>Description :</b> ${description} <br><br>

    🌅 <b>Sunrise :</b> ${sunrise} <br><br>

    🌇 <b>Sunset :</b> ${sunset}

    `;



    //-----------------------------------------
    // SMART RECOMMENDATIONS
    //-----------------------------------------

    let tips = "";

    let weatherQuote = "";



    if(weather === "Clear"){

        tips =

        `

        ☀ Wear sunglasses<br><br>

        💧 Stay hydrated<br><br>

        🧴 Apply sunscreen<br><br>

        🚶 Perfect weather for a walk<br><br>

        😎 Enjoy your day!

        `;

        weatherQuote =

        "A sunny day is a perfect opportunity to shine.";

    }



    else if(weather === "Clouds"){

        tips =

        `

        ☁ Pleasant weather<br><br>

        🚶 Great for outdoor activities<br><br>

        🌤 Carry a light jacket<br><br>

        📸 Good day for photography

        `;

        weatherQuote =

        "Every cloud has a silver lining.";

    }



    else if(weather === "Rain"){

        tips =

        `

        ☂ Carry an umbrella<br><br>

        🧥 Wear waterproof clothing<br><br>

        🚗 Drive carefully<br><br>

        ⚡ Avoid waterlogged areas

        `;

        weatherQuote =

        "Rain nourishes the earth and refreshes the soul.";

    }

        else if(weather === "Thunderstorm"){

        tips =

        `

        ⛈ Stay indoors whenever possible<br><br>

        ⚡ Avoid open fields and tall trees<br><br>

        🔌 Unplug sensitive electronic devices<br><br>

        🚗 Drive only if absolutely necessary

        `;

        weatherQuote =

        "Every storm eventually gives way to sunshine.";

    }



    else if(weather === "Snow"){

        tips =

        `

        🧥 Wear warm clothes<br><br>

        🧤 Use gloves and a cap<br><br>

        ☕ Drink warm beverages<br><br>

        🚶 Walk carefully on slippery roads

        `;

        weatherQuote =

        "Snow reminds us that every season has its beauty.";

    }



    else if(weather === "Mist" ||

            weather === "Fog" ||

            weather === "Haze"){

        tips =

        `

        🚗 Drive slowly<br><br>

        💡 Use headlights<br><br>

        😷 Wear a mask if air quality is poor<br><br>

        👀 Stay alert while travelling

        `;

        weatherQuote =

        "Even through the fog, the sun is still shining.";

    }



    else{

        tips =

        `

        🌍 Enjoy your day<br><br>

        💧 Stay hydrated<br><br>

        😊 Check today's forecast regularly

        `;

        weatherQuote =

        "Nature always has something beautiful to offer.";

    }



    //----------------------------------
    // Temperature-based Suggestions
    //----------------------------------

    if(temp >= 35){

        tips +=

        `

        <br><br>

        🔥  Hot<br><br>

        🧴 Apply sunscreen<br><br>

        💧 Drink plenty of water<br><br>

        🧢 Wear light cotton clothes

        `;

    }

    else if(temp <= 15){

        tips +=

        `

        <br><br>

        🥶 Cold Weather<br><br>

        🧥 Wear warm clothes<br><br>

        ☕ Drink something hot

        `;

    }



    //----------------------------------
    // Display Recommendations
    //----------------------------------

    suggestion.innerHTML = tips;



    //----------------------------------
    // Display Quote
    //----------------------------------

    quote.innerHTML = weatherQuote;



    //----------------------------------
    // Change Background
    //----------------------------------

    changeBackground(weather);
    // Get 5-Day Forecast
    getForecast(city);

    
}





//==================================================
// 5-Day Forecast
//==================================================

async function getForecast(city){

    const url =
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`;

    try{

        const response = await fetch(url);

        const data = await response.json();

        displayForecast(data.list);

    }

    catch(error){

        console.log("Forecast Error:", error);

    }

}

//==================================================
// CHANGE BACKGROUND
//==================================================

function changeBackground(weather){

    switch(weather){

        case "Clear":

            document.body.style.background =

            "linear-gradient(135deg,#FFF1E6,#FDE2E4)";

            break;



        case "Clouds":

            document.body.style.background =

            "linear-gradient(135deg,#EEF2F3,#DDE5EA)";

            break;



        case "Rain":

        case "Drizzle":

            document.body.style.background =

            "linear-gradient(135deg,#DCEEFF,#B8D8F8)";

            break;



        case "Thunderstorm":

            document.body.style.background =

            "linear-gradient(135deg,#E8EAF6,#D1C4E9)";

            break;



        case "Snow":

            document.body.style.background =

            "linear-gradient(135deg,#F5FBFF,#E3F2FD)";

            break;



        case "Mist":

        case "Fog":

        case "Haze":

            document.body.style.background =

            "linear-gradient(135deg,#F1F3F5,#DEE2E6)";

            break;



        default:

            document.body.style.background =

            "linear-gradient(135deg,#FFF1E6,#FDE2E4)";

    }

}
//==============================
// Live Date & Time
//==============================

function updateDateTime(){

    const now = new Date();

    const dateOptions = {

        weekday:"long",

        day:"numeric",

        month:"long",

        year:"numeric"

    };

    document.getElementById("date").innerHTML =

        "📅 " + now.toLocaleDateString("en-IN", dateOptions);

    document.getElementById("time").innerHTML =

        "🕒 " + now.toLocaleTimeString();

}

updateDateTime();

setInterval(updateDateTime,1000);

const locationBtn = document.getElementById("locationBtn");

locationBtn.addEventListener("click", getLocation);

function getLocation(){

    if(navigator.geolocation){

        weatherResult.innerHTML = "<p>Loading...</p>";

        weatherDetails.innerHTML = "";

        suggestion.innerHTML = "";

        navigator.geolocation.getCurrentPosition(showPosition, showPositionError);

    }

    else{

        alert("Geolocation is not supported.");

    }

}

function showPositionError(error){

    weatherResult.innerHTML =

    "<h3>Unable to retrieve your location.</h3>";

    console.log("Geolocation Error:", error);

}

async function showPosition(position){

    const lat = position.coords.latitude;

    const lon = position.coords.longitude;

    const url =

`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;

    try{

        const response = await fetch(url);

        const data = await response.json();

        if(data.cod != 200){

            weatherResult.innerHTML =

            "<h3>Unable to fetch weather.</h3>";

            return;

        }

        displayWeather(data);

    }

    catch(error){

        weatherResult.innerHTML =

        "<h3>Unable to fetch weather.</h3>";

    }

}
//==============================
// Recent Searches
//==============================

let recentCities = JSON.parse(localStorage.getItem("recentCities")) || [];

function saveRecentCity(city){

    city = city.trim();

    // Remove duplicate if already exists
    recentCities = recentCities.filter(c => c !== city);

    // Add newest city to the front
    recentCities.unshift(city);

    // Keep only 5 cities
    if(recentCities.length > 5){

        recentCities.pop();

    }

    localStorage.setItem(

        "recentCities",

        JSON.stringify(recentCities)

    );

    displayRecentCities();

}

function displayRecentCities(){

    const container = document.getElementById("recentSearches");

    container.innerHTML = "";

    recentCities.forEach(city=>{

        const chip = document.createElement("div");

        chip.className = "search-chip";

        chip.textContent = city;

        chip.onclick = function(){

            cityInput.value = city;

            getWeather();

        };

        container.appendChild(chip);

    });

}

// Show recent searches when page loads
displayRecentCities();

//==================================================
// DISPLAY 5-DAY FORECAST
//==================================================

function displayForecast(forecastList){

    const forecastContainer =
        document.getElementById("forecastContainer");

    forecastContainer.innerHTML = "";

    // Select one forecast around 12:00 PM each day
    const dailyForecasts = forecastList.filter(item =>
        item.dt_txt.includes("12:00:00")
    );

    dailyForecasts.forEach(day => {

        const date = new Date(day.dt_txt);

        const dayName = date.toLocaleDateString("en-US", {
            weekday: "short"
        });

        const icon = day.weather[0].icon;

        const temp = Math.round(day.main.temp);

        const condition = day.weather[0].main;

        forecastContainer.innerHTML += `

        <div class="forecast-card">

            <div class="forecast-day">${dayName}</div>

            <img src="https://openweathermap.org/img/wn/${icon}@2x.png">

            <div class="forecast-temp">${temp}°C</div>

            <div class="forecast-condition">${condition}</div>

        </div>

        `;

    });

}