import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import './StaffDashboard.css';
import { useEffect, useState } from 'react';

function StaffDashboard() {
  const [loginId, setLoginId] = useState('');
  const menuItems = [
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

  useEffect(() => {
    setLoginId(sessionStorage.getItem('loginId') || sessionStorage.getItem('staffEmail') || 'Staff User');
  }, []);

  return (
    <div className="page-shell">
      <Header title="Staff Dashboard" />
      <div className="dashboard-layout staff-grid">
        <Sidebar items={menuItems} />
        <main className="content-area staff-main">
          <section className="staff-panels">
            <div className="dashboard-card">
              <h3>Logged In As</h3>
              <p>{loginId}</p>
            </div>
            <div className="dashboard-card">
              <h3>Team Members</h3>
              <p>24</p>
            </div>
            <div className="dashboard-card">
              <h3>Pending Entries</h3>
              <p>18</p>
            </div>
            <div className="dashboard-card">
              <h3>Upcoming Review</h3>
              <p>3</p>
            </div>
            <div className="dashboard-card">
              <h3>Announcements</h3>
              <p>6</p>
            </div>
          </section>

          <section className="dashboard-charts">
            <div className="chart-card">
              <h3>Attendance Overview</h3>
              <div className="chart-bar">
                <span style={{ width: '89%' }}>89%</span>
              </div>
            </div>
            <div className="chart-card">
              <h3>Academic Progress</h3>
              <div className="chart-bar purple">
                <span style={{ width: '91%' }}>91%</span>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default StaffDashboard;
