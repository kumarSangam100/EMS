import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, LogOut, User } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { darkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <nav className={`navbar navbar-expand-lg ${darkMode ? 'navbar-dark bg-dark border-bottom' : 'navbar-light bg-light shadow-sm'}`}>
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold text-primary" to="/dashboard">EMS Portal</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            {user && (
              <>
                <li className="nav-item"><Link className="nav-link" to="/dashboard">Dashboard</Link></li>
                {user.role === 'ROLE_HR' && (
                  <>
                    <li className="nav-item"><Link className="nav-link" to="/employees">Company Directory</Link></li>
                    <li className="nav-item"><Link className="nav-link" to="/audit-logs">Audit Logs</Link></li>
                  </>
                )}
              </>
            )}
          </ul>
          <div className="d-flex align-items-center gap-3">
            <button className="btn btn-outline-secondary rounded-circle p-2" onClick={toggleTheme} title="Toggle Theme">
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            {user ? (
              <div className="d-flex align-items-center gap-3">
                <div className="dropdown">
                  <button className="btn btn-primary dropdown-toggle d-flex align-items-center gap-2" type="button" data-bs-toggle="dropdown">
                    <User size={18} /> {user.fullName}
                  </button>
                  <ul className="dropdown-menu dropdown-menu-end shadow">
                    <li><Link className="dropdown-item" to="/profile">My Profile</Link></li>
                  </ul>
                </div>
                <button className="btn btn-danger d-flex align-items-center gap-2" onClick={handleLogout} title="Logout">
                  <LogOut size={18}/> Logout
                </button>
              </div>
            ) : (
              <div>
                <Link to="/login" className="btn btn-outline-primary me-2">Login</Link>
                <Link to="/signup" className="btn btn-primary">Sign Up</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;