import { useEffect, useState, useMemo, useRef } from 'react';
import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import './Attendance.css';
import { getStorage, setStorage } from '../../utils/storage';

/* ─── constants ──────────────────────────────────────────── */
const DEPTS = ['CSE', 'IT', 'AI&DS', 'ECE', 'EEE', 'Mechanical', 'Civil'];
const STATUSES = ['Present', 'Absent', 'Late'];
const ITEMS_PER_PAGE = 6;
const TODAY = new Date().toISOString().split('T')[0];

const SEED = [
  { studentName:'Arun Kumar',   rollNumber:'2025CS001', department:'CSE', status:'Present', date:'2026-06-04' },
  { studentName:'Priya Devi',   rollNumber:'2025CS002', department:'CSE', status:'Absent',  date:'2026-06-04' },
  { studentName:'Karthik Raja', rollNumber:'2025IT001', department:'IT',  status:'Late',    date:'2026-06-04' },
  { studentName:'Meena Priya',  rollNumber:'2025IT002', department:'IT',  status:'Present', date:'2026-06-04' },
  { studentName:'Surya Vel',    rollNumber:'2025EC001', department:'ECE', status:'Present', date:'2026-06-04' },
  { studentName:'Divya Lakshmi',rollNumber:'2025EC002', department:'ECE', status:'Absent',  date:'2026-06-04' },
  { studentName:'Bala Murugan', rollNumber:'2025EE001', department:'EEE', status:'Present', date:'2026-06-04' },
  { studentName:'Kavitha S',    rollNumber:'2025ME001', department:'Mechanical', status:'Late', date:'2026-06-04' },
];

/* ─── Badge component ─────────────────────────────────────── */
function StatusBadge({ status }) {
  const cls = { Present:'att-present', Absent:'att-absent', Late:'att-late' }[status] || '';
  const icon = { Present:'✓', Absent:'✗', Late:'◷' }[status] || '–';
  return <span className={`att-badge ${cls}`}>{icon} {status}</span>;
}

/* ─── Circular progress ring ──────────────────────────────── */
function RingProgress({ pct, size = 56, stroke = 5, color = '#5B0AA8' }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#ede9f8" strokeWidth={stroke}/>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color}
        strokeWidth={stroke} strokeDasharray={`${dash} ${circ}`}
        strokeLinecap="round" style={{ transition: 'stroke-dasharray 0.6s ease' }}/>
    </svg>
  );
}

/* ─── Main Component ──────────────────────────────────────── */
export default function Attendance() {
  const roll = sessionStorage.getItem('studentRoll') || '2025CS001';

  /* records */
  const [records, setRecords] = useState(() => {
    const all = getStorage('attendance_v2', []);
    if (all.length === 0) {
      const seeded = SEED.map((d, i) => ({ ...d, id: Date.now() + i }));
      setStorage('attendance_v2', seeded);
      return seeded;
    }
    return all;
  });

  /* persist */
  useEffect(() => { setStorage('attendance_v2', records); }, [records]);

  /* form */
  const blankForm = { studentName: '', rollNumber: roll, department: 'CSE', status: 'Present', date: TODAY };
  const [form, setForm]       = useState(blankForm);
  const [formErrors, setFormErrors] = useState({});
  const [editId, setEditId]   = useState(null);
  const [saving, setSaving]   = useState(false);
  const formRef = useRef(null);

  /* table controls */
  const [search, setSearch]         = useState('');
  const [deptFilter, setDeptFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortCol, setSortCol]       = useState('date');
  const [sortDir, setSortDir]       = useState('desc');
  const [page, setPage]             = useState(1);

  /* header controls */
  const [hdrSearch, setHdrSearch] = useState('');
  const [hdrDept, setHdrDept]     = useState('');

  const menuItems = [
    { path:'/student/home', label:'Home' },
    { path:'/student/about', label:'About' },
    { path:'/student/gallery', label:'Gallery' },
    { path:'/student/departments', label:'Departments' },
    { path:'/student/portal', label:'Student Portal' },
    { path:'/student/leave', label:'Leave Form' },
    { path:'/student/pay-fees', label:'Pay Fees' },
    { path:'/student/attendance', label:'Attendance' },
    { path:'/student/marks', label:'Marks' },
    { path:'/student/hostel', label:'Hostel' },
    { path:'/student/mess', label:'Mess Management' },
    { path:'/student/events', label:'Events' },
    { path:'/student/contact', label:'Contact' },
    { path:'/student/profile', label:'Profile' },
    { path:'/student/notifications', label:'Notifications' },
    { path:'/student/settings', label:'Settings' },
  ];

  /* ── stats ────────────────────────────────────────────── */
  const stats = useMemo(() => {
    const todayRecs  = records.filter(r => r.date === TODAY);
    const total      = records.length;
    const todayTotal = todayRecs.length;
    const present    = todayRecs.filter(r => r.status === 'Present').length;
    const absent     = todayRecs.filter(r => r.status === 'Absent').length;
    const allPresent = records.filter(r => r.status === 'Present').length;
    const pct = total ? Math.round((allPresent / total) * 100) : 0;
    return { total, present, absent, pct, todayTotal };
  }, [records]);

  /* ── processed table ─────────────────────────────────── */
  const processed = useMemo(() => {
    let arr = [...records];
    const s = (search || hdrSearch).toLowerCase();
    if (s) arr = arr.filter(r =>
      r.studentName.toLowerCase().includes(s) ||
      r.rollNumber.toLowerCase().includes(s)
    );
    const dept = deptFilter || hdrDept;
    if (dept) arr = arr.filter(r => r.department === dept);
    if (statusFilter) arr = arr.filter(r => r.status === statusFilter);

    arr.sort((a, b) => {
      const av = a[sortCol] ?? '', bv = b[sortCol] ?? '';
      if (av < bv) return sortDir === 'asc' ? -1 : 1;
      if (av > bv) return sortDir === 'asc' ?  1 : -1;
      return 0;
    });
    return arr;
  }, [records, search, hdrSearch, deptFilter, hdrDept, statusFilter, sortCol, sortDir]);

  const totalPages = Math.max(1, Math.ceil(processed.length / ITEMS_PER_PAGE));
  const paginated  = processed.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  function toggleSort(col) {
    if (sortCol === col) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortCol(col); setSortDir('asc'); }
  }

  /* ── form helpers ─────────────────────────────────────── */
  function setF(k, v) { setForm(f => ({ ...f, [k]: v })); }

  function validate() {
    const e = {};
    if (!form.studentName.trim()) e.studentName = 'Student name is required';
    if (!form.rollNumber.trim())  e.rollNumber  = 'Roll number is required';
    if (!form.department)         e.department  = 'Department is required';
    if (!form.status)             e.status      = 'Status is required';
    if (!form.date)               e.date        = 'Date is required';
    setFormErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    await new Promise(r => setTimeout(r, 500)); // simulate save
    const rec = { ...form, id: editId ?? Date.now() };
    if (editId) {
      setRecords(arr => arr.map(r => r.id === editId ? rec : r));
      setEditId(null);
    } else {
      setRecords(arr => [rec, ...arr]);
    }
    setSaving(false);
    resetForm();
  }

  function resetForm() {
    setForm(blankForm);
    setFormErrors({});
    setEditId(null);
  }

  function startEdit(rec) {
    setEditId(rec.id);
    setForm({ studentName: rec.studentName, rollNumber: rec.rollNumber,
      department: rec.department, status: rec.status, date: rec.date });
    setFormErrors({});
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function deleteRecord(id) {
    if (!window.confirm('Delete this attendance record?')) return;
    setRecords(arr => arr.filter(r => r.id !== id));
    if (editId === id) resetForm();
  }

  /* ── sort icon ─────────────────────────────────────────── */
  function SortIcon({ col }) {
    if (sortCol !== col) return <span className="att-sort-icon neutral">⇅</span>;
    return <span className="att-sort-icon active">{sortDir === 'asc' ? '↑' : '↓'}</span>;
  }

  return (
    <div className="page-shell att-shell">
      <Header title="Attendance" />
      <div className="dashboard-layout att-layout">
        <Sidebar items={menuItems} />
        <main className="content-area att-main">

          {/* ── Page Header ──────────────────────────────── */}
          <div className="att-page-header">
            <div className="att-ph-left">
              <div className="att-ph-breadcrumb">
                <span>Dashboard</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
                <span className="att-bc-active">Attendance</span>
              </div>
              <h1 className="att-ph-title">Attendance Management</h1>
              <p className="att-ph-sub">Track and manage student attendance efficiently.</p>
            </div>
            <div className="att-ph-controls">
              <div className="att-search-wrap">
                <svg className="att-search-icon" xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                <input className="att-search-input" placeholder="Search student or roll…"
                  value={hdrSearch} onChange={e => { setHdrSearch(e.target.value); setPage(1); }} />
              </div>
              <select className="att-filter-select" value={hdrDept}
                onChange={e => { setHdrDept(e.target.value); setPage(1); }}>
                <option value="">All Departments</option>
                {DEPTS.map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
          </div>

          {/* ── Stats Cards ───────────────────────────────── */}
          <div className="att-stats-grid">
            <div className="att-stat-card" style={{'--card-accent':'#5B0AA8'}}>
              <div className="att-stat-top">
                <div className="att-stat-icon" style={{background:'rgba(91,10,168,.10)',color:'#5B0AA8'}}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                </div>
                <div className="att-stat-trend up">+2 this week</div>
              </div>
              <div className="att-stat-value">{stats.total}</div>
              <div className="att-stat-label">Total Students</div>
              <div className="att-stat-bar"><div style={{width:'100%'}}/></div>
            </div>

            <div className="att-stat-card" style={{'--card-accent':'#16a34a'}}>
              <div className="att-stat-top">
                <div className="att-stat-icon" style={{background:'rgba(22,163,74,.10)',color:'#16a34a'}}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                </div>
                <div className="att-stat-trend up">Today</div>
              </div>
              <div className="att-stat-value">{stats.present}</div>
              <div className="att-stat-label">Present Today</div>
              <div className="att-stat-bar"><div style={{width:`${stats.todayTotal ? (stats.present/stats.todayTotal)*100 : 0}%`, background:'#16a34a'}}/></div>
            </div>

            <div className="att-stat-card" style={{'--card-accent':'#dc2626'}}>
              <div className="att-stat-top">
                <div className="att-stat-icon" style={{background:'rgba(220,38,38,.10)',color:'#dc2626'}}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
                </div>
                <div className="att-stat-trend down">Today</div>
              </div>
              <div className="att-stat-value">{stats.absent}</div>
              <div className="att-stat-label">Absent Today</div>
              <div className="att-stat-bar"><div style={{width:`${stats.todayTotal ? (stats.absent/stats.todayTotal)*100 : 0}%`, background:'#dc2626'}}/></div>
            </div>

            <div className="att-stat-card pct-card" style={{'--card-accent':'#0891b2'}}>
              <div className="att-stat-top">
                <div className="att-stat-icon" style={{background:'rgba(8,145,178,.10)',color:'#0891b2'}}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
                </div>
                <div className="att-stat-trend up">Overall</div>
              </div>
              <div className="att-stat-value-row">
                <span className="att-stat-value">{stats.pct}%</span>
                <RingProgress pct={stats.pct} size={52} stroke={5} color="#0891b2"/>
              </div>
              <div className="att-stat-label">Attendance Rate</div>
              <div className="att-stat-bar"><div style={{width:`${stats.pct}%`, background:'#0891b2'}}/></div>
            </div>
          </div>

          {/* ── Form + Summary side by side ───────────────── */}
          <div className="att-form-row">
            {/* Mark Attendance Form */}
            <section className="att-card att-form-card" ref={formRef}>
              <div className="att-card-header">
                <div className="att-card-icon-wrap">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                </div>
                <div>
                  <h2 className="att-card-title">{editId ? 'Edit Attendance Record' : 'Mark Attendance'}</h2>
                  <p className="att-card-sub">Record student attendance details.</p>
                </div>
              </div>

              <form className="att-form" onSubmit={handleSubmit} noValidate>
                <div className="att-form-row-2">
                  {/* Student Name */}
                  <div className="att-field">
                    <label>Student Name <span className="att-req">*</span></label>
                    <div className="att-input-wrap">
                      <svg className="att-input-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                      <input className={`att-input${formErrors.studentName ? ' att-input-err' : ''}`}
                        type="text" placeholder="Enter student name"
                        value={form.studentName} onChange={e => setF('studentName', e.target.value)} />
                    </div>
                    {formErrors.studentName && <span className="att-err">{formErrors.studentName}</span>}
                  </div>

                  {/* Roll Number */}
                  <div className="att-field">
                    <label>Roll Number <span className="att-req">*</span></label>
                    <div className="att-input-wrap">
                      <svg className="att-input-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="7" y1="8" x2="17" y2="8"/><line x1="7" y1="12" x2="17" y2="12"/><line x1="7" y1="16" x2="13" y2="16"/></svg>
                      <input className={`att-input${formErrors.rollNumber ? ' att-input-err' : ''}`}
                        type="text" placeholder="e.g. 2025CS001"
                        value={form.rollNumber} onChange={e => setF('rollNumber', e.target.value)} />
                    </div>
                    {formErrors.rollNumber && <span className="att-err">{formErrors.rollNumber}</span>}
                  </div>
                </div>

                <div className="att-form-row-2">
                  {/* Department */}
                  <div className="att-field">
                    <label>Department <span className="att-req">*</span></label>
                    <div className="att-input-wrap">
                      <svg className="att-input-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/></svg>
                      <select className={`att-input${formErrors.department ? ' att-input-err' : ''}`}
                        value={form.department} onChange={e => setF('department', e.target.value)}>
                        <option value="">Select department…</option>
                        {DEPTS.map(d => <option key={d}>{d}</option>)}
                      </select>
                    </div>
                    {formErrors.department && <span className="att-err">{formErrors.department}</span>}
                  </div>

                  {/* Date */}
                  <div className="att-field">
                    <label>Date <span className="att-req">*</span></label>
                    <div className="att-input-wrap">
                      <svg className="att-input-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                      <input className={`att-input${formErrors.date ? ' att-input-err' : ''}`}
                        type="date" value={form.date} onChange={e => setF('date', e.target.value)} />
                    </div>
                    {formErrors.date && <span className="att-err">{formErrors.date}</span>}
                  </div>
                </div>

                {/* Attendance Status Radio Buttons */}
                <div className="att-field">
                  <label>Attendance Status <span className="att-req">*</span></label>
                  <div className="att-status-group">
                    {STATUSES.map(s => (
                      <label key={s} className={`att-status-option att-opt-${s.toLowerCase()}${form.status === s ? ' att-opt-selected' : ''}`}>
                        <input type="radio" name="status" value={s}
                          checked={form.status === s} onChange={() => setF('status', s)} />
                        <span className="att-opt-dot"/>
                        <span className="att-opt-icon">
                          {{ Present:'✓', Absent:'✗', Late:'◷' }[s]}
                        </span>
                        {s}
                      </label>
                    ))}
                  </div>
                  {formErrors.status && <span className="att-err">{formErrors.status}</span>}
                </div>

                {/* Buttons */}
                <div className="att-form-btns">
                  <button type="submit" className="att-btn-primary" disabled={saving}>
                    {saving ? (
                      <><span className="att-spinner"/>Saving…</>
                    ) : editId ? (
                      <><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v13a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg> Update Record</>
                    ) : (
                      <><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> Save Attendance</>
                    )}
                  </button>
                  <button type="button" className="att-btn-outline" onClick={resetForm}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.85"/></svg>
                    Reset Form
                  </button>
                </div>
              </form>
            </section>

            {/* Summary panel */}
            <div className="att-summary-col">
              {/* Today's breakdown */}
              <div className="att-card att-breakdown-card">
                <h3 className="att-card-title">📅 Today's Breakdown</h3>
                <p className="att-card-sub">{new Date().toLocaleDateString('en-IN', { weekday:'long', year:'numeric', month:'long', day:'numeric' })}</p>
                <div className="att-breakdown-list">
                  {[
                    { label:'Present', count: stats.present,  color:'#16a34a', bg:'rgba(22,163,74,.08)'  },
                    { label:'Absent',  count: stats.absent,   color:'#dc2626', bg:'rgba(220,38,38,.08)' },
                    { label:'Late',    count: records.filter(r => r.date===TODAY && r.status==='Late').length, color:'#ea580c', bg:'rgba(234,88,12,.08)' },
                  ].map(item => (
                    <div key={item.label} className="att-bd-row" style={{'--clr': item.color, '--bg': item.bg}}>
                      <div className="att-bd-dot"/>
                      <span className="att-bd-label">{item.label}</span>
                      <strong className="att-bd-count">{item.count}</strong>
                      <div className="att-bd-bar-track">
                        <div className="att-bd-bar-fill"
                          style={{width: `${stats.todayTotal ? (item.count / stats.todayTotal) * 100 : 0}%`}}/>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Department attendance */}
              <div className="att-card att-dept-card">
                <h3 className="att-card-title">🏫 Department Summary</h3>
                <div className="att-dept-list">
                  {DEPTS.filter(d => records.some(r => r.department === d)).map(dept => {
                    const dRecs = records.filter(r => r.department === dept);
                    const dPres = dRecs.filter(r => r.status === 'Present').length;
                    const dPct  = dRecs.length ? Math.round((dPres / dRecs.length) * 100) : 0;
                    return (
                      <div key={dept} className="att-dept-row">
                        <span className="att-dept-name">{dept}</span>
                        <div className="att-dept-bar-track">
                          <div className="att-dept-bar-fill"
                            style={{ width:`${dPct}%`, background: dPct >= 75 ? '#16a34a' : dPct >= 50 ? '#ea580c' : '#dc2626' }}/>
                        </div>
                        <span className="att-dept-pct" style={{color: dPct >= 75 ? '#16a34a' : dPct >= 50 ? '#ea580c' : '#dc2626'}}>
                          {dPct}%
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* ── Records Table ─────────────────────────────── */}
          <section className="att-card att-table-card">
            <div className="att-table-header">
              <div>
                <h2 className="att-card-title">Attendance Records</h2>
                <p className="att-card-sub">{processed.length} record{processed.length !== 1 ? 's' : ''} found</p>
              </div>
              <div className="att-tbl-controls">
                <div className="att-tbl-search-wrap">
                  <svg className="att-search-icon" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                  <input className="att-tbl-search" placeholder="Search…"
                    value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
                </div>
                <select className="att-filter-select sm" value={deptFilter}
                  onChange={e => { setDeptFilter(e.target.value); setPage(1); }}>
                  <option value="">All Departments</option>
                  {DEPTS.map(d => <option key={d}>{d}</option>)}
                </select>
                <select className="att-filter-select sm" value={statusFilter}
                  onChange={e => { setStatusFilter(e.target.value); setPage(1); }}>
                  <option value="">All Statuses</option>
                  {STATUSES.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>

            <div className="att-tbl-responsive">
              <table className="att-table">
                <thead>
                  <tr>
                    {[
                      { col:'studentName', label:'Student Name' },
                      { col:'rollNumber',  label:'Roll No.' },
                      { col:'department',  label:'Department' },
                      { col:'status',      label:'Status' },
                      { col:'date',        label:'Date' },
                    ].map(({ col, label }) => (
                      <th key={col} onClick={() => toggleSort(col)} className="att-th-sortable">
                        {label} <SortIcon col={col} />
                      </th>
                    ))}
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.length === 0 && (
                    <tr>
                      <td colSpan={6}>
                        <div className="att-empty-state">
                          <div className="att-empty-icon">📋</div>
                          <h3>No Records Found</h3>
                          <p>Try adjusting your search or filters, or add a new attendance record.</p>
                        </div>
                      </td>
                    </tr>
                  )}
                  {paginated.map(rec => (
                    <tr key={rec.id} className="att-tr">
                      <td>
                        <div className="att-student-cell">
                          <div className="att-avatar">{rec.studentName.charAt(0).toUpperCase()}</div>
                          <span>{rec.studentName}</span>
                        </div>
                      </td>
                      <td><code className="att-roll-code">{rec.rollNumber}</code></td>
                      <td><span className="att-dept-chip">{rec.department}</span></td>
                      <td><StatusBadge status={rec.status}/></td>
                      <td className="att-date-cell">
                        {new Date(rec.date).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' })}
                      </td>
                      <td>
                        <div className="att-actions">
                          <button className="att-act-btn edit" onClick={() => startEdit(rec)} title="Edit">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                            Edit
                          </button>
                          <button className="att-act-btn del" onClick={() => deleteRecord(rec.id)} title="Delete">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="att-pagination">
              <span className="att-pg-info">
                Showing {Math.min((page-1)*ITEMS_PER_PAGE+1, processed.length)}–{Math.min(page*ITEMS_PER_PAGE, processed.length)} of {processed.length}
              </span>
              <div className="att-pg-btns">
                <button className="att-pg-btn" disabled={page===1} onClick={() => setPage(p => p-1)}>
                  ‹ Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => (
                  <button key={i} className={`att-pg-btn${page===i+1 ? ' att-pg-active' : ''}`}
                    onClick={() => setPage(i+1)}>{i+1}</button>
                ))}
                <button className="att-pg-btn" disabled={page===totalPages} onClick={() => setPage(p => p+1)}>
                  Next ›
                </button>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
