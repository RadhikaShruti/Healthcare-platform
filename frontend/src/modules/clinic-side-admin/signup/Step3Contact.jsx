// // frontend/src/components/signup/Step3Contact.jsx
// export default function Step3Contact({ data, update }) {
//   return (
//     <>
//       <div className="step-badge">STEP 3 OF 6</div>
//       <h2 className="form-title">Contact & Admin Account</h2>
//       <p className="form-subtitle">How patients reach you, and your login credentials.</p>
//       <div className="form-grid">
//         <div className="sub-heading">Clinic Contact</div>
//         <div className="field">
//           <label>Primary Phone *</label>
//           <input type="tel" placeholder="+91 98765 43210" value={data.phone_primary} onChange={e => update({ phone_primary: e.target.value })} />
//         </div>
//         <div className="field">
//           <label>Alternate Phone</label>
//           <input type="tel" placeholder="Optional" value={data.phone_alternate} onChange={e => update({ phone_alternate: e.target.value })} />
//         </div>
//         <div className="field">
//           <label>Clinic Email *</label>
//           <input type="email" placeholder="clinic@example.com" value={data.clinic_email} onChange={e => update({ clinic_email: e.target.value })} />
//         </div>
//         <div className="field">
//           <label>Website</label>
//           <input type="url" placeholder="https://yourclinic.com" value={data.website} onChange={e => update({ website: e.target.value })} />
//         </div>

//         <div className="divider" />
//         <div className="sub-heading">Admin Account</div>

//         <div className="field">
//           <label>Admin Full Name *</label>
//           <input type="text" placeholder="Your full name" value={data.admin_name} onChange={e => update({ admin_name: e.target.value })} />
//         </div>
//         <div className="field">
//           <label>Admin Phone *</label>
//           <input type="tel" placeholder="+91 98765 43210" value={data.admin_phone} onChange={e => update({ admin_phone: e.target.value })} />
//         </div>
//         <div className="field">
//           <label>Admin Email *</label>
//           <input type="email" placeholder="admin@example.com" value={data.admin_email} onChange={e => update({ admin_email: e.target.value })} />
//         </div>
//         <div className="field">
//           <label>Password *</label>
//           <input type="password" placeholder="Min 8 characters" value={data.password} onChange={e => update({ password: e.target.value })} />
//           <span className="field-hint">Use a strong password — at least 8 characters with a number.</span>
//         </div>
//       </div>
//     </>
//   );
// }


// removed the admin account part 
// src/Actors/clinic-side-admin/signup/Step3Contact.jsx
export default function Step3Contact({ data, update }) {
  return (
    <>
      <div className="step-badge">STEP 3 OF 6</div>
      <h2 className="form-title">Clinic Contact Details</h2>
      <p className="form-subtitle">How patients and staff can reach your clinic.</p>

      <div className="form-grid">
        <div className="field">
          <label>Primary Phone *</label>
          <input
            type="tel"
            placeholder="+91 98765 43210"
            value={data.phone_primary}
            onChange={e => update({ phone_primary: e.target.value })}
          />
        </div>

        <div className="field">
          <label>Alternate Phone</label>
          <input
            type="tel"
            placeholder="Optional"
            value={data.phone_alternate}
            onChange={e => update({ phone_alternate: e.target.value })}
          />
        </div>

        <div className="field">
          <label>Clinic Email *</label>
          <input
            type="email"
            placeholder="clinic@example.com"
            value={data.clinic_email}
            onChange={e => update({ clinic_email: e.target.value })}
          />
        </div>

        <div className="field">
          <label>Website</label>
          <input
            type="url"
            placeholder="https://yourclinic.com (optional)"
            value={data.website}
            onChange={e => update({ website: e.target.value })}
          />
        </div>
      </div>
    </>
  );
}