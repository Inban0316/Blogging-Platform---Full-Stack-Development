import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createPost, updatePost, getPostById, getTags } from "../api/blogPostService";

const BlogForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState({ 
    title: "", 
    content: "", 
    status: "DRAFT",
    tags: []
  });
  const [availableTags, setAvailableTags] = useState([]);
  const [newTag, setNewTag] = useState("");
  const [errors, setErrors] = useState({});
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    loadTags();
    if (id) {
      loadPost();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const loadTags = async () => {
    try {
      const data = await getTags();
      setAvailableTags(data);
    } catch (error) {
      console.error("Failed to load tags");
    }
  };

  const loadPost = async () => {
    try {
      const data = await getPostById(id);
      setPost({
        title: data.title || "",
        content: data.content || "",
        status: data.status || "DRAFT",
        tags: data.tags || []
      });
    } catch (error) {
      setErrorMessage("Failed to load post. Please try again.");
    }
  };

  const validate = () => {
    let errs = {};
    if (!post.title.trim()) errs.title = "Title is required";
    if (!post.content.trim()) errs.content = "Content is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleAddTag = () => {
    if (newTag.trim() && !post.tags.some(tag => tag.name === newTag.trim())) {
      setPost({
        ...post,
        tags: [...post.tags, { name: newTag.trim() }]
      });
      setNewTag("");
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setPost({
      ...post,
      tags: post.tags.filter(tag => tag.name !== tagToRemove.name)
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const postData = {
        title: post.title,
        content: post.content,
        status: post.status,
        tags: post.tags
      };

      if (id) {
        await updatePost(id, postData);
      } else {
        await createPost(postData);
      }
      
      navigate("/");
      
    } catch (error) {
      console.error('Form submission error:', error);
      setErrorMessage("Failed to save post. Please try again.");
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 25%, #0f3460 50%, #533483 75%, #7209b7 100%)',
      padding: '40px 20px'
    }}>
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        borderRadius: '25px',
        padding: '40px',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        {/* Header Section */}
        <div style={{
          textAlign: 'center',
          marginBottom: '40px',
          position: 'relative'
        }}>
          <div style={{
            fontSize: '4rem',
            marginBottom: '20px'
          }}>{id ? '✏️' : '✨'}</div>
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: '800',
            background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '10px'
          }}>
            {id ? "Edit Your Story" : "Tell Your Story"}
          </h1>
          <p style={{
            color: '#666',
            fontSize: '1.1rem',
            margin: 0
          }}>
            {id ? "Polish your masterpiece" : "Share your thoughts with the world"}
          </p>
        </div>
        {errorMessage && (
          <div style={{
            background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
            color: 'white',
            padding: '15px 20px',
            marginBottom: '25px',
            borderRadius: '15px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            boxShadow: '0 4px 15px rgba(255, 107, 107, 0.3)'
          }}>
            <span style={{ fontSize: '1.2rem' }}>⚠️</span>
            {errorMessage}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          {/* Title Section */}
          <div style={{ marginBottom: '30px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginBottom: '15px'
            }}>
              <span style={{ fontSize: '1.5rem' }}>📝</span>
              <label style={{
                fontSize: '1.2rem',
                fontWeight: '600',
                color: '#333'
              }}>Title</label>
            </div>
            <input
              type="text"
              value={post.title}
              onChange={(e) => setPost({ ...post, title: e.target.value })}
              placeholder="Enter an engaging title..."
              style={{
                width: '100%',
                padding: '20px',
                fontSize: '1.3rem',
                fontWeight: '600',
                border: '2px solid rgba(255, 107, 107, 0.2)',
                borderRadius: '15px',
                background: 'rgba(255, 255, 255, 0.8)',
                transition: 'all 0.3s ease',
                outline: 'none'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#ff6b6b';
                e.target.style.boxShadow = '0 0 20px rgba(255, 107, 107, 0.2)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'rgba(255, 107, 107, 0.2)';
                e.target.style.boxShadow = 'none';
              }}
            />
            {errors.title && (
              <p style={{
                color: '#ff6b6b',
                margin: '10px 0 0 0',
                fontSize: '0.9rem',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}>
                <span>⚠️</span>
                {errors.title}
              </p>
            )}
          </div>

          {/* Content Section */}
          <div style={{ marginBottom: '30px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginBottom: '15px'
            }}>
              <span style={{ fontSize: '1.5rem' }}>📚</span>
              <label style={{
                fontSize: '1.2rem',
                fontWeight: '600',
                color: '#333'
              }}>Content</label>
              <div style={{
                marginLeft: 'auto',
                fontSize: '0.9rem',
                color: '#666',
                background: 'rgba(255, 107, 107, 0.1)',
                padding: '5px 12px',
                borderRadius: '20px'
              }}>
                {post.content.length} characters
              </div>
            </div>
            <textarea
              value={post.content}
              onChange={(e) => setPost({ ...post, content: e.target.value })}
              placeholder="Start writing your story... \n\nTip: Use clear paragraphs and engaging language to connect with your readers."
              rows="12"
              style={{
                width: '100%',
                padding: '25px',
                fontSize: '1.1rem',
                lineHeight: '1.6',
                border: '2px solid rgba(255, 107, 107, 0.2)',
                borderRadius: '15px',
                background: 'rgba(255, 255, 255, 0.8)',
                resize: 'vertical',
                minHeight: '300px',
                transition: 'all 0.3s ease',
                outline: 'none',
                fontFamily: 'inherit'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#ff6b6b';
                e.target.style.boxShadow = '0 0 20px rgba(255, 107, 107, 0.2)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'rgba(255, 107, 107, 0.2)';
                e.target.style.boxShadow = 'none';
              }}
            />
            {errors.content && (
              <p style={{
                color: '#ff6b6b',
                margin: '10px 0 0 0',
                fontSize: '0.9rem',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}>
                <span>⚠️</span>
                {errors.content}
              </p>
            )}
          </div>

          {/* Status Section */}
          <div style={{ marginBottom: '30px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginBottom: '15px'
            }}>
              <span style={{ fontSize: '1.5rem' }}>📊</span>
              <label style={{
                fontSize: '1.2rem',
                fontWeight: '600',
                color: '#333'
              }}>Status</label>
            </div>
            <select
              value={post.status}
              onChange={(e) => setPost({ ...post, status: e.target.value })}
              style={{
                width: '100%',
                padding: '15px',
                fontSize: '1rem',
                border: '2px solid rgba(255, 107, 107, 0.2)',
                borderRadius: '15px',
                background: 'rgba(255, 255, 255, 0.8)',
                transition: 'all 0.3s ease',
                outline: 'none',
                cursor: 'pointer'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#ff6b6b';
                e.target.style.boxShadow = '0 0 20px rgba(255, 107, 107, 0.2)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'rgba(255, 107, 107, 0.2)';
                e.target.style.boxShadow = 'none';
              }}
            >
              <option value="DRAFT">📝 Draft</option>
              <option value="PUBLISHED">🌐 Published</option>
            </select>
          </div>

          {/* Tags Section */}
          <div style={{ marginBottom: '40px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginBottom: '15px'
            }}>
              <span style={{ fontSize: '1.5rem' }}>🔖</span>
              <label style={{
                fontSize: '1.2rem',
                fontWeight: '600',
                color: '#333'
              }}>Tags</label>
              <div style={{
                marginLeft: 'auto',
                fontSize: '0.9rem',
                color: '#666',
                background: 'rgba(255, 107, 107, 0.1)',
                padding: '5px 12px',
                borderRadius: '20px'
              }}>
                {post.tags.length} tags
              </div>
            </div>
            
            <div style={{
              display: 'flex',
              gap: '15px',
              marginBottom: '20px',
              alignItems: 'stretch'
            }}>
              <input
                type="text"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                placeholder="Add a tag (e.g., React, JavaScript)..."
                style={{
                  flex: 1,
                  padding: '15px',
                  fontSize: '1rem',
                  border: '2px solid rgba(255, 107, 107, 0.2)',
                  borderRadius: '15px',
                  background: 'rgba(255, 255, 255, 0.8)',
                  transition: 'all 0.3s ease',
                  outline: 'none'
                }}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                onFocus={(e) => {
                  e.target.style.borderColor = '#ff6b6b';
                  e.target.style.boxShadow = '0 0 20px rgba(255, 107, 107, 0.2)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(255, 107, 107, 0.2)';
                  e.target.style.boxShadow = 'none';
                }}
              />
              <button
                type="button"
                onClick={handleAddTag}
                style={{
                  padding: '15px 25px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '15px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 15px rgba(255, 107, 107, 0.4)'
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 8px 25px rgba(255, 107, 107, 0.6)';
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 15px rgba(255, 107, 107, 0.4)';
                }}
              >
                ➕ Add Tag
              </button>
            </div>
            
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              minHeight: '50px',
              padding: '15px',
              background: 'rgba(255, 255, 255, 0.5)',
              borderRadius: '15px',
              border: '2px dashed rgba(255, 107, 107, 0.3)'
            }}>
              {post.tags.length === 0 ? (
                <div style={{
                  color: '#999',
                  fontStyle: 'italic',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <span>🏷️</span>
                  No tags added yet. Tags help readers discover your content!
                </div>
              ) : (
                post.tags.map((tag) => (
                  <span
                    key={tag.name}
                    style={{
                      background: 'linear-gradient(135deg, rgba(255, 107, 107, 0.1), rgba(238, 90, 36, 0.1))',
                      padding: '8px 15px',
                      borderRadius: '25px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      border: '1px solid rgba(255, 107, 107, 0.3)',
                      fontSize: '0.9rem',
                      fontWeight: '500',
                      color: '#333',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <span>🏷️</span>
                    {tag.name}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#ff6b6b',
                        cursor: 'pointer',
                        fontSize: '1.2rem',
                        padding: '0',
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseOver={(e) => {
                        e.target.style.background = '#ff6b6b';
                        e.target.style.color = 'white';
                      }}
                      onMouseOut={(e) => {
                        e.target.style.background = 'none';
                        e.target.style.color = '#ff6b6b';
                      }}
                    >
                      ×
                    </button>
                  </span>
                ))
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{
            display: 'flex',
            gap: '20px',
            justifyContent: 'center',
            paddingTop: '30px',
            borderTop: '1px solid rgba(255, 107, 107, 0.2)'
          }}>
            <button 
              type="submit"
              style={{
                padding: '18px 40px',
                fontSize: '1.1rem',
                fontWeight: '700',
                background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
                color: 'white',
                border: 'none',
                borderRadius: '50px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 8px 25px rgba(255, 107, 107, 0.4)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-3px)';
                e.target.style.boxShadow = '0 12px 35px rgba(255, 107, 107, 0.6)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 8px 25px rgba(255, 107, 107, 0.4)';
              }}
            >
              <span>{id ? '✨' : '🚀'}</span>
              {id ? "Update Post" : "Publish Post"}
            </button>
            
            <button 
              type="button" 
              onClick={() => navigate("/")}
              style={{
                padding: '18px 40px',
                fontSize: '1.1rem',
                fontWeight: '600',
                background: 'rgba(108, 117, 125, 0.1)',
                color: '#6c757d',
                border: '2px solid rgba(108, 117, 125, 0.3)',
                borderRadius: '50px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}
              onMouseOver={(e) => {
                e.target.style.background = '#6c757d';
                e.target.style.color = 'white';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseOut={(e) => {
                e.target.style.background = 'rgba(108, 117, 125, 0.1)';
                e.target.style.color = '#6c757d';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              <span>←</span>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BlogForm;
