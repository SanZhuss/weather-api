const express = require("express");
const weatherRoutes = require("./routes/weatherRoutes");
const logger = require("./middleware/logger");

const app = express();

app.use(logger);
app.use(express.json());
app.use("/api", weatherRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Running on port: ${PORT}`)
});