import React, { useState } from "react";
import api from "../api/axiosConfig";
import { useNavigate } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "",confirmPassword:"" });
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.firstName || !form.lastName || !form.email || !form.password || !form.confirmPassword) return;
    try {
      setBusy(true);
      await api.post("/register", form); // POST http://localhost:8083/api/register
      alert("Registered successfully. Please login.");
      navigate("/login");
    } catch (e) {
      alert("Registration failed. Check console.");
      console.error(e);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="container">
      <div className="page-title">Create Account</div>
      <form className="form" onSubmit={onSubmit}>
        <div className="field">
          <label>First Name</label>
          <input name="firstName" value={form.firstName} onChange={onChange} />
        </div>
        <div className="field">
          <label>Last Name</label>
          <input name="lastName" value={form.lastName} onChange={onChange} />
        </div>
        <div className="field">
          <label>Email</label>
          <input type="email" name="email" value={form.email} onChange={onChange} />
        </div>
        <div className="field">
          <label>Password</label>
          <input type="password" name="password" value={form.password} onChange={onChange} />
        </div>
        <div className="field">
          <label>ConfirmPassword</label>
          <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={onChange} />
        </div>
        
        <button disabled={busy} className="btn-primary" type="submit">
          {busy ? "Creating..." : "Register"}
        </button>
        <div className="helper">Already have an account? Login from the top-right.</div>
      </form>
    </div>
  );
}

export default Register;
