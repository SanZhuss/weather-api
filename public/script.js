const citySelect = document.getElementById("city-select");
const loadWeatherButton = document.getElementById("load-weather");
const infoButton = document.getElementById("info-button");
const weatherSection = document.getElementById("weather-section");
const emptyState = document.getElementById("empty-state");
const cityInfo = document.getElementById("city-info");
const pageError = document.getElementById("page-error");

function showError(message) {
    pageError.textContent = message;
    pageError.hidden = false;
}

function clearError() {
    pageError.textContent = "";
    pageError.hidden = true;
}

function updateUrl(city) {
    const url = new URL(window.location.href);

    if (city) {
        url.searchParams.set("city", city);
    } else {
        url.searchParams.delete("city");
    }

    window.history.pushState({}, "", url);
}

async function fetchJson(url) {
    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || `Request failed (${response.status})`);
    }

    return data;
}

async function loadCities() {
    try {
        const cities = ["Astana", "Almaty", "Shymkent"];

        citySelect.innerHTML = '<option value="">Select a city...</option>';

        for (const city of cities) {
            const option = document.createElement("option");
            option.value = city;
            option.textContent = city;
            citySelect.appendChild(option);
        }

        const urlCity = new URLSearchParams(window.location.search).get("city");
        if (urlCity) {
            const matchingOption = [...citySelect.options].find(
                option => option.value.toLowerCase() === urlCity.trim().toLowerCase()
            );

            if (matchingOption) {
                citySelect.value = matchingOption.value;
                await showCityWeather(matchingOption.value, false);
            } else {
                showError(`City "${urlCity}" is not available.`);
            }
        }
    } catch (error) {
        showError(error.message);
    }
}

async function showCityWeather(city, changeUrl = true) {
    if (!city) {
        showError("Please select a city first.");
        return;
    }

    clearError();
    loadWeatherButton.disabled = true;
    loadWeatherButton.textContent = "Loading...";

    try {
        const weather = await fetchJson(`/api/weather?city=${encodeURIComponent(city)}`);

        document.getElementById("weather-city").textContent = weather.city;
        document.getElementById("weather-location").textContent = weather.countryCode;
        document.getElementById("temperature").textContent = weather.temperatureC;
        document.getElementById("description").textContent = weather.description;
        document.getElementById("humidity").textContent = `${weather.humidity}%`;
        document.getElementById("wind").textContent = `${weather.windSpeedMps} m/s`;

        weatherSection.hidden = false;
        emptyState.hidden = true;
        cityInfo.hidden = true;
        infoButton.setAttribute("aria-expanded", "false");

        if (changeUrl) updateUrl(weather.city);
    } catch (error) {
        showError(error.message);
    } finally {
        loadWeatherButton.disabled = false;
        loadWeatherButton.textContent = "Show weather";
    }
}

async function showCityInfo() {
    const city = citySelect.value;
    if (!city) {
        showError("Please select a city first.");
        return;
    }

    clearError();

    try {
        const info = await fetchJson(`/api/cities/${encodeURIComponent(city)}`);

        document.getElementById("info-city").textContent = info.city;
        document.getElementById("info-country").textContent = info.countryCode;
        document.getElementById("info-latitude").textContent = info.latitude;
        document.getElementById("info-longitude").textContent = info.longitude;

        cityInfo.hidden = !cityInfo.hidden;
        infoButton.setAttribute("aria-expanded", String(!cityInfo.hidden));
    } catch (error) {
        showError(error.message);
    }
}

citySelect.addEventListener("change", () => {
    if (citySelect.value) {
        showCityWeather(citySelect.value);
    }
});

loadWeatherButton.addEventListener("click", () => {
    showCityWeather(citySelect.value);
});

infoButton.addEventListener("click", showCityInfo);

window.addEventListener("popstate", () => {
    const city = new URLSearchParams(window.location.search).get("city");
    if (!city) {
        citySelect.value = "";
        weatherSection.hidden = true;
        cityInfo.hidden = true;
        emptyState.hidden = false;
        clearError();
        return;
    }

    const option = [...citySelect.options].find(
        item => item.value.toLowerCase() === city.toLowerCase()
    );

    if (option) {
        citySelect.value = option.value;
        showCityWeather(option.value, false);
    }
});

loadCities();


const addWeatherForm = document.getElementById("add-weather-form");
const submitWeatherButton = document.getElementById("submit-weather");
const postMessage = document.getElementById("post-message");

addWeatherForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(addWeatherForm);
    const observation = {
        city: formData.get("city"),
        temperatureC: Number(formData.get("temperatureC")),
        description: formData.get("description").trim(),
        humidity: Number(formData.get("humidity")),
        windSpeedMps: Number(formData.get("windSpeedMps"))
    };

    postMessage.textContent = "";
    postMessage.className = "form-message";
    submitWeatherButton.disabled = true;
    submitWeatherButton.textContent = "Submitting...";

    try {
        const response = await fetch("/api/weather", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(observation)
        });

        const result = await response.json();
        if (!response.ok) {
            throw new Error(result.error || `Request failed (${response.status})`);
        }

        postMessage.textContent = "New weather observation added successfully.";
        postMessage.classList.add("success");
        citySelect.value = result.city;
        await showCityWeather(result.city);
        addWeatherForm.reset();
    } catch (error) {
        postMessage.textContent = error.message;
        postMessage.classList.add("error");
    } finally {
        submitWeatherButton.disabled = false;
        submitWeatherButton.textContent = "Add observation";
    }
});
