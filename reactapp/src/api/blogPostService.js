import axios from "axios";

const API_URL = "http://localhost:5000/posts"; // adjust to your backend URL

export const getPosts = async () => {
  try {
    const res = await axios.get(API_URL);
    return res.data;
  } catch (err) {
    throw err.response?.data?.message || "Failed to fetch posts";
  }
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
  try {
    const res = await axios.post(API_URL, post);
    return res.data;
  } catch (err) {
    throw err.response?.data?.message || "Failed to create post";
  }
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
  } catch (err) {
    throw err.response?.data?.message || "Failed to delete post";
  }
};
