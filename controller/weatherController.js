const weatherData = require("../data/weatherData.json")

const getWeather = (req, res) => {
    const city = req.query.city;

    if (typeof city !== 'string' || !city.trim()) {
        return res.status(400).json({ error: 'city is required' });
    }

    const normalizedCity = city.trim().toLowerCase();

    const weather = weatherData.findLast(weather => weather.city.toLowerCase() === normalizedCity);

    if (!weather) return res.status(404).json({ error: "City not found" });

    res.status(200).json(weather);
};

const getCity = (req, res) => {

    const city = req.params.city;

    if (typeof city !== 'string' || !city.trim()) {
        return res.status(400).json({ error: 'city is required' });
    }

    const normalizedCity = city.trim().toLowerCase();

    const weather = weatherData.find(weather => weather.city.toLowerCase() === normalizedCity);

    if (!weather) return res.status(404).json({ error: "City not found" });

    const cityInfo = {
        city: weather.city,
        countryCode: weather.countryCode,
        latitude: weather.latitude,
        longitude: weather.longitude
    }

    res.status(200).json(cityInfo);

};

const addWeather = (req, res) => {
    const { city, temperatureC, description, humidity, windSpeedMps } = req.body;

    const existingCity = weatherData.find(
        weather => weather.city.toLowerCase() === city.trim().toLowerCase()
    );

    if (!existingCity) {
        return res.status(404).json({ error: "City not found" });
    }

    const newWeather = {
        city: existingCity.city,
        countryCode: existingCity.countryCode,
        latitude: existingCity.latitude,
        longitude: existingCity.longitude,
        temperatureC,
        description: description.trim(),
        humidity,
        windSpeedMps
    };

    weatherData.push(newWeather);

    res.status(201).json(newWeather);
};

module.exports = { getWeather, getCity, addWeather };