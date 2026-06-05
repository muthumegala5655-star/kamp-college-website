import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import logo from '../../assets/images/logo.png';
import './Sidebar.css';

const STUDENT_MENU = [
  { path: '/student/home', label: 'Home' },
  { path: '/student/about', label: 'About' },
  { path: '/student/gallery', label: 'Gallery' },
  { path: '/student/departments', label: 'Departments' },
  { path: '/student/portal', label: 'Student Portal' },
  { path: '/student/leave', label: 'Leave Form' },
  { path: '/student/pay-fees', label: 'Pay Fees' },
  { path: '/student/attendance', label: 'Attendance' },
  { path: '/student/marks', label: 'Marks' },
  { 
    label: 'Hostel Management',
    children: [
      { path: '/hostel/', label: 'Hostel Dashboard' },
      { path: '/hostel/allocations', label: 'Room Allocation' },
      { path: '/hostel/visitors', label: 'Visitor Management' },
      { path: '/hostel/leaves', label: 'Leave Management' },
      { path: '/hostel/complaints', label: 'Complaint Management' },
      { path: '/hostel/inventory', label: 'Inventory Management' },
      { path: '/hostel/fees', label: 'Hostel Fees' },
      { path: '/hostel/attendance', label: 'Hostel Attendance' },
      { path: '/hostel/announcements', label: 'Announcements' },
      { path: '/hostel/warden', label: 'Warden Details' },
    ]
  },
  { path: '/student/mess', label: 'Mess Management' },
  { path: '/student/events', label: 'Events' },
  { path: '/student/contact', label: 'Contact' },
  { path: '/student/profile', label: 'Profile' },
  { path: '/student/notifications', label: 'Notifications' },
  { path: '/student/settings', label: 'Settings' },
];

const STAFF_MENU = [
  { path: '/staff/home', label: 'Home' },
  { path: '/staff/staff-directory', label: 'Staff Directory' },
  { path: '/staff/attendance-entry', label: 'Attendance Entry' },
  { path: '/staff/mark-entry', label: 'Mark Entry' },
  { path: '/staff/events', label: 'Events' },
  { 
    label: 'Hostel Management',
    children: [
      { path: '/hostel/', label: 'Hostel Dashboard' },
      { path: '/hostel/allocations', label: 'Room Allocation' },
      { path: '/hostel/visitors', label: 'Visitor Management' },
      { path: '/hostel/leaves', label: 'Leave Management' },
      { path: '/hostel/complaints', label: 'Complaint Management' },
      { path: '/hostel/inventory', label: 'Inventory Management' },
      { path: '/hostel/fees', label: 'Hostel Fees' },
      { path: '/hostel/attendance', label: 'Hostel Attendance' },
      { path: '/hostel/announcements', label: 'Announcements' },
      { path: '/hostel/warden', label: 'Warden Details' },
    ]
  },
  { path: '/staff/contact', label: 'Contact' },
  { path: '/staff/profile', label: 'Profile' },
  { path: '/staff/notifications', label: 'Notifications' },
  { path: '/staff/settings', label: 'Settings' },
];

function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [openKeys, setOpenKeys] = useState({});
  const location = useLocation();

  const userRole = sessionStorage.getItem('userRole') || 'student';
  const menuItems = userRole === 'staff' ? STAFF_MENU : STUDENT_MENU;

  // Helper to check if a group item contains the currently active route
  const isGroupActive = (item) => {
    if (!item.children) return false;
    return item.children.some(child => {
      if (child.path === '/hostel/') {
        return location.pathname === '/hostel' || location.pathname === '/hostel/';
      }
      return location.pathname.startsWith(child.path);
    });
  };

  return (
    <aside className={`sidebar-shell ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-top">
        <div className="sidebar-brand-wrapper">
          <img className="sidebar-logo" src={logo} alt="KAMP Logo" />
          <h2 className="sidebar-title">KAMP College</h2>
        </div>
        <button type="button" className="sidebar-toggle" onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? 'Open' : 'Hide'}
        </button>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item, idx) => {
          if (item.children) {
            const isOpen = openKeys[idx] !== undefined ? openKeys[idx] : isGroupActive(item);
            const activeClass = isGroupActive(item) ? 'group-active' : '';

            return (
              <div key={idx} className="sidebar-group">
                <div 
                  className={`sidebar-link group-header ${activeClass}`} 
                  onClick={() => setOpenKeys(s => ({ ...s, [idx]: !isOpen }))}
                >
                  <span>{item.label}</span>
                  <span className={`chev ${isOpen ? 'rotated' : ''}`}>▸</span>
                </div>
                {isOpen && (
                  <div className="sidebar-children">
                    {item.children.map(child => (
                      <NavLink key={child.path} to={child.path} className="sidebar-link child-link">
                        <span>{child.label}</span>
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          return (
            <NavLink key={item.path} to={item.path} className="sidebar-link">
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;

