// src/components/common/Navbar.jsx
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="nav">
      <a className="nav-logo" href="/">
        <div className="nav-logo-box">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round">
            <path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z"/>
            <path d="M12 8v4l3 3"/>
          </svg>
        </div>
        <span className="nav-logo-name">Carely</span>
      </a>

      <div className="nav-links">
        <span className="nav-link">Find Doctors</span>
        <span className="nav-link">Find Clinics</span>
        <span className="nav-link cta" onClick={() => navigate('/clinic-admin/signup')}>
          List Your Clinic
        </span>
        <span className="nav-link">About</span>
      </div>

      <div className="nav-actions">
        <button className="btn-ghost" onClick={() => navigate('/clinic-admin/login')}>Login</button>
        {/* <button className="btn-solid" onClick={() => navigate('/clinic-admin/signup')}>Sign Up</button> */}
        // change this line
        <button className="btn-solid" onClick={() => navigate('/signup')}>Sign Up</button>
      </div>
    </nav>
  );
}
