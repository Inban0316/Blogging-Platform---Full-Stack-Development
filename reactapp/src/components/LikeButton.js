import React, { useState } from 'react';

const LikeButton = ({ postId, initialLikes = 0 }) => {
  const [likes, setLikes] = useState(initialLikes);
  const [isLiked, setIsLiked] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleLike = () => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 300);
    
    if (isLiked) {
      setLikes(likes - 1);
      setIsLiked(false);
    } else {
      setLikes(likes + 1);
      setIsLiked(true);
    }
  };

  return (
    <button
      onClick={handleLike}
      style={{
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '8px 12px',
        borderRadius: '20px',
        backgroundColor: isLiked ? 'rgba(255, 107, 107, 0.1)' : 'rgba(0, 0, 0, 0.05)',
        transition: 'all 0.3s ease',
        transform: isAnimating ? 'scale(1.1)' : 'scale(1)'
      }}
    >
      <span style={{
        fontSize: '1.2rem',
        color: isLiked ? '#ff6b6b' : '#666',
        transition: 'all 0.3s ease'
      }}>
        {isLiked ? '❤️' : '🤍'}
      </span>
      <span style={{
        color: isLiked ? '#ff6b6b' : '#666',
        fontWeight: '500'
      }}>
        {likes}
      </span>
    </button>
  );
};

export default LikeButton;