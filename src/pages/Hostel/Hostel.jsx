import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import './Hostel.css';

function Hostel() {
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
    { path: '/student/hostel', label: 'Hostel' },
    { path: '/student/mess', label: 'Mess Management' },
    { path: '/student/events', label: 'Events' },
    { path: '/student/contact', label: 'Contact' },
    { path: '/student/profile', label: 'Profile' },
    { path: '/student/notifications', label: 'Notifications' },
    { path: '/student/settings', label: 'Settings' },
  ];

  const facilities = ['Boys Hostel', 'Girls Hostel', 'High Speed WiFi', 'Reading Hall', 'Laundry Service', 'RO Water', 'Gym', 'Indoor Games', 'CCTV', 'Security', 'Medical Room', 'Shuttle Service', 'Solar Water Heater'];
  const rooms = ['Single Sharing', 'Double Sharing', 'Triple Sharing'];

  return (
    <div className="page-shell">
      <Header title="Hostel Facilities" />
      <div className="dashboard-layout hostel-grid">
        <Sidebar items={menuItems} />
        <main className="content-area hostel-main">
          <section className="hostel-overview card">
            <h2>Hostel Facilities</h2>
            <p>Our hostel offers safe and comfortable accommodation with modern amenities and student support services.</p>
          </section>
          <section className="hostel-facilities card">
            <h3>Facilities</h3>
            <div className="facility-list">
              {facilities.map(item => (
                <div key={item}>{item}</div>
              ))}
            </div>
          </section>
          <section className="hostel-rooms card">
            <h3>Room Types</h3>
            <div className="room-list">
              {rooms.map(item => (
                <div key={item}>{item}</div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default Hostel;
