import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import { useState } from 'react';
import './Settings.css';

function Settings() {
  const role = sessionStorage.getItem('userRole');
  const menuItems = role === 'staff'
    ? [
        { path: '/staff/home', label: 'Home' },
        { path: '/staff/staff-directory', label: 'Staff Directory' },
        { path: '/staff/attendance-entry', label: 'Attendance Entry' },
        { path: '/staff/mark-entry', label: 'Mark Entry' },
        { path: '/staff/events', label: 'Events' },
        { path: '/staff/contact', label: 'Contact' },
        { path: '/staff/profile', label: 'Profile' },
        { path: '/staff/notifications', label: 'Notifications' },
        { path: '/staff/settings', label: 'Settings' },
      ]
    : [
        { path: '/student/home', label: 'Home' },
        { path: '/student/about', label: 'About' },
        { path: '/student/gallery', label: 'Gallery' },
        { path: '/student/departments', label: 'Departments' },
        { path: '/student/portal', label: 'Student Portal' },
        { path: '/student/leave', label: 'Leave Form' },
        { path: '/student/pay-fees', label: 'Pay Fees' },
        { path: '/student/attendance', label: 'Attendance' },
        { path: '/student/marks', label: 'Marks' },
        { path: '/student/hostel', label: 'Hostel' },
        { path: '/student/mess', label: 'Mess Management' },
        { path: '/student/events', label: 'Events' },
        { path: '/student/contact', label: 'Contact' },
        { path: '/student/profile', label: 'Profile' },
        { path: '/student/notifications', label: 'Notifications' },
        { path: '/student/settings', label: 'Settings' },
      ];

  const [password, setPassword] = useState('');
  const [notifications, setNotifications] = useState(true);
  const [theme, setTheme] = useState('Light');

  return (
    <div className="page-shell">
      <Header title="Settings" />
      <div className="dashboard-layout settings-grid">
        <Sidebar items={menuItems} />
        <main className="content-area settings-main">
          <section className="settings-card card">
            <h2>Change Password</h2>
            <label>
              New Password
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
            </label>
            <button type="button">Update Password</button>
          </section>
          <section className="settings-card card">
            <h2>Notification Preferences</h2>
            <label className="toggle-row">
              <span>Receive Notifications</span>
              <input type="checkbox" checked={notifications} onChange={() => setNotifications(prev => !prev)} />
            </label>
          </section>
          <section className="settings-card card">
            <h2>Theme Toggle</h2>
            <label>
              Theme
              <select value={theme} onChange={e => setTheme(e.target.value)}>
                <option>Light</option>
                <option>Dark</option>
              </select>
            </label>
          </section>
          <section className="settings-card card">
            <h2>Profile Update</h2>
            <p>Update your profile information in the portal and submit changes for approval.</p>
          </section>
        </main>
      </div>
    </div>
  );
}

export default Settings;
