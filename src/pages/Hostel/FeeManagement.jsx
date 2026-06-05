import React, { useState } from 'react';
import { useHostel } from './HostelProvider';
import { exportToCsv, parseCsv, downloadSampleCsv } from '../../utils/csv';

export default function FeeManagement(){
  const { fees, setFees } = useHostel();
  const [form, setForm] = useState({id:null,studentName:'',roll:'',amount:0,date:'',paid:false});
  const [q, setQ] = useState('');

  function change(e){ const {name,value}=e.target; setForm(f=>({...f,[name]:value})); }
  function submit(e){ e.preventDefault(); if(!form.studentName||!form.roll) return alert('Student required'); setFees(prev=>[...prev,{...form,id:Date.now()}]); setForm({id:null,studentName:'',roll:'',amount:0,date:'',paid:false}); }
  function pay(id){ setFees(prev=>prev.map(f=>f.id===id?{...f,paid:true}:f)); }

  const list = fees.filter(f=>{ if(!q) return true; const s=q.toLowerCase(); return f.studentName.toLowerCase().includes(s)||f.roll.toLowerCase().includes(s)||(f.paid? 'paid':'due').includes(s)});

  function downloadReceipt(rec){ const data = `Receipt\nStudent:${rec.studentName}\nRoll:${rec.roll}\nAmount:${rec.amount}\nDate:${rec.date}\nPaid:${rec.paid}`; const blob = new Blob([data],{type:'text/plain'}); const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download=`receipt_${rec.id}.txt`; a.click(); URL.revokeObjectURL(url); }

  return (
    <div className="hostel-section">
      <h3>Hostel Fee Management</h3>
      <div style={{display:'flex',gap:8,marginBottom:8}}>
        <button className="btn" onClick={()=>exportToCsv('fees.csv', fees)}>Export CSV</button>
        <button onClick={()=>downloadSampleCsv('fees_sample.csv',['studentName','roll','amount','date','paid'])}>Download Sample CSV</button>
        <input type="file" accept="text/csv" onChange={async e=>{ const f=e.target.files[0]; if(!f) return; const text=await f.text(); const rows=parseCsv(text); setFees(prev=>[...prev,...rows.map(r=>({...r,id:Date.now()+Math.random(),paid:r.paid==='true'||r.paid==='1'}))]); }} />
      </div>
      <form className="hostel-form" onSubmit={submit}>
        <input name="studentName" value={form.studentName} onChange={change} placeholder="Student Name" />
        <input name="roll" value={form.roll} onChange={change} placeholder="Roll" />
        <input name="amount" type="number" value={form.amount} onChange={change} placeholder="Amount" />
        <input name="date" type="date" value={form.date} onChange={change} />
        <div style={{flexBasis:'100%'}}><button className="btn" type="submit">Add Fee Record</button></div>
      </form>

      <div style={{marginTop:12}}>
        <input placeholder="Search fees" value={q} onChange={e=>setQ(e.target.value)} />
      </div>

      <div className="hostel-list">
        {list.map(f=> (
          <div key={f.id} style={{padding:8,borderBottom:'1px solid #eee'}}>
            <div><strong>{f.studentName}</strong> ({f.roll}) — ₹{f.amount} | {f.date}</div>
            <div>Status: {f.paid? 'Paid':'Due'}</div>
            <div style={{marginTop:6}}>
              {!f.paid && <button onClick={()=>pay(f.id)}>Mark Paid</button>}
              <button onClick={()=>downloadReceipt(f)} style={{marginLeft:8}}>Download Receipt</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
