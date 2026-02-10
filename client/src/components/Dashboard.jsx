import React from 'react';

const Dashboard = ({ data, onReset }) => {
    const { sensorData, weatherData, recommendations } = data;

    const getRiskColor = (risk) => {
        switch (risk) {
            case 'High': return 'risk-high';
            case 'Medium': return 'risk-medium';
            case 'Low': return 'risk-low';
            default: return '';
        }
    };

    return (
        <div className="dashboard-container fade-in">
            <header className="dashboard-header">
                <h1>Farming Advisory</h1>
                <button onClick={onReset} className="reset-btn">New Query</button>
            </header>

            <div className="stats-grid">
                <div className="stat-card">
                    <h3>Soil Moisture</h3>
                    <p className="stat-value">{sensorData.soilMoisture}%</p>
                </div>
                <div className="stat-card">
                    <h3>Temperature</h3>
                    <p className="stat-value">{sensorData.temperature}°C</p>
                </div>
                <div className="stat-card">
                    <h3>Humidity</h3>
                    <p className="stat-value">{sensorData.humidity}%</p>
                </div>
                <div className="stat-card weather-card">
                    <h3>Weather Forecast</h3>
                    <p className="stat-value">{weatherData.condition}</p>
                    <span className="sub-stat">{weatherData.forecastTemp}°C | Rain: {weatherData.chanceOfRain}%</span>
                </div>
            </div>

            <section className="recommendations-section">
                <h2>Daily Recommendations</h2>
                {recommendations.length === 0 ? (
                    <p>No specific risks detected. Continue standard practices.</p>
                ) : (
                    <div className="rec-list">
                        {recommendations.map((rec, index) => (
                            <div key={index} className={`rec-card ${getRiskColor(rec.risk)}`}>
                                <div className="rec-header">
                                    <span className="rec-type">{rec.type}</span>
                                    <span className="rec-risk">{rec.risk} Risk</span>
                                </div>
                                <h3>{rec.text}</h3>
                                <p><strong>Why:</strong> {rec.reason}</p>
                                <p><strong>Action:</strong> {rec.action}</p>
                                <p className="consequence"><strong>If ignored:</strong> {rec.consequence}</p>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default Dashboard;
