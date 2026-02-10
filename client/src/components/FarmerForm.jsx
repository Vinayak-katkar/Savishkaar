import React, { useState } from 'react';

const FarmerForm = ({ onSubmit, loading }) => {
    const [formData, setFormData] = useState({
        crop: '',
        stage: 'Early',
        location: '',
        fertilizer: 'Did not apply',
        fertilizerTime: 'Today',
        pesticide: 'No',
        pesticideTime: 'None'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <div className="form-container fade-in">
            <h2>YieldGuard Input</h2>
            <p className="subtitle">Provide your crop details for personalized advice.</p>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Crop Type</label>
                    <select name="crop" value={formData.crop} onChange={handleChange} required>
                        <option value="">Select Crop</option>
                        <option value="Wheat">Wheat</option>
                        <option value="Rice">Rice</option>
                        <option value="Maize">Maize</option>
                        <option value="Cotton">Cotton</option>
                        <option value="Tomato">Tomato</option>
                        <option value="Potato">Potato</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Growth Stage</label>
                    <select name="stage" value={formData.stage} onChange={handleChange}>
                        <option value="Early">Early (Seedling)</option>
                        <option value="Mid">Mid (Vegetative)</option>
                        <option value="Late">Late (Flowering/Harvest)</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Location</label>
                    <input
                        type="text"
                        name="location"
                        placeholder="e.g., Hyderabad"
                        value={formData.location}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Fertilizer Used</label>
                    <select name="fertilizer" value={formData.fertilizer} onChange={handleChange}>
                        <option value="Did not apply">Did not apply</option>
                        <option value="Urea">Urea</option>
                        <option value="DAP">DAP</option>
                        <option value="MOP">MOP / Potash</option>
                        <option value="NPK">NPK (Mixed)</option>
                        <option value="Organic">Organic Manure</option>
                        <option value="Not sure">Not sure</option>
                    </select>
                </div>

                {formData.fertilizer !== 'Did not apply' && formData.fertilizer !== 'Not sure' && (
                    <div className="form-group">
                        <label>Applied When?</label>
                        <select name="fertilizerTime" value={formData.fertilizerTime} onChange={handleChange}>
                            <option value="Today">Today</option>
                            <option value="1-3 days">1–3 days ago</option>
                            <option value="4-7 days">4–7 days ago</option>
                            <option value=">7 days">More than 7 days ago</option>
                        </select>
                    </div>
                )}

                <div className="form-group">
                    <label>Pesticide Sprayed?</label>
                    <select name="pesticide" value={formData.pesticide} onChange={handleChange}>
                        <option value="No">No</option>
                        <option value="Yes (last 3 days)">Yes (last 3 days)</option>
                        <option value="Yes (last week)">Yes (last week)</option>
                        <option value="Yes (>10 days)">Yes (more than 10 days ago)</option>
                    </select>
                </div>

                <button type="submit" className="submit-btn" disabled={loading}>
                    {loading ? 'Analyzing...' : 'Get Recommendations'}
                </button>
            </form>
        </div>
    );
};

export default FarmerForm;
