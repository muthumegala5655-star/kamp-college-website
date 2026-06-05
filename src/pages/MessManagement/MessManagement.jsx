import { useState } from 'react';
import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import './MessManagement.css';

/* ── Data ──────────────────────────────────────────────────── */
const MENU = {
  Monday: { breakfast: 'Idli, Pongal, Vada, Coffee', lunch: 'Rice, Sambar, Cabbage Poriyal, Curd', dinner: 'Chapati, Dal Makhani, Rice' },
  Tuesday: { breakfast: 'Dosa, Chutney, Upma, Tea', lunch: 'Rice, Rasam, Beans Fry, Papad', dinner: 'Poori, Aloo Curry, Kheer' },
  Wednesday: { breakfast: 'Pongal, Medu Vada, Sambhar, Coffee', lunch: 'Rice, Kootu, Pickle, Butter Milk', dinner: 'Fried Rice, Gobi Manchurian' },
  Thursday: { breakfast: 'Bread Toast, Omelette, Juice', lunch: 'Rice, Chicken Curry, Salad, Curd', dinner: 'Roti, Paneer Butter Masala' },
  Friday: { breakfast: 'Idiyappam, Coconut Milk, Tea', lunch: 'Lemon Rice, Curd Rice, Papad, Pickle', dinner: 'Chapati, Mixed Veg Curry, Rice' },
  Saturday: { breakfast: 'Poha, Banana, Coffee', lunch: 'Biryani, Raita, Boiled Egg, Dessert', dinner: 'Parotta, Egg Curry, Kheer' },
  Sunday: { breakfast: 'Idli, Puri, Halwa, Coffee', lunch: 'Special Meals – Full Thali, Sweet, Salad', dinner: 'Noodles, Manchurian, Ice Cream' },
};

const DAYS = Object.keys(MENU);
const TODAY_NAME = DAYS[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1];

const FEATURES = [
  { icon: '📱', label: 'Digital Meal Token', desc: 'Scan QR code at entry' },
  { icon: '🥗', label: 'Nutrition Tracking', desc: 'Daily calorie dashboard' },
  { icon: '⭐', label: 'Meal Rating', desc: 'Rate toda s food quality' },
  { icon: '🗳️', label: 'Weekly Food Voting', desc: 'Vote for your favourite dish' },
  { icon: '📋', label: 'Monthly Survey', desc: 'Help us improve the menu' },
  { icon: '💬', label: 'Student Feedback', desc: 'Report issues instantly' },
];

const NUTRITION = [
  { label: 'Calories', value: 2200, unit: 'kcal', pct: 88, color: '#5B0AA8' },
  { label: 'Protein', value: 68, unit: 'g', pct: 72, color: '#16a34a' },
  { label: 'Carbohydrates', value: 310, unit: 'g', pct: 85, color: '#ea580c' },
  { label: 'Fats', value: 55, unit: 'g', pct: 60, color: '#0891b2' },
];

const MEAL_TIMES = [
  { meal: 'Breakfast', time: '7:00 – 9:00 AM', icon: '🌅', status: 'open' },
  { meal: 'Lunch', time: '12:00 – 2:00 PM', icon: '☀️', status: 'open' },
  { meal: 'Snacks', time: '4:30 – 5:30 PM', icon: '🫖', status: 'closed' },
  { meal: 'Dinner', time: '7:30 – 9:00 PM', icon: '🌙', status: 'upcoming' },
];

const MENU_ITEMS = [
  { path: '/student/home', label: 'Home' },
  { path: '/student/about', label: 'About' },
  { path: '/student/gallery', label: 'Gallery' },
  { path: '/student/departments', label: 'Departments' },
  { path: '/student/portal', label: 'Student Portal' },
  { path: '/student/leave', label: 'Leave Form' },
  { path: '/student/pay-fees', label: 'Pay Fees' },
  { path: '/student/attendance', label: 'Attendance' },
  { path: '/student/marks', label: 'Marks' },
  { path: '/student/hostel', label: 'Hostel' },
  { path: '/student/mess', label: 'Mess Management' },
  { path: '/student/events', label: 'Events' },
  { path: '/student/contact', label: 'Contact' },
  { path: '/student/profile', label: 'Profile' },
  { path: '/student/notifications', label: 'Notifications' },
  { path: '/student/settings', label: 'Settings' },
];

/* ── Component ─────────────────────────────────────────────── */
function MessManagement() {
  const [activeDay, setActiveDay] = useState(TODAY_NAME);
  const [ratings, setRatings] = useState({});
  const [tokenUsed, setTokenUsed] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const dayMenu = MENU[activeDay];

  const handleRate = (meal, stars) => {
    setRatings(prev => ({ ...prev, [meal]: stars }));
  };

  const handleFeedback = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFeedback('');
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="page-shell">
      <Header title="Mess Management" />
      <div className="dashboard-layout">
        <Sidebar items={MENU_ITEMS} />
        <main className="content-area mess-content">

          {/* ── Page Header ── */}
          <div className="mess-page-header">
            <div>
              <h1 className="mess-page-title">Mess Management</h1>
              <p className="mess-page-sub">KAMP College Dining Services · {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>
            <button
              className={`mess-token-btn ${tokenUsed ? 'mess-token-used' : ''}`}
              onClick={() => setTokenUsed(t => !t)}
            >
              {tokenUsed ? '✅ Token Used' : '🎫 Use Meal Token'}
            </button>
          </div>

          {/* ── Stats Row ── */}
          <div className="mess-stats-row">
            <div className="mess-stat-card" style={{ '--accent': '#5B0AA8' }}>
              <div className="mess-stat-icon">🍽️</div>
              <div className="mess-stat-body">
                <span className="mess-stat-val">1,240</span>
                <span className="mess-stat-lbl">Meals Today</span>
              </div>
            </div>
            <div className="mess-stat-card" style={{ '--accent': '#16a34a' }}>
              <div className="mess-stat-icon">⭐</div>
              <div className="mess-stat-body">
                <span className="mess-stat-val">4.3</span>
                <span className="mess-stat-lbl">Avg Rating</span>
              </div>
            </div>
            <div className="mess-stat-card" style={{ '--accent': '#ea580c' }}>
              <div className="mess-stat-icon">👥</div>
              <div className="mess-stat-body">
                <span className="mess-stat-val">856</span>
                <span className="mess-stat-lbl">Students Enrolled</span>
              </div>
            </div>
            <div className="mess-stat-card" style={{ '--accent': '#0891b2' }}>
              <div className="mess-stat-icon">🕐</div>
              <div className="mess-stat-body">
                <span className="mess-stat-val">4</span>
                <span className="mess-stat-lbl">Meal Slots / Day</span>
              </div>
            </div>
          </div>

          {/* ── Meal Timings ── */}
          <div className="mess-timings-row">
            {MEAL_TIMES.map(m => (
              <div key={m.meal} className={`mess-timing-card mess-timing-${m.status}`}>
                <span className="mess-timing-icon">{m.icon}</span>
                <div>
                  <span className="mess-timing-meal">{m.meal}</span>
                  <span className="mess-timing-time">{m.time}</span>
                </div>
                <span className={`mess-timing-badge mess-badge-${m.status}`}>
                  {m.status === 'open' ? 'Open' : m.status === 'closed' ? 'Closed' : 'Upcoming'}
                </span>
              </div>
            ))}
          </div>

          {/* ── Weekly Menu ── */}
          <div className="mess-menu-card">
            <div className="mess-menu-header">
              <div>
                <h2 className="mess-section-title">Weekly Menu</h2>
                <p className="mess-section-sub">Tap a day to view its meals</p>
              </div>
            </div>

            {/* Day tabs */}
            <div className="mess-day-tabs">
              {DAYS.map(day => (
                <button
                  key={day}
                  className={`mess-day-tab ${activeDay === day ? 'mess-day-tab--active' : ''} ${day === TODAY_NAME ? 'mess-day-tab--today' : ''}`}
                  onClick={() => setActiveDay(day)}
                >
                  {day.slice(0, 3)}
                  {day === TODAY_NAME && <span className="mess-today-dot" />}
                </button>
              ))}
            </div>

            {/* Meal cards */}
            <div className="mess-meals-grid">
              {['breakfast', 'lunch', 'dinner'].map(meal => {
                const icons = { breakfast: '🌅', lunch: '☀️', dinner: '🌙' };
                const labels = { breakfast: 'Breakfast', lunch: 'Lunch', dinner: 'Dinner' };
                return (
                  <div key={meal} className="mess-meal-card">
                    <div className="mess-meal-header">
                      <span className="mess-meal-icon">{icons[meal]}</span>
                      <span className="mess-meal-label">{labels[meal]}</span>
                    </div>
                    <p className="mess-meal-items">{dayMenu[meal]}</p>

                    {/* Star Rating */}
                    {activeDay === TODAY_NAME && (
                      <div className="mess-rating-row">
                        <span className="mess-rating-lbl">Rate:</span>
                        {[1, 2, 3, 4, 5].map(s => (
                          <button
                            key={s}
                            className={`mess-star ${ratings[meal] >= s ? 'mess-star--active' : ''}`}
                            onClick={() => handleRate(meal, s)}
                            aria-label={`Rate ${meal} ${s} stars`}
                          >★</button>
                        ))}
                        {ratings[meal] && <span className="mess-rated-msg">Rated!</span>}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── Bottom Row: Nutrition + Features + Feedback ── */}
          <div className="mess-bottom-row">

            {/* Nutrition Panel */}
            <div className="mess-nutrition-card">
              <h3 className="mess-section-title">Today's Nutrition</h3>
              <p className="mess-section-sub">Estimated daily intake</p>
              <div className="mess-nutrition-list">
                {NUTRITION.map(n => (
                  <div key={n.label} className="mess-nutrition-row">
                    <div className="mess-nutrition-labels">
                      <span className="mess-nutrition-name">{n.label}</span>
                      <span className="mess-nutrition-val" style={{ color: n.color }}>{n.value} {n.unit}</span>
                    </div>
                    <div className="mess-nutrition-bar">
                      <div className="mess-nutrition-fill" style={{ width: `${n.pct}%`, background: n.color }} />
                    </div>
                    <span className="mess-nutrition-pct">{n.pct}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Features */}
            <div className="mess-features-card">
              <h3 className="mess-section-title">Mess Features</h3>
              <p className="mess-section-sub">Available digital services</p>
              <div className="mess-features-grid">
                {FEATURES.map(f => (
                  <div key={f.label} className="mess-feature-item">
                    <span className="mess-feature-icon">{f.icon}</span>
                    <div>
                      <span className="mess-feature-label">{f.label}</span>
                      <span className="mess-feature-desc">{f.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Feedback Form */}
            <div className="mess-feedback-card">
              <h3 className="mess-section-title">Submit Feedback</h3>
              <p className="mess-section-sub">Help us improve your dining experience</p>
              {submitted ? (
                <div className="mess-feedback-success">
                  ✅ Thank you! Your feedback has been submitted.
                </div>
              ) : (
                <form className="mess-feedback-form" onSubmit={handleFeedback}>
                  <textarea
                    className="mess-feedback-textarea"
                    rows={5}
                    placeholder="Share your thoughts about the food, hygiene, service..."
                    value={feedback}
                    onChange={e => setFeedback(e.target.value)}
                    required
                  />
                  <button type="submit" className="mess-feedback-btn">
                    Send Feedback
                  </button>
                </form>
              )}
            </div>

          </div>

        </main>
      </div>
    </div>
  );
}

export default MessManagement;
