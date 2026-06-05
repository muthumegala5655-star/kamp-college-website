import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import ProfileCard from '../../components/ProfileCard/ProfileCard';
import StudentID from '../../components/StudentID/StudentID';
import { getStorage, setStorage } from '../../utils/storage';
import './Profile.css';

function Profile() {
  const role = sessionStorage.getItem('userRole');
  const menuItems = role === 'staff'
    ? [
        { path: '/staff/home', label: 'Home' },
        { path: '/staff/staff-directory', label: 'Staff Directory' },
        { path: '/staff/attendance-entry', label: 'Attendance Entry' },
        { path: '/staff/mark-entry', label: 'Mark Entry' },
        { path: '/staff/events', label: 'Events' },
        { path: '/staff/contact', label: 'Contact' },
        { path: '/staff/profile', label: 'Profile' },
        { path: '/staff/notifications', label: 'Notifications' },
        { path: '/staff/settings', label: 'Settings' },
      ]
    : [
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

  const isStaff = role === 'staff';

  const studentRoll = sessionStorage.getItem('studentRoll');
  const profileKey = isStaff ? `staff_profile_${sessionStorage.getItem('staffEmail')||'staff'}` : `student_profile_${studentRoll||'guest'}`;
  const stored = getStorage(profileKey, null);

  const defaultDetails = isStaff
    ? {
        Name: 'Staff User',
        Department: 'Administration',
        Email: sessionStorage.getItem('staffEmail') || 'staff@kampcollege.edu.in',
        Designation: 'Assistant Professor',
        Experience: '8 Years',
      }
    : {
        Name: 'Student User',
        Department: 'Computer Science Engineering',
        Year: 'III Year',
        Section: 'A',
        Roll: studentRoll || '2025CS001',
        Email: '',
        Mobile: '',
        Address: '',
      };

  const details = stored || defaultDetails;

  return (
    <div className="page-shell">
      <Header title="Profile" />
      <div className="dashboard-layout profile-grid">
        <Sidebar items={menuItems} />
        <main className="content-area profile-main">
          <ProfileCard title={isStaff ? 'Staff Profile' : 'Student Profile'} details={details} />
          <section className="profile-update card">
            <h3>Update Profile</h3>
            <form className="hostel-form" onSubmit={(e)=>{e.preventDefault(); setStorage(profileKey, details); alert('Profile saved');}}>
              <input placeholder="Name" value={details.Name||''} onChange={e=>{details.Name=e.target.value; setStorage(profileKey, details); window.location.reload();}} />
              {!isStaff && <input placeholder="Roll" value={details.Roll||''} onChange={e=>{details.Roll=e.target.value; setStorage(profileKey, details); window.location.reload();}} />}
              <input placeholder="Department" value={details.Department||''} onChange={e=>{details.Department=e.target.value; setStorage(profileKey, details); window.location.reload();}} />
              {!isStaff && <input placeholder="Year" value={details.Year||''} onChange={e=>{details.Year=e.target.value; setStorage(profileKey, details); window.location.reload();}} />}
              {!isStaff && <input placeholder="Section" value={details.Section||''} onChange={e=>{details.Section=e.target.value; setStorage(profileKey, details); window.location.reload();}} />}
              <input placeholder="Email" value={details.Email||''} onChange={e=>{details.Email=e.target.value; setStorage(profileKey, details); window.location.reload();}} />
              {!isStaff && <input placeholder="Mobile" value={details.Mobile||''} onChange={e=>{details.Mobile=e.target.value; setStorage(profileKey, details); window.location.reload();}} />}
              {!isStaff && <textarea placeholder="Address" value={details.Address||''} onChange={e=>{details.Address=e.target.value; setStorage(profileKey, details); window.location.reload();}} />}
              <div style={{marginTop:8}}><button className="btn" type="submit">Save Profile</button></div>
            </form>
          </section>
          {!isStaff && (
            <section className="profile-update card">
              <h3>Hostel Digital ID</h3>
              <StudentID student={{ studentName: details.Name, roll: details.Roll, department: details.Department, block: 'Block A', room: '101' }} />
            </section>
          )}
          <section className="profile-update card">
            <h3>Update Profile</h3>
            <p>Use the settings page to update your profile details securely.</p>
          </section>
        </main>
      </div>
    </div>
  );
}

export default Profile;
