import { useEffect, useState } from "react";
import axios from "axios";

export default function CountryInfo() {
    const [countries, setCountries] = useState([]);
    const [selectedCountry, setSelectedCountry] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        axios
            .get(
                "https://restcountries.com/v3.1/all?fields=name,capital,population,cca3"
            )
            .then((response) => {
                setCountries(response.data);
            })
            .catch((err) => {
                console.error(err);
                setError(err.message);
            });
    }, []);

    const handleChange = (e) => {
        const country = countries.find(
            (c) => c.name.common === e.target.value
        );
        setSelectedCountry(country);
    };

    return (
        <div>
            <h2>Select a Country</h2>

            {error && <p style={{ color: "red" }}>{error}</p>}

            <select onChange={handleChange} defaultValue="">
                <option value="" disabled>
                    -- Select Country --
                </option>

                {countries.map((country) => (
                    <option key={country.cca3} value={country.name.common}>
                        {country.name.common}
                    </option>
                ))}
            </select>

            {selectedCountry && (
                <div style={{ marginTop: "20px" }}>
                    <h3>{selectedCountry.name.common}</h3>
                    <p>
                        <strong>Capital:</strong>{" "}
                        {selectedCountry.capital
                            ? selectedCountry.capital[0]
                            : "N/A"}
                    </p>
                    <p>
                        <strong>Population:</strong>{" "}
                        {selectedCountry.population.toLocaleString()}
                    </p>
                </div>
            )}
        </div>
    );
}
