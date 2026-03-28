import React from 'react';
import { Link } from 'react-router-dom';

const TestPage = () => {
  const routes = [
    { path: '/', name: 'Home (BlogList)' },
    { path: '/login', name: 'Login' },
    { path: '/register', name: 'Register' },
    { path: '/about', name: 'About' },
    { path: '/profile', name: 'User Profile' },
    { path: '/dashboard', name: 'Author Dashboard' },
    { path: '/admin', name: 'Admin Dashboard' },
    { path: '/posts/new', name: 'Create Post' },
    { path: '/search?q=test', name: 'Search Results' },
  ];

  return (
    <div className="blog-container">
      <div className="card">
        <h2 className="form-title">Page Navigation Test</h2>
        <p>Click on any link below to test if the pages are working:</p>
        
        <div style={{ display: 'grid', gap: '12px', marginTop: '20px' }}>
          {routes.map((route) => (
            <Link 
              key={route.path} 
              to={route.path} 
              className="btn btn-primary"
              style={{ textAlign: 'left', padding: '12px 16px' }}
            >
              {route.name} → {route.path}
            </Link>
          ))}
        </div>
        
        <div style={{ marginTop: '24px', padding: '16px', background: '#f8fafc', borderRadius: '6px' }}>
          <h3>Debug Information:</h3>
          <p><strong>Current URL:</strong> {window.location.href}</p>
          <p><strong>Current Path:</strong> {window.location.pathname}</p>
          <p><strong>React Router:</strong> Active</p>
        </div>
      </div>
    </div>
  );
};

export default TestPage;