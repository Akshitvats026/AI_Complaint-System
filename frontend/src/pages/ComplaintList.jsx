import { useState, useEffect } from 'react';
import api from '../utils/api';
import styles from './ComplaintList.module.css';
import { Search, MapPin, Sparkles, Filter } from 'lucide-react';

const ComplaintList = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/complaints');
      setComplaints(data);
    } catch (error) {
      console.error('Error fetching complaints:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm) {
      fetchComplaints();
      return;
    }
    
    setLoading(true);
    try {
      const { data } = await api.get(`/complaints/search?location=${searchTerm}`);
      setComplaints(data);
    } catch (error) {
      console.error('Error searching:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await api.put(`/complaints/${id}`, { status: newStatus });
      setComplaints(complaints.map(c => 
        c._id === id ? { ...c, status: newStatus } : c
      ));
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const filteredComplaints = filterCategory 
    ? complaints.filter(c => c.category === filterCategory)
    : complaints;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>My Complaints</h2>
        <p>Track and manage your submitted issues.</p>
      </div>

      <div className={styles.controls}>
        <form onSubmit={handleSearch} className={styles.searchBar}>
          <MapPin size={20} className={styles.searchIcon} />
          <input 
            type="text" 
            placeholder="Search by location..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit" className="btn-primary">Search</button>
        </form>

        <div className={styles.filterBar}>
          <Filter size={20} className={styles.filterIcon} />
          <select 
            value={filterCategory} 
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            <option value="Electricity">Electricity</option>
            <option value="Water">Water & Sanitation</option>
            <option value="Roads">Roads & Transport</option>
            <option value="Garbage">Garbage & Cleanliness</option>
            <option value="Noise">Noise Pollution</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className={styles.loading}>Loading complaints...</div>
      ) : filteredComplaints.length === 0 ? (
        <div className={styles.empty}>No complaints found.</div>
      ) : (
        <div className={styles.grid}>
          {filteredComplaints.map(complaint => (
            <div key={complaint._id} className={styles.card}>
              <div className={styles.cardHeader}>
                <h3>{complaint.title}</h3>
                <span className={`${styles.status} ${styles[complaint.status.replace(' ', '')]}`}>
                  {complaint.status}
                </span>
              </div>
              
              <div className={styles.meta}>
                <span className={styles.category}>{complaint.category}</span>
                <span className={styles.date}>
                  {new Date(complaint.createdAt).toLocaleDateString()}
                </span>
              </div>
              
              <p className={styles.location}>
                <MapPin size={14} /> {complaint.location}
              </p>
              
              <p className={styles.description}>{complaint.description}</p>
              
              {complaint.aiAnalysis && complaint.aiAnalysis.priority && (
                <div className={styles.aiData}>
                  <div className={styles.aiDataHeader}>
                    <Sparkles size={14} /> AI Analysis
                  </div>
                  <div className={styles.aiDetails}>
                    <span>Priority: <strong>{complaint.aiAnalysis.priority}</strong></span>
                    <span>Dept: <strong>{complaint.aiAnalysis.department}</strong></span>
                  </div>
                </div>
              )}

              <div className={styles.actions}>
                <select 
                  value={complaint.status}
                  onChange={(e) => handleStatusUpdate(complaint._id, e.target.value)}
                  className={styles.statusSelect}
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ComplaintList;
