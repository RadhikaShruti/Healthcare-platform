// src/pages/LandingPage.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar  from '../components/Navbar';
import Footer  from '../components/Footer';
import '../styles/landing.css';

const SPECIALTIES = [
  { name: 'Cardiology',        count: '124 doctors', icon: <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/> },
  { name: 'General Physician', count: '310 doctors', icon: <><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></> },
  { name: 'Dermatology',       count: '88 doctors',  icon: <><path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2v-4M9 21H5a2 2 0 0 1-2-2v-4m0 0h18"/></> },
  { name: 'Paediatrics',       count: '95 doctors',  icon: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></> },
  { name: 'Orthopaedics',      count: '76 doctors',  icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/> },
  { name: 'View All',          count: '30+ specialties', icon: <><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></> },
];

const SYMPTOMS = [
  'Fever','Chest Pain','Headache','Skin Rash','Back Pain',
  'Fatigue','Shortness of Breath','Stomach Ache','Joint Pain',
  'Cough & Cold','Anxiety','Eye Irritation','Tooth Pain','Dizziness',
];

const DOCTORS = [
  { initials: 'AK', name: 'Dr. Arjun Kapoor',   spec: 'Cardiologist',     clinic: 'Apollo Clinic, Bengaluru',       exp: '14 years', rating: '4.9', reviews: 312, avatarStyle: {} },
  { initials: 'PS', name: 'Dr. Priya Sharma',    spec: 'Dermatologist',    clinic: 'Skin & Care Clinic, Mumbai',     exp: '9 years',  rating: '4.8', reviews: 198, avatarStyle: { background: '#E1F5EE', color: '#085041' } },
  { initials: 'RN', name: 'Dr. Ravi Nair',       spec: 'General Physician',clinic: 'MedFirst Clinic, Chennai',       exp: '17 years', rating: '4.9', reviews: 441, avatarStyle: { background: '#FEF3DC', color: '#633806' } },
  { initials: 'SK', name: 'Dr. Sneha Khan',      spec: 'Paediatrician',    clinic: 'Little Stars Clinic, Delhi',     exp: '11 years', rating: '5.0', reviews: 276, avatarStyle: { background: '#FBEAF0', color: '#72243E' } },
];

const REVIEWS = [
  { stars: 5, text: '"Found a cardiologist in my area within minutes. The booking was seamless and the doctor was incredibly thorough. Carely is now my go-to for all health appointments."', name: 'Anjali Mehta',    role: 'Patient, Bengaluru',  initials: 'AM', avatarStyle: {} },
  { stars: 5, text: '"My clinic went from zero online presence to 40+ bookings a week after listing on Carely. The admin dashboard is so easy to manage. Highly recommend to every clinic."', name: 'Dr. Raj Malhotra', role: 'Clinic Owner, Mumbai', initials: 'DR', avatarStyle: { background: '#E1F5EE', color: '#085041' } },
  { stars: 5, text: '"As a working parent, I can never find time during clinic hours. Video consultations on Carely changed everything. I consult from my office in under 20 minutes."', name: 'Suresh Pillai',    role: 'Patient, Chennai',    initials: 'SP', avatarStyle: { background: '#FEF3DC', color: '#633806' } },
];

const FAQS = [
  { q: 'Is Carely free for patients?',           a: 'Yes, Carely is completely free for patients. You can search doctors, view profiles, read reviews, and book appointments at no cost. You only pay the doctor\'s consultation fee directly.' },
  { q: 'How are doctors verified on Carely?',    a: 'Every doctor and clinic goes through a manual verification process where we check registration certificates, medical council numbers, and identity documents before they go live on the platform.' },
  { q: 'Can I consult a doctor via video call?', a: 'Yes. Many doctors on Carely offer video and chat consultations. You can filter by consultation mode when searching to find doctors who offer online appointments.' },
  { q: 'How do I list my clinic on Carely?',     a: 'Click on "List Your Clinic" in the top navigation, create an admin account, and complete the 6-step profile setup. Our team reviews your application within 24 hours and you go live once approved.' },
  { q: 'Is my health data secure?',              a: 'Absolutely. All health data on Carely is encrypted end-to-end and stored on secure, compliant servers in India. We follow DPDP Act guidelines and never share your data with third parties.' },
];

export default function LandingPage() {
  const navigate   = useNavigate();
  const [openFaq, setOpenFaq]   = useState(0);
  const [search,  setSearch]    = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    // TODO: wire to search results page
  };

  return (
    <>
      <Navbar />

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-left">
          <div className="hero-badge">
            <div className="hero-badge-dot" />
            India's trusted health platform
          </div>
          <h1 className="hero-title">Your health,<br />in the right <span>hands</span></h1>
          <p className="hero-sub">
            Book appointments with verified doctors, find trusted clinics nearby,
            and manage your health — all in one place.
          </p>
          <form className="search-box" onSubmit={handleSearch}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8FA3BE" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              className="search-input"
              type="text"
              placeholder="Search doctors, clinics, specialties…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <button className="search-btn" type="submit">Book Appointment</button>
          </form>
          <div className="hero-tags">
            {['Cardiologist','Dermatologist','General Physician','Dentist','Paediatrician'].map(t => (
              <span key={t} className="hero-tag">{t}</span>
            ))}
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-stats">
            <div className="stat-box accent"><div className="stat-num">1,200+</div><div className="stat-label">Verified Doctors</div></div>
            <div className="stat-box"><div className="stat-num">480+</div><div className="stat-label">Clinics Onboarded</div></div>
            <div className="stat-box"><div className="stat-num">50K+</div><div className="stat-label">Appointments Booked</div></div>
            <div className="stat-box"><div className="stat-num">4.8★</div><div className="stat-label">Average Rating</div></div>
          </div>
        </div>
      </section>

      {/* ── SPECIALTIES ── */}
      <section className="section">
        <div className="section-head">
          <div className="section-label">Browse by speciality</div>
          <h2 className="section-title">Find the right specialist</h2>
          <p className="section-sub">Browse doctors by their area of expertise and book a consultation in minutes.</p>
        </div>
        <div className="spec-grid">
          {SPECIALTIES.map(s => (
            <div key={s.name} className="spec-card" onClick={() => navigate(`/clinics?specialty=${s.name}`)}>
              <div className="spec-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00ABE4" strokeWidth="1.8">{s.icon}</svg>
              </div>
              <div className="spec-name">{s.name}</div>
              <div className="spec-count">{s.count}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SYMPTOMS ── */}
      <section className="section symptom-section">
        <div className="section-head">
          <div className="section-label">Not sure who to see?</div>
          <h2 className="section-title">Search by symptoms</h2>
          <p className="section-sub">Tell us what you're feeling and we'll match you with the right doctor.</p>
        </div>
        <div className="symptoms-wrap">
          {SYMPTOMS.map(s => (
            <div key={s} className="symptom-pill">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/></svg>
              {s}
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="section">
        <div className="section-head">
          <div className="section-label">Simple process</div>
          <h2 className="section-title">How Carely works</h2>
          <p className="section-sub">From finding a doctor to your appointment — it takes less than 2 minutes.</p>
        </div>
        <div className="how-grid">
          {[
            { n:1, title:'Search & discover',   desc:'Search by doctor name, speciality, clinic, or symptom to find the best match near you.' },
            { n:2, title:'Check availability',  desc:'View real-time slots, consultation fees, and verified patient reviews before booking.' },
            { n:3, title:'Book instantly',       desc:'Confirm your appointment in one click — in-person, video, or chat consultations available.' },
            { n:4, title:'Visit & follow up',   desc:'Get reminders, access prescriptions, and manage your health records all in one place.' },
          ].map((step, i, arr) => (
            <div key={step.n} className="how-card">
              <div className="how-num">{step.n}</div>
              <div className="how-title">{step.title}</div>
              <div className="how-desc">{step.desc}</div>
              {i < arr.length - 1 && <div className="how-connector" />}
            </div>
          ))}
        </div>
      </section>

      {/* ── TOP DOCTORS ── */}
      <section className="section" style={{ background: '#F8FBFE' }}>
        <div className="section-head">
          <div className="section-label">Top rated</div>
          <h2 className="section-title">Doctors patients love</h2>
          <p className="section-sub">All doctors on Carely are verified, licensed, and reviewed by real patients.</p>
        </div>
        <div className="doctors-grid">
          {DOCTORS.map(d => (
            <div key={d.name} className="doc-card">
              <div className="doc-avatar" style={d.avatarStyle}>{d.initials}</div>
              <div className="doc-name">{d.name}</div>
              <div className="doc-spec">{d.spec}</div>
              <div className="doc-meta">{d.clinic}<br />{d.exp} experience</div>
              <div className="doc-rating">
                <span className="stars">{'★'.repeat(5)}</span>
                {d.rating} ({d.reviews} reviews)
              </div>
              <button className="doc-btn">Book Appointment</button>
            </div>
          ))}
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section className="section reviews-section">
        <div className="section-head">
          <div className="section-label">What patients say</div>
          <h2 className="section-title">Trusted by thousands</h2>
          <p className="section-sub">Real reviews from real patients across India.</p>
        </div>
        <div className="reviews-grid">
          {REVIEWS.map(r => (
            <div key={r.name} className="review-card">
              <div className="review-stars">{'★'.repeat(r.stars)}</div>
              <p className="review-text">{r.text}</p>
              <div className="review-author">
                <div className="review-avatar" style={r.avatarStyle}>{r.initials}</div>
                <div>
                  <div className="review-name">{r.name}</div>
                  <div className="review-clinic">{r.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CLINIC CTA ── */}
      <section className="clinic-cta">
        <div className="clinic-cta-left">
          <h2 className="clinic-cta-title">Are you a clinic or a doctor?<br />Join Carely today.</h2>
          <p className="clinic-cta-sub">
            List your clinic, manage appointments, accept payments, and grow your patient base —
            all from one powerful dashboard. Setup takes under 10 minutes.
          </p>
        </div>
        <div className="clinic-cta-right">
          <button className="btn-white" onClick={() => navigate('/clinic-admin/signup')}>List Your Clinic →</button>
          <button className="btn-outline-white">Join as a Doctor</button>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="section">
        <div className="section-head">
          <div className="section-label">Got questions?</div>
          <h2 className="section-title">Frequently asked questions</h2>
        </div>
        <div className="faq-list">
          {FAQS.map((f, i) => (
            <div key={i} className={`faq-item ${openFaq === i ? 'open' : ''}`} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
              <div className="faq-q">
                {f.q}
                <div className="faq-icon">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={openFaq === i ? '#fff' : '#8FA3BE'} strokeWidth="2.5">
                    <polyline points={openFaq === i ? '18 15 12 9 6 15' : '6 9 12 15 18 9'} />
                  </svg>
                </div>
              </div>
              <div className="faq-a">{f.a}</div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
