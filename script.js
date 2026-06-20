async function getWeather() {

    const city = document.getElementById("cityInput").value;

    if (!city) return;

    const result = document.getElementById("weatherResult");

    try {

        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
        );

        const geoData = await geoResponse.json();

        if (!geoData.results) {
            result.innerHTML = "<p>City not found.</p>";
            return;
        }

        const { latitude, longitude, name, country } = geoData.results[0];

        const weatherResponse = await fetch(
`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
);
        const weatherData = await weatherResponse.json();

        result.innerHTML = `
    <h2>${name}, ${country}</h2>
    <p>🌡 Temperature: ${weatherData.current.temperature_2m} °C</p>
    <p>💧 Humidity: ${weatherData.current.relative_humidity_2m}%</p>
    <p>🌬 Wind Speed: ${weatherData.current.wind_speed_10m} km/h</p>
`;
    } catch (error) {
        result.innerHTML = "<p>Error fetching weather data.</p>";
    }
}