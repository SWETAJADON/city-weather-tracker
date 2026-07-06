import React, { useState, createContext, useContext } from "react";
import { getweatherdata } from "../Api/Weatherdataapi";

export const Weatherdatacontext = createContext(null);

export const useWeatherData = () => {
    return useContext(Weatherdatacontext);
};

export const Weatherdataprovider = ({ children }) => {
    const [weatherdata, setWeatherdata] = useState(null);

    const fetchWeather = async (city) => {
        const data = await getweatherdata(city);
        setWeatherdata(data);
    };

    return (
        <Weatherdatacontext.Provider
            value={{
                weatherdata,
                setWeatherdata,
                fetchWeather
            }}
        >
            {children}
        </Weatherdatacontext.Provider>
    );
};

export default Weatherdatacontext;