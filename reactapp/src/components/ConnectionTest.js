import React, { useState, useEffect } from 'react';

const ConnectionTest = () => {
  const [results, setResults] = useState({});
  const [testing, setTesting] = useState(false);

  const testEndpoints = [
    { name: 'Health Check', url: 'http://localhost:8080/api/working-health' },
    { name: 'Posts API', url: 'http://localhost:8080/api/working-posts' },
    { name: 'Categories API', url: 'http://localhost:8080/api/categories' },
    { name: 'Tags API', url: 'http://localhost:8080/api/tags' },
  ];

  const testConnection = async () => {
    setTesting(true);
    const newResults = {};

    for (const endpoint of testEndpoints) {
      try {
        const response = await fetch(endpoint.url);
        const data = await response.json();
        newResults[endpoint.name] = {
          status: response.ok ? 'Success' : 'Failed',
          code: response.status,
          data: Array.isArray(data) ? `${data.length} items` : 'Object received'
        };
      } catch (error) {
        newResults[endpoint.name] = {
          status: 'Error',
          code: 'N/A',
          data: error.message
        };
      }
    }

    setResults(newResults);
    setTesting(false);
  };

  useEffect(() => {
    testConnection();
  }, []);

  return (
    <div className="blog-container">
      <div className="card">
        <h2 className="form-title">Backend-Frontend Connection Test</h2>
        
        <button 
          onClick={testConnection} 
          disabled={testing}
          className="btn btn-primary"
          style={{ marginBottom: '20px' }}
        >
          {testing ? 'Testing...' : 'Test Connection'}
        </button>

        <div style={{ display: 'grid', gap: '12px' }}>
          {testEndpoints.map((endpoint) => {
            const result = results[endpoint.name];
            return (
              <div 
                key={endpoint.name}
                style={{
                  padding: '12px',
                  border: '1px solid #e2e8f0',
                  borderRadius: '6px',
                  backgroundColor: result?.status === 'Success' ? '#f0f9ff' : 
                                 result?.status === 'Error' ? '#fef2f2' : '#f8fafc'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong>{endpoint.name}</strong>
                  <span style={{
                    color: result?.status === 'Success' ? '#059669' : 
                           result?.status === 'Error' ? '#dc2626' : '#6b7280'
                  }}>
                    {result?.status || 'Testing...'}
                  </span>
                </div>
                <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>
                  URL: {endpoint.url}
                </div>
                {result && (
                  <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>
                    Status: {result.code} | Data: {result.data}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: '20px', padding: '16px', background: '#f8fafc', borderRadius: '6px' }}>
          <h3>Connection Status:</h3>
          <p><strong>Backend URL:</strong> http://localhost:8080</p>
          <p><strong>Frontend URL:</strong> http://localhost:8081</p>
          <p><strong>CORS:</strong> Configured for localhost:8081</p>
        </div>
      </div>
    </div>
  );
};

export default ConnectionTest;