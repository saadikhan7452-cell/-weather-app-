import React, { useState } from 'react';
import './App.css';

export default function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getRealWeatherDetails = (code) => {
    if (code === 0) return { text: "Clear Sky", icon: "01d" };
    if (code === 1 || code === 2) return { text: "Partly Cloudy", icon: "02d" };
    if (code === 3) return { text: "Overcast", icon: "04d" };
    if (code >= 45 && code <= 48) return { text: "Foggy", icon: "50d" };
    if (code >= 51 && code <= 67) return { text: "Rainy", icon: "10d" };
    if (code >= 71 && code <= 77) return { text: "Snowy", icon: "13d" };
    if (code >= 95) return { text: "Thunderstorm", icon: "11d" };
    return { text: "Variable", icon: "03d" };
  };

  const fetchWeather = async (e) => {
    e.preventDefault();
    if (!city.trim()) return;

    setLoading(true);
    setError(null);
    setWeather(null);

    try {
      const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;
      const geoResponse = await fetch(geoUrl);
      const geoData = await geoResponse.json();

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error("Invalid city. Please check the spelling and try again.");
      }

      const { latitude, longitude, name } = geoData.results[0];

      // 🛑 STRICT MATCH CHECK: Agar likha hua naam aur API ka naam match nahi karta, toh error do!
      const searchedCity = city.toLowerCase().trim();
      const returnedCity = name.toLowerCase();
      
      if (!returnedCity.includes(searchedCity)) {
         throw new Error("Invalid city. Please check the spelling and try again.");
      }

      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code`;
      const weatherResponse = await fetch(weatherUrl);

      if (!weatherResponse.ok) {
        throw new Error("Network failure or server error.");
      }

      const weatherData = await weatherResponse.json();
      const current = weatherData.current;
      
      const weatherDetails = getRealWeatherDetails(current.weather_code);

      setWeather({
        name: name,
        temp: current.temperature_2m,
        humidity: current.relative_humidity_2m,
        condition: weatherDetails.text,
        icon: `https://openweathermap.org/img/wn/${weatherDetails.icon}@4x.png` 
      });

    } catch (err) {
      setError(err.message || "Failed to fetch weather data due to network issues.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="weather-app">
      <div className="weather-card">
        <h1>Weather Dashboard</h1>
        
        <form onSubmit={fetchWeather} className="search-form">
          <input 
            type="text" 
            placeholder="Enter city name (e.g. Karachi, London)" 
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button type="submit" disabled={loading}>Search</button>
        </form>

        {loading && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Fetching live weather...</p>
          </div>
        )}

        {error && (
          <div className="error-state">
            <p>⚠️ {error}</p>
          </div>
        )}

        {weather && !loading && !error && (
          <div className="success-state">
            <h2>{weather.name}</h2>
            <img src={weather.icon} alt={weather.condition} className="weather-icon"/>
            <h1 className="temp">{Math.round(weather.temp)}°C</h1>
            <div className="weather-details">
              <p><span>Condition:</span> {weather.condition}</p>
              <p><span>Humidity:</span> {weather.humidity}%</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}