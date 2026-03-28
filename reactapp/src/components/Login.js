import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../api/authService";

const Login = () => {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(credentials.email, credentials.password);
      navigate("/");
      window.location.reload();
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
      <h2 style={{ color: "#212529", textAlign: "center", marginBottom: "30px" }}>Login</h2>
      {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "20px" }}>
          <label style={{ display: "block", marginBottom: "8px", color: "#495057", fontWeight: "500" }}>Email:</label>
          <input
            type="email"
            value={credentials.email}
            onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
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
            value={credentials.password}
            onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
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
            backgroundColor: "#007bff",
            color: "white", 
            border: "none", 
            borderRadius: "4px", 
            cursor: "pointer",
            fontWeight: "500"
          }}
        >
          Login
        </button>
      </form>
      <p style={{ textAlign: "center", marginTop: "20px", color: "#6c757d" }}>
        Don't have an account? <Link to="/register" style={{ color: "#007bff" }}>Register here</Link>
      </p>
    </div>
  );
};

export default Login;