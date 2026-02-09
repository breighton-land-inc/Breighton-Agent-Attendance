import { useState, useEffect } from 'react';
import headerLogo from './assets/img/Breighton Flat Logo FC-8.png'; 
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    contactNumber: '',
    teamName: '',
    broker: '', // Added to state for data tracking
    location: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Calculate progress based on required fields
    const requiredFields = [formData.name, formData.contactNumber, formData.teamName, formData.location];
    if (formData.teamName === 'Broker') {
      requiredFields.push(formData.broker);
    }
    
    const filledFields = requiredFields.filter(field => field !== '').length;
    setProgress((filledFields / requiredFields.length) * 100);
  }, [formData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await fetch('https://script.google.com/macros/s/AKfycbz3vEfz8Gctc99z8pfsRaJPt4f75fc2k0UsuvIdrQyNvnHp2aG5jR4PLIShHDlVbXbguw/exec', {
        method: 'POST',
        mode: 'no-cors', 
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      setSubmitted(true);
    } catch (error) {
      console.error("Submission failed:", error);
      alert("Submission failed. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="browser-container">
        <div className="form-card success-view">
          <div className="success-icon">✓</div>
          <h1 className="form-title">Success!</h1>
          <p>Your daily log has been submitted successfully.</p>
          {/* "Submit Another" button removed as requested */}
        </div>
      </div>
    );
  }

  return (
    <div className="browser-container">
      <div className="progress-bar" style={{ width: `${progress}%` }}></div>
      
      <div className="viewport-content">
        <div className="form-card">
          <div className="card-top-accent"></div>
          <div className="card-padding">
            
            {/* Logo moved inside the form card */}
            <div className="internal-logo-wrapper">
              <img src={headerLogo} alt="Breighton Logo" className="logo-internal" />
            </div>

            <header className="form-intro">
              <h1 className="form-title">Agent Attendance Form</h1>
              <p className="form-subtitle">Daily Log • Breighton Land Inc.</p>
            </header>

            <form onSubmit={handleSubmit} className="actual-form">
              <div className="input-block">
                <label>Full Name <span className="req">*</span></label>
                <input type="text" name="name" placeholder="Enter your full name" value={formData.name} onChange={handleChange} required />
              </div>

              <div className="input-block">
                <label>Contact Number <span className="req">*</span></label>
                <input type="tel" name="contactNumber" placeholder="09XX XXX XXXX" value={formData.contactNumber} onChange={handleChange} required />
              </div>

              <div className="input-block">
                <label>Team Name <span className="req">*</span></label>
                <select name="teamName" className="standard-select" value={formData.teamName} onChange={handleChange} required>
                  <option value="" disabled>Select your team</option>
                  <option value="Phoenix">Phoenix</option>
                  <option value="Alpha">Alpha</option>
                  <option value="Optimum">Optimum</option>
                  <option value="Catalyst">Catalyst</option>
                  <option value="Broker">Broker</option>
                </select>
              </div>

              {/* Conditional Rendering: Only shows if "Broker" is selected */}
              {formData.teamName === 'Broker' && (
                <div className="input-block">
                  <label>Broker Name <span className="req">*</span></label>
                  <input 
                    type="text" 
                    name="broker" 
                    placeholder="Enter broker name" 
                    value={formData.broker} 
                    onChange={handleChange} 
                    required 
                  />
                </div>
              )}

              <div className="input-block">
                <label>Current Location <span className="req">*</span></label>
                <div className="radio-group">
                  <label className="radio-label">
                    <input 
                      type="radio" 
                      name="location" 
                      value="BFE (Bellefort Estate)" 
                      checked={formData.location === "BFE (Bellefort Estate)"} 
                      onChange={handleChange} 
                      required 
                    />
                    <span>BFE (Bellefort Estate)</span>
                  </label>
                  
                  <label className="radio-label">
                    <input 
                      type="radio" 
                      name="location" 
                      value="VSA (Victoria South of Alabang)" 
                      checked={formData.location === "VSA (Victoria South of Alabang)"} 
                      onChange={handleChange} 
                      required 
                    />
                    <span>VSA (Victoria South of Alabang)</span>
                  </label>
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="submit-btn" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Submit"}
                </button>
                <span className="clear-link" onClick={() => setFormData({name:'', contactNumber:'', teamName:'', broker: '', location:''})}>
                  Clear form
                </span>
              </div>
            </form>
          </div>
        </div>
        <footer className="browser-footer">© 2026 Breighton Land Inc</footer>
      </div>
    </div>
  );
}

export default App;