import { useState } from "react"
import axios from "axios"
import WeatherInfo from "./WeatherInfo"
import WeatherForecast from "./WeatherForecast"

export default function WeatherSearch() {
  const [city, setCity] = useState("")
  const [weather, setWeather] = useState(null)
  const [forecast, setForecast] = useState(null)

  const apiKey = "094780c710fa4efd669f0df8c3991927"

  function handleSubmit(event) {
    event.preventDefault()
    let weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    let forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`

    axios.get(weatherUrl).then((response) => {
      setWeather({
        city: response.data.name,
        temperature: response.data.main.temp,
        wind: response.data.wind.speed,
        humidity: response.data.main.humidity,
        icon: `https://openweathermap.org/img/wn/${response.data.weather[0].icon}@2x.png`,
        description: response.data.weather[0].description,
      })
    })

    axios.get(forecastUrl).then((response) => {
      setForecast(response.data.list)
    })
  }

  return (
    <div className="container">
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="search"
          placeholder="Enter a city.."
          onChange={(e) => setCity(e.target.value)}
          className="search-input"
        />
        <button type="submit" className="search-button">Search</button>
      </form>

      {weather && <WeatherInfo weather={weather} />}
      {forecast && <WeatherForecast forecast={forecast} />}
    </div>
  )
}