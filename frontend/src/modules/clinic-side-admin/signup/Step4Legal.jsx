// frontend/src/components/signup/Step4Legal.jsx
export default function Step4Legal({ data, update }) {
  const AUTHORITIES = ['State Medical Council','Municipal Authority','NABH','Central Govt Authority','Other'];
  return (
    <>
      <div className="step-badge">STEP 4 OF 6</div>
      <h2 className="form-title">Legal & Verification</h2>
      <p className="form-subtitle">Required for trust and compliance. All uploads are encrypted.</p>
      <div className="form-grid">
        <div className="field">
          <label>Clinic Registration Number *</label>
          <input type="text" placeholder="e.g. MH/CLI/2024/12345" value={data.registration_number} onChange={e => update({ registration_number: e.target.value })} />
        </div>
        <div className="field">
          <label>Registration Authority *</label>
          <select value={data.registration_authority} onChange={e => update({ registration_authority: e.target.value })}>
            <option value="">Select authority</option>
            {AUTHORITIES.map(a => <option key={a}>{a}</option>)}
          </select>
        </div>
        <div className="field">
          <label>GST Number</label>
          <input type="text" placeholder="15-digit GSTIN (optional)" value={data.gst_number} onChange={e => update({ gst_number: e.target.value })} />
        </div>
        <div className="field" />
        <div className="upload-box full">
          <div className="upload-icon-wrap">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-main)" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
          </div>
          <div className="upload-title">Upload Registration Certificate *</div>
          <div className="upload-hint-text">PDF or Image · Max 5 MB</div>
          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            style={{ marginTop: 12 }}
            onChange={e => update({ certificate_file: e.target.files[0] })}
          />
          {data.certificate_file && <div style={{ fontSize: 12, color: 'var(--blue-main)', marginTop: 8 }}>✓ {data.certificate_file.name}</div>}
        </div>
      </div>
    </>
  );
}
