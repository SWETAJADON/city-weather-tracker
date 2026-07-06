const BaseURL = "https://api.weatherapi.com/v1/current.json?key=1d732c06569a4a93928113804262906";

export const getweatherdata = async (city) => {
    try {
        const response = await fetch(
            `${BaseURL}&q=${city}&aqi=yes`
        );

        const data = await response.json();

        if (data.error) {
            throw new Error(data.error.message);
        }

        return data;
    }
    catch (error) {
        console.log(error.message);

        return {
            error: true,
            message: error.message
        };
    }
}