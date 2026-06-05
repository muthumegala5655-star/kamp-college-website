import React from 'react';

function qrForRoll(roll, size=200){
  return `https://chart.googleapis.com/chart?cht=qr&chs=${size}x${size}&chl=${encodeURIComponent(roll)}`;
}

export default function StudentID({ student }){
  if(!student) return <div>No student data</div>;
  const { studentName, roll, department, block, room } = student;

  function downloadPNG(){
    const canvas = document.createElement('canvas');
    canvas.width = 600; canvas.height = 350;
    const ctx = canvas.getContext('2d');
    // background
    ctx.fillStyle = '#E6E6FA'; ctx.fillRect(0,0,canvas.width,canvas.height);
    // header
    ctx.fillStyle = '#4B0082'; ctx.fillRect(0,0,canvas.width,70);
    ctx.fillStyle = '#fff'; ctx.font = '24px sans-serif'; ctx.fillText('KAMP College Hostel ID',20,44);
    ctx.fillStyle = '#000'; ctx.font = '18px sans-serif'; ctx.fillText(studentName,20,110);
    ctx.fillText(`Roll: ${roll}`,20,140);
    ctx.fillText(`Dept: ${department}`,20,170);
    ctx.fillText(`Block: ${block} Room: ${room}`,20,200);
    const img = new Image(); img.crossOrigin = 'anonymous'; img.onload = ()=>{ ctx.drawImage(img,420,90,150,150); const a=document.createElement('a'); a.href=canvas.toDataURL('image/png'); a.download=`id_${roll}.png`; a.click(); };
    img.src = qrForRoll(roll,300);
  }

  function printCard(){
    const w = window.open('', '_blank');
    const html = `
      <html><head><title>ID ${roll}</title></head><body style="font-family:Arial;margin:0;padding:20px;background:#E6E6FA;">
        <div style="width:600px;border-radius:12px;padding:16px;background:#fff;">
          <h2 style="color:#4B0082">KAMP College Hostel ID</h2>
          <p><strong>${studentName}</strong></p>
          <p>Roll: ${roll}</p>
          <p>Dept: ${department}</p>
          <p>Block: ${block} Room: ${room}</p>
          <img src="${qrForRoll(roll,300)}" style="width:200px;height:200px;"/>
        </div>
      </body></html>`;
    w.document.write(html); w.document.close(); w.focus(); w.print();
  }

  return (
    <div style={{display:'flex',gap:12,alignItems:'center'}}>
      <div style={{flex:1}}>
        <h4>{studentName}</h4>
        <div>Roll: {roll}</div>
        <div>Department: {department}</div>
        <div>Block: {block} Room: {room}</div>
        <div style={{marginTop:8}}>
          <button onClick={downloadPNG} className="btn">Download ID</button>
          <button onClick={printCard} style={{marginLeft:8}}>Print ID</button>
        </div>
      </div>
      <div>
        <img alt="qr" src={qrForRoll(roll,300)} style={{width:140,height:140,borderRadius:8,background:'#fff'}} />
      </div>
    </div>
  );
}
