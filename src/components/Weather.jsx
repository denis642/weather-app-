import React, { useEffect, useRef, useState } from 'react'
import './Weather.css'
import search_icon from '../assets/search.png'
import Clear_icon from '../assets/clear.png'
import Cloud_icon from '../assets/cloud.png'
import Drizzle_icon from '../assets/drizzle.png'
import Humidity_icon from '../assets/humidity.png'
import Rain_icon from '../assets/rain.png'
import Snow_icon from '../assets/snow.png'
import Wind_icon from '../assets/wind.png'

const Weather = () => {
    const inputRef = useRef()

    const [weatherData, setWeatherData] = useState(null)

    const allIcons = {
        "01d": Clear_icon,
        "01n": Clear_icon,
        "02d": Cloud_icon,
        "02n": Cloud_icon,
        "03d": Cloud_icon,
        "03n": Cloud_icon,
        "04d": Drizzle_icon,
        "04n": Drizzle_icon,
        "09d": Rain_icon,
        "09n": Rain_icon,
        "10d": Rain_icon,
        "10n": Rain_icon,
        "13d": Snow_icon,
        "13n": Snow_icon,
    }

    const search = async (city) => {
        if(city===""){
            alert("Enter city Name");
            return;
        }
        try {
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`
            const response = await fetch(url)
            const data = await response.json()

            if(!response.ok){
                alert(data.message);
                return;
            }

            const icon = allIcons[data.weather[0].icon] || Clear_icon

            setWeatherData({
                humidity: data.main.humidity,
                windSpeed: data.wind.speed,
                temperature: Math.floor(data.main.temp),
                location: data.name,
                icon: icon
            })

        } catch (error) {
            setWeatherData(false);
            console.error("Error fetching weather data:", error)
        }
    }

    useEffect(() => {
        search("Mexico")
    }, [])

    return (
        <div className="weather">

            <div className="search-bar">
                <input ref={inputRef} type="text" placeholder="search" />
                <img src={search_icon} alt="" onClick={()=>search(inputRef.current.value)} />
            </div>
            {weatherData?<>
            {weatherData && (
                <>
                    <img src={weatherData.icon} alt="" className="weather-icon" />
                    <p className="temperature">{weatherData.temperature}°C</p>
                    <p className="location">{weatherData.location}</p>

                    <div className="weather-data">
                        <div className="col">
                            <img src={Humidity_icon} alt="" />
                            <div>
                                <p>{weatherData.humidity}%</p>
                                <span>Humidity</span>
                            </div>
                        </div>

                        <div className="col">
                            <img src={Wind_icon} alt="" />
                            <div>
                                <p>{weatherData.windSpeed} Km/h</p>
                                <span>Wind speed</span>
                            </div>
                        </div>
                    </div>
                </>
            )}
            </>:<></>}

            
        </div>
    )
}

export default Weather
