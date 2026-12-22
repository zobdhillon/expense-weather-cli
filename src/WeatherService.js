import { ValidationError, NotFoundError, NetworkError } from "./errors.js";

class WeatherService {
    constructor(fetchImpl = fetch) {
        this.fetchImpl = fetchImpl;
    }

    async getWeather(city) {
        if (typeof city !== "string" || !city.trim()) {
            throw new ValidationError("Please enter a valid city name.");
        }

        try {
            const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city.trim())}&count=1`;

            const geoResponse = await this.fetchImpl(geoURL);

            if (!geoResponse.ok) {
                throw new NetworkError("Unable to fetch city information.");
            }

            const geoData = await geoResponse.json();

            if (!geoData.results || geoData.results.length === 0) {
                throw new NotFoundError("City not found.");
            }

            const location = geoData.results[0];

            const weatherURL =
                `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m`;

            const weatherResponse = await this.fetchImpl(weatherURL);

            if (!weatherResponse.ok) {
                throw new NetworkError("Unable to fetch weather data.");
            }

            const weatherData = await weatherResponse.json();

            if (!weatherData.current ||
                typeof weatherData.current.temperature_2m !== "number") {
                throw new NetworkError("Invalid weather response.");
            }

            return {
                city: location.name,
                country: location.country,
                temperature: weatherData.current.temperature_2m,
                humidity: weatherData.current.relative_humidity_2m,
                windSpeed: weatherData.current.wind_speed_10m,
                weatherCode: weatherData.current.weather_code
            };

        } catch (error) {
            if (error instanceof TypeError) {
                throw new NetworkError("Network error. Check your internet connection.");
            }

            throw error;
        }
    }
}

export default WeatherService;
