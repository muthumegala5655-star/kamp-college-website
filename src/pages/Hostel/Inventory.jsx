import React, { useState } from 'react';
import { useHostel } from './HostelProvider';

const ITEMS = ['Cot','Mattress','Chair','Table','Fan','Cupboard','Study Lamp'];

export default function Inventory(){
  const { inventory, setInventory } = useHostel();
  const [form, setForm] = useState({id:null,item:ITEMS[0],studentName:'',roll:'',issuedOn:''});

  function change(e){ const {name,value}=e.target; setForm(f=>({...f,[name]:value})); }
  function issue(e){ e.preventDefault(); if(!form.studentName||!form.roll) return alert('Student required'); setInventory(prev=>[...prev,{...form,id:Date.now(),action:'issued'}]); setForm({id:null,item:ITEMS[0],studentName:'',roll:'',issuedOn:''}); }
  function returnItem(id){ setInventory(prev=>[...prev,{...prev.find(i=>i.id===id),id:Date.now(),action:'returned'}]); }

  return (
    <div className="hostel-section">
      <h3>Hostel Inventory Management</h3>
      <form className="hostel-form" onSubmit={issue}>
        <select name="item" value={form.item} onChange={change}>{ITEMS.map(i=> <option key={i}>{i}</option>)}</select>
        <input name="studentName" value={form.studentName} onChange={change} placeholder="Student Name" />
        <input name="roll" value={form.roll} onChange={change} placeholder="Roll" />
        <input name="issuedOn" type="date" value={form.issuedOn} onChange={change} />
        <div style={{flexBasis:'100%'}}><button className="btn" type="submit">Issue Item</button></div>
      </form>

      <div className="hostel-list">
        {inventory.map(i=> (
          <div key={i.id} style={{padding:8,borderBottom:'1px solid #eee'}}>
            <div>{i.action || 'issued'}: <strong>{i.item}</strong> — {i.studentName} ({i.roll})</div>
            <div>Date: {i.issuedOn}</div>
            {i.action!=='returned' && <button onClick={()=>returnItem(i.id)}>Return</button>}
          </div>
        ))}
      </div>
    </div>
  );
}
