import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createPost, updatePost, getPostById } from "../api/blogPostService";

const BlogForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState({ title: "", content: "", author: "" });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (id) {
      loadPost();
    }
  }, [id]);

  const loadPost = async () => {
    try {
      const data = await getPostById(id);
      setPost(data);
    } catch (error) {
      alert(error);
    }
  };

  const validate = () => {
    let errs = {};
    if (!post.title) errs.title = "Title is required";
    if (!post.content) errs.content = "Content is required";
    if (!post.author) errs.author = "Author is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      if (id) {
        await updatePost(id, post);
        alert("Post updated successfully");
      } else {
        await createPost(post);
        alert("Post created successfully");
      }
      navigate("/");
    } catch (error) {
      alert(error);
    }
  };

  return (
    <div>
      <h2>{id ? "Edit Blog Post" : "Create Blog Post"}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title:</label>
          <input
            type="text"
            value={post.title}
            onChange={(e) => setPost({ ...post, title: e.target.value })}
          />
          {errors.title && <p style={{ color: "red" }}>{errors.title}</p>}
        </div>

        <div>
          <label>Content:</label>
          <textarea
            value={post.content}
            onChange={(e) => setPost({ ...post, content: e.target.value })}
          />
          {errors.content && <p style={{ color: "red" }}>{errors.content}</p>}
        </div>

        <div>
          <label>Author:</label>
          <input
            type="text"
            value={post.author}
            onChange={(e) => setPost({ ...post, author: e.target.value })}
          />
          {errors.author && <p style={{ color: "red" }}>{errors.author}</p>}
        </div>

        <button type="submit">{id ? "Update" : "Create"}</button>
        <button type="button" onClick={() => navigate("/")}>
          Cancel
        </button>
      </form>
    </div>
  );
};

export default BlogForm;
