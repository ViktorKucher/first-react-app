import { useEffect, useState } from "react";

const weatherApi = async (city) =>
  await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=712424f231e5bfae1ef4c139cbe20e95`
  );

export const WeatherPage = () => {
  const [city, setCity] = useState("Kiev");
  const [weather, setWeather] = useState(null);
  const [isSearched, setIsSearched] = useState(true);
  const fetchWeather = async () => {
    try {
      const response = await weatherApi(city);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching weather data:", error);
      return null;
    }
  };
  useEffect(() => {
    console.log(weather);
  }, [weather]);
  useEffect(() => {
    if (city && isSearched) {
      fetchWeather().then((data) => {
        setWeather(data);
        setIsSearched(false);
      });
    }
  }, [city, isSearched]);

  return (
    <>
      <div>
        <h1>Weather Page</h1>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
        />
        <button onClick={() => setIsSearched(true)}>Get Weather</button>
      </div>
      <div>
        {weather && weather.main ? (
          <div>
            <h2>Weather in {weather.name}</h2>
            <p>Temperature: {(weather.main.temp - 273.15).toFixed(2)} °C</p>
            <p>Humidity: {weather.main.humidity} %</p>
            <p>Conditions: {weather.weather[0].description}</p>
            <p>Wind Speed: {weather.wind.speed} m/s</p>
            <p>Visibility: {weather.visibility / 1000} km</p>
          </div>
        ) : isSearched ? (
          <p>Loading...</p>
        ) : (
          <p>No weather data available.</p>
        )}
      </div>
    </>
  );
};
