import React, { useState, useEffect } from 'react';
import './WeatherForecast.css'; // Optional: for styling

function WeatherForecast() {
    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);





    // Replace with your actual API key and location
    const apiKey = 'YOUR_API_KEY';
    const city = 'London';
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;




    useEffect(() => {
        const fetchWeatherData = async () => {
            try {
                const response = await fetch(apiUrl);
                if (!response.ok) {
                    throw new Error('Failed to fetch weather data');
                }
                const data = await response.json();
                setWeatherData(data);
                setLoading(false);
            } catch (error) {
                setError(error.message);
                setLoading(false);
            }
        };

        fetchWeatherData();
    }, [apiUrl]);

    if (loading) {
        return <div className="loading">Loading weather data...</div>;
    }

    if (error) {
        return <div className="error">Error: {error}</div>;
    }

    return (
        <div className="weather-forecast">
            <h2>Weather Forecast for {weatherData.name}</h2>
            <div className="weather-details">
                <p><strong>Temperature:</strong> {weatherData.main.temp}°C</p>
                <p><strong>Weather:</strong> {weatherData.weather[0].description}</p>
                <p><strong>Humidity:</strong> {weatherData.main.humidity}%</p>
                <p><strong>Wind Speed:</strong> {weatherData.wind.speed} m/s</p>
            </div>
        </div>
    );
}

export default WeatherForecast;