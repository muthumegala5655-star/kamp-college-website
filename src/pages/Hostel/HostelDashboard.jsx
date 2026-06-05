import React from 'react';
import { Link } from 'react-router-dom';
import { useHostel } from './HostelProvider';

export default function HostelDashboard() {
  const { allocations, visitors, leaves, complaints, fees, announcements } = useHostel();

  const totalStudents = allocations.length;
  const occupiedRooms = allocations.reduce((acc, a) => acc + 1, 0);
  const availableRooms = Math.max(0, 500 - occupiedRooms);
  const visitorCount = visitors.length;
  const maintenanceRequests = complaints.filter(c => c.category && c.status !== 'Resolved').length;
  const hostelFeeStatus = fees.filter(f => !f.paid).length;
  const leaveRequests = leaves.length;
  const hostelAnnouncements = announcements.length;

  return (
    <div className="hostel-shell">
      <header className="hostel-header">
        <h2>Hostel Management Dashboard</h2>
        <p>Overview of hostel operations and quick actions.</p>
      </header>

      <div className="hostel-stats">
        <div className="stat-card">Total Hostel Students <strong>{totalStudents}</strong></div>
        <div className="stat-card">Available Rooms <strong>{availableRooms}</strong></div>
        <div className="stat-card">Occupied Rooms <strong>{occupiedRooms}</strong></div>
        <div className="stat-card">Visitor Count <strong>{visitorCount}</strong></div>
        <div className="stat-card">Maintenance Requests <strong>{maintenanceRequests}</strong></div>
        <div className="stat-card">Hostel Fee Due <strong>{hostelFeeStatus}</strong></div>
        <div className="stat-card">Leave Requests <strong>{leaveRequests}</strong></div>
        <div className="stat-card">Announcements <strong>{hostelAnnouncements}</strong></div>
      </div>

      <nav className="hostel-nav">
        <Link to="/hostel/allocations">Room Allocations</Link>
        <Link to="/hostel/visitors">Visitors</Link>
        <Link to="/hostel/leaves">Leaves</Link>
        <Link to="/hostel/complaints">Complaints</Link>
        <Link to="/hostel/inventory">Inventory</Link>
        <Link to="/hostel/fees">Fees</Link>
        <Link to="/hostel/attendance">Attendance</Link>
        <Link to="/hostel/announcements">Announcements</Link>
        <Link to="/hostel/warden">Warden</Link>
        <Link to="/hostel/roommates">Roommates</Link>
        <Link to="/hostel/facilities">Facilities</Link>
        <Link to="/hostel/premium">Premium</Link>
      </nav>

      <div className="hostel-quick">
        <Link className="btn" to="/hostel/allocations">Manage Allocations</Link>
        <Link className="btn" to="/hostel/visitors">Register Visitor</Link>
        <Link className="btn" to="/hostel/leaves">View Leaves</Link>
      </div>
    </div>
  );
}
