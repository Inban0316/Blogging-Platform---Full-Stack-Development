import React, { useEffect, useState, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getPosts, deletePost } from "../api/blogPostService";
import { getCurrentUser, isAuthenticated } from "../api/authService";

const PostCard = React.memo(({ post, user, authenticated, onDelete }) => {
  return (
    <div style={{
      backgroundColor: 'white',
      border: '1px solid #dee2e6',
      borderRadius: '8px',
      padding: '20px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <h3 style={{ margin: "0 0 10px 0", color: '#212529' }}>
        <Link to={`/posts/${post.id}`} style={{
          textDecoration: "none",
          color: '#007bff'
        }}>
          {post.title}
        </Link>
      </h3>
      <div style={{ color: "#6c757d", fontSize: "14px", marginBottom: "10px" }}>
        By {post.author} on {new Date(post.creationDate).toLocaleDateString()}
      </div>
      <p style={{ margin: "10px 0", color: "#495057" }}>
        {post.content.substring(0, 200)}...
      </p>
      {post.tags && post.tags.length > 0 && (
        <div style={{ marginBottom: "15px" }}>
          {post.tags.map((tag) => (
            <span
              key={tag.name}
              style={{
                backgroundColor: "#e9ecef",
                padding: "2px 8px",
                borderRadius: "12px",
                fontSize: "12px",
                marginRight: "5px",
                color: "#495057"
              }}
            >
              {tag.name}
            </span>
          ))}
        </div>
      )}
      <div style={{ display: "flex", gap: "10px" }}>
        <Link 
          to={`/posts/${post.id}`}
          style={{ 
            padding: "6px 12px", 
            backgroundColor: "#007bff", 
            color: "white", 
            textDecoration: "none", 
            borderRadius: "4px", 
            fontSize: "14px" 
          }}
        >
          Read More
        </Link>
        {authenticated && (user?.role === 'ADMIN' || (user?.role === 'AUTHOR' && post.author === user?.name)) && (
          <>
            <Link 
              to={`/posts/${post.id}/edit`}
              style={{ 
                padding: "6px 12px", 
                backgroundColor: "#28a745", 
                color: "white", 
                textDecoration: "none", 
                borderRadius: "4px", 
                fontSize: "14px" 
              }}
            >
              Edit
            </Link>
            <button 
              onClick={() => onDelete(post.id)}
              style={{ 
                padding: "6px 12px", 
                backgroundColor: "#dc3545", 
                color: "white", 
                border: "none", 
                borderRadius: "4px", 
                cursor: "pointer", 
                fontSize: "14px" 
              }}
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
});

const BlogList = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = getCurrentUser();
  const authenticated = isAuthenticated();

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      const data = await getPosts();
      setPosts(data || []);
    } catch (error) {
      console.error('Error loading posts:', error);
      alert('Failed to load posts. Please check if the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = useCallback(async (id) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      try {
        await deletePost(id);
        alert("Post deleted successfully");
        loadPosts();
      } catch (error) {
        alert(error);
      }
    }
  }, []);

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
      <div style={{
        backgroundColor: '#ffffff',
        padding: '40px',
        borderRadius: '8px',
        marginBottom: '30px',
        textAlign: 'center',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ color: '#212529', marginBottom: '20px' }}>Welcome to Our Blog</h1>
        <p style={{ color: '#6c757d', marginBottom: '20px' }}>
          Discover amazing stories and insights from our community
        </p>
        {authenticated && (user?.role === 'AUTHOR' || user?.role === 'ADMIN') && (
          <button 
            onClick={() => navigate("/posts/new")}
            style={{
              padding: '12px 24px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            Create New Post
          </button>
        )}
      </div>

      <h2 style={{ color: '#212529', marginBottom: '20px' }}>Latest Posts</h2>

      {loading ? (
        <div style={{ textAlign: "center", padding: "40px" }}>
          <p>Loading posts...</p>
        </div>
      ) : (
        <div>
          {posts.length === 0 ? (
            <div style={{ 
              textAlign: "center", 
              padding: "40px", 
              backgroundColor: "#f8f9fa", 
              borderRadius: "8px",
              color: '#495057'
            }}>
              <p>No posts found.</p>
            </div>
          ) : (
            <div style={{ display: "grid", gap: "20px" }}>
              {posts.map((post) => (
                <PostCard 
                  key={post.id} 
                  post={post} 
                  user={user} 
                  authenticated={authenticated} 
                  onDelete={handleDelete} 
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default React.memo(BlogList);