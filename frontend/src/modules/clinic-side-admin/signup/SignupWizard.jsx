import { useState } from 'react';
import '../styles/signup.css';


import Step1BasicInfo  from './Step1BasicInfo';
import Step2Location   from './Step2Location';
import Step3Contact    from './Step3Contact';
import Step4Legal      from './Step4Legal';
import Step5Services   from './Step5Services';
import Step6Media      from './Step6Media';

const STEPS = [
  { label: 'Basic Info',        desc: 'Clinic name & type'       },
  { label: 'Location',          desc: 'Address & map pin'         },
  { label: 'Contact & Account', desc: 'Phone, email, password'    },
  { label: 'Legal & Docs',      desc: 'Registration & upload'     },
  { label: 'Services & Hours',  desc: 'Timings & facilities'      },
  { label: 'Media',             desc: 'Logo & photos'             },
];

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
console.log(API);


export default function SignupWizard() {
  const [step, setStep]       = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const [auth, setAuth]       = useState({ token: null, clinicId: null });

  // Shared form data across all steps
  // const [formData, setFormData] = useState({
  //   // Step 1
  //   clinic_name: '', clinic_type: '', specialties: [], description: '', year_established: '',
  //   // Step 2
  //   address_line1: '', address_line2: '', city: '', state: '', pincode: '', maps_link: '', latitude: '12.9716', longitude: '77.5946',
  //   // Step 3
  //   phone_primary: '', phone_alternate: '', clinic_email: '', website: '',
  //   admin_name: '', admin_phone: '', admin_email: '', password: '',
  //   // Step 4
  //   registration_number: '', registration_authority: '', gst_number: '', certificate_file: null,
  //   // Step 5
  //   consultation_modes: ['In-person'], working_days: ['Mon','Tue','Wed','Thu','Fri'],
  //   opening_time: '09:00', closing_time: '18:00', emergency_available: 'No', payment_modes: ['Cash','UPI'],
  //   // Step 6
  //   logo_file: null, clinic_image_files: [],
  // });

  const [formData, setFormData] = useState({
  // Step 1
  clinic_name: '', clinic_type: '', specialties: [], description: '', year_established: '',
  // Step 2
  address_line1: '', address_line2: '', city: '', state: '', pincode: '', maps_link: '', latitude: '', longitude: '',
  // Step 3 — clinic contact only (admin account is in AdminSignup.jsx)
  phone_primary: '', phone_alternate: '', clinic_email: '', website: '',
  // Step 4
  registration_number: '', registration_authority: '', gst_number: '', certificate_file: null,
  // Step 5
  consultation_modes: ['In-person'], working_days: ['Mon','Tue','Wed','Thu','Fri'],
  opening_time: '09:00', closing_time: '18:00', emergency_available: 'No', payment_modes: ['Cash','UPI'],
  // Step 6
  logo_file: null, clinic_image_files: [],
});
  const [success, setSuccess] = useState('');

  const update = (fields) => setFormData(prev => ({ ...prev, ...fields }));

  // ── API calls per step ──────────────────────────────────────────────────────

  // const submitSteps123 = async () => {
  //   const res = await fetch(`${API}/clinic-admin/register`, {
  //     method: 'POST',
  //     headers: { 'Content-Type': 'application/json' },
  //     body: JSON.stringify({
  //       clinic_name:         formData.clinic_name,
  //       clinic_type:         formData.clinic_type,
  //       specialties:         formData.specialties,
  //       description:         formData.description,
  //       year_established:    Number(formData.year_established),
  //       address_line1:       formData.address_line1,
  //       address_line2:       formData.address_line2,
  //       city:                formData.city,
  //       state:               formData.state,
  //       pincode:             formData.pincode,
  //       maps_link:           formData.maps_link,
  //       latitude:            formData.latitude,
  //       longitude:           formData.longitude,
  //       phone_primary:       formData.phone_primary,
  //       phone_alternate:     formData.phone_alternate,
  //       clinic_email:        formData.clinic_email,
  //       website:             formData.website,
  //       admin_name:          formData.admin_name,
  //       admin_phone:         formData.admin_phone,
  //       admin_email:         formData.admin_email,
  //       password:            formData.password,
  //     }),
  //   });
  //   const data = await res.json();
  //   if (!res.ok) throw new Error(data.error || 'Registration failed.');
  //   setAuth({ token: data.token, clinicId: data.clinicId });

  //   localStorage.setItem('token', data.token);
  //   localStorage.setItem('clinicId', data.clinicId);
  // };

  const submitSteps123 = async () => {
  const token   = localStorage.getItem('carely_token');
  const adminId = localStorage.getItem('carely_admin_id');

  const res = await fetch(`${API}/clinic-admin/register`, {
    method:  'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify({
      admin_id:          adminId,
      // Step 1
      clinic_name:       formData.clinic_name,
      clinic_type:       formData.clinic_type,
      specialties:       formData.specialties,
      description:       formData.description,
      year_established:  formData.year_established,
      // Step 2
      address_line1:     formData.address_line1,
      address_line2:     formData.address_line2,
      city:              formData.city,
      state:             formData.state,
      pincode:           formData.pincode,
      maps_link:         formData.maps_link,
      latitude:          formData.latitude,
      longitude:         formData.longitude,
      // Step 3
      phone_primary:     formData.phone_primary,
      phone_alternate:   formData.phone_alternate,
      clinic_email:      formData.clinic_email,
      website:           formData.website,
    }),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Registration failed.');
  setAuth({ token, clinicId: data.clinicId });

  localStorage.setItem('token', data.token);
  localStorage.setItem('clinicId', data.clinicId);

};

  const submitStep4 = async () => {
    const fd = new FormData();
    fd.append('registration_number',    formData.registration_number);
    fd.append('registration_authority', formData.registration_authority);
    fd.append('gst_number',             formData.gst_number);
    if (formData.certificate_file) fd.append('certificate', formData.certificate_file);

    const res = await fetch(`${API}/clinic-admin/${auth.clinicId}/legal`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${auth.token}` },
      body: fd,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Legal save failed.');
  };

  const submitStep5 = async () => {
    const res = await fetch(`${API}/clinic-admin/${auth.clinicId}/services`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${auth.token}` },
      body: JSON.stringify({
        consultation_modes:  formData.consultation_modes,
        working_days:        formData.working_days,
        opening_time:        formData.opening_time,
        closing_time:        formData.closing_time,
        emergency_available: formData.emergency_available === 'Yes',
        payment_modes:       formData.payment_modes,
      }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Services save failed.');
  };

  const submitStep6 = async () => {
    const fd = new FormData();
    if (formData.logo_file) fd.append('logo', formData.logo_file);
    formData.clinic_image_files.forEach(f => fd.append('clinic_images', f));

    const res = await fetch(`${API}/clinic-admin/${auth.clinicId}/media`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${auth.token}` },
      body: fd,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Media upload failed.');
  };

  // ── Navigation ──────────────────────────────────────────────────────────────

  const handleNext = async () => {
    setError('');
    setLoading(true);
    try {
      // API call happens when leaving step 3 (submits steps 1-3 together)
      // if (step === 3)  await submitSteps123();
      if (step === 3) {
          await submitSteps123();

          // redirect to login
          window.location.href = "/clinic-admin/login";
          return;
      }
      if (step === 4)  await submitStep4();
      if (step === 5)  await submitStep5();
      // if (step === 6)  { await submitStep6(); return; } // final submit
      // if (step === 6) {
      //   await submitStep6();

      //   alert("🎉 Registration Successful!");

      //   // redirect to dashboard
      //   window.location.href = "/clinic-admin/dashboard";

      //   return;
      // }

      if (step === 6) {
        await submitStep6();

        setSuccess("🎉 Registration completed successfully!");

        setTimeout(() => {
          window.location.href = "/clinic-admin/dashboard";
        }, 2000);

        return;
      }
      setStep(s => s + 1);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => { setError(''); setStep(s => s - 1); };

  const progress = (step / STEPS.length) * 100;

  return (
    <div className="signup-page">
      {/* ── Left sidebar ── */}
      <aside className="signup-left">
        <div className="logo-wrap">
          <div className="logo-icon-box">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round">
              <path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z"/>
              <path d="M12 8v4l3 3"/>
            </svg>
          </div>
          <span className="logo-name">Carely</span>
        </div>
        <p className="panel-title">Register your clinic</p>
        <p className="panel-sub">Complete all steps to go live. Takes about 5 minutes.</p>

        <div className="steps-list">
          {STEPS.map((s, i) => {
            const n = i + 1;
            const done   = n < step;
            const active = n === step;
            return (
              <div key={n} className="step-row">
                <div className={`step-circle ${done ? 'done' : active ? 'active' : ''}`}>
                  {done ? '✓' : n}
                </div>
                <div>
                  <div className={`step-label ${done ? 'done' : active ? 'active' : ''}`}>{s.label}</div>
                  <div className="step-sublabel">{s.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </aside>

      {/* ── Right content ── */}
      <main className="signup-right">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>

        {step === 1 && <Step1BasicInfo  data={formData} update={update} />}
        {step === 2 && <Step2Location   data={formData} update={update} />}
        {step === 3 && <Step3Contact    data={formData} update={update} />}
        {step === 4 && <Step4Legal      data={formData} update={update} />}
        {step === 5 && <Step5Services   data={formData} update={update} />}
        {step === 6 && <Step6Media      data={formData} update={update} />}

        {error && (
          <div style={{ background: '#FCEBEB', border: '1.5px solid #F09595', borderRadius: 8, padding: '10px 14px', color: '#A32D2D', fontSize: 13, marginTop: 16 }}>
            {error}
          </div>
        )}

        <div className="form-footer">
          {step > 1
            ? <button className="btn btn-ghost" onClick={handleBack}>← Back</button>
            : <div />
          }
          <span className="step-counter">Step {step} of {STEPS.length}</span>
          <button
            className="btn btn-primary"
            onClick={handleNext}
            disabled={loading}
          >
            {loading ? 'Saving…' : step === STEPS.length ? 'Submit Registration' : 'Continue →'}
          </button>

          {!error && success && (
      <div style={{
        background: '#E6F9F0',
        border: '1.5px solid #34C38F',
        borderRadius: 8,
        padding: '10px 14px',
        color: '#1E7E5A',
        fontSize: 13,
        marginTop: 16
      }}>
        {success}
      </div>
    )}
        </div>
      </main>
    </div>
  );
}
