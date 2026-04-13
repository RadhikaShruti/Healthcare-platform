// frontend/src/components/signup/Step6Media.jsx
export default function Step6Media({ data, update }) {
  return (
    <>
      <div className="step-badge">STEP 6 OF 6</div>
      <h2 className="form-title">Clinic Media</h2>
      <p className="form-subtitle">Clinics with photos get 3× more bookings. Add yours now.</p>
      <div className="form-grid">
        <div className="upload-box">
          <div className="upload-icon-wrap">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-main)" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
            </svg>
          </div>
          <div className="upload-title">Clinic Logo</div>
          <div className="upload-hint-text">PNG / JPG · Max 2 MB</div>
          <input type="file" accept=".jpg,.jpeg,.png" style={{ marginTop: 12 }} onChange={e => update({ logo_file: e.target.files[0] })} />
          {data.logo_file && <div style={{ fontSize: 12, color: 'var(--blue-main)', marginTop: 8 }}>✓ {data.logo_file.name}</div>}
        </div>

        <div className="upload-box">
          <div className="upload-icon-wrap">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-main)" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
          </div>
          <div className="upload-title">Clinic Images</div>
          <div className="upload-hint-text">Interior / Exterior · Up to 5 images</div>
          <input type="file" accept=".jpg,.jpeg,.png" multiple style={{ marginTop: 12 }}
            onChange={e => update({ clinic_image_files: Array.from(e.target.files) })} />
          {data.clinic_image_files.length > 0 && (
            <div style={{ fontSize: 12, color: 'var(--blue-main)', marginTop: 8 }}>✓ {data.clinic_image_files.length} image(s) selected</div>
          )}
        </div>

        <div className="review-box">
          <div className="review-box-title">All done — review before submitting</div>
          <div className="review-box-body">
            Your clinic will be reviewed by our team within <strong>24 hours</strong>.
            You will receive an email once approved. You can update any details from your dashboard after registration.
          </div>
        </div>
      </div>
    </>
  );
}
