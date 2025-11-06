// client/src/pages/HiringManagerRegister.js
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function HiringManagerRegister() {
  const [form, setForm] = useState({
    firstName: "", lastName: "", companyName: "", email: "", phone: "", password: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const handleChange = (e) => setForm({...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await axios.post("/api/hiringManager/register", form);
      const { data } = res.data;
      // store token (localStorage example)
      localStorage.setItem("token", data.token);
      setUser({ id: data.id, email: data.email, role: data.role, token: data.token });
      navigate("/hiring-manager/dashboard");
    } catch (err) {
      setError(err?.response?.data?.message || "Registration failed");
      console.error("Register error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <h2>Hiring Manager - Register</h2>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="First name" required/>
        <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Last name" required/>
        <input name="companyName" value={form.companyName} onChange={handleChange} placeholder="Company" required/>
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" type="email" required/>
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" required/>
        <input name="password" value={form.password} onChange={handleChange} placeholder="Password" type="password" required/>
        <button type="submit" disabled={loading}>{loading ? "Registering..." : "Register"}</button>
      </form>
    </div>
  );
}
