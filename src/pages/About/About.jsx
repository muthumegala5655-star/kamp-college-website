import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import './About.css';

function About() {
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

  return (
    <div className="page-shell">
      <Header title="About KAMP College" />
      <div className="dashboard-layout about-grid">
        <Sidebar items={menuItems} />
        <main className="content-area about-main">
          <section className="about-intro card">
            <h2>About the Institution</h2>
            <p>
              KAMP College of Engineering and Technology is a premier institution dedicated to providing quality technical education. The college focuses on academic excellence, innovation, research, leadership, and holistic student development.
            </p>
            <p>
              Equipped with modern infrastructure, experienced faculty, and industry-oriented programs, the institution prepares students for successful careers in engineering and technology.
            </p>
          </section>

          <section className="about-grid-cards">
            <div className="info-card">
              <h3>Vision</h3>
              <p>To empower students with transformative education and global skills.</p>
            </div>
            <div className="info-card">
              <h3>Mission</h3>
              <p>Deliver quality learning, encourage research and foster innovation.</p>
            </div>
            <div className="info-card">
              <h3>Core Values</h3>
              <p>Integrity, excellence, collaboration, and social responsibility.</p>
            </div>
          </section>

          <section className="message-cards">
            <div className="message-card">
              <h3>Principal Message</h3>
              <p>We nurture the next generation of engineers with a focus on innovation and character.</p>
            </div>
            <div className="message-card">
              <h3>Chairman Message</h3>
              <p>Our institution is committed to delivering exceptional education and industry partnerships.</p>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default About;
