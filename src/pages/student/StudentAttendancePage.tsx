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

export default function StudentAttendancePage() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [month, setMonth] = useState('2026-12')
  const navigate = useNavigate()
  const { signOut, user } = useAuth()
  const studentName = user?.username || 'Test'
  const studentInitials = studentName.split(/\s+/).filter(Boolean).map((part) => part[0]).slice(0, 2).join('').toUpperCase() || 'T'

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
            <span>Student Portal</span><Icon name="chevron_right" /><strong>Attendance</strong>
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

        <main className="student-content">
          <header className="student-assignment-heading">
            <div>
              <h1>Attendance</h1>
              <p>Review your attendance summary and daily class records.</p>
            </div>
            <label className="student-search">
              <Icon name="calendar_month" />
              <input type="month" value={month} onChange={(event) => setMonth(event.target.value)} aria-label="Attendance month" />
            </label>
          </header>

          <section className="student-kpis" aria-label="Attendance summary">
            <article className="student-kpi">
              <header><div><p>Attendance Rate</p><strong>0%</strong></div><span className="student-kpi-icon success"><Icon name="event_available" /></span></header>
              <div><b className="success-text">0 / 0</b><span>days present</span></div>
            </article>
            <article className="student-kpi">
              <header><div><p>Present</p><strong>0</strong></div><span className="student-kpi-icon blue"><Icon name="check_circle" /></span></header>
              <div><b className="blue-text">0 classes</b><span>attended</span></div>
            </article>
            <article className="student-kpi">
              <header><div><p>Absent</p><strong>0</strong></div><span className="student-kpi-icon danger"><Icon name="cancel" /></span></header>
              <div><b className="danger-text">0 classes</b><span>missed</span></div>
            </article>
            <article className="student-kpi">
              <header><div><p>Late</p><strong>0</strong></div><span className="student-kpi-icon slate"><Icon name="schedule" /></span></header>
              <div><b>0 classes</b><span>late arrivals</span></div>
            </article>
          </section>

          <section className="panel table-panel">
            <div className="filter-bar">
              <strong>Daily Attendance</strong>
              <select aria-label="Filter attendance status" defaultValue="">
                <option value="">All Statuses</option>
                <option>Present</option>
                <option>Absent</option>
                <option>Late</option>
              </select>
            </div>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr><th>Date</th><th>Subject</th><th>Teacher</th><th>Status</th><th>Remarks</th></tr>
                </thead>
                <tbody>
                  <tr><td className="empty-row" colSpan={5}>No attendance records for the selected month.</td></tr>
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
