import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import styles from '../components/css/Navbar.module.css';

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const logout = async () => {
    try {
      await api.post('/logout');
    } catch (e) {}
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className={styles.nav}>
      <div className={styles["nav-left"]}>
        <Link to="/">JobBoard</Link>
      </div>

      <div className={styles["nav-right"]}>
        <Link to="/">Jobs</Link>

        {user ? (
          <>
            <span className={styles["nav-user"]}>
              Hi, {user.name} ({user.role})
            </span>
            <Link to="/jobs/create">Post Job</Link>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
