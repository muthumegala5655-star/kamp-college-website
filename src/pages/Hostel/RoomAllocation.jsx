import React, { useEffect, useState, useRef } from 'react';
import { useHostel } from './HostelProvider';
import { exportToCsv, parseCsv, downloadSampleCsv } from '../../utils/csv';

const ROOM_TYPES = ['Single Sharing','Double Sharing','Triple Sharing','Four Sharing'];
const BLOCKS = ['Block A','Block B','Block C','Block D'];

function emptyForm(){
  return {
    id: null, studentName:'', roll:'', department:'', year:'', block:BLOCKS[0], floor:'', room:'', bed:'', roomType:ROOM_TYPES[0], joining:''
  };
}

export default function RoomAllocation(){
  const { allocations, setAllocations, allocationHistory, setAllocationHistory } = useHostel();
  const [form, setForm] = useState(emptyForm());
  const [query, setQuery] = useState('');

  useEffect(()=>{
    // keep form id unique
  },[]);

  function handleChange(e){
    const {name, value} = e.target; setForm(f=>({...f,[name]:value}));
  }

  function handleSubmit(e){
    e.preventDefault();
    if(!form.studentName || !form.roll) return alert('Student Name and Roll are required');
    if(form.id){
      setAllocations(prev=>prev.map(p=>p.id===form.id?{...form}:p));
    } else {
      const id = Date.now();
      const rec = {...form, id};
      setAllocations(prev=>[...prev, rec]);
      setAllocationHistory(prev=>[...prev,{...rec, action:'Allocated', at:new Date().toISOString()}]);
    }
    setForm(emptyForm());
  }

  function editItem(it){ setForm(it); window.scrollTo({top:0,behavior:'smooth'}); }
  function delItem(id){ if(!confirm('Delete allocation?')) return; setAllocations(prev=>prev.filter(p=>p.id!==id)); setAllocationHistory(prev=>[...prev,{id,action:'Deleted',at:new Date().toISOString()}]); }
  function vacate(id){ if(!confirm('Vacate room for this student?')) return; setAllocations(prev=>prev.filter(p=>p.id!==id)); setAllocationHistory(prev=>[...prev,{id,action:'Vacated',at:new Date().toISOString()}]); }

  const filtered = allocations.filter(a=>{
    if(!query) return true;
    const q = query.toLowerCase();
    return a.studentName.toLowerCase().includes(q) || a.roll.toLowerCase().includes(q) || a.room.toLowerCase().includes(q);
  });

  return (
    <div className="hostel-section">
      <h3>Room Allocation Management</h3>
      <div style={{display:'flex',gap:8,marginBottom:8}}>
        <button onClick={()=>exportToCsv('room_allocations.csv', allocations)} className="btn">Export CSV</button>
        <button onClick={()=>downloadSampleCsv('room_allocations_sample.csv',['studentName','roll','department','year','block','floor','room','bed','roomType','joining'])}>Download Sample CSV</button>
        <input ref={fileRef=>{ if(fileRef) fileRef.accept='text/csv' }} type="file" id="alloc-import" onChange={async e=>{
          const f = e.target.files[0]; if(!f) return; const text=await f.text(); const rows=parseCsv(text); const valid=rows.filter(r=>r.studentName && r.roll); setAllocations(prev=>[...prev,...rows.map(r=>({...r,id:Date.now()+Math.random()}))]);
        }} />
      </div>
      <form className="hostel-form" onSubmit={handleSubmit}>
        <input name="studentName" value={form.studentName} onChange={handleChange} placeholder="Student Name" />
        <input name="roll" value={form.roll} onChange={handleChange} placeholder="Roll Number" />
        <input name="department" value={form.department} onChange={handleChange} placeholder="Department" />
        <input name="year" value={form.year} onChange={handleChange} placeholder="Year" />
        <select name="block" value={form.block} onChange={handleChange}>{BLOCKS.map(b=> <option key={b} value={b}>{b}</option>)}</select>
        <input name="floor" value={form.floor} onChange={handleChange} placeholder="Floor Number" />
        <input name="room" value={form.room} onChange={handleChange} placeholder="Room Number" />
        <input name="bed" value={form.bed} onChange={handleChange} placeholder="Bed Number" />
        <select name="roomType" value={form.roomType} onChange={handleChange}>{ROOM_TYPES.map(r=> <option key={r} value={r}>{r}</option>)}</select>
        <input name="joining" type="date" value={form.joining} onChange={handleChange} />
        <div style={{flexBasis:'100%'}}>
          <button type="submit" className="btn">{form.id? 'Update Allocation':'Add Allocation'}</button>
          <button type="button" onClick={()=>setForm(emptyForm())} style={{marginLeft:8}}>Clear</button>
        </div>
      </form>

      <div style={{marginTop:12}}>
        <input placeholder="Search by name, roll or room" value={query} onChange={e=>setQuery(e.target.value)} />
      </div>

      <div className="hostel-list">
        {filtered.length===0? <div>No allocations</div> : (
          <table style={{width:'100%',borderCollapse:'collapse'}}>
            <thead><tr><th>Name</th><th>Roll</th><th>Block</th><th>Room</th><th>Bed</th><th>Type</th><th>Joining</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map(a=> (
                <tr key={a.id} style={{borderTop:'1px solid #eee'}}>
                  <td>{a.studentName}</td>
                  <td>{a.roll}</td>
                  <td>{a.block} (Floor {a.floor})</td>
                  <td>{a.room}</td>
                  <td>{a.bed}</td>
                  <td>{a.roomType}</td>
                  <td>{a.joining}</td>
                  <td>
                    <button onClick={()=>editItem(a)}>Edit</button>
                    <button onClick={()=>vacate(a.id)} style={{marginLeft:6}}>Vacate</button>
                    <button onClick={()=>delItem(a.id)} style={{marginLeft:6}}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

    </div>
  );
}
