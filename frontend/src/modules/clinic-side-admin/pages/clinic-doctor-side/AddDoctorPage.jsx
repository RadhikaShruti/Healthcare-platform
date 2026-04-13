// src/Actors/clinic-side-admin/pages/doctors/AddDoctorPage.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminShell from '../../components/AdminShell';

const API   = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const DAYS  = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const SPECS = ['Cardiology','Dermatology','General Physician','Orthopaedics','Paediatrics','Neurology','Gynaecology','ENT','Ophthalmology','Dentistry','Psychiatry','Oncology'];

const STEP_LABELS = ['Basic Info', 'Professional', 'Availability', 'Additional'];

const INITIAL = {
  // Step 1
  full_name: '', gender: '', date_of_birth: '', phone: '', email: '', profile_photo: null,
  // Step 2
  qualification: '', specialization: '', experience_years: '', medical_registration_number: '', medical_council: '',
  // Step 3
  working_days: ['Mon','Tue','Wed','Thu','Fri'], start_time: '09:00', end_time: '18:00',
  slot_duration: '15', break_time: '', consultation_fee: '',
  // Step 4
  bio: '', languages_spoken: '', awards: '',
};

export default function AddDoctorPage() {
  const navigate       = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const update = (e) => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
    setErrors(p => ({ ...p, [e.target.name]: '' }));
  };

  const toggleDay = (day) => {
    const days = form.working_days.includes(day)
      ? form.working_days.filter(d => d !== day)
      : [...form.working_days, day];
    setForm(p => ({ ...p, working_days: days }));
  };

  const validate = () => {
    const e = {};
    if (step === 1) {
      if (!form.full_name.trim()) e.full_name = 'Full name is required.';
      if (!form.gender)           e.gender    = 'Gender is required.';
      if (!form.phone.trim())     e.phone     = 'Phone is required.';
      if (!form.email.trim())     e.email     = 'Email is required.';
    }
    if (step === 2) {
      if (!form.qualification.trim())              e.qualification = 'Qualification is required.';
      if (!form.specialization)                    e.specialization = 'Specialization is required.';
      if (!form.experience_years)                  e.experience_years = 'Experience is required.';
      if (!form.medical_registration_number.trim()) e.medical_registration_number = 'Registration number is required.';
      if (!form.medical_council.trim())            e.medical_council = 'Medical council is required.';
    }
    if (step === 3) {
      if (!form.working_days.length) e.working_days = 'Select at least one working day.';
      if (!form.consultation_fee)    e.consultation_fee = 'Consultation fee is required.';
    }
    return e;
  };

  const handleNext = async () => {
    setApiError('');
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    if (step < 4) { setStep(s => s + 1); return; }

    // Final submit
    setLoading(true);
    try {
      const token = localStorage.getItem('carely_token');
      const res   = await fetch(`${API}/clinic-admin/doctors`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body:    JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to add doctor.');
      navigate('/clinic-admin/doctors');
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const TITLES = ['Basic Information', 'Professional Details', 'Availability & Fees', 'Additional Info'];

  return (
    <AdminShell pageTitle="Add Doctor">
      <div className="page-header">
        <div>
          <div className="page-title">Add Doctor</div>
          <div className="page-sub">Step {step} of 4 — {TITLES[step - 1]}</div>
        </div>
        <button className="ghost-btn" onClick={() => navigate('/clinic-admin/doctors')}>← Back to Doctors</button>
      </div>

      {/* Progress bar */}
      <div className="step-progress">
        {STEP_LABELS.map((label, i) => (
          <div
            key={label}
            className={`step-progress-seg ${i + 1 <= step ? 'done' : ''}`}
            title={label}
          />
        ))}
      </div>

      {/* Step labels */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
        {STEP_LABELS.map((label, i) => (
          <div key={label} style={{ flex: 1, fontSize: 11.5, fontWeight: 600, color: i + 1 <= step ? 'var(--blue)' : 'var(--muted)', textAlign: 'center' }}>
            {label}
          </div>
        ))}
      </div>

      {apiError && (
        <div style={{ background: 'var(--danger-bg)', border: '1.5px solid #F09595', borderRadius: 'var(--rs)', padding: '10px 14px', color: '#A32D2D', fontSize: 13, marginBottom: 16 }}>
          {apiError}
        </div>
      )}

      <div className="card">

        {/* ── STEP 1: Basic Info ── */}
        {step === 1 && (
          <div className="form-grid">
            <div className="form-field full">
              <label>Full Name *</label>
              <input name="full_name" type="text" placeholder="e.g. Dr. Arjun Kapoor" value={form.full_name} onChange={update} />
              {errors.full_name && <span className="field-error">{errors.full_name}</span>}
            </div>
            <div className="form-field">
              <label>Gender *</label>
              <select name="gender" value={form.gender} onChange={update}>
                <option value="">Select gender</option>
                <option>Male</option><option>Female</option><option>Other</option>
              </select>
              {errors.gender && <span className="field-error">{errors.gender}</span>}
            </div>
            <div className="form-field">
              <label>Date of Birth</label>
              <input name="date_of_birth" type="date" value={form.date_of_birth} onChange={update} />
            </div>
            <div className="form-field">
              <label>Phone *</label>
              <input name="phone" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={update} />
              {errors.phone && <span className="field-error">{errors.phone}</span>}
            </div>
            <div className="form-field">
              <label>Email *</label>
              <input name="email" type="email" placeholder="doctor@clinic.com" value={form.email} onChange={update} />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>
            <div className="form-field full">
              <label>Profile Photo</label>
              <div className="upload-box">
                <div className="upload-title">Upload Photo</div>
                <div className="upload-hint">JPG / PNG · Max 2 MB</div>
                <input type="file" accept=".jpg,.jpeg,.png" style={{ marginTop: 10 }}
                  onChange={e => setForm(p => ({ ...p, profile_photo: e.target.files[0] }))} />
                {form.profile_photo && <div style={{ fontSize: 12, color: 'var(--blue)', marginTop: 6 }}>✓ {form.profile_photo.name}</div>}
              </div>
            </div>
          </div>
        )}

        {/* ── STEP 2: Professional ── */}
        {step === 2 && (
          <div className="form-grid">
            <div className="form-field">
              <label>Qualification *</label>
              <input name="qualification" type="text" placeholder="e.g. MBBS, MD" value={form.qualification} onChange={update} />
              {errors.qualification && <span className="field-error">{errors.qualification}</span>}
            </div>
            <div className="form-field">
              <label>Specialization *</label>
              <select name="specialization" value={form.specialization} onChange={update}>
                <option value="">Select specialization</option>
                {SPECS.map(s => <option key={s}>{s}</option>)}
              </select>
              {errors.specialization && <span className="field-error">{errors.specialization}</span>}
            </div>
            <div className="form-field">
              <label>Years of Experience *</label>
              <input name="experience_years" type="number" min="0" max="60" placeholder="e.g. 10" value={form.experience_years} onChange={update} />
              {errors.experience_years && <span className="field-error">{errors.experience_years}</span>}
            </div>
            <div className="form-field">
              <label>Medical Registration Number *</label>
              <input name="medical_registration_number" type="text" placeholder="e.g. KMC/2014/12345" value={form.medical_registration_number} onChange={update} />
              {errors.medical_registration_number && <span className="field-error">{errors.medical_registration_number}</span>}
            </div>
            <div className="form-field full">
              <label>Medical Council *</label>
              <input name="medical_council" type="text" placeholder="e.g. Karnataka Medical Council" value={form.medical_council} onChange={update} />
              {errors.medical_council && <span className="field-error">{errors.medical_council}</span>}
            </div>
          </div>
        )}

        {/* ── STEP 3: Availability ── */}
        {step === 3 && (
          <div className="form-grid">
            <div className="form-field full">
              <label>Working Days *</label>
              <div className="days-row">
                {DAYS.map(d => (
                  <div
                    key={d}
                    className={`day-btn ${form.working_days.includes(d) ? 'selected' : ''}`}
                    onClick={() => toggleDay(d)}
                  >
                    {d}
                  </div>
                ))}
              </div>
              {errors.working_days && <span className="field-error">{errors.working_days}</span>}
            </div>
            <div className="form-field">
              <label>Start Time *</label>
              <input name="start_time" type="time" value={form.start_time} onChange={update} />
            </div>
            <div className="form-field">
              <label>End Time *</label>
              <input name="end_time" type="time" value={form.end_time} onChange={update} />
            </div>
            <div className="form-field">
              <label>Slot Duration (minutes) *</label>
              <select name="slot_duration" value={form.slot_duration} onChange={update}>
                <option value="10">10 mins</option>
                <option value="15">15 mins</option>
                <option value="20">20 mins</option>
                <option value="30">30 mins</option>
                <option value="45">45 mins</option>
                <option value="60">60 mins</option>
              </select>
            </div>
            <div className="form-field">
              <label>Break Time</label>
              <input name="break_time" type="text" placeholder="e.g. 1:00 PM – 2:00 PM" value={form.break_time} onChange={update} />
            </div>
            <div className="form-field full">
              <label>Consultation Fee (₹) *</label>
              <input name="consultation_fee" type="number" min="0" placeholder="e.g. 500" value={form.consultation_fee} onChange={update} />
              {errors.consultation_fee && <span className="field-error">{errors.consultation_fee}</span>}
            </div>
          </div>
        )}

        {/* ── STEP 4: Additional ── */}
        {step === 4 && (
          <div className="form-grid">
            <div className="form-field full">
              <label>Bio / About</label>
              <textarea name="bio" placeholder="Short description about the doctor — visible to patients" maxLength={400} value={form.bio} onChange={update} />
              <span style={{ fontSize: 11.5, color: 'var(--muted)' }}>{form.bio.length}/400</span>
            </div>
            <div className="form-field">
              <label>Languages Spoken</label>
              <input name="languages_spoken" type="text" placeholder="e.g. English, Hindi, Kannada" value={form.languages_spoken} onChange={update} />
            </div>
            <div className="form-field">
              <label>Awards / Achievements</label>
              <input name="awards" type="text" placeholder="e.g. Best Doctor Award 2022" value={form.awards} onChange={update} />
            </div>
          </div>
        )}

        {/* ── Form footer ── */}
        <div className="form-footer">
          {step > 1
            ? <button className="ghost-btn" onClick={() => setStep(s => s - 1)}>← Back</button>
            : <div />
          }
          <button className="primary-btn" onClick={handleNext} disabled={loading}>
            {loading ? 'Saving…' : step === 4 ? 'Add Doctor ✓' : 'Save & Continue →'}
          </button>
        </div>
      </div>

    </AdminShell>
  );
}
