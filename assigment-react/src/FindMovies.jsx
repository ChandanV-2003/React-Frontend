import { useState } from "react"
import axios from "axios"
export default function FindMovies() {
    const[movie, setMovie] = useState("")
    const[movies, setMovies] = useState([])
    const [error, setError] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("")

        axios.get(`https://www.omdbapi.com/?s=${movie}&apikey=e1bafd98`)
        .then((response) => {
            if (response.data.Response === "True") {
            setMovies(response.data.Search);
        } else {
            setError(response.data.Error);
            setMovies([]);
        }
    })
    .catch((err) => {
        setError(err.message)
        })
    }

    return(
        <div>
            <h2>Find Movie</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Enter Movie Name" value={movie}
                  onChange={(e) => setMovie(e.target.value)}  />
                <input type="submit" value="Search"/>
            </form>

            {error && <p>{error}</p>}
            <ul>
            {movies.map((ele) => (
                <div key={ele.imdbID}>
                <li><p>{ele.Title} ({ele.Year})</p></li>
                </div>
            ))}
            </ul>

        </div>
    )
}