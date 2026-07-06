import React from "react";
import { useWeatherData } from "../context/Weatherdatacontext";

const Card = () => {
    const { weatherdata } = useWeatherData();

    return (
        <div className="card">
            <img src={weatherdata?.current?.condition?.icon} />

            <h2>
                {weatherdata?.current?.temp_c}°C
            </h2>

            <h5>
                {weatherdata?.location?.name},
                {weatherdata?.location?.region},
                {weatherdata?.location?.country}
            </h5>
        </div>
    );
};

export default Card;