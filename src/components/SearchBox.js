function SearchBox({ city, setCity, getWeather }) {
  return (
    <div className="top">
      <label>Your city</label>

      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={getWeather}>Search</button>
    </div>
  );
}

export default SearchBox;