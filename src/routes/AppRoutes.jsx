import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/Login/Login.jsx';
import StudentDashboard from '../pages/StudentDashboard/StudentDashboard';
import StaffDashboard from '../pages/StaffDashboard/StaffDashboard';
import Home from '../pages/Home/Home';
import About from '../pages/About/About';
import Gallery from '../pages/Gallery/Gallery';
import Departments from '../pages/Departments/Departments';
import StudentPortal from '../pages/StudentPortal/StudentPortal';
import LeaveForm from '../pages/LeaveForm/LeaveForm';
import PayFees from '../pages/PayFees/PayFees';
import Attendance from '../pages/Attendance/Attendance';
import Marks from '../pages/Marks/Marks';
import Hostel from '../pages/Hostel/Hostel';
import HostelRoutes from '../pages/Hostel/index.jsx';
import MessManagement from '../pages/MessManagement/MessManagement';
import Events from '../pages/Events/Events';
import Contact from '../pages/Contact/Contact';
import StaffDirectory from '../pages/StaffDirectory/StaffDirectory';
import AttendanceEntry from '../pages/AttendanceEntry/AttendanceEntry';
import MarkEntry from '../pages/MarkEntry/MarkEntry';
import Profile from '../pages/Profile/Profile';
import Notifications from '../pages/Notifications/Notifications';
import Settings from '../pages/Settings/Settings';
import NotFound from '../pages/NotFound/NotFound';
import ProtectedRoute from '../components/ProtectedRoute/ProtectedRoute';

function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/student/dashboard"
          element={<ProtectedRoute requiredRole="student"><StudentDashboard /></ProtectedRoute>}
        />
        <Route
          path="/student/home"
          element={<ProtectedRoute requiredRole="student"><Home /></ProtectedRoute>}
        />
        <Route
          path="/student/about"
          element={<ProtectedRoute requiredRole="student"><About /></ProtectedRoute>}
        />
        <Route
          path="/student/gallery"
          element={<ProtectedRoute requiredRole="student"><Gallery /></ProtectedRoute>}
        />
        <Route
          path="/student/departments"
          element={<ProtectedRoute requiredRole="student"><Departments /></ProtectedRoute>}
        />
        <Route
          path="/student/portal"
          element={<ProtectedRoute requiredRole="student"><StudentPortal /></ProtectedRoute>}
        />
        <Route
          path="/student/leave"
          element={<ProtectedRoute requiredRole="student"><LeaveForm /></ProtectedRoute>}
        />
        <Route
          path="/student/pay-fees"
          element={<ProtectedRoute requiredRole="student"><PayFees /></ProtectedRoute>}
        />
        <Route
          path="/student/attendance"
          element={<ProtectedRoute requiredRole="student"><Attendance /></ProtectedRoute>}
        />
        <Route
          path="/student/marks"
          element={<ProtectedRoute requiredRole="student"><Marks /></ProtectedRoute>}
        />
        <Route
          path="/student/hostel"
          element={<ProtectedRoute requiredRole="student"><Hostel /></ProtectedRoute>}
        />
        <Route
          path="/hostel/*"
          element={<ProtectedRoute><HostelRoutes /></ProtectedRoute>}
        />
        <Route
          path="/student/mess"
          element={<ProtectedRoute requiredRole="student"><MessManagement /></ProtectedRoute>}
        />
        <Route
          path="/student/events"
          element={<ProtectedRoute requiredRole="student"><Events /></ProtectedRoute>}
        />
        <Route
          path="/student/contact"
          element={<ProtectedRoute requiredRole="student"><Contact /></ProtectedRoute>}
        />
        <Route
          path="/student/profile"
          element={<ProtectedRoute requiredRole="student"><Profile /></ProtectedRoute>}
        />
        <Route
          path="/student/notifications"
          element={<ProtectedRoute requiredRole="student"><Notifications /></ProtectedRoute>}
        />
        <Route
          path="/student/settings"
          element={<ProtectedRoute requiredRole="student"><Settings /></ProtectedRoute>}
        />
        <Route
          path="/staff/dashboard"
          element={<ProtectedRoute requiredRole="staff"><StaffDashboard /></ProtectedRoute>}
        />
        <Route
          path="/staff/home"
          element={<ProtectedRoute requiredRole="staff"><Home /></ProtectedRoute>}
        />
        <Route
          path="/staff/staff-directory"
          element={<ProtectedRoute requiredRole="staff"><StaffDirectory /></ProtectedRoute>}
        />
        <Route
          path="/staff/attendance-entry"
          element={<ProtectedRoute requiredRole="staff"><AttendanceEntry /></ProtectedRoute>}
        />
        <Route
          path="/staff/mark-entry"
          element={<ProtectedRoute requiredRole="staff"><MarkEntry /></ProtectedRoute>}
        />
        <Route
          path="/staff/events"
          element={<ProtectedRoute requiredRole="staff"><Events /></ProtectedRoute>}
        />
        <Route
          path="/staff/contact"
          element={<ProtectedRoute requiredRole="staff"><Contact /></ProtectedRoute>}
        />
        <Route
          path="/staff/profile"
          element={<ProtectedRoute requiredRole="staff"><Profile /></ProtectedRoute>}
        />
        <Route
          path="/staff/notifications"
          element={<ProtectedRoute requiredRole="staff"><Notifications /></ProtectedRoute>}
        />
        <Route
          path="/staff/settings"
          element={<ProtectedRoute requiredRole="staff"><Settings /></ProtectedRoute>}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default AppRoutes;
