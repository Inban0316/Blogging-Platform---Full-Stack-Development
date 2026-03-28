import React, { memo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getCurrentUser, isAuthenticated, logout } from '../api/authService';

const Navigation = () => {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const authenticated = isAuthenticated();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={{
      backgroundColor: '#ffffff',
      borderBottom: '1px solid #e9ecef',
      padding: '15px 20px',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <Link to="/" style={{
        fontSize: '24px',
        fontWeight: 'bold',
        color: '#007bff',
        textDecoration: 'none'
      }}>
        Blog Management System
      </Link>

      <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
        <Link to="/" style={{ color: '#495057', textDecoration: 'none' }}>Home</Link>
        <Link to="/sample-data" style={{ color: '#495057', textDecoration: 'none' }}>Sample Data</Link>
        
        {authenticated ? (
          <>
            {(user?.role === 'AUTHOR' || user?.role === 'ADMIN') && (
              <>
                <Link to="/dashboard" style={{ color: '#495057', textDecoration: 'none' }}>Dashboard</Link>
                <Link to="/posts/new" style={{
                  padding: '8px 16px',
                  backgroundColor: '#007bff',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '4px'
                }}>Create Post</Link>
              </>
            )}
            <span style={{ color: '#6c757d' }}>Welcome, {user?.name}</span>
            <button onClick={handleLogout} style={{
              padding: '8px 16px',
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{
              padding: '8px 16px',
              backgroundColor: '#007bff',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '4px'
            }}>Login</Link>
            <Link to="/register" style={{
              padding: '8px 16px',
              backgroundColor: '#28a745',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '4px'
            }}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default memo(Navigation);