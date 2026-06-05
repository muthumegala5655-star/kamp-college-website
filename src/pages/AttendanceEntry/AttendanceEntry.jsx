import { useState, useMemo, useRef, useEffect } from 'react';
import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import './AttendanceEntry.css';
import { getStorage, setStorage } from '../../utils/storage';

/* ─── Constants ─────────────────────────────────────────── */
const DEPARTMENTS = ['CSE', 'IT', 'AI&DS', 'ECE', 'EEE', 'Mechanical', 'Civil'];
const YEARS = [
  'I Year – Sem 1', 'I Year – Sem 2',
  'II Year – Sem 3', 'II Year – Sem 4',
  'III Year – Sem 5', 'III Year – Sem 6',
  'IV Year – Sem 7', 'IV Year – Sem 8',
];
const SUBJECTS = [
  'Mathematics', 'Data Structures', 'Database Systems',
  'Operating Systems', 'Computer Networks', 'Digital Electronics',
  'Compiler Design', 'Artificial Intelligence', 'Machine Learning',
  'Web Technologies', 'Software Engineering', 'Computer Architecture',
];
const STATUSES = ['Present', 'Absent', 'OD', 'Leave'];
const TODAY = new Date().toISOString().split('T')[0];
const ITEMS_PER_PAGE = 8;

const STATUS_CFG = {
  Present: { cls: 'ae-s-present', color: '#16a34a', bg: 'rgba(22,163,74,.10)',  icon: '✓' },
  Absent:  { cls: 'ae-s-absent',  color: '#dc2626', bg: 'rgba(220,38,38,.10)', icon: '✗' },
  OD:      { cls: 'ae-s-od',      color: '#0891b2', bg: 'rgba(8,145,178,.10)',  icon: '◉' },
  Leave:   { cls: 'ae-s-leave',   color: '#d97706', bg: 'rgba(217,119,6,.10)',  icon: '⊘' },
};

/* ─── Student Roster by Department ──────────────────────── */
const STUDENT_ROSTER = {
  CSE: [
    { regNo: '22CS001', name: 'Arun Kumar'    },
    { regNo: '22CS002', name: 'Priya Sharma'  },
    { regNo: '22CS003', name: 'Rahul Verma'   },
    { regNo: '22CS004', name: 'Sneha Patel'   },
    { regNo: '22CS005', name: 'Karthik Raj'   },
    { regNo: '22CS006', name: 'Divya Nair'    },
    { regNo: '22CS007', name: 'Mohan Das'     },
    { regNo: '22CS008', name: 'Lakshmi S'     },
  ],
  IT: [
    { regNo: '22IT001', name: 'Suresh Kumar'  },
    { regNo: '22IT002', name: 'Ananya M'      },
    { regNo: '22IT003', name: 'Vijay R'       },
    { regNo: '22IT004', name: 'Meera K'       },
  ],
  'AI&DS': [
    { regNo: '22AD001', name: 'Ravi S'        },
    { regNo: '22AD002', name: 'Kaviya T'      },
    { regNo: '22AD003', name: 'Harish B'      },
  ],
  ECE: [
    { regNo: '22EC001', name: 'Vijay Kumar'   },
    { regNo: '22EC002', name: 'Anitha Ravi'   },
    { regNo: '22EC003', name: 'Sathya R'      },
  ],
  EEE: [
    { regNo: '22EE001', name: 'Bala Murugan'  },
    { regNo: '22EE002', name: 'Preethi V'     },
  ],
  Mechanical: [
    { regNo: '22ME001', name: 'Aditya Singh'  },
    { regNo: '22ME002', name: 'Pooja Menon'   },
  ],
  Civil: [
    { regNo: '22CV001', name: 'Raja R'        },
    { regNo: '22CV002', name: 'Siva S'        },
  ],
};

/* ─── Seed Records ──────────────────────────────────────── */
const SEED_RECORDS = [
  { id: 1, date: '2026-06-04', regNo: '22CS001', studentName: 'Arun Kumar',    department: 'CSE',        year: 'II Year – Sem 3', subject: 'Mathematics',        status: 'Present', markedBy: 'Dr. Ramesh Kumar' },
  { id: 2, date: '2026-06-04', regNo: '22CS002', studentName: 'Priya Sharma',  department: 'CSE',        year: 'II Year – Sem 3', subject: 'Mathematics',        status: 'Absent',  markedBy: 'Dr. Ramesh Kumar' },
  { id: 3, date: '2026-06-04', regNo: '22CS003', studentName: 'Rahul Verma',   department: 'CSE',        year: 'II Year – Sem 3', subject: 'Mathematics',        status: 'Present', markedBy: 'Dr. Ramesh Kumar' },
  { id: 4, date: '2026-06-04', regNo: '22CS004', studentName: 'Sneha Patel',   department: 'CSE',        year: 'II Year – Sem 3', subject: 'Mathematics',        status: 'OD',      markedBy: 'Dr. Ramesh Kumar' },
  { id: 5, date: '2026-06-04', regNo: '22IT001', studentName: 'Suresh Kumar',  department: 'IT',         year: 'II Year – Sem 3', subject: 'Data Structures',    status: 'Present', markedBy: 'Prof. Kavitha R'  },
  { id: 6, date: '2026-06-04', regNo: '22IT002', studentName: 'Ananya M',      department: 'IT',         year: 'II Year – Sem 3', subject: 'Data Structures',    status: 'Leave',   markedBy: 'Prof. Kavitha R'  },
  { id: 7, date: '2026-06-05', regNo: '22EC001', studentName: 'Vijay Kumar',   department: 'ECE',        year: 'II Year – Sem 3', subject: 'Digital Electronics', status: 'Present', markedBy: 'Mr. Senthil S'    },
  { id: 8, date: '2026-06-05', regNo: '22EC002', studentName: 'Anitha Ravi',   department: 'ECE',        year: 'II Year – Sem 3', subject: 'Digital Electronics', status: 'Absent',  markedBy: 'Mr. Senthil S'    },
  { id: 9, date: '2026-06-03', regNo: '22CS005', studentName: 'Karthik Raj',   department: 'CSE',        year: 'II Year – Sem 3', subject: 'Operating Systems',  status: 'Present', markedBy: 'Dr. Ramesh Kumar' },
  { id: 10,date: '2026-06-03', regNo: '22ME001', studentName: 'Aditya Singh',  department: 'Mechanical', year: 'II Year – Sem 3', subject: 'Mathematics',        status: 'OD',      markedBy: 'Mr. Senthil S'    },
];

function getStaffName() {
  return sessionStorage.getItem('staffName') || 'Dr. Ramesh Kumar';
}

/* ─── Status Badge ──────────────────────────────────────── */
function StatusBadge({ status }) {
  const cfg = STATUS_CFG[status] || {};
  return <span className={`ae-badge ${cfg.cls || ''}`}>{cfg.icon} {status}</span>;
}

/* ─── Stat Card ─────────────────────────────────────────── */
function StatCard({ icon, label, value, sub, accent, pct }) {
  return (
    <div className="ae-stat-card" style={{ '--sc-accent': accent }}>
      <div className="ae-stat-top">
        <div className="ae-stat-icon" style={{ background: accent + '1a', color: accent }}>{icon}</div>
        {pct !== undefined && (
          <div className="ae-stat-ring">
            <svg viewBox="0 0 40 40" width="40" height="40">
              <circle cx="20" cy="20" r="16" fill="none" stroke="#ede9f8" strokeWidth="4" />
              <circle cx="20" cy="20" r="16" fill="none" stroke={accent} strokeWidth="4"
                strokeDasharray={`${(pct / 100) * 100.53} 100.53`}
                strokeLinecap="round" transform="rotate(-90 20 20)"
                style={{ transition: 'stroke-dasharray .6s ease' }} />
            </svg>
            <span style={{ color: accent }}>{pct}%</span>
          </div>
        )}
      </div>
      <div className="ae-stat-value">{value}</div>
      <div className="ae-stat-label">{label}</div>
      {sub && <div className="ae-stat-sub">{sub}</div>}
      <div className="ae-stat-bar"><div style={{ width: `${Math.min(pct ?? 70, 100)}%`, background: accent }} /></div>
    </div>
  );
}

/* ─── Main Component ────────────────────────────────────── */
export default function AttendanceEntry() {
  const formRef = useRef(null);

  /* Records – seeded from localStorage */
  const [records, setRecords] = useState(() => {
    const stored = getStorage('staffAttendance', []);
    return stored.length > 0 ? stored : SEED_RECORDS;
  });

  useEffect(() => { setStorage('staffAttendance', records); }, [records]);

  /* Entry mode: 'single' | 'bulk' */
  const [mode, setMode] = useState('single');

  /* Shared header fields */
  const [hdr, setHdr] = useState({
    date: TODAY, department: 'CSE',
    year: 'II Year – Sem 3', subject: '', markedBy: getStaffName(),
  });

  /* Single entry form */
  const [single, setSingle] = useState({ regNo: '', studentName: '', status: 'Present' });

  /* Bulk students list */
  const [bulkStudents, setBulkStudents] = useState(() =>
    (STUDENT_ROSTER['CSE'] || []).map(s => ({ ...s, status: 'Present', selected: true }))
  );

  /* Update bulk roster when department changes */
  useEffect(() => {
    const roster = STUDENT_ROSTER[hdr.department] || [];
    setBulkStudents(roster.map(s => ({ ...s, status: 'Present', selected: true })));
  }, [hdr.department]);

  /* UI state */
  const [errors, setErrors]           = useState({});
  const [editId, setEditId]           = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [saveSuccess, setSaveSuccess]  = useState(false);
  const [saveMsg, setSaveMsg]          = useState('');
  const [saving, setSaving]            = useState(false);

  /* Table controls */
  const [search, setSearch]               = useState('');
  const [subjectFilter, setSubjectFilter] = useState('');
  const [dateFilter, setDateFilter]       = useState('');
  const [statusFilter, setStatusFilter]   = useState('');
  const [sortCol, setSortCol]             = useState('date');
  const [sortDir, setSortDir]             = useState('desc');
  const [page, setPage]                   = useState(1);

  const menuItems = [
    { path: '/staff/home',             label: 'Home' },
    { path: '/staff/staff-directory',  label: 'Staff Directory' },
    { path: '/staff/attendance-entry', label: 'Attendance Entry' },
    { path: '/staff/mark-entry',       label: 'Mark Entry' },
    { path: '/staff/events',           label: 'Events' },
    { path: '/staff/contact',          label: 'Contact' },
    { path: '/staff/profile',          label: 'Profile' },
    { path: '/staff/notifications',    label: 'Notifications' },
    { path: '/staff/settings',         label: 'Settings' },
  ];

  /* ── Stats ── */
  const stats = useMemo(() => {
    const total   = records.length;
    const present = records.filter(r => r.status === 'Present').length;
    const absent  = records.filter(r => r.status === 'Absent').length;
    const od      = records.filter(r => r.status === 'OD').length;
    const leave   = records.filter(r => r.status === 'Leave').length;
    const pct     = total ? Math.round((present / total) * 100) : 0;
    return { total, present, absent, od, leave, pct };
  }, [records]);

  /* ── Filtered / sorted / paginated ── */
  const processed = useMemo(() => {
    let arr = [...records];
    if (search.trim()) {
      const s = search.toLowerCase();
      arr = arr.filter(r =>
        r.regNo.toLowerCase().includes(s) ||
        r.studentName.toLowerCase().includes(s)
      );
    }
    if (subjectFilter) arr = arr.filter(r => r.subject === subjectFilter);
    if (dateFilter)    arr = arr.filter(r => r.date === dateFilter);
    if (statusFilter)  arr = arr.filter(r => r.status === statusFilter);

    arr.sort((a, b) => {
      const av = (a[sortCol] ?? '').toString().toLowerCase();
      const bv = (b[sortCol] ?? '').toString().toLowerCase();
      if (av < bv) return sortDir === 'asc' ? -1 : 1;
      if (av > bv) return sortDir === 'asc' ?  1 : -1;
      return 0;
    });
    return arr;
  }, [records, search, subjectFilter, dateFilter, statusFilter, sortCol, sortDir]);

  const totalPages = Math.max(1, Math.ceil(processed.length / ITEMS_PER_PAGE));
  const safePage   = Math.min(page, totalPages);
  const paginated  = processed.slice((safePage - 1) * ITEMS_PER_PAGE, safePage * ITEMS_PER_PAGE);

  function toggleSort(col) {
    if (sortCol === col) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortCol(col); setSortDir('asc'); }
  }
  function SortIcon({ col }) {
    if (sortCol !== col) return <span className="ae-sort neutral">⇅</span>;
    return <span className="ae-sort active">{sortDir === 'asc' ? '↑' : '↓'}</span>;
  }

  /* ── Field helpers ── */
  function setH(k, v) { setHdr(h => ({ ...h, [k]: v })); if (errors[k]) setErrors(e => ({ ...e, [k]: '' })); }
  function setS(k, v) { setSingle(s => ({ ...s, [k]: v })); if (errors[k]) setErrors(e => ({ ...e, [k]: '' })); }

  /* ── Validation ── */
  function validateSingle() {
    const e = {};
    if (!hdr.date)               e.date        = 'Date is required';
    if (!hdr.subject)            e.subject     = 'Subject is required';
    if (!single.regNo.trim())    e.regNo       = 'Register number is required';
    if (!single.studentName.trim()) e.studentName = 'Student name is required';
    if (!single.status)          e.status      = 'Status is required';
    if (!editId && hdr.date && hdr.subject && single.regNo.trim()) {
      const dup = records.find(r =>
        r.date === hdr.date && r.subject === hdr.subject &&
        r.regNo.toLowerCase() === single.regNo.trim().toLowerCase()
      );
      if (dup) e.regNo = 'Attendance already recorded for this student on this date & subject';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function validateBulk() {
    const e = {};
    if (!hdr.date)    e.date    = 'Date is required';
    if (!hdr.subject) e.subject = 'Subject is required';
    if (!bulkStudents.some(s => s.selected)) e.bulk = 'Select at least one student';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  /* ── Save single ── */
  async function handleSaveSingle(e) {
    e.preventDefault();
    if (!validateSingle()) return;
    setSaving(true);
    await new Promise(r => setTimeout(r, 350));
    const rec = {
      id:          editId ?? Date.now(),
      date:        hdr.date,
      regNo:       single.regNo.trim().toUpperCase(),
      studentName: single.studentName.trim(),
      department:  hdr.department,
      year:        hdr.year,
      subject:     hdr.subject,
      status:      single.status,
      markedBy:    hdr.markedBy,
    };
    if (editId) {
      setRecords(arr => arr.map(r => r.id === editId ? rec : r));
      setEditId(null);
    } else {
      setRecords(arr => [rec, ...arr]);
    }
    setSaving(false);
    setSingle({ regNo: '', studentName: '', status: 'Present' });
    setErrors({});
    showToast('✅ Attendance saved successfully!');
    setPage(1);
  }

  /* ── Save bulk ── */
  async function handleSaveBulk() {
    if (!validateBulk()) return;
    setSaving(true);
    await new Promise(r => setTimeout(r, 450));
    const selected = bulkStudents.filter(s => s.selected);
    const ts = Date.now();
    const regNos = new Set(selected.map(s => s.regNo));
    const base = records.filter(r =>
      !(r.date === hdr.date && r.subject === hdr.subject && regNos.has(r.regNo))
    );
    const newRecs = selected.map((s, i) => ({
      id: ts + i,
      date: hdr.date, regNo: s.regNo, studentName: s.name,
      department: hdr.department, year: hdr.year,
      subject: hdr.subject, status: s.status, markedBy: hdr.markedBy,
    }));
    setRecords([...newRecs, ...base]);
    setSaving(false);
    setErrors({});
    showToast(`✅ Bulk attendance saved for ${newRecs.length} student${newRecs.length !== 1 ? 's' : ''}!`);
    setPage(1);
  }

  function showToast(msg) {
    setSaveMsg(msg); setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3500);
  }

  /* ── Edit ── */
  function startEdit(rec) {
    setEditId(rec.id);
    setMode('single');
    setHdr(h => ({ ...h, date: rec.date, department: rec.department, year: rec.year || 'II Year – Sem 3', subject: rec.subject, markedBy: rec.markedBy }));
    setSingle({ regNo: rec.regNo, studentName: rec.studentName, status: rec.status });
    setErrors({});
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function cancelEdit() { setEditId(null); setSingle({ regNo: '', studentName: '', status: 'Present' }); setErrors({}); }

  /* ── Delete ── */
  function confirmDelete(id) { setDeleteTarget(id); }
  function executeDelete() {
    setRecords(arr => arr.filter(r => r.id !== deleteTarget));
    if (editId === deleteTarget) cancelEdit();
    setDeleteTarget(null);
  }

  /* ── Bulk helpers ── */
  function markAll(status) { setBulkStudents(arr => arr.map(s => ({ ...s, status }))); }
  function toggleAllSelected() {
    const all = bulkStudents.every(s => s.selected);
    setBulkStudents(arr => arr.map(s => ({ ...s, selected: !all })));
  }
  function toggleOne(regNo) { setBulkStudents(arr => arr.map(s => s.regNo === regNo ? { ...s, selected: !s.selected } : s)); }
  function setBulkStatus(regNo, status) { setBulkStudents(arr => arr.map(s => s.regNo === regNo ? { ...s, status } : s)); }

  const allSelected    = bulkStudents.length > 0 && bulkStudents.every(s => s.selected);
  const someSelected   = bulkStudents.some(s => s.selected);
  const selectedCount  = bulkStudents.filter(s => s.selected).length;

  /* ─── Render ─────────────────────────────────────────── */
  return (
    <div className="page-shell ae-shell">
      <Header title="Attendance Entry" />
      <div className="dashboard-layout ae-layout">
        <Sidebar items={menuItems} />
        <main className="content-area ae-main">

          {/* ── Page Header ── */}
          <div className="ae-page-header">
            <div>
              <h1 className="ae-page-title">📋 Staff Attendance Entry</h1>
              <p className="ae-page-sub">Mark and manage student attendance records efficiently</p>
            </div>
            <div className="ae-page-meta">
              <span className="ae-date-chip">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
                {new Date().toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' })}
              </span>
              <span className="ae-total-chip">{records.length} Total Records</span>
            </div>
          </div>

          {/* ── Stats Grid ── */}
          <div className="ae-stats-grid">
            <StatCard icon="📊" label="Total Records"  value={records.length} accent="#5B0AA8" pct={100} />
            <StatCard icon="✅" label="Present"         value={stats.present}  accent="#16a34a" pct={stats.total ? Math.round((stats.present/stats.total)*100) : 0} />
            <StatCard icon="❌" label="Absent"          value={stats.absent}   accent="#dc2626" pct={stats.total ? Math.round((stats.absent/stats.total)*100) : 0} />
            <StatCard icon="◉"  label="On Duty (OD)"   value={stats.od}       accent="#0891b2" pct={stats.total ? Math.round((stats.od/stats.total)*100) : 0} />
            <StatCard icon="⊘"  label="On Leave"       value={stats.leave}    accent="#d97706" pct={stats.total ? Math.round((stats.leave/stats.total)*100) : 0} />
            <StatCard icon="🎯" label="Attendance %"   value={`${stats.pct}%`} accent="#7c3aed" pct={stats.pct} />
          </div>

          {/* ── Toast ── */}
          {saveSuccess && (
            <div className="ae-toast">
              <span className="ae-toast-icon">🎉</span>
              <span>{saveMsg}</span>
              <button className="ae-toast-close" onClick={() => setSaveSuccess(false)}>✕</button>
            </div>
          )}

          {/* ── Entry Form Card ── */}
          <section className="ae-card ae-form-card" ref={formRef}>
            <div className="ae-card-head">
              <div>
                <h2 className="ae-card-title">
                  {editId ? '✏️ Edit Attendance Record' : '➕ Mark Attendance'}
                </h2>
                <p className="ae-card-sub">
                  {editId ? 'Update the selected attendance record.' : 'Fill in details and save attendance for your class.'}
                </p>
              </div>
              {editId && (
                <button className="ae-btn-ghost" onClick={cancelEdit}>✕ Cancel Edit</button>
              )}
            </div>

            {/* Mode Tabs (only when not editing) */}
            {!editId && (
              <div className="ae-mode-tabs">
                <button
                  className={`ae-mode-tab${mode === 'single' ? ' ae-mode-active' : ''}`}
                  onClick={() => setMode('single')}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                  </svg>
                  Single Entry
                </button>
                <button
                  className={`ae-mode-tab${mode === 'bulk' ? ' ae-mode-active' : ''}`}
                  onClick={() => setMode('bulk')}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                  Bulk Entry
                  {mode === 'bulk' && <span className="ae-mode-count">{selectedCount}</span>}
                </button>
              </div>
            )}

            {/* ── Shared Header Fields ── */}
            <div className="ae-shared-header">
              <div className="ae-form-row">
                {/* Date */}
                <div className="ae-field">
                  <label className="ae-label">Date <span className="ae-req">*</span></label>
                  <div className="ae-input-wrap">
                    <svg className="ae-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2"/>
                      <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
                      <line x1="3" y1="10" x2="21" y2="10"/>
                    </svg>
                    <input id="ae-date" type="date"
                      className={`ae-control${errors.date ? ' ae-error' : ''}`}
                      value={hdr.date} onChange={e => setH('date', e.target.value)} />
                  </div>
                  {errors.date && <span className="ae-err">⚠ {errors.date}</span>}
                </div>

                {/* Department */}
                <div className="ae-field">
                  <label className="ae-label">Department</label>
                  <div className="ae-input-wrap">
                    <svg className="ae-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                      <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/>
                    </svg>
                    <select id="ae-dept" className="ae-control"
                      value={hdr.department} onChange={e => setH('department', e.target.value)}>
                      {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
                    </select>
                  </div>
                </div>

                {/* Year / Semester */}
                <div className="ae-field">
                  <label className="ae-label">Year / Semester</label>
                  <div className="ae-input-wrap">
                    <svg className="ae-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12 6 12 12 16 14"/>
                    </svg>
                    <select id="ae-year" className="ae-control"
                      value={hdr.year} onChange={e => setH('year', e.target.value)}>
                      {YEARS.map(y => <option key={y}>{y}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              <div className="ae-form-row">
                {/* Subject */}
                <div className="ae-field">
                  <label className="ae-label">Subject <span className="ae-req">*</span></label>
                  <div className="ae-input-wrap">
                    <svg className="ae-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                    </svg>
                    <select id="ae-subject"
                      className={`ae-control${errors.subject ? ' ae-error' : ''}`}
                      value={hdr.subject} onChange={e => setH('subject', e.target.value)}>
                      <option value="">— Select Subject —</option>
                      {SUBJECTS.map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                  {errors.subject && <span className="ae-err">⚠ {errors.subject}</span>}
                </div>

                {/* Staff Name */}
                <div className="ae-field">
                  <label className="ae-label">
                    Marked By
                    <span className="ae-auto-tag">Auto</span>
                  </label>
                  <div className="ae-input-wrap">
                    <svg className="ae-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                    </svg>
                    <input id="ae-markedby" className="ae-control"
                      value={hdr.markedBy} onChange={e => setH('markedBy', e.target.value)} />
                  </div>
                </div>
              </div>
            </div>

            {/* ══ SINGLE ENTRY MODE ══ */}
            {mode === 'single' && (
              <form className="ae-single-form" onSubmit={handleSaveSingle} noValidate>
                <div className="ae-single-divider">
                  <span>Student Details</span>
                </div>
                <div className="ae-form-row">
                  {/* Register No */}
                  <div className="ae-field">
                    <label className="ae-label">Register Number <span className="ae-req">*</span></label>
                    <div className="ae-input-wrap">
                      <svg className="ae-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="4" width="18" height="16" rx="2"/>
                        <line x1="7" y1="8" x2="17" y2="8"/><line x1="7" y1="12" x2="17" y2="12"/>
                        <line x1="7" y1="16" x2="13" y2="16"/>
                      </svg>
                      <input id="ae-regNo" className={`ae-control${errors.regNo ? ' ae-error' : ''}`}
                        placeholder="e.g. 22CS001" value={single.regNo}
                        onChange={e => setS('regNo', e.target.value)}
                        list="ae-roster-list" autoComplete="off" />
                      <datalist id="ae-roster-list">
                        {(STUDENT_ROSTER[hdr.department] || []).map(s =>
                          <option key={s.regNo} value={s.regNo} label={s.name} />
                        )}
                      </datalist>
                    </div>
                    {errors.regNo && <span className="ae-err">⚠ {errors.regNo}</span>}
                  </div>

                  {/* Student Name */}
                  <div className="ae-field">
                    <label className="ae-label">Student Name <span className="ae-req">*</span></label>
                    <div className="ae-input-wrap">
                      <svg className="ae-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                      </svg>
                      <input id="ae-studentName" className={`ae-control${errors.studentName ? ' ae-error' : ''}`}
                        placeholder="Enter student full name" value={single.studentName}
                        onChange={e => setS('studentName', e.target.value)} />
                    </div>
                    {errors.studentName && <span className="ae-err">⚠ {errors.studentName}</span>}
                  </div>
                </div>

                {/* Status Radio */}
                <div className="ae-field">
                  <label className="ae-label">Attendance Status <span className="ae-req">*</span></label>
                  <div className="ae-status-group">
                    {STATUSES.map(s => {
                      const cfg = STATUS_CFG[s];
                      return (
                        <label key={s}
                          className={`ae-status-opt ae-opt-${s.toLowerCase()}${single.status === s ? ' ae-opt-active' : ''}`}
                          style={single.status === s ? { '--opt-clr': cfg.color, '--opt-bg': cfg.bg } : {}}>
                          <input type="radio" name="ae-status" value={s}
                            checked={single.status === s} onChange={() => setS('status', s)} />
                          <span className="ae-opt-icon">{cfg.icon}</span>
                          <span className="ae-opt-label">{s}</span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.status && <span className="ae-err">⚠ {errors.status}</span>}
                </div>

                {/* Buttons */}
                <div className="ae-btn-row">
                  <button id="ae-save-single" type="submit" className="ae-btn-primary" disabled={saving}>
                    {saving
                      ? <><span className="ae-spinner" />Saving…</>
                      : editId
                        ? <><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v13a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>Update Record</>
                        : <><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>Save Attendance</>
                    }
                  </button>
                  <button id="ae-clear-single" type="button" className="ae-btn-outline"
                    onClick={() => { setSingle({ regNo: '', studentName: '', status: 'Present' }); setErrors({}); if (editId) cancelEdit(); }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.85"/>
                    </svg>
                    Clear
                  </button>
                </div>
              </form>
            )}

            {/* ══ BULK ENTRY MODE ══ */}
            {mode === 'bulk' && (
              <div className="ae-bulk-section">
                <div className="ae-bulk-divider">
                  <span>Bulk Student List — {hdr.department}</span>
                  <span className="ae-bulk-count">{selectedCount} / {bulkStudents.length} selected</span>
                </div>

                {/* Quick Action Buttons */}
                <div className="ae-quick-actions">
                  <span className="ae-qa-label">Quick Mark:</span>
                  {STATUSES.map(s => {
                    const cfg = STATUS_CFG[s];
                    return (
                      <button key={s} className="ae-qa-btn"
                        style={{ '--qa-clr': cfg.color, '--qa-bg': cfg.bg }}
                        onClick={() => markAll(s)}>
                        {cfg.icon} All {s}
                      </button>
                    );
                  })}
                </div>

                {errors.bulk && <div className="ae-bulk-error">⚠ {errors.bulk}</div>}

                {/* Bulk Table */}
                <div className="ae-bulk-tbl-wrap">
                  <table className="ae-bulk-table">
                    <thead>
                      <tr>
                        <th className="ae-bulk-check-col">
                          <label className="ae-checkbox-wrap">
                            <input type="checkbox" checked={allSelected}
                              ref={el => { if (el) el.indeterminate = someSelected && !allSelected; }}
                              onChange={toggleAllSelected} />
                            <span className="ae-checkmark" />
                          </label>
                        </th>
                        <th>#</th>
                        <th>Register No</th>
                        <th>Student Name</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bulkStudents.length === 0 && (
                        <tr><td colSpan={5} className="ae-bulk-empty">No students found for {hdr.department}</td></tr>
                      )}
                      {bulkStudents.map((s, idx) => {
                        const cfg = STATUS_CFG[s.status] || {};
                        return (
                          <tr key={s.regNo} className={s.selected ? 'ae-bulk-row--selected' : 'ae-bulk-row--dim'}>
                            <td>
                              <label className="ae-checkbox-wrap">
                                <input type="checkbox" checked={s.selected} onChange={() => toggleOne(s.regNo)} />
                                <span className="ae-checkmark" />
                              </label>
                            </td>
                            <td className="ae-bulk-idx">{idx + 1}</td>
                            <td>
                              <span className="ae-bulk-reg">{s.regNo}</span>
                            </td>
                            <td>
                              <div className="ae-bulk-student">
                                <div className="ae-avatar">{s.name.charAt(0)}</div>
                                {s.name}
                              </div>
                            </td>
                            <td>
                              <select
                                className="ae-bulk-status-select"
                                style={{ '--bs-clr': cfg.color, '--bs-bg': cfg.bg }}
                                value={s.status}
                                onChange={e => setBulkStatus(s.regNo, e.target.value)}
                                disabled={!s.selected}>
                                {STATUSES.map(st => <option key={st}>{st}</option>)}
                              </select>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Bulk Save */}
                <div className="ae-btn-row ae-bulk-btn-row">
                  <button id="ae-save-bulk" className="ae-btn-primary" onClick={handleSaveBulk} disabled={saving || !someSelected}>
                    {saving
                      ? <><span className="ae-spinner" />Saving…</>
                      : <><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>Save Bulk Attendance ({selectedCount})</>
                    }
                  </button>
                  <button className="ae-btn-outline" onClick={() => setBulkStudents(arr => arr.map(s => ({ ...s, status: 'Present', selected: true })))}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.85"/>
                    </svg>
                    Reset
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* ── Attendance Records Table ── */}
          <section className="ae-card ae-table-card">
            <div className="ae-table-head">
              <div>
                <h2 className="ae-card-title">📋 Attendance Records</h2>
                <p className="ae-card-sub">{processed.length} record{processed.length !== 1 ? 's' : ''} found</p>
              </div>
              <div className="ae-table-controls">
                {/* Search */}
                <div className="ae-search-wrap">
                  <svg className="ae-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                  </svg>
                  <input id="ae-search" className="ae-search-input" placeholder="Search Reg No / Name…"
                    value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
                  {search && <button className="ae-search-clear" onClick={() => { setSearch(''); setPage(1); }}>✕</button>}
                </div>

                {/* Filters */}
                <select id="ae-filter-subject" className="ae-filter" value={subjectFilter}
                  onChange={e => { setSubjectFilter(e.target.value); setPage(1); }}>
                  <option value="">All Subjects</option>
                  {SUBJECTS.map(s => <option key={s}>{s}</option>)}
                </select>
                <input id="ae-filter-date" type="date" className="ae-filter ae-date-filter"
                  value={dateFilter} onChange={e => { setDateFilter(e.target.value); setPage(1); }} />
                <select id="ae-filter-status" className="ae-filter" value={statusFilter}
                  onChange={e => { setStatusFilter(e.target.value); setPage(1); }}>
                  <option value="">All Statuses</option>
                  {STATUSES.map(s => <option key={s}>{s}</option>)}
                </select>
                {(search || subjectFilter || dateFilter || statusFilter) && (
                  <button className="ae-clear-filters"
                    onClick={() => { setSearch(''); setSubjectFilter(''); setDateFilter(''); setStatusFilter(''); setPage(1); }}>
                    ✕ Clear
                  </button>
                )}
              </div>
            </div>

            {/* Status Legend */}
            <div className="ae-legend">
              {STATUSES.map(s => {
                const cfg = STATUS_CFG[s];
                return (
                  <span key={s} className={`ae-legend-chip ae-badge ${cfg.cls}`}>{cfg.icon} {s}</span>
                );
              })}
            </div>

            {/* Table */}
            <div className="ae-tbl-wrap">
              <table className="ae-table">
                <thead>
                  <tr>
                    {[
                      { col: 'date',        label: 'Date'         },
                      { col: 'regNo',       label: 'Reg No'       },
                      { col: 'studentName', label: 'Student Name' },
                      { col: 'department',  label: 'Department'   },
                      { col: 'subject',     label: 'Subject'      },
                      { col: 'status',      label: 'Status'       },
                      { col: 'markedBy',    label: 'Marked By'    },
                    ].map(({ col, label }) => (
                      <th key={col} className="ae-th-sort" onClick={() => toggleSort(col)}>
                        {label} <SortIcon col={col} />
                      </th>
                    ))}
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.length === 0 && (
                    <tr>
                      <td colSpan={8}>
                        <div className="ae-empty-state">
                          <span className="ae-empty-icon">📭</span>
                          <h3>No Records Found</h3>
                          <p>
                            {search || subjectFilter || dateFilter || statusFilter
                              ? 'Try adjusting your search or filters.'
                              : 'Start marking attendance using the form above.'}
                          </p>
                          {(search || subjectFilter || dateFilter || statusFilter) && (
                            <button className="ae-btn-ghost" onClick={() => { setSearch(''); setSubjectFilter(''); setDateFilter(''); setStatusFilter(''); }}>
                              Clear All Filters
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                  {paginated.map(rec => (
                    <tr key={rec.id} className={`ae-tr${editId === rec.id ? ' ae-tr--editing' : ''}`}>
                      <td className="ae-date-cell">
                        {new Date(rec.date + 'T00:00:00').toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                      </td>
                      <td><span className="ae-reg-code">{rec.regNo}</span></td>
                      <td>
                        <div className="ae-name-cell">
                          <div className="ae-avatar">{rec.studentName.charAt(0).toUpperCase()}</div>
                          <span>{rec.studentName}</span>
                        </div>
                      </td>
                      <td><span className="ae-dept-chip">{rec.department}</span></td>
                      <td className="ae-subject-cell">{rec.subject}</td>
                      <td><StatusBadge status={rec.status} /></td>
                      <td className="ae-staff-cell">{rec.markedBy}</td>
                      <td>
                        <div className="ae-actions">
                          <button className="ae-act-btn ae-act-edit" onClick={() => startEdit(rec)} title="Edit">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                            </svg>
                            Edit
                          </button>
                          <button className="ae-act-btn ae-act-del" onClick={() => confirmDelete(rec.id)} title="Delete">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <polyline points="3 6 5 6 21 6"/>
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                            </svg>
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
            {totalPages > 1 && (
              <div className="ae-pagination">
                <span className="ae-pg-info">
                  Showing {((safePage - 1) * ITEMS_PER_PAGE) + 1}–{Math.min(safePage * ITEMS_PER_PAGE, processed.length)} of {processed.length}
                </span>
                <div className="ae-pg-btns">
                  <button className="ae-pg-btn" disabled={safePage === 1}
                    onClick={() => setPage(p => Math.max(1, p - 1))}>‹ Prev</button>
                  {Array.from({ length: totalPages }, (_, i) => (
                    <button key={i}
                      className={`ae-pg-btn${safePage === i + 1 ? ' ae-pg-active' : ''}`}
                      onClick={() => setPage(i + 1)}>{i + 1}</button>
                  ))}
                  <button className="ae-pg-btn" disabled={safePage === totalPages}
                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}>Next ›</button>
                </div>
              </div>
            )}
          </section>
        </main>
      </div>

      {/* ── Delete Confirmation Modal ── */}
      {deleteTarget && (
        <div className="ae-modal-overlay" onClick={() => setDeleteTarget(null)}>
          <div className="ae-modal" onClick={e => e.stopPropagation()}>
            <div className="ae-modal-icon">🗑️</div>
            <h3 className="ae-modal-title">Delete Record?</h3>
            <p className="ae-modal-msg">This attendance record will be permanently deleted. This action cannot be undone.</p>
            <div className="ae-modal-btns">
              <button className="ae-btn-danger" onClick={executeDelete}>Yes, Delete</button>
              <button className="ae-btn-outline" onClick={() => setDeleteTarget(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
