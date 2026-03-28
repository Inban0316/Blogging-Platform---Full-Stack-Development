import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="blog-container">
      <div className="card">
        <h2 className="form-title">About Blog Management System</h2>
        
        <div className="form-group">
          <h3>Overview</h3>
          <p>
            The Blog Management System is a comprehensive web-based platform designed to manage 
            the full lifecycle of blog content. Built with modern technologies, it provides a 
            seamless experience for content creators, readers, and administrators.
          </p>
        </div>

        <div className="form-group">
          <h3>Key Features</h3>
          <ul>
            <li><strong>Role-Based Access Control:</strong> Separate interfaces for Authors, Readers, and Administrators</li>
            <li><strong>Content Management:</strong> Create, edit, and publish blog posts with rich text editing</li>
            <li><strong>Advanced Search:</strong> Find posts by title, content, tags, or categories</li>
            <li><strong>Commenting System:</strong> Engage with content through comments</li>
            <li><strong>Notification System:</strong> Stay updated with real-time notifications</li>
            <li><strong>Responsive Design:</strong> Optimized for desktop and mobile devices</li>
          </ul>
        </div>

        <div className="form-group">
          <h3>User Roles</h3>
          <div className="dashboard-grid">
            <div className="stat-card">
              <h4>Readers</h4>
              <p>Browse posts, leave comments, and discover content through search and filtering</p>
            </div>
            <div className="stat-card">
              <h4>Authors</h4>
              <p>Create and manage blog posts, organize content with tags and categories</p>
            </div>
            <div className="stat-card">
              <h4>Administrators</h4>
              <p>Full system access, user management, and content moderation capabilities</p>
            </div>
          </div>
        </div>

        <div className="form-group">
          <h3>Technology Stack</h3>
          <p>
            <strong>Frontend:</strong> React.js with modern CSS and responsive design<br/>
            <strong>Backend:</strong> Spring Boot with RESTful API architecture<br/>
            <strong>Database:</strong> MySQL for reliable data storage<br/>
            <strong>Security:</strong> JWT authentication with role-based authorization
          </p>
        </div>

        <div className="form-actions">
          <Link to="/" className="btn btn-primary">Explore Posts</Link>
          <Link to="/register" className="btn btn-success">Join Community</Link>
        </div>
      </div>
    </div>
  );
};

export default About;