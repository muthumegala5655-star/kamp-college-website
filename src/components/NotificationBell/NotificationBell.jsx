import './NotificationBell.css';
import { useNavigate } from 'react-router-dom';

function NotificationBell({ count = 0 }) {
  const navigate = useNavigate();
  // count fallback to hostel notifications saved in localStorage
  let dynamicCount = count;
  try {
    const n = JSON.parse(localStorage.getItem('hostel_notifications') || '[]');
    if (Array.isArray(n)) dynamicCount = Math.max(dynamicCount, n.length);
  } catch {}

  return (
    <div className="notification-shell" onClick={() => navigate('/student/notifications')} style={{cursor:'pointer'}}>
      <span className="notification-bell">🔔</span>
      {dynamicCount > 0 && <span className="notification-count">{dynamicCount}</span>}
    </div>
  );
}

export default NotificationBell;
