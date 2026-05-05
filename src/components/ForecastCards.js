function ForecastCards({ weather }) {
  return (
    <div className="right">
      <p className="title">Forecast</p>

      <div className="cards">
        <div className="card active">
          <p>Today</p>
          <div>☁️</div>
          <p>{weather?.main?.humidity || 30}%</p>
        </div>

        <div className="card">
          <p>Temperature</p>
          <div>🌡️</div>
          <p>
            {weather?.main?.temp ? Math.round(weather.main.temp) : 72}
            °C
          </p>
        </div>

        <div className="card">
          <p>Wind</p>
          <div>💨</div>
          <p>{weather?.wind?.speed || 19.2} km/h</p>
        </div>
      </div>
    </div>
  );
}

export default ForecastCards;