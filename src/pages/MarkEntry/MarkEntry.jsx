import { useState, useMemo, useRef, useEffect } from 'react';
import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import './MarkEntry.css';
import { getStorage, setStorage } from '../../utils/storage';

/* ─── Constants ────────────────────────────────────────── */
const SUBJECT_LIST = [
  'Mathematics', 'Data Structures', 'Database Systems',
  'Operating Systems', 'Computer Networks', 'Digital Electronics',
  'Compiler Design', 'Artificial Intelligence', 'Machine Learning',
  'Web Technologies', 'Software Engineering', 'Computer Architecture',
];

const STUDENT_LOOKUP = {
  '22CS001': 'Arun Kumar',
  '22CS002': 'Priya Sharma',
  '22CS003': 'Rahul Verma',
  '22CS004': 'Sneha Patel',
  '22CS005': 'Karthik Raj',
  '22CS006': 'Divya Nair',
  '22CS007': 'Mohan Das',
  '22CS008': 'Lakshmi Suresh',
  '22ME001': 'Aditya Singh',
  '22ME002': 'Pooja Menon',
  '22EC001': 'Vijay Kumar',
  '22EC002': 'Anitha Ravi',
};

const SEED_RECORDS = [
  { id: 1, regNo: '22CS001', studentName: 'Arun Kumar',    subject: 'Mathematics',       internal: 35, external: 52, total: 87, grade: 'A+', date: '05-06-2026' },
  { id: 2, regNo: '22CS002', studentName: 'Priya Sharma',  subject: 'Data Structures',   internal: 38, external: 55, total: 93, grade: 'O',  date: '05-06-2026' },
  { id: 3, regNo: '22CS003', studentName: 'Rahul Verma',   subject: 'Database Systems',  internal: 28, external: 40, total: 68, grade: 'B+', date: '04-06-2026' },
  { id: 4, regNo: '22CS004', studentName: 'Sneha Patel',   subject: 'Computer Networks', internal: 22, external: 35, total: 57, grade: 'B',  date: '04-06-2026' },
  { id: 5, regNo: '22CS005', studentName: 'Karthik Raj',   subject: 'Operating Systems', internal: 18, external: 28, total: 46, grade: 'RA', date: '03-06-2026' },
  { id: 6, regNo: '22ME001', studentName: 'Aditya Singh',  subject: 'Mathematics',       internal: 40, external: 58, total: 98, grade: 'O',  date: '03-06-2026' },
  { id: 7, regNo: '22EC001', studentName: 'Vijay Kumar',   subject: 'Digital Electronics',internal: 30, external: 45, total: 75, grade: 'A',  date: '02-06-2026' },
];

const ITEMS_PER_PAGE = 6;

/* ─── Helpers ──────────────────────────────────────────── */
function calcGrade(total) {
  if (total >= 90) return 'O';
  if (total >= 80) return 'A+';
  if (total >= 70) return 'A';
  if (total >= 60) return 'B+';
  if (total >= 50) return 'B';
  return 'RA';
}

function todayStr() {
  const d = new Date();
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

const GRADE_META = {
  O:   { cls: 'g-o',   label: 'Outstanding' },
  'A+':{ cls: 'g-aplus',label: 'Excellent'  },
  A:   { cls: 'g-a',   label: 'Very Good'   },
  'B+':{ cls: 'g-bplus',label: 'Good'       },
  B:   { cls: 'g-b',   label: 'Average'     },
  RA:  { cls: 'g-ra',  label: 'Re-Appear'   },
};

const EMPTY_FORM = {
  regNo: '', studentName: '', subject: '',
  internal: '', external: '',
};

/* ─── Stat Card ────────────────────────────────────────── */
function StatCard({ icon, label, value, sub, accent }) {
  return (
    <div className="me-stat-card" style={{ '--accent': accent }}>
      <div className="me-stat-icon">{icon}</div>
      <div className="me-stat-body">
        <span className="me-stat-label">{label}</span>
        <span className="me-stat-value">{value}</span>
        <span className="me-stat-sub">{sub}</span>
      </div>
    </div>
  );
}

/* ─── Main Component ───────────────────────────────────── */
export default function MarkEntry() {
  const formRef = useRef(null);

  /* Records state – seeded from storage or defaults */
  const [records, setRecords] = useState(() => {
    const stored = getStorage('staffMarks', []);
    return stored.length > 0 ? stored : SEED_RECORDS;
  });

  /* Persist on change */
  useEffect(() => {
    setStorage('staffMarks', records);
  }, [records]);

  /* Form state */
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [editId, setEditId] = useState(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  /* Table controls */
  const [search, setSearch]       = useState('');
  const [subjectFilter, setSubjectFilter] = useState('');
  const [sortCol, setSortCol]     = useState('date');
  const [sortDir, setSortDir]     = useState('desc');
  const [page, setPage]           = useState(1);

  /* Delete confirm modal */
  const [deleteTarget, setDeleteTarget] = useState(null);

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

  /* Auto-computed values */
  const autoTotal = (Number(form.internal || 0) + Number(form.external || 0));
  const autoGrade = calcGrade(autoTotal);

  /* Auto-fill student name when regNo changes */
  function handleRegNoChange(val) {
    const name = STUDENT_LOOKUP[val.toUpperCase()] || '';
    setForm(f => ({ ...f, regNo: val.toUpperCase(), studentName: name }));
    if (errors.regNo) setErrors(e => ({ ...e, regNo: '' }));
  }

  function setF(key, val) {
    setForm(f => ({ ...f, [key]: val }));
    if (errors[key]) setErrors(e => ({ ...e, [key]: '' }));
  }

  /* ── Validation ── */
  function validate() {
    const e = {};
    if (!form.regNo.trim()) e.regNo = 'Register number is required';
    if (!form.studentName.trim()) e.studentName = 'Student name is required';
    if (!form.subject) e.subject = 'Please select a subject';
    const intVal = Number(form.internal);
    const extVal = Number(form.external);
    if (form.internal === '' || isNaN(intVal) || intVal < 0 || intVal > 40)
      e.internal = 'Internal marks must be between 0 and 40';
    if (form.external === '' || isNaN(extVal) || extVal < 0 || extVal > 60)
      e.external = 'External marks must be between 0 and 60';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  /* ── Save handler ── */
  function handleSave(e) {
    e.preventDefault();
    if (!validate()) return;

    const total = Number(form.internal) + Number(form.external);
    const record = {
      id:          editId ?? Date.now(),
      regNo:       form.regNo.trim(),
      studentName: form.studentName.trim(),
      subject:     form.subject,
      internal:    Number(form.internal),
      external:    Number(form.external),
      total,
      grade:       calcGrade(total),
      date:        todayStr(),
    };

    if (editId) {
      setRecords(arr => arr.map(r => r.id === editId ? record : r));
      setEditId(null);
    } else {
      setRecords(arr => [record, ...arr]);
    }

    setForm(EMPTY_FORM);
    setErrors({});
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
    setPage(1);
  }

  function clearForm() {
    setForm(EMPTY_FORM);
    setErrors({});
    setEditId(null);
  }

  function startEdit(rec) {
    setEditId(rec.id);
    setForm({
      regNo: rec.regNo,
      studentName: rec.studentName,
      subject: rec.subject,
      internal: String(rec.internal),
      external: String(rec.external),
    });
    setErrors({});
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ── Delete ── */
  function confirmDelete(id) { setDeleteTarget(id); }
  function executeDelete() {
    setRecords(arr => arr.filter(r => r.id !== deleteTarget));
    if (editId === deleteTarget) clearForm();
    setDeleteTarget(null);
  }

  /* ── Sort ── */
  function toggleSort(col) {
    if (sortCol === col) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortCol(col); setSortDir('asc'); }
  }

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

    arr.sort((a, b) => {
      let av = a[sortCol] ?? '', bv = b[sortCol] ?? '';
      if (typeof av === 'string') av = av.toLowerCase();
      if (typeof bv === 'string') bv = bv.toLowerCase();
      if (av < bv) return sortDir === 'asc' ? -1 : 1;
      if (av > bv) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return arr;
  }, [records, search, subjectFilter, sortCol, sortDir]);

  const totalPages = Math.max(1, Math.ceil(processed.length / ITEMS_PER_PAGE));
  const safePage   = Math.min(page, totalPages);
  const paginated  = processed.slice((safePage - 1) * ITEMS_PER_PAGE, safePage * ITEMS_PER_PAGE);

  /* ── Stats ── */
  const stats = useMemo(() => {
    if (!records.length) return { total: 0, avg: '0.0', highest: 0, passRate: '0' };
    const totals   = records.map(r => r.total);
    const sum      = totals.reduce((s, v) => s + v, 0);
    const highest  = Math.max(...totals);
    const passed   = records.filter(r => r.grade !== 'RA').length;
    return {
      total: records.length,
      avg: (sum / records.length).toFixed(1),
      highest,
      passRate: ((passed / records.length) * 100).toFixed(0),
    };
  }, [records]);

  function SortIcon({ col }) {
    if (sortCol !== col) return <span className="me-sort neutral">⇅</span>;
    return <span className="me-sort active">{sortDir === 'asc' ? '↑' : '↓'}</span>;
  }

  return (
    <div className="page-shell me-shell">
      <Header title="Mark Entry" />
      <div className="dashboard-layout me-layout">
        <Sidebar items={menuItems} />
        <main className="content-area me-main">

          {/* ── Page Header ── */}
          <div className="me-page-header">
            <div>
              <h1 className="me-page-title">✏️ Staff Mark Entry</h1>
              <p className="me-page-sub">Enter and manage student marks for all subjects</p>
            </div>
            <div className="me-hdr-right">
              <span className="me-record-badge">{records.length} Total Records</span>
            </div>
          </div>

          {/* ── Stats Row ── */}
          <div className="me-stats-grid">
            <StatCard icon="📝" label="Total Records"  value={stats.total}       sub="Mark entries saved"    accent="#5B0AA8" />
            <StatCard icon="📊" label="Average Score"  value={stats.avg}         sub="Out of 100"            accent="#0891b2" />
            <StatCard icon="🏆" label="Highest Score"  value={stats.highest}     sub="Best performance"      accent="#16a34a" />
            <StatCard icon="✅" label="Pass Rate"       value={`${stats.passRate}%`} sub="Students who passed" accent="#ea580c" />
          </div>

          {/* ── Success Toast ── */}
          {saveSuccess && (
            <div className="me-toast">
              <span>✅</span>
              <span>{editId ? 'Marks updated successfully!' : 'Marks saved successfully!'}</span>
            </div>
          )}

          {/* ── Form Card ── */}
          <section className="me-card me-form-card" ref={formRef}>
            <div className="me-card-head">
              <div>
                <h2 className="me-card-title">
                  {editId ? '✏️ Edit Mark Record' : '➕ Enter Student Marks'}
                </h2>
                <p className="me-card-sub">
                  {editId ? 'Update the selected mark record below.' : 'Fill in all fields and click Save Marks.'}
                </p>
              </div>
              {editId && (
                <button className="me-btn-ghost" onClick={clearForm}>
                  ✕ Cancel Edit
                </button>
              )}
            </div>

            <form className="me-form" onSubmit={handleSave} noValidate>
              {/* Row 1: RegNo + Student Name */}
              <div className="me-form-row">
                <div className="me-field">
                  <label className="me-label">
                    Register Number <span className="me-req">*</span>
                  </label>
                  <div className="me-input-wrap">
                    <svg className="me-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                    </svg>
                    <input
                      id="me-regNo"
                      className={`me-control${errors.regNo ? ' me-error' : ''}`}
                      placeholder="e.g. 22CS001"
                      value={form.regNo}
                      onChange={e => handleRegNoChange(e.target.value)}
                      list="me-reg-list"
                      autoComplete="off"
                    />
                    <datalist id="me-reg-list">
                      {Object.keys(STUDENT_LOOKUP).map(k => <option key={k} value={k} />)}
                    </datalist>
                  </div>
                  {errors.regNo && <span className="me-err">{errors.regNo}</span>}
                </div>

                <div className="me-field">
                  <label className="me-label">
                    Student Name <span className="me-req">*</span>
                  </label>
                  <div className="me-input-wrap">
                    <svg className="me-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                    </svg>
                    <input
                      id="me-studentName"
                      className={`me-control${errors.studentName ? ' me-error' : ''}`}
                      placeholder="Auto-filled or enter manually"
                      value={form.studentName}
                      onChange={e => setF('studentName', e.target.value)}
                    />
                    {form.studentName && STUDENT_LOOKUP[form.regNo] === form.studentName && (
                      <span className="me-auto-badge">Auto</span>
                    )}
                  </div>
                  {errors.studentName && <span className="me-err">{errors.studentName}</span>}
                </div>
              </div>

              {/* Row 2: Subject */}
              <div className="me-form-row me-form-row--single">
                <div className="me-field">
                  <label className="me-label">
                    Subject <span className="me-req">*</span>
                  </label>
                  <div className="me-input-wrap">
                    <svg className="me-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                    </svg>
                    <select
                      id="me-subject"
                      className={`me-control${errors.subject ? ' me-error' : ''}`}
                      value={form.subject}
                      onChange={e => setF('subject', e.target.value)}
                    >
                      <option value="">— Select Subject —</option>
                      {SUBJECT_LIST.map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                  {errors.subject && <span className="me-err">{errors.subject}</span>}
                </div>
              </div>

              {/* Row 3: Internal + External */}
              <div className="me-form-row">
                <div className="me-field">
                  <label className="me-label">
                    Internal Mark <span className="me-req">*</span>
                    <span className="me-range">(0 – 40)</span>
                  </label>
                  <div className="me-input-wrap">
                    <svg className="me-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                    </svg>
                    <input
                      id="me-internal"
                      type="number" min="0" max="40"
                      className={`me-control${errors.internal ? ' me-error' : ''}`}
                      placeholder="0 – 40"
                      value={form.internal}
                      onChange={e => setF('internal', e.target.value)}
                    />
                  </div>
                  {errors.internal && <span className="me-err">{errors.internal}</span>}
                  {form.internal !== '' && !errors.internal && (
                    <div className="me-mini-progress">
                      <div
                        className="me-mini-fill"
                        style={{ width: `${Math.min((Number(form.internal) / 40) * 100, 100)}%` }}
                      />
                    </div>
                  )}
                </div>

                <div className="me-field">
                  <label className="me-label">
                    External Mark <span className="me-req">*</span>
                    <span className="me-range">(0 – 60)</span>
                  </label>
                  <div className="me-input-wrap">
                    <svg className="me-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                    </svg>
                    <input
                      id="me-external"
                      type="number" min="0" max="60"
                      className={`me-control${errors.external ? ' me-error' : ''}`}
                      placeholder="0 – 60"
                      value={form.external}
                      onChange={e => setF('external', e.target.value)}
                    />
                  </div>
                  {errors.external && <span className="me-err">{errors.external}</span>}
                  {form.external !== '' && !errors.external && (
                    <div className="me-mini-progress">
                      <div
                        className="me-mini-fill me-mini-fill--ext"
                        style={{ width: `${Math.min((Number(form.external) / 60) * 100, 100)}%` }}
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Auto-calculated Total + Grade */}
              {(form.internal !== '' || form.external !== '') && (
                <div className="me-auto-row">
                  <div className="me-auto-col">
                    <span className="me-auto-label">Total Marks (Auto)</span>
                    <span className="me-auto-total">{autoTotal}</span>
                    <span className="me-auto-max">/100</span>
                  </div>
                  <div className="me-auto-divider" />
                  <div className="me-auto-col me-auto-col--center">
                    <span className="me-auto-label">Grade (Auto)</span>
                    <span className={`me-grade-pill ${GRADE_META[autoGrade]?.cls || ''}`}>
                      {autoGrade}
                    </span>
                    <span className="me-grade-name">{GRADE_META[autoGrade]?.label}</span>
                  </div>
                  <div className="me-auto-divider" />
                  <div className="me-auto-col me-auto-col--bar">
                    <span className="me-auto-label">Score Bar</span>
                    <div className="me-score-bar">
                      <div
                        className="me-score-fill"
                        style={{ width: `${Math.min(autoTotal, 100)}%` }}
                      />
                    </div>
                    <span className="me-score-pct">{Math.min(autoTotal, 100)}%</span>
                  </div>
                </div>
              )}

              {/* Buttons */}
              <div className="me-btn-row">
                <button type="submit" id="me-save-btn" className="me-btn-primary">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v13a2 2 0 0 1-2 2z"/>
                    <polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>
                  </svg>
                  {editId ? 'Update Marks' : 'Save Marks'}
                </button>
                <button type="button" id="me-clear-btn" className="me-btn-outline" onClick={clearForm}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="1 4 1 10 7 10"/>
                    <path d="M3.51 15a9 9 0 1 0 .49-3.85"/>
                  </svg>
                  Clear Form
                </button>
              </div>
            </form>
          </section>

          {/* ── Marks Table ── */}
          <section className="me-card me-table-card">
            {/* Table header controls */}
            <div className="me-table-head">
              <div>
                <h2 className="me-card-title">📋 Saved Mark Records</h2>
                <p className="me-card-sub">
                  {processed.length} record{processed.length !== 1 ? 's' : ''} found
                  {subjectFilter && ` · ${subjectFilter}`}
                </p>
              </div>
              <div className="me-table-controls">
                <div className="me-search-wrap">
                  <svg className="me-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                  </svg>
                  <input
                    id="me-search"
                    className="me-search"
                    placeholder="Search by Reg No / Name…"
                    value={search}
                    onChange={e => { setSearch(e.target.value); setPage(1); }}
                  />
                  {search && (
                    <button className="me-search-clear" onClick={() => { setSearch(''); setPage(1); }}>✕</button>
                  )}
                </div>
                <select
                  id="me-subject-filter"
                  className="me-filter-select"
                  value={subjectFilter}
                  onChange={e => { setSubjectFilter(e.target.value); setPage(1); }}
                >
                  <option value="">All Subjects</option>
                  {SUBJECT_LIST.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>

            {/* Grade legend */}
            <div className="me-grade-legend">
              {Object.entries(GRADE_META).map(([g, m]) => (
                <span key={g} className={`me-grade-pill me-grade-pill--sm ${m.cls}`}>{g} – {m.label}</span>
              ))}
            </div>

            {/* Table */}
            <div className="me-tbl-wrap">
              <table className="me-table">
                <thead>
                  <tr>
                    {[
                      { col: 'regNo',       label: 'Reg No' },
                      { col: 'studentName', label: 'Student Name' },
                      { col: 'subject',     label: 'Subject' },
                      { col: 'internal',    label: 'Internal' },
                      { col: 'external',    label: 'External' },
                      { col: 'total',       label: 'Total' },
                      { col: 'grade',       label: 'Grade' },
                      { col: 'date',        label: 'Date' },
                    ].map(({ col, label }) => (
                      <th key={col} className="me-sortable" onClick={() => toggleSort(col)}>
                        {label} <SortIcon col={col} />
                      </th>
                    ))}
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.length === 0 && (
                    <tr>
                      <td colSpan={9} className="me-empty-cell">
                        <div className="me-empty-state">
                          <span className="me-empty-icon">📭</span>
                          <p>No records found{search ? ` for "${search}"` : ''}.</p>
                          {(search || subjectFilter) && (
                            <button className="me-btn-ghost" onClick={() => { setSearch(''); setSubjectFilter(''); }}>
                              Clear Filters
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                  {paginated.map(r => {
                    const gm = GRADE_META[r.grade] || GRADE_META['RA'];
                    return (
                      <tr key={r.id} className={editId === r.id ? 'me-row--editing' : ''}>
                        <td>
                          <span className="me-reg-badge">{r.regNo}</span>
                        </td>
                        <td className="me-name-cell">{r.studentName}</td>
                        <td>
                          <span className="me-subject-pill">{r.subject}</span>
                        </td>
                        <td>
                          <div className="me-mark-col">
                            <span>{r.internal}<span className="me-max">/40</span></span>
                            <div className="me-bar">
                              <div className="me-bar-fill me-bar-fill--int" style={{ width: `${(r.internal / 40) * 100}%` }} />
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className="me-mark-col">
                            <span>{r.external}<span className="me-max">/60</span></span>
                            <div className="me-bar">
                              <div className="me-bar-fill me-bar-fill--ext" style={{ width: `${(r.external / 60) * 100}%` }} />
                            </div>
                          </div>
                        </td>
                        <td><strong className="me-total">{r.total}</strong></td>
                        <td>
                          <span className={`me-grade-pill ${gm.cls}`}>{r.grade}</span>
                        </td>
                        <td className="me-date-cell">{r.date}</td>
                        <td>
                          <div className="me-actions">
                            <button
                              className="me-action-btn me-edit-btn"
                              onClick={() => startEdit(r)}
                              title="Edit"
                            >
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                              </svg>
                              Edit
                            </button>
                            <button
                              className="me-action-btn me-del-btn"
                              onClick={() => confirmDelete(r.id)}
                              title="Delete"
                            >
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="3 6 5 6 21 6"/>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                              </svg>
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
              <div className="me-pagination">
                <span className="me-pg-info">
                  Showing {((safePage - 1) * ITEMS_PER_PAGE) + 1}–{Math.min(safePage * ITEMS_PER_PAGE, processed.length)} of {processed.length}
                </span>
                <div className="me-pg-btns">
                  <button
                    className="me-pg-btn"
                    disabled={safePage === 1}
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                  >‹ Prev</button>
                  {Array.from({ length: totalPages }, (_, i) => (
                    <button
                      key={i}
                      className={`me-pg-btn${safePage === i + 1 ? ' me-pg-active' : ''}`}
                      onClick={() => setPage(i + 1)}
                    >{i + 1}</button>
                  ))}
                  <button
                    className="me-pg-btn"
                    disabled={safePage === totalPages}
                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  >Next ›</button>
                </div>
              </div>
            )}
          </section>

          {/* ── Grade Scale Reference Card ── */}
          <section className="me-card me-scale-card">
            <h2 className="me-card-title">📐 Grading Scale Reference</h2>
            <p className="me-card-sub">University-standard grading criteria (out of 100)</p>
            <div className="me-scale-grid">
              {[
                { range: '90 – 100', grade: 'O',   label: 'Outstanding', cls: 'g-o'    },
                { range: '80 – 89',  grade: 'A+',  label: 'Excellent',   cls: 'g-aplus'},
                { range: '70 – 79',  grade: 'A',   label: 'Very Good',   cls: 'g-a'    },
                { range: '60 – 69',  grade: 'B+',  label: 'Good',        cls: 'g-bplus'},
                { range: '50 – 59',  grade: 'B',   label: 'Average',     cls: 'g-b'    },
                { range: 'Below 50', grade: 'RA',  label: 'Re-Appear',   cls: 'g-ra'   },
              ].map(item => (
                <div key={item.grade} className="me-scale-item">
                  <span className={`me-grade-pill me-grade-pill--lg ${item.cls}`}>{item.grade}</span>
                  <div className="me-scale-info">
                    <strong>{item.label}</strong>
                    <span>{item.range}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>

      {/* ── Delete Confirmation Modal ── */}
      {deleteTarget && (
        <div className="me-modal-overlay" onClick={() => setDeleteTarget(null)}>
          <div className="me-modal" onClick={e => e.stopPropagation()}>
            <div className="me-modal-icon">🗑️</div>
            <h3 className="me-modal-title">Delete Record?</h3>
            <p className="me-modal-msg">
              This action cannot be undone. The mark record will be permanently deleted.
            </p>
            <div className="me-modal-btns">
              <button className="me-btn-danger" onClick={executeDelete}>Yes, Delete</button>
              <button className="me-btn-outline" onClick={() => setDeleteTarget(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
