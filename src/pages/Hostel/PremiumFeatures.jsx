import React from 'react';

const FEATURES = [
  'QR Code Hostel Entry','Digital ID Verification','Online Room Change Request','Hostel Event Registration','Birthday Notifications','Lost & Found Portal','Emergency SOS Button','Parent Communication Portal','Student Suggestion Box','Hostel Rating & Feedback System'
];

export default function PremiumFeatures(){
  return (
    <div className="hostel-section">
      <h3>Extra Premium Features (Demo)</h3>
      <div className="hostel-list">
        {FEATURES.map(f=> <div key={f} style={{padding:8,borderBottom:'1px solid #eee'}}>{f} — <em>Demo placeholder (no backend)</em></div>)}
      </div>
    </div>
  );
}
