import React from 'react';

const TrendingTopics = () => {
  const trendingTopics = [
    { name: 'React', count: 45, icon: '⚛️' },
    { name: 'JavaScript', count: 38, icon: '🟨' },
    { name: 'Web Development', count: 32, icon: '🌐' },
    { name: 'Spring Boot', count: 28, icon: '🍃' },
    { name: 'Technology', count: 25, icon: '💻' },
    { name: 'Programming', count: 22, icon: '👨‍💻' }
  ];

  return (
    <div style={{
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(20px)',
      padding: '25px',
      borderRadius: '20px',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
      marginBottom: '30px'
    }}>
      <h3 style={{
        margin: '0 0 20px 0',
        background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        fontSize: '1.3rem',
        fontWeight: '700'
      }}>
        🔥 Trending Topics
      </h3>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '12px'
      }}>
        {trendingTopics.map((topic, index) => (
          <div
            key={topic.name}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 15px',
              background: `linear-gradient(135deg, rgba(255, 107, 107, ${0.1 + index * 0.02}), rgba(238, 90, 36, ${0.1 + index * 0.02}))`,
              borderRadius: '15px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              border: '1px solid rgba(255, 107, 107, 0.2)'
            }}
            onMouseOver={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 4px 15px rgba(255, 107, 107, 0.3)';
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = 'none';
            }}
          >
            <span style={{ fontSize: '1.1rem' }}>{topic.icon}</span>
            <div>
              <div style={{ fontWeight: '600', fontSize: '0.9rem', color: '#333' }}>
                {topic.name}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#666' }}>
                {topic.count} posts
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingTopics;