import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icon } from '../../components/AdminPrimitives'
import { useAuth } from '../../context/auth-context'

const navItems = [
  { label: 'Dashboard', icon: 'dashboard', active: true },
  { label: 'Assignments', icon: 'assignment', active: false, count: '2' },
  { label: 'Attendance', icon: 'event_available', active: false },
  { label: 'Admit Card', icon: 'badge', active: false },
  { label: 'Results & Marksheet', icon: 'fact_check', active: false },
  { label: 'Notices & Events', icon: 'campaign', active: false, count: '3' },
  { label: 'My Profile', icon: 'person', active: false },
]

const assignments = [
  { title: 'Trigonometry Problem Set — Unit 4', subject: 'Compulsory Mathematics', due: 'Due Dec 18, 2026 (5:00 PM)', status: 'Pending', action: 'Submit', tone: 'danger' },
  { title: 'Hydroelectric Model & Lab Report (Project)', subject: 'Science & Technology', due: 'Due Dec 22, 2026', status: 'Pending', action: 'Upload', tone: 'danger' },
  { title: 'Essay: Sustainable Tourism in Nepal', subject: 'Compulsory English', due: 'Submitted Dec 10, 2026', status: 'Graded · 18/20', action: 'Feedback', tone: 'success' },
]

const notices = [
  { title: 'Second Terminal Admit Cards', date: 'Dec 14', copy: 'Download your Second Terminal Examination admit card before entering the exam hall.' },
  { title: 'Science Exhibition Registration', date: 'Dec 26', copy: 'Grade 9–10 project teams must register topics with the Science department by Dec 20.' },
  { title: 'Winter Schedule Update', date: 'Dec 03', copy: 'Morning assembly begins at 9:15 AM through Magh.' },
]

const resources = [
  { title: 'Trigonometry Formula Sheet.pdf', meta: 'Mathematics · 1.2 MB', icon: 'picture_as_pdf' },
  { title: 'Electricity & Magnetism Notes.docx', meta: 'Science · 840 KB', icon: 'description' },
  { title: 'Nepali Byakaran Revision.pdf', meta: 'Nepali · 2.1 MB', icon: 'picture_as_pdf' },
]

export default function StudentDashboardPage() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const navigate = useNavigate()
  const { signOut } = useAuth()

  async function handleSignOut() {
    await signOut().catch(() => undefined)
    navigate('/login', { replace: true })
  }

  return (
    <div className="student-shell">
      {mobileOpen && <button className="student-sidebar-backdrop" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <aside className={`student-sidebar ${mobileOpen ? 'is-open' : ''}`}>
        <a href="/student/dashboard" className="student-brand" onClick={() => setMobileOpen(false)}>
          <img src="/college-logo.jpg" alt="Itahari International College" />
          <span>Student</span>
        </a>
        <nav className="student-nav" aria-label="Student navigation">
          {navItems.map((item) => (
            <button key={item.label} type="button" className={`student-nav-link ${item.active ? 'active' : ''}`} onClick={() => setMobileOpen(false)}>
              <Icon name={item.icon} />
              <span>{item.label}</span>
              {item.count && <b>{item.count}</b>}
            </button>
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
            <button className="student-icon-button" type="button" aria-label="3 unread notices"><Icon name="notifications" /><i /></button>
            <div className="student-profile-wrap">
              <button className="student-profile-button" type="button" onClick={() => setProfileOpen((open) => !open)} aria-expanded={profileOpen}>
                <span className="student-avatar">AS</span>
                <span className="student-profile-copy"><strong>Aarav Shrestha</strong><small>Grade 10 - A</small></span>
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
              <span className="student-welcome-avatar">AS</span>
              <div>
                <h1>Welcome back, Aarav</h1>
                <p><code>VGN-2083-0104</code> · Grade 10 - Section A · Roll No. 04 · Academic Year 2083 BS</p>
              </div>
            </div>
            <div className="student-welcome-actions">
              <button type="button" className="student-button primary"><Icon name="badge" />View Admit Card</button>
              <button type="button" className="student-button"><Icon name="fact_check" />View Results</button>
            </div>
          </section>

          <section className="student-kpis">
            <article className="student-kpi">
              <header><div><p>Attendance Rate</p><strong>94.2%</strong></div><span className="student-kpi-icon success"><Icon name="event_available" /></span></header>
              <div><b className="success-text">113 / 120</b><span>school days present</span></div>
            </article>
            <article className="student-kpi">
              <header><div><p>Pending Tasks</p><strong>2</strong></div><span className="student-kpi-icon danger"><Icon name="assignment_late" /></span></header>
              <div><b className="danger-text">Due Dec 18</b><span>1 assignment, 1 project</span></div>
            </article>
            <article className="student-kpi">
              <header><div><p>Last Term Score</p><strong>85.6%</strong></div><span className="student-kpi-icon blue"><Icon name="fact_check" /></span></header>
              <div><b>428 / 500</b><span>First Terminal (Demo)</span></div>
            </article>
            <article className="student-kpi">
              <header><div><p>Next Examination</p><strong>Today</strong></div><span className="student-kpi-icon slate"><Icon name="edit_calendar" /></span></header>
              <div><b className="blue-text">2nd Terminal</b><span>Admit card ready</span></div>
            </article>
          </section>

          <section className="student-main-grid">
            <article className="student-panel assignments-panel">
              <header className="student-panel-header">
                <div><h2>Upcoming Assignments &amp; Projects</h2><p>Active coursework requiring submission or review</p></div>
                <button type="button" className="student-link">View all</button>
              </header>
              <div className="assignment-list">
                {assignments.map((assignment) => (
                  <div className="assignment-row" key={assignment.title}>
                    <div>
                      <div className="assignment-title"><strong>{assignment.title}</strong><span className={assignment.tone}>{assignment.status}</span></div>
                      <p>{assignment.subject} · {assignment.due}</p>
                    </div>
                    <button type="button" className={`student-button compact ${assignment.tone === 'success' ? '' : 'primary'}`}>{assignment.action}</button>
                  </div>
                ))}
              </div>
            </article>

            <article className="student-panel notices-panel">
              <header className="student-panel-header"><h2>Recent Notices &amp; Events</h2><button type="button" className="student-link">View all</button></header>
              <div className="notice-list">
                {notices.map((notice) => (
                  <div className="notice-row" key={notice.title}>
                    <div><strong>{notice.title}</strong><time>{notice.date}</time></div>
                    <p>{notice.copy}</p>
                  </div>
                ))}
              </div>
            </article>
          </section>

          <section className="student-panel resources-panel">
            <header className="student-panel-header">
              <div><h2>Recent Learning Resources</h2><p>Study notes and revision sheets uploaded by your subject teachers</p></div>
              <button type="button" className="student-link">All materials</button>
            </header>
            <div className="resource-list">
              {resources.map((resource) => (
                <div className="resource-row" key={resource.title}>
                  <div><Icon name={resource.icon} /><span><strong>{resource.title}</strong><small>{resource.meta}</small></span></div>
                  <button type="button" aria-label={`Download ${resource.title}`}><Icon name="download" /></button>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
