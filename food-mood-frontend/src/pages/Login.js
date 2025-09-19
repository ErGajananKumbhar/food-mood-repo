// src/pages/Login.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../utils/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      const res = await API.post("/login", {
        email,
        password,
      });
      
      console.log("Login Response:", res.data); // For debugging
      
      // Store the authentication data
      login(res.data);
      
      // ✅ UPDATED: Check role from the top-level field (not from user.roles)
      const userRole = res.data.role?.toLowerCase() || "";
      const isAdmin = userRole === "admin";
      
      if (isAdmin) {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials");
      console.error("Login error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <form className="form" onSubmit={handleSubmit}>
        <h2 className="page-title">Login</h2>
        
        {error && (
          <div style={{ 
            backgroundColor: "#ffebee", 
            color: "#c62828", 
            padding: "10px", 
            borderRadius: "4px", 
            marginBottom: "15px",
            border: "1px solid #ef9a9a"
          }}>
            {error}
          </div>
        )}
        
        <div className="field">
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        
        <div className="field">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        
        <button 
          type="submit" 
          className="btn-primary"
          disabled={loading}
          style={{ opacity: loading ? 0.7 : 1 }}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
        
        <p className="helper" style={{ textAlign: "center", marginTop: "15px" }}>
          Don't have an account? <a href="/register" style={{ color: "#0d6efd" }}>Register here</a>
        </p>
      </form>
    </div>
  );
}