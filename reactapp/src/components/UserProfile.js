import React, { useState, useEffect } from 'react';
import { getCurrentUser } from '../api/authService';
import { updateUserProfile } from '../api/userService';

const UserProfile = () => {
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      setFormData({ name: currentUser.name, email: currentUser.email });
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateUserProfile(formData);
      setMessage('Profile updated successfully');
    } catch (error) {
      setMessage('Failed to update profile');
    }
  };

  if (!user) return <div className="loading-container">Loading...</div>;

  return (
    <div className="form-container">
      <div className="form-card">
        <h2 className="form-title">User Profile</h2>
        {message && <div className={message.includes('success') ? 'success-message' : 'error-message'}>{message}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="filter-label">Name:</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="form-control"
              required
            />
          </div>
          
          <div className="form-group">
            <label className="filter-label">Email:</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="form-control"
              required
            />
          </div>
          
          <div className="form-group">
            <label className="filter-label">Role:</label>
            <input
              type="text"
              value={user.role}
              className="form-control"
              disabled
            />
          </div>
          
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">Update Profile</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserProfile;