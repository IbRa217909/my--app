// import "./App.css";
// import { useState, useEffect } from "react";
// import axios from "axios";

// function App() {
//   const [city, setCity] = useState("London");
//   const [weather, setWeather] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const API_KEY = "1b342bc11190d17c85dc31c91c4eace8";

//   const getWeather = async () => {
//     setLoading(true);
//     try {
//       const response = await axios.get(
//         `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
//       );

//       setWeather(response.data);
//     } catch (error) {
//       console.log(error);
//       alert("City not found ya network issue ❌");
//     }
//     setLoading(false);
//   };

//   useEffect(() => {
//     getWeather();
//   }, []);

//   return (
//     <div className="app">
//       <div className="container">

//         {/* TOP */}
//         <div className="top">
//           <label>Your city</label>
//           <input
//             type="text"
//             value={city}
//             onChange={(e) => setCity(e.target.value)}
//           />
//           <button onClick={getWeather}>Search</button>
//         </div>

//         {loading && <p>Loading...</p>}

//         {/* MAIN */}
//         <div className="main">

//           {/* LEFT */}
//           <div className="left">
//             <p className="date">Weather Info</p>

//             <div className="temp-row">
//               <div className="icon">☁️</div>
//               <h1>
//                 {weather?.main?.temp
//                   ? Math.round(weather.main.temp)
//                   : 72}
//                 °C
//               </h1>
//             </div>

//             <h2>
//               {weather?.weather?.[0]?.main || "Cloudy"}
//             </h2>

//             <div className="details">
//               <div>
//                 <p>Humidity</p>
//                 <h3>{weather?.main?.humidity || 45}%</h3>
//               </div>

//               <div>
//                 <p>Wind</p>
//                 <h3>{weather?.wind?.speed || 19.2} km/h</h3>
//               </div>
//             </div>
//           </div>

//           {/* RIGHT */}
//           <div className="right">
//             <p className="title">Temperature</p>

//             {/* SAFE GRAPH (temporary) */}
//             <div className="graph">Graph</div>

//             {/* CARDS */}
//             <div className="cards">
//               <div className="card active">
//                 <p>Today</p>
//                 <div>☁️</div>
//                 <p>30%</p>
//               </div>

//               <div className="card">
//                 <p>Tomorrow</p>
//                 <div>☁️</div>
//                 <p>36%</p>
//               </div>

//               <div className="card">
//                 <p>Next</p>
//                 <div>☀️</div>
//                 <p>20%</p>
//               </div>
//             </div>

//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;












// import "./App.css";
// import { useState, useEffect } from "react";
// import axios from "axios";

// function App() {
//   const [city, setCity] = useState("London");
//   const [weather, setWeather] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const API_KEY = "1b342bc11190d17c85dc31c91c4eace8";

//   const getWeather = async () => {
//     setLoading(true);

//     try {
//       const response = await axios.get(
//         `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
//       );

//       setWeather(response.data);
//     } catch (error) {
//       console.log(error);
//       alert("City not found ya network issue ❌");
//     }

//     setLoading(false);
//   };

//   useEffect(() => {
//     getWeather();
//   }, []);

//   return (
//     <div className="app">
//       <div className="container">
//         <div className="top">
//           <label>Your city</label>

//           <input
//             type="text"
//             value={city}
//             onChange={(e) => setCity(e.target.value)}
//           />

//           <button onClick={getWeather}>Search</button>
//         </div>

//         {loading && <p>Loading...</p>}

//         <div className="main">
//           <div className="left">
//             <p className="date">Weather Info</p>

//             <div className="temp-row">
//               <div className="icon">☁️</div>

//               <h1>
//                 {weather?.main?.temp
//                   ? Math.round(weather.main.temp)
//                   : 72}
//                 °C
//               </h1>
//             </div>

//             <h2>{weather?.weather?.[0]?.main || "Cloudy"}</h2>

//             <div className="details">
//               <div>
//                 <p>Humidity</p>
//                 <h3>{weather?.main?.humidity || 45}%</h3>
//               </div>

//               <div>
//                 <p>Wind</p>
//                 <h3>{weather?.wind?.speed || 19.2} km/h</h3>
//               </div>
//             </div>
//           </div>

//           <div className="right">
//             <p className="title">Forecast</p>

//            <div className="cards">
//   <div className="card active">
//     <p>Today</p>
//     <div>☁️</div>
//     <p>{weather?.main?.humidity || 30}%</p>
//   </div>

//   <div className="card">
//     <p>Temperature</p>
//     <div>🌡️</div>
//     <p>
//       {weather?.main?.temp
//         ? Math.round(weather.main.temp)
//         : 72}
//       °C
//     </p>
//   </div>

//   <div className="card">
//     <p>Wind</p>
//     <div>💨</div>
//     <p>{weather?.wind?.speed || 19.2} km/h</p>
//   </div>
// </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;











import "./App.css";
import { useState, useEffect } from "react";
import axios from "axios";

import SearchBox from "./components/SearchBox";
import WeatherInfo from "./components/WeatherInfo";
import ForecastCards from "./components/ForecastCards";

function App() {
  const [city, setCity] = useState("London");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_KEY = "1b342bc11190d17c85dc31c91c4eace8";

  const getWeather = async () => {
    if (city.trim() === "") {
      alert("Please enter city name");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      setWeather(response.data);
    } catch (error) {
      console.log(error);
      alert("City not found, please try again");
    }

    setLoading(false);
  };

  useEffect(() => {
    getWeather();
  }, []);

  return (
    <div className="app">
      <div className="container">
        <SearchBox city={city} setCity={setCity} getWeather={getWeather} />

        {loading && <p className="loading">Loading...</p>}

        <div className="main">
          <WeatherInfo weather={weather} />
          <ForecastCards weather={weather} />
        </div>
      </div>
    </div>
  );
}

export default App;