const apiKey = "YOUR_API_KEY";

async function getWeather(){

const city=document.getElementById("city").value;

if(city==""){
alert("Enter city name");
return;
}

const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

try{

const response=await fetch(url);
const data=await response.json();

if(data.cod!=200){
document.getElementById("weatherResult").innerHTML="City Not Found";
return;
}

document.getElementById("weatherResult").innerHTML=
`
<h3>${data.name}</h3>

<p>🌡 Temperature : ${data.main.temp} °C</p>

<p>☁ Weather : ${data.weather[0].description}</p>

<p>💨 Wind : ${data.wind.speed} m/s</p>

<p>💧 Humidity : ${data.main.humidity}%</p>
`;

if(data.weather[0].main=="Rain"){
document.getElementById("rainAlert").innerHTML=
"⚠ Heavy Rain Alert!";
}
else{
document.getElementById("rainAlert").innerHTML=
"No Heavy Rain Expected";
}

if(data.wind.speed>18){
document.getElementById("cycloneInfo").innerHTML=
"⚠ High Wind Speed. Cyclone-like conditions possible.";
}
else{
document.getElementById("cycloneInfo").innerHTML=
"No Cyclone Warning.";
}

}
catch(error){
console.log(error);
}

}
const apiKey = "YOUR_API_KEY"; // Replace with your OpenWeatherMap API key

async function getWeather() {

    const city = document.getElementById("city").value.trim();

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    const weatherResult = document.getElementById("weatherResult");
    const rainAlert = document.getElementById("rainAlert");
    const cycloneInfo = document.getElementById("cycloneInfo");

    weatherResult.innerHTML = "Loading weather...";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        if (response.status !== 200) {
            weatherResult.innerHTML = `<p style="color:red;">❌ City not found!</p>`;
            rainAlert.innerHTML = "No Data";
            cycloneInfo.innerHTML = "No Data";
            return;
        }

        weatherResult.innerHTML = `
            <h3>📍 ${data.name}, ${data.sys.country}</h3>
            <p>🌡 <b>Temperature:</b> ${data.main.temp} °C</p>
            <p>🤗 <b>Feels Like:</b> ${data.main.feels_like} °C</p>
            <p>☁ <b>Weather:</b> ${data.weather[0].description}</p>
            <p>💧 <b>Humidity:</b> ${data.main.humidity}%</p>
            <p>💨 <b>Wind Speed:</b> ${data.wind.speed} m/s</p>
            <p>🌍 <b>Pressure:</b> ${data.main.pressure} hPa</p>
        `;

        // Rain Alert
        if (
            data.weather[0].main === "Rain" ||
            data.weather[0].main === "Thunderstorm"
        ) {
            rainAlert.innerHTML = "⚠ Heavy Rain Alert!";
        } else {
            rainAlert.innerHTML = "✅ No Heavy Rain Expected";
        }

        // Cyclone Alert
        if (data.wind.speed >= 18) {
            cycloneInfo.innerHTML =
                "⚠ High Wind Speed. Cyclone-like conditions possible.";
        } else {
            cycloneInfo.innerHTML = "✅ No Cyclone Warning.";
        }

    } catch (error) {

        weatherResult.innerHTML =
            "<p style='color:red;'>Unable to fetch weather data.</p>";

        console.error(error);
    }
}