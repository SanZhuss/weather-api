const validateWeather = (req, res, next) => {

    if (!req.body || typeof req.body !== "object") {
        return res.status(400).json({ error: "Invalid request body" });
    }

    const { city, temperatureC, description, humidity, windSpeedMps } = req.body;

    if (typeof city !== "string" || !city.trim()) {
        return res.status(400).json({ error: "City is required" });
    }

    if (!Number.isFinite(temperatureC)) {
        return res.status(400).json({ error: "Temperature must be a finite number" });
    }

    if (typeof description !== "string" || !description.trim()) {
        return res.status(400).json({ error: "Description is required" });
    }

    if (!Number.isFinite(humidity) || humidity < 0 || humidity > 100) {
        return res.status(400).json({ error: "Humidity must be between 0 and 100" });
    }

    if (!Number.isFinite(windSpeedMps) || windSpeedMps < 0) {
        return res.status(400).json({ error: "Wind speed must be nonnegative" });
    }

    next();
};

module.exports = validateWeather;