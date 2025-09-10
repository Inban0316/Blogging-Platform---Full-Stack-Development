import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getPosts, deletePost } from "../api/blogPostService";

const BlogList = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      const data = await getPosts();
      setPosts(data);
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
        loadPosts();
      } catch (error) {
        alert(error);
      }
    }
  };

  return (
    <div>
      <h2>Blog Posts</h2>
      <button onClick={() => navigate("/posts/new")}>Create New Post</button>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              <strong>{post.title}</strong> by {post.author} on {post.creationDate}
              <div>
                <Link to={`/posts/${post.id}`}>View</Link>{" | "}
                <Link to={`/posts/${post.id}/edit`}>Edit</Link>{" | "}
                <button onClick={() => handleDelete(post.id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default BlogList;
