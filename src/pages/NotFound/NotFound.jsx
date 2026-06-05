import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import './NotFound.css';

function NotFound() {
  const navigate = useNavigate();
  const role = sessionStorage.getItem('userRole');
  const defaultPath = useMemo(() => (role === 'staff' ? '/staff/dashboard' : '/student/dashboard'), [role]);

  return (
    <div className="notfound-shell">
      <div className="notfound-card">
        <span>404</span>
        <h2>Page Not Found</h2>
        <p>The page you are looking for does not exist or has been moved.</p>
        <button type="button" onClick={() => navigate(defaultPath)}>
          Back To Dashboard
        </button>
      </div>
    </div>
  );
}

export default NotFound;
