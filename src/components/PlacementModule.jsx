import React, { useState } from 'react';
import axios from 'axios';

const PlacementModule = () => {
  const [formData, setFormData] = useState({
    name: '',
    skills: '',
    interests: '',
    gpa: ''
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
        name: formData.name,
        skills: formData.skills.split(',').map(s => s.trim()),
        interests: formData.interests.split(',').map(s => s.trim()),
        gpa: parseFloat(formData.gpa)
      };
      
      const response = await axios.post('http://localhost:8000/placement/recommend', payload);
      setResult(response.data);
    } catch (error) {
      console.error("Error fetching recommendations:", error);
      alert("Failed to get recommendations");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="module-container">
      <h2>AI Placement & Internship Recommender</h2>
      
      <form onSubmit={handleSubmit} className="placement-form">
        <div className="form-group">
          <label>Name:</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />
        </div>
        
        <div className="form-group">
          <label>Skills (comma separated):</label>
          <input 
            type="text" 
            name="skills" 
            value={formData.skills} 
            onChange={handleChange} 
            placeholder="e.g. python, react, sql"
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
            placeholder="e.g. web dev, ai, data"
          />
        </div>
        
        <div className="form-group">
          <label>GPA:</label>
          <input type="number" step="0.01" name="gpa" value={formData.gpa} onChange={handleChange} required />
        </div>
        
        <button type="submit" disabled={loading}>
          {loading ? 'Analyzing...' : 'Get Recommendations'}
        </button>
      </form>

      {result && (
        <div className="results-section">
          <h3>Analysis Results</h3>
          <div className="readiness-card">
            <h4>Placement Readiness: {result.readiness_score}%</h4>
            <p>{result.feedback}</p>
          </div>

          <h4>Recommended Opportunities</h4>
          <div className="recommendations-list">
            {result.recommendations.map(job => (
              <div key={job.id} className="job-card">
                <div className="job-header">
                  <h5>{job.title}</h5>
                  <span className={`badge ${job.type}`}>{job.type}</span>
                </div>
                <p><strong>Company:</strong> {job.company}</p>
                <p><strong>Match Score:</strong> {job.match_score}%</p>
                {job.missing_skills.length > 0 && (
                  <p className="missing-skills">
                    <strong>Skills to improve:</strong> {job.missing_skills.join(', ')}
                  </p>
                )}
              </div>
            ))}
            {result.recommendations.length === 0 && (
              <p>No matching jobs found. Try adding more skills!</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PlacementModule;
