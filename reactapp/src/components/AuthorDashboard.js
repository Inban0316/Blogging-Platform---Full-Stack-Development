import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getPosts, deletePost } from "../api/blogPostService";
import { getCurrentUser } from "../api/authService";

const AuthorDashboard = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = getCurrentUser();

  useEffect(() => {
    if (!user || (user.role !== 'AUTHOR' && user.role !== 'ADMIN')) {
      navigate("/");
      return;
    }
    loadAuthorPosts();
  }, [user, navigate]);

  const loadAuthorPosts = async () => {
    try {
      const data = await getPosts();
      // Filter posts by current author if not admin
      const filteredPosts = user.role === 'ADMIN' ? data : data.filter(post => post.authorId === user.id);
      setPosts(filteredPosts);
    } catch (error) {
      alert(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      try {
        await deletePost(id);
        alert("Post deleted successfully");
        loadAuthorPosts();
      } catch (error) {
        alert(error);
      }
    }
  };

  const getStatusBadge = (status) => ({
    backgroundColor: status === 'PUBLISHED' ? '#28a745' : '#ffc107',
    color: status === 'PUBLISHED' ? 'white' : 'black',
    padding: '4px 8px',
    borderRadius: '4px',
    fontSize: '12px',
    fontWeight: 'bold'
  });

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
        <h2>My Dashboard</h2>
        <Link 
          to="/posts/new"
          style={{
            padding: "10px 20px",
            backgroundColor: "#007bff",
            color: "white",
            textDecoration: "none",
            borderRadius: "4px",
            fontWeight: "bold"
          }}
        >
          Create New Post
        </Link>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div>
          <div style={{ marginBottom: "20px" }}>
            <h3>Statistics</h3>
            <div style={{ display: "flex", gap: "20px" }}>
              <div style={{ padding: "15px", backgroundColor: "#f8f9fa", borderRadius: "8px" }}>
                <strong>Total Posts: {posts.length}</strong>
              </div>
              <div style={{ padding: "15px", backgroundColor: "#f8f9fa", borderRadius: "8px" }}>
                <strong>Published: {posts.filter(p => p.status === 'PUBLISHED').length}</strong>
              </div>
              <div style={{ padding: "15px", backgroundColor: "#f8f9fa", borderRadius: "8px" }}>
                <strong>Drafts: {posts.filter(p => p.status === 'DRAFT').length}</strong>
              </div>
            </div>
          </div>

          <h3>My Posts</h3>
          {posts.length === 0 ? (
            <p>No posts found. <Link to="/posts/new">Create your first post!</Link></p>
          ) : (
            <div style={{ display: "grid", gap: "15px" }}>
              {posts.map((post) => (
                <div 
                  key={post.id}
                  style={{
                    border: "1px solid #dee2e6",
                    borderRadius: "8px",
                    padding: "20px",
                    backgroundColor: "white"
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "10px" }}>
                    <h4 style={{ margin: "0", color: "#007bff" }}>{post.title}</h4>
                    <span style={getStatusBadge(post.status)}>{post.status}</span>
                  </div>
                  
                  <p style={{ color: "#6c757d", margin: "10px 0" }}>
                    {post.content.substring(0, 150)}...
                  </p>
                  
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "15px" }}>
                    <small style={{ color: "#6c757d" }}>
                      Created: {new Date(post.createdAt).toLocaleDateString()}
                    </small>
                    <div style={{ display: "flex", gap: "10px" }}>
                      <Link 
                        to={`/posts/${post.id}`}
                        style={{ color: "#007bff", textDecoration: "none" }}
                      >
                        View
                      </Link>
                      <Link 
                        to={`/posts/${post.id}/edit`}
                        style={{ color: "#28a745", textDecoration: "none" }}
                      >
                        Edit
                      </Link>
                      <button 
                        onClick={() => handleDelete(post.id)}
                        style={{
                          background: "none",
                          border: "none",
                          color: "#dc3545",
                          cursor: "pointer",
                          textDecoration: "underline"
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AuthorDashboard;