// src/Actors/clinic-side-admin/pages/doctors/DoctorListPage.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminShell from '../../components/AdminShell';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const MOCK_DOCTORS = [
  { id: 1, initials: 'AK', avatarBg: '#E9F1FA', avatarColor: '#0087B8', full_name: 'Dr. Arjun Kapoor',   qualification: 'MBBS, MD',  specialization: 'Cardiology',        experience_years: 14, consultation_fee: 600, is_active: true  },
  { id: 2, initials: 'PS', avatarBg: '#E1F5EE', avatarColor: '#085041', full_name: 'Dr. Priya Sharma',    qualification: 'MBBS, MS',  specialization: 'Orthopaedics',       experience_years: 9,  consultation_fee: 500, is_active: true  },
  { id: 3, initials: 'RN', avatarBg: '#FEF3DC', avatarColor: '#633806', full_name: 'Dr. Ravi Nair',       qualification: 'MBBS',      specialization: 'General Physician',  experience_years: 17, consultation_fee: 300, is_active: false },
  { id: 4, initials: 'SK', avatarBg: '#FBEAF0', avatarColor: '#72243E', full_name: 'Dr. Sneha Khan',      qualification: 'MBBS, DCH', specialization: 'Paediatrics',        experience_years: 11, consultation_fee: 450, is_active: true  },
];

export default function DoctorListPage() {
  const navigate = useNavigate();
  const [doctors, setDoctors]   = useState(MOCK_DOCTORS);
  const [search,  setSearch]    = useState('');
  const [filterSpec, setFilterSpec] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  const filtered = doctors.filter(d => {
    const matchSearch = d.full_name.toLowerCase().includes(search.toLowerCase()) ||
                        d.specialization.toLowerCase().includes(search.toLowerCase());
    const matchSpec   = !filterSpec   || d.specialization === filterSpec;
    const matchStatus = !filterStatus || (filterStatus === 'active' ? d.is_active : !d.is_active);
    return matchSearch && matchSpec && matchStatus;
  });

  const toggleStatus = (id) => {
    setDoctors(prev => prev.map(d => d.id === id ? { ...d, is_active: !d.is_active } : d));
  };

  const specialties = [...new Set(doctors.map(d => d.specialization))];

  return (
    <AdminShell pageTitle="Doctors">
      <div className="page-header">
        <div>
          <div className="page-title">Doctors</div>
          <div className="page-sub">{doctors.filter(d => d.is_active).length} active · {doctors.length} total</div>
        </div>
        <button className="primary-btn" onClick={() => navigate('/clinic-admin/doctors/add')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Add Doctor
        </button>
      </div>

      <div className="filters-row">
        <div className="filter-search">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8FA3BE" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            placeholder="Search by name or speciality…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <select className="filter-select" value={filterSpec} onChange={e => setFilterSpec(e.target.value)}>
          <option value="">All Specialties</option>
          {specialties.map(s => <option key={s}>{s}</option>)}
        </select>
        <select className="filter-select" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Doctor</th>
                <th>Specialization</th>
                <th>Experience</th>
                <th>Consultation Fee</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td colSpan={6} style={{ textAlign: 'center', color: 'var(--muted)', padding: 32 }}>No doctors found.</td></tr>
              )}
              {filtered.map(d => (
                <tr key={d.id}>
                  <td>
                    <div className="doc-cell">
                      <div className="doc-av" style={{ background: d.avatarBg, color: d.avatarColor }}>{d.initials}</div>
                      <div>
                        <div className="doc-name">{d.full_name}</div>
                        <div className="doc-spec">{d.qualification}</div>
                      </div>
                    </div>
                  </td>
                  <td>{d.specialization}</td>
                  <td>{d.experience_years} yrs</td>
                  <td>₹{d.consultation_fee}</td>
                  <td><span className={`pill ${d.is_active ? 'pill-green' : 'pill-amber'}`}>{d.is_active ? 'Active' : 'Inactive'}</span></td>
                  <td>
                    <div className="action-btns">
                      <div className="act-btn" onClick={() => navigate(`/clinic-admin/doctors/edit/${d.id}`)}>Edit</div>
                      <div className={`act-btn ${d.is_active ? 'danger' : ''}`} onClick={() => toggleStatus(d.id)}>
                        {d.is_active ? 'Deactivate' : 'Activate'}
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
