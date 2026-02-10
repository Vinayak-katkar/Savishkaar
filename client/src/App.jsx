import React, { useState } from 'react';
import FarmerForm from './components/FarmerForm';
import Dashboard from './components/Dashboard';

function App() {
  const [step, setStep] = useState('form'); // 'form' or 'dashboard'
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFormSubmit = async (formData) => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/recommendations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch recommendations');
      }

      const result = await response.json();
      setData(result.data);
      setStep('dashboard');
    } catch (err) {
      console.error(err);
      setError('Could not connect to the server. Please ensure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setStep('form');
    setData(null);
  };

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="brand">🌱 AgriAdvisor</div>
      </nav>

      <main className="main-content">
        {error && <div className="error-banner">{error}</div>}

        {step === 'form' && (
          <FarmerForm onSubmit={handleFormSubmit} loading={loading} />
        )}

        {step === 'dashboard' && data && (
          <Dashboard data={data} onReset={handleReset} />
        )}
      </main>

      <footer className="footer">
        <p>&copy; 2026 Smart Agritech Advisory System</p>
      </footer>
    </div>
  );
}

export default App;
