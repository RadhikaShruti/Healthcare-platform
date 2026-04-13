// src/pages/ClinicsListPage.jsx
import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Navbar from '../../../../src/components/Navbar';
import '../styles/clinics-list.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const FILTERS = ['All', 'Open Now', 'Top Rated', 'Nearest', 'Video Consult'];

const SPECIALTIES = [
  'Cardiology', 'Dermatology', 'General Physician',
  'Orthopaedics', 'Paediatrics', 'Neurology', 'Dentistry',
];

function isOpenNow(opening_time, closing_time, working_days) {
  const now    = new Date();
  const day    = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][now.getDay()];
  if (!working_days?.includes(day)) return false;
  const [oh, om] = (opening_time || '09:00').split(':').map(Number);
  const [ch, cm] = (closing_time  || '18:00').split(':').map(Number);
  const mins = now.getHours() * 60 + now.getMinutes();
  return mins >= oh * 60 + om && mins <= ch * 60 + cm;
}

function getInitials(name = '') {
  return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
}

export default function ClinicsListPage() {
  const navigate         = useNavigate();
  const [searchParams]   = useSearchParams();
  const specialty        = searchParams.get('specialty') || '';
  const locationParam    = searchParams.get('location')  || '';

  const [clinics,       setClinics]       = useState([]);
  const [loading,       setLoading]       = useState(true);
  const [error,         setError]         = useState('');
  const [search,        setSearch]        = useState('');
  const [activeFilter,  setActiveFilter]  = useState('All');
  const [selectedSpecs, setSelectedSpecs] = useState(specialty ? [specialty] : []);
  const [userLocation,  setUserLocation]  = useState(locationParam || 'Bengaluru');

  // Get user location
  useEffect(() => {
    if (navigator.geolocation && !locationParam) {
      navigator.geolocation.getCurrentPosition(
        pos => {
          // In production: reverse geocode pos.coords.latitude / longitude
          // For now just store coords
          setUserLocation('your location');
        },
        () => setUserLocation('Bengaluru')
      );
    }
  }, []);

  // Fetch clinics from backend
  const fetchClinics = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams();
      if (selectedSpecs.length) params.set('specialty', selectedSpecs.join(','));
      if (locationParam)        params.set('city', locationParam);

      const res  = await fetch(`${API}/public/clinics?${params}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load clinics.');
      setClinics(data.clinics || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [selectedSpecs, locationParam]);

  useEffect(() => { fetchClinics(); }, [fetchClinics]);

  const toggleSpec = (spec) => {
    setSelectedSpecs(prev =>
      prev.includes(spec) ? prev.filter(s => s !== spec) : [...prev, spec]
    );
  };

  // Client-side filter on top of backend results
  const filtered = clinics.filter(c => {
    const matchSearch = !search ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.city.toLowerCase().includes(search.toLowerCase());

    const matchFilter =
      activeFilter === 'All'          ? true :
      activeFilter === 'Open Now'     ? isOpenNow(c.opening_time, c.closing_time, c.working_days) :
      activeFilter === 'Top Rated'    ? (c.avg_rating >= 4) :
      activeFilter === 'Video Consult'? c.consultation_modes?.includes('Video Consult') :
      true;

    return matchSearch && matchFilter;
  });

  const headingText = specialty
    ? `${specialty} Clinics near you`
    : 'Clinics near you';

  return (
    <>
      <Navbar />

      <div className="clinics-page">
        {/* Hero strip */}
        <div className="clinics-hero">
          <h1>{headingText}</h1>
          <p>Showing verified clinics based on your location</p>
          <div className="clinics-hero-meta">
            <div className="loc-dot" />
            {userLocation} · {filtered.length} clinic{filtered.length !== 1 ? 's' : ''} found
          </div>
        </div>

        {/* Filter bar */}
        <div className="clinics-filter-bar">
          <div className="cl-search">
            <svg viewBox="0 0 24 24" fill="none" stroke="#8FA3BE" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              placeholder="Search clinic name or area…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          {FILTERS.map(f => (
            <span
              key={f}
              className={`cl-filter-pill ${activeFilter === f ? 'active' : ''}`}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </span>
          ))}
          <span className="cl-result-count">{filtered.length} results</span>
        </div>

        {/* Main */}
        <div className="clinics-main">
          {/* Sidebar */}
          <aside className="cl-sidebar">
            <div className="cl-sidebar-title">Specialties</div>
            {SPECIALTIES.map(spec => (
              <label
                key={spec}
                className={`cl-sidebar-opt ${selectedSpecs.includes(spec) ? 'checked' : ''}`}
              >
                <input
                  type="checkbox"
                  checked={selectedSpecs.includes(spec)}
                  onChange={() => toggleSpec(spec)}
                />
                {spec}
              </label>
            ))}
            <div className="cl-sidebar-title">Consultation</div>
            <label className="cl-sidebar-opt"><input type="checkbox" /> In-person</label>
            <label className="cl-sidebar-opt"><input type="checkbox" /> Video</label>
            <div className="cl-sidebar-title">Rating</div>
            <label className="cl-sidebar-opt"><input type="radio" name="rating" /> 4★ &amp; above</label>
            <label className="cl-sidebar-opt"><input type="radio" name="rating" /> 3★ &amp; above</label>
          </aside>

          {/* Cards */}
          <div className="cl-cards">
            {loading && (
              <div style={{ padding: 40, color: 'var(--muted)', textAlign: 'center' }}>
                Loading clinics…
              </div>
            )}
            {error && (
              <div style={{ padding: 20, background: '#FCEBEB', borderRadius: 8, color: '#A32D2D', fontSize: 13 }}>
                {error}
              </div>
            )}
            {!loading && !error && filtered.length === 0 && (
              <div className="cl-empty">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                </svg>
                <h3>No clinics found</h3>
                <p>Try a different specialty or location.</p>
              </div>
            )}
            {!loading && filtered.map(clinic => {
              const open = isOpenNow(clinic.opening_time, clinic.closing_time, clinic.working_days);
              return (
                <div
                  key={clinic.id}
                  className="cl-card"
                  onClick={() => navigate(`/clinic/${clinic.id}`)}
                >
                  <div className="cl-card-img" style={{ background: 'var(--blue-light)' }}>
                    {clinic.logo_url
                      ? <img src={clinic.logo_url} alt={clinic.name} />
                      : <div className="cl-card-img-placeholder">{getInitials(clinic.name)}</div>
                    }
                    <div className={`cl-card-img-badge ${open ? 'badge-open' : 'badge-closed'}`}>
                      {open ? 'Open Now' : 'Closed'}
                    </div>
                  </div>

                  <div className="cl-card-body">
                    <div className="cl-card-top">
                      <div>
                        <div className="cl-card-name">{clinic.name}</div>
                        <div className="cl-card-type">{clinic.clinic_type}</div>
                      </div>
                      <div className="cl-card-rating">
                        <span className="stars">★</span>
                        {clinic.avg_rating ? Number(clinic.avg_rating).toFixed(1) : 'New'}
                        {clinic.review_count > 0 && (
                          <span className="review-count">({clinic.review_count})</span>
                        )}
                      </div>
                    </div>

                    <div className="cl-card-address">
                      <svg viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="2">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                      </svg>
                      {clinic.address_line1}, {clinic.city} — {clinic.pincode}
                    </div>

                    <div className="cl-card-meta">
                      <div className="cl-card-meta-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                        </svg>
                        {clinic.working_days?.slice(0, 2).join(', ')}–{clinic.working_days?.slice(-1)[0]}
                        {' · '}{clinic.opening_time} – {clinic.closing_time}
                      </div>
                      {clinic.doctor_count > 0 && (
                        <div className="cl-card-meta-item">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                          {clinic.doctor_count} Doctor{clinic.doctor_count !== 1 ? 's' : ''}
                        </div>
                      )}
                      {clinic.emergency_available !== 'No' && (
                        <div className="cl-card-meta-item emergency">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                          Emergency 24/7
                        </div>
                      )}
                    </div>

                    {clinic.specialties?.length > 0 && (
                      <div className="cl-card-specs">
                        {clinic.specialties.slice(0, 4).map(s => (
                          <span key={s} className="cl-spec-tag">{s}</span>
                        ))}
                      </div>
                    )}

                    <div className="cl-card-footer">
                      <div className="cl-card-dist">
                        <svg viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="2">
                          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                        </svg>
                        {clinic.distance_km ? `${clinic.distance_km} km away` : clinic.city}
                      </div>
                      <button
                        className="cl-book-btn"
                        onClick={e => { e.stopPropagation(); navigate(`/clinic/${clinic.id}`); }}
                      >
                        Book Appointment
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
