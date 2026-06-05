import { useState, useEffect } from 'react';
import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import './LeaveForm.css';
import { getStorage, setStorage } from '../../utils/storage';

function LeaveForm() {
  const sessionRoll = sessionStorage.getItem('studentRoll') || '2025CS001';
  const sessionName = sessionStorage.getItem('studentName') || 'Student User';
  const sessionDept = sessionStorage.getItem('studentDept') || 'CSE';

  // Form states (simplified to only: Leave Type, From Date, To Date, Reason)
  const [leaveType, setLeaveType] = useState('Casual Leave');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [reason, setReason] = useState('');

  // Control & Status states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');
  const [history, setHistory] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [selectedLeave, setSelectedLeave] = useState(null); // for View modal

  // Load history from localStorage on mount and when sessionRoll changes
  useEffect(() => {
    const all = getStorage('student_leaves', []);
    const filtered = all.filter(l => (l.roll === sessionRoll || l.rollNumber === sessionRoll));
    setHistory(filtered);
  }, [sessionRoll]);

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

  // Validation Logic
  const validateForm = () => {
    const newErrors = {};
    if (!leaveType) {
      newErrors.leaveType = 'Leave Type is required';
    }
    if (!fromDate) {
      newErrors.fromDate = 'From Date is required';
    }
    if (!toDate) {
      newErrors.toDate = 'To Date is required';
    } else if (fromDate && new Date(toDate) < new Date(fromDate)) {
      newErrors.toDate = 'To Date cannot be earlier than From Date';
    }
    if (!reason.trim()) {
      newErrors.reason = 'Reason for Leave is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegisterLeaveClick = () => {
    setEditingId(null);
    setLeaveType('Casual Leave');
    setFromDate('');
    setToDate('');
    setReason('');
    setErrors({});
    setSuccess('');
    setIsModalOpen(true);
  };

  // Form submission handler
  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validateForm()) {
      return;
    }

    const all = getStorage('student_leaves', []);

    if (editingId) {
      // Edit record
      const updated = all.map(l => {
        if (l.id === editingId) {
          return {
            ...l,
            studentName: sessionName,
            name: sessionName,
            rollNumber: sessionRoll,
            roll: sessionRoll,
            department: sessionDept,
            leaveType,
            fromDate,
            toDate,
            reason,
            // Keep existing status and createdAt
          };
        }
        return l;
      });
      setStorage('student_leaves', updated);
      setHistory(updated.filter(l => (l.roll === sessionRoll || l.rollNumber === sessionRoll)));
      setSuccess('Leave request updated successfully.');
      setEditingId(null);
      setIsModalOpen(false);
    } else {
      // Create record
      const newRec = {
        id: Date.now(),
        studentName: sessionName,
        name: sessionName,
        rollNumber: sessionRoll,
        roll: sessionRoll,
        department: sessionDept,
        leaveType,
        fromDate,
        toDate,
        reason,
        status: 'Pending',
        createdAt: new Date().toISOString()
      };
      const updated = [newRec, ...all]; // Prepend new leave request
      setStorage('student_leaves', updated);
      setHistory(updated.filter(l => (l.roll === sessionRoll || l.rollNumber === sessionRoll)));
      setSuccess('Leave application registered successfully.');
      setIsModalOpen(false);
    }

    // Clear success message after 4 seconds
    setTimeout(() => setSuccess(''), 4000);
  };

  // Edit leave application action
  const handleEdit = (rec) => {
    setEditingId(rec.id);
    setLeaveType(rec.leaveType || 'Casual Leave');
    setFromDate(rec.fromDate || '');
    setToDate(rec.toDate || '');
    setReason(rec.reason || '');
    setErrors({});
    setSuccess('');
    setIsModalOpen(true);
  };

  // Delete leave application action
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this leave request?')) {
      const all = getStorage('student_leaves', []);
      const updated = all.filter(l => l.id !== id);
      setStorage('student_leaves', updated);
      setHistory(updated.filter(l => (l.roll === sessionRoll || l.rollNumber === sessionRoll)));
      setSuccess('Leave request deleted successfully.');
      setTimeout(() => setSuccess(''), 4000);
    }
  };

  return (
    <div className="page-shell">
      <Header title="Leave Form" />
      <div className="dashboard-layout leave-grid">
        <Sidebar items={menuItems} />
        <main className="content-area leave-main">
          
          {success && (
            <div className="leave-success alert-success">
              {success}
            </div>
          )}

          {/* Leave History Table Section at the Top */}
          <section className="leave-history-section card glass-card">
            <div className="section-header-leave">
              <h2>Leave History</h2>
              <button 
                type="button" 
                className="btn-register-leave" 
                onClick={handleRegisterLeaveClick}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                Register Leave
              </button>
            </div>

            {history.length === 0 ? (
              <div className="empty-state">
                <p>No leave requests found in history.</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="modern-table">
                  <thead>
                    <tr>
                      <th>Leave Type</th>
                      <th>From Date</th>
                      <th>To Date</th>
                      <th>Reason</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((rec) => (
                      <tr key={rec.id}>
                        <td>{rec.leaveType}</td>
                        <td className="date-cell">{rec.fromDate}</td>
                        <td className="date-cell">{rec.toDate}</td>
                        <td className="reason-cell">{rec.reason}</td>
                        <td>
                          <span className={`status-badge ${rec.status ? rec.status.toLowerCase() : 'pending'}`}>
                            {rec.status || 'Pending'}
                          </span>
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button
                              type="button"
                              className="btn-action view"
                              title="View Details"
                              onClick={() => setSelectedLeave(rec)}
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                            </button>
                            <button
                              type="button"
                              className="btn-action edit"
                              title="Edit Application"
                              onClick={() => handleEdit(rec)}
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                            </button>
                            <button
                              type="button"
                              className="btn-action delete"
                              title="Delete Application"
                              onClick={() => handleDelete(rec.id)}
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* Leave Application Modal Form */}
          {isModalOpen && (
            <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
              <div className="modal-content glass-card" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                  <h3>{editingId ? 'Edit Leave Request' : 'Leave Application Form'}</h3>
                  <button type="button" className="close-btn" onClick={() => setIsModalOpen(false)}>&times;</button>
                </div>
                <form className="leave-modal-form" onSubmit={handleSubmit} noValidate>
                  
                  {/* Leave Type */}
                  <div className="input-group">
                    <label className="required-label">Leave Type</label>
                    <select
                      value={leaveType}
                      onChange={e => setLeaveType(e.target.value)}
                      className={errors.leaveType ? 'input-error' : ''}
                      required
                    >
                      <option value="Casual Leave">Casual Leave</option>
                      <option value="Medical Leave">Medical Leave</option>
                      <option value="Emergency Leave">Emergency Leave</option>
                      <option value="On Duty">On Duty</option>
                    </select>
                    {errors.leaveType && <span className="error-message">{errors.leaveType}</span>}
                  </div>

                  <div className="form-row-2">
                    {/* From Date */}
                    <div className="input-group">
                      <label className="required-label">From Date</label>
                      <input
                        type="date"
                        value={fromDate}
                        onChange={e => setFromDate(e.target.value)}
                        className={errors.fromDate ? 'input-error' : ''}
                        required
                      />
                      {errors.fromDate && <span className="error-message">{errors.fromDate}</span>}
                    </div>

                    {/* To Date */}
                    <div className="input-group">
                      <label className="required-label">To Date</label>
                      <input
                        type="date"
                        value={toDate}
                        onChange={e => setToDate(e.target.value)}
                        className={errors.toDate ? 'input-error' : ''}
                        required
                      />
                      {errors.toDate && <span className="error-message">{errors.toDate}</span>}
                    </div>
                  </div>

                  {/* Reason For Leave */}
                  <div className="input-group">
                    <label className="required-label">Reason For Leave</label>
                    <textarea
                      value={reason}
                      placeholder="Explain the detailed reason for applying leave..."
                      onChange={e => setReason(e.target.value)}
                      className={errors.reason ? 'input-error' : ''}
                      rows="4"
                      required
                    />
                    {errors.reason && <span className="error-message">{errors.reason}</span>}
                  </div>

                  <div className="modal-footer">
                    <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                    <button type="submit" className="btn-primary">
                      {editingId ? 'Save Changes' : 'Submit Leave'}
                    </button>
                  </div>

                </form>
              </div>
            </div>
          )}

          {/* View Details Modal */}
          {selectedLeave && (
            <div className="modal-overlay" onClick={() => setSelectedLeave(null)}>
              <div className="modal-content glass-card" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                  <h3>Leave Request Details</h3>
                  <button type="button" className="close-btn" onClick={() => setSelectedLeave(null)}>&times;</button>
                </div>
                <div className="modal-body">
                  <div className="modal-grid">
                    <div className="detail-item">
                      <span className="detail-label">Leave Type</span>
                      <span className="detail-value">{selectedLeave.leaveType}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Status</span>
                      <span className="detail-value">
                        <span className={`status-badge ${selectedLeave.status ? selectedLeave.status.toLowerCase() : 'pending'}`}>
                          {selectedLeave.status || 'Pending'}
                        </span>
                      </span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">From Date</span>
                      <span className="detail-value">{selectedLeave.fromDate}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">To Date</span>
                      <span className="detail-value">{selectedLeave.toDate}</span>
                    </div>
                    <div className="detail-item full-width">
                      <span className="detail-label">Submitted At</span>
                      <span className="detail-value">
                        {selectedLeave.createdAt ? new Date(selectedLeave.createdAt).toLocaleString() : 'N/A'}
                      </span>
                    </div>
                    <div className="detail-item full-width">
                      <span className="detail-label">Reason For Leave</span>
                      <span className="detail-value reason-text">{selectedLeave.reason}</span>
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn-primary" onClick={() => setSelectedLeave(null)}>Close</button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default LeaveForm;
