import { useMemo, useEffect, useState, useRef } from 'react';
import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import './Marks.css';
import { getStorage, setStorage } from '../../utils/storage';

/* ─── helpers ─────────────────────────────────────────── */
function gradeFromTotal(total, max = 100) {
  const p = (total / max) * 100;
  if (p >= 90) return 'A+';
  if (p >= 80) return 'A';
  if (p >= 70) return 'B+';
  if (p >= 60) return 'B';
  if (p >= 50) return 'C';
  return 'F';
}

const GRADE_COLOR = { 'A+': 'grade-aplus', A: 'grade-a', 'B+': 'grade-bplus', B: 'grade-b', C: 'grade-c', F: 'grade-f' };

const SUBJECT_LIST = [
  'Mathematics', 'Data Structures', 'Database Systems',
  'Operating Systems', 'Computer Networks', 'Digital Electronics',
  'Compiler Design', 'Artificial Intelligence', 'Machine Learning',
  'Web Technologies', 'Software Engineering', 'Computer Architecture',
];

const SEMESTER_LIST = ['Semester 1','Semester 2','Semester 3','Semester 4','Semester 5','Semester 6','Semester 7','Semester 8'];

const SEED_DATA = [
  { id: 1, subject: 'Mathematics',       internal: 38, external: 55, semester: 'Semester 3', year: '2025–2026' },
  { id: 2, subject: 'Data Structures',   internal: 35, external: 52, semester: 'Semester 3', year: '2025–2026' },
  { id: 3, subject: 'Database Systems',  internal: 36, external: 50, semester: 'Semester 3', year: '2025–2026' },
  { id: 4, subject: 'Operating Systems', internal: 32, external: 48, semester: 'Semester 3', year: '2025–2026' },
  { id: 5, subject: 'Computer Networks', internal: 34, external: 51, semester: 'Semester 3', year: '2025–2026' },
];

const ITEMS_PER_PAGE = 5;

/* ─── Doughnut chart (pure CSS / SVG) ─────────────────── */
function DoughnutChart({ data }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  const colors = ['#16a34a','#5B0AA8','#ea580c','#ca8a04','#dc2626'];
  let offset = 0;
  const R = 56, C = 2 * Math.PI * R;
  return (
    <div className="doughnut-wrap">
      <svg viewBox="0 0 144 144" width="144" height="144">
        <circle cx="72" cy="72" r={R} fill="none" stroke="#f1f5f9" strokeWidth="20"/>
        {data.map((d, i) => {
          const dash = (d.value / total) * C;
          const gap  = C - dash;
          const el = (
            <circle
              key={d.label}
              cx="72" cy="72" r={R}
              fill="none"
              stroke={colors[i % colors.length]}
              strokeWidth="20"
              strokeDasharray={`${dash} ${gap}`}
              strokeDashoffset={-offset}
              strokeLinecap="butt"
            />
          );
          offset += dash;
          return el;
        })}
        <text x="72" y="68" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1e293b">{total}</text>
        <text x="72" y="84" textAnchor="middle" fontSize="9" fill="#64748b">Subjects</text>
      </svg>
      <div className="doughnut-legend">
        {data.map((d, i) => (
          <div key={d.label} className="legend-item">
            <span className="legend-dot" style={{ background: colors[i % colors.length] }}/>
            <span>{d.label}</span>
            <strong>{d.value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Bar chart (pure CSS) ────────────────────────────── */
function BarChart({ subjects }) {
  const maxTotal = Math.max(...subjects.map(s => s.internal + s.external), 1);
  return (
    <div className="bar-chart">
      {subjects.map(s => {
        const tot = s.internal + s.external;
        const pct = (tot / 100) * 100;
        const iPct = (s.internal / 40) * 100;
        return (
          <div key={s.id} className="bar-row">
            <span className="bar-label">{s.subject.length > 14 ? s.subject.slice(0,13)+'…' : s.subject}</span>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${pct}%` }}>
                <div className="bar-internal" style={{ width: `${iPct}%` }}/>
              </div>
            </div>
            <span className="bar-value">{tot}</span>
          </div>
        );
      })}
      <div className="bar-legend">
        <span><span className="bl-dot internal"/>Internal</span>
        <span><span className="bl-dot external"/>External</span>
      </div>
    </div>
  );
}

/* ─── Main Component ──────────────────────────────────── */
export default function Marks() {
  const roll = sessionStorage.getItem('studentRoll') || '2025CS001';

  /* load / seed */
  const [subjects, setSubjects] = useState(() => {
    const all = getStorage('marks', []);
    const mine = all.filter(m => m.roll === roll);
    if (mine.length === 0) {
      const seeded = SEED_DATA.map(d => ({ ...d, roll }));
      const others = all.filter(m => m.roll !== roll);
      setStorage('marks', [...others, ...seeded]);
      return seeded;
    }
    return mine;
  });

  /* persist */
  useEffect(() => {
    const all = getStorage('marks', []);
    const others = all.filter(m => m.roll !== roll);
    setStorage('marks', [...others, ...subjects]);
  }, [subjects, roll]);

  /* form */
  const [form, setForm] = useState({
    subject: '', internal: '', external: '',
    semester: 'Semester 3', year: '2025–2026',
  });
  const [formErrors, setFormErrors] = useState({});
  const [editId, setEditId] = useState(null);
  const formRef = useRef(null);

  /* table controls */
  const [search, setSearch]       = useState('');
  const [semFilter, setSemFilter] = useState('');
  const [yearFilter, setYearFilter] = useState('');
  const [sortCol, setSortCol]     = useState('subject');
  const [sortDir, setSortDir]     = useState('asc');
  const [page, setPage]           = useState(1);

  /* header filters */
  const [hdrSearch, setHdrSearch] = useState('');
  const [hdrSem, setHdrSem]       = useState('');
  const [hdrYear, setHdrYear]     = useState('');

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

  /* ── stats ── */
  const stats = useMemo(() => {
    if (!subjects.length) return { total: 0, avg: '0.0', pct: '0.0', grade: '–' };
    const total = subjects.reduce((s, x) => s + x.internal + x.external, 0);
    const avg   = (total / subjects.length).toFixed(1);
    const pct   = ((total / (subjects.length * 100)) * 100).toFixed(1);
    return { total, avg, pct, grade: gradeFromTotal(Number(pct), 100) };
  }, [subjects]);

  /* ── filtered/sorted/paginated ── */
  const processed = useMemo(() => {
    let arr = [...subjects];
    const s = (search || hdrSearch).toLowerCase();
    if (s) arr = arr.filter(x => x.subject.toLowerCase().includes(s));
    const sem = semFilter || hdrSem;
    if (sem) arr = arr.filter(x => x.semester === sem);
    const yr = yearFilter || hdrYear;
    if (yr) arr = arr.filter(x => x.year === yr);

    arr.sort((a, b) => {
      let av = a[sortCol] ?? '', bv = b[sortCol] ?? '';
      if (sortCol === 'total') { av = a.internal + a.external; bv = b.internal + b.external; }
      if (sortCol === 'grade') { av = gradeFromTotal(a.internal+a.external,100); bv = gradeFromTotal(b.internal+b.external,100); }
      if (av < bv) return sortDir === 'asc' ? -1 : 1;
      if (av > bv) return sortDir === 'asc' ? 1  : -1;
      return 0;
    });
    return arr;
  }, [subjects, search, hdrSearch, semFilter, hdrSem, yearFilter, hdrYear, sortCol, sortDir]);

  const totalPages = Math.ceil(processed.length / ITEMS_PER_PAGE);
  const paginated  = processed.slice((page-1)*ITEMS_PER_PAGE, page*ITEMS_PER_PAGE);

  function toggleSort(col) {
    if (sortCol === col) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortCol(col); setSortDir('asc'); }
  }

  /* ── grade distribution for doughnut ── */
  const gradeDistribution = useMemo(() => {
    const counts = { 'A+':0, A:0, 'B+':0, B:0, C:0 };
    subjects.forEach(s => { const g = gradeFromTotal(s.internal+s.external,100); if (counts[g]!==undefined) counts[g]++; });
    return Object.entries(counts).filter(([,v])=>v>0).map(([label,value])=>({ label, value }));
  }, [subjects]);

  const topSubject = useMemo(() =>
    subjects.reduce((best, s) => (s.internal+s.external > (best?.internal||0)+(best?.external||0)) ? s : best, subjects[0]),
  [subjects]);

  const lowestSubject = useMemo(() => {
    if (!subjects.length) return null;
    return subjects.reduce((worst, s) => (s.internal+s.external < (worst?.internal||100)+(worst?.external||100)) ? s : worst, subjects[0]);
  }, [subjects]);

  const passPercentage = useMemo(() => {
    if (!subjects.length) return 0;
    const passes = subjects.filter(s => (s.internal + s.external) >= 50).length;
    return Math.round((passes / subjects.length) * 100);
  }, [subjects]);


  /* ── form helpers ── */
  function setF(key, val) { setForm(f => ({ ...f, [key]: val })); }
  const autoTotal = (Number(form.internal||0) + Number(form.external||0));

  function validateForm() {
    const e = {};
    if (!form.subject) e.subject = 'Subject is required';
    if (form.internal === '' || form.internal < 0 || form.internal > 40)
      e.internal = 'Internal marks must be 0–40';
    if (form.external === '' || form.external < 0 || form.external > 60)
      e.external = 'External marks must be 0–60';
    setFormErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validateForm()) return;
    const rec = {
      id: editId ?? Date.now(),
      roll,
      subject:  form.subject,
      internal: Number(form.internal),
      external: Number(form.external),
      semester: form.semester,
      year:     form.year,
    };
    if (editId) {
      setSubjects(arr => arr.map(s => s.id === editId ? rec : s));
      setEditId(null);
    } else {
      setSubjects(arr => [...arr, rec]);
    }
    clearForm();
  }

  function clearForm() {
    setForm({ subject:'', internal:'', external:'', semester:'Semester 3', year:'2025–2026' });
    setFormErrors({});
    setEditId(null);
  }

  function startEdit(s) {
    setEditId(s.id);
    setForm({ subject: s.subject, internal: s.internal, external: s.external, semester: s.semester||'Semester 3', year: s.year||'2025–2026' });
    setFormErrors({});
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function deleteSubject(id) {
    if (!window.confirm('Delete this subject record?')) return;
    setSubjects(arr => arr.filter(s => s.id !== id));
    if (editId === id) clearForm();
  }

  /* ── sort icon ── */
  function SortIcon({ col }) {
    if (sortCol !== col) return <span className="sort-icon neutral">⇅</span>;
    return <span className="sort-icon active">{sortDir==='asc'?'↑':'↓'}</span>;
  }

  return (
    <div className="page-shell marks-shell">
      <Header title="Marks" />
      <div className="dashboard-layout marks-layout">
        <Sidebar items={menuItems} />
        <main className="content-area marks-main">

          {/* ── Page Header ── */}
          <div className="marks-page-header">
            <div className="mph-left">
              <h1 className="mph-title">Subject Marks Management</h1>
              <p className="mph-subtitle">Manage and monitor student academic performance.</p>
            </div>
            <div className="mph-filters">
              <div className="hdr-search-wrap">
                <svg className="hdr-search-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                <input className="hdr-input" placeholder="Search subjects…" value={hdrSearch} onChange={e=>{setHdrSearch(e.target.value);setPage(1);}}/>
              </div>
              <select className="hdr-select" value={hdrSem} onChange={e=>{setHdrSem(e.target.value);setPage(1);}}>
                <option value="">All Semesters</option>
                {SEMESTER_LIST.map(s=><option key={s}>{s}</option>)}
              </select>
              <select className="hdr-select" value={hdrYear} onChange={e=>{setHdrYear(e.target.value);setPage(1);}}>
                <option value="">All Years</option>
                <option>2024–2025</option>
                <option>2025–2026</option>
                <option>2026–2027</option>
              </select>
            </div>
          </div>

          {/* ── Stats Cards ── */}
          <div className="stats-grid">
            {[
              { label:'Total Marks',   value: stats.total, icon:'📊', accent:'#5B0AA8', sub:'Sum of all subjects' },
              { label:'Average Score', value: stats.avg,   icon:'📈', accent:'#0891b2', sub:'Per subject average' },
              { label:'Percentage',    value:`${stats.pct}%`, icon:'🎯', accent:'#16a34a', sub:'Overall percentage' },
              { label:'Overall Grade', value: stats.grade, icon:'🏆', accent:'#ea580c', sub:'Academic standing' },
            ].map(c => (
              <div key={c.label} className="stat-card" style={{'--accent': c.accent}}>
                <div className="stat-icon-wrap">{c.icon}</div>
                <div className="stat-body">
                  <span className="stat-label">{c.label}</span>
                  <span className="stat-value">{c.value}</span>
                  <span className="stat-sub">{c.sub}</span>
                </div>
                <div className="stat-bar-bg"><div className="stat-bar-fill"/></div>
              </div>
            ))}
          </div>

          {/* ── Form + Quick Analytics (side-by-side) ── */}
          <div className="form-analytics-row">
            {/* Form */}
            <section className="erp-card form-card" ref={formRef}>
              <div className="card-head">
                <div>
                  <h2 className="card-title">{editId ? '✏️ Edit Subject Marks' : '➕ Add Subject Marks'}</h2>
                  <p className="card-subtitle">Enter and manage student subject marks.</p>
                </div>
              </div>

              <form className="marks-form" onSubmit={handleSubmit} noValidate>
                <div className="mf-row">
                  <div className="mf-group">
                    <label>Subject Name <span className="req">*</span></label>
                    <div className="mf-input-wrap">
                      <svg className="mf-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
                      <select className={`mf-control${formErrors.subject?' mf-error':''}`} value={form.subject} onChange={e=>setF('subject',e.target.value)}>
                        <option value="">Select subject…</option>
                        {SUBJECT_LIST.map(s=><option key={s}>{s}</option>)}
                      </select>
                    </div>
                    {formErrors.subject && <span className="mf-err-msg">{formErrors.subject}</span>}
                  </div>
                </div>

                <div className="mf-row">
                  <div className="mf-group">
                    <label>Internal Marks <span className="req">*</span><span className="range-hint">(0–40)</span></label>
                    <div className="mf-input-wrap">
                      <svg className="mf-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                      <input className={`mf-control${formErrors.internal?' mf-error':''}`} type="number" min="0" max="40" placeholder="0 – 40" value={form.internal} onChange={e=>setF('internal',e.target.value)}/>
                    </div>
                    {formErrors.internal && <span className="mf-err-msg">{formErrors.internal}</span>}
                  </div>
                  <div className="mf-group">
                    <label>External Marks <span className="req">*</span><span className="range-hint">(0–60)</span></label>
                    <div className="mf-input-wrap">
                      <svg className="mf-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                      <input className={`mf-control${formErrors.external?' mf-error':''}`} type="number" min="0" max="60" placeholder="0 – 60" value={form.external} onChange={e=>setF('external',e.target.value)}/>
                    </div>
                    {formErrors.external && <span className="mf-err-msg">{formErrors.external}</span>}
                  </div>
                </div>

                {/* Auto-calc total */}
                <div className="auto-total-row">
                  <span className="at-label">Total Marks (auto-calculated)</span>
                  <div className="at-value-wrap">
                    <span className="at-value">{autoTotal}</span>
                    <span className={`at-grade ${GRADE_COLOR[gradeFromTotal(autoTotal,100)]||''}`}>
                      {gradeFromTotal(autoTotal, 100)}
                    </span>
                  </div>
                  <div className="at-bar-track"><div className="at-bar-fill" style={{width:`${Math.min(autoTotal,100)}%`}}/></div>
                </div>

                <div className="mf-row">
                  <div className="mf-group">
                    <label>Semester</label>
                    <div className="mf-input-wrap">
                      <svg className="mf-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                      <select className="mf-control" value={form.semester} onChange={e=>setF('semester',e.target.value)}>
                        {SEMESTER_LIST.map(s=><option key={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="mf-group">
                    <label>Academic Year</label>
                    <div className="mf-input-wrap">
                      <svg className="mf-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                      <select className="mf-control" value={form.year} onChange={e=>setF('year',e.target.value)}>
                        <option>2024–2025</option>
                        <option>2025–2026</option>
                        <option>2026–2027</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="mf-btns">
                  <button type="submit" className="btn-primary-erp">
                    {editId
                      ? <><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v13a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg> Update Subject</>
                      : <><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> Add Subject</>
                    }
                  </button>
                  <button type="button" className="btn-outline-erp" onClick={clearForm}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.85"/></svg>
                    Clear Form
                  </button>
                </div>
              </form>
            </section>

            {/* Performance Analytics Card */}
            <div className="erp-card analytics-summary-card">
              <div className="card-head">
                <div>
                  <h2 className="card-title">📊 Performance Analytics</h2>
                  <p className="card-subtitle">Real-time academic insights & metrics</p>
                </div>
              </div>

              <div className="analytics-metrics-grid">
                {topSubject && (
                  <div className="metric-box top-subject-box">
                    <span className="metric-icon">🥇</span>
                    <div className="metric-details">
                      <span className="metric-lbl">Top Subject</span>
                      <span className="metric-name">{topSubject.subject}</span>
                      <strong className="metric-val">{topSubject.internal + topSubject.external} <span className="val-max">/100</span></strong>
                    </div>
                  </div>
                )}

                {lowestSubject && (
                  <div className="metric-box lowest-subject-box">
                    <span className="metric-icon">⚠️</span>
                    <div className="metric-details">
                      <span className="metric-lbl">Lowest Subject</span>
                      <span className="metric-name">{lowestSubject.subject}</span>
                      <strong className="metric-val">{lowestSubject.internal + lowestSubject.external} <span className="val-max">/100</span></strong>
                    </div>
                  </div>
                )}

                <div className="metric-box pass-rate-box">
                  <span className="metric-icon">🎯</span>
                  <div className="metric-details">
                    <span className="metric-lbl">Pass Percentage</span>
                    <strong className="metric-val">{passPercentage}%</strong>
                    <div className="metric-progress-mini">
                      <div className="mp-fill" style={{ width: `${passPercentage}%`, background: '#16a34a' }} />
                    </div>
                  </div>
                </div>

                <div className="metric-box average-box">
                  <span className="metric-icon">⚡</span>
                  <div className="metric-details">
                    <span className="metric-lbl">Average Score</span>
                    <strong className="metric-val">{stats.avg}</strong>
                    <div className="metric-progress-mini">
                      <div className="mp-fill" style={{ width: `${Math.min(parseFloat(stats.avg) * 10, 100)}%`, background: '#5B0AA8' }} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="semester-completion-section">
                <div className="completion-lbl-row">
                  <span>Semester Completion</span>
                  <strong>{Math.min((subjects.length / 8) * 100, 100).toFixed(0)}%</strong>
                </div>
                <div className="completion-bar-track">
                  <div className="completion-bar-fill" style={{ width: `${Math.min((subjects.length / 8) * 100, 100)}%` }} />
                </div>
                <div className="completion-meta-grid">
                  <div className="cm-item">
                    <span className="cm-lbl">Semester</span>
                    <span className="cm-val">Semester 3</span>
                  </div>
                  <div className="cm-item">
                    <span className="cm-lbl">Subjects</span>
                    <span className="cm-val">{subjects.length} Entered</span>
                  </div>
                  <div className="cm-item">
                    <span className="cm-lbl">Credits</span>
                    <span className="cm-val">{subjects.length * 4} earned</span>
                  </div>
                </div>
              </div>
            </div>
          </div>


          {/* ── Table ── */}
          <section className="erp-card table-section">
            <div className="table-header">
              <div>
                <h2 className="card-title">Subject Records</h2>
                <p className="card-subtitle">{processed.length} record{processed.length !== 1 ? 's' : ''} found</p>
              </div>
              <div className="table-controls">
                <div className="tbl-search-wrap">
                  <svg className="hdr-search-icon" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                  <input className="tbl-search" placeholder="Search table…" value={search} onChange={e=>{setSearch(e.target.value);setPage(1);}}/>
                </div>
                <select className="tbl-filter" value={semFilter} onChange={e=>{setSemFilter(e.target.value);setPage(1);}}>
                  <option value="">All Semesters</option>
                  {SEMESTER_LIST.map(s=><option key={s}>{s}</option>)}
                </select>
              </div>
            </div>

            <div className="tbl-responsive">
              <table className="erp-table">
                <thead>
                  <tr>
                    {[
                      {col:'subject',  label:'Subject'},
                      {col:'internal', label:'Internal'},
                      {col:'external', label:'External'},
                      {col:'total',    label:'Total'},
                      {col:'grade',    label:'Grade'},
                    ].map(({col,label}) => (
                      <th key={col} onClick={()=>toggleSort(col)} className="sortable-th">
                        {label} <SortIcon col={col}/>
                      </th>
                    ))}
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.length === 0 && (
                    <tr><td colSpan={6} className="empty-cell">No records found.</td></tr>
                  )}
                  {paginated.map(s => {
                    const tot = s.internal + s.external;
                    const g   = gradeFromTotal(tot, 100);
                    return (
                      <tr key={s.id}>
                        <td className="subject-cell">
                          <span className="subject-dot"/>
                          {s.subject}
                        </td>
                        <td>
                          <div className="marks-with-bar">
                            <span>{s.internal}<span className="max-hint">/40</span></span>
                            <div className="mini-bar"><div style={{width:`${(s.internal/40)*100}%`}} className="mini-fill internal"/></div>
                          </div>
                        </td>
                        <td>
                          <div className="marks-with-bar">
                            <span>{s.external}<span className="max-hint">/60</span></span>
                            <div className="mini-bar"><div style={{width:`${(s.external/60)*100}%`}} className="mini-fill external"/></div>
                          </div>
                        </td>
                        <td><strong>{tot}</strong></td>
                        <td><span className={`grade-badge ${GRADE_COLOR[g]||''}`}>{g}</span></td>
                        <td>
                          <div className="tbl-actions">
                            <button className="tbl-btn edit-btn" onClick={()=>startEdit(s)} title="Edit">
                              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                              Edit
                            </button>
                            <button className="tbl-btn del-btn" onClick={()=>deleteSubject(s.id)} title="Delete">
                              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="pagination">
                <span className="pg-info">Page {page} of {totalPages}</span>
                <div className="pg-btns">
                  <button className="pg-btn" disabled={page===1} onClick={()=>setPage(p=>p-1)}>‹ Prev</button>
                  {Array.from({length: totalPages}, (_,i)=>(
                    <button key={i} className={`pg-btn${page===i+1?' pg-active':''}`} onClick={()=>setPage(i+1)}>{i+1}</button>
                  ))}
                  <button className="pg-btn" disabled={page===totalPages} onClick={()=>setPage(p=>p+1)}>Next ›</button>
                </div>
              </div>
            )}
          </section>

          {/* ── Analytics ── */}
          <div className="analytics-grid">
            <section className="erp-card">
              <h2 className="card-title">📊 Subject-wise Performance</h2>
              <p className="card-subtitle">Internal vs External breakdown per subject</p>
              <BarChart subjects={subjects} />
            </section>
            <section className="erp-card">
              <h2 className="card-title">🍩 Grade Distribution</h2>
              <p className="card-subtitle">Distribution of grades across all subjects</p>
              {gradeDistribution.length > 0
                ? <DoughnutChart data={gradeDistribution}/>
                : <p className="empty-cell">No data yet.</p>
              }
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
