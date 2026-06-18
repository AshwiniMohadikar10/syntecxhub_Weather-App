const apiKey = "9943931f7402445893f75151261206";

const searchBtn = document.getElementById("searchbtn");
const cityInput = document.getElementById("city");

/* ==========================
   DATE & DAY
========================== */

function updateDate() {
    const now = new Date();

    const day = now.toLocaleDateString("en-US", {
        weekday: "long"
    });

    const date = now.toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    const dayElement = document.querySelector(".day");
    const dateElement = document.querySelector(".date");

    if (dayElement) dayElement.textContent = day;
    if (dateElement) dateElement.textContent = date;
}

updateDate();

/* ==========================
   WEATHER FUNCTION
========================== */

async function getWeather(city) {

    try {

        const apiUrl =
            `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=2&aqi=no&alerts=no`;

        const response = await fetch(apiUrl);
        const data = await response.json();

        if (data.error) {
            alert("City not found!");
            return;
        }

        /* Current Weather */

        const temp = document.querySelector(".temp");
        const cityName = document.querySelector(".city-name");
        const description = document.querySelector(".description");
        const humidity = document.querySelector(".humidity");
        const wind = document.querySelector(".wind");
        const country = document.querySelector(".country");
        const feelslike = document.querySelector(".feelslike");
        const localtime = document.querySelector(".localtime");

        if (temp)
            temp.textContent =
                Math.round(data.current.temp_c) + "°C";

        if (cityName)
            cityName.textContent =
                data.location.name;

        if (description)
            description.textContent =
                data.current.condition.text;

        if (humidity)
            humidity.textContent =
                data.current.humidity + "%";

        if (wind)
            wind.textContent =
                Math.round(data.current.wind_kph) + " km/h";

        if (country)
            country.textContent =
                data.location.country;

        if (feelslike)
            feelslike.textContent =
                Math.round(data.current.feelslike_c) + "°C";

        if (localtime)
            localtime.textContent =
                data.location.localtime;

        /* Tomorrow Forecast */

        const tomorrow =
            data.forecast.forecastday[1];

        const tomorrowCondition =
            document.querySelector(".tomorrow-condition");

        const tomorrowTemp =
            document.querySelector(".tomorrow-temp");

        const tomorrowIcon =
            document.querySelector(".tomorrow-icon");

        if (tomorrowCondition)
            tomorrowCondition.textContent =
                tomorrow.day.condition.text;

        if (tomorrowTemp)
            tomorrowTemp.innerHTML =
                `
                Max: ${Math.round(tomorrow.day.maxtemp_c)}°C
                <br>
                Min: ${Math.round(tomorrow.day.mintemp_c)}°C
                `;

        if (tomorrowIcon)
            tomorrowIcon.src =
                "https:" + tomorrow.day.condition.icon;

        /* Main Weather Icon */

        const weatherIcon =
            document.querySelector(".weather-icon");

        if (!weatherIcon) return;

        const condition =
            data.current.condition.text.toLowerCase();

        if (
            condition.includes("clear") ||
            condition.includes("sunny")
        ) {

            weatherIcon.src =
                "images/clear-sky.png";

        } else if (
            condition.includes("cloud")
        ) {

            weatherIcon.src =
                "images/clouds.png";

        } else if (
            condition.includes("rain") ||
            condition.includes("drizzle") ||
            condition.includes("thunder")
        ) {

            weatherIcon.src =
                "images/rain.png";

        } else if (
            condition.includes("snow")
        ) {

            weatherIcon.src =
                "images/snow.png";

        } else if (
            condition.includes("mist") ||
            condition.includes("fog") ||
            condition.includes("haze")
        ) {

            weatherIcon.src =
                "images/mist.png";

        } else {

            weatherIcon.src =
                "images/clouds.png";
        }

    } catch (error) {

        console.error(error);
        alert("Something went wrong!");
    }
}

/* ==========================
   SEARCH BUTTON
========================== */

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if (city !== "") {
        getWeather(city);
    }
});

/* ==========================
   ENTER KEY SUPPORT
========================== */

cityInput.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {

        const city =
            cityInput.value.trim();

        if (city !== "") {
            getWeather(city);
        }
    }
});

/* ==========================
   DEFAULT CITY
========================== */

getWeather("Nagpur");