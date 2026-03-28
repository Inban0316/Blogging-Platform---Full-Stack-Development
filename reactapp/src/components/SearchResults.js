import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { searchPosts } from '../api/blogPostService';
import { getCurrentUser, isAuthenticated } from '../api/authService';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const query = searchParams.get('q') || '';
  const user = getCurrentUser();
  const authenticated = isAuthenticated();

  useEffect(() => {
    if (query) {
      performSearch();
    }
  }, [query]);

  const performSearch = async () => {
    try {
      const results = await searchPosts(query);
      setPosts(results);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading-container">Searching...</div>;

  return (
    <div className="blog-container">
      <div className="blog-header">
        <h2 className="blog-title">Search Results for "{query}"</h2>
        <p>{posts.length} posts found</p>
      </div>

      {posts.length === 0 ? (
        <div className="card">
          <p>No posts found matching your search criteria.</p>
          <Link to="/" className="btn btn-primary">Back to All Posts</Link>
        </div>
      ) : (
        <div className="posts-grid">
          {posts.map((post) => (
            <div key={post.id} className="post-card">
              <h3 className="post-title">
                <Link to={`/posts/${post.id}`}>{post.title}</Link>
              </h3>
              <div className="post-meta">
                <span>By {post.author}</span>
                <span>{new Date(post.creationDate).toLocaleDateString()}</span>
                {post.category && <span>Category: {post.category}</span>}
              </div>
              <p className="post-excerpt">
                {post.content.substring(0, 200)}...
              </p>
              {post.tags && post.tags.length > 0 && (
                <div className="post-tags">
                  {post.tags.map((tag) => (
                    <span key={tag.name} className="tag">{tag.name}</span>
                  ))}
                </div>
              )}
              <div className="post-actions">
                <Link to={`/posts/${post.id}`} className="btn btn-primary">Read More</Link>
                {authenticated && (user?.role === 'ADMIN' || (user?.role === 'AUTHOR' && post.author === user?.name)) && (
                  <Link to={`/posts/${post.id}/edit`} className="btn btn-success">Edit</Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchResults;