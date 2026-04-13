// src/Actors/patient/pages/PatientLoginPage.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/patient-auth.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const EyeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

export default function PatientLoginPage() {
  const navigate = useNavigate();

  const [form, setForm]         = useState({ email: '', password: '' });
  const [errors, setErrors]     = useState({});
  const [showPw, setShowPw]     = useState(false);
  const [loading, setLoading]   = useState(false);
  const [apiError, setApiError] = useState('');
  const [success, setSuccess]   = useState(false);

  const update = (e) => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
    setErrors(p => ({ ...p, [e.target.name]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email    = 'Enter a valid email address.';
    if (!form.password)                                           e.password = 'Password is required.';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      const res  = await fetch(`${API}/patient/login`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ email: form.email, password: form.password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed.');

      localStorage.setItem('carely_token',        data.token);
      localStorage.setItem('carely_patient_id',   data.patient.id);
      localStorage.setItem('carely_patient_name', data.patient.full_name);
      localStorage.setItem('carely_role',         'patient');

      setSuccess(true);
      setTimeout(() => navigate('/patient/dashboard'), 1500);

    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="patient-auth-page">
      <div className="patient-auth-wrap">

        {/* ── Left panel ── */}
        <div className="pa-left">
          <div className="pa-logo" onClick={() => navigate('/')}>
            <div className="pa-logo-box">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round">
                <path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z"/>
                <path d="M12 8v4l3 3"/>
              </svg>
            </div>
            <span className="pa-logo-name">Carely</span>
          </div>
          <div className="pa-title">Welcome back to Carely</div>
          <div className="pa-sub">Sign in to access your appointments, records, and health dashboard.</div>
          <div className="pa-perks">
            {[
              { title: 'Secure login',    desc: 'Your data is encrypted and protected',     icon: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></> },
              { title: 'Stay signed in',  desc: 'Quick access on your trusted devices',      icon: <><polyline points="20 6 9 17 4 12"/></> },
              { title: 'Your dashboard',  desc: 'All appointments and records in one place', icon: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></> },
            ].map(p => (
              <div key={p.title} className="pa-perk">
                <div className="pa-perk-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">{p.icon}</svg>
                </div>
                <div className="pa-perk-body">
                  <span className="pa-perk-title">{p.title}</span>
                  {p.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right form ── */}
        <div className="pa-right">
          <div className="pa-eyebrow"><div className="pa-eyebrow-dot" /> Patient login</div>
          <h2 className="pa-form-title">Welcome back</h2>
          <p className="pa-form-sub">Sign in to your Carely account.</p>

          {apiError && <div className="pa-api-error">{apiError}</div>}
          {success  && (
            <div className="pa-api-success">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#085041" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              Login successful! Redirecting…
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>

            <div className="pa-field">
              <label>Email Address *</label>
              <div className="pa-input-wrap">
                <div className="pa-input-icon">
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </div>
                <input name="email" type="email" placeholder="priya@example.com"
                  value={form.email} onChange={update}
                  className={errors.email ? 'input-error' : ''} />
              </div>
              {errors.email && <span className="pa-field-error">{errors.email}</span>}
            </div>

            <div className="pa-field">
              <label>Password *</label>
              <div className="pa-input-wrap">
                <div className="pa-input-icon">
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                </div>
                <input name="password" type={showPw ? 'text' : 'password'} placeholder="Enter your password"
                  value={form.password} onChange={update}
                  className={errors.password ? 'input-error' : ''} />
                <button type="button" className="pa-eye-btn" onClick={() => setShowPw(p => !p)}><EyeIcon /></button>
              </div>
              {errors.password && <span className="pa-field-error">{errors.password}</span>}
            </div>

            <div className="pa-forgot-row">
              <span className="pa-forgot-link">Forgot password?</span>
            </div>

            <button type="submit" className="pa-submit-btn" disabled={loading || success}>
              {loading ? 'Signing in…' : 'Sign In →'}
            </button>
          </form>

          <p className="pa-footer-row">
            Don't have an account?{' '}
            <span className="pa-footer-link" onClick={() => navigate('/patient/signup')}>Create one free</span>
          </p>
        </div>

      </div>
    </div>
  );
}
