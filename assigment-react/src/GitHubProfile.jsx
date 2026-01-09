import {useState} from "react";
import axios from "axios"
export default function GitHubProfile() {
    const [username, setUserName] = useState("")
    const [user, setUser] = useState(null)
    const [error, setError] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault();

        setError("");
        setUser(null)

        axios.get(`https://api.github.com/users/${username}`)
        .then((response) => {
            console.log(response.data)
            const data = response.data
            setUser(data)
        })
        .catch((err) => {
            setError(err.message)
        })
    }

    return(
        <div>
            <h2>GitHub Profile</h2>
            <form onSubmit={handleSubmit}>
                <input 
                type="text"
                placeholder="Enter Username"
                value={username}
                onChange={(e) => setUserName(e.target.value)}/>
                <input type="submit" />
            </form>

            {error && (<p>{error}</p>)}

            {user && (
                <div>
                    <h3>{user.name} </h3>
                    <img src={user.avatar_url}/>
                </div>
            )}
        </div>
    )
}