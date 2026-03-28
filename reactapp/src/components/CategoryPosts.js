import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPostsByCategory } from '../api/blogPostService';
import { getCurrentUser, isAuthenticated } from '../api/authService';

const CategoryPosts = () => {
  const { categoryName } = useParams();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = getCurrentUser();
  const authenticated = isAuthenticated();

  useEffect(() => {
    loadCategoryPosts();
  }, [categoryName]);

  const loadCategoryPosts = async () => {
    try {
      const data = await getPostsByCategory(categoryName);
      setPosts(data);
    } catch (error) {
      console.error('Failed to load category posts:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading-container">Loading posts...</div>;

  return (
    <div className="blog-container">
      <div className="blog-header">
        <h2 className="blog-title">Posts in "{categoryName}"</h2>
        <p>{posts.length} posts found</p>
      </div>

      {posts.length === 0 ? (
        <div className="card">
          <p>No posts found in this category.</p>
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

export default CategoryPosts;