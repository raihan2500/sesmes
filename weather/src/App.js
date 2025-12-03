import logo from './logo.svg';
import './App.css';
import { use, useState } from 'react';

const api = {
  key:'45a51c8dc3752912fc2fdc58623916da',
  base: 'https://api.openweathermap.org/data/2.5/',
}

function App() {
  const [search, setSearch] = useState("");
  const [weather, setWeather] = useState({});
  const searchPressed = ()=>{
    let str = `${api.base}weather?q=${search}&units=metric&APPID=${api.key}`;
    fetch(str)
    .then((res) => res.json())
    .then((result) => {
      setWeather(result);
      console.log(result);
    });

  };
  return (
    <div className="App">
      <header className="App-header">
        <h1>Weather app</h1>
        <div id='inputcity'>
          <input 
            type="text" placeholder='Enter city name.'
            onChange={(e)=>{setSearch(e.target.value)}}
            />
          <button onClick={searchPressed}>Search</button>
        </div>


      {typeof weather.main != "undefined" ?(
        <div className='text'>
          <p>{weather.name}</p>
          <p>{weather.main.temp}</p>
          <p>{weather.weather[0].main} </p>
          <p>({weather.weather[0].description})</p>
        </div>
        ):
        ("")
        } 
          
      </header>
    </div>
  );
}

export default App;

