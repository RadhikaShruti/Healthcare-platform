// src/Actors/clinic-side-admin/pages/patients/PatientListPage.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminShell from '../../components/AdminShell';

const MOCK_PATIENTS = [
  { id: 1, initials: 'PM', full_name: 'Priya Mehta',   email: 'priya@gmail.com',   phone: '+91 98765 43210', last_visit: 'Apr 7, 2025',  visits: 6,  doctor: 'Dr. Kapoor',  status: 'active'   },
  { id: 2, initials: 'AS', full_name: 'Arjun Singh',   email: 'arjun@gmail.com',   phone: '+91 87654 32109', last_visit: 'Apr 6, 2025',  visits: 2,  doctor: 'Dr. Nair',    status: 'active'   },
  { id: 3, initials: 'FK', full_name: 'Fatima Khan',   email: 'fatima@gmail.com',  phone: '+91 76543 21098', last_visit: 'Mar 28, 2025', visits: 4,  doctor: 'Dr. Sharma',  status: 'active'   },
  { id: 4, initials: 'RK', full_name: 'Ravi Kumar',    email: 'ravi@gmail.com',    phone: '+91 65432 10987', last_visit: 'Mar 10, 2025', visits: 1,  doctor: 'Dr. Kapoor',  status: 'inactive' },
  { id: 5, initials: 'SL', full_name: 'Sneha Lal',     email: 'sneha@gmail.com',   phone: '+91 54321 09876', last_visit: 'Apr 8, 2025',  visits: 3,  doctor: 'Dr. Khan',    status: 'active'   },
];

export default function PatientListPage() {
  const navigate = useNavigate();
  const [search,  setSearch]  = useState('');
  const [filterDoc, setFilterDoc] = useState('');

  const doctors = [...new Set(MOCK_PATIENTS.map(p => p.doctor))];

  const filtered = MOCK_PATIENTS.filter(p => {
    const matchSearch = p.full_name.toLowerCase().includes(search.toLowerCase()) ||
                        p.email.toLowerCase().includes(search.toLowerCase());
    const matchDoc    = !filterDoc || p.doctor === filterDoc;
    return matchSearch && matchDoc;
  });

  return (
    <AdminShell pageTitle="Patients">
      <div className="page-header">
        <div>
          <div className="page-title">Patients</div>
          <div className="page-sub">{MOCK_PATIENTS.length} total patients registered</div>
        </div>
      </div>

      <div className="filters-row">
        <div className="filter-search">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8FA3BE" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            placeholder="Search by name or email…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <select className="filter-select" value={filterDoc} onChange={e => setFilterDoc(e.target.value)}>
          <option value="">All Doctors</option>
          {doctors.map(d => <option key={d}>{d}</option>)}
        </select>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Phone</th>
                <th>Primary Doctor</th>
                <th>Last Visit</th>
                <th>Visits</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td colSpan={7} style={{ textAlign: 'center', color: 'var(--muted)', padding: 32 }}>No patients found.</td></tr>
              )}
              {filtered.map(p => (
                <tr key={p.id}>
                  <td>
                    <div className="doc-cell">
                      <div className="doc-av" style={{ background: 'var(--blue-light)', color: 'var(--blue-dark)' }}>{p.initials}</div>
                      <div>
                        <div className="doc-name">{p.full_name}</div>
                        <div className="doc-spec">{p.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ color: 'var(--mid)', fontSize: 13 }}>{p.phone}</td>
                  <td style={{ fontSize: 13 }}>{p.doctor}</td>
                  <td style={{ color: 'var(--mid)', fontSize: 13 }}>{p.last_visit}</td>
                  <td style={{ fontSize: 13, fontWeight: 600 }}>{p.visits}</td>
                  <td><span className={`pill ${p.status === 'active' ? 'pill-green' : 'pill-amber'}`}>{p.status === 'active' ? 'Active' : 'Inactive'}</span></td>
                  <td>
                    <div className="action-btns">
                      <div className="act-btn" onClick={() => navigate(`/clinic-admin/patients/${p.id}`)}>View Profile</div>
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
