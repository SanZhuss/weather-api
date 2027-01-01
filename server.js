const express = require("express");
const weatherRoutes = require("./routes/weatherRoutes");
const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(logger);
app.use(express.json());
app.use(express.static("public"));
app.use("/api", weatherRoutes);

app.use((req, res) => {
    res.status(404).json({
        error: "Route not found"
    });
});

app.use(errorHandler);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Running on port: ${PORT}`)
});