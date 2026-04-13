import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token'); // or whatever you use

  if (!token) {
    return <Navigate to="/clinic-admin/login" replace />;
  }

  return children;
}