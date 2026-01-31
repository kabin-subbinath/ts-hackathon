import React, { useState, useEffect } from 'react';
import axios from 'axios';

const MentalHealthModule = () => {
  const [formData, setFormData] = useState({
    sleep_hours: '',
    study_hours: '',
    stress_level: 5,
    anxiety_level: 5,
    mood: 'Neutral'
  });
  const [result, setResult] = useState(null);
  const [dailyTip, setDailyTip] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchDailyTip();
  }, []);

  const fetchDailyTip = async () => {
    try {
      const response = await axios.get('http://localhost:8000/mental-health/daily-tip');
      setDailyTip(response.data.tip);
    } catch (error) {
      console.error("Error fetching tip:", error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        sleep_hours: parseFloat(formData.sleep_hours),
        study_hours: parseFloat(formData.study_hours),
        stress_level: parseInt(formData.stress_level),
        anxiety_level: parseInt(formData.anxiety_level),
        mood: formData.mood
      };
      
      const response = await axios.post('http://localhost:8000/mental-health/assess', payload);
      setResult(response.data);
    } catch (error) {
      console.error("Error assessing mental health:", error);
      alert("Failed to get assessment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="module-container mental-health-container">
      <h2>AI Mental Health & Well-being Support</h2>
      
      {dailyTip && (
        <div className="daily-tip-card">
          <h4>💡 Daily Well-being Tip</h4>
          <p>{dailyTip}</p>
        </div>
      )}

      <div className="assessment-section">
        <h3>Daily Check-in</h3>
        <form onSubmit={handleSubmit} className="mh-form">
          <div className="form-group">
            <label>How many hours did you sleep last night?</label>
            <input 
              type="number" 
              name="sleep_hours" 
              value={formData.sleep_hours} 
              onChange={handleChange} 
              required 
              min="0" max="24"
            />
          </div>

          <div className="form-group">
            <label>How many hours did you study today?</label>
            <input 
              type="number" 
              name="study_hours" 
              value={formData.study_hours} 
              onChange={handleChange} 
              required 
              min="0" max="24"
            />
          </div>

          <div className="form-group">
            <label>Stress Level (1-10): {formData.stress_level}</label>
            <input 
              type="range" 
              name="stress_level" 
              min="1" max="10" 
              value={formData.stress_level} 
              onChange={handleChange} 
            />
          </div>

          <div className="form-group">
            <label>Anxiety Level (1-10): {formData.anxiety_level}</label>
            <input 
              type="range" 
              name="anxiety_level" 
              min="1" max="10" 
              value={formData.anxiety_level} 
              onChange={handleChange} 
            />
          </div>

          <div className="form-group">
            <label>Current Mood:</label>
            <select name="mood" value={formData.mood} onChange={handleChange}>
              <option value="Happy">Happy 😊</option>
              <option value="Neutral">Neutral 😐</option>
              <option value="Sad">Sad 😔</option>
              <option value="Stressed">Stressed 😫</option>
              <option value="Anxious">Anxious 😰</option>
            </select>
          </div>

          <button type="submit" disabled={loading}>
            {loading ? 'Analyzing...' : 'Get Support'}
          </button>
        </form>
      </div>

      {result && (
        <div className="results-section">
          <div className={`result-card ${result.category.replace(' ', '-').toLowerCase()}`}>
            <h3>{result.category}</h3>
            <p className="advice-message">{result.message}</p>
            
            {result.resources && result.resources.length > 0 && (
              <div className="resources-list">
                <h4>Recommended Resources:</h4>
                <ul>
                  {result.resources.map((res, idx) => (
                    <li key={idx}>{res}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MentalHealthModule;
