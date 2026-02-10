/**
 * Mock Data Generator
 * Simulates IoT sensor readings and Weather API data.
 */

// Simulates real-time sensor data from the field
const getSensorData = () => {
    // Generate random values within realistic agricultural ranges
    const soilMoisture = (Math.random() * (80 - 10) + 10).toFixed(1); // 10% to 80%
    const temp = (Math.random() * (40 - 15) + 15).toFixed(1);         // 15°C to 40°C
    const humidity = (Math.random() * (90 - 30) + 30).toFixed(1);     // 30% to 90%

    return {
        soilMoisture: parseFloat(soilMoisture),
        temperature: parseFloat(temp),
        humidity: parseFloat(humidity)
    };
};

// Simulates weather forecast data
const getWeatherData = () => {
    const conditions = ['Sunny', 'Cloudy', 'Rainy', 'Stormy'];
    const forecast = conditions[Math.floor(Math.random() * conditions.length)];
    
    // Slight variation from current sensor temp for forecast
    const forecastTemp = (Math.random() * (35 - 18) + 18).toFixed(1);

    return {
        condition: forecast,
        forecastTemp: parseFloat(forecastTemp),
        chanceOfRain: forecast === 'Rainy' || forecast === 'Stormy' ? Math.floor(Math.random() * 60 + 40) : Math.floor(Math.random() * 20)
    };
};

module.exports = { getSensorData, getWeatherData };
