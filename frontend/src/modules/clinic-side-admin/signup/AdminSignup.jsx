// src/Actors/clinic-side-admin/signup/AdminSignup.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/signup.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function AdminSignup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    full_name: '', phone: '', email: '', password: '', confirm_password: '',
  });
  const [errors,  setErrors]  = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const update = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.full_name.trim())       e.full_name = 'Full name is required.';
    if (!form.phone.trim())           e.phone     = 'Phone number is required.';
    if (!form.email.trim())           e.email     = 'Email is required.';
    if (form.password.length < 8)     e.password  = 'Minimum 8 characters.';
    if (form.password !== form.confirm_password) e.confirm_password = 'Passwords do not match.';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      const res  = await fetch(`${API}/clinic-admin/create-account`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({
          full_name: form.full_name,
          phone:     form.phone,
          email:     form.email,
          password:  form.password,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Signup failed.');

      // Store token + admin info
      localStorage.setItem('carely_token',     data.token);
      localStorage.setItem('carely_admin_id',  data.adminId);
      localStorage.setItem('carely_admin_name', form.full_name);

      navigate('/clinic-admin/complete-profile');

    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        {/* Logo */}
        <div className="auth-logo">
          <div className="auth-logo-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round">
              <path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z"/>
              <path d="M12 8v4l3 3"/>
            </svg>
          </div>
          <span className="auth-logo-name">Carely</span>
        </div>

        <h2 className="auth-title">Create your account</h2>
        <p className="auth-sub">You're one step away from managing your clinic online.</p>

        {apiError && <div className="auth-error">{apiError}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="auth-field">
            <label>Full Name *</label>
            <input
              name="full_name" type="text"
              placeholder="e.g. Dr. Sarah Rahman"
              value={form.full_name} onChange={update}
            />
            {errors.full_name && <span className="field-error">{errors.full_name}</span>}
          </div>

          <div className="auth-field">
            <label>Phone Number *</label>
            <input
              name="phone" type="tel"
              placeholder="+91 98765 43210"
              value={form.phone} onChange={update}
            />
            {errors.phone && <span className="field-error">{errors.phone}</span>}
          </div>

          <div className="auth-field">
            <label>Email Address *</label>
            <input
              name="email" type="email"
              placeholder="admin@yourclinic.com"
              value={form.email} onChange={update}
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div className="auth-field">
            <label>Password *</label>
            <input
              name="password" type="password"
              placeholder="Min 8 characters"
              value={form.password} onChange={update}
            />
            {errors.password && <span className="field-error">{errors.password}</span>}
          </div>

          <div className="auth-field">
            <label>Confirm Password *</label>
            <input
              name="confirm_password" type="password"
              placeholder="Re-enter your password"
              value={form.confirm_password} onChange={update}
            />
            {errors.confirm_password && <span className="field-error">{errors.confirm_password}</span>}
          </div>

          <button className="auth-btn" type="submit" disabled={loading}>
            {loading ? 'Creating account…' : 'Create Account →'}
          </button>
        </form>

        <p className="auth-footer-text">
          Already have an account?{' '}
          <span className="auth-link" onClick={() => navigate('/clinic-admin/login')}>
            Sign in
          </span>
        </p>

      </div>
    </div>
  );
}