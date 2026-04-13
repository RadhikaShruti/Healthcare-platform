// src/Actors/clinic-side-admin/pages/DashboardPage.jsx
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminShell from '../components/AdminShell';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const MOCK_APPOINTMENTS = [
  { time: '09:00', initials: 'PM', name: 'Priya Mehta',   doctor: 'Dr. Kapoor · Cardiology',     status: 'completed' },
  { time: '10:30', initials: 'AS', name: 'Arjun Singh',   doctor: 'Dr. Nair · General Physician', status: 'waiting'   },
  { time: '11:15', initials: 'FK', name: 'Fatima Khan',   doctor: 'Dr. Sharma · Orthopaedics',   status: 'confirmed' },
  { time: '02:00', initials: 'RK', name: 'Ravi Kumar',    doctor: 'Dr. Kapoor · Cardiology',     status: 'cancelled' },
  { time: '03:30', initials: 'SL', name: 'Sneha Lal',     doctor: 'Dr. Nair · General Physician', status: 'confirmed' },
];

const BAR_DATA = [
  { day: 'Mon', count: 9  },
  { day: 'Tue', count: 14 },
  { day: 'Wed', count: 8  },
  { day: 'Thu', count: 18, today: true },
  { day: 'Fri', count: 12 },
  { day: 'Sat', count: 6  },
];

const STATUS_PILL = {
  completed: 'pill-green',
  waiting:   'pill-amber',
  confirmed: 'pill-blue',
  cancelled: 'pill-red',
};

export default function DashboardPage() {
  const navigate = useNavigate();
  const [metrics, setMetrics] = useState({
    total_doctors: 8, total_patients: 124,
    todays_appointments: 18, completed_today: 11,
  });

  // Fetch real metrics when API is ready
  // useEffect(() => { fetchMetrics(); }, []);

  const maxBar = Math.max(...BAR_DATA.map(b => b.count));

  return (
    <AdminShell pageTitle="Dashboard">

      {/* ── Metrics ── */}
      <div className="metrics-grid">
        {[
          { label: 'Total Doctors',          val: metrics.total_doctors,        delta: '↑ 2 this month', up: true,  iconBg: '#E9F1FA', iconColor: '#00ABE4', icon: <path d="M22 12h-4l-3 9L9 3l-3 9H2"/> },
          { label: 'Total Patients',         val: metrics.total_patients,       delta: '↑ 12 this week', up: true,  iconBg: '#E1F5EE', iconColor: '#1D9E75', icon: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></> },
          { label: "Today's Appointments",   val: metrics.todays_appointments,  delta: '↑ 3 vs yesterday', up: true, iconBg: '#FEF3DC', iconColor: '#BA7517', icon: <><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></> },
          { label: 'Completed Today',        val: metrics.completed_today,      delta: '7 still pending', up: false, iconBg: '#E1F5EE', iconColor: '#1D9E75', icon: <polyline points="20 6 9 17 4 12"/> },
        ].map(m => (
          <div key={m.label} className="metric-card">
            <div className="metric-icon" style={{ background: m.iconBg }}>
              <svg viewBox="0 0 24 24" fill="none" stroke={m.iconColor} strokeWidth="2" strokeLinecap="round">{m.icon}</svg>
            </div>
            <div className="metric-label">{m.label}</div>
            <div className="metric-val">{m.val}</div>
            <div className={`metric-delta ${m.up ? 'up' : 'down'}`}>{m.delta}</div>
          </div>
        ))}
      </div>

      {/* ── Row 2: Chart + Quick Actions ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 16 }}>
        <div className="card">
          <div className="card-header">
            <span className="card-title">Appointments this week</span>
            <span className="card-action" onClick={() => navigate('/clinic-admin/appointments')}>View all</span>
          </div>
          <div className="bar-chart">
            {BAR_DATA.map(b => (
              <div key={b.day} className="bar-wrap">
                <div
                  className={`bar ${b.today ? 'today' : ''}`}
                  style={{ height: `${Math.round((b.count / maxBar) * 80)}px` }}
                  title={`${b.count} appointments`}
                />
                <span className="bar-lbl">{b.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header"><span className="card-title">Quick Actions</span></div>
          <div className="qa-grid">
            {[
              { label: 'Add Doctor',      path: '/clinic-admin/doctors/add' },
              { label: 'Add Appointment', path: '/clinic-admin/appointments/add' },
              { label: 'Add Service',     path: '/clinic-admin/services/add' },
            ].map(qa => (
              <div key={qa.label} className="qa-btn" onClick={() => navigate(qa.path)}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
                {qa.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Today's Appointments ── */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">Today's Appointments</span>
          <span className="card-action" onClick={() => navigate('/clinic-admin/appointments')}>View all →</span>
        </div>
        {MOCK_APPOINTMENTS.map((a, i) => (
          <div key={i} className="appt-row">
            <div className="appt-time">{a.time}</div>
            <div className="appt-av">{a.initials}</div>
            <div className="appt-info">
              <div className="appt-name">{a.name}</div>
              <div className="appt-doc">{a.doctor}</div>
            </div>
            <span className={`pill ${STATUS_PILL[a.status]}`}>
              {a.status.charAt(0).toUpperCase() + a.status.slice(1)}
            </span>
          </div>
        ))}
      </div>

    </AdminShell>
  );
}
