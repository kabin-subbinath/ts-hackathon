import React, { useState } from 'react';
import axios from 'axios';

const ExamModule = () => {
  const [subjects, setSubjects] = useState([
    { name: '', difficulty: 'Medium', days_until_exam: 7 }
  ]);
  const [hours, setHours] = useState(4);
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);

  const addSubject = () => {
    setSubjects([...subjects, { name: '', difficulty: 'Medium', days_until_exam: 7 }]);
  };

  const removeSubject = (index) => {
    const newSubjects = [...subjects];
    newSubjects.splice(index, 1);
    setSubjects(newSubjects);
  };

  const handleSubjectChange = (index, field, value) => {
    const newSubjects = [...subjects];
    newSubjects[index][field] = value;
    setSubjects(newSubjects);
  };

  const generatePlan = async () => {
    setLoading(true);
    try {
      const payload = {
        student_id: "user123",
        subjects: subjects.filter(s => s.name.trim() !== ''),
        available_hours_per_day: parseInt(hours)
      };
      
      const response = await axios.post('http://localhost:8000/exam/generate-plan', payload);
      setPlan(response.data);
    } catch (error) {
      console.error("Error generating plan:", error);
      alert("Failed to generate study plan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="module-container exam-container">
      <h2>AI Exam Strategy Planner</h2>
      <p>Input your exam schedule to get a personalized AI study plan.</p>

      <div className="exam-form">
        <div className="form-group">
          <label>Daily Study Hours:</label>
          <input 
            type="number" 
            value={hours} 
            onChange={(e) => setHours(e.target.value)} 
            min="1" 
            max="16"
          />
        </div>

        <h4>Subjects</h4>
        {subjects.map((subject, index) => (
          <div key={index} className="subject-row">
            <input 
              type="text" 
              placeholder="Subject Name"
              value={subject.name}
              onChange={(e) => handleSubjectChange(index, 'name', e.target.value)}
            />
            <select 
              value={subject.difficulty}
              onChange={(e) => handleSubjectChange(index, 'difficulty', e.target.value)}
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
            <input 
              type="number" 
              placeholder="Days to Exam"
              value={subject.days_until_exam}
              onChange={(e) => handleSubjectChange(index, 'days_until_exam', parseInt(e.target.value))}
              min="1"
            />
            {subjects.length > 1 && (
              <button className="remove-btn" onClick={() => removeSubject(index)}>✕</button>
            )}
          </div>
        ))}
        
        <button className="add-btn" onClick={addSubject}>+ Add Subject</button>
        
        <div className="action-row">
          <button className="generate-btn" onClick={generatePlan} disabled={loading}>
            {loading ? 'Generating Plan...' : 'Generate Strategy'}
          </button>
        </div>
      </div>

      {plan && (
        <div className="plan-results">
          <h3>Your Personal Strategy</h3>
          <p className="strategy-summary">{plan.strategy_summary}</p>
          
          <div className="tips-box">
            <h5>💡 Pro Tips:</h5>
            <ul>
              {plan.tips.map((tip, idx) => <li key={idx}>{tip}</li>)}
            </ul>
          </div>

          <div className="timeline">
            {plan.study_plan.map((session, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-date">{session.day}</div>
                <div className="timeline-content">
                  <h4>{session.subject}</h4>
                  <span className="duration-badge">{session.duration}</span>
                  <p><strong>Focus:</strong> {session.focus_topic}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamModule;
