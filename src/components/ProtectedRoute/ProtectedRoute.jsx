import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children, requiredRole }) {
  const userType = sessionStorage.getItem('userType') || sessionStorage.getItem('userRole');

  if (!userType) {
    return <Navigate to="/" replace />;
  }

  if (requiredRole && userType !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;
