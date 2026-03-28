import React from 'react';

const ReadingTime = ({ content }) => {
  const calculateReadingTime = (text) => {
    const wordsPerMinute = 200;
    const words = text.trim().split(/\s+/).length;
    const time = Math.ceil(words / wordsPerMinute);
    return time;
  };

  const readingTime = calculateReadingTime(content || '');

  return (
    <span style={{
      color: '#666',
      fontSize: '0.9rem',
      display: 'flex',
      alignItems: 'center',
      gap: '5px'
    }}>
      📖 {readingTime} min read
    </span>
  );
};

export default ReadingTime;