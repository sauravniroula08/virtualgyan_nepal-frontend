import { useMemo, useState, type ChangeEvent, type FormEvent } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Icon } from '../../components/AdminPrimitives'
import { useAuth } from '../../context/auth-context'

type AssignmentStatus = 'Pending' | 'Graded'
type AssignmentFilter = 'All' | AssignmentStatus

type Assignment = {
  id: string
  subject: string
  title: string
  due: string
  teacher: string
  status: AssignmentStatus
  score?: string
  category: string
  deadline?: string
  maxMarks?: number
  instructions: string
  attachment?: string
}

const navItems = [
  { label: 'Dashboard', icon: 'dashboard', to: '/student/dashboard' },
  { label: 'Assignments', icon: 'assignment', to: '/student/assignments', count: '0' },
  { label: 'Attendance', icon: 'event_available', to: '/student/attendance' },
  { label: 'Admit Card', icon: 'badge', to: '/student/admit-card' },
  { label: 'Results & Marksheet', icon: 'fact_check' },
  { label: 'Notices & Events', icon: 'campaign', count: '0' },
  { label: 'My Profile', icon: 'person' },
]

const assignments: Assignment[] = []

export default function StudentAssignmentsPage() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [filter, setFilter] = useState<AssignmentFilter>('All')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [formMessage, setFormMessage] = useState('')
  const navigate = useNavigate()
  const { signOut, user } = useAuth()
  const studentName = user?.username || 'Test'
  const studentInitials = studentName.split(/\s+/).filter(Boolean).map((part) => part[0]).slice(0, 2).join('').toUpperCase() || 'T'

  const visibleAssignments = useMemo(
    () => assignments.filter((assignment) => filter === 'All' || assignment.status === filter),
    [filter],
  )
  const selectedAssignment = visibleAssignments.find((assignment) => assignment.id === selectedId) ?? visibleAssignments[0] ?? null
  const pendingCount = assignments.filter((assignment) => assignment.status === 'Pending').length
  const gradedCount = assignments.filter((assignment) => assignment.status === 'Graded').length

  async function handleSignOut() {
    await signOut().catch(() => undefined)
    navigate('/login', { replace: true })
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const selectedFile = event.currentTarget.files?.[0] ?? null
    setFormMessage('')
    if (!selectedFile) {
      setFile(null)
      return
    }

    const allowedExtensions = /\.(pdf|docx|zip)$/i
    if (!allowedExtensions.test(selectedFile.name)) {
      setFile(null)
      setFormMessage('Choose a PDF, DOCX, or ZIP file.')
      event.currentTarget.value = ''
      return
    }
    if (selectedFile.size > 15 * 1024 * 1024) {
      setFile(null)
      setFormMessage('The selected file must be 15 MB or smaller.')
      event.currentTarget.value = ''
      return
    }
    setFile(selectedFile)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormMessage(file ? 'Online submission is not available yet. Please submit this work to your teacher.' : 'Choose a file before submitting.')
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
            <span>Student Portal</span><Icon name="chevron_right" /><strong>Assignments &amp; Projects</strong>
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

        <main className="student-assignment-content">
          <header className="student-assignment-heading">
            <div>
              <h1>Assignments &amp; Projects</h1>
              <p>View coursework instructions, upload project files, and review teacher feedback.</p>
            </div>
            <div className="student-assignment-filters" aria-label="Filter assignments">
              {([
                ['All', assignments.length],
                ['Pending', pendingCount],
                ['Graded', gradedCount],
              ] as const).map(([label, count]) => (
                <button key={label} type="button" className={filter === label ? 'active' : ''} aria-pressed={filter === label} onClick={() => setFilter(label)}>
                  {label} ({count})
                </button>
              ))}
            </div>
          </header>

          <section className="student-assignment-grid">
            <div className="student-assignment-list" aria-label="Assignments and projects">
              {visibleAssignments.map((assignment) => (
                <button
                  type="button"
                  key={assignment.id}
                  className={`student-assignment-card ${selectedId === assignment.id ? 'selected' : ''}`}
                  onClick={() => {
                    setSelectedId(assignment.id)
                    setFile(null)
                    setFormMessage('')
                  }}
                  aria-pressed={selectedId === assignment.id}
                >
                  <span className="student-assignment-card-meta">
                    <span>{assignment.subject}</span>
                    <b className={assignment.status === 'Graded' ? 'graded' : ''}>{assignment.status === 'Graded' ? `Graded · ${assignment.score}` : assignment.status}</b>
                  </span>
                  <strong>{assignment.title}</strong>
                  <small>{assignment.due} · {assignment.status === 'Graded' ? 'Feedback available' : `Assigned by ${assignment.teacher}`}</small>
                </button>
              ))}
              {visibleAssignments.length === 0 && <p className="student-assignment-empty">No assignments or projects yet.</p>}
            </div>

            {selectedAssignment ? <article className="student-assignment-detail">
              <header>
                <div className="student-assignment-detail-meta">
                  <span>{selectedAssignment.category}</span>
                  {selectedAssignment.deadline && <b>Deadline: {selectedAssignment.deadline}</b>}
                </div>
                <h2>{selectedAssignment.title}</h2>
                <p>Subject: {selectedAssignment.subject.replace(' · Project', '')} · Teacher: {selectedAssignment.teacher}{selectedAssignment.maxMarks ? ` · Max Marks: ${selectedAssignment.maxMarks}` : ''}</p>
              </header>

              <section className="student-assignment-instructions">
                <h3>Instructions</h3>
                <p>{selectedAssignment.instructions}</p>
                {selectedAssignment.attachment && (
                  <div className="student-assignment-attachment"><Icon name="attach_file" /><span>{selectedAssignment.attachment}</span></div>
                )}
              </section>

              {selectedAssignment.status === 'Pending' ? (
                <form className="student-assignment-form" onSubmit={handleSubmit}>
                  <h3>Your Submission</h3>
                  <label className="student-assignment-upload">
                    <Icon name="cloud_upload" />
                    <strong>{file ? file.name : 'Click to upload or drag and drop your file'}</strong>
                    <span>Accepted formats: PDF, DOCX, ZIP (Max 15 MB)</span>
                    <input type="file" accept=".pdf,.docx,.zip" onChange={handleFileChange} />
                  </label>
                  <label className="student-assignment-note">
                    <span>Submission note (optional)</span>
                    <textarea rows={2} placeholder="Add a note for your teacher..." />
                  </label>
                  {formMessage && <p className="student-assignment-message" role="status">{formMessage}</p>}
                  <div className="student-assignment-submit">
                    <button className="student-button primary" type="submit"><Icon name="upload_file" />Submit Assignment</button>
                  </div>
                </form>
              ) : (
                <div className="student-assignment-feedback">
                  <Icon name="fact_check" />
                  <div><strong>Graded · {selectedAssignment.score}</strong><p>Your teacher has reviewed this submission. Feedback is available.</p></div>
                </div>
              )}
            </article> : (
              <article className="student-assignment-detail student-assignment-empty-detail">
                <Icon name="assignment" />
                <h2>No assignment selected</h2>
                <p>Assignment and project details will appear here when they are available.</p>
              </article>
            )}
          </section>
        </main>
      </div>
    </div>
  )
}
