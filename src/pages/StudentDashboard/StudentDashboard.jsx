import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import './StudentDashboard.css';
import { useEffect, useState } from 'react';
import { getStorage } from '../../utils/storage';

function StudentDashboard() {
  const menuItems = [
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

  const [attendancePercent, setAttendancePercent] = useState(0);
  const [cgpa, setCgpa] = useState('0.0');
  const [pendingFees, setPendingFees] = useState(0);
  const [upcomingEvents, setUpcomingEvents] = useState(0);

  const [loginId, setLoginId] = useState('');

  useEffect(()=>{
    const loginKey = sessionStorage.getItem('loginId') || sessionStorage.getItem('studentRoll');
    setLoginId(loginKey || '');
    const marks = getStorage('marks',[]).filter(m=>m.roll===loginKey);
    const totalMarks = marks.reduce((s,m)=>s+((Number(m.internal||0)+Number(m.external||0))||0),0);
    const cg = marks.length?((totalMarks/(marks.length*200))*10).toFixed(2):'0.0';
    setCgpa(cg);
    const attendance = getStorage('attendance',[]).filter(a=>a.roll===loginKey);
    const perc = attendance.length? Math.round(attendance.reduce((s,a)=>s+ (a.conducted? (a.attended/a.conducted):0),0)/attendance.length*100):0;
    setAttendancePercent(perc);
    const payments = getStorage('payments',[]).filter(p=>p.roll===loginKey);
    const last = payments.length? payments[payments.length-1].amount:0;
    setPendingFees(last);
    const events = getStorage('events',[]);
    setUpcomingEvents(events.length);
  },[]);

  return (
    <div className="page-shell">
      <Header title="Student Dashboard" />
      <div className="dashboard-layout student-grid">
        <Sidebar items={menuItems} />
        <main className="content-area student-main">
          <section className="dashboard-panels">
            <div className="dashboard-card">
              <h3>Logged In As</h3>
              <p>{loginId || 'Student User'}</p>
            </div>
            <div className="dashboard-card">
              <h3>Total Attendance</h3>
              <p>{attendancePercent}%</p>
            </div>
            <div className="dashboard-card">
              <h3>CGPA (Estimated)</h3>
              <p>{cgpa}</p>
            </div>
            <div className="dashboard-card">
              <h3>Pending Fees</h3>
              <p>₹{pendingFees}</p>
            </div>
          </section>

          <section className="dashboard-charts">
            <div className="chart-card">
              <h3>Attendance Chart</h3>
              <div className="chart-bar">
                <span style={{ width: '92%' }}>92%</span>
              </div>
            </div>
            <div className="chart-card">
              <h3>Marks Analysis</h3>
              <div className="chart-bar purple">
                <span style={{ width: '84%' }}>84%</span>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default StudentDashboard;
