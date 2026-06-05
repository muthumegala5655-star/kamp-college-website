import React, { useState } from 'react';
import { useHostel } from './HostelProvider';
import { exportToCsv, parseCsv, downloadSampleCsv } from '../../utils/csv';

function empty(){ return { id:null, visitorName:'', relation:'', studentName:'', roll:'', phone:'', date:'', checkIn:'', checkOut:'', purpose:'', approved:false } }

export default function Visitors(){
  const { visitors, setVisitors } = useHostel();
  const [form, setForm] = useState(empty());
  const [q, setQ] = useState('');

  function handleChange(e){ const {name,value}=e.target; setForm(f=>({...f,[name]:value})); }
  function submit(e){ e.preventDefault(); if(!form.visitorName || !form.roll) return alert('Visitor name and student roll required');
    if(form.id) setVisitors(prev=>prev.map(p=>p.id===form.id?form:p)); else { setVisitors(prev=>[...prev,{...form,id:Date.now()}]); }
    setForm(empty());
  }

  function approve(id){ setVisitors(prev=>prev.map(v=>v.id===id?{...v,approved:true}:v)); }
  function del(id){ if(!confirm('Delete visitor?')) return; setVisitors(prev=>prev.filter(v=>v.id!==id)); }

  const list = visitors.filter(v=>{ if(!q) return true; const s=q.toLowerCase(); return v.visitorName.toLowerCase().includes(s)||v.roll.toLowerCase().includes(s)||v.studentName.toLowerCase().includes(s)});

  return (
    <div className="hostel-section">
      <h3>Visitor Management</h3>
      <div style={{display:'flex',gap:8,marginBottom:8}}>
        <button className="btn" onClick={()=>exportToCsv('visitors.csv', visitors)}>Export CSV</button>
        <button onClick={()=>downloadSampleCsv('visitors_sample.csv',['visitorName','relation','studentName','roll','phone','date','checkIn','checkOut','purpose'])}>Download Sample CSV</button>
        <input type="file" accept="text/csv" onChange={async e=>{ const f=e.target.files[0]; if(!f) return; const text=await f.text(); const rows=parseCsv(text); setVisitors(prev=>[...prev,...rows.map(r=>({...r,id:Date.now()+Math.random(),approved:false}))]); }} />
      </div>
      <form className="hostel-form" onSubmit={submit}>
        <input name="visitorName" value={form.visitorName} onChange={handleChange} placeholder="Visitor Name" />
        <input name="relation" value={form.relation} onChange={handleChange} placeholder="Relation" />
        <input name="studentName" value={form.studentName} onChange={handleChange} placeholder="Student Name" />
        <input name="roll" value={form.roll} onChange={handleChange} placeholder="Student Roll" />
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" />
        <input name="date" type="date" value={form.date} onChange={handleChange} />
        <input name="checkIn" type="time" value={form.checkIn} onChange={handleChange} />
        <input name="checkOut" type="time" value={form.checkOut} onChange={handleChange} />
        <input name="purpose" value={form.purpose} onChange={handleChange} placeholder="Purpose" />
        <div style={{flexBasis:'100%'}}>
          <button className="btn" type="submit">Register Visitor</button>
        </div>
      </form>

      <div style={{marginTop:12}}>
        <input placeholder="Search visitors" value={q} onChange={e=>setQ(e.target.value)} />
      </div>

      <div className="hostel-list">
        {list.map(v=> (
          <div key={v.id} style={{padding:8,borderBottom:'1px solid #eee'}}>
            <div><strong>{v.visitorName}</strong> - {v.relation} (Visiting: {v.studentName} / {v.roll})</div>
            <div>{v.date} {v.checkIn} - {v.checkOut} | {v.purpose}</div>
            <div style={{marginTop:6}}>
              {!v.approved && <button onClick={()=>approve(v.id)}>Approve</button>}
              <button onClick={()=>del(v.id)} style={{marginLeft:8}}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
