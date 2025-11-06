import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../App.css';

const EmployerRegister = () => {
  const [formData, setFormData] = useState({
    companyName: '',
    hiringManagerFirstName: '',
    hiringManagerLastName: '',
    email: '',
    hiringManagerPhone: '',
    password: '',
    confirmPassword: ''
    
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register } = useAuth(); // ✅ use single register()
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    const employerData = {
      companyName: formData.companyName.trim(),
      hiringManagerFirstName: formData.hiringManagerFirstName.trim(),
      hiringManagerLastName: formData.hiringManagerLastName.trim(),
      email: formData.email.trim(),
      hiringManagerPhone: formData.hiringManagerPhone.trim(),
      password: formData.password,
      userType: "employer" // ✅ important
    };

    const result = await register(employerData);
    setLoading(false);

    if (result.success) {
      navigate('/profile'); // ✅ common profile page
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="auth-container">
      <h2>Employer Signup</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Company Name *</label>
          <input type="text" name="companyName" onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Manager First Name *</label>
          <input type="text" name="hiringManagerFirstName" onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Manager Last Name *</label>
          <input type="text" name="hiringManagerLastName" onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Email *</label>
          <input type="email" name="email" onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Phone (optional)</label>
          <input type="tel" name="hiringManagerPhone" onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Password *</label>
          <input type="password" name="password" onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Confirm Password *</label>
          <input type="password" name="confirmPassword" onChange={handleChange} required />
        </div>

        {error && <p className="error">{error}</p>}

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Signing Up...' : 'Signup'}
        </button>
      </form>

      <p>
        Already registered? <Link to="/login">Login here</Link>
      </p>
      <p>
        Are you a candidate? <Link to="/register">Register here</Link>
      </p>
    </div>
  );
};

export default EmployerRegister;
