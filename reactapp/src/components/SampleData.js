import React from 'react';

const SampleData = () => {
  const sampleUsers = [
    { role: 'Admin', email: 'admin@blog.com', password: 'admin123', name: 'Admin User' },
    { role: 'Author', email: 'john@blog.com', password: 'author123', name: 'John Smith' },
    { role: 'Author', email: 'sarah@blog.com', password: 'author123', name: 'Sarah Johnson' },
    { role: 'Author', email: 'mike@blog.com', password: 'author123', name: 'Mike Davis' },
    { role: 'Reader', email: 'alice@blog.com', password: 'reader123', name: 'Alice Brown' },
    { role: 'Reader', email: 'bob@blog.com', password: 'reader123', name: 'Bob Wilson' }
  ];

  const samplePosts = [
    'Getting Started with Spring Boot',
    'Building RESTful APIs with Spring Boot',
    'Modern React Development Best Practices',
    'React Hooks: A Complete Guide',
    'Full-Stack Development with React and Spring Boot',
    'Database Design Best Practices',
    'Microservices Architecture with Spring Boot (Draft)',
    'Advanced React Patterns (Draft)'
  ];

  return (
    <div style={{ maxWidth: '800px', margin: '20px auto', padding: '20px' }}>
      <h2>Sample Data for Project Review</h2>
      
      <div style={{ marginBottom: '30px' }}>
        <h3>Sample Users</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ddd' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8f9fa' }}>
                <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Role</th>
                <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Name</th>
                <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Email</th>
                <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Password</th>
              </tr>
            </thead>
            <tbody>
              {sampleUsers.map((user, index) => (
                <tr key={index}>
                  <td style={{ padding: '12px', border: '1px solid #ddd' }}>
                    <span style={{
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      backgroundColor: user.role === 'Admin' ? '#dc3545' : user.role === 'Author' ? '#28a745' : '#007bff',
                      color: 'gold'
                    }}>
                      {user.role}
                    </span>
                  </td>
                  <td style={{ padding: '12px', border: '1px solid #ddd' }}>{user.name}</td>
                  <td style={{ padding: '12px', border: '1px solid #ddd' }}>{user.email}</td>
                  <td style={{ padding: '12px', border: '1px solid #ddd' }}>{user.password}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div style={{ marginBottom: '30px' }}>
        <h3>Sample Blog Posts</h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {samplePosts.map((post, index) => (
            <li key={index} style={{
              padding: '10px',
              margin: '5px 0',
              backgroundColor: '#f8f9fa',
              borderRadius: '4px',
              border: '1px solid #dee2e6'
            }}>
              {post}
            </li>
          ))}
        </ul>
      </div>

      <div style={{ backgroundColor: '#e7f3ff', padding: '15px', borderRadius: '8px', border: '1px solid #b3d9ff' }}>
        <h4 style={{ margin: '0 0 10px 0', color: '#0066cc' }}>Instructions for Project Review:</h4>
        <ol style={{ margin: 0, paddingLeft: '20px' }}>
          <li>Start the Spring Boot backend server</li>
          <li>Start the React frontend application</li>
          <li>Use any of the sample user credentials above to login</li>
          <li>Explore different features based on user roles:
            <ul>
              <li><strong>Admin:</strong> Can manage all users and posts</li>
              <li><strong>Author:</strong> Can create, edit, and delete their own posts</li>
              <li><strong>Reader:</strong> Can view posts and leave comments</li>
            </ul>
          </li>
          <li>Test registration by creating a new reader account</li>
        </ol>
      </div>
    </div>
  );
};

export default SampleData;