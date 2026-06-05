import { useState } from 'react';
import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import './Gallery.css';

// ── Image assets ──────────────────────────────────────────────────────────────
import campusImg    from '../../assets/gallery/campus.png';
import classroomImg from '../../assets/gallery/classroom.png';
import canteenImg   from '../../assets/gallery/canteen.png';
import playgroundImg from '../../assets/gallery/playground.png';
import hostelImg    from '../../assets/gallery/hostel.png';
import libraryImg   from '../../assets/gallery/library.png';
import laboratoryImg from '../../assets/gallery/laboratory.png';

// ── Data ──────────────────────────────────────────────────────────────────────
const GALLERY_ITEMS = [
  { id: 1, title: 'College Campus',  category: 'Campus',      image: campusImg,      desc: 'Sprawling greenery & iconic architecture' },
  { id: 2, title: 'Classroom',       category: 'Academic',    image: classroomImg,    desc: 'Modern smart classrooms for every learner' },
  { id: 3, title: 'Canteen',         category: 'Facilities',  image: canteenImg,      desc: 'Multi-cuisine dining for students & staff' },
  { id: 4, title: 'Playground',      category: 'Sports',      image: playgroundImg,   desc: 'Olympic-grade grounds for all sports' },
  { id: 5, title: 'Hostel',          category: 'Facilities',  image: hostelImg,       desc: 'Safe & comfortable residential blocks' },
  { id: 6, title: 'Library',         category: 'Academic',    image: libraryImg,      desc: 'Thousands of volumes & e-resources' },
  { id: 7, title: 'Laboratory',      category: 'Academic',    image: laboratoryImg,   desc: 'State-of-the-art research labs' },
];

const FILTERS = ['All', 'Academic', 'Campus', 'Facilities', 'Sports'];

// ── GalleryCard Component ─────────────────────────────────────────────────────
function GalleryCard({ item }) {
  const [loaded, setLoaded] = useState(false);
  const [error,  setError]  = useState(false);

  return (
    <article className="gallery-card" aria-label={item.title}>
      <div className="gallery-card__img-wrap">
        {!loaded && !error && <div className="gallery-card__skeleton" />}
        {error ? (
          <div className="gallery-card__fallback">
            <span className="gallery-card__fallback-icon">🏛️</span>
          </div>
        ) : (
          <img
            src={item.image}
            alt={`${item.title} – KAMP College`}
            className={`gallery-card__img ${loaded ? 'gallery-card__img--loaded' : ''}`}
            onLoad={() => setLoaded(true)}
            onError={() => { setError(true); setLoaded(true); }}
          />
        )}
        <div className="gallery-card__overlay">
          <span className="gallery-card__category">{item.category}</span>
          <h3 className="gallery-card__title">{item.title}</h3>
          <p  className="gallery-card__desc">{item.desc}</p>
        </div>
      </div>
    </article>
  );
}

// ── Main Gallery Page ─────────────────────────────────────────────────────────
function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');

  const menuItems = [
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

  const filtered = activeFilter === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(i => i.category === activeFilter);

  return (
    <div className="page-shell">
      <Header title="Gallery" />
      <div className="dashboard-layout">
        <Sidebar items={menuItems} />
        <main className="content-area gallery-content">

          {/* ── Page header ── */}
          <section className="gallery-page-header">
            <div className="gallery-page-header__text">
              <h1 className="gallery-page-header__title">Campus Gallery</h1>
              <p  className="gallery-page-header__sub">
                Explore the vibrant life at KAMP College — from classrooms to courts.
              </p>
            </div>
            <div className="gallery-page-header__meta">
              <span className="gallery-badge">{GALLERY_ITEMS.length} Locations</span>
            </div>
          </section>

          {/* ── Filter tabs ── */}
          <nav className="gallery-filters" aria-label="Gallery category filters">
            {FILTERS.map(f => (
              <button
                key={f}
                className={`gallery-filter-btn ${activeFilter === f ? 'gallery-filter-btn--active' : ''}`}
                onClick={() => setActiveFilter(f)}
              >
                {f}
                {f !== 'All' && (
                  <span className="gallery-filter-btn__count">
                    {GALLERY_ITEMS.filter(i => i.category === f).length}
                  </span>
                )}
              </button>
            ))}
          </nav>

          {/* ── Cards grid ── */}
          <section className="gallery-grid" aria-label="Gallery images">
            {filtered.map(item => (
              <GalleryCard key={item.id} item={item} />
            ))}
          </section>

        </main>
      </div>
    </div>
  );
}

export default Gallery;
