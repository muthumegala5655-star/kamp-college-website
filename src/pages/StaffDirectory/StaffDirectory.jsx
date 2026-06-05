import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import './StaffDirectory.css';

function StaffDirectory() {
  const menuItems = [
    { path: '/staff/home', label: 'Home' },
    { path: '/staff/staff-directory', label: 'Staff Directory' },
    { path: '/staff/attendance-entry', label: 'Attendance Entry' },
    { path: '/staff/mark-entry', label: 'Mark Entry' },
    { path: '/staff/events', label: 'Events' },
    { path: '/staff/contact', label: 'Contact' },
    { path: '/staff/profile', label: 'Profile' },
    { path: '/staff/notifications', label: 'Notifications' },
    { path: '/staff/settings', label: 'Settings' },
  ];

  const staff = [
    { name: 'Dr. Priya', dept: 'CSE', role: 'Professor', qual: 'Ph.D.', exp: '12 yrs' },
    { name: 'Dr. Arun', dept: 'IT', role: 'Associate Professor', qual: 'Ph.D.', exp: '10 yrs' },
    { name: 'Dr. Maya', dept: 'AI & DS', role: 'Assistant Professor', qual: 'Ph.D.', exp: '8 yrs' },
    { name: 'Dr. Nisha', dept: 'ECE', role: 'Professor', qual: 'Ph.D.', exp: '14 yrs' },
  ];

  return (
    <div className="page-shell">
      <Header title="Staff Directory" />
      <div className="dashboard-layout staff-dir-grid">
        <Sidebar items={menuItems} />
        <main className="content-area staff-dir-main">
          <section className="staff-cards">
            {staff.map(person => (
              <article key={person.name} className="staff-card">
                <h3>{person.name}</h3>
                <p>{person.dept}</p>
                <p>{person.role}</p>
                <p>Qualification: {person.qual}</p>
                <p>Experience: {person.exp}</p>
              </article>
            ))}
          </section>
        </main>
      </div>
    </div>
  );
}

export default StaffDirectory;
