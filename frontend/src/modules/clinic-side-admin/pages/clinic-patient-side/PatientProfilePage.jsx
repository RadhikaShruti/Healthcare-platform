// src/Actors/clinic-side-admin/pages/patients/PatientProfilePage.jsx
import { useParams, useNavigate } from 'react-router-dom';
import AdminShell from '../../components/AdminShell';

const MOCK_PROFILE = {
  initials: 'PM', full_name: 'Priya Mehta', email: 'priya.mehta@gmail.com',
  phone: '+91 98765 43210', age: 34, blood_group: 'B+', gender: 'Female',
  address: 'Koramangala, Bengaluru', total_visits: 6, last_visit: 'Apr 7, 2025',
};

const MOCK_HISTORY = [
  { date: 'Apr 7, 2025',  title: 'Cardiology Checkup',    doctor: 'Dr. Arjun Kapoor', status: 'completed' },
  { date: 'Mar 15, 2025', title: 'Follow-up Visit',        doctor: 'Dr. Arjun Kapoor', status: 'completed' },
  { date: 'Feb 20, 2025', title: 'General Consultation',   doctor: 'Dr. Ravi Nair',    status: 'completed' },
  { date: 'Jan 10, 2025', title: 'Blood Pressure Check',   doctor: 'Dr. Arjun Kapoor', status: 'completed' },
  { date: 'Jan 5, 2025',  title: 'Initial Consultation',   doctor: 'Dr. Ravi Nair',    status: 'cancelled' },
];

const STATUS_PILL = { completed: 'pill-green', cancelled: 'pill-red', waiting: 'pill-amber' };

export default function PatientProfilePage() {
  const { id }   = useParams();
  const navigate = useNavigate();
  const p        = MOCK_PROFILE;

  return (
    <AdminShell pageTitle="Patient Profile">
      <div className="page-header">
        <div>
          <div className="page-title">Patient Profile</div>
          <div className="page-sub">Viewing details for {p.full_name}</div>
        </div>
        <button className="ghost-btn" onClick={() => navigate('/clinic-admin/patients')}>← Back to Patients</button>
      </div>

      <div className="profile-wrap">

        {/* ── Left: profile card ── */}
        <div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div className="profile-av">{p.initials}</div>
            <div className="profile-name">{p.full_name}</div>
            <div className="profile-email">{p.email}</div>
            <hr className="profile-divider" />
            <div className="profile-row"><span className="profile-key">Phone</span><span className="profile-val">{p.phone}</span></div>
            <div className="profile-row"><span className="profile-key">Age</span><span className="profile-val">{p.age} yrs</span></div>
            <div className="profile-row"><span className="profile-key">Gender</span><span className="profile-val">{p.gender}</span></div>
            <div className="profile-row"><span className="profile-key">Blood Group</span><span className="profile-val">{p.blood_group}</span></div>
            <div className="profile-row"><span className="profile-key">Address</span><span className="profile-val">{p.address}</span></div>
            <hr className="profile-divider" />
            <div className="profile-row"><span className="profile-key">Total Visits</span><span className="profile-val">{p.total_visits}</span></div>
            <div className="profile-row"><span className="profile-key">Last Visit</span><span className="profile-val">{p.last_visit}</span></div>
          </div>
        </div>

        {/* ── Right: appointment history ── */}
        <div>
          <div className="card">
            <div className="card-header">
              <span className="card-title">Appointment History</span>
              <span className={`pill ${p.total_visits > 0 ? 'pill-green' : 'pill-amber'}`}>{p.total_visits} visits</span>
            </div>
            {MOCK_HISTORY.map((h, i) => (
              <div key={i} className="history-row">
                <div className="history-date">{h.date}</div>
                <div className="history-info">
                  <div className="history-title">{h.title}</div>
                  <div className="history-doc">{h.doctor}</div>
                </div>
                <span className={`pill ${STATUS_PILL[h.status]}`}>
                  {h.status.charAt(0).toUpperCase() + h.status.slice(1)}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </AdminShell>
  );
}
