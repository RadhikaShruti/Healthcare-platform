// frontend/src/components/signup/Step2Location.jsx
const STATES = ['Andhra Pradesh','Delhi','Gujarat','Karnataka','Kerala','Maharashtra','Punjab','Rajasthan','Tamil Nadu','Telangana','Uttar Pradesh','West Bengal'];

export default function Step2Location({ data, update }) {
  return (
    <>
      <div className="step-badge">STEP 2 OF 6</div>
      <h2 className="form-title">Location Details</h2>
      <p className="form-subtitle">Where is your clinic? Patients use this to find and reach you.</p>
      <div className="form-grid">
        <div className="field full">
          <label>Address Line 1 *</label>
          <input type="text" placeholder="Building / Street / Area" value={data.address_line1} onChange={e => update({ address_line1: e.target.value })} />
        </div>
        <div className="field full">
          <label>Address Line 2</label>
          <input type="text" placeholder="Landmark, Floor, etc. (optional)" value={data.address_line2} onChange={e => update({ address_line2: e.target.value })} />
        </div>
        <div className="field">
          <label>City *</label>
          <input type="text" placeholder="e.g. Mumbai" value={data.city} onChange={e => update({ city: e.target.value })} />
        </div>
        <div className="field">
          <label>State *</label>
          <select value={data.state} onChange={e => update({ state: e.target.value })}>
            <option value="">Select state</option>
            {STATES.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="field">
          <label>Pincode *</label>
          <input type="text" placeholder="6-digit pincode" maxLength={6} value={data.pincode} onChange={e => update({ pincode: e.target.value })} />
        </div>
        <div className="field">
          <label>Google Maps Link</label>
          <input type="url" placeholder="Paste Google Maps URL" value={data.maps_link} onChange={e => update({ maps_link: e.target.value })} />
        </div>
        <div className="map-hint">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-main)" strokeWidth="2">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
          </svg>
          <div className="map-hint-text">
            <div className="map-hint-title">Pin location on map</div>
            <div className="map-hint-sub">Auto-fills lat/lng for accurate patient search results</div>
          </div>
          <button className="btn btn-primary" style={{ padding: '8px 18px', fontSize: 13 }} type="button">
            Pick on Map
          </button>
        </div>
      </div>
    </>
  );
}
