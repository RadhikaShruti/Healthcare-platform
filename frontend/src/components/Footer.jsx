// src/components/common/Footer.jsx
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <div className="nav-logo-box">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round">
                <path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z"/>
                <path d="M12 8v4l3 3"/>
              </svg>
            </div>
            <span className="footer-logo-name">Carely</span>
          </div>
          <p>India's trusted health platform connecting patients with verified doctors and clinics across the country.</p>
        </div>

        <div>
          <div className="footer-col-title">For Patients</div>
          <span className="footer-link">Find Doctors</span>
          <span className="footer-link">Find Clinics</span>
          <span className="footer-link">Search by Symptom</span>
          <span className="footer-link">Book Appointment</span>
          <span className="footer-link">Health Records</span>
        </div>

        <div>
          <div className="footer-col-title">For Clinics</div>
          <span className="footer-link">List Your Clinic</span>
          <span className="footer-link">Join as a Doctor</span>
          <span className="footer-link">Admin Dashboard</span>
          <span className="footer-link">Pricing</span>
          <span className="footer-link">Partner Support</span>
        </div>

        <div>
          <div className="footer-col-title">Company</div>
          <span className="footer-link">About Us</span>
          <span className="footer-link">Careers</span>
          <span className="footer-link">Blog</span>
          <span className="footer-link">Privacy Policy</span>
          <span className="footer-link">Terms of Service</span>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-copy">© 2025 Carely Health Technologies Pvt. Ltd. All rights reserved.</div>
        <div className="footer-badges">
          <span className="footer-badge">DPDP Compliant</span>
          <span className="footer-badge">SSL Secured</span>
          <span className="footer-badge">Made in India</span>
        </div>
      </div>
    </footer>
  );
}
