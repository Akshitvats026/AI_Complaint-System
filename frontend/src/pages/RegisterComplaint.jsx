import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import styles from './RegisterComplaint.module.css';
import { Sparkles, Loader } from 'lucide-react';

const RegisterComplaint = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    location: ''
  });
  
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAnalyze = async () => {
    if (!formData.title || !formData.description || !formData.category) {
      setError('Please fill in Title, Description, and Category before AI Analysis.');
      return;
    }
    
    setError('');
    setIsAnalyzing(true);
    try {
      const { data } = await api.post('/ai/analyze', formData);
      setAiAnalysis(data);
    } catch (err) {
      setError('AI Analysis failed. Please try again or submit without AI.');
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    
    try {
      const payload = {
        ...formData,
        name: user.name,
        email: user.email,
        aiAnalysis: aiAnalysis || undefined
      };
      
      await api.post('/complaints', payload);
      navigate('/complaints');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register complaint');
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Register New Complaint</h2>
        <p>Submit your issue and our AI will process it immediately.</p>
      </div>

      <div className={styles.contentGrid}>
        <div className={styles.formSection}>
          {error && <div className={styles.error}>{error}</div>}
          
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <label>Complaint Title</label>
              <input 
                type="text" 
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Brief title of the issue"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>Category</label>
              <select 
                name="category" 
                value={formData.category} 
                onChange={handleChange}
                required
              >
                <option value="">Select Category...</option>
                <option value="Electricity">Electricity</option>
                <option value="Water">Water & Sanitation</option>
                <option value="Roads">Roads & Transport</option>
                <option value="Garbage">Garbage & Cleanliness</option>
                <option value="Noise">Noise Pollution</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label>Location</label>
              <input 
                type="text" 
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Specific location or address"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>Detailed Description</label>
              <textarea 
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the issue in detail..."
                rows="5"
                required
              />
            </div>

            <div className={styles.actions}>
              <button 
                type="button" 
                onClick={handleAnalyze} 
                className={styles.btnSecondary}
                disabled={isAnalyzing || isSubmitting}
              >
                {isAnalyzing ? <><Loader className={styles.spin} size={18} /> Analyzing...</> : <><Sparkles size={18} /> AI Analyze</>}
              </button>
              
              <button 
                type="submit" 
                className="btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Complaint'}
              </button>
            </div>
          </form>
        </div>

        <div className={styles.aiSection}>
          <div className={styles.aiCard}>
            <div className={styles.aiHeader}>
              <Sparkles size={20} className={styles.aiIcon} />
              <h3>AI Analysis</h3>
            </div>
            
            {!aiAnalysis && !isAnalyzing && (
              <div className={styles.aiEmpty}>
                <p>Click "AI Analyze" to automatically classify priority, determine the correct department, and generate a summary.</p>
              </div>
            )}
            
            {isAnalyzing && (
              <div className={styles.aiLoading}>
                <Loader className={styles.spin} size={32} />
                <p>AI is analyzing your complaint...</p>
              </div>
            )}
            
            {aiAnalysis && (
              <div className={styles.aiResult}>
                <div className={styles.resultItem}>
                  <h4>Priority</h4>
                  <span className={`${styles.priorityBadge} ${styles[aiAnalysis.priority]}`}>
                    {aiAnalysis.priority}
                  </span>
                </div>
                
                <div className={styles.resultItem}>
                  <h4>Assigned Department</h4>
                  <p>{aiAnalysis.department}</p>
                </div>
                
                <div className={styles.resultItem}>
                  <h4>Summary</h4>
                  <p className={styles.summary}>{aiAnalysis.summary}</p>
                </div>
                
                <div className={styles.resultItem}>
                  <h4>Auto-Reply Preview</h4>
                  <div className={styles.autoReply}>
                    {aiAnalysis.autoResponse}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterComplaint;
