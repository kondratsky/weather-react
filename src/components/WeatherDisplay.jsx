import React from 'react';
import './WeatherDisplay.css';

const WeatherDisplay = ({ data }) => {
  const getWeatherIcon = (weatherType) => {
    switch (weatherType.toLowerCase()) {
      case 'clear':
        return '☀️';
      case 'clouds':
        return '☁️';
      case 'rain':
        return '🌧️';
      case 'snow':
        return '❄️';
      case 'thunderstorm':
        return '⛈️';
      case 'mist':
      case 'fog':
        return '🌫️';
      default:
        return '🌤️';
    }
  };

  const getWeatherClass = (weatherType) => {
    switch (weatherType.toLowerCase()) {
      case 'clear':
        return 'weather-clear';
      case 'clouds':
        return 'weather-cloudy';
      case 'rain':
        return 'weather-rainy';
      case 'snow':
        return 'weather-snowy';
      case 'thunderstorm':
        return 'weather-stormy';
      default:
        return 'weather-default';
    }
  };

  return (
    <div className={`weather-display ${getWeatherClass(data.weather[0].main)}`}>
      <div className="weather-header">
        <h2>{data.name}</h2>
        <div className="weather-icon">
          {getWeatherIcon(data.weather[0].main)}
        </div>
      </div>
      
      <div className="weather-main">
        <div className="temperature">
          {Math.round(data.main.temp)}°C
        </div>
        <div className="weather-description">
          {data.weather[0].description}
        </div>
      </div>

      <div className="weather-details">
        <div className="detail-item">
          <span className="detail-label">Вологість:</span>
          <span className="detail-value">{data.main.humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Швидкість вітру:</span>
          <span className="detail-value">{data.wind.speed} м/с</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Тиск:</span>
          <span className="detail-value">{data.main.pressure} гПа</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Відчувається як:</span>
          <span className="detail-value">{Math.round(data.main.feels_like)}°C</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherDisplay;
