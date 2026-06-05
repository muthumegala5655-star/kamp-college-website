import React, { useState } from 'react';
import { useHostel } from './HostelProvider';

export default function Announcements(){
  const { announcements, setAnnouncements } = useHostel();
  const [form, setForm] = useState({id:null,title:'',type:'Circulars',body:''});
  const [q, setQ] = useState('');

  function change(e){ const {name,value}=e.target; setForm(f=>({...f,[name]:value})); }
  function submit(e){ e.preventDefault(); if(!form.title) return alert('Title required'); if(form.id) setAnnouncements(prev=>prev.map(a=>a.id===form.id?form:a)); else setAnnouncements(prev=>[...prev,{...form,id:Date.now(),at:new Date().toISOString()}]); setForm({id:null,title:'',type:'Circulars',body:''}); }
  function edit(a){ setForm(a); }
  function del(id){ if(!confirm('Delete announcement?')) return; setAnnouncements(prev=>prev.filter(a=>a.id!==id)); }

  const list = announcements.filter(a=>{ if(!q) return true; const s=q.toLowerCase(); return a.title.toLowerCase().includes(s)||a.type.toLowerCase().includes(s)});

  return (
    <div className="hostel-section">
      <h3>Hostel Announcements</h3>
      <form className="hostel-form" onSubmit={submit}>
        <input name="title" value={form.title} onChange={change} placeholder="Title" />
        <select name="type" value={form.type} onChange={change}><option>Circulars</option><option>Maintenance Notices</option><option>Rules Updates</option><option>Event Notices</option></select>
        <textarea name="body" value={form.body} onChange={change} placeholder="Message body" />
        <div style={{flexBasis:'100%'}}><button className="btn" type="submit">Post Announcement</button></div>
      </form>

      <div style={{marginTop:12}}>
        <input placeholder="Search announcements" value={q} onChange={e=>setQ(e.target.value)} />
      </div>

      <div className="hostel-list">
        {list.map(a=> (
          <div key={a.id} style={{padding:8,borderBottom:'1px solid #eee'}}>
            <div><strong>{a.title}</strong> — <em>{a.type}</em></div>
            <div>{a.body}</div>
            <div style={{marginTop:6}}>
              <button onClick={()=>edit(a)}>Edit</button>
              <button onClick={()=>del(a.id)} style={{marginLeft:8}}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
