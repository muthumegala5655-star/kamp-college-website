import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../SearchBar/SearchBar';
import NotificationBell from '../NotificationBell/NotificationBell';
import Menu from '../ThreeDotMenu/Menu';
import logo from '../../assets/images/logo.png';
import './Header.css';

function Header({ title }) {
  const navigate = useNavigate();
  const userRole = sessionStorage.getItem('userRole');
  const loginLabel = userRole === 'staff' ? 'Staff Dashboard' : 'Student Dashboard';
  const userIdentity = useMemo(() => {
    if (userRole === 'student') return sessionStorage.getItem('studentRoll') || 'Student User';
    if (userRole === 'staff') return sessionStorage.getItem('staffEmail') || 'Staff User';
    return 'Guest';
  }, [userRole]);

  const handleLogoClick = () => {
    if (userRole === 'staff') navigate('/staff/dashboard');
    else if (userRole === 'student') navigate('/student/dashboard');
    else navigate('/');
  };

  return (
    <header className="header-shell">
      <div className="header-left" onClick={handleLogoClick}>
        <img className="header-logo" src={logo} alt="KAMP Logo" />
        <div>
          <div className="header-brand">KAMP College</div>
          <p className="header-subtitle">Engineering and Technology</p>
        </div>
      </div>
      <div className="header-center">
        <h1>{title}</h1>
      </div>
      <div className="header-right">
        <SearchBar />
        <NotificationBell count={4} />
        <div className="header-avatar">{userIdentity.charAt(0).toUpperCase()}</div>
        <Menu />
      </div>
    </header>
  );
}

export default Header;
