// http://api.weatherapi.com/v1/current.json?key=3532b2327da643ff80763723262001&q=Belgaum&aqi=no

let targetLocation = "Belgaum";
let searchForm = document.querySelector('.search-form');
let inputField = document.querySelector(".searchField");
let tempField = document.querySelector(".temp");
let placeField = document.querySelector(".location");

searchForm.addEventListener('submit', function (e) {
    e.preventDefault();
    targetLocation = inputField.value;
    fetchWeatherData(targetLocation);
})
async function fetchWeatherData(location) {
    try {
        let url = `http://api.weatherapi.com/v1/current.json?key=3532b2327da643ff80763723262001&q=${location}&aqi=no`;

        const response = await fetch(url);
        const data = await response.json();
        console.log(data);

        // Update current temperature
        let temperature = data.current.temp_c;
        tempField.innerText = temperature + "°";

        // Update location
        let place = data.location.name;
        placeField.innerText = place;

        // Update date and time
        const timeDate = data.location.localtime;
        const dateObj = new Date(timeDate);
        const options = {
            weekday: "long",
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "numeric",
        };
        const formattedDate = dateObj.toLocaleDateString("en-US", options);
        document.getElementById("datetime-val").innerText = formattedDate;

        // Update condition icon and text
        const conditionText = data.current.condition.text;
        const conditionIcon = data.current.condition.icon;
        document.getElementById("condition-text").innerText = conditionText;
        document.getElementById("condition-icon").src = conditionIcon;

        // Update additional details
        document.getElementById("feels-like-val").innerText =
            data.current.feelslike_c + "°";
        document.getElementById("humidity-val").innerText =
            data.current.humidity + "%";
        document.getElementById("wind-val").innerText =
            data.current.wind_kph + " km/h";
        document.getElementById("visibility-val").innerText =
            data.current.vis_km + " km";
        document.getElementById("uv-val").innerText = data.current.uv;
        document.getElementById("pressure-val").innerText =
            data.current.pressure_mb + " hPa";
    } catch (error) {
        console.error("Error fetching weather data:", error);
        alert("Could not fetch weather data. Please try again.");
    }
}

