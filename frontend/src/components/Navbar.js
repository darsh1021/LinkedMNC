import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={{
      backgroundColor: 'white',
      borderBottom: '1px solid #ddd',
      padding: '12px 0',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      <div className="container">
        <div className="d-flex justify-content-between align-items-center">
          <Link to="/" style={{ textDecoration: 'none' }}>
            <h1 style={{ 
              color: '#0a66c2', 
              margin: 0, 
              fontSize: '24px',
              fontWeight: 'bold'
            }}>
              LinkedIn Mini
            </h1>
          </Link>
          
          <div className="d-flex gap-3 align-items-center">
            {user ? (
              <>
                <Link to="/" className="btn btn-secondary">
                  Feed
                </Link>
                <Link to="/profile" className="btn btn-secondary">
                  My Profile
                </Link>
                <div className="d-flex align-items-center gap-2">
                  <span style={{ color: '#666' }}>
                    Welcome, {user.name}
                  </span>
                  <button 
                    onClick={handleLogout}
                    className="btn btn-danger"
                    style={{ fontSize: '14px', padding: '8px 16px' }}
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-secondary">
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary">
                  Join
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 