import { useState } from 'react';
import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';
import './Contact.css';

const MENU_ITEMS = [
  { path: '/student/home',          label: 'Home' },
  { path: '/student/about',         label: 'About' },
  { path: '/student/gallery',       label: 'Gallery' },
  { path: '/student/departments',   label: 'Departments' },
  { path: '/student/portal',        label: 'Student Portal' },
  { path: '/student/leave',         label: 'Leave Form' },
  { path: '/student/pay-fees',      label: 'Pay Fees' },
  { path: '/student/attendance',    label: 'Attendance' },
  { path: '/student/marks',         label: 'Marks' },
  { path: '/student/hostel',        label: 'Hostel' },
  { path: '/student/mess',          label: 'Mess Management' },
  { path: '/student/events',        label: 'Events' },
  { path: '/student/contact',       label: 'Contact' },
  { path: '/student/profile',       label: 'Profile' },
  { path: '/student/notifications', label: 'Notifications' },
  { path: '/student/settings',      label: 'Settings' },
];

const CONTACT_INFO = [
  { icon: '📍', label: 'Address',      lines: ['KAMP College of Engineering and Technology,', 'Coimbatore, Tamil Nadu – 641 032, India'] },
  { icon: '📞', label: 'Phone',        lines: ['+91 9876 543 210', 'Admissions: +91 9123 456 780'] },
  { icon: '📧', label: 'Email',        lines: ['info@kampcollege.edu.in', 'principal@kampcollege.edu.in'] },
  { icon: '🌐', label: 'Website',      lines: ['www.kampcollege.edu.in'] },
  { icon: '🕐', label: 'Office Hours', lines: ['Mon – Fri: 9:00 AM – 5:00 PM', 'Saturday: 9:00 AM – 1:00 PM'] },
];

const DEPARTMENTS = [
  { dept: 'CSE',        email: 'cse@kampcollege.edu.in',        phone: '+91 9876 001 001' },
  { dept: 'IT',         email: 'it@kampcollege.edu.in',         phone: '+91 9876 001 002' },
  { dept: 'AI & DS',    email: 'aids@kampcollege.edu.in',       phone: '+91 9876 001 003' },
  { dept: 'ECE',        email: 'ece@kampcollege.edu.in',        phone: '+91 9876 001 004' },
  { dept: 'EEE',        email: 'eee@kampcollege.edu.in',        phone: '+91 9876 001 005' },
  { dept: 'Mechanical', email: 'mech@kampcollege.edu.in',       phone: '+91 9876 001 006' },
];

const FAQS = [
  { q: 'How can I apply for admission?',       a: 'Visit the Admissions section on our website or call the admissions helpline at +91 9123 456 780. Online applications are also accepted.' },
  { q: 'What are the available programs?',     a: 'We offer B.E./B.Tech in CSE, IT, AI&DS, ECE, EEE, and Mechanical Engineering. MBA and M.E. programs are also available.' },
  { q: 'How do I access my student portal?',   a: 'Your portal credentials are issued during the enrollment process. Contact the IT department if you face login issues.' },
  { q: 'Where is the college located?',        a: 'KAMP College is located in Coimbatore, Tamil Nadu — well-connected by city buses, trains, and private transport from the city center.' },
  { q: 'How can I contact my class advisor?',  a: 'Your class advisor details are available on the Student Portal under "My Profile → Class Advisor". You can also visit the department office.' },
];

function Contact() {
  const [form, setForm]       = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="page-shell">
      <Header title="Contact" />
      <div className="dashboard-layout">
        <Sidebar items={MENU_ITEMS} />
        <main className="content-area contact-content">

          {/* ── Page Header ── */}
          <div className="contact-page-header">
            <div>
              <h1 className="contact-page-title">Contact Us</h1>
              <p className="contact-page-sub">Reach out to KAMP College — we're here to help you.</p>
            </div>
          </div>

          {/* ── Top Row: Info + Form ── */}
          <div className="contact-top-row">

            {/* Contact Info Cards */}
            <div className="contact-info-panel">
              <div className="contact-info-header">
                <h2 className="contact-section-title">Get In Touch</h2>
                <p className="contact-section-sub">Multiple ways to reach us</p>
              </div>
              <div className="contact-info-list">
                {CONTACT_INFO.map(item => (
                  <div key={item.label} className="contact-info-item">
                    <span className="contact-info-icon">{item.icon}</span>
                    <div className="contact-info-body">
                      <span className="contact-info-label">{item.label}</span>
                      {item.lines.map(line => (
                        <span key={line} className="contact-info-line">{line}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="contact-social-row">
                <a href="#" className="contact-social-btn" aria-label="Facebook">📘 Facebook</a>
                <a href="#" className="contact-social-btn" aria-label="Instagram">📸 Instagram</a>
                <a href="#" className="contact-social-btn" aria-label="LinkedIn">💼 LinkedIn</a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-panel">
              <h2 className="contact-section-title">Send a Message</h2>
              <p className="contact-section-sub">We'll respond within 1–2 business days</p>

              {submitted ? (
                <div className="contact-success">
                  ✅ Message sent successfully! We'll get back to you soon.
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="contact-form-row-2">
                    <div className="contact-field">
                      <label>Full Name <span className="contact-req">*</span></label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        placeholder="Enter your full name"
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="contact-field">
                      <label>Email Address <span className="contact-req">*</span></label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        placeholder="your@email.com"
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="contact-field">
                    <label>Subject <span className="contact-req">*</span></label>
                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      placeholder="What is this regarding?"
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="contact-field">
                    <label>Message <span className="contact-req">*</span></label>
                    <textarea
                      name="message"
                      rows={5}
                      value={form.message}
                      placeholder="Type your message here..."
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <button type="submit" className="contact-submit-btn">
                    📨 Send Message
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* ── Department Contacts ── */}
          <div className="contact-dept-card">
            <h2 className="contact-section-title">Department Contacts</h2>
            <p className="contact-section-sub">Direct lines to each academic department</p>
            <div className="contact-dept-grid">
              {DEPARTMENTS.map(d => (
                <div key={d.dept} className="contact-dept-item">
                  <span className="contact-dept-name">{d.dept}</span>
                  <div className="contact-dept-details">
                    <span>📧 {d.email}</span>
                    <span>📞 {d.phone}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── FAQ ── */}
          <div className="contact-faq-card">
            <h2 className="contact-section-title">Frequently Asked Questions</h2>
            <p className="contact-section-sub">Quick answers to common queries</p>
            <div className="contact-faq-list">
              {FAQS.map((faq, i) => (
                <div key={i} className={`contact-faq-item ${openFaq === i ? 'contact-faq-open' : ''}`}>
                  <button
                    className="contact-faq-question"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span>{faq.q}</span>
                    <span className="contact-faq-chevron">{openFaq === i ? '▲' : '▼'}</span>
                  </button>
                  {openFaq === i && (
                    <div className="contact-faq-answer">{faq.a}</div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}

export default Contact;
