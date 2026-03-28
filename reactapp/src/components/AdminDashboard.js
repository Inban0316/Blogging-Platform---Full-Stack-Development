import React, { useState, useEffect } from "react";
import { getAllUsers, createUser, deleteUser, getAllPosts, deletePost } from "../api/adminService";
import { getCurrentUser } from "../api/authService";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [activeTab, setActiveTab] = useState("users");
  const [loading, setLoading] = useState(true);
  const [newUser, setNewUser] = useState({ name: "", email: "", password: "", role: "READER" });
  const [showCreateUser, setShowCreateUser] = useState(false);
  const currentUser = getCurrentUser();

  useEffect(() => {
    if (currentUser?.role !== 'ADMIN') {
      alert("Access denied. Admin privileges required.");
      return;
    }
    loadData();
  }, [currentUser]);

  const loadData = async () => {
    try {
      const [usersData, postsData] = await Promise.all([
        getAllUsers(),
        getAllPosts()
      ]);
      setUsers(usersData);
      setPosts(postsData);
    } catch (error) {
      alert("Failed to load data: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      await createUser(newUser);
      setNewUser({ name: "", email: "", password: "", role: "READER" });
      setShowCreateUser(false);
      loadData();
      alert("User created successfully");
    } catch (error) {
      alert("Failed to create user: " + error.message);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await deleteUser(userId);
        loadData();
        alert("User deleted successfully");
      } catch (error) {
        alert("Failed to delete user: " + error.message);
      }
    }
  };

  const handleDeletePost = async (postId) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      try {
        await deletePost(postId);
        loadData();
        alert("Post deleted successfully");
      } catch (error) {
        alert("Failed to delete post: " + error.message);
      }
    }
  };

  if (currentUser?.role !== 'ADMIN') {
    return <div>Access denied. Admin privileges required.</div>;
  }

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
      <h2>Admin Dashboard</h2>
      
      <div style={{ marginBottom: "20px" }}>
        <button
          onClick={() => setActiveTab("users")}
          style={{
            padding: "10px 20px",
            marginRight: "10px",
            backgroundColor: activeTab === "users" ? "#007bff" : "#6c757d",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer"
          }}
        >
          User Management
        </button>
        <button
          onClick={() => setActiveTab("posts")}
          style={{
            padding: "10px 20px",
            backgroundColor: activeTab === "posts" ? "#007bff" : "#6c757d",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer"
          }}
        >
          Post Management
        </button>
      </div>

      {activeTab === "users" && (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <h3>Users ({users.length})</h3>
            <button
              onClick={() => setShowCreateUser(!showCreateUser)}
              style={{
                padding: "8px 16px",
                backgroundColor: "#28a745",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer"
              }}
            >
              {showCreateUser ? "Cancel" : "Create New User"}
            </button>
          </div>

          {showCreateUser && (
            <div style={{ backgroundColor: "#f8f9fa", padding: "20px", borderRadius: "8px", marginBottom: "20px" }}>
              <h4>Create New User</h4>
              <form onSubmit={handleCreateUser}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginBottom: "15px" }}>
                  <input
                    type="text"
                    placeholder="Name"
                    value={newUser.name}
                    onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                    required
                    style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={newUser.email}
                    onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                    required
                    style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
                  />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginBottom: "15px" }}>
                  <input
                    type="password"
                    placeholder="Password"
                    value={newUser.password}
                    onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                    required
                    style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
                  />
                  <select
                    value={newUser.role}
                    onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                    style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
                  >
                    <option value="READER">Reader</option>
                    <option value="AUTHOR">Author</option>
                    <option value="ADMIN">Admin</option>
                  </select>
                </div>
                <button
                  type="submit"
                  style={{
                    padding: "10px 20px",
                    backgroundColor: "#007bff",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer"
                  }}
                >
                  Create User
                </button>
              </form>
            </div>
          )}

          <div style={{ backgroundColor: "white", border: "1px solid #dee2e6", borderRadius: "8px" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ backgroundColor: "#f8f9fa" }}>
                  <th style={{ padding: "12px", textAlign: "left", borderBottom: "1px solid #dee2e6" }}>Name</th>
                  <th style={{ padding: "12px", textAlign: "left", borderBottom: "1px solid #dee2e6" }}>Email</th>
                  <th style={{ padding: "12px", textAlign: "left", borderBottom: "1px solid #dee2e6" }}>Role</th>
                  <th style={{ padding: "12px", textAlign: "left", borderBottom: "1px solid #dee2e6" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td style={{ padding: "12px", borderBottom: "1px solid #dee2e6" }}>{user.name}</td>
                    <td style={{ padding: "12px", borderBottom: "1px solid #dee2e6" }}>{user.email}</td>
                    <td style={{ padding: "12px", borderBottom: "1px solid #dee2e6" }}>
                      <span style={{
                        padding: "4px 8px",
                        borderRadius: "4px",
                        fontSize: "12px",
                        backgroundColor: user.role === 'ADMIN' ? '#dc3545' : user.role === 'AUTHOR' ? '#28a745' : '#007bff',
                        color: 'white'
                      }}>
                        {user.role}
                      </span>
                    </td>
                    <td style={{ padding: "12px", borderBottom: "1px solid #dee2e6" }}>
                      {user.id !== currentUser.id && (
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          style={{
                            padding: "4px 8px",
                            backgroundColor: "#dc3545",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer",
                            fontSize: "12px"
                          }}
                        >
                          Delete
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "posts" && (
        <div>
          <h3>All Posts ({posts.length})</h3>
          <div style={{ backgroundColor: "white", border: "1px solid #dee2e6", borderRadius: "8px" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ backgroundColor: "#f8f9fa" }}>
                  <th style={{ padding: "12px", textAlign: "left", borderBottom: "1px solid #dee2e6" }}>Title</th>
                  <th style={{ padding: "12px", textAlign: "left", borderBottom: "1px solid #dee2e6" }}>Author</th>
                  <th style={{ padding: "12px", textAlign: "left", borderBottom: "1px solid #dee2e6" }}>Status</th>
                  <th style={{ padding: "12px", textAlign: "left", borderBottom: "1px solid #dee2e6" }}>Created</th>
                  <th style={{ padding: "12px", textAlign: "left", borderBottom: "1px solid #dee2e6" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post) => (
                  <tr key={post.id}>
                    <td style={{ padding: "12px", borderBottom: "1px solid #dee2e6" }}>
                      <strong>{post.title}</strong>
                    </td>
                    <td style={{ padding: "12px", borderBottom: "1px solid #dee2e6" }}>{post.author}</td>
                    <td style={{ padding: "12px", borderBottom: "1px solid #dee2e6" }}>
                      <span style={{
                        padding: "4px 8px",
                        borderRadius: "4px",
                        fontSize: "12px",
                        backgroundColor: post.status === 'PUBLISHED' ? '#28a745' : '#ffc107',
                        color: post.status === 'PUBLISHED' ? 'white' : 'black'
                      }}>
                        {post.status}
                      </span>
                    </td>
                    <td style={{ padding: "12px", borderBottom: "1px solid #dee2e6" }}>
                      {new Date(post.creationDate).toLocaleDateString()}
                    </td>
                    <td style={{ padding: "12px", borderBottom: "1px solid #dee2e6" }}>
                      <button
                        onClick={() => handleDeletePost(post.id)}
                        style={{
                          padding: "4px 8px",
                          backgroundColor: "#dc3545",
                          color: "white",
                          border: "none",
                          borderRadius: "4px",
                          cursor: "pointer",
                          fontSize: "12px"
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;