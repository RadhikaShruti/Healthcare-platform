// src/Actors/clinic-side-admin/signup/CompleteProfile.jsx
import { useNavigate } from 'react-router-dom';
import '../styles/signup.css';

export default function CompleteProfile() {
  const navigate = useNavigate();
  const name     = localStorage.getItem('carely_admin_name') || 'there';

  return (
    <div className="auth-page">
      <div className="auth-card" style={{ textAlign: 'center' }}>

        <div className="auth-logo" style={{ justifyContent: 'center' }}>
          <div className="auth-logo-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round">
              <path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z"/>
              <path d="M12 8v4l3 3"/>
            </svg>
          </div>
          <span className="auth-logo-name">Carely</span>
        </div>

        {/* Illustration */}
        <div className="complete-profile-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--blue-main)" strokeWidth="1.5" strokeLinecap="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
        </div>

        <h2 className="auth-title">Welcome, {name.split(' ')[0]}!</h2>
        <p className="auth-sub" style={{ marginBottom: 32 }}>
          Your account is ready. Would you like to set up your clinic profile now?
          It only takes about 5 minutes.
        </p>

        <div className="complete-profile-actions">
          <button
            className="auth-btn"
            onClick={() => navigate('/clinic-admin/register')}
          >
            Yes, set up my clinic →
          </button>
          <button
            className="auth-btn-ghost"
            onClick={() => navigate('/clinic-admin/dashboard')}
          >
            I'll do it later
          </button>
        </div>

        <p className="auth-footer-text" style={{ marginTop: 20 }}>
          You can always complete your profile from the dashboard.
        </p>

      </div>
    </div>
  );
}