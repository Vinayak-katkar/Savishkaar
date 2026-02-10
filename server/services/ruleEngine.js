/**
 * Rule-Based Logic Engine
 * Analyzes inputs to generate recommendations.
 */

const evaluateConditions = (farmerInput, sensorData, weatherData) => {
    const recommendations = [];
    const { crop, stage, fertilizer, fertilizerTime, pesticide, pesticideTime } = farmerInput;
    const { soilMoisture, temperature, humidity } = sensorData;
    const { condition, chanceOfRain } = weatherData;

    // --- IRRIGATION RULES ---
    if (soilMoisture < 30) {
        recommendations.push({
            type: 'Irrigation',
            risk: 'High',
            text: 'Soil moisture is critically low (< 30%).',
            reason: 'Low moisture causes wilting and stunted growth.',
            action: 'Irrigate immediately. Apply water early morning or late evening.',
            consequence: 'Severe yield loss if ignored for 24 hours.'
        });
    } else if (soilMoisture > 80) {
        recommendations.push({
            type: 'Irrigation',
            risk: 'High',
            text: 'Soil moisture is excessive (> 80%).',
            reason: 'Waterlogging suffocates roots and promotes fungal diseases.',
            action: 'Stop irrigation. Ensure proper drainage fields.',
            consequence: 'Root rot and fungal infections likely.'
        });
    }

    // --- FERTILIZER RULES ---
    if (fertilizer === 'Urea' && chanceOfRain > 70) {
        recommendations.push({
            type: 'Fertilizer',
            risk: 'Medium',
            text: 'Heavy rain forecast after Urea application.',
            reason: 'Urea washes away easily (leaching) in rain.',
            action: 'Delay Urea application until rain subsides.',
            consequence: 'Wasted fertilizer and environmental pollution.'
        });
    }

    // --- DISEASE/PEST RULES ---
    if (humidity > 80 && temperature > 25 && temperature < 30) {
        recommendations.push({
            type: 'Disease',
            risk: 'High',
            text: 'High humidity and warm temp detected.',
            reason: 'Ideal conditions for fungal blasts and bacterial blights.',
            action: 'Inspect crop for spots. Apply preventive fungicide if checking early stage.',
            consequence: 'Rapid disease spread across the field.'
        });
    }

    // --- GENERAL WEATHER ALERTS ---
    if (condition === 'Stormy') {
        recommendations.push({
            type: 'Weather',
            risk: 'High',
            text: 'Storm conditions predicted.',
            reason: 'High winds can damage tall crops.',
            action: 'Secure loose equipment. Delay spraying or harvesting.',
            consequence: 'Physical crop damage.'
        });
    }

    // Default "All Good" message if no risks found
    if (recommendations.length === 0) {
        recommendations.push({
            type: 'General',
            risk: 'Low',
            text: 'Conditions are favorable.',
            reason: 'Soil and weather parameters are within optimal ranges.',
            action: 'Continue routine monitoring.',
            consequence: 'N/A'
        });
    }

    return recommendations;
};

module.exports = { evaluateConditions };
