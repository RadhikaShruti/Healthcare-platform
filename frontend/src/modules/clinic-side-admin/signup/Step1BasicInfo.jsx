// frontend/src/components/signup/Step1BasicInfo.jsx
import { useState } from 'react';

const CLINIC_TYPES = ['Hospital','Clinic','Diagnostic Center','Dental Clinic','Veterinary Clinic','Ayurvedic Center','Physiotherapy Center'];
const SPECIALTIES  = ['Cardiology','Dermatology','General Physician','Orthopedics','Pediatrics','Neurology','Gynecology','ENT','Ophthalmology','Dentistry','Psychiatry','Oncology','Radiology','Urology'];

export default function Step1BasicInfo({ data, update }) {
  const [showSpecs, setShowSpecs] = useState(false);

  const toggleSpec = (s) => {
    const arr = data.specialties.includes(s)
      ? data.specialties.filter(x => x !== s)
      : [...data.specialties, s];
    update({ specialties: arr });
  };

  return (
    <>
      <div className="step-badge">STEP 1 OF 6</div>
      <h2 className="form-title">Basic Clinic Information</h2>
      <p className="form-subtitle">Tell us about your clinic — this is what patients will see.</p>

      <div className="form-grid">
        <div className="field full">
          <label>Clinic Name *</label>
          <input
            type="text"
            placeholder="e.g. Sunshine Multi-Speciality Clinic"
            value={data.clinic_name}
            onChange={e => update({ clinic_name: e.target.value })}
          />
        </div>

        <div className="field">
          <label>Clinic Type *</label>
          <select value={data.clinic_type} onChange={e => update({ clinic_type: e.target.value })}>
            <option value="">Select type</option>
            {CLINIC_TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>

        <div className="field">
          <label>Year of Establishment</label>
          <input
            type="number"
            placeholder="e.g. 2010"
            min="1900"
            max={new Date().getFullYear()}
            value={data.year_established}
            onChange={e => update({ year_established: e.target.value })}
          />
        </div>

        <div className="field full">
          <label>Specialties *</label>
          <div
            className={`tags-wrap ${showSpecs ? 'focused' : ''}`}
            onClick={() => setShowSpecs(true)}
          >
            {data.specialties.length === 0
              ? <span className="tag-placeholder">Click to add specialties…</span>
              : data.specialties.map(s => (
                  <div key={s} className="tag">
                    {s}
                    <span className="tag-remove" onClick={e => { e.stopPropagation(); toggleSpec(s); }}>×</span>
                  </div>
                ))
            }
          </div>
          {showSpecs && (
            <div className="spec-options">
              {SPECIALTIES.map(s => (
                <div
                  key={s}
                  className={`spec-opt ${data.specialties.includes(s) ? 'selected' : ''}`}
                  onClick={() => toggleSpec(s)}
                >
                  {s}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="field full">
          <label>Description / About Clinic</label>
          <textarea
            placeholder="Briefly describe your clinic, services, and what makes you different…"
            maxLength={300}
            value={data.description}
            onChange={e => update({ description: e.target.value })}
          />
          <span className="field-hint">{data.description.length}/300 characters</span>
        </div>
      </div>
    </>
  );
}
