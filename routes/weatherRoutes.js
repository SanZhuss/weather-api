const express = require("express");
const router = express.Router();

const weatherController = require("../controller/weatherController");
const validateWeather = require("../middleware/validateWeather")

router.get("/weather", weatherController.getWeather)

router.get("/cities/:city", weatherController.getCity);

router.post("/weather", validateWeather, weatherController.addWeather);

router.get("/test-error", (req, res, next) => {
    next(new Error("This is a test error"));
});

module.exports = router;