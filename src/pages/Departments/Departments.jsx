import { useState } from 'react';
import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import './Departments.css';

const MENU_ITEMS = [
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

const DEPARTMENTS = [
  { code: 'CSE',  title: 'Computer Science Engineering',  hod: 'Dr. Priya Sharma',   faculty: 28, labs: 12, placement: 95, students: 520, icon: '💻', color: '#5B0AA8', programs: ['B.E. CSE', 'M.E. CSE', 'Ph.D'] },
  { code: 'IT',   title: 'Information Technology',        hod: 'Dr. Arun Kumar',     faculty: 24, labs: 10, placement: 92, students: 460, icon: '🌐', color: '#0891b2', programs: ['B.E. IT', 'M.Sc IT'] },
  { code: 'AIDS', title: 'AI & Data Science',             hod: 'Dr. Maya Nair',      faculty: 20, labs: 8,  placement: 90, students: 340, icon: '🤖', color: '#7c3aed', programs: ['B.Tech AI&DS'] },
  { code: 'ECE',  title: 'Electronics & Communication',   hod: 'Dr. Nisha Reddy',    faculty: 22, labs: 11, placement: 88, students: 390, icon: '📡', color: '#ea580c', programs: ['B.E. ECE', 'M.E. VLSI'] },
  { code: 'EEE',  title: 'Electrical & Electronics',      hod: 'Dr. Ravi Prasad',    faculty: 18, labs: 9,  placement: 85, students: 360, icon: '⚡', color: '#d97706', programs: ['B.E. EEE', 'M.E. Power'] },
  { code: 'MECH', title: 'Mechanical Engineering',        hod: 'Dr. Mahesh Iyer',    faculty: 21, labs: 14, placement: 83, students: 410, icon: '⚙️', color: '#059669', programs: ['B.E. Mech', 'M.E. CAD/CAM'] },
  { code: 'CIVIL',title: 'Civil Engineering',             hod: 'Dr. Shalini Rajan',  faculty: 19, labs: 10, placement: 80, students: 330, icon: '🏗️', color: '#6b7280', programs: ['B.E. Civil', 'M.E. Structural'] },
  { code: 'BME',  title: 'Biomedical Engineering',        hod: 'Dr. Kirti Menon',    faculty: 16, labs: 7,  placement: 78, students: 290, icon: '🔬', color: '#dc2626', programs: ['B.E. Biomedical'] },
  { code: 'CS',   title: 'Cyber Security',                hod: 'Dr. Rohan Pillai',   faculty: 14, labs: 6,  placement: 89, students: 270, icon: '🔐', color: '#1d4ed8', programs: ['B.Tech Cyber Security'] },
  { code: 'MBA',  title: 'Master of Business Admin',      hod: 'Dr. Meera Krishnan', faculty: 15, labs: 4,  placement: 91, students: 240, icon: '💼', color: '#be185d', programs: ['MBA (General)', 'MBA (Finance)'] },
];

const FILTERS = ['All', 'Engineering', 'Technology', 'Management'];
const DEPT_TYPES = {
  CSE: 'Engineering', IT: 'Technology', AIDS: 'Technology', ECE: 'Engineering',
  EEE: 'Engineering', MECH: 'Engineering', CIVIL: 'Engineering', BME: 'Engineering',
  CS: 'Technology', MBA: 'Management',
};

export default function Departments() {
  const [search,        setSearch]       = useState('');
  const [activeFilter,  setActiveFilter] = useState('All');
  const [expanded,      setExpanded]     = useState(null);

  const filtered = DEPARTMENTS.filter(d => {
    const matchSearch = d.title.toLowerCase().includes(search.toLowerCase()) ||
                        d.code.toLowerCase().includes(search.toLowerCase()) ||
                        d.hod.toLowerCase().includes(search.toLowerCase());
    const matchFilter = activeFilter === 'All' || DEPT_TYPES[d.code] === activeFilter;
    return matchSearch && matchFilter;
  });

  const totalStudents = DEPARTMENTS.reduce((s, d) => s + d.students, 0);
  const totalFaculty  = DEPARTMENTS.reduce((s, d) => s + d.faculty, 0);
  const avgPlacement  = Math.round(DEPARTMENTS.reduce((s, d) => s + d.placement, 0) / DEPARTMENTS.length);

  return (
    <div className="page-shell">
      <Header title="Departments" />
      <div className="dashboard-layout">
        <Sidebar items={MENU_ITEMS} />
        <main className="content-area depts-content">

          {/* ── Page Header ── */}
          <div className="depts-page-header">
            <div>
              <h1 className="depts-page-title">Academic Departments</h1>
              <p className="depts-page-sub">Explore all departments, faculty, labs, and placement records</p>
            </div>
            <div className="depts-header-search">
              <span className="depts-search-icon">🔍</span>
              <input
                className="depts-search-input"
                placeholder="Search department or HOD..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* ── Stats Row ── */}
          <div className="depts-stats-row">
            <div className="depts-stat-card" style={{ '--dc': '#5B0AA8' }}>
              <span className="depts-stat-icon">🏛️</span>
              <span className="depts-stat-val">{DEPARTMENTS.length}</span>
              <span className="depts-stat-lbl">Departments</span>
            </div>
            <div className="depts-stat-card" style={{ '--dc': '#0891b2' }}>
              <span className="depts-stat-icon">👨‍🎓</span>
              <span className="depts-stat-val">{totalStudents.toLocaleString()}</span>
              <span className="depts-stat-lbl">Total Students</span>
            </div>
            <div className="depts-stat-card" style={{ '--dc': '#16a34a' }}>
              <span className="depts-stat-icon">👩‍🏫</span>
              <span className="depts-stat-val">{totalFaculty}</span>
              <span className="depts-stat-lbl">Faculty Members</span>
            </div>
            <div className="depts-stat-card" style={{ '--dc': '#ea580c' }}>
              <span className="depts-stat-icon">🏆</span>
              <span className="depts-stat-val">{avgPlacement}%</span>
              <span className="depts-stat-lbl">Avg Placement</span>
            </div>
          </div>

          {/* ── Filter Tabs ── */}
          <nav className="depts-filters">
            {FILTERS.map(f => (
              <button
                key={f}
                className={`depts-filter-btn ${activeFilter === f ? 'depts-filter-btn--active' : ''}`}
                onClick={() => setActiveFilter(f)}
              >
                {f}
                <span className="depts-filter-count">
                  {f === 'All' ? DEPARTMENTS.length : DEPARTMENTS.filter(d => DEPT_TYPES[d.code] === f).length}
                </span>
              </button>
            ))}
          </nav>

          {/* ── Department Cards ── */}
          <div className="depts-grid">
            {filtered.map(dept => (
              <article
                key={dept.code}
                className={`dept-card ${expanded === dept.code ? 'dept-card--expanded' : ''}`}
                style={{ '--dept-color': dept.color }}
              >
                {/* Card Header */}
                <div className="dept-card-header">
                  <div className="dept-card-icon">{dept.icon}</div>
                  <div className="dept-card-titles">
                    <span className="dept-card-code">{dept.code}</span>
                    <h3 className="dept-card-name">{dept.title}</h3>
                  </div>
                </div>

                {/* HOD */}
                <div className="dept-hod-row">
                  <span className="dept-hod-label">Head of Department</span>
                  <span className="dept-hod-name">{dept.hod}</span>
                </div>

                {/* Stats Row */}
                <div className="dept-stats-row">
                  <div className="dept-mini-stat">
                    <span className="dept-mini-val">{dept.students}</span>
                    <span className="dept-mini-lbl">Students</span>
                  </div>
                  <div className="dept-mini-stat">
                    <span className="dept-mini-val">{dept.faculty}</span>
                    <span className="dept-mini-lbl">Faculty</span>
                  </div>
                  <div className="dept-mini-stat">
                    <span className="dept-mini-val">{dept.labs}</span>
                    <span className="dept-mini-lbl">Labs</span>
                  </div>
                </div>

                {/* Placement Bar */}
                <div className="dept-placement-wrap">
                  <div className="dept-placement-labels">
                    <span>Placement Rate</span>
                    <span className="dept-placement-pct" style={{ color: dept.color }}>{dept.placement}%</span>
                  </div>
                  <div className="dept-placement-bar">
                    <div className="dept-placement-fill" style={{ width: `${dept.placement}%`, background: dept.color }} />
                  </div>
                </div>

                {/* Expand toggle */}
                <button
                  className="dept-expand-btn"
                  onClick={() => setExpanded(expanded === dept.code ? null : dept.code)}
                >
                  {expanded === dept.code ? '▲ Less Info' : '▼ View Programs'}
                </button>

                {/* Expanded programs */}
                {expanded === dept.code && (
                  <div className="dept-programs-list">
                    <span className="dept-programs-label">Programs Offered:</span>
                    {dept.programs.map(p => (
                      <span key={p} className="dept-program-badge">{p}</span>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="depts-empty">
              <span>🏛️</span>
              <p>No departments found matching your search.</p>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
