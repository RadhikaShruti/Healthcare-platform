// src/pages/ClinicProfilePage.jsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../styles/clinic-profile.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function getInitials(name = '') {
  return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
}

const FACILITY_ICONS = {
  ICU:         <><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></>,
  Pharmacy:    <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></>,
  'Lab Testing':<><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/></>,
  Ambulance:   <><rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h6v13H16z"/></>,
  Parking:     <><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></>,
  WiFi:        <><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></>,
};

export default function ClinicProfilePage() {
  const { clinicId } = useParams();
  const navigate     = useNavigate();

  const [clinic,  setClinic]  = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState('');

  const isLoggedIn = !!localStorage.getItem('carely_token');

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      try {
        const [clinicRes, doctorsRes] = await Promise.all([
          fetch(`${API}/public/clinics/${clinicId}`),
          fetch(`${API}/public/clinics/${clinicId}/doctors`),
        ]);
        const clinicData  = await clinicRes.json();
        const doctorsData = await doctorsRes.json();
        if (!clinicRes.ok) throw new Error(clinicData.error || 'Clinic not found.');
        setClinic(clinicData.clinic);
        setDoctors(doctorsData.doctors || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [clinicId]);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  if (loading) return <div className="cp-loading">Loading clinic…</div>;
  if (error)   return <div className="cp-error">{error}</div>;
  if (!clinic) return null;

  const initials = getInitials(clinic.name);
  const avgRating = clinic.avg_rating ? Number(clinic.avg_rating).toFixed(1) : null;

  const MOCK_TREATMENTS = [
    { name: 'Consultation', desc: 'General doctor visit' },
    { name: 'Lab Tests', desc: 'Blood, urine & more' },
    { name: 'ECG', desc: 'Heart rhythm check' },
    { name: 'Ultrasound', desc: 'Diagnostic imaging' },
    { name: 'Vaccination', desc: 'Preventive care' },
    { name: 'Follow-up', desc: 'Post treatment visit' },
  ];

  const MOCK_TESTIMONIALS = [
    { initials: 'AM', name: 'Anjali Mehta',  date: 'March 2025',   stars: 5, text: `"${clinic.name} has an exceptional team. The doctors are thorough and the staff is incredibly caring."` },
    { initials: 'RK', name: 'Ravi Kumar',    date: 'February 2025', stars: 5, text: '"Best clinic experience I have had. Modern equipment and very professional staff throughout."' },
    { initials: 'SP', name: 'Sunita Pillai', date: 'January 2025',  stars: 5, text: '"Very clean, organised, and the doctors took time to explain everything clearly. Highly recommended."' },
  ];

  const MOCK_BLOGS = [
    { tag: 'Health Tips', title: 'How to keep your heart healthy in your 40s', date: 'Apr 2, 2025' },
    { tag: 'Patient Guide', title: 'What to expect at your first specialist consultation', date: 'Mar 18, 2025' },
    { tag: 'News', title: `${clinic.name} receives NABH accreditation`, date: 'Feb 10, 2025' },
  ];

  return (
    <>
      {/* ── Clinic Navbar ── */}
      <nav className="clinic-nav">
        <div className="clinic-nav-brand" onClick={() => scrollTo('hero')}>
          <div className="clinic-nav-logo">
            {clinic.logo_url
              ? <img src={clinic.logo_url} alt={clinic.name} />
              : initials
            }
          </div>
          <div>
            <div className="clinic-nav-name">{clinic.name}</div>
            <div className="clinic-nav-type">{clinic.clinic_type}</div>
          </div>
        </div>
        <div className="clinic-nav-links">
          {['doctors','treatments','facilities','blogs','about','contact'].map(s => (
            <span key={s} className="clinic-nav-link" onClick={() => scrollTo(s)}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </span>
          ))}
        </div>
        <div className="clinic-nav-actions">
          {isLoggedIn
            ? <button className="clinic-nav-login" onClick={() => navigate('/patient/dashboard')}>My Account</button>
            : <button className="clinic-nav-login" onClick={() => navigate('/patient/login')}>Login</button>
          }
          <button className="clinic-nav-book" onClick={() => navigate(`/clinic/${clinicId}/book`)}>
            Book Appointment
          </button>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section id="hero" className="clinic-hero">
        <div className="clinic-hero-left">
          <div className="clinic-hero-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            Verified Clinic
          </div>
          <h1 className="clinic-hero-title">{clinic.name}</h1>
          <div className="clinic-hero-tagline">
            {clinic.description ? clinic.description.split('.')[0] : `Quality healthcare in ${clinic.city}`}
          </div>
          <div className="clinic-hero-desc">
            {clinic.description || `Expert doctors, modern equipment, and compassionate care — all under one roof in ${clinic.city}.`}
          </div>
          <div className="clinic-highlights">
            {avgRating && <div className="clinic-highlight"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>{avgRating} Rating</div>}
            {doctors.length > 0 && <div className="clinic-highlight"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>{doctors.length} Doctor{doctors.length !== 1 ? 's' : ''}</div>}
            {clinic.year_established && <div className="clinic-highlight"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>{new Date().getFullYear() - clinic.year_established}+ Years</div>}
            {clinic.emergency_available !== 'No' && <div className="clinic-highlight"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>Emergency Care</div>}
          </div>
          <div className="clinic-hero-ctas">
            <button className="btn-hero-white" onClick={() => navigate(`/clinic/${clinicId}/book`)}>Book Appointment</button>
            <button className="btn-hero-outline" onClick={() => scrollTo('doctors')}>View Doctors</button>
          </div>
        </div>
        <div className="clinic-hero-img">
          {clinic.image_urls?.[0]
            ? <img src={clinic.image_urls[0]} alt={clinic.name} />
            : <div className="clinic-hero-img-placeholder">{initials}</div>
          }
        </div>
      </section>

      {/* ── Info Bar ── */}
      <div className="clinic-info-bar">
        <div className="clinic-info-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="var(--blue)" strokeWidth="2" strokeLinecap="round">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
          </svg>
          {clinic.address_line1}, <strong>{clinic.city}</strong>
        </div>
        <div className="clinic-info-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="var(--blue)" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
          </svg>
          <strong>{clinic.working_days?.join(', ')}</strong> · {clinic.opening_time} – {clinic.closing_time}
        </div>
        <div className="clinic-info-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="var(--blue)" strokeWidth="2" strokeLinecap="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.19 18.9 19.5 19.5 0 0 1 4.69 13.18 19.79 19.79 0 0 1 1.61 4.6 2 2 0 0 1 3.59 2.4h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.16 6.16l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.6 17.4z"/>
          </svg>
          <strong>{clinic.phone_primary}</strong>
        </div>
        {clinic.emergency_available !== 'No' && (
          <div className="clinic-info-item emergency">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
            </svg>
            <strong>Emergency Available</strong>
          </div>
        )}
      </div>

      {/* ── Featured Doctors ── */}
      <section id="doctors" className="cp-section gray">
        <div className="cp-sec-header">
          <div>
            <div className="cp-sec-label">Our Team</div>
            <div className="cp-sec-title">Featured Doctors</div>
          </div>
          {doctors.length > 4 && (
            <span className="cp-view-all" onClick={() => navigate(`/clinic/${clinicId}/doctors`)}>
              View all {doctors.length} doctors →
            </span>
          )}
        </div>
        <div className="cp-doc-grid">
          {(doctors.length > 0 ? doctors.slice(0, 4) : []).map(d => (
            <div key={d.id} className="cp-doc-card">
              <div className="cp-doc-av">
                {d.profile_photo_url
                  ? <img src={d.profile_photo_url} alt={d.full_name} />
                  : getInitials(d.full_name)
                }
              </div>
              <div className="cp-doc-name">{d.full_name}</div>
              <div className="cp-doc-spec">{d.specialization}</div>
              <div className="cp-doc-exp">{d.experience_years} yrs · {d.qualification}</div>
              <button className="cp-doc-btn" onClick={() => navigate(`/clinic/${clinicId}/book?doctor=${d.id}`)}>
                Book Appointment
              </button>
            </div>
          ))}
          {doctors.length === 0 && (
            <div style={{ gridColumn: '1/-1', color: 'var(--muted)', fontSize: 14, padding: 20 }}>
              Doctors will be listed soon.
            </div>
          )}
        </div>
      </section>

      {/* ── Treatments ── */}
      <section id="treatments" className="cp-section">
        <div className="cp-sec-header">
          <div>
            <div className="cp-sec-label">What We Offer</div>
            <div className="cp-sec-title">Treatments</div>
          </div>
          <span className="cp-view-all" onClick={() => navigate(`/clinic/${clinicId}/treatments`)}>
            View all treatments →
          </span>
        </div>
        <div className="cp-treat-grid">
          {MOCK_TREATMENTS.map(t => (
            <div key={t.name} className="cp-treat-card">
              <div className="cp-treat-icon">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </div>
              <div>
                <div className="cp-treat-name">{t.name}</div>
                <div className="cp-treat-desc">{t.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Facilities ── */}
      <section id="facilities" className="cp-section gray">
        <div className="cp-sec-label">Infrastructure</div>
        <div className="cp-sec-title" style={{ marginBottom: 24 }}>Our Facilities</div>
        <div className="cp-fac-grid">
          {(clinic.consultation_modes || []).concat(['ICU','Pharmacy','Lab Testing','Ambulance','Parking'])
            .filter((f, i, arr) => arr.indexOf(f) === i)
            .slice(0, 10)
            .map(f => (
              <div key={f} className="cp-fac-card">
                <div className="cp-fac-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="var(--blue)" strokeWidth="1.8" strokeLinecap="round">
                    {FACILITY_ICONS[f] || <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>}
                  </svg>
                </div>
                <div className="cp-fac-name">{f}</div>
              </div>
            ))}
        </div>
      </section>

      {/* ── Blogs ── */}
      <section id="blogs" className="cp-section">
        <div className="cp-sec-header">
          <div>
            <div className="cp-sec-label">Latest</div>
            <div className="cp-sec-title">Health Blogs</div>
          </div>
          <span className="cp-view-all">Read all blogs →</span>
        </div>
        <div className="cp-blog-grid">
          {MOCK_BLOGS.map(b => (
            <div key={b.title} className="cp-blog-card">
              <div className="cp-blog-img">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <polyline points="21 15 16 10 5 21"/>
                </svg>
              </div>
              <div className="cp-blog-body">
                <div className="cp-blog-tag">{b.tag}</div>
                <div className="cp-blog-title">{b.title}</div>
                <div className="cp-blog-date">{b.date}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" className="cp-section gray">
        <div className="cp-sec-label">Our Story</div>
        <div className="cp-sec-title" style={{ marginBottom: 24 }}>About {clinic.name}</div>
        <div className="cp-about-wrap">
          <div className="cp-about-text">
            {clinic.description || `${clinic.name} is a trusted ${clinic.clinic_type?.toLowerCase()} located in ${clinic.city}. We are committed to providing high-quality healthcare services with a patient-first approach. Our team of experienced doctors and dedicated staff work together to ensure every patient receives the best possible care.`}
          </div>
          <div className="cp-about-stats">
            {[
              { num: doctors.length || '—', lbl: 'Expert Doctors' },
              { num: clinic.year_established ? `${new Date().getFullYear() - clinic.year_established}+` : '—', lbl: 'Years of Service' },
              { num: avgRating ? `${avgRating}★` : 'New', lbl: 'Average Rating' },
              { num: clinic.specialties?.length || '—', lbl: 'Specialties' },
            ].map(s => (
              <div key={s.lbl} className="cp-about-stat">
                <div className="cp-about-stat-num">{s.num}</div>
                <div className="cp-about-stat-lbl">{s.lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="cp-section">
        <div className="cp-sec-header">
          <div>
            <div className="cp-sec-label">Patient Reviews</div>
            <div className="cp-sec-title">What Our Patients Say</div>
          </div>
        </div>
        <div className="cp-test-grid">
          {MOCK_TESTIMONIALS.map(t => (
            <div key={t.name} className="cp-test-card">
              <div className="cp-test-stars">{'★'.repeat(t.stars)}</div>
              <p className="cp-test-text">{t.text}</p>
              <div className="cp-test-auth">
                <div className="cp-test-av">{t.initials}</div>
                <div>
                  <div className="cp-test-name">{t.name}</div>
                  <div className="cp-test-date">{t.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="cp-cta">
        <h2>Ready to book your appointment?</h2>
        <p>Our team is ready to help. Same-day slots available for most specialties.</p>
        <button className="cp-cta-btn" onClick={() => navigate(`/clinic/${clinicId}/book`)}>
          Schedule Now →
        </button>
      </section>

      {/* ── Contact + Map ── */}
      <section id="contact" className="cp-section">
        <div className="cp-sec-label">Get In Touch</div>
        <div className="cp-sec-title" style={{ marginBottom: 28 }}>Contact Us</div>
        <div className="cp-contact-wrap">
          <div className="cp-contact-items">
            {[
              { label: 'Address', val: `${clinic.address_line1}${clinic.address_line2 ? ', ' + clinic.address_line2 : ''}, ${clinic.city}, ${clinic.state} - ${clinic.pincode}`, icon: <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/> },
              { label: 'Phone', val: clinic.phone_primary + (clinic.phone_alternate ? ` / ${clinic.phone_alternate}` : ''), icon: <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.19 18.9 19.5 19.5 0 0 1 4.69 13.18 19.79 19.79 0 0 1 1.61 4.6 2 2 0 0 1 3.59 2.4h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.16 6.16l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.6 17.4z"/> },
              { label: 'Email', val: clinic.email, icon: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></> },
              { label: 'Working Hours', val: `${clinic.working_days?.join(', ')} · ${clinic.opening_time} – ${clinic.closing_time}`, icon: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></> },
            ].map(item => (
              <div key={item.label} className="cp-contact-item">
                <div className="cp-contact-icon">
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round">{item.icon}</svg>
                </div>
                <div>
                  <div className="cp-contact-label">{item.label}</div>
                  <div className="cp-contact-val">{item.val}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="cp-map-placeholder">
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
              <circle cx="12" cy="9" r="2.5"/>
            </svg>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="cp-footer">
        <div className="cp-footer-grid">
          <div>
            <div className="cp-footer-name">{clinic.name}</div>
            <div className="cp-footer-desc">
              {clinic.clinic_type} · {clinic.city}, {clinic.state}
              {clinic.year_established ? ` · Est. ${clinic.year_established}` : ''}
            </div>
          </div>
          <div>
            <div className="cp-footer-col-title">Quick Links</div>
            {['Doctors','Treatments','Facilities','Contact'].map(l => (
              <span key={l} className="cp-footer-link" onClick={() => scrollTo(l.toLowerCase())}>{l}</span>
            ))}
          </div>
          <div>
            <div className="cp-footer-col-title">Contact</div>
            <span className="cp-footer-link">{clinic.address_line1}, {clinic.city}</span>
            <span className="cp-footer-link">{clinic.phone_primary}</span>
            <span className="cp-footer-link">{clinic.email}</span>
          </div>
        </div>
        <div className="cp-footer-bottom">
          <div className="cp-footer-copy">© {new Date().getFullYear()} {clinic.name}. All rights reserved.</div>
          <div className="cp-footer-powered">Powered by <span>Carely</span></div>
        </div>
      </footer>
    </>
  );
}
