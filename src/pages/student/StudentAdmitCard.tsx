import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Icon } from '../../components/AdminPrimitives'
import { useAuth } from '../../context/auth-context'

const navItems = [
  { label: 'Dashboard', icon: 'dashboard', to: '/student/dashboard' },
  { label: 'Assignments', icon: 'assignment', to: '/student/assignments', count: '0' },
  { label: 'Attendance', icon: 'event_available', to: '/student/attendance' },
  { label: 'Admit Card', icon: 'badge', to: '/student/admit-card' },
  { label: 'Results & Marksheet', icon: 'fact_check' },
  { label: 'Notices & Events', icon: 'campaign', count: '0' },
  { label: 'My Profile', icon: 'person' },
]

const examinations = [
  {
    id: 'second-terminal',
    label: 'Second Terminal Exam — 2083 BS',
    title: 'Second Terminal Examination (2083 BS)',
    available: true,
  },
  {
    id: 'first-terminal',
    label: 'First Terminal Exam — 2083 BS',
    title: 'First Terminal Examination (2083 BS)',
    available: false,
  },
]

const examSchedule = [
  { date: 'Dec 15, 2026', code: 'ENG-101', subject: 'Compulsory English', time: '10:00 AM – 1:00 PM' },
  { date: 'Dec 17, 2026', code: 'MAT-102', subject: 'Compulsory Mathematics', time: '10:00 AM – 1:00 PM' },
  { date: 'Dec 19, 2026', code: 'SCI-103', subject: 'Science & Technology', time: '10:00 AM – 1:00 PM' },
  { date: 'Dec 21, 2026', code: 'NEP-104', subject: 'Compulsory Nepali', time: '10:00 AM – 1:00 PM' },
]

export default function StudentAdmitCard() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [selectedExamId, setSelectedExamId] = useState(examinations[0].id)
  const navigate = useNavigate()
  const { signOut, user } = useAuth()
  const studentName = user?.username || 'Aarav Shrestha'
  const studentInitials = studentName.split(/\s+/).filter(Boolean).map((part) => part[0]).slice(0, 2).join('').toUpperCase() || 'S'
  const selectedExam = examinations.find((exam) => exam.id === selectedExamId) ?? examinations[0]

  async function handleSignOut() {
    await signOut().catch(() => undefined)
    navigate('/login', { replace: true })
  }

  return (
    <div className="student-shell">
      {mobileOpen && <button className="student-sidebar-backdrop" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <aside className={`student-sidebar ${mobileOpen ? 'is-open' : ''}`}>
        <Link to="/student/dashboard" className="student-brand" onClick={() => setMobileOpen(false)}>
          <img src="/virtualgyan-nepal-logo.png" alt="Virtual Gyan Nepal" />
          <span>Student</span>
        </Link>
        <nav className="student-nav" aria-label="Student navigation">
          {navItems.map((item) => (
            item.to ? (
              <NavLink key={item.label} to={item.to} end className={({ isActive }) => `student-nav-link ${isActive ? 'active' : ''}`} onClick={() => setMobileOpen(false)}>
                <Icon name={item.icon} />
                <span>{item.label}</span>
                {item.count && <b>{item.count}</b>}
              </NavLink>
            ) : (
              <button key={item.label} type="button" className="student-nav-link" onClick={() => setMobileOpen(false)}>
                <Icon name={item.icon} />
                <span>{item.label}</span>
                {item.count && <b>{item.count}</b>}
              </button>
            )
          ))}
        </nav>
        <button className="student-signout" type="button" onClick={handleSignOut}><Icon name="logout" />Sign Out</button>
      </aside>

      <div className="student-main">
        <header className="student-topbar">
          <div className="student-breadcrumb">
            <button className="student-menu-button" type="button" aria-label="Toggle navigation menu" onClick={() => setMobileOpen((open) => !open)}>
              <Icon name="menu" />
            </button>
            <span>Student Portal</span><Icon name="chevron_right" /><strong>Admit Card</strong>
          </div>
          <div className="student-top-actions">
            <label className="student-search"><Icon name="search" /><input type="search" placeholder="Search assignments, notes, notices..." /></label>
            <button className="student-icon-button" type="button" aria-label="No unread notices"><Icon name="notifications" /></button>
            <div className="student-profile-wrap">
              <button className="student-profile-button" type="button" onClick={() => setProfileOpen((open) => !open)} aria-expanded={profileOpen}>
                <span className="student-avatar">{studentInitials}</span>
                <span className="student-profile-copy"><strong>{studentName}</strong><small>Student</small></span>
                <Icon name="expand_more" />
              </button>
              {profileOpen && (
                <div className="student-profile-menu">
                  <button type="button" onClick={() => setProfileOpen(false)}>My Profile</button>
                  <button type="button" className="danger" onClick={handleSignOut}>Sign Out</button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="student-content student-admit-content">
          <header className="student-admit-heading">
            <div>
              <h1>Examination Admit Card</h1>
              <p>Select an examination to preview and print your demo admit card.</p>
            </div>
            <label className="student-admit-exam-select">
              <span>Examination</span>
              <select value={selectedExamId} onChange={(event) => setSelectedExamId(event.target.value)} aria-label="Select an examination">
                {examinations.map((exam) => <option key={exam.id} value={exam.id}>{exam.label}</option>)}
              </select>
            </label>
          </header>

          <section className="student-admit-print-area" aria-label="Admit card preview">
            {selectedExam.available ? (
              <article className="student-admit-card">
                <header className="student-admit-card-header">
                  <img src="/college-logo.jpg" alt="Itahari International College" />
                  <div>
                    <p>Virtual Gyan Nepal</p>
                    <h2>{selectedExam.title} —  Admit Card</h2>
                  </div>
                  <span className="student-admit-status"><Icon name="check_circle" />Eligible</span>
                </header>

                <div className="student-admit-card-body">
                  <section className="student-admit-identity" aria-label="Student information">
                    <div className="student-admit-photo" aria-label={`Initials for ${studentName}`}>{studentInitials}</div>
                    <dl className="student-admit-details">
                      <div><dt>Student Name</dt><dd>{studentName}</dd></div>
                      <div><dt>Student ID</dt><dd>VGN-2083-0104</dd></div>
                      <div><dt>Roll Number</dt><dd>10-A-04</dd></div>
                      <div><dt>Class &amp; Section</dt><dd>Grade 10 — Section A</dd></div>
                      <div><dt>Exam Hall</dt><dd>Block B, Room 204</dd></div>
                      <div><dt>Academic Year</dt><dd>2083 BS</dd></div>
                    </dl>
                  </section>

                  <section className="student-admit-schedule">
                    <h3>Examination Schedule</h3>
                    <div className="student-admit-table-scroll">
                      <table>
                        <thead>
                          <tr><th>Date</th><th>Subject Code</th><th>Subject</th><th>Time</th></tr>
                        </thead>
                        <tbody>
                          {examSchedule.map((exam) => (
                            <tr key={exam.code}>
                              <td>{exam.date}</td>
                              <td>{exam.code}</td>
                              <td>{exam.subject}</td>
                              <td>{exam.time}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>

                  <p className="student-admit-note">
                    <Icon name="info" />
                    <span> Carry your student ID card to the examination hall 15 minutes before the start time. Confirm exam details with your school.</span>
                  </p>
                </div>
              </article>
            ) : (
              <div className="student-admit-unavailable" role="status">
                <Icon name="event_busy" />
                <h2>Admit card not available</h2>
                <p>A demo admit card has not been published for this examination.</p>
              </div>
            )}
          </section>

          <div className="student-admit-actions">
            <p>Use your browser’s print dialog to print or save this preview as a PDF.</p>
            <button className="student-button primary" type="button" onClick={() => window.print()} disabled={!selectedExam.available}>
              <Icon name="download" />Download Admit Card
            </button>
          </div>
        </main>
      </div>
    </div>
  )
}
