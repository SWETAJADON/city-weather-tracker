import { useEffect, useState } from 'react';
import { useWeatherData } from './context/Weatherdatacontext';
import './App.css';
import Card from './components/Card';
import Input from './components/Input';
import Button from './components/Button';

function App() {

    const [city, setCity] = useState("");

    const { fetchWeather } = useWeatherData();

    const { setWeatherdata } = useWeatherData();

useEffect(() => {
    fetchWeather("London");
}, []);

    return (
        <div className='app'>
            <h1>Weather Forecast</h1>

            <div className="search-container">
                <Input
                    placeholder="Search here"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                />

                <Button
                    value="Search"
                    onClick={() => fetchWeather(city)}
                />
            </div>

            <Card />

            <Button
                value="Refresh"
                onClick={() =>  fetchWeather("London")}
            />
        </div>
    );
}

export default App;