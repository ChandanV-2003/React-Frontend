import axios from 'axios'
import {useState} from 'react'
export default function CityWeather() {
    const [city, setCity] = useState("")
    const [weather, setWeather] = useState(null)
    const [error, setError] = useState("")


    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(city)
        setWeather("")
        setCity("")

        axios.get(`http://api.openweathermap.org/data/2.5/weather?q=${city}&appid=5098ac26ddcca8fbd6e5b9387f672dcf`)
            .then((response) => {
                console.log(response.data)
                setWeather(response.data)
                setError("")
            })
            .catch((err) => {
                setError(err.message)
            })
    }

    return (
        <div>
            <h2>Current Weather</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Enter City"
                    onChange={(e) => setCity(e.target.value)}/>
                <input type="submit" value="Get Weather"/>

                {error && <p>{error}</p>}

                {weather && (
                    <div>
                        <h3>{weather.name}</h3>
                        <p>Tempeature: {(weather.main.temp - 273.15).toFixed(2)} C</p>
                        <p>Humidity: {weather.main.humidity}</p>
                    </div>
                )}

            </form>
        </div>
    )
}