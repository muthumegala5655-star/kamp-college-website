import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import './Home.css';

function Home() {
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

  return (
    <div className="page-shell">
      <Header title="Welcome To KAMP College" />
      <div className="dashboard-layout student-grid">
        <Sidebar items={menuItems} />
        <main className="content-area home-main">
          <section className="hero-card">
            <div>
              <span className="hero-label">Empowering Future Engineers</span>
              <h2>Welcome to KAMP College of Engineering and Technology</h2>
              <p>Empowering Future Engineers Through Innovation, Knowledge and Excellence.</p>
            </div>
            <div className="hero-highlights">
              <div>NAAC Accredited</div>
              <div>NBA Programs</div>
              <div>Smart Classrooms</div>
              <div>Digital Library</div>
              <div>Placement Training</div>
              <div>Research Centers</div>
              <div>Hostel Facilities</div>
              <div>Innovation Lab</div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default Home;
