import { useState } from 'react';
import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import './Notifications.css';

/* ── Seed Data ─────────────────────────────────────────────── */
const ALL_NOTIFICATIONS = [
  {
    id: 1,
    type: 'urgent',
    icon: '🔴',
    title: 'Fee Payment Reminder',
    message: 'Your semester fee payment is due in 5 days. Avoid late fees by paying before the deadline.',
    time: '2 hours ago',
    date: '2026-06-05',
    read: false,
    category: 'Finance',
  },
  {
    id: 2,
    type: 'info',
    icon: '📅',
    title: 'Event Registration Closing',
    message: 'Tech Fest registration closes tomorrow at 11:59 PM. Register now to secure your spot.',
    time: '5 hours ago',
    date: '2026-06-05',
    read: false,
    category: 'Events',
  },
  {
    id: 3,
    type: 'warning',
    icon: '⚠️',
    title: 'Attendance Warning',
    message: 'Your attendance in CS3021 has dropped below 75%. Please meet your class advisor.',
    time: '1 day ago',
    date: '2026-06-04',
    read: false,
    category: 'Academic',
  },
  {
    id: 4,
    type: 'success',
    icon: '✅',
    title: 'Exam Schedule Released',
    message: 'The midterm examination schedule for June 2026 has been published. Check the portal for details.',
    time: '2 days ago',
    date: '2026-06-03',
    read: true,
    category: 'Academic',
  },
  {
    id: 5,
    type: 'info',
    icon: '📋',
    title: 'New Campus Circular',
    message: 'Campus guidelines for the upcoming semester have been published. Please review the updated policies.',
    time: '3 days ago',
    date: '2026-06-02',
    read: true,
    category: 'General',
  },
  {
    id: 6,
    type: 'success',
    icon: '🎉',
    title: 'Leave Application Approved',
    message: 'Your leave application for June 7–9 has been approved by the department HOD.',
    time: '3 days ago',
    date: '2026-06-02',
    read: true,
    category: 'Leave',
  },
  {
    id: 7,
    type: 'info',
    icon: '🏆',
    title: 'Placement Drive Alert',
    message: 'TCS, Infosys, and Wipro campus drives are scheduled for July 2026. Eligibility: 7.0+ CGPA.',
    time: '5 days ago',
    date: '2026-05-31',
    read: true,
    category: 'Placement',
  },
];

const CATEGORIES = ['All', 'Academic', 'Finance', 'Events', 'Leave', 'Placement', 'General'];

const STUDENT_MENU = [
  { path: '/student/home',          label: 'Home' },
  { path: '/student/about',         label: 'About' },
  { path: '/student/gallery',       label: 'Gallery' },
  { path: '/student/departments',   label: 'Departments' },
  { path: '/student/portal',        label: 'Student Portal' },
  { path: '/student/leave',         label: 'Leave Form' },
  { path: '/student/pay-fees',      label: 'Pay Fees' },
  { path: '/student/attendance',    label: 'Attendance' },
  { path: '/student/marks',         label: 'Marks' },
  { path: '/student/hostel',        label: 'Hostel' },
  { path: '/student/mess',          label: 'Mess Management' },
  { path: '/student/events',        label: 'Events' },
  { path: '/student/contact',       label: 'Contact' },
  { path: '/student/profile',       label: 'Profile' },
  { path: '/student/notifications', label: 'Notifications' },
  { path: '/student/settings',      label: 'Settings' },
];

const STAFF_MENU = [
  { path: '/staff/home',             label: 'Home' },
  { path: '/staff/staff-directory',  label: 'Staff Directory' },
  { path: '/staff/attendance-entry', label: 'Attendance Entry' },
  { path: '/staff/mark-entry',       label: 'Mark Entry' },
  { path: '/staff/events',           label: 'Events' },
  { path: '/staff/contact',          label: 'Contact' },
  { path: '/staff/profile',          label: 'Profile' },
  { path: '/staff/notifications',    label: 'Notifications' },
  { path: '/staff/settings',         label: 'Settings' },
];

/* ── Component ─────────────────────────────────────────────── */
function Notifications() {
  const role = sessionStorage.getItem('userRole') || 'student';
  const menuItems = role === 'staff' ? STAFF_MENU : STUDENT_MENU;

  const [notifications, setNotifications] = useState(ALL_NOTIFICATIONS);
  const [activeCategory, setActiveCategory] = useState('All');
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const filtered = notifications.filter(n => {
    const matchCat  = activeCategory === 'All' || n.category === activeCategory;
    const matchRead = !showUnreadOnly || !n.read;
    return matchCat && matchRead;
  });

  const markRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const deleteNotif = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <div className="page-shell">
      <Header title="Notifications" />
      <div className="dashboard-layout">
        <Sidebar items={menuItems} />
        <main className="content-area notif-content">

          {/* ── Page Header ── */}
          <div className="notif-page-header">
            <div>
              <h1 className="notif-page-title">
                Notifications
                {unreadCount > 0 && (
                  <span className="notif-count-badge">{unreadCount}</span>
                )}
              </h1>
              <p className="notif-page-sub">Stay updated with your college alerts and announcements</p>
            </div>
            <div className="notif-header-actions">
              <label className="notif-toggle-label">
                <input
                  type="checkbox"
                  checked={showUnreadOnly}
                  onChange={e => setShowUnreadOnly(e.target.checked)}
                />
                <span className="notif-toggle-slider" />
                Unread only
              </label>
              {unreadCount > 0 && (
                <button className="notif-mark-all-btn" onClick={markAllRead}>
                  ✓ Mark all read
                </button>
              )}
            </div>
          </div>

          {/* ── Category Filters ── */}
          <nav className="notif-filters">
            {CATEGORIES.map(cat => {
              const count = cat === 'All'
                ? notifications.length
                : notifications.filter(n => n.category === cat).length;
              return (
                <button
                  key={cat}
                  className={`notif-filter-btn ${activeCategory === cat ? 'notif-filter-btn--active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                  <span className="notif-filter-count">{count}</span>
                </button>
              );
            })}
          </nav>

          {/* ── Notification List ── */}
          {filtered.length === 0 ? (
            <div className="notif-empty">
              <span className="notif-empty-icon">🔔</span>
              <h3>No notifications</h3>
              <p>You're all caught up! Check back later for updates.</p>
            </div>
          ) : (
            <div className="notif-list">
              {filtered.map(n => (
                <div
                  key={n.id}
                  className={`notif-item notif-item--${n.type} ${!n.read ? 'notif-item--unread' : ''}`}
                  onClick={() => markRead(n.id)}
                >
                  <div className="notif-item-icon-wrap">
                    <span className="notif-item-icon">{n.icon}</span>
                    {!n.read && <span className="notif-unread-dot" />}
                  </div>

                  <div className="notif-item-body">
                    <div className="notif-item-top">
                      <h3 className="notif-item-title">{n.title}</h3>
                      <span className={`notif-type-badge notif-type-${n.type}`}>
                        {n.type.charAt(0).toUpperCase() + n.type.slice(1)}
                      </span>
                    </div>
                    <p className="notif-item-message">{n.message}</p>
                    <div className="notif-item-foot">
                      <span className="notif-item-category">{n.category}</span>
                      <span className="notif-item-time">🕐 {n.time}</span>
                    </div>
                  </div>

                  <div className="notif-item-actions">
                    {!n.read && (
                      <button
                        className="notif-action-btn notif-read-btn"
                        title="Mark as read"
                        onClick={e => { e.stopPropagation(); markRead(n.id); }}
                      >✓</button>
                    )}
                    <button
                      className="notif-action-btn notif-del-btn"
                      title="Delete"
                      onClick={e => { e.stopPropagation(); deleteNotif(n.id); }}
                    >✕</button>
                  </div>
                </div>
              ))}
            </div>
          )}

        </main>
      </div>
    </div>
  );
}

export default Notifications;
