import React, { useState } from 'react';
import axios from 'axios';

const CareerModule = () => {
  const [formData, setFormData] = useState({
    current_skills: '',
    interests: '',
    dream_role: ''
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        current_skills: formData.current_skills.split(',').map(s => s.trim()),
        interests: formData.interests.split(',').map(s => s.trim()),
        dream_role: formData.dream_role
      };
      
      const response = await axios.post('http://localhost:8000/career/analyze', payload);
      setResult(response.data);
    } catch (error) {
      console.error("Error analyzing career path:", error);
      alert("Failed to analyze career path");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="module-container career-container">
      <h2>AI Career Path Insights</h2>
      <p>Discover the best career path based on your skills and market trends.</p>

      <form onSubmit={handleSubmit} className="career-form">
        <div className="form-group">
          <label>Current Skills (comma separated):</label>
          <input 
            type="text" 
            name="current_skills" 
            value={formData.current_skills} 
            onChange={handleChange} 
            placeholder="e.g. Python, SQL, Communication"
            required 
          />
        </div>
        
        <div className="form-group">
          <label>Interests (comma separated):</label>
          <input 
            type="text" 
            name="interests" 
            value={formData.interests} 
            onChange={handleChange} 
            placeholder="e.g. Solving problems, Designing, Managing people"
            required 
          />
        </div>
        
        <div className="form-group">
          <label>Dream Role (Optional):</label>
          <input 
            type="text" 
            name="dream_role" 
            value={formData.dream_role} 
            onChange={handleChange} 
            placeholder="e.g. Data Scientist"
          />
        </div>
        
        <button type="submit" disabled={loading}>
          {loading ? 'Analyzing Market Trends...' : 'Find My Path'}
        </button>
      </form>

      {result && (
        <div className="results-section">
          <h3>Recommended Path: {result.recommended_path}</h3>
          
          <div className="career-match-card">
            <div className="match-score">
              <span>Match Score</span>
              <strong>{result.match_percentage}%</strong>
            </div>
            
            <div className="career-details">
              <p><strong>Description:</strong> {result.details.description}</p>
              <p><strong>Growth Rate:</strong> <span className="highlight">{result.details.growth_rate}</span></p>
              <p><strong>Average Salary:</strong> {result.details.avg_salary}</p>
              
              <div className="next-steps">
                <h5>Recommended Next Steps:</h5>
                <ul>
                  {result.details.next_steps.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ul>
              </div>

              <div className="top-companies">
                <h5>Top Hiring Companies:</h5>
                <p>{result.details.top_companies.join(', ')}</p>
              </div>

              {result.missing_skills.length > 0 && (
                <div className="gap-analysis">
                  <h5>Skill Gap Analysis:</h5>
                  <p>Consider learning: <span className="missing">{result.missing_skills.join(', ')}</span></p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CareerModule;
