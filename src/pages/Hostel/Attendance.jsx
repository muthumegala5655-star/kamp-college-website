import React, { useState } from 'react';
import { useHostel } from './HostelProvider';
import { exportToCsv, parseCsv, downloadSampleCsv } from '../../utils/csv';

export default function Attendance(){
  const { attendance, setAttendance, allocations } = useHostel();
  const today = new Date().toISOString().slice(0,10);
  const [date, setDate] = useState(today);
  const [records, setRecords] = useState(() => []);

  function initDay(){
    const list = allocations.map(a=>({id:Date.now()+Math.random(), studentName:a.studentName, room:a.room, status:'Present', date}));
    setRecords(list);
  }

  function toggle(id){ setRecords(r=>r.map(rec=>rec.id===id?{...rec,status: rec.status==='Present'?'Absent':'Present'}:rec)); }
  function save(){ setAttendance(prev=>[...prev,...records]); alert('Attendance saved'); }

  return (
    <div className="hostel-section">
      <h3>Hostel Attendance</h3>
      <div style={{display:'flex',gap:8,marginBottom:8}}>
        <button onClick={()=>exportToCsv('attendance.csv', attendance)} className="btn">Export CSV</button>
        <button onClick={()=>downloadSampleCsv('attendance_sample.csv',['studentName','room','status','date'])}>Download Sample CSV</button>
        <input type="file" accept="text/csv" onChange={async e=>{ const f=e.target.files[0]; if(!f) return; const text=await f.text(); const rows=parseCsv(text); setAttendance(prev=>[...prev,...rows.map(r=>({...r,id:Date.now()+Math.random()}))]); }} />
      </div>
      <div style={{display:'flex',gap:8,alignItems:'center'}}>
        <input type="date" value={date} onChange={e=>setDate(e.target.value)} />
        <button onClick={initDay}>Init Day</button>
        <button onClick={save}>Save Attendance</button>
      </div>

      <div className="hostel-list" style={{marginTop:12}}>
        {records.length===0? <div>No records. Click Init Day.</div> : records.map(r=> (
          <div key={r.id} style={{padding:8,borderBottom:'1px solid #eee'}}>
            <div>{r.studentName} — Room {r.room}</div>
            <div>Status: {r.status} <button onClick={()=>toggle(r.id)} style={{marginLeft:8}}>Toggle</button></div>
          </div>
        ))}
      </div>
    </div>
  );
}
