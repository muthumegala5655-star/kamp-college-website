import React, { useState } from 'react';
import { useHostel } from './HostelProvider';
import { exportToCsv, parseCsv, downloadSampleCsv } from '../../utils/csv';

const CATS = ['Electrical','Plumbing','Internet','Cleaning','Furniture','Security','Water Supply','Food Related'];

function empty(){ return { id:null, title:'', description:'', category:CATS[0], priority:'Normal', status:'Pending' } }

export default function Complaints(){
  const { complaints, setComplaints } = useHostel();
  const [form, setForm] = useState(empty());
  const [q, setQ] = useState('');

  function change(e){ const {name,value}=e.target; setForm(f=>({...f,[name]:value})); }
  function submit(e){ e.preventDefault(); if(!form.title) return alert('Title required'); if(form.id) setComplaints(prev=>prev.map(p=>p.id===form.id?form:p)); else setComplaints(prev=>[...prev,{...form,id:Date.now()}]); setForm(empty()); }
  function updateStatus(id,status){ setComplaints(prev=>prev.map(c=>c.id===id?{...c,status}:c)); }
  function del(id){ if(!confirm('Delete complaint?')) return; setComplaints(prev=>prev.filter(c=>c.id!==id)); }

  const list = complaints.filter(c=>{ if(!q) return true; const s=q.toLowerCase(); return c.title.toLowerCase().includes(s)||c.category.toLowerCase().includes(s)||c.status.toLowerCase().includes(s)});

  return (
    <div className="hostel-section">
      <h3>Hostel Complaint Management</h3>
      <div style={{display:'flex',gap:8,marginBottom:8}}>
        <button className="btn" onClick={()=>exportToCsv('complaints.csv', complaints)}>Export CSV</button>
        <button onClick={()=>downloadSampleCsv('complaints_sample.csv',['title','description','category','priority','status'])}>Download Sample CSV</button>
        <input type="file" accept="text/csv" onChange={async e=>{ const f=e.target.files[0]; if(!f) return; const text=await f.text(); const rows=parseCsv(text); setComplaints(prev=>[...prev,...rows.map(r=>({...r,id:Date.now()+Math.random(),status:'Pending'}))]); }} />
      </div>
      <form className="hostel-form" onSubmit={submit}>
        <input name="title" value={form.title} onChange={change} placeholder="Title" />
        <select name="category" value={form.category} onChange={change}>{CATS.map(c=> <option key={c}>{c}</option>)}</select>
        <select name="priority" value={form.priority} onChange={change}><option>Low</option><option>Normal</option><option>High</option></select>
        <textarea name="description" value={form.description} onChange={change} placeholder="Description" />
        <div style={{flexBasis:'100%'}}><button className="btn" type="submit">Submit Complaint</button></div>
      </form>

      <div style={{marginTop:12}}>
        <input placeholder="Search complaints" value={q} onChange={e=>setQ(e.target.value)} />
      </div>

      <div className="hostel-list">
        {list.map(c=> (
          <div key={c.id} style={{padding:8,borderBottom:'1px solid #eee'}}>
            <div><strong>{c.title}</strong> - {c.category} | Priority: {c.priority}</div>
            <div>{c.description}</div>
            <div>Status: {c.status}</div>
            <div style={{marginTop:6}}>
              {c.status!=='Resolved' && <button onClick={()=>updateStatus(c.id,'In Progress')}>Mark In Progress</button>}
              {c.status!=='Resolved' && <button onClick={()=>updateStatus(c.id,'Resolved')} style={{marginLeft:8}}>Resolve</button>}
              <button onClick={()=>del(c.id)} style={{marginLeft:8}}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
