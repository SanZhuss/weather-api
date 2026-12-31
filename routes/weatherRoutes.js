const express = require("express");
const router = express.Router();

const weatherController = require("../controller/weatherController");
const validateWeather = require("../middleware/validateWeather")

// GET weather
router.get("/weather", weatherController.getWeather)

// GET city information
router.get("/cities/:city", weatherController.getCity);

// POST weather
router.post("/weather", validateWeather, weatherController.addWeather);

module.exports = router;