import React, { useState } from 'react';

const BookmarkButton = ({ postId }) => {
  const [isBookmarked, setIsBookmarked] = useState(false);

  const handleBookmark = () => {
    const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
    
    if (isBookmarked) {
      const updatedBookmarks = bookmarks.filter(id => id !== postId);
      localStorage.setItem('bookmarks', JSON.stringify(updatedBookmarks));
      setIsBookmarked(false);
    } else {
      bookmarks.push(postId);
      localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
      setIsBookmarked(true);
    }
  };

  React.useEffect(() => {
    const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
    setIsBookmarked(bookmarks.includes(postId));
  }, [postId]);

  return (
    <button
      onClick={handleBookmark}
      style={{
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        padding: '8px 12px',
        borderRadius: '20px',
        backgroundColor: isBookmarked ? 'rgba(255, 193, 7, 0.1)' : 'rgba(0, 0, 0, 0.05)',
        display: 'flex',
        alignItems: 'center',
        gap: '5px',
        transition: 'all 0.3s ease'
      }}
    >
      <span style={{
        fontSize: '1.1rem',
        color: isBookmarked ? '#ffc107' : '#666'
      }}>
        {isBookmarked ? '🔖' : '📑'}
      </span>
      <span style={{
        color: isBookmarked ? '#ffc107' : '#666',
        fontSize: '0.9rem'
      }}>
        {isBookmarked ? 'Saved' : 'Save'}
      </span>
    </button>
  );
};

export default BookmarkButton;