// src/pages/RoleSelectionPage.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/role-selection.css';

const ROLES = [
  {
    id:    'patient',
    tag:   'For You',
    title: 'Patient',
    desc:  'Find doctors, book appointments, and manage your health records — all in one place.',
    perks: ['Book appointments instantly', 'Video & in-person consults', 'Access your health records'],
    cta:   'Get started free',
    route: '/patient/signup',
    color: '#00ABE4',
    bg:    '#E9F1FA',
    border:'#D0E8F5',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#00ABE4" strokeWidth="1.8" strokeLinecap="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    ),
  },
  {
    id:    'doctor',
    tag:   'For Doctors',
    title: 'Doctor',
    desc:  'Manage your schedule, consult patients online, and build your digital practice effortlessly.',
    perks: ['Smart appointment management', 'Digital prescriptions', 'Grow your patient base'],
    cta:   'Join as a doctor',
    route: '/doctor/signup',
    color: '#0F6E56',
    bg:    '#E1F5EE',
    border:'#9FE1CB',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#0F6E56" strokeWidth="1.8" strokeLinecap="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
      </svg>
    ),
  },
  {
    id:    'clinic',
    tag:   'For Clinics',
    title: 'Clinic Admin',
    desc:  'List your clinic, manage staff, handle appointments, and grow your practice online.',
    perks: ['Full clinic management', 'Staff & billing dashboard', 'Get discovered by patients'],
    cta:   'List your clinic',
    route: '/clinic-admin/signup',
    color: '#854F0B',
    bg:    '#FEF3DC',
    border:'#FAC775',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#854F0B" strokeWidth="1.8" strokeLinecap="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
  },
];

export default function RoleSelectionPage() {
  const navigate          = useNavigate();
  const [selected, setSelected] = useState(null);

  const handleContinue = () => {
    if (!selected) return;
    const role = ROLES.find(r => r.id === selected);
    navigate(role.route);
  };

  return (
    <div className="role-page">

      {/* Logo */}
      <div className="role-page-logo" onClick={() => navigate('/')}>
        <div className="role-page-logo-box">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round">
            <path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z"/>
            <path d="M12 8v4l3 3"/>
          </svg>
        </div>
        <span className="role-page-logo-name">Carely</span>
      </div>

      {/* Header */}
      <div className="role-head">
        <div className="role-eyebrow">
          <div className="role-eyebrow-dot" />
          Create your account
        </div>
        <h1 className="role-head-title">Who are you joining as?</h1>
        <p className="role-head-sub">
          Choose your role to get started. Each account is tailored
          to give you the best experience.
        </p>
      </div>

      {/* Role cards */}
      <div className="roles-grid">
        {ROLES.map(role => (
          <div
            key={role.id}
            className={`role-card ${selected === role.id ? 'selected' : ''}`}
            style={{
              '--rc-color':  role.color,
              '--rc-bg':     role.bg,
              '--rc-border': role.border,
            }}
            onClick={() => setSelected(role.id)}
          >
            <div className="role-card-icon">{role.icon}</div>
            <div className="role-card-tag">{role.tag}</div>
            <div className="role-card-title">{role.title}</div>
            <div className="role-card-desc">{role.desc}</div>
            <div className="role-card-perks">
              {role.perks.map(p => (
                <div key={p} className="role-perk">
                  <div className="role-perk-dot" />
                  {p}
                </div>
              ))}
            </div>
            <div className="role-card-cta">
              {role.cta}
              <div className="role-card-arrow">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={role.color} strokeWidth="2.5">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Continue button */}
      <button
        className={`role-continue-btn ${selected ? 'active' : ''}`}
        onClick={handleContinue}
      >
        Continue →
      </button>

      <p className="role-login-row">
        Already have an account?{' '}
        <span className="role-login-link" onClick={() => navigate('/login')}>
          Sign in
        </span>
      </p>

    </div>
  );
}