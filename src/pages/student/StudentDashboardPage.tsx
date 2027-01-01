import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Icon } from '../../components/AdminPrimitives'
import { useAuth } from '../../context/auth-context'

const navItems = [
  { label: 'Dashboard', icon: 'dashboard', to: '/student/dashboard' },
  { label: 'Assignments', icon: 'assignment', to: '/student/assignments', count: '0' },
  { label: 'Attendance', icon: 'event_available', to: '/student/attendance' },
  { label: 'Admit Card', icon: 'badge', to: '/student/admit-card' },
  { label: 'Results & Marksheet', icon: 'fact_check', active: false },
  { label: 'Notices & Events', icon: 'campaign', active: false, count: '0' },
  { label: 'My Profile', icon: 'person', active: false },
]

export default function StudentDashboardPage() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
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
            <span>Student Portal</span><Icon name="chevron_right" /><strong>Dashboard</strong>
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
          <section className="student-welcome">
            <div className="student-welcome-person">
              <span className="student-welcome-avatar">{studentInitials}</span>
              <div>
                <h1>Welcome back, {studentName}</h1>
                <p>Your student portal overview</p>
              </div>
            </div>
            <div className="student-welcome-actions">
              <Link to="/student/admit-card" className="student-button primary"><Icon name="badge" />View Admit Card</Link>
              <button type="button" className="student-button"><Icon name="fact_check" />View Results</button>
            </div>
          </section>

          <section className="student-kpis">
            <article className="student-kpi">
              <header><div><p>Attendance Rate</p><strong>0%</strong></div><span className="student-kpi-icon success"><Icon name="event_available" /></span></header>
              <div><b className="success-text">0 / 0</b><span>school days present</span></div>
            </article>
            <article className="student-kpi">
              <header><div><p>Pending Tasks</p><strong>0</strong></div><span className="student-kpi-icon danger"><Icon name="assignment_late" /></span></header>
              <div><b className="danger-text">0 due</b><span>0 assignments, 0 projects</span></div>
            </article>
            <article className="student-kpi">
              <header><div><p>Last Term Score</p><strong>0%</strong></div><span className="student-kpi-icon blue"><Icon name="fact_check" /></span></header>
              <div><b>0 / 0</b><span>No results available</span></div>
            </article>
            <article className="student-kpi">
              <header><div><p>Next Examination</p><strong>0</strong></div><span className="student-kpi-icon slate"><Icon name="edit_calendar" /></span></header>
              <div><b className="blue-text">No exams scheduled</b><span>0 upcoming examinations</span></div>
            </article>
          </section>

          <section className="student-main-grid">
            <article className="student-panel assignments-panel">
              <header className="student-panel-header">
                <div><h2>Upcoming Assignments &amp; Projects</h2><p>Active coursework requiring submission or review</p></div>
                <Link to="/student/assignments" className="student-link">View all</Link>
              </header>
              <p className="student-empty-state">No assignments or projects yet.</p>
            </article>

            <article className="student-panel notices-panel">
              <header className="student-panel-header"><h2>Recent Notices &amp; Events</h2></header>
              <p className="student-empty-state">No notices or events yet.</p>
            </article>
          </section>

          <section className="student-panel resources-panel">
            <header className="student-panel-header">
              <div><h2>Recent Learning Resources</h2><p>Study notes and revision sheets uploaded by your subject teachers</p></div>
            </header>
            <p className="student-empty-state">No learning resources yet.</p>
          </section>
        </main>
      </div>
    </div>
  )
}
