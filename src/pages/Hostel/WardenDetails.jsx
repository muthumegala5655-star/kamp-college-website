import React, { useState } from 'react';
import { useHostel } from './HostelProvider';

export default function WardenDetails(){
  const { warden, setWarden } = useHostel();
  const [form, setForm] = useState(warden[0] || {name:'',contact:'',email:'',office:'',duty:''});

  function change(e){ const {name,value}=e.target; setForm(f=>({...f,[name]:value})); }
  function save(){ setWarden([form]); alert('Warden details updated'); }

  return (
    <div className="hostel-section">
      <h3>Warden Details & Emergency Contacts</h3>
      <div style={{display:'flex',gap:8}}>
        <div style={{flex:1}}>
          <input name="name" value={form.name} onChange={change} placeholder="Warden Name" />
          <input name="contact" value={form.contact} onChange={change} placeholder="Contact Number" />
          <input name="email" value={form.email} onChange={change} placeholder="Email" />
          <input name="office" value={form.office} onChange={change} placeholder="Office Room" />
          <input name="duty" value={form.duty} onChange={change} placeholder="Duty Timing" />
          <div style={{marginTop:8}}><button className="btn" onClick={save}>Save</button></div>
        </div>
        <div style={{flex:1,background:'#fafafa',padding:12,borderRadius:8}}>
          <h4>Emergency Contact</h4>
          <p>Warden: {form.name}</p>
          <p>Phone: {form.contact}</p>
          <p>Email: {form.email}</p>
          <p>Office: {form.office}</p>
        </div>
      </div>
    </div>
  );
}
