function WeatherInfo({ weather }) {
  return (
    <div className="left">
      <p className="date">Weather Info</p>

      <div className="temp-row">
        <div className="icon">☁️</div>

        <h1>
          {weather?.main?.temp ? Math.round(weather.main.temp) : 72}
          °C
        </h1>
      </div>

      <h2>{weather?.weather?.[0]?.main || "Cloudy"}</h2>

      <div className="details">
        <div>
          <p>Humidity</p>
          <h3>{weather?.main?.humidity || 45}%</h3>
        </div>

        <div>
          <p>Wind</p>
          <h3>{weather?.wind?.speed || 19.2} km/h</h3>
        </div>
      </div>
    </div>
  );
}

export default WeatherInfo;