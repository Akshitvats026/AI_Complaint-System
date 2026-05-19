import { Link, useNavigate } from 'react-router-dom';
import styles from './Navbar.module.css';
import { LayoutDashboard, FileText, LogOut, PlusCircle } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <Link to="/">SmartComplaint</Link>
      </div>
      <div className={styles.navLinks}>
        <Link to="/" className={styles.link}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </Link>
        <Link to="/register-complaint" className={styles.link}>
          <PlusCircle size={20} />
          <span>New Complaint</span>
        </Link>
        <Link to="/complaints" className={styles.link}>
          <FileText size={20} />
          <span>My Complaints</span>
        </Link>
        <button onClick={handleLogout} className={styles.logoutBtn}>
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
