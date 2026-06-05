import './ProfileCard.css';

function ProfileCard({ title, details }) {
  return (
    <section className="profile-card-shell">
      <div className="profile-card-header">
        <h3>{title}</h3>
        <span>Overview</span>
      </div>
      <div className="profile-card-grid">
        {Object.entries(details).map(([key, value]) => (
          <div key={key} className="profile-card-item">
            <span>{key}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProfileCard;
