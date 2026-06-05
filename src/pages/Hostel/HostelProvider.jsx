import React, { createContext, useContext, useEffect, useState } from 'react';

const HostelContext = createContext(null);

const storageKey = (key) => `hostel_${key}`;

function useLocalStorageArray(key, initial = []) {
  const k = storageKey(key);
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(k);
      return raw ? JSON.parse(raw) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    localStorage.setItem(k, JSON.stringify(state));
    window.dispatchEvent(new Event('hostel-data-updated'));
  }, [k, state]);

  return [state, setState];
}

export function HostelProvider({ children }) {
  const [allocations, setAllocations] = useLocalStorageArray('room_allocations', []);
  const [allocationHistory, setAllocationHistory] = useLocalStorageArray('allocation_history', []);
  const [visitors, setVisitors] = useLocalStorageArray('visitors', []);
  const [leaves, setLeaves] = useLocalStorageArray('leaves', []);
  const [complaints, setComplaints] = useLocalStorageArray('complaints', []);
  const [inventory, setInventory] = useLocalStorageArray('inventory', []);
  const [fees, setFees] = useLocalStorageArray('fees', []);
  const [announcements, setAnnouncements] = useLocalStorageArray('announcements', []);
  const [attendance, setAttendance] = useLocalStorageArray('attendance', []);
  const [warden, setWarden] = useLocalStorageArray('warden', [{
    name: 'Mr. John Doe',
    contact: '+91-9876543210',
    email: 'warden@kamp.edu',
    office: 'Block A - Room 101',
    duty: '9am - 5pm'
  }]);
  const [notifications, setNotifications] = useLocalStorageArray('notifications', []);

  const value = {
    allocations, setAllocations,
    allocationHistory, setAllocationHistory,
    visitors, setVisitors,
    leaves, setLeaves,
    complaints, setComplaints,
    inventory, setInventory,
    fees, setFees,
    announcements, setAnnouncements,
    attendance, setAttendance,
    warden, setWarden,
    notifications, setNotifications,
  };

  return <HostelContext.Provider value={value}>{children}</HostelContext.Provider>;
}

export function useHostel() {
  const ctx = useContext(HostelContext);
  if (!ctx) throw new Error('useHostel must be used inside HostelProvider');
  return ctx;
}

export default HostelProvider;
