import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { HostelProvider } from './HostelProvider';
import HostelDashboard from './HostelDashboard';
import RoomAllocation from './RoomAllocation';
import Visitors from './Visitors';
import LeaveManagement from './LeaveManagement';
import Complaints from './Complaints';
import Inventory from './Inventory';
import FeeManagement from './FeeManagement';
import WardenDetails from './WardenDetails';
import Announcements from './Announcements';
import Attendance from './Attendance';
import Roommates from './Roommates';
import Facilities from './Facilities';
import PremiumFeatures from './PremiumFeatures';
import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import './Hostel.css';

export default function HostelRoutes() {
  const userRole = sessionStorage.getItem('userRole') || 'student';

  const studentMenu = [
    { path: '/student/home', label: 'Home' },
    { path: '/student/about', label: 'About' },
    { path: '/student/gallery', label: 'Gallery' },
    { path: '/student/departments', label: 'Departments' },
    { path: '/student/portal', label: 'Student Portal' },
    { path: '/student/leave', label: 'Leave Form' },
    { path: '/student/pay-fees', label: 'Pay Fees' },
    { path: '/student/attendance', label: 'Attendance' },
    { path: '/student/marks', label: 'Marks' },
    { 
      label: 'Hostel Management',
      children: [
        { path: '/hostel/', label: 'Hostel Dashboard' },
        { path: '/hostel/allocations', label: 'Room Allocation' },
        { path: '/hostel/visitors', label: 'Visitor Management' },
        { path: '/hostel/leaves', label: 'Leave Management' },
        { path: '/hostel/complaints', label: 'Complaint Management' },
        { path: '/hostel/inventory', label: 'Inventory Management' },
        { path: '/hostel/fees', label: 'Hostel Fees' },
        { path: '/hostel/attendance', label: 'Hostel Attendance' },
        { path: '/hostel/announcements', label: 'Announcements' },
        { path: '/hostel/warden', label: 'Warden Details' },
      ]
    },
    { path: '/student/mess', label: 'Mess Management' },
    { path: '/student/events', label: 'Events' },
    { path: '/student/contact', label: 'Contact' },
    { path: '/student/profile', label: 'Profile' },
    { path: '/student/notifications', label: 'Notifications' },
    { path: '/student/settings', label: 'Settings' },
  ];

  const staffMenu = [
    { path: '/staff/home', label: 'Home' },
    { path: '/staff/staff-directory', label: 'Staff Directory' },
    { path: '/staff/attendance-entry', label: 'Attendance Entry' },
    { path: '/staff/mark-entry', label: 'Mark Entry' },
    { path: '/staff/events', label: 'Events' },
    { 
      label: 'Hostel Management',
      children: [
        { path: '/hostel/', label: 'Hostel Dashboard' },
        { path: '/hostel/allocations', label: 'Room Allocation' },
        { path: '/hostel/visitors', label: 'Visitor Management' },
        { path: '/hostel/leaves', label: 'Leave Management' },
        { path: '/hostel/complaints', label: 'Complaint Management' },
        { path: '/hostel/inventory', label: 'Inventory Management' },
        { path: '/hostel/fees', label: 'Hostel Fees' },
        { path: '/hostel/attendance', label: 'Hostel Attendance' },
        { path: '/hostel/announcements', label: 'Announcements' },
        { path: '/hostel/warden', label: 'Warden Details' },
      ]
    },
    { path: '/staff/contact', label: 'Contact' },
    { path: '/staff/profile', label: 'Profile' },
    { path: '/staff/notifications', label: 'Notifications' },
    { path: '/staff/settings', label: 'Settings' },
  ];

  const menuItems = userRole === 'staff' ? staffMenu : studentMenu;

  return (
    <HostelProvider>
      <div className="page-shell">
        <Header title="Hostel Management" />
        <div className="dashboard-layout hostel-grid">
          <Sidebar items={menuItems} />
          <main className="content-area hostel-main">
            <Routes>
              <Route path="/" element={<HostelDashboard />} />
              <Route path="allocations" element={<RoomAllocation />} />
              <Route path="visitors" element={<Visitors />} />
              <Route path="leaves" element={<LeaveManagement />} />
              <Route path="complaints" element={<Complaints />} />
              <Route path="inventory" element={<Inventory />} />
              <Route path="fees" element={<FeeManagement />} />
              <Route path="warden" element={<WardenDetails />} />
              <Route path="announcements" element={<Announcements />} />
              <Route path="attendance" element={<Attendance />} />
              <Route path="roommates" element={<Roommates />} />
              <Route path="facilities" element={<Facilities />} />
              <Route path="premium" element={<PremiumFeatures />} />
              <Route path="*" element={<Navigate to="/hostel/" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </HostelProvider>
  );
}

