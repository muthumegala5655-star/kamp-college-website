import React from 'react';

const FAC = [
  'High-Speed WiFi','Reading Hall','Smart Study Room','Indoor Games Arena','Gymnasium','Laundry Service','RO Drinking Water','Solar Water Heater','CCTV Monitoring','Biometric Entry','Medical First Aid Center','24x7 Security','Shuttle Service','TV Lounge','Music & Recreation Room','Mini Supermarket','Stationery Store','Prayer Room','Open-Air Seating Area'
];

export default function Facilities(){
  return (
    <div className="hostel-section">
      <h3>Hostel Facilities</h3>
      <div className="hostel-list">
        {FAC.map(f=> <div key={f} style={{padding:8,borderBottom:'1px solid #eee'}}>{f}</div>)}
      </div>
    </div>
  );
}
