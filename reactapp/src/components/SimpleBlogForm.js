import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createPost, updatePost, getPostById } from "../api/blogPostService";

const SimpleBlogForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState({ 
    title: "", 
    content: "", 
    status: "DRAFT",
    tags: []
  });
  const [newTag, setNewTag] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      loadPost();
    }
  }, [id]);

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
      console.error("Failed to load post:", error);
      alert("Failed to load post");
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

    setLoading(true);
    try {
      const postData = {
        title: post.title,
        content: post.content,
        status: post.status,
        tags: post.tags
      };

      if (id) {
        await updatePost(id, postData);
        alert("Post updated successfully!");
      } else {
        await createPost(postData);
        alert("Post created successfully!");
      }
      navigate("/");
    } catch (error) {
      console.error("Form submission error:", error);
      alert("Failed to save post: " + error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
      <h2>{id ? "Edit Blog Post" : "Create Blog Post"}</h2>
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "15px" }}>
          <label style={{ display: "block", marginBottom: "5px" }}>Title:</label>
          <input
            type="text"
            value={post.title}
            onChange={(e) => setPost({ ...post, title: e.target.value })}
            style={{ width: "100%", padding: "8px", fontSize: "16px" }}
            placeholder="Enter post title"
          />
          {errors.title && <p style={{ color: "red", margin: "5px 0" }}>{errors.title}</p>}
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label style={{ display: "block", marginBottom: "5px" }}>Content:</label>
          <textarea
            value={post.content}
            onChange={(e) => setPost({ ...post, content: e.target.value })}
            rows="10"
            style={{ width: "100%", padding: "8px", fontSize: "16px", resize: "vertical" }}
            placeholder="Write your blog post content here..."
          />
          {errors.content && <p style={{ color: "red", margin: "5px 0" }}>{errors.content}</p>}
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label style={{ display: "block", marginBottom: "5px" }}>Status:</label>
          <select
            value={post.status}
            onChange={(e) => setPost({ ...post, status: e.target.value })}
            style={{ padding: "8px", fontSize: "16px" }}
          >
            <option value="DRAFT">Draft</option>
            <option value="PUBLISHED">Published</option>
          </select>
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label style={{ display: "block", marginBottom: "5px" }}>Tags:</label>
          <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
            <input
              type="text"
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              placeholder="Add a tag"
              style={{ flex: 1, padding: "8px", fontSize: "16px" }}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
            />
            <button
              type="button"
              onClick={handleAddTag}
              style={{ padding: "8px 16px", fontSize: "16px" }}
            >
              Add Tag
            </button>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {post.tags.map((tag, index) => (
              <span
                key={index}
                style={{
                  backgroundColor: "#e0e0e0",
                  padding: "4px 8px",
                  borderRadius: "4px",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px"
                }}
              >
                {tag.name}
                <button
                  type="button"
                  onClick={() => handleRemoveTag(tag)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "red",
                    cursor: "pointer",
                    fontSize: "14px"
                  }}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <button 
            type="submit"
            disabled={loading}
            style={{ 
              padding: "10px 20px", 
              fontSize: "16px", 
              backgroundColor: loading ? "#ccc" : "#007bff", 
              color: "white", 
              border: "none", 
              borderRadius: "4px", 
              cursor: loading ? "not-allowed" : "pointer" 
            }}
          >
            {loading ? "Saving..." : (id ? "Update" : "Create")}
          </button>
          <button 
            type="button" 
            onClick={() => navigate("/")}
            style={{ 
              padding: "10px 20px", 
              fontSize: "16px", 
              backgroundColor: "#6c757d", 
              color: "white", 
              border: "none", 
              borderRadius: "4px", 
              cursor: "pointer" 
            }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default SimpleBlogForm;