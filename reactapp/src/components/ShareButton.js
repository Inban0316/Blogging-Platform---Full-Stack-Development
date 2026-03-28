import React, { useState } from 'react';

const ShareButton = ({ postTitle, postUrl }) => {
  const [showShareMenu, setShowShareMenu] = useState(false);

  const shareOptions = [
    {
      name: 'Twitter',
      icon: '🐦',
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(postTitle)}&url=${encodeURIComponent(postUrl)}`
    },
    {
      name: 'Facebook',
      icon: '📘',
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(postUrl)}`
    },
    {
      name: 'LinkedIn',
      icon: '💼',
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(postUrl)}`
    },
    {
      name: 'Copy Link',
      icon: '🔗',
      action: () => {
        navigator.clipboard.writeText(postUrl);
        alert('Link copied to clipboard!');
        setShowShareMenu(false);
      }
    }
  ];

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <button
        onClick={() => setShowShareMenu(!showShareMenu)}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '8px 12px',
          borderRadius: '20px',
          backgroundColor: 'rgba(0, 0, 0, 0.05)',
          display: 'flex',
          alignItems: 'center',
          gap: '5px'
        }}
      >
        <span>📤</span>
        <span style={{ color: '#666' }}>Share</span>
      </button>

      {showShareMenu && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          background: 'white',
          borderRadius: '10px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
          padding: '10px',
          minWidth: '150px',
          zIndex: 1000
        }}>
          {shareOptions.map((option) => (
            <button
              key={option.name}
              onClick={() => {
                if (option.action) {
                  option.action();
                } else {
                  window.open(option.url, '_blank');
                  setShowShareMenu(false);
                }
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                width: '100%',
                padding: '8px 12px',
                border: 'none',
                background: 'none',
                cursor: 'pointer',
                borderRadius: '5px',
                fontSize: '14px'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#f5f5f5'}
              onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
            >
              <span>{option.icon}</span>
              <span>{option.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ShareButton;