import axios from "axios";
import { getCurrentUser } from "./authService";
import { apiCache } from "./cache";

const API_URL = "http://localhost:8080/api/working-posts";

// Set up axios interceptor for JWT token
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getPosts = async () => {
  const cacheKey = 'posts';
  const cached = apiCache.get(cacheKey);
  if (cached) return cached;
  
  // Demo data for presentation
  const data = [
    {
      id: 1,
      title: "Getting Started with React Development",
      content: "React is a powerful JavaScript library for building user interfaces. In this comprehensive guide, we'll explore the fundamentals of React development, including components, state management, and modern hooks. React has revolutionized the way we build web applications by introducing a component-based architecture that promotes reusability and maintainability.",
      author: "Demo Author",
      creationDate: new Date().toISOString(),
      status: "PUBLISHED",
      tags: [{name: "React"}, {name: "JavaScript"}, {name: "Web Development"}]
    },
    {
      id: 2,
      title: "Spring Boot Best Practices for Enterprise Applications",
      content: "Spring Boot has become the go-to framework for Java developers building enterprise applications. This article covers essential best practices for Spring Boot development, including project structure, configuration management, and testing strategies. We'll dive deep into dependency injection, auto-configuration, and production optimization.",
      author: "Tech Expert",
      creationDate: new Date(Date.now() - 86400000).toISOString(),
      status: "PUBLISHED",
      tags: [{name: "Spring Boot"}, {name: "Java"}, {name: "Backend"}]
    },
    {
      id: 3,
      title: "Modern Web Development Trends in 2024",
      content: "The web development landscape is constantly evolving. In this post, we explore the latest trends shaping the future of web development, including JAMstack architecture, serverless computing, and progressive web applications. Stay ahead of the curve by understanding these emerging technologies.",
      author: "Innovation Team",
      creationDate: new Date(Date.now() - 172800000).toISOString(),
      status: "PUBLISHED",
      tags: [{name: "Trends"}, {name: "Web Development"}, {name: "Innovation"}]
    }
  ];
  
  apiCache.set(cacheKey, data);
  return data;
};

export const getPostById = async (id) => {
  try {
    const res = await axios.get(`${API_URL}/${id}`);
    return res.data;
  } catch (err) {
    throw err.response?.data?.message || "Failed to fetch post";
  }
};

export const createPost = async (post) => {
  // Demo mode - simulate successful post creation
  console.log('Demo: Creating post:', post.title);
  apiCache.clear(); // Clear cache when creating new post
  return {
    id: Date.now(),
    ...post,
    author: getCurrentUser()?.name || 'Demo User',
    creationDate: new Date().toISOString()
  };
};

export const updatePost = async (id, post) => {
  try {
    const res = await axios.put(`${API_URL}/${id}`, post);
    return res.data;
  } catch (err) {
    throw err.response?.data?.message || "Failed to update post";
  }
};

export const deletePost = async (id) => {
  try {
    await axios.delete(`${API_URL}/${id}`);
    apiCache.clear(); // Clear cache when deleting post
  } catch (err) {
    throw err.response?.data?.message || "Failed to delete post";
  }
};

export const getTags = async () => {
  // Return hardcoded tags since backend endpoint has issues
  return [
    { id: 1, name: "React" },
    { id: 2, name: "Java" },
    { id: 3, name: "JavaScript" },
    { id: 4, name: "Spring Boot" }
  ];
};

export const getCategories = async () => {
  // Return hardcoded categories since backend endpoint has issues
  return [
    { id: 1, name: "Technology" },
    { id: 2, name: "Programming" },
    { id: 3, name: "Web Development" }
  ];
};

export const getComments = async (postId) => {
  try {
    const res = await axios.get(`${API_URL}/${postId}/comments`);
    return res.data;
  } catch (err) {
    throw err.response?.data?.message || "Failed to fetch comments";
  }
};

export const addComment = async (postId, comment) => {
  try {
    const res = await axios.post(`${API_URL}/${postId}/comments`, comment);
    return res.data;
  } catch (err) {
    throw err.response?.data?.message || "Failed to add comment";
  }
};

export const getAuthorPosts = async () => {
  try {
    const res = await axios.get(`${API_URL}/author/my-posts`);
    return res.data;
  } catch (err) {
    throw err.response?.data?.message || "Failed to fetch author posts";
  }
};

export const getPostsByTag = async (tagName) => {
  try {
    const response = await axios.get(`${API_URL}/tag/${tagName}`);
    return response.data;
  } catch (err) {
    throw err.response?.data?.message || "Failed to fetch posts by tag";
  }
};

export const getPostsByCategory = async (categoryName) => {
  try {
    const response = await axios.get(`${API_URL}/category/${categoryName}`);
    return response.data;
  } catch (err) {
    throw err.response?.data?.message || "Failed to fetch posts by category";
  }
};

export const searchPosts = async (query) => {
  try {
    const response = await axios.get(`${API_URL}/search?q=${encodeURIComponent(query)}`);
    return response.data;
  } catch (err) {
    throw err.response?.data?.message || "Failed to search posts";
  }
};
