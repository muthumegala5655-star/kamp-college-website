import React from 'react';
import { useHostel } from './HostelProvider';

export default function Roommates(){
  const { allocations } = useHostel();

  const grouped = allocations.reduce((acc,a)=>{
    const key = `${a.block}-${a.room}`;
    acc[key] = acc[key] || [];
    acc[key].push(a);
    return acc;
  },{});

  return (
    <div className="hostel-section">
      <h3>Roommate Details</h3>
      <div className="hostel-list">
        {Object.keys(grouped).length===0? <div>No data</div> : Object.entries(grouped).map(([key,list])=> (
          <div key={key} style={{padding:8,borderBottom:'1px solid #eee'}}>
            <div><strong>{key}</strong> — {list.length} occupant(s)</div>
            {list.map(p=> <div key={p.id}>{p.studentName} — {p.department} — {p.year} — {p.roll}</div>)}
          </div>
        ))}
      </div>
    </div>
  );
}
