import { useState } from 'react'
import ProtectedRoute from './ProtectedRoute';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from '../src/pages/LandingPage';
import RoleSelectionPage from '../src/pages/RoleSelectionPage';


//patient-side
import PatientSignup        from '../src/modules/Patient-side/signup/PatientSignup';
import PatientLoginPage     from '../src/modules/Patient-side/pages/PatientLoginPage';
import ClinicsListPage   from '../src/modules/Patient-side/pages/ClinicsListPage';
import ClinicProfilePage from '../src/modules/Patient-side/pages/ClinicProfilePage';
// import PatientDashboardPage from '';


//clinic-side
import AdminSignup      from './modules/clinic-side-admin/signup/AdminSignup';
import CompleteProfile  from './modules/clinic-side-admin/signup/CompleteProfile';
import SignupWizard from '../src/modules/clinic-side-admin/signup/SignupWizard';
import LoginPage from './modules/clinic-side-admin/pages/LoginPage'
import DashboardPage from './modules/clinic-side-admin/pages/DashboardPage'
import DoctorListPage     from '../src/modules/clinic-side-admin/pages/clinic-doctor-side/DoctorListPage';
import AddDoctorPage      from './modules/clinic-side-admin/pages/clinic-doctor-side/AddDoctorPage';
import PatientListPage    from './modules/clinic-side-admin/pages/clinic-patient-side/PatientListPage';
import PatientProfilePage from './modules/clinic-side-admin/pages/clinic-patient-side/PatientProfilePage';


import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>

        {/* Root */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/signup" element={<RoleSelectionPage />} />
        {/* <Route path="/" element={<Navigate to="/clinic-admin/login" replace />} /> */}

        {/* Clinic Admin */}
        {/* <Route path="/clinic-admin/signup"    element={<SignupWizard />} /> */}
        <Route path="/clinic-admin/signup"           element={<AdminSignup />} />
        <Route path="/clinic-admin/complete-profile" element={<CompleteProfile />} />
        <Route path="/clinic-admin/register" element={<SignupWizard />} />
        <Route path="/clinic-admin/login"     element={<LoginPage />} />
        <Route path="/clinic-admin/dashboard" element={<ProtectedRoute> <DashboardPage /></ProtectedRoute>} />
        <Route path="/clinic-admin/dashboard"         element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/clinic-admin/doctors"           element={<ProtectedRoute><DoctorListPage /></ProtectedRoute>} />
        <Route path="/clinic-admin/doctors/add"       element={<ProtectedRoute><AddDoctorPage /></ProtectedRoute>} />
        <Route path="/clinic-admin/doctors/edit/:id"  element={<ProtectedRoute><AddDoctorPage /></ProtectedRoute>} />
        <Route path="/clinic-admin/patients"          element={<ProtectedRoute><PatientListPage /></ProtectedRoute>} />
        <Route path="/clinic-admin/patients/:id"      element={<ProtectedRoute><PatientProfilePage /></ProtectedRoute>} />

        {/* Future actors — uncomment when ready */}
        {/* <Route path="/doctor/*"      element={<DoctorRoutes />} /> */}




        {/* <Route path="/patient/*"     element={<PatientRoutes />} /> */}
        <Route path="/patient/signup"    element={<PatientSignup />} />
        <Route path="/patient/login"     element={<PatientLoginPage />} />
        <Route path="/clinics"         element={<ClinicsListPage />} />
        <Route path="/clinic/:clinicId" element={<ClinicProfilePage />} />
        {/* <Route path="/patient/dashboard" element={
          <ProtectedRoute><PatientDashboardPage /></ProtectedRoute>
        } /> */}




        {/* <Route path="/pharmacist/*"  element={<PharmacistRoutes />} /> */}

        {/* Fallback */}
        <Route path="*" element={<div style={{padding:40}}>404 — Page not found.</div>} />

      </Routes>
    </BrowserRouter>
  )
}

export default App
