import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { register } from "../api/authService";

const Register = () => {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(formData.name, formData.email, formData.password);
      setSuccess("Registration successful! Please login.");
      setTimeout(() => navigate("/login"), 2000);
    } catch (error) {
      setError(error);
    }
  };

  return (
    <div style={{ 
      maxWidth: "400px", 
      margin: "50px auto", 
      padding: "30px",
      backgroundColor: "white",
      borderRadius: "8px",
      boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
    }}>
      <h2 style={{ color: "#212529", textAlign: "center", marginBottom: "30px" }}>Register</h2>
      {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}
      {success && <p style={{ color: "green", textAlign: "center" }}>{success}</p>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "8px", color: "#495057", fontWeight: "500" }}>Name:</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            style={{ 
              width: "100%", 
              padding: "12px", 
              fontSize: "16px",
              border: "1px solid #ced4da",
              borderRadius: "4px",
              outline: "none"
            }}
          />
        </div>
        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "8px", color: "#495057", fontWeight: "500" }}>Email:</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            style={{ 
              width: "100%", 
              padding: "12px", 
              fontSize: "16px",
              border: "1px solid #ced4da",
              borderRadius: "4px",
              outline: "none"
            }}
          />
        </div>
        <div style={{ marginBottom: "25px" }}>
          <label style={{ display: "block", marginBottom: "8px", color: "#495057", fontWeight: "500" }}>Password:</label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
            style={{ 
              width: "100%", 
              padding: "12px", 
              fontSize: "16px",
              border: "1px solid #ced4da",
              borderRadius: "4px",
              outline: "none"
            }}
          />
        </div>
        <button 
          type="submit"
          style={{ 
            width: "100%", 
            padding: "12px", 
            fontSize: "16px", 
            backgroundColor: "#28a745",
            color: "white", 
            border: "none", 
            borderRadius: "4px", 
            cursor: "pointer",
            fontWeight: "500"
          }}
        >
          Register
        </button>
      </form>
      <p style={{ textAlign: "center", marginTop: "20px", color: "#6c757d" }}>
        Already have an account? <Link to="/login" style={{ color: "#007bff" }}>Login here</Link>
      </p>
    </div>
  );
};

export default Register;