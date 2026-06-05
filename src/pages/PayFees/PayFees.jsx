import { useState, useEffect } from 'react';
import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import './PayFees.css';
import { getStorage, setStorage } from '../../utils/storage';
import { jsPDF } from 'jspdf';

function PayFees() {
  const sessionRoll = sessionStorage.getItem('studentRoll') || '2025CS001';
  const sessionName = sessionStorage.getItem('studentName') || 'Student User';
  const sessionDept = sessionStorage.getItem('studentDept') || 'CSE';

  // Fee categories configuration
  const feeCategories = [
    { type: 'Semester Fees', amount: '45000', description: 'Academic tuition and registration fee for the current semester.' },
    { type: 'Transport Fees', amount: '12000', description: 'College bus and transportation facilities fee.' },
    { type: 'Exam Fees', amount: '3000', description: 'Semester end examinations registration and processing fee.' }
  ];

  // Active transaction processing states
  const [selectedFee, setSelectedFee] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [transactionId, setTransactionId] = useState('');
  const [errors, setErrors] = useState({});
  
  // Success & History states
  const [success, setSuccess] = useState('');
  const [history, setHistory] = useState([]);
  const [receipt, setReceipt] = useState(() => getStorage('last_receipt', null));
  const [selectedReceipt, setSelectedReceipt] = useState(null); // for View modal

  // Load payment history
  useEffect(() => {
    const all = getStorage('payments', []);
    const filtered = all.filter(p => p.roll === sessionRoll || p.rollNumber === sessionRoll);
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

  const handlePayClick = (fee) => {
    setSelectedFee(fee);
    setTransactionId('');
    setPaymentMethod('UPI');
    setErrors({});
  };

  const handleConfirmPayment = (e) => {
    e.preventDefault();
    if (!transactionId.trim()) {
      setErrors({ transactionId: 'Transaction ID / UPI ID is required' });
      return;
    }

    const receiptData = {
      id: Date.now(),
      studentName: sessionName,
      name: sessionName,
      rollNumber: sessionRoll,
      roll: sessionRoll,
      department: sessionDept,
      feeType: selectedFee.type,
      amount: selectedFee.amount,
      paymentMethod,
      method: paymentMethod,
      transactionId: transactionId.trim(),
      dateTime: new Date().toLocaleString(),
      date: new Date().toLocaleDateString(),
      status: 'SUCCESS'
    };

    // Save receipt
    setReceipt(receiptData);
    setStorage('last_receipt', receiptData);

    // Update payments in localStorage
    const all = getStorage('payments', []);
    const updated = [...all, receiptData];
    setStorage('payments', updated);
    setHistory(updated.filter(p => p.roll === sessionRoll || p.rollNumber === sessionRoll));

    setSuccess('Payment Successful');
    setSelectedFee(null);

    // Clear success banner after 4 seconds
    setTimeout(() => setSuccess(''), 4000);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this payment record?')) {
      const all = getStorage('payments', []);
      const updated = all.filter(p => p.id !== id);
      setStorage('payments', updated);
      setHistory(updated.filter(p => p.roll === sessionRoll || p.rollNumber === sessionRoll));

      if (receipt && receipt.id === id) {
        setReceipt(null);
        setStorage('last_receipt', null);
      }
    }
  };

  // Generate Receipt PDF using jsPDF
  const downloadReceiptPDF = (rec) => {
    try {
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a5'
      });

      // Colors matching Option 1 theme: Royal Purple (#6A0DAD)
      const primaryColor = [106, 13, 173]; 
      const textColor = [45, 27, 78]; 

      // Header Fill
      doc.setFillColor(...primaryColor);
      doc.rect(0, 0, 148, 26, 'F');

      // Title
      doc.setTextColor(255, 255, 255);
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(14);
      doc.text('KAMP INSTITUTE OF TECHNOLOGY', 74, 11, { align: 'center' });
      doc.setFontSize(9);
      doc.setFont('Helvetica', 'normal');
      doc.text('Official Fee Payment Receipt', 74, 17, { align: 'center' });

      // Meta details
      doc.setTextColor(...textColor);
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(8);
      doc.text(`Receipt ID: ${rec.id}`, 12, 36);
      doc.text(`Date: ${rec.date || rec.dateTime.split(',')[0]}`, 12, 41);
      doc.text(`Time: ${rec.dateTime.includes(',') ? rec.dateTime.split(',')[1].trim() : ''}`, 12, 46);

      // Divider Line
      doc.setDrawColor(220, 212, 235);
      doc.setLineWidth(0.4);
      doc.line(10, 50, 138, 50);

      // Student info header
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(9);
      doc.text('STUDENT INFORMATION', 12, 57);

      // Student details
      doc.setFont('Helvetica', 'normal');
      doc.text('Student ID:', 12, 64);
      doc.setFont('Helvetica', 'bold');
      doc.text(String(rec.rollNumber || rec.roll), 42, 64);

      doc.setFont('Helvetica', 'normal');
      doc.text('Student Name:', 12, 70);
      doc.setFont('Helvetica', 'bold');
      doc.text(String(rec.studentName || rec.name), 42, 70);

      doc.setFont('Helvetica', 'normal');
      doc.text('Department:', 12, 76);
      doc.setFont('Helvetica', 'bold');
      doc.text(String(rec.department), 42, 76);

      // Divider Line
      doc.setDrawColor(220, 212, 235);
      doc.line(10, 83, 138, 83);

      // Fee Details
      doc.setFont('Helvetica', 'bold');
      doc.text('PAYMENT DETAILS', 12, 90);

      doc.setFont('Helvetica', 'normal');
      doc.text('Fee Category:', 12, 97);
      doc.setFont('Helvetica', 'bold');
      doc.text(String(rec.feeType), 45, 97);

      doc.setFont('Helvetica', 'normal');
      doc.text('Payment Method:', 12, 103);
      doc.setFont('Helvetica', 'bold');
      doc.text(String(rec.paymentMethod || rec.method), 45, 103);

      doc.setFont('Helvetica', 'normal');
      doc.text('Transaction ID:', 12, 109);
      doc.setFont('Helvetica', 'bold');
      doc.text(String(rec.transactionId), 45, 109);

      // Dashed separator
      doc.setLineDashPattern([1.5, 1.5], 0);
      doc.line(10, 116, 138, 116);
      doc.setLineDashPattern([], 0);

      // Total Paid
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(10);
      doc.text('Total Paid:', 12, 125);
      doc.setFontSize(14);
      doc.setTextColor(...primaryColor);
      doc.setFont('Helvetica', 'bold');
      doc.text(`INR ${parseFloat(rec.amount).toLocaleString('en-IN')}.00`, 45, 125);

      // Status Badge
      doc.setFillColor(212, 237, 218);
      doc.rect(98, 120, 38, 8, 'F');
      doc.setFontSize(9);
      doc.setTextColor(21, 87, 36);
      doc.text('SUCCESS / PAID', 117, 125.5, { align: 'center' });

      // Footer Fill
      doc.setFillColor(...primaryColor);
      doc.rect(0, 185, 148, 15, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(7.5);
      doc.setFont('Helvetica', 'normal');
      doc.text('Thank you for your fee payment!', 74, 191, { align: 'center' });
      doc.text('For finance queries, please contact accounts@kamp.edu.in', 74, 195, { align: 'center' });

      // Save PDF
      doc.save(`Fee_Receipt_${rec.feeType.replace(/\s+/g, '_')}_${rec.id}.pdf`);
    } catch (err) {
      console.error('Failed to generate receipt PDF:', err);
      alert('Could not download receipt as PDF. Attempting fallback print...');
    }
  };

  return (
    <div className="page-shell">
      <Header title="Pay Fees" />
      <div className="dashboard-layout pay-grid">
        <Sidebar items={menuItems} />
        <main className="content-area pay-main">
          
          <div className="pay-form-container">
            
            {/* Left Column: Student Header and Fee Cards */}
            <div className="fees-payment-section">
              
              {success && (
                <div className="pay-success-toast">
                  <div className="success-icon-badge">✓</div>
                  <div>
                    <h4>{success}</h4>
                    <p>Your receipt has been successfully created and added to history.</p>
                  </div>
                </div>
              )}

              {/* Student info overview card */}
              <div className="student-metadata-banner card glass-card">
                <div className="meta-avatar">🎓</div>
                <div className="meta-details">
                  <h3>{sessionName}</h3>
                  <p>Student ID: <strong>{sessionRoll}</strong> | Dept: <strong>{sessionDept}</strong></p>
                </div>
              </div>

              {/* Fee Categories Grid */}
              <div className="fee-cards-grid">
                {feeCategories.map((fee) => (
                  <div key={fee.type} className="fee-category-card card glass-card">
                    <div className="fee-card-top">
                      <h4>{fee.type}</h4>
                      <span className="fee-amount">₹{parseInt(fee.amount).toLocaleString('en-IN')}</span>
                    </div>
                    <p className="fee-desc">{fee.description}</p>
                    <button 
                      type="button" 
                      className="btn-pay-now" 
                      onClick={() => handlePayClick(fee)}
                    >
                      Pay Now
                    </button>
                  </div>
                ))}
              </div>

            </div>

            {/* Right Column: Dynamic Receipt View */}
            <div className="receipt-container">
              {receipt ? (
                <section className="receipt-card card glass-card invoice-style">
                  <div className="receipt-badge-success">SUCCESS</div>
                  <h3>Payment Receipt</h3>
                  <p className="payment-msg-text">Payment Successful</p>
                  
                  <div className="receipt-divider"></div>
                  
                  <div className="receipt-details">
                    <div className="receipt-row">
                      <span>Student Name</span>
                      <strong>{receipt.studentName || receipt.name}</strong>
                    </div>
                    <div className="receipt-row">
                      <span>Student ID</span>
                      <strong>{receipt.rollNumber || receipt.roll}</strong>
                    </div>
                    <div className="receipt-row">
                      <span>Fee Type</span>
                      <strong>{receipt.feeType}</strong>
                    </div>
                    <div className="receipt-row">
                      <span>Payment Method</span>
                      <strong>{receipt.paymentMethod || receipt.method}</strong>
                    </div>
                    <div className="receipt-row">
                      <span>Transaction ID</span>
                      <strong className="txn-id-text">{receipt.transactionId}</strong>
                    </div>
                    <div className="receipt-row">
                      <span>Date & Time</span>
                      <strong>{receipt.dateTime || receipt.date}</strong>
                    </div>
                  </div>

                  <div className="receipt-divider-dashed"></div>

                  <div className="receipt-amount-row">
                    <span>Total Paid</span>
                    <span className="receipt-amount">₹{parseInt(receipt.amount).toLocaleString('en-IN')}</span>
                  </div>

                  <button 
                    type="button" 
                    className="btn-download-receipt" 
                    onClick={() => downloadReceiptPDF(receipt)}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                    Download Receipt
                  </button>
                </section>
              ) : (
                <div className="receipt-empty-card card glass-card">
                  <div className="receipt-empty-icon">💳</div>
                  <h3>No Active Receipt</h3>
                  <p>Complete a fee transaction to view, generate, and download your official PDF receipt.</p>
                </div>
              )}
            </div>

          </div>

          {/* Payment History Table Section */}
          <section className="payment-history-section card glass-card">
            <h2>Payment History</h2>
            {history.length === 0 ? (
              <div className="empty-state">
                <p>No fee payments found for this account.</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="modern-table">
                  <thead>
                    <tr>
                      <th>Student Name</th>
                      <th>Student ID</th>
                      <th>Fee Type</th>
                      <th>Amount</th>
                      <th>Payment Method</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((rec) => (
                      <tr key={rec.id}>
                        <td>{rec.studentName || rec.name}</td>
                        <td>{rec.rollNumber || rec.roll}</td>
                        <td>{rec.feeType}</td>
                        <td>₹{parseInt(rec.amount).toLocaleString('en-IN')}</td>
                        <td>{rec.paymentMethod || rec.method}</td>
                        <td>{rec.date || (rec.dateTime && rec.dateTime.split(',')[0])}</td>
                        <td>
                          <span className="status-badge approved">
                            SUCCESS
                          </span>
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button
                              type="button"
                              className="btn-action view"
                              title="View Receipt"
                              onClick={() => setSelectedReceipt(rec)}
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                            </button>
                            <button
                              type="button"
                              className="btn-action delete"
                              title="Delete Record"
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

          {/* Pay Confirmation Modal */}
          {selectedFee && (
            <div className="modal-overlay" onClick={() => setSelectedFee(null)}>
              <div className="modal-content glass-card" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                  <h3>Complete Fee Payment</h3>
                  <button type="button" className="close-btn" onClick={() => setSelectedFee(null)}>&times;</button>
                </div>
                <form className="payment-confirm-form" onSubmit={handleConfirmPayment}>
                  
                  <div className="confirm-summary">
                    <p>You are paying for:</p>
                    <h4>{selectedFee.type}</h4>
                    <span className="confirm-amount">₹{parseInt(selectedFee.amount).toLocaleString('en-IN')}</span>
                  </div>

                  {/* Payment Method */}
                  <div className="input-group">
                    <label className="required-label">Payment Method</label>
                    <select
                      value={paymentMethod}
                      onChange={e => setPaymentMethod(e.target.value)}
                      required
                    >
                      <option value="UPI">UPI</option>
                      <option value="Credit / Debit Card">Credit / Debit Card</option>
                      <option value="Net Banking">Net Banking</option>
                    </select>
                  </div>

                  {/* Transaction ID */}
                  <div className="input-group">
                    <label className="required-label">Transaction ID / UPI Reference No.</label>
                    <input
                      type="text"
                      value={transactionId}
                      placeholder="e.g. TXN9876543210"
                      onChange={e => setTransactionId(e.target.value)}
                      className={errors.transactionId ? 'input-error' : ''}
                      required
                    />
                    {errors.transactionId && (
                      <span className="error-message">{errors.transactionId}</span>
                    )}
                  </div>

                  <div className="modal-footer">
                    <button type="button" className="btn-secondary" onClick={() => setSelectedFee(null)}>Cancel</button>
                    <button type="submit" className="btn-primary">Confirm Payment</button>
                  </div>

                </form>
              </div>
            </div>
          )}

          {/* View Receipt Modal */}
          {selectedReceipt && (
            <div className="modal-overlay" onClick={() => setSelectedReceipt(null)}>
              <div className="modal-content glass-card modal-receipt-style" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                  <h3>Payment Receipt</h3>
                  <button type="button" className="close-btn" onClick={() => setSelectedReceipt(null)}>&times;</button>
                </div>
                <div className="modal-body">
                  <div className="receipt-card invoice-style modal-receipt">
                    <div className="receipt-badge-success">SUCCESS</div>
                    <p className="payment-msg-text text-center">Payment Successful</p>
                    
                    <div className="receipt-divider"></div>
                    
                    <div className="receipt-details">
                      <div className="receipt-row">
                        <span>Receipt ID</span>
                        <strong>{selectedReceipt.id}</strong>
                      </div>
                      <div className="receipt-row">
                        <span>Student Name</span>
                        <strong>{selectedReceipt.studentName || selectedReceipt.name}</strong>
                      </div>
                      <div className="receipt-row">
                        <span>Student ID</span>
                        <strong>{selectedReceipt.rollNumber || selectedReceipt.roll}</strong>
                      </div>
                      <div className="receipt-row">
                        <span>Department</span>
                        <strong>{selectedReceipt.department}</strong>
                      </div>
                      <div className="receipt-row">
                        <span>Fee Type</span>
                        <strong>{selectedReceipt.feeType}</strong>
                      </div>
                      <div className="receipt-row">
                        <span>Payment Method</span>
                        <strong>{selectedReceipt.paymentMethod || selectedReceipt.method}</strong>
                      </div>
                      <div className="receipt-row">
                        <span>Transaction ID</span>
                        <strong className="txn-id-text">{selectedReceipt.transactionId}</strong>
                      </div>
                      <div className="receipt-row">
                        <span>Date & Time</span>
                        <strong>{selectedReceipt.dateTime || selectedReceipt.date}</strong>
                      </div>
                    </div>

                    <div className="receipt-divider-dashed"></div>

                    <div className="receipt-amount-row">
                      <span>Total Paid</span>
                      <span className="receipt-amount">₹{parseInt(selectedReceipt.amount).toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button 
                    type="button" 
                    className="btn-secondary" 
                    onClick={() => downloadReceiptPDF(selectedReceipt)}
                  >
                    Download PDF
                  </button>
                  <button type="button" className="btn-primary" onClick={() => setSelectedReceipt(null)}>Close</button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default PayFees;
