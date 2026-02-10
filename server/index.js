const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { evaluateConditions } = require('./services/ruleEngine');
const { getWeatherData } = require('./utils/mockData');

// In-memory store for the latest sensor readings
let latestSensorData = {
    soilMoisture: 50.0,
    temperature: 25.0,
    humidity: 60.0
};

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// Content-Type check middleware
app.use((req, res, next) => {
    if (req.method === 'POST' && !req.is('application/json')) {
        return res.status(400).json({ error: 'Expects application/json' });
    }
    next();
});

// API Endpoint for IoT Devices to send data
app.post('/api/sensors', (req, res) => {
    const { soilMoisture, temperature, humidity } = req.body;

    if (soilMoisture !== undefined && temperature !== undefined && humidity !== undefined) {
        latestSensorData = {
            soilMoisture: parseFloat(soilMoisture),
            temperature: parseFloat(temperature),
            humidity: parseFloat(humidity)
        };
        console.log('Sensor data updated:', latestSensorData);
        res.json({ status: 'success', message: 'Data received' });
    } else {
        res.status(400).json({ error: 'Missing sensor parameters' });
    }
});

// API Endpoint to get recommendations
app.post('/api/recommendations', (req, res) => {
    try {
        const farmerInput = req.body;

        // validate input
        if (!farmerInput || !farmerInput.crop) {
            return res.status(400).json({ error: 'Invalid input. Crop details required.' });
        }

        // Use the stored sensor data instead of random generation
        const sensorData = latestSensorData;
        const weatherData = getWeatherData();

        const recommendations = evaluateConditions(farmerInput, sensorData, weatherData);

        res.json({
            status: 'success',
            data: {
                sensorData,
                weatherData,
                recommendations
            }
        });
    } catch (error) {
        console.error('Error processing request:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
