// frontend/src/components/signup/Step5Services.jsx
const DAYS     = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const MODES    = ['In-person','Video Consult','Chat'];
const PAYMENTS = ['Cash','UPI','Card','Insurance'];
const EMERGENCY_OPTS = ['No','Yes — 24/7','Yes — Limited Hours'];

export default function Step5Services({ data, update }) {
  const toggle = (key, val) => {
    const arr = data[key].includes(val) ? data[key].filter(x => x !== val) : [...data[key], val];
    update({ [key]: arr });
  };

  return (
    <>
      <div className="step-badge">STEP 5 OF 6</div>
      <h2 className="form-title">Services & Working Hours</h2>
      <p className="form-subtitle">Let patients know what you offer and when you are available.</p>
      <div className="form-grid">
        <div className="sub-heading">Consultation Modes</div>
        <div className="field full">
          <div className="check-row">
            {MODES.map(m => (
              <label key={m} className="check-item">
                <input type="checkbox" checked={data.consultation_modes.includes(m)} onChange={() => toggle('consultation_modes', m)} />
                {m}
              </label>
            ))}
          </div>
        </div>

        <div className="divider" />
        <div className="sub-heading">Working Days</div>
        <div className="field full">
          <div className="days-row">
            {DAYS.map(d => (
              <div key={d} className={`day-btn ${data.working_days.includes(d) ? 'selected' : ''}`} onClick={() => toggle('working_days', d)}>{d}</div>
            ))}
          </div>
        </div>

        <div className="field">
          <label>Opening Time *</label>
          <input type="time" value={data.opening_time} onChange={e => update({ opening_time: e.target.value })} />
        </div>
        <div className="field">
          <label>Closing Time *</label>
          <input type="time" value={data.closing_time} onChange={e => update({ closing_time: e.target.value })} />
        </div>

        <div className="divider" />
        <div className="sub-heading">Emergency & Payment</div>

        <div className="field">
          <label>Emergency Available?</label>
          <select value={data.emergency_available} onChange={e => update({ emergency_available: e.target.value })}>
            {EMERGENCY_OPTS.map(o => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div className="field">
          <label>Payment Modes</label>
          <div className="check-row" style={{ marginTop: 6 }}>
            {PAYMENTS.map(p => (
              <label key={p} className="check-item">
                <input type="checkbox" checked={data.payment_modes.includes(p)} onChange={() => toggle('payment_modes', p)} />
                {p}
              </label>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
