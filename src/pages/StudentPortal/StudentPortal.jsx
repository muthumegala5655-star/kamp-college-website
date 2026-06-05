import { useState, useEffect } from 'react';
import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import ProfileCard from '../../components/ProfileCard/ProfileCard';
import './StudentPortal.css';
import { getStorage, setStorage } from '../../utils/storage';

function StudentPortal() {
  const roll = sessionStorage.getItem('studentRoll') || '2025CS001';
  const details = {
    Name: 'Student User',
    Department: 'Computer Science Engineering',
    Year: 'III Year',
    Section: 'A',
    'Roll Number': roll,
    CGPA: '8.7',
    Attendance: '92%',
  };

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

  // Student list state
  const [students, setStudents] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Form inputs
  const [studentId, setStudentId] = useState('');
  const [studentName, setStudentName] = useState('');
  const [year, setYear] = useState('I Year');
  const [category, setCategory] = useState('dayscholar');
  const [status, setStatus] = useState('Active');
  const [section, setSection] = useState('A');
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});

  // Initialize student list from localStorage
  useEffect(() => {
    const stored = getStorage('portal_students', null);
    if (!stored) {
      const defaultStudents = [
        { id: '2025CS001', name: 'Student User', year: 'III Year', category: 'dayscholar', status: 'Active', section: 'A' },
        { id: '2025CS002', name: 'Alice Johnson', year: 'III Year', category: 'hostel', status: 'Active', section: 'B' },
        { id: '2025CS003', name: 'Bob Smith', year: 'II Year', category: 'scholarship student', status: 'Active', section: 'A' }
      ];
      setStorage('portal_students', defaultStudents);
      setStudents(defaultStudents);
    } else {
      setStudents(stored);
    }
  }, []);

  const openAddModal = () => {
    setEditingId(null);
    setStudentId('');
    setStudentName('');
    setYear('I Year');
    setCategory('dayscholar');
    setStatus('Active');
    setSection('A');
    setErrors({});
    setIsModalOpen(true);
  };

  const openEditModal = (student) => {
    setEditingId(student.id);
    setStudentId(student.id);
    setStudentName(student.name);
    setYear(student.year);
    setCategory(student.category);
    setStatus(student.status);
    setSection(student.section);
    setErrors({});
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this student record?')) {
      const updated = students.filter(s => s.id !== id);
      setStudents(updated);
      setStorage('portal_students', updated);
      showToast('Student record deleted successfully.');
    }
  };

  const showToast = (msg) => {
    setSuccessMsg(msg);
    setTimeout(() => {
      setSuccessMsg('');
    }, 4000);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!studentId.trim()) newErrors.studentId = 'Student ID is required';
    if (!studentName.trim()) newErrors.studentName = 'Student Name is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Verify duplicate ID on creation
    if (!editingId && students.some(s => s.id === studentId.trim())) {
      setErrors({ studentId: 'Student ID must be unique' });
      return;
    }

    let updatedStudents;
    if (editingId) {
      updatedStudents = students.map(s => s.id === editingId ? { id: studentId, name: studentName, year, category, status, section } : s);
      showToast('Student updated successfully.');
    } else {
      updatedStudents = [...students, { id: studentId, name: studentName, year, category, status, section }];
      showToast('Student registered successfully.');
    }

    setStudents(updatedStudents);
    setStorage('portal_students', updatedStudents);
    setIsModalOpen(false);
  };

  return (
    <div className="page-shell">
      <Header title="Student Portal" />
      <div className="dashboard-layout portal-grid">
        <Sidebar items={menuItems} />
        <main className="content-area portal-main">
          
          {/* Student Profile overview */}
          <ProfileCard title="Student Profile" details={details} />

          {/* Toast Notification */}
          {successMsg && (
            <div className="portal-success-toast">
              <div className="success-icon-badge">✓</div>
              <div>
                <h4>Success</h4>
                <p>{successMsg}</p>
              </div>
            </div>
          )}

          {/* Student Management Section */}
          <section className="student-management-section card glass-card">
            <div className="section-header">
              <h2>Student Management</h2>
              <button className="btn-add-student" onClick={openAddModal}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                Add Student
              </button>
            </div>

            <div className="table-responsive">
              <table className="modern-table">
                <thead>
                  <tr>
                    <th>Student ID</th>
                    <th>Student Name</th>
                    <th>Year</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th>Section</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student) => (
                    <tr key={student.id}>
                      <td className="student-id-col">{student.id}</td>
                      <td className="student-name-col">{student.name}</td>
                      <td>{student.year}</td>
                      <td className="category-col">
                        <span className={`cat-badge ${student.category}`}>
                          {student.category === 'scholarship student' ? 'Scholarship' : student.category}
                        </span>
                      </td>
                      <td>
                        <span className={`status-badge ${student.status.toLowerCase()}`}>
                          {student.status}
                        </span>
                      </td>
                      <td>Section {student.section}</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            type="button"
                            className="btn-action edit"
                            title="Edit Student"
                            onClick={() => openEditModal(student)}
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                          </button>
                          <button
                            type="button"
                            className="btn-action delete"
                            title="Delete Student"
                            onClick={() => handleDelete(student.id)}
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {students.length === 0 && (
                    <tr>
                      <td colSpan="7" className="empty-table-msg">No student records found. Add students using the registration form.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {/* Quick Access links */}
          <section className="portal-actions card">
            <h3>Quick Access</h3>
            <div className="portal-links">
              {['Hall Ticket', 'Results', 'Academic Calendar', 'Assignments', 'Exam Schedule', 'Certificates', 'Bonafide Request'].map(item => (
                <div key={item} className="portal-link">{item}</div>
              ))}
            </div>
          </section>

          {/* Student Registration Form Modal */}
          {isModalOpen && (
            <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
              <div className="modal-content glass-card" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                  <h3>{editingId ? 'Edit Student Registration' : 'Student Registration Form'}</h3>
                  <button type="button" className="close-btn" onClick={() => setIsModalOpen(false)}>&times;</button>
                </div>
                <form className="portal-form" onSubmit={handleFormSubmit}>
                  
                  {/* Student ID */}
                  <div className="input-group">
                    <label className="required-label">Student ID</label>
                    <input
                      type="text"
                      value={studentId}
                      placeholder="e.g. 2025CS004"
                      onChange={e => setStudentId(e.target.value)}
                      disabled={editingId !== null}
                      className={errors.studentId ? 'input-error' : ''}
                      required
                    />
                    {errors.studentId && <span className="error-message">{errors.studentId}</span>}
                  </div>

                  {/* Student Name */}
                  <div className="input-group">
                    <label className="required-label">Student Name</label>
                    <input
                      type="text"
                      value={studentName}
                      placeholder="Enter full name"
                      onChange={e => setStudentName(e.target.value)}
                      className={errors.studentName ? 'input-error' : ''}
                      required
                    />
                    {errors.studentName && <span className="error-message">{errors.studentName}</span>}
                  </div>

                  {/* Year */}
                  <div className="input-group">
                    <label className="required-label">Year</label>
                    <select value={year} onChange={e => setYear(e.target.value)} required>
                      <option value="I Year">I Year</option>
                      <option value="II Year">II Year</option>
                      <option value="III Year">III Year</option>
                      <option value="IV Year">IV Year</option>
                    </select>
                  </div>

                  {/* Category dropdown */}
                  <div className="input-group">
                    <label className="required-label">Category</label>
                    <select value={category} onChange={e => setCategory(e.target.value)} required>
                      <option value="hostel">Hostel</option>
                      <option value="dayscholar">Dayscholar</option>
                      <option value="scholarship student">Scholarship Student</option>
                    </select>
                  </div>

                  {/* Status */}
                  <div className="input-group">
                    <label className="required-label">Status</label>
                    <select value={status} onChange={e => setStatus(e.target.value)} required>
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>

                  {/* Section */}
                  <div className="input-group">
                    <label className="required-label">Section</label>
                    <select value={section} onChange={e => setSection(e.target.value)} required>
                      <option value="A">A</option>
                      <option value="B">B</option>
                      <option value="C">C</option>
                      <option value="D">D</option>
                    </select>
                  </div>

                  <div className="modal-footer">
                    <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                    <button type="submit" className="btn-primary">
                      {editingId ? 'Save Changes' : 'Register Student'}
                    </button>
                  </div>

                </form>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}

export default StudentPortal;
