import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Menu.css';

function Menu() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const role = sessionStorage.getItem('userRole');

  const handleLogout = () => {
    sessionStorage.clear();
    navigate('/');
  };

  const handleNavigate = path => {
    setOpen(false);
    navigate(path);
  };

  return (
    <div className="menu-shell">
      <button type="button" className="menu-trigger" onClick={() => setOpen(!open)}>
        •••
      </button>
      {open && (
        <div className="menu-list">
          {role === 'student' && <button onClick={() => handleNavigate('/student/dashboard')}>Student Dashboard</button>}
          {role === 'staff' && <button onClick={() => handleNavigate('/staff/dashboard')}>Staff Dashboard</button>}
          <button onClick={() => handleNavigate('/')}>Student Login</button>
          <button onClick={() => handleNavigate('/')}>Staff Login</button>
          <button className="menu-logout" onClick={handleLogout}>Logout</button>
        </div>
      )}
    </div>
  );
}

export default Menu;
