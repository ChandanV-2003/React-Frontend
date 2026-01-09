import axios from "axios";
import { useState } from "react";
export default function UserDetails() {
    const [id, setId] = useState("")
    const [user, setUser] = useState(null)
    const [error, setError] = useState("")
    const handleSubmit = (e) => {
        e.preventDefault();

        axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then((response) => {
                const data = response.data
                setUser(data)
            })
            .catch((err) => {
                setError(err.message)
            })
    }

    return(
        <div>
            <h2>User Details</h2>
            <form onSubmit={handleSubmit}>
                <input type="text"
                    placeholder="Enter User ID"
                    value={id}
                    onChange={(e) => {setId(e.target.value)}}/>
                <input type="submit" />
            </form>

            {error && <p>{error}</p>}

            {user && (
                <div>
                    <h3>User info</h3>
                    <p>ID: {user?.id} </p>
                    <p>Name: {user?.name} </p>
                    <p>Email: {user?.email} </p>
                </div>
            )}

        </div>
    )
}