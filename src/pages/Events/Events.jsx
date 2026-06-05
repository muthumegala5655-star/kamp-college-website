import { useEffect, useState, useMemo, useRef } from 'react';
import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import '../../styles/erp-shared.css';
import './Events.css';
import { getStorage, setStorage } from '../../utils/storage';

/* ─── Constants & Dropdowns ──────────────────────────────── */
const CATEGORIES = [
  'Technical Events',
  'Cultural Events',
  'Sports Events',
  'Workshops',
  'Seminars'
];

const DEPTS = ['CSE', 'IT', 'AI&DS', 'ECE', 'EEE', 'Mechanical', 'Civil'];

const EMOJI_OPTIONS = ['💻', '🚀', '🏆', '💼', '🌐', '🎭', '⚛️', '📚', '🤖', '📢', '🎨', '🎪'];

const SEED_EVENTS = [
  {
    id: 1,
    title: 'Technical Symposium 2026',
    category: 'Technical Events',
    date: '2026-09-15',
    time: '09:30',
    venue: 'Main Auditorium',
    description: 'A national-level student symposium featuring paper presentations, coding challenges, project displays, and tech talks by industry veterans.',
    organizer: 'CSE Department',
    maxSeats: 500,
    baseRegistrations: 340,
    banner: '💻',
    status: 'Upcoming'
  },
  {
    id: 2,
    title: 'Hackathon Challenge 2026',
    category: 'Technical Events',
    date: '2026-06-25',
    time: '08:00',
    venue: 'Turing Lab & AI Lab',
    description: '36-hour non-stop coding hackathon to solve real-world industry problems. Win exciting prizes and internship opportunities!',
    organizer: 'AI&DS & CSE Departments',
    maxSeats: 200,
    baseRegistrations: 178,
    banner: '🚀',
    status: 'Upcoming'
  },
  {
    id: 3,
    title: 'Annual Sports Meet',
    category: 'Sports Events',
    date: '2026-08-10',
    time: '07:00',
    venue: 'College Sports Ground',
    description: 'The grand annual athletic event of KAMP College. Compete in track and field, football, basketball, and cricket tournaments.',
    organizer: 'Physical Education Department',
    maxSeats: 600,
    baseRegistrations: 446,
    banner: '🏆',
    status: 'Upcoming'
  },
  {
    id: 4,
    title: 'Placement Training Workshop',
    category: 'Workshops',
    date: '2026-07-05',
    time: '10:00',
    venue: 'Seminar Hall B',
    description: 'Intensive placement preparation camp covering aptitude training, resume building, mock interviews, and group discussions.',
    organizer: 'Placement Cell',
    maxSeats: 300,
    baseRegistrations: 278,
    banner: '💼',
    status: 'Upcoming'
  },
  {
    id: 5,
    title: 'Web Dev Bootcamp',
    category: 'Workshops',
    date: '2026-05-15',
    time: '09:00',
    venue: 'Lab 3',
    description: 'Hands-on coding bootcamp covering HTML, CSS, JavaScript, React and Git basics for second-year students.',
    organizer: 'IT Department',
    maxSeats: 120,
    baseRegistrations: 120,
    banner: '🌐',
    status: 'Completed'
  },
  {
    id: 6,
    title: 'Cultural Fest \'26',
    category: 'Cultural Events',
    date: '2026-05-02',
    time: '15:00',
    venue: 'Open Air Theatre',
    description: 'KAMP College\'s grand annual cultural festival. Competitions in music, dance, dramatics, fashion, and art.',
    organizer: 'Cultural Committee',
    maxSeats: 1000,
    baseRegistrations: 498,
    banner: '🎭',
    status: 'Completed'
  },
  {
    id: 7,
    title: 'Seminar on Quantum Computing',
    category: 'Seminars',
    date: '2026-04-20',
    time: '11:00',
    venue: 'Seminar Hall A',
    description: 'An expert guest lecture introducing quantum algorithms, qubits, quantum cryptography, and the future of computation.',
    organizer: 'ECE Department',
    maxSeats: 100,
    baseRegistrations: 95,
    banner: '⚛️',
    status: 'Completed'
  }
];

const SEED_REGISTRATIONS = [
  { id: 101, eventId: 2, roll: '2025CS001', name: 'Arun Kumar', dept: 'CSE', date: '2026-06-02' },
  { id: 102, eventId: 2, roll: '2025CS002', name: 'Priya Devi', dept: 'CSE', date: '2026-06-03' },
  { id: 103, eventId: 2, roll: '2025IT001', name: 'Karthik Raja', dept: 'IT', date: '2026-06-04' },
  { id: 104, eventId: 4, roll: '2025CS001', name: 'Arun Kumar', dept: 'CSE', date: '2026-06-01' },
  { id: 105, eventId: 1, roll: '2025AD001', name: 'Sanjay Kumar', dept: 'AI&DS', date: '2026-05-30' },
  { id: 106, eventId: 3, roll: '2025EC001', name: 'Surya Vel', dept: 'ECE', date: '2026-05-28' },
  { id: 107, eventId: 1, roll: '2025EE001', name: 'Bala Murugan', dept: 'EEE', date: '2026-06-01' },
];

const SEED_ANNOUNCEMENTS = [
  { id: 1, text: 'Hackathon Challenge registration closes on June 20th. Pitch slides must be uploaded in PDF format.', date: '2026-06-04', type: 'urgent' },
  { id: 2, text: 'Technical Symposium 2026 paper submission template is now available. Prizes for top 3 papers in each track.', date: '2026-06-02', type: 'info' },
  { id: 3, text: 'Placement Training Workshop is mandatory for all final and pre-final year students.', date: '2026-05-28', type: 'reminder' }
];

export default function Events() {
  const roll = sessionStorage.getItem('studentRoll') || '2025CS001';

  /* ─── State Management ───────────────────────────────────── */
  const [events, setEvents] = useState(() => {
    const all = getStorage('events_v2', []);
    if (all.length === 0) {
      setStorage('events_v2', SEED_EVENTS);
      return SEED_EVENTS;
    }
    return all;
  });

  const [registrations, setRegistrations] = useState(() => {
    const all = getStorage('event_registrations_v2', []);
    if (all.length === 0) {
      setStorage('event_registrations_v2', SEED_REGISTRATIONS);
      return SEED_REGISTRATIONS;
    }
    return all;
  });

  const [announcements, setAnnouncements] = useState(() => {
    const all = getStorage('event_announcements_v2', []);
    if (all.length === 0) {
      setStorage('event_announcements_v2', SEED_ANNOUNCEMENTS);
      return SEED_ANNOUNCEMENTS;
    }
    return all;
  });

  // Toggled role for ease of testing
  const [role, setRole] = useState(() => sessionStorage.getItem('userRole') || 'student');

  // Filters & Controls
  const [searchQuery, setSearchQuery] = useState('');
  const [catFilter, setCatFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [selectedCalDate, setSelectedCalDate] = useState('');

  // Table Pagination & Sorting
  const [sortCol, setSortCol] = useState('date');
  const [sortDir, setSortDir] = useState('asc');
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  // Modals state
  const [showFormModal, setShowFormModal] = useState(false);
  const [formEditId, setFormEditId] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [detailEventId, setDetailEventId] = useState(null);
  const [showAnnounceModal, setShowAnnounceModal] = useState(false);
  const [showRegsModal, setShowRegsModal] = useState(false);

  // Toast Alerts State
  const [toasts, setToasts] = useState([]);

  // Active form inputs
  const blankForm = {
    title: '',
    category: 'Technical Events',
    date: '',
    time: '',
    venue: '',
    description: '',
    organizer: '',
    maxSeats: 100,
    banner: '💻'
  };
  const [form, setForm] = useState(blankForm);
  const [formErrors, setFormErrors] = useState({});

  // Broadcast Notification Form
  const [broadcastText, setBroadcastText] = useState('');
  const [broadcastType, setBroadcastType] = useState('info');

  // Live timer countdown state for featured event (Hackathon id=2)
  const [countdown, setCountdown] = useState({ d: 0, h: 0, m: 0, s: 0, active: false });

  // Month navigation for interactive calendar
  const [calendarMonth, setCalendarMonth] = useState(() => new Date(2026, 5, 1)); // June 2026 (0-indexed 5)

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
    { path: '/student/settings', label: 'Settings' }
  ];

  /* ─── Sync Storage ───────────────────────────────────────── */
  useEffect(() => { setStorage('events_v2', events); }, [events]);
  useEffect(() => { setStorage('event_registrations_v2', registrations); }, [registrations]);
  useEffect(() => { setStorage('event_announcements_v2', announcements); }, [announcements]);

  /* ─── Toast Helper ────────────────────────────────────────── */
  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  /* ─── Featured Event Countdown Timer ─────────────────────── */
  useEffect(() => {
    const targetDate = new Date('2026-06-25T08:00:00');
    const updateTimer = () => {
      const diff = targetDate.getTime() - Date.now();
      if (diff <= 0) {
        setCountdown({ d: 0, h: 0, m: 0, s: 0, active: false });
      } else {
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const m = Math.floor((diff / (1000 * 60)) % 60);
        const s = Math.floor((diff / 1000) % 60);
        setCountdown({ d, h, m, s, active: true });
      }
    };
    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  /* ─── Role Switcher ──────────────────────────────────────── */
  const handleRoleToggle = () => {
    const newRole = role === 'student' ? 'staff' : 'student';
    sessionStorage.setItem('userRole', newRole);
    setRole(newRole);
    addToast(`Switched view mode to ${newRole === 'staff' ? 'Staff / Admin' : 'Student'}`, 'info');
  };

  /* ─── Registration Handler ────────────────────────────────── */
  const handleRegister = (eventId) => {
    const event = events.find(e => e.id === eventId);
    if (!event) return;

    // Check if student already registered
    const isRegistered = registrations.some(r => r.eventId === eventId && r.roll === roll);
    if (isRegistered) {
      // De-register
      const updated = registrations.filter(r => !(r.eventId === eventId && r.roll === roll));
      setRegistrations(updated);
      addToast(`Cancelled registration for ${event.title}`, 'info');
    } else {
      // Check capacity
      const currentRegCount = (event.baseRegistrations || 0) + registrations.filter(r => r.eventId === eventId).length;
      if (currentRegCount >= event.maxSeats) {
        addToast(`Registration full for ${event.title}`, 'error');
        return;
      }

      // Add registration
      const newReg = {
        id: Date.now(),
        eventId,
        roll,
        name: 'Arun Kumar', // current logged student name (mocked)
        dept: 'CSE',        // current student department (mocked)
        date: new Date().toISOString().split('T')[0]
      };
      setRegistrations(prev => [...prev, newReg]);
      addToast(`Successfully registered for ${event.title}!`, 'success');
    }
  };

  /* ─── Event CRUD Operations ─────────────────────────────── */
  const validateForm = () => {
    const errs = {};
    if (!form.title.trim() || form.title.length < 3) {
      errs.title = 'Title must be at least 3 characters.';
    }
    if (!form.category) {
      errs.category = 'Category is required.';
    }
    if (!form.date) {
      errs.date = 'Date is required.';
    }
    if (!form.time) {
      errs.time = 'Time is required.';
    }
    if (!form.venue.trim()) {
      errs.venue = 'Venue is required.';
    }
    if (!form.organizer.trim()) {
      errs.organizer = 'Organizer is required.';
    }
    if (!form.description.trim() || form.description.length < 10) {
      errs.description = 'Description must be at least 10 characters.';
    }
    if (Number(form.maxSeats) <= 0) {
      errs.maxSeats = 'Maximum seats must be positive.';
    }
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (formEditId) {
      // Edit
      setEvents(prev => prev.map(ev => {
        if (ev.id === formEditId) {
          return {
            ...ev,
            title: form.title,
            category: form.category,
            date: form.date,
            time: form.time,
            venue: form.venue,
            description: form.description,
            organizer: form.organizer,
            maxSeats: Number(form.maxSeats),
            banner: form.banner,
            status: ev.status
          };
        }
        return ev;
      }));
      addToast('Event updated successfully', 'success');
    } else {
      // Create
      const newEvent = {
        id: Date.now(),
        title: form.title,
        category: form.category,
        date: form.date,
        time: form.time,
        venue: form.venue,
        description: form.description,
        organizer: form.organizer,
        maxSeats: Number(form.maxSeats),
        baseRegistrations: 0,
        banner: form.banner,
        status: 'Upcoming'
      };
      setEvents(prev => [newEvent, ...prev]);
      addToast('New event created successfully!', 'success');
    }

    setShowFormModal(false);
    setForm(blankForm);
    setFormEditId(null);
  };

  const startEdit = (eventId) => {
    const ev = events.find(e => e.id === eventId);
    if (!ev) return;
    setForm({
      title: ev.title,
      category: ev.category,
      date: ev.date,
      time: ev.time,
      venue: ev.venue,
      description: ev.description,
      organizer: ev.organizer,
      maxSeats: ev.maxSeats,
      banner: ev.banner || '💻'
    });
    setFormEditId(eventId);
    setFormErrors({});
    setShowFormModal(true);
  };

  const handleDelete = (eventId) => {
    if (!window.confirm('Are you sure you want to delete this event? This action cannot be undone.')) return;
    setEvents(prev => prev.filter(e => e.id !== eventId));
    setRegistrations(prev => prev.filter(r => r.eventId !== eventId));
    addToast('Event deleted successfully', 'success');
  };

  const handleBroadcast = (e) => {
    e.preventDefault();
    if (!broadcastText.trim()) return;

    const newAnn = {
      id: Date.now(),
      text: broadcastText.trim(),
      date: new Date().toISOString().split('T')[0],
      type: broadcastType
    };
    setAnnouncements(prev => [newAnn, ...prev]);
    setBroadcastText('');
    setShowAnnounceModal(false);
    addToast('Broadcast announcement sent to all students!', 'success');
  };

  const triggerMockDownload = () => {
    addToast('Compiling report data...', 'info');
    setTimeout(() => {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ events, registrations }, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `KAMP_events_report_${new Date().toISOString().split('T')[0]}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      addToast('Events report downloaded successfully!', 'success');
    }, 1200);
  };

  /* ─── Memoized Analytics Metrics ─────────────────────────── */
  const eventStats = useMemo(() => {
    const total = events.length;
    const upcoming = events.filter(e => {
      const evDate = new Date(`${e.date}T${e.time || '00:00'}`);
      return evDate.getTime() > Date.now();
    }).length;
    const completed = total - upcoming;

    // sum registrations
    const regCount = events.reduce((sum, e) => {
      const dynamicRegs = registrations.filter(r => r.eventId === e.id).length;
      return sum + (e.baseRegistrations || 0) + dynamicRegs;
    }, 0);

    return { total, upcoming, completed, regCount };
  }, [events, registrations]);

  // Categories Count
  const categorySummary = useMemo(() => {
    const summary = {};
    CATEGORIES.forEach(cat => {
      summary[cat] = events.filter(e => e.category === cat).length;
    });
    return summary;
  }, [events]);

  // Department-wise Participation
  const deptParticipation = useMemo(() => {
    const summary = {};
    DEPTS.forEach(d => {
      summary[d] = 0;
    });

    // Seed registrations dept distribution
    registrations.forEach(r => {
      if (summary[r.dept] !== undefined) {
        summary[r.dept] += 1;
      }
    });

    // Add base seed offset representing prior events
    summary['CSE'] += 240;
    summary['IT'] += 180;
    summary['AI&DS'] += 150;
    summary['ECE'] += 120;
    summary['EEE'] += 80;
    summary['Mechanical'] += 60;
    summary['Civil'] += 40;

    const total = Object.values(summary).reduce((a, b) => a + b, 0) || 1;
    return Object.keys(summary).map(d => ({
      dept: d,
      count: summary[d],
      pct: Math.round((summary[d] / total) * 100)
    }));
  }, [registrations]);

  /* ─── Search, Sorting & Filtering of Records ────────────── */
  const filteredEvents = useMemo(() => {
    return events.filter(e => {
      // Search Title, Venue, Description
      const matchesSearch =
        e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.venue.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.description.toLowerCase().includes(searchQuery.toLowerCase());

      // Category filter
      const matchesCat = !catFilter || e.category === catFilter;

      // Date Filters (Today, This Week, This Month, Completed)
      const evDate = new Date(`${e.date}T${e.time || '00:00'}`);
      const now = new Date();
      let matchesDate = true;

      if (dateFilter === 'Today') {
        const todayStr = now.toISOString().split('T')[0];
        matchesDate = e.date === todayStr;
      } else if (dateFilter === 'Week') {
        const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        const oneWeekAhead = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
        matchesDate = evDate >= oneWeekAgo && evDate <= oneWeekAhead;
      } else if (dateFilter === 'Month') {
        matchesDate = evDate.getMonth() === now.getMonth() && evDate.getFullYear() === now.getFullYear();
      } else if (dateFilter === 'Completed') {
        matchesDate = evDate.getTime() <= now.getTime();
      }

      // Calendar Selected Day filter
      const matchesCal = !selectedCalDate || e.date === selectedCalDate;

      return matchesSearch && matchesCat && matchesDate && matchesCal;
    });
  }, [events, searchQuery, catFilter, dateFilter, selectedCalDate]);

  // Sorted list
  const sortedEvents = useMemo(() => {
    const sorted = [...filteredEvents];
    sorted.sort((a, b) => {
      let valA = a[sortCol];
      let valB = b[sortCol];

      if (sortCol === 'registrations') {
        valA = (a.baseRegistrations || 0) + registrations.filter(r => r.eventId === a.id).length;
        valB = (b.baseRegistrations || 0) + registrations.filter(r => r.eventId === b.id).length;
      }

      if (typeof valA === 'string') {
        return sortDir === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
      }
      return sortDir === 'asc' ? valA - valB : valB - valA;
    });
    return sorted;
  }, [filteredEvents, sortCol, sortDir, registrations]);

  // Paginated list
  const paginatedEvents = useMemo(() => {
    const start = (page - 1) * itemsPerPage;
    return sortedEvents.slice(start, start + itemsPerPage);
  }, [sortedEvents, page]);

  const totalPages = Math.max(Math.ceil(sortedEvents.length / itemsPerPage), 1);

  const toggleSort = (col) => {
    if (sortCol === col) {
      setSortDir(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortCol(col);
      setSortDir('asc');
    }
    setPage(1);
  };

  const getEventRegistrationsCount = (eventId) => {
    const ev = events.find(e => e.id === eventId);
    if (!ev) return 0;
    return (ev.baseRegistrations || 0) + registrations.filter(r => r.eventId === eventId).length;
  };

  /* ─── Interactive Calendar Generators ────────────────────── */
  const daysInMonth = useMemo(() => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    const firstDayIndex = new Date(year, month, 1).getDay(); // 0 is Sun
    const totalDays = new Date(year, month + 1, 0).getDate();

    const days = [];
    // Blank padding cells for offset
    for (let i = 0; i < firstDayIndex; i++) {
      days.push({ blank: true });
    }
    // Days
    for (let d = 1; d <= totalDays; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const dayEvents = events.filter(e => e.date === dateStr);
      days.push({ day: d, dateStr, events: dayEvents });
    }
    return days;
  }, [calendarMonth, events]);

  const calendarMonthLabel = calendarMonth.toLocaleString('default', { month: 'long', year: 'numeric' });

  const navigateCalendar = (dir) => {
    setCalendarMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + dir, 1));
  };

  // Featured Event Card details (Hackathon challenge event 2 is featured)
  const featuredEvent = useMemo(() => {
    return events.find(e => e.id === 2) || events[0];
  }, [events]);

  const featuredEventRegCount = useMemo(() => {
    if (!featuredEvent) return 0;
    return (featuredEvent.baseRegistrations || 0) + registrations.filter(r => r.eventId === featuredEvent.id).length;
  }, [featuredEvent, registrations]);

  const featuredEventPercent = useMemo(() => {
    if (!featuredEvent) return 0;
    return Math.min(Math.round((featuredEventRegCount / featuredEvent.maxSeats) * 100), 100);
  }, [featuredEvent, featuredEventRegCount]);

  const featuredEventRegistered = useMemo(() => {
    if (!featuredEvent) return false;
    return registrations.some(r => r.eventId === featuredEvent.id && r.roll === roll);
  }, [featuredEvent, registrations, roll]);

  // Modal Detailed View Event
  const detailedEvent = useMemo(() => {
    return events.find(e => e.id === detailEventId) || null;
  }, [events, detailEventId]);

  const detailedEventRegsList = useMemo(() => {
    if (!detailedEvent) return [];
    return registrations.filter(r => r.eventId === detailedEvent.id);
  }, [detailedEvent, registrations]);

  return (
    <div className="page-shell events-shell">
      {/* Toast Notification Renderer */}
      <div className="events-toast-container">
        {toasts.map(t => (
          <div key={t.id} className={`events-toast toast-${t.type}`}>
            <span className="toast-icon">
              {t.type === 'success' ? '✓' : t.type === 'error' ? '✗' : 'ℹ'}
            </span>
            <span className="toast-msg">{t.message}</span>
          </div>
        ))}
      </div>

      <Header title="Events" />
      <div className="dashboard-layout events-layout">
        <Sidebar items={menuItems} />
        <main className="content-area events-main">

          {/* ─── Page Header with Integrated Actions ─── */}
          <div className="erp-header">
            <div className="erp-header-left">
              <div className="erp-breadcrumb">
                <span>Dashboard</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
                <span className="erp-breadcrumb-active">Events Management</span>
              </div>
              <h1 className="erp-page-title">Events <span>Management</span></h1>
              <p className="erp-page-subtitle">Manage, organize, and monitor campus events efficiently.</p>
            </div>
            
            <div className="erp-header-right">
              {/* Role Switch Switcher */}
              <div className="events-role-switch-container">
                <span className="switch-lbl">{role === 'staff' ? 'Staff View' : 'Student View'}</span>
                <label className="events-toggle-switch">
                  <input type="checkbox" checked={role === 'staff'} onChange={handleRoleToggle} />
                  <span className="events-toggle-slider" />
                </label>
              </div>

              {/* Search */}
              <div className="erp-search-box">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                <input
                  className="erp-search-input"
                  placeholder="Search events..."
                  value={searchQuery}
                  onChange={e => { setSearchQuery(e.target.value); setPage(1); }}
                />
              </div>

              {/* Category Filter */}
              <select
                className="erp-filter"
                value={catFilter}
                onChange={e => { setCatFilter(e.target.value); setPage(1); }}
              >
                <option value="">All Categories</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>

              {/* Date Filter */}
              <select
                className="erp-filter"
                value={dateFilter}
                onChange={e => { setDateFilter(e.target.value); setPage(1); }}
              >
                <option value="">All Time</option>
                <option value="Today">Today</option>
                <option value="Week">This Week</option>
                <option value="Month">This Month</option>
                <option value="Completed">Completed</option>
              </select>

              {/* CTA Create Event (Only active for Staff view) */}
              <button
                className="events-header-cta"
                onClick={() => {
                  if (role !== 'staff') {
                    addToast('Switch to Staff view mode to create events', 'info');
                    return;
                  }
                  setForm(blankForm);
                  setFormEditId(null);
                  setFormErrors({});
                  setShowFormModal(true);
                }}
              >
                <span>+</span> Create Event
              </button>
            </div>
          </div>

          {/* ─── Section 1: Statistics Overview ─── */}
          <section className="erp-stats-row">
            <div className="erp-stat" style={{ '--stat-color': '#5B0AA8', '--stat-bg': 'rgba(91,10,168,.06)' }}>
              <div className="erp-stat-head">
                <span className="erp-stat-label">Total Events</span>
                <span className="erp-stat-badge neutral">Active</span>
              </div>
              <div className="erp-stat-value">{eventStats.total}</div>
              <span className="erp-stat-meta">Seeded + User Created</span>
              <div className="erp-stat-icon">📅</div>
              <div className="erp-stat-bar">
                <div className="erp-stat-bar-fill" style={{ width: '100%' }} />
              </div>
            </div>

            <div className="erp-stat" style={{ '--stat-color': '#ea580c', '--stat-bg': 'rgba(234,88,12,.06)' }}>
              <div className="erp-stat-head">
                <span className="erp-stat-label">Upcoming</span>
                <span className="erp-stat-badge up">+12%</span>
              </div>
              <div className="erp-stat-value">{eventStats.upcoming}</div>
              <span className="erp-stat-meta">Scheduled on Campus</span>
              <div className="erp-stat-icon">⏳</div>
              <div className="erp-stat-bar">
                <div className="erp-stat-bar-fill" style={{ width: `${(eventStats.upcoming / eventStats.total) * 100}%` }} />
              </div>
            </div>

            <div className="erp-stat" style={{ '--stat-color': '#16a34a', '--stat-bg': 'rgba(22,163,74,.06)' }}>
              <div className="erp-stat-head">
                <span className="erp-stat-label">Completed</span>
                <span className="erp-stat-badge neutral">Archive</span>
              </div>
              <div className="erp-stat-value">{eventStats.completed}</div>
              <span className="erp-stat-meta">Events held successfully</span>
              <div className="erp-stat-icon">✅</div>
              <div className="erp-stat-bar">
                <div className="erp-stat-bar-fill" style={{ width: `${(eventStats.completed / eventStats.total) * 100}%` }} />
              </div>
            </div>

            <div className="erp-stat" style={{ '--stat-color': '#0891b2', '--stat-bg': 'rgba(8,145,178,.06)' }}>
              <div className="erp-stat-head">
                <span className="erp-stat-label">Registered Students</span>
                <span className="erp-stat-badge up">+35 this wk</span>
              </div>
              <div className="erp-stat-value">{eventStats.regCount}</div>
              <span className="erp-stat-meta">Total seats occupied</span>
              <div className="erp-stat-icon">👥</div>
              <div className="erp-stat-bar">
                <div className="erp-stat-bar-fill" style={{ width: '80%' }} />
              </div>
            </div>
          </section>

          {/* ─── Section 2: Featured Event Hero Card ─── */}
          {featuredEvent && (
            <section className="events-featured-hero">
              <div className="featured-hero-banner">
                <span className="featured-emoji">{featuredEvent.banner}</span>
                <div className="featured-status-label">FEATURED CAMPUS EVENT</div>
              </div>
              <div className="featured-hero-details">
                <div className="featured-header-row">
                  <span className="featured-cat-tag">{featuredEvent.category}</span>
                  {countdown.active && (
                    <div className="featured-countdown-wrapper">
                      <span className="timer-title">STARTS IN:</span>
                      <div className="timer-block">
                        <span className="timer-num">{String(countdown.d).padStart(2, '0')}</span><span className="timer-unit">d</span>
                        <span className="timer-num">{String(countdown.h).padStart(2, '0')}</span><span className="timer-unit">h</span>
                        <span className="timer-num">{String(countdown.m).padStart(2, '0')}</span><span className="timer-unit">m</span>
                        <span className="timer-num">{String(countdown.s).padStart(2, '0')}</span><span className="timer-unit">s</span>
                      </div>
                    </div>
                  )}
                </div>

                <h2 className="featured-title">{featuredEvent.title}</h2>
                <p className="featured-desc">{featuredEvent.description}</p>

                <div className="featured-metadata-grid">
                  <div className="feat-meta-item">
                    <span className="feat-meta-icon">📅</span>
                    <div>
                      <span className="feat-meta-lbl">Date & Time</span>
                      <span className="feat-meta-val">{featuredEvent.date} @ {featuredEvent.time}</span>
                    </div>
                  </div>
                  <div className="feat-meta-item">
                    <span className="feat-meta-icon">📍</span>
                    <div>
                      <span className="feat-meta-lbl">Venue</span>
                      <span className="feat-meta-val">{featuredEvent.venue}</span>
                    </div>
                  </div>
                  <div className="feat-meta-item">
                    <span className="feat-meta-icon">👔</span>
                    <div>
                      <span className="feat-meta-lbl">Organizer</span>
                      <span className="feat-meta-val">{featuredEvent.organizer}</span>
                    </div>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="featured-progress-container">
                  <div className="featured-progress-lbl">
                    <span>Registration Progress</span>
                    <strong>{featuredEventRegCount} / {featuredEvent.maxSeats} Seats Filled ({featuredEventPercent}%)</strong>
                  </div>
                  <div className="featured-progress-bar">
                    <div className="featured-progress-fill" style={{ width: `${featuredEventPercent}%` }} />
                  </div>
                </div>

                {/* Actions */}
                <div className="featured-actions">
                  {role === 'staff' ? (
                    <>
                      <button className="feat-btn feat-btn-primary" onClick={() => startEdit(featuredEvent.id)}>✏️ Edit Event Details</button>
                      <button className="feat-btn feat-btn-secondary" onClick={() => { setDetailEventId(featuredEvent.id); setShowDetailModal(true); }}>📋 View Registrations</button>
                    </>
                  ) : (
                    <button
                      className={`feat-btn ${featuredEventRegistered ? 'feat-btn-danger' : 'feat-btn-primary'}`}
                      onClick={() => handleRegister(featuredEvent.id)}
                    >
                      {featuredEventRegistered ? '✕ Deregister / Opt Out' : '🚀 Register Now'}
                    </button>
                  )}
                </div>
              </div>
            </section>
          )}

          {/* ─── Section 3: Upcoming Events Grid ─── */}
          <section className="upcoming-events-section">
            <h3 className="section-title">Upcoming <span>Campus Events</span></h3>
            <div className="upcoming-events-grid">
              {events
                .filter(e => {
                  const evDate = new Date(`${e.date}T${e.time || '00:00'}`);
                  return evDate.getTime() > Date.now() && e.id !== 2; // exclude featured Hackathon from list
                })
                .slice(0, 4)
                .map(event => {
                  const regCount = getEventRegistrationsCount(event.id);
                  const regPct = Math.min(Math.round((regCount / event.maxSeats) * 100), 100);
                  const isReg = registrations.some(r => r.eventId === event.id && r.roll === roll);
                  const isAlmostFull = regPct >= 85;

                  return (
                    <article key={event.id} className="upcoming-card">
                      <div className="upcoming-card-banner">
                        <span className="banner-emoji">{event.banner || '📅'}</span>
                        <span className="banner-cat">{event.category}</span>
                      </div>
                      <div className="upcoming-card-body">
                        <div className="upcoming-meta-row">
                          <span>📅 {event.date}</span>
                          <span>📍 {event.venue}</span>
                        </div>
                        <h4 className="upcoming-card-title">{event.title}</h4>
                        <p className="upcoming-card-desc">{event.description}</p>
                        
                        <div className="upcoming-organizer">
                          <span>Organizer: <strong>{event.organizer}</strong></span>
                        </div>

                        {/* Capacity indicator */}
                        <div className="upcoming-capacity-bar-wrap">
                          <div className="cap-label">
                            <span>{regCount} / {event.maxSeats} seats</span>
                            {isAlmostFull && <span className="cap-warning">Almost Full!</span>}
                          </div>
                          <div className="cap-bar">
                            <div className="cap-fill" style={{ width: `${regPct}%`, backgroundColor: isAlmostFull ? '#ea580c' : '#5B0AA8' }} />
                          </div>
                        </div>

                        {/* Button and details click */}
                        <div className="upcoming-card-foot">
                          <button
                            className="upcoming-detail-link"
                            onClick={() => { setDetailEventId(event.id); setShowDetailModal(true); }}
                          >
                            Details →
                          </button>

                          {role === 'staff' ? (
                            <div className="staff-actions-small">
                              <button className="small-edit-btn" onClick={() => startEdit(event.id)}>✏️</button>
                              <button className="small-del-btn" onClick={() => handleDelete(event.id)}>✕</button>
                            </div>
                          ) : (
                            <button
                              className={`upcoming-register-btn ${isReg ? 'registered' : ''}`}
                              onClick={() => handleRegister(event.id)}
                              disabled={regCount >= event.maxSeats && !isReg}
                            >
                              {isReg ? 'Registered ✓' : regCount >= event.maxSeats ? 'Full' : 'Register'}
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
            </div>
          </section>

          {/* ─── Section 4: Calendar & Categories ─── */}
          <div className="calendar-categories-row">
            {/* Interactive Calendar Panel */}
            <section className="erp-card calendar-card">
              <div className="erp-card-hdr">
                <div>
                  <h3 className="erp-card-title">📅 Interactive Event Calendar</h3>
                  <p className="erp-card-sub">Select dates to view scheduled campus events.</p>
                </div>
                <div className="calendar-nav-buttons">
                  <button className="cal-nav-btn" onClick={() => navigateCalendar(-1)}>◀</button>
                  <span className="cal-month-lbl">{calendarMonthLabel}</span>
                  <button className="cal-nav-btn" onClick={() => navigateCalendar(1)}>▶</button>
                </div>
              </div>
              <div className="erp-card-body">
                <div className="calendar-weeks-header">
                  <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
                </div>
                <div className="calendar-days-grid">
                  {daysInMonth.map((dayObj, index) => {
                    if (dayObj.blank) {
                      return <div key={`blank-${index}`} className="cal-day blank" />;
                    }

                    const isSelected = selectedCalDate === dayObj.dateStr;
                    const hasEvents = dayObj.events.length > 0;
                    
                    return (
                      <div
                        key={dayObj.dateStr}
                        className={`cal-day ${isSelected ? 'selected' : ''} ${hasEvents ? 'has-events' : ''}`}
                        onClick={() => {
                          if (isSelected) {
                            setSelectedCalDate(''); // clear date filter
                          } else {
                            setSelectedCalDate(dayObj.dateStr);
                            setPage(1);
                            addToast(`Filtering events for ${dayObj.dateStr}`, 'info');
                          }
                        }}
                      >
                        <span className="day-number">{dayObj.day}</span>
                        {hasEvents && (
                          <div className="cal-event-indicators">
                            {dayObj.events.map(ev => (
                              <span key={ev.id} className="cal-dot" title={ev.title}>
                                {ev.banner || '•'}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {selectedCalDate && (
                  <div className="calendar-filter-reset-row">
                    <span className="selected-date-indicator">Active Filter: <strong>{selectedCalDate}</strong></span>
                    <button className="reset-cal-filter-btn" onClick={() => setSelectedCalDate('')}>Reset Filter ✕</button>
                  </div>
                )}
              </div>
            </section>

            {/* Categories Summary Panel */}
            <section className="erp-card category-summary-card">
              <div className="erp-card-hdr">
                <div>
                  <h3 className="erp-card-title">📁 Event Categories Breakdown</h3>
                  <p className="erp-card-sub">Campus event metrics by vertical classification.</p>
                </div>
              </div>
              <div className="erp-card-body category-summary-body">
                {CATEGORIES.map((cat, idx) => {
                  const count = categorySummary[cat] || 0;
                  const maxCount = Math.max(...Object.values(categorySummary), 1);
                  const pct = Math.round((count / maxCount) * 100);
                  const colors = ['#5B0AA8', '#ea580c', '#16a34a', '#0891b2', '#7b2fbe'];

                  return (
                    <div key={cat} className="cat-metric-row">
                      <div className="cat-metric-labels">
                        <span className="cat-name">{cat}</span>
                        <span className="cat-count"><strong>{count}</strong> events</span>
                      </div>
                      <div className="cat-metric-bar-bg">
                        <div
                          className="cat-metric-bar-fill"
                          style={{
                            width: `${pct}%`,
                            background: `linear-gradient(90deg, ${colors[idx % colors.length]}, #a855f7)`
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* ─── Section 5: Analytics Dashboard ─── */}
          <section className="events-analytics-section">
            <h3 className="section-title">Campus Events <span>Analytics & Metrics</span></h3>
            <div className="erp-analytics-grid">
              
              {/* Participation Trend Area Chart */}
              <div className="erp-card trend-chart-card">
                <div className="erp-card-hdr">
                  <div>
                    <h4 className="erp-card-title">📈 Event Participation Trend</h4>
                    <p className="erp-card-sub">Student registration scale over the last 6 months.</p>
                  </div>
                </div>
                <div className="erp-card-body trend-chart-body">
                  {/* Custom SVG Line Chart */}
                  <div className="svg-container">
                    <svg viewBox="0 0 500 220" className="analytics-svg">
                      <defs>
                        <linearGradient id="purpleGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#5B0AA8" stopOpacity="0.3"/>
                          <stop offset="100%" stopColor="#5B0AA8" stopOpacity="0.0"/>
                        </linearGradient>
                      </defs>

                      {/* Grid Lines */}
                      <line x1="40" y1="30" x2="480" y2="30" stroke="#f1f5f9" strokeWidth="1" />
                      <line x1="40" y1="80" x2="480" y2="80" stroke="#f1f5f9" strokeWidth="1" />
                      <line x1="40" y1="130" x2="480" y2="130" stroke="#f1f5f9" strokeWidth="1" />
                      <line x1="40" y1="180" x2="480" y2="180" stroke="#cbd5e1" strokeWidth="1.5" />

                      {/* Area Path */}
                      <path
                        d="M 40 180 L 120 150 L 200 130 L 280 110 L 360 65 L 440 25 L 440 180 Z"
                        fill="url(#purpleGrad)"
                      />

                      {/* Line Path */}
                      <path
                        d="M 40 180 L 120 150 L 200 130 L 280 110 L 360 65 L 440 25"
                        fill="none"
                        stroke="#5B0AA8"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {/* Data dots */}
                      <circle cx="40" cy="180" r="5" fill="#5B0AA8" stroke="#ffffff" strokeWidth="1.5" />
                      <circle cx="120" cy="150" r="5" fill="#5B0AA8" stroke="#ffffff" strokeWidth="1.5" />
                      <circle cx="200" cy="130" r="5" fill="#5B0AA8" stroke="#ffffff" strokeWidth="1.5" />
                      <circle cx="280" cy="110" r="5" fill="#5B0AA8" stroke="#ffffff" strokeWidth="1.5" />
                      <circle cx="360" cy="65" r="5" fill="#5B0AA8" stroke="#ffffff" strokeWidth="1.5" />
                      <circle cx="440" cy="25" r="5" fill="#5B0AA8" stroke="#ffffff" strokeWidth="1.5" />

                      {/* Data Labels */}
                      <text x="40" y="172" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1e293b">240</text>
                      <text x="120" y="142" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1e293b">450</text>
                      <text x="200" y="122" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1e293b">560</text>
                      <text x="280" y="102" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1e293b">680</text>
                      <text x="360" y="57" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1e293b">1.2K</text>
                      <text x="440" y="17" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1e293b">1.9K</text>

                      {/* X-axis Labels */}
                      <text x="40" y="200" textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748b">Jan</text>
                      <text x="120" y="200" textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748b">Feb</text>
                      <text x="200" y="200" textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748b">Mar</text>
                      <text x="280" y="200" textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748b">Apr</text>
                      <text x="360" y="200" textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748b">May</text>
                      <text x="440" y="200" textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748b">Jun</text>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Department wise Participation Doughnut */}
              <div className="erp-card doughnut-chart-card">
                <div className="erp-card-hdr">
                  <div>
                    <h4 className="erp-card-title">🏢 Department-wise Participation</h4>
                    <p className="erp-card-sub">Breakdown of student registrations by department.</p>
                  </div>
                </div>
                <div className="erp-card-body doughnut-chart-body">
                  <div className="erp-doughnut-wrap">
                    {/* SVG Doughnut */}
                    <div className="svg-doughnut-container">
                      <svg width="150" height="150" className="erp-ring">
                        <circle cx="75" cy="75" r="55" fill="none" stroke="#f1f5f9" strokeWidth="18" />
                        {/* Render segments */}
                        {(() => {
                          const colors = ['#5B0AA8', '#ea580c', '#16a34a', '#0891b2', '#a855f7', '#06b6d4', '#eab308'];
                          let accumulatedPercentage = 0;
                          const R = 55;
                          const circ = 2 * Math.PI * R;

                          return deptParticipation.map((item, idx) => {
                            const dash = (item.pct / 100) * circ;
                            const gap = circ - dash;
                            const offset = (accumulatedPercentage / 100) * circ;
                            accumulatedPercentage += item.pct;

                            return (
                              <circle
                                key={item.dept}
                                cx="75"
                                cy="75"
                                r={R}
                                fill="none"
                                stroke={colors[idx % colors.length]}
                                strokeWidth="18"
                                strokeDasharray={`${dash} ${gap}`}
                                strokeDashoffset={-offset}
                                strokeLinecap="butt"
                                style={{ transition: 'stroke-dasharray 0.5s ease' }}
                              />
                            );
                          });
                        })()}
                        <text x="75" y="70" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">TOTAL</text>
                        <text x="75" y="90" textAnchor="middle" fontSize="16" fontWeight="900" fill="#1e293b">1.9K</text>
                      </svg>
                    </div>

                    {/* Legend */}
                    <div className="erp-doughnut-legend">
                      {deptParticipation.map((item, idx) => {
                        const colors = ['#5B0AA8', '#ea580c', '#16a34a', '#0891b2', '#a855f7', '#06b6d4', '#eab308'];
                        return (
                          <div key={item.dept} className="erp-legend-row">
                            <span className="erp-legend-dot" style={{ backgroundColor: colors[idx % colors.length] }} />
                            <span>{item.dept} Department</span>
                            <strong>{item.pct}%</strong>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* ─── Section 6: Recent Events Table ─── */}
          <section className="erp-card table-section-card">
            <div className="erp-tbl-bar">
              <div className="table-bar-left">
                <h3 className="erp-card-title">📋 Comprehensive Events Directory</h3>
                <p className="erp-card-sub">Browse, sort, filter, and manage all campus events.</p>
              </div>
              <div className="erp-tbl-controls">
                <div className="erp-tbl-search">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                  <input
                    placeholder="Search table..."
                    value={searchQuery}
                    onChange={e => { setSearchQuery(e.target.value); setPage(1); }}
                  />
                </div>
              </div>
            </div>

            <div className="erp-tbl-wrap">
              <table className="erp-table">
                <thead>
                  <tr>
                    <th onClick={() => toggleSort('title')}>Event Name {sortCol === 'title' ? (sortDir === 'asc' ? '↑' : '↓') : '⇅'}</th>
                    <th onClick={() => toggleSort('category')}>Category {sortCol === 'category' ? (sortDir === 'asc' ? '↑' : '↓') : '⇅'}</th>
                    <th onClick={() => toggleSort('date')}>Date {sortCol === 'date' ? (sortDir === 'asc' ? '↑' : '↓') : '⇅'}</th>
                    <th onClick={() => toggleSort('venue')}>Venue {sortCol === 'venue' ? (sortDir === 'asc' ? '↑' : '↓') : '⇅'}</th>
                    <th onClick={() => toggleSort('registrations')}>Registrations {sortCol === 'registrations' ? (sortDir === 'asc' ? '↑' : '↓') : '⇅'}</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedEvents.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="erp-text-center erp-text-muted" style={{ padding: '40px 0' }}>
                        No events found matching your search filters.
                      </td>
                    </tr>
                  ) : (
                    paginatedEvents.map(event => {
                      const regCount = getEventRegistrationsCount(event.id);
                      const isCompleted = new Date(`${event.date}T${event.time || '00:00'}`).getTime() <= Date.now();
                      const statusVal = isCompleted ? 'Completed' : (regCount >= event.maxSeats ? 'Full' : 'Open');
                      
                      const badgeClass = isCompleted
                        ? 'badge-completed'
                        : (regCount >= event.maxSeats ? 'badge-full' : 'badge-open');

                      const isStudentReg = registrations.some(r => r.eventId === event.id && r.roll === roll);

                      return (
                        <tr key={event.id}>
                          <td>
                            <div className="erp-cell-avatar">
                              <span className="table-row-banner">{event.banner || '📅'}</span>
                              <div>
                                <span className="erp-cell-name">{event.title}</span>
                                <div className="erp-cell-sub">By {event.organizer}</div>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span className="erp-chip">{event.category}</span>
                          </td>
                          <td>
                            <span className="table-date-text">{event.date}</span>
                            <div className="table-time-text">{event.time}</div>
                          </td>
                          <td>{event.venue}</td>
                          <td>
                            <div className="erp-mini-col">
                              <div className="erp-mini-val">
                                <strong>{regCount}</strong> <span className="erp-mini-max">/ {event.maxSeats}</span>
                              </div>
                              <div className="erp-mini-bar">
                                <div
                                  className="erp-mini-fill c-purple"
                                  style={{ width: `${Math.min((regCount / event.maxSeats) * 100, 100)}%` }}
                                />
                              </div>
                            </div>
                          </td>
                          <td>
                            <span className={`table-status-badge ${badgeClass}`}>
                              {statusVal}
                            </span>
                          </td>
                          <td>
                            <div className="erp-row-actions">
                              <button
                                className="erp-row-btn edit"
                                onClick={() => { setDetailEventId(event.id); setShowDetailModal(true); }}
                              >
                                View
                              </button>
                              
                              {role === 'staff' ? (
                                <>
                                  <button
                                    className="erp-row-btn edit"
                                    onClick={() => startEdit(event.id)}
                                  >
                                    Edit
                                  </button>
                                  <button
                                    className="erp-row-btn del"
                                    onClick={() => handleDelete(event.id)}
                                  >
                                    Delete
                                  </button>
                                </>
                              ) : (
                                !isCompleted && (
                                  <button
                                    className={`erp-row-btn ${isStudentReg ? 'del' : 'edit'}`}
                                    onClick={() => handleRegister(event.id)}
                                  >
                                    {isStudentReg ? 'Leave' : 'Join'}
                                  </button>
                                )
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            <div className="erp-pagination">
              <span className="erp-pg-info">
                Showing page <strong>{page}</strong> of <strong>{totalPages}</strong> ({sortedEvents.length} events matching)
              </span>
              <div className="erp-pg-btns">
                <button
                  className="erp-pg-btn"
                  disabled={page === 1}
                  onClick={() => setPage(prev => Math.max(prev - 1, 1))}
                >
                  ◀ Prev
                </button>
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    className={`erp-pg-btn ${page === i + 1 ? 'active' : ''}`}
                    onClick={() => setPage(i + 1)}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  className="erp-pg-btn"
                  disabled={page === totalPages}
                  onClick={() => setPage(prev => Math.min(prev + 1, totalPages))}
                >
                  Next ▶
                </button>
              </div>
            </div>
          </section>

          {/* ─── Section 7: Announcements & Quick Actions ─── */}
          <div className="announcements-actions-row">
            {/* Announcements Panel */}
            <section className="erp-card announcements-card">
              <div className="erp-card-hdr">
                <div>
                  <h3 className="erp-card-title">📢 Notice Board & Reminders</h3>
                  <p className="erp-card-sub">Recent updates and broadcasting notices.</p>
                </div>
              </div>
              <div className="erp-card-body announcements-body">
                {announcements.length === 0 ? (
                  <p className="erp-text-muted erp-text-center">No announcements recorded.</p>
                ) : (
                  announcements.map(ann => (
                    <div key={ann.id} className={`announcement-item type-${ann.type}`}>
                      <div className="ann-badge-row">
                        <span className={`ann-type-pill ${ann.type}`}>{ann.type.toUpperCase()}</span>
                        <span className="ann-date">{ann.date}</span>
                      </div>
                      <p className="ann-text">{ann.text}</p>
                    </div>
                  ))
                )}
              </div>
            </section>

            {/* Quick Actions Panel */}
            <section className="erp-card quick-actions-card">
              <div className="erp-card-hdr">
                <div>
                  <h3 className="erp-card-title">⚡ Quick Admin Actions</h3>
                  <p className="erp-card-sub">Workflow shortcut dashboard operations.</p>
                </div>
              </div>
              <div className="erp-card-body quick-actions-body">
                <button
                  className="quick-action-btn"
                  onClick={() => {
                    if (role !== 'staff') {
                      addToast('Switch to Staff view mode to perform this action', 'info');
                      return;
                    }
                    setForm(blankForm);
                    setFormEditId(null);
                    setFormErrors({});
                    setShowFormModal(true);
                  }}
                >
                  <span className="qa-icon">➕</span>
                  <div className="qa-text">
                    <span className="qa-title">Create Campus Event</span>
                    <span className="qa-subtitle">Schedule a new student program</span>
                  </div>
                </button>

                <button
                  className="quick-action-btn"
                  onClick={() => {
                    if (role !== 'staff') {
                      addToast('Switch to Staff view mode to perform this action', 'info');
                      return;
                    }
                    setShowRegsModal(true);
                  }}
                >
                  <span className="qa-icon">📋</span>
                  <div className="qa-text">
                    <span className="qa-title">Manage Registrations</span>
                    <span className="qa-subtitle">Audit total student rosters</span>
                  </div>
                </button>

                <button
                  className="quick-action-btn"
                  onClick={triggerMockDownload}
                >
                  <span className="qa-icon">📥</span>
                  <div className="qa-text">
                    <span className="qa-title">Download Reports</span>
                    <span className="qa-subtitle">Export event registry statistics</span>
                  </div>
                </button>

                <button
                  className="quick-action-btn"
                  onClick={() => {
                    if (role !== 'staff') {
                      addToast('Switch to Staff view mode to perform this action', 'info');
                      return;
                    }
                    setBroadcastText('');
                    setBroadcastType('info');
                    setShowAnnounceModal(true);
                  }}
                >
                  <span className="qa-icon">💬</span>
                  <div className="qa-text">
                    <span className="qa-title">Send Broadcast Alert</span>
                    <span className="qa-subtitle">Distribute urgent campus warning</span>
                  </div>
                </button>
              </div>
            </section>
          </div>
        </main>
      </div>

      {/* ─── MODAL 1: Create / Edit Event Form Modal ─── */}
      {showFormModal && (
        <div className="events-modal-overlay">
          <div className="events-modal-content card">
            <div className="modal-header">
              <h3>{formEditId ? '✏️ Modify Campus Event' : '➕ Create New Campus Event'}</h3>
              <button className="modal-close-btn" onClick={() => setShowFormModal(false)}>✕</button>
            </div>
            <form onSubmit={handleFormSubmit} className="modal-form-body erp-form">
              <div className="erp-form-grid">
                <div className="erp-field">
                  <label className="erp-label">Event Title <span className="erp-req">*</span></label>
                  <div className="erp-input-wrap">
                    <input
                      className={`erp-control no-icon ${formErrors.title ? 'erp-control-error' : ''}`}
                      placeholder="e.g. Robotics Exhibition 2026"
                      value={form.title}
                      onChange={e => setForm({ ...form, title: e.target.value })}
                    />
                  </div>
                  {formErrors.title && <span className="erp-error-msg">{formErrors.title}</span>}
                </div>

                <div className="erp-field">
                  <label className="erp-label">Category <span className="erp-req">*</span></label>
                  <select
                    className="erp-control no-icon"
                    value={form.category}
                    onChange={e => setForm({ ...form, category: e.target.value })}
                  >
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div className="erp-form-grid-3">
                <div className="erp-field">
                  <label className="erp-label">Scheduled Date <span className="erp-req">*</span></label>
                  <input
                    type="date"
                    className={`erp-control no-icon ${formErrors.date ? 'erp-control-error' : ''}`}
                    value={form.date}
                    onChange={e => setForm({ ...form, date: e.target.value })}
                  />
                  {formErrors.date && <span className="erp-error-msg">{formErrors.date}</span>}
                </div>

                <div className="erp-field">
                  <label className="erp-label">Start Time <span className="erp-req">*</span></label>
                  <input
                    type="time"
                    className={`erp-control no-icon ${formErrors.time ? 'erp-control-error' : ''}`}
                    value={form.time}
                    onChange={e => setForm({ ...form, time: e.target.value })}
                  />
                  {formErrors.time && <span className="erp-error-msg">{formErrors.time}</span>}
                </div>

                <div className="erp-field">
                  <label className="erp-label">Emoji Icon / Banner <span className="erp-req">*</span></label>
                  <select
                    className="erp-control no-icon"
                    value={form.banner}
                    onChange={e => setForm({ ...form, banner: e.target.value })}
                  >
                    {EMOJI_OPTIONS.map(em => <option key={em} value={em}>{em} Emoji Icon</option>)}
                  </select>
                </div>
              </div>

              <div className="erp-form-grid">
                <div className="erp-field">
                  <label className="erp-label">Venue Location <span className="erp-req">*</span></label>
                  <input
                    className={`erp-control no-icon ${formErrors.venue ? 'erp-control-error' : ''}`}
                    placeholder="e.g. Lab 4 or Auditorium"
                    value={form.venue}
                    onChange={e => setForm({ ...form, venue: e.target.value })}
                  />
                  {formErrors.venue && <span className="erp-error-msg">{formErrors.venue}</span>}
                </div>

                <div className="erp-field">
                  <label className="erp-label">Organizer Department <span className="erp-req">*</span></label>
                  <input
                    className={`erp-control no-icon ${formErrors.organizer ? 'erp-control-error' : ''}`}
                    placeholder="e.g. CSE Department"
                    value={form.organizer}
                    onChange={e => setForm({ ...form, organizer: e.target.value })}
                  />
                  {formErrors.organizer && <span className="erp-error-msg">{formErrors.organizer}</span>}
                </div>
              </div>

              <div className="erp-form-grid">
                <div className="erp-field">
                  <label className="erp-label">Maximum Cap Seats <span className="erp-req">*</span></label>
                  <input
                    type="number"
                    className={`erp-control no-icon ${formErrors.maxSeats ? 'erp-control-error' : ''}`}
                    value={form.maxSeats}
                    onChange={e => setForm({ ...form, maxSeats: Number(e.target.value) })}
                  />
                  {formErrors.maxSeats && <span className="erp-error-msg">{formErrors.maxSeats}</span>}
                </div>
              </div>

              <div className="erp-field erp-field-full">
                <label className="erp-label">Event Description <span className="erp-req">*</span></label>
                <textarea
                  className={`erp-control no-icon ${formErrors.description ? 'erp-control-error' : ''}`}
                  rows="3"
                  placeholder="Outline topics, eligibility, speakers, rewards, and program milestones..."
                  value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                />
                {formErrors.description && <span className="erp-error-msg">{formErrors.description}</span>}
              </div>

              <div className="erp-btn-row">
                <button type="button" className="erp-btn erp-btn-ghost" onClick={() => setShowFormModal(false)}>Cancel</button>
                <button type="submit" className="erp-btn erp-btn-primary">Save Event Parameters</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─── MODAL 2: View Event Details & Registry Modal ─── */}
      {showDetailModal && detailedEvent && (
        <div className="events-modal-overlay">
          <div className="events-modal-content detail-modal card">
            <div className="modal-header">
              <span className="det-title-banner">{detailedEvent.banner || '📅'}</span>
              <div className="det-title-headings">
                <h3>{detailedEvent.title}</h3>
                <span className="erp-chip">{detailedEvent.category}</span>
              </div>
              <button className="modal-close-btn" onClick={() => setShowDetailModal(false)}>✕</button>
            </div>
            
            <div className="modal-detail-body">
              <p className="detail-para-desc">{detailedEvent.description}</p>
              
              <div className="detail-meta-horizontal">
                <div>
                  <strong>📍 Location Venue</strong>
                  <span>{detailedEvent.venue}</span>
                </div>
                <div>
                  <strong>📅 Event Date</strong>
                  <span>{detailedEvent.date} @ {detailedEvent.time}</span>
                </div>
                <div>
                  <strong>👔 Host Organizer</strong>
                  <span>{detailedEvent.organizer}</span>
                </div>
                <div>
                  <strong>👥 Total Registrations</strong>
                  <span>{getEventRegistrationsCount(detailedEvent.id)} / {detailedEvent.maxSeats} seats</span>
                </div>
              </div>

              {/* Roster list (Only visible for Admin View) */}
              <div className="detail-registrations-ruster">
                <h4 className="detail-subheading"> Roster Registration list (Students Log)</h4>
                {detailedEventRegsList.length === 0 ? (
                  <p className="erp-text-muted erp-text-center">No student has registered dynamically in this session yet.</p>
                ) : (
                  <div className="roster-table-wrapper">
                    <table className="roster-table">
                      <thead>
                        <tr>
                          <th>Student Name</th>
                          <th>Roll Number</th>
                          <th>Department</th>
                          <th>Registered Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {detailedEventRegsList.map(r => (
                          <tr key={r.id}>
                            <td><strong>{r.name}</strong></td>
                            <td><span className="erp-code">{r.roll}</span></td>
                            <td>{r.dept}</td>
                            <td>{r.date}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div className="modal-action-row-footer">
                {role === 'staff' ? (
                  <>
                    <button className="erp-btn erp-btn-ghost" onClick={() => { setShowDetailModal(false); startEdit(detailedEvent.id); }}>✏️ Edit Event</button>
                    <button className="erp-btn erp-btn-ghost" onClick={() => { if(window.confirm('Delete event?')) { handleDelete(detailedEvent.id); setShowDetailModal(false); } }} style={{ color: 'var(--red)', borderColor: 'var(--red)' }}>✕ Delete</button>
                  </>
                ) : (
                  <button
                    className={`erp-btn ${registrations.some(r => r.eventId === detailedEvent.id && r.roll === roll) ? 'erp-btn-ghost' : 'erp-btn-primary'}`}
                    onClick={() => { handleRegister(detailedEvent.id); }}
                  >
                    {registrations.some(r => r.eventId === detailedEvent.id && r.roll === roll) ? '✕ Cancel My Registry' : '✓ Register For Event'}
                  </button>
                )}
                <button className="erp-btn erp-btn-primary" onClick={() => setShowDetailModal(false)}>Close Window</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── MODAL 3: Broadcast notification Modal ─── */}
      {showAnnounceModal && (
        <div className="events-modal-overlay">
          <div className="events-modal-content card" style={{ maxWidth: '480px' }}>
            <div className="modal-header">
              <h3>💬 Send Broadcast Notification Alert</h3>
              <button className="modal-close-btn" onClick={() => setShowAnnounceModal(false)}>✕</button>
            </div>
            <form onSubmit={handleBroadcast} className="modal-form-body erp-form">
              <div className="erp-field">
                <label className="erp-label">Notification Importance Level</label>
                <select
                  className="erp-control no-icon"
                  value={broadcastType}
                  onChange={e => setBroadcastType(e.target.value)}
                >
                  <option value="info">Information (Blue)</option>
                  <option value="urgent">Urgent Alert (Red)</option>
                  <option value="reminder">Reminder Alert (Orange)</option>
                </select>
              </div>

              <div className="erp-field">
                <label className="erp-label">Notification Announcement Message</label>
                <textarea
                  className="erp-control no-icon"
                  rows="4"
                  placeholder="Type important notice parameters to broadcast..."
                  value={broadcastText}
                  onChange={e => setBroadcastText(e.target.value)}
                  required
                />
              </div>

              <div className="erp-btn-row">
                <button type="button" className="erp-btn erp-btn-ghost" onClick={() => setShowAnnounceModal(false)}>Dismiss</button>
                <button type="submit" className="erp-btn erp-btn-primary">Broadcast Message</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ─── MODAL 4: Manage Registrations Log Modal ─── */}
      {showRegsModal && (
        <div className="events-modal-overlay">
          <div className="events-modal-content card" style={{ maxWidth: '800px', width: '100%' }}>
            <div className="modal-header">
              <h3>📋 Global Student Event Registrations</h3>
              <button className="modal-close-btn" onClick={() => setShowRegsModal(false)}>✕</button>
            </div>
            <div className="modal-detail-body" style={{ maxHeight: '500px', overflowY: 'auto' }}>
              <table className="roster-table" style={{ width: '100%' }}>
                <thead>
                  <tr>
                    <th>Event Name</th>
                    <th>Student Name</th>
                    <th>Roll Number</th>
                    <th>Dept</th>
                    <th>Reg Date</th>
                  </tr>
                </thead>
                <tbody>
                  {registrations.map(r => {
                    const ev = events.find(e => e.id === r.eventId);
                    return (
                      <tr key={r.id}>
                        <td><strong>{ev ? ev.title : 'Deleted Event'}</strong></td>
                        <td>{r.name}</td>
                        <td><span className="erp-code">{r.roll}</span></td>
                        <td>{r.dept}</td>
                        <td>{r.date}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              
              <div className="modal-action-row-footer" style={{ marginTop: '24px' }}>
                <button className="erp-btn erp-btn-primary" onClick={() => setShowRegsModal(false)}>Close Registry</button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
