import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getPostById } from "../api/blogPostService";
import { getCurrentUser, isAuthenticated } from "../api/authService";
import axios from "axios";

const BlogDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [likeInfo, setLikeInfo] = useState({ likeCount: 0, isLiked: false });
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportData, setReportData] = useState({ reason: "", description: "" });
  const authenticated = isAuthenticated();

  useEffect(() => {
    fetchPost();
    fetchComments();
    fetchLikeInfo();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchPost = async () => {
    try {
      const data = await getPostById(id);
      setPost(data);
    } catch (error) {
      alert(error);
    }
  };

  const fetchComments = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`http://localhost:8080/api/posts/${id}/comments`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      setComments(res.data);
    } catch (error) {
      console.error('Failed to fetch comments:', error);
    }
  };

  const fetchLikeInfo = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`http://localhost:8080/api/posts/${id}/likes`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      setLikeInfo(res.data);
    } catch (error) {
      console.error('Failed to fetch like info:', error);
    }
  };

  const handleLike = async () => {
    if (!authenticated) {
      alert('Please login to like posts');
      return;
    }
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(`http://localhost:8080/api/posts/${id}/likes`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setLikeInfo(res.data);
    } catch (error) {
      alert('Failed to toggle like');
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!authenticated) {
      alert('Please login to comment');
      return;
    }
    if (!newComment.trim()) return;
    
    try {
      const token = localStorage.getItem('token');
      await axios.post(`http://localhost:8080/api/posts/${id}/comments`, 
        { commentText: newComment },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNewComment("");
      fetchComments();
    } catch (error) {
      alert('Failed to add comment');
    }
  };

  const handleReport = async (e) => {
    e.preventDefault();
    if (!authenticated) {
      alert('Please login to report posts');
      return;
    }
    
    try {
      const token = localStorage.getItem('token');
      await axios.post(`http://localhost:8080/api/posts/${id}/reports`, reportData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Post reported successfully');
      setShowReportModal(false);
      setReportData({ reason: "", description: "" });
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to report post');
    }
  };

  if (!post) return <p>Loading...</p>;

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 25%, #0f3460 50%, #533483 75%, #7209b7 100%)',
      padding: '40px 20px'
    }}>
      <div style={{
        maxWidth: "900px",
        margin: "0 auto",
        background: 'rgba(26, 32, 44, 0.95)',
        backdropFilter: 'blur(20px)',
        borderRadius: '25px',
        padding: '50px',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
        border: '1px solid rgba(255, 255, 255, 0.1)'
      }}>
      <div style={{ marginBottom: "30px", textAlign: 'center' }}>
        <h1 style={{
          fontSize: '3rem',
          fontWeight: '800',
          background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          marginBottom: '20px',
          lineHeight: '1.2'
        }}>{post.title}</h1>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '20px',
          marginBottom: '25px',
          flexWrap: 'wrap'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(255, 107, 107, 0.1)',
            padding: '8px 16px',
            borderRadius: '25px',
            border: '1px solid rgba(255, 107, 107, 0.2)'
          }}>
            <span style={{ fontSize: '1.2rem' }}>✍️</span>
            <span style={{ fontWeight: '600', color: '#333' }}>By {post.author}</span>
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(102, 126, 234, 0.1)',
            padding: '8px 16px',
            borderRadius: '25px',
            border: '1px solid rgba(102, 126, 234, 0.2)'
          }}>
            <span style={{ fontSize: '1.2rem' }}>📅</span>
            <span style={{ fontWeight: '600', color: '#333' }}>{new Date(post.creationDate).toLocaleDateString()}</span>
          </div>
        </div>
        
        {post.tags && post.tags.length > 0 && (
          <div style={{ marginBottom: "15px" }}>
            {post.tags.map((tag) => (
              <span key={tag.name} style={{
                backgroundColor: "#e9ecef",
                padding: "4px 8px",
                borderRadius: "12px",
                fontSize: "12px",
                marginRight: "8px"
              }}>
                {tag.name}
              </span>
            ))}
          </div>
        )}
      </div>

      <div style={{
        lineHeight: "1.8",
        marginBottom: "40px",
        whiteSpace: "pre-wrap",
        fontSize: '1.1rem',
        color: '#444',
        background: 'rgba(255, 255, 255, 0.7)',
        padding: '30px',
        borderRadius: '20px',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.05)'
      }}>
        {post.content}
      </div>

      <div style={{ display: "flex", gap: "15px", marginBottom: "30px", paddingBottom: "20px", borderBottom: "1px solid #dee2e6" }}>
        <button 
          onClick={handleLike}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "5px",
            padding: "8px 16px",
            border: "1px solid #dee2e6",
            borderRadius: "20px",
            background: likeInfo.isLiked ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" : "white",
            color: likeInfo.isLiked ? "white" : "#667eea",
            cursor: "pointer"
          }}
        >
          ❤️ {likeInfo.likeCount}
        </button>
        
        <button 
          onClick={() => setShowReportModal(true)}
          style={{
            padding: "8px 16px",
            border: "1px solid #dc3545",
            borderRadius: "20px",
            backgroundColor: "white",
            color: "#dc3545",
            cursor: "pointer"
          }}
        >
          🚩 Report
        </button>
      </div>

      <div>
        <h3>Comments ({comments.length})</h3>
        
        {authenticated && (
          <form onSubmit={handleComment} style={{ marginBottom: "20px" }}>
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write a comment..."
              rows="3"
              style={{ width: "100%", padding: "10px", borderRadius: "4px", border: "1px solid #dee2e6" }}
            />
            <button 
              type="submit"
              style={{
                marginTop: "10px",
                padding: "8px 16px",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer"
              }}
            >
              Post Comment
            </button>
          </form>
        )}

        <div>
          {comments.map((comment) => (
            <div key={comment.id} style={{
              padding: "15px",
              marginBottom: "10px",
              backgroundColor: "#f8f9fa",
              borderRadius: "8px",
              border: "1px solid #dee2e6"
            }}>
              <div style={{ fontWeight: "bold", marginBottom: "5px" }}>
                {comment.user?.name || 'Anonymous'}
              </div>
              <div style={{ color: "#6c757d", fontSize: "12px", marginBottom: "8px" }}>
                {new Date(comment.createdAt).toLocaleString()}
              </div>
              <div>{comment.commentText}</div>
            </div>
          ))}
        </div>
      </div>

      {showReportModal && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0,0,0,0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "8px",
            maxWidth: "400px",
            width: "90%"
          }}>
            <h3>Report Post</h3>
            <form onSubmit={handleReport}>
              <div style={{ marginBottom: "15px" }}>
                <label style={{ display: "block", marginBottom: "5px" }}>Reason:</label>
                <select
                  value={reportData.reason}
                  onChange={(e) => setReportData({...reportData, reason: e.target.value})}
                  required
                  style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid #dee2e6" }}
                >
                  <option value="">Select a reason</option>
                  <option value="spam">Spam</option>
                  <option value="inappropriate">Inappropriate Content</option>
                  <option value="harassment">Harassment</option>
                  <option value="misinformation">Misinformation</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div style={{ marginBottom: "15px" }}>
                <label style={{ display: "block", marginBottom: "5px" }}>Description (optional):</label>
                <textarea
                  value={reportData.description}
                  onChange={(e) => setReportData({...reportData, description: e.target.value})}
                  rows="3"
                  style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid #dee2e6" }}
                />
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                <button type="submit" style={{
                  padding: "8px 16px",
                  background: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer"
                }}>Submit Report</button>
                <button type="button" onClick={() => setShowReportModal(false)} style={{
                  padding: "8px 16px",
                  background: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer"
                }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div style={{
        marginTop: "40px",
        paddingTop: "30px",
        borderTop: "2px solid rgba(255, 107, 107, 0.2)",
        textAlign: 'center'
      }}>
        <Link to="/" style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '10px',
          padding: '15px 30px',
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '50px',
          fontWeight: '600',
          fontSize: '1.1rem',
          transition: 'all 0.3s ease',
          boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)'
        }}
        onMouseOver={(e) => {
          e.target.style.transform = 'translateY(-3px)';
          e.target.style.boxShadow = '0 12px 35px rgba(102, 126, 234, 0.6)';
        }}
        onMouseOut={(e) => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)';
        }}>
          <span>←</span>
          Back to All Posts
        </Link>
      </div>
      </div>
    </div>
  );
};

export default BlogDetail;
