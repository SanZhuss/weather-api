const express = require("express");
const router = express.Router();

const weatherController = require("../controller/weatherController");
const validateWeather = require("../middleware/validateWeather")

router.get("/weather", weatherController.getWeather)

router.get("/cities/:city", weatherController.getCity);

router.post("/weather", validateWeather, weatherController.addWeather);

module.exports = router;