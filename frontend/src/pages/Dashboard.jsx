import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import styles from './Dashboard.module.css';
import { ClipboardList, Clock, CheckCircle, AlertTriangle } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    resolved: 0,
    inProgress: 0
  });
  const [recentComplaints, setRecentComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const { data } = await api.get('/complaints');
        
        // Calculate stats
        const pending = data.filter(c => c.status === 'Pending').length;
        const resolved = data.filter(c => c.status === 'Resolved').length;
        const inProgress = data.filter(c => c.status === 'In Progress').length;
        
        setStats({
          total: data.length,
          pending,
          resolved,
          inProgress
        });
        
        setRecentComplaints(data.slice(0, 5));
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchDashboardData();
  }, []);

  if (loading) return <div className={styles.loading}>Loading dashboard...</div>;

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <h1>Welcome, {user.name}!</h1>
        <p>Here's an overview of your complaints.</p>
      </div>

      <div className={styles.statsGrid}>
        <div className={`${styles.statCard} ${styles.bgPrimary}`}>
          <div className={styles.statIcon}><ClipboardList size={24} /></div>
          <div className={styles.statInfo}>
            <h3>Total Complaints</h3>
            <p className={styles.statValue}>{stats.total}</p>
          </div>
        </div>
        
        <div className={`${styles.statCard} ${styles.bgWarning}`}>
          <div className={styles.statIcon}><Clock size={24} /></div>
          <div className={styles.statInfo}>
            <h3>Pending</h3>
            <p className={styles.statValue}>{stats.pending}</p>
          </div>
        </div>
        
        <div className={`${styles.statCard} ${styles.bgInfo}`}>
          <div className={styles.statIcon}><AlertTriangle size={24} /></div>
          <div className={styles.statInfo}>
            <h3>In Progress</h3>
            <p className={styles.statValue}>{stats.inProgress}</p>
          </div>
        </div>
        
        <div className={`${styles.statCard} ${styles.bgSuccess}`}>
          <div className={styles.statIcon}><CheckCircle size={24} /></div>
          <div className={styles.statInfo}>
            <h3>Resolved</h3>
            <p className={styles.statValue}>{stats.resolved}</p>
          </div>
        </div>
      </div>

      <div className={styles.recentSection}>
        <div className={styles.sectionHeader}>
          <h2>Recent Complaints</h2>
          <Link to="/complaints" className={styles.viewAllBtn}>View All</Link>
        </div>
        
        {recentComplaints.length === 0 ? (
          <div className={styles.emptyState}>
            <p>You haven't registered any complaints yet.</p>
            <Link to="/register-complaint" className="btn-primary">Register New Complaint</Link>
          </div>
        ) : (
          <div className={styles.tableContainer}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentComplaints.map(complaint => (
                  <tr key={complaint._id}>
                    <td>{complaint.title}</td>
                    <td><span className={styles.categoryBadge}>{complaint.category}</span></td>
                    <td>{new Date(complaint.createdAt).toLocaleDateString()}</td>
                    <td>
                      <span className={`${styles.statusBadge} ${styles[complaint.status.replace(' ', '')]}`}>
                        {complaint.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
