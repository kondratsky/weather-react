import React, { useState } from 'react';
import './App.css';
import SearchForm from './components/SearchForm.jsx';
import WeatherDisplay from './components/WeatherDisplay.jsx';
import { getWeather } from './services/WeatherService';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (city) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await getWeather(city);
      setWeatherData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Прогноз погоди</h1>
        <SearchForm onSearch={handleSearch} loading={loading} />
        {error && <div className="error-message">{error}</div>}
        {weatherData && <WeatherDisplay data={weatherData} />}
      </header>
    </div>
  );
}

export default App;
