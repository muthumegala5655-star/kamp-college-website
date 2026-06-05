import React, { useState } from 'react';
import { useHostel } from './HostelProvider';
import { exportToCsv, parseCsv, downloadSampleCsv } from '../../utils/csv';

function empty(){ return { id:null, type:'Home Leave', from:'', to:'', reason:'', parentContact:'', studentName:'', roll:'', status:'Pending' } }

export default function LeaveManagement(){
  const { leaves, setLeaves } = useHostel();
  const [form, setForm] = useState(empty());
  const [q, setQ] = useState('');

  function change(e){ const {name,value}=e.target; setForm(f=>({...f,[name]:value})); }
  function submit(e){ e.preventDefault(); if(!form.studentName||!form.roll) return alert('Student required'); if(form.id) setLeaves(prev=>prev.map(p=>p.id===form.id?form:p)); else setLeaves(prev=>[...prev,{...form,id:Date.now()}]); setForm(empty()); }
  function approve(id){ setLeaves(prev=>prev.map(l=>l.id===id?{...l,status:'Approved'}:l)); }
  function reject(id){ setLeaves(prev=>prev.map(l=>l.id===id?{...l,status:'Rejected'}:l)); }

  const list = leaves.filter(l=>{ if(!q) return true; const s=q.toLowerCase(); return l.studentName.toLowerCase().includes(s)||l.roll.toLowerCase().includes(s)||l.status.toLowerCase().includes(s)});

  return (
    <div className="hostel-section">
      <h3>Hostel Leave Management</h3>
      <div style={{display:'flex',gap:8,marginBottom:8}}>
        <button className="btn" onClick={()=>exportToCsv('leaves.csv', leaves)}>Export CSV</button>
        <button onClick={()=>downloadSampleCsv('leaves_sample.csv',['type','studentName','roll','from','to','reason','parentContact','status'])}>Download Sample CSV</button>
        <input type="file" accept="text/csv" onChange={async e=>{ const f=e.target.files[0]; if(!f) return; const text=await f.text(); const rows=parseCsv(text); setLeaves(prev=>[...prev,...rows.map(r=>({...r,id:Date.now()+Math.random(),status:'Pending'}))]); }} />
      </div>
      <form className="hostel-form" onSubmit={submit}>
        <select name="type" value={form.type} onChange={change}><option>Home Leave</option><option>Emergency Leave</option><option>Weekend Leave</option></select>
        <input name="studentName" value={form.studentName} onChange={change} placeholder="Student Name" />
        <input name="roll" value={form.roll} onChange={change} placeholder="Roll Number" />
        <input name="from" type="date" value={form.from} onChange={change} />
        <input name="to" type="date" value={form.to} onChange={change} />
        <input name="parentContact" value={form.parentContact} onChange={change} placeholder="Parent Contact" />
        <textarea name="reason" value={form.reason} onChange={change} placeholder="Reason" />
        <div style={{flexBasis:'100%'}}>
          <button className="btn" type="submit">Submit Leave</button>
        </div>
      </form>

      <div style={{marginTop:12}}>
        <input placeholder="Search leaves" value={q} onChange={e=>setQ(e.target.value)} />
      </div>

      <div className="hostel-list">
        {list.map(l=> (
          <div key={l.id} style={{padding:8,borderBottom:'1px solid #eee'}}>
            <div><strong>{l.studentName}</strong> ({l.roll}) - {l.type} | {l.from} → {l.to}</div>
            <div>Status: <em>{l.status}</em></div>
            <div style={{marginTop:6}}>
              {l.status==='Pending' && <><button onClick={()=>approve(l.id)}>Approve</button><button onClick={()=>reject(l.id)} style={{marginLeft:8}}>Reject</button></>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
