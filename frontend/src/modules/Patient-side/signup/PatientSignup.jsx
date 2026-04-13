// src/Actors/patient/signup/PatientSignup.jsx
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

function getStrength(pw) {
  if (!pw) return 0;
  let s = 0;
  if (pw.length >= 8)            s++;
  if (/[A-Z]/.test(pw))         s++;
  if (/[0-9]/.test(pw))         s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return s;
}

const STRENGTH_LABELS = ['', 'Weak', 'Fair', 'Good', 'Strong'];
const STRENGTH_COLORS = ['', '#E24B4A', '#EF9F27', '#1D9E75', '#1D9E75'];
const STRENGTH_CLS    = ['', 'weak', 'fair', 'good', 'good'];

export default function PatientSignup() {
  const navigate = useNavigate();

  const [form, setForm]         = useState({ full_name: '', email: '', phone: '', password: '', confirm_password: '' });
  const [errors, setErrors]     = useState({});
  const [showPw, setShowPw]     = useState(false);
  const [showCpw, setShowCpw]   = useState(false);
  const [loading, setLoading]   = useState(false);
  const [apiError, setApiError] = useState('');
  const [success, setSuccess]   = useState(false);

  const update = (e) => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
    setErrors(p => ({ ...p, [e.target.name]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.full_name.trim())                        e.full_name         = 'Full name is required.';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email   = 'Enter a valid email address.';
    if (!form.phone.trim())                            e.phone             = 'Phone number is required.';
    if (form.password.length < 8)                      e.password          = 'Minimum 8 characters.';
    if (form.password !== form.confirm_password)       e.confirm_password  = 'Passwords do not match.';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      const res  = await fetch(`${API}/patient/signup`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({
          full_name: form.full_name,
          email:     form.email,
          phone:     form.phone,
          password:  form.password,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Signup failed.');

      localStorage.setItem('carely_token',         data.token);
      localStorage.setItem('carely_patient_id',    data.patientId);
      localStorage.setItem('carely_patient_name',  form.full_name);
      localStorage.setItem('carely_role',          'patient');

      setSuccess(true);
      setTimeout(() => navigate('/patient/dashboard'), 1500);

    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const strength = getStrength(form.password);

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
          <div className="pa-title">Your health journey starts here</div>
          <div className="pa-sub">Join thousands of patients who manage their health smarter with Carely.</div>
          <div className="pa-perks">
            {[
              { title: 'Instant booking',   desc: 'Book appointments in under 60 seconds', icon: <><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></> },
              { title: 'Video consults',    desc: 'See a doctor from anywhere, anytime',   icon: <><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/></> },
              { title: 'Health records',    desc: 'All your records in one secure place',  icon: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></> },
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
          <div className="pa-eyebrow"><div className="pa-eyebrow-dot" /> Patient account</div>
          <h2 className="pa-form-title">Create your account</h2>
          <p className="pa-form-sub">Free forever. No credit card needed.</p>

          {apiError && <div className="pa-api-error">{apiError}</div>}
          {success  && (
            <div className="pa-api-success">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#085041" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              Account created! Redirecting to dashboard…
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>

            {/* Full Name */}
            <div className="pa-field">
              <label>Full Name *</label>
              <div className="pa-input-wrap">
                <div className="pa-input-icon">
                  <svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                </div>
                <input name="full_name" type="text" placeholder="e.g. Priya Sharma"
                  value={form.full_name} onChange={update}
                  className={errors.full_name ? 'input-error' : ''} />
              </div>
              {errors.full_name && <span className="pa-field-error">{errors.full_name}</span>}
            </div>

            {/* Email */}
            <div className="pa-field">
              <label>Email Address *</label>
              <div className="pa-input-wrap">
                <div className="pa-input-icon">
                  <svg viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </div>
                <input name="email" type="email" placeholder="priya@example.com"
                  value={form.email} onChange={update}
                  className={errors.email ? 'input-error' : ''} />
              </div>
              {errors.email && <span className="pa-field-error">{errors.email}</span>}
            </div>

            {/* Phone */}
            <div className="pa-field">
              <label>Phone Number *</label>
              <div className="pa-input-wrap">
                <div className="pa-input-icon">
                  <svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.18 19.79 19.79 0 0 1 1.61 4.6 2 2 0 0 1 3.59 2.4h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.16 6.16l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.6 17.4z"/></svg>
                </div>
                <input name="phone" type="tel" placeholder="+91 98765 43210"
                  value={form.phone} onChange={update}
                  className={errors.phone ? 'input-error' : ''} />
              </div>
              {errors.phone && <span className="pa-field-error">{errors.phone}</span>}
            </div>

            {/* Password */}
            <div className="pa-field">
              <label>Password *</label>
              <div className="pa-input-wrap">
                <div className="pa-input-icon">
                  <svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                </div>
                <input name="password" type={showPw ? 'text' : 'password'} placeholder="Min 8 characters"
                  value={form.password} onChange={update}
                  className={errors.password ? 'input-error' : ''} />
                <button type="button" className="pa-eye-btn" onClick={() => setShowPw(p => !p)}><EyeIcon /></button>
              </div>
              {form.password && (
                <>
                  <div className="pa-strength-bar">
                    {[0,1,2,3].map(i => (
                      <div key={i} className={`pa-strength-seg ${i < strength ? STRENGTH_CLS[strength] : ''}`} />
                    ))}
                  </div>
                  <span className="pa-strength-lbl" style={{ color: STRENGTH_COLORS[strength] }}>
                    {STRENGTH_LABELS[strength]}
                  </span>
                </>
              )}
              {errors.password && <span className="pa-field-error">{errors.password}</span>}
            </div>

            {/* Confirm Password */}
            <div className="pa-field">
              <label>Confirm Password *</label>
              <div className="pa-input-wrap">
                <div className="pa-input-icon">
                  <svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                </div>
                <input name="confirm_password" type={showCpw ? 'text' : 'password'} placeholder="Re-enter password"
                  value={form.confirm_password} onChange={update}
                  className={errors.confirm_password ? 'input-error' : ''} />
                <button type="button" className="pa-eye-btn" onClick={() => setShowCpw(p => !p)}><EyeIcon /></button>
              </div>
              {errors.confirm_password && <span className="pa-field-error">{errors.confirm_password}</span>}
            </div>

            <p className="pa-terms">
              By creating an account you agree to our{' '}
              <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
            </p>

            <button type="submit" className="pa-submit-btn" disabled={loading || success}>
              {loading ? 'Creating account…' : 'Create Account →'}
            </button>
          </form>

          <p className="pa-footer-row">
            Already have an account?{' '}
            <span className="pa-footer-link" onClick={() => navigate('/patient/login')}>Sign in</span>
          </p>
        </div>

      </div>
    </div>
  );
}
