import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Detail, Field, FormSection, Icon, StatusBadge } from '../../components/AdminPrimitives'
import { getErrorMessage } from '../../services/api'
import { getStudent, listAdminResource, setStudentStatus, updateStudent } from '../../services/adminService'
import type { AdminRecord, Student, StudentInput } from '../../types'

export default function StudentDetailsPage() {
  const { id = '' } = useParams()
  const [student, setStudent] = useState<Student | null>(null)
  const [error, setError] = useState('')
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [classes, setClasses] = useState<AdminRecord[]>([])
  const [academicYears, setAcademicYears] = useState<AdminRecord[]>([])
  const [editAcademicYear, setEditAcademicYear] = useState('')
  const [editClassName, setEditClassName] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    getStudent(id).then(setStudent).catch((reason) => setError(getErrorMessage(reason, 'Unable to load student details.')))
    Promise.all([listAdminResource('classes'), listAdminResource('academic-years')])
      .then(([classRecords, yearRecords]) => {
        setClasses(classRecords)
        setAcademicYears(yearRecords)
      })
      .catch((reason) => setError(getErrorMessage(reason, 'Unable to load academic enrolment options.')))
  }, [id])

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!student) return
    setSaving(true)
    const data = new FormData(event.currentTarget)
    const input: StudentInput = {
      name: String(data.get('name')),
      email: String(data.get('email')),
      academicYear: String(data.get('academicYear')),
      className: String(data.get('className')),
      roll: String(data.get('roll')),
      guardian: String(data.get('guardian')),
      guardianPhone: String(data.get('guardianPhone')),
      dob: String(data.get('dob')),
      gender: String(data.get('gender')),
      address: String(data.get('address')),
    }
    try {
      setStudent(await updateStudent(student.id, input))
      setEditing(false)
    } catch (reason) {
      setError(getErrorMessage(reason, 'Unable to update student profile.'))
    } finally {
      setSaving(false)
    }
  }

  async function toggleStatus() {
    if (!student) return
    const status = student.status === 'Active' ? 'Inactive' : 'Active'
    if (!window.confirm(`Are you sure you want to ${status === 'Inactive' ? 'deactivate' : 'activate'} ${student.name}?`)) return
    try {
      await setStudentStatus(student.id, status)
      setStudent({ ...student, status })
    } catch (reason) {
      setError(getErrorMessage(reason, 'Unable to update student status.'))
    }
  }

  if (!student && !error) return <div className="app-loading">Loading student record…</div>
  if (!student) return <main className="page-content"><div className="alert-error" role="alert">{error || 'Student not found.'}</div><Link className="button button-secondary" to="/admin/students">Back to students</Link></main>
  const initials = student.name.split(' ').map((part) => part[0]).join('')

  return (
    <main className="page-content details-content">
      {error && <div className="alert-error" role="alert">{error}</div>}
      <section className="profile-card panel">
        <div className="profile-student"><span className="profile-avatar">{initials}</span><div><div className="profile-name-row"><h1>{student.name}</h1><StatusBadge status={student.status} /></div><p><span className="mono">{student.id}</span> · {student.className.replace(' - ', ' - Section ')} · Roll No. {student.roll}</p></div></div>
        <div className="button-row"><button className="button button-secondary" onClick={() => { setEditAcademicYear(student.academicYear); setEditClassName(student.className); setEditing(true) }}><Icon name="edit" />Edit Profile</button><button className={`button ${student.status === 'Active' ? 'button-danger' : 'button-success'}`} onClick={toggleStatus}><Icon name={student.status === 'Active' ? 'person_off' : 'person'} />{student.status === 'Active' ? 'Deactivate Account' : 'Activate Account'}</button></div>
      </section>
      <section className="details-grid">
        <article className="panel details-panel"><h2>Academic &amp; Enrolment Information</h2><dl><Detail label="Academic Year" value={student.academicYear} /><Detail label="Current Class" value={student.className.replace(' - ', ' — Section ')} /><Detail label="Enrolment Date" value={student.enrolledDate} /><Detail label="Attendance Rate" value={student.attendance} accent /></dl></article>
        <article className="panel details-panel"><h2>Personal &amp; Guardian Contact</h2><dl><Detail label="Date of Birth" value={new Date(`${student.dob}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })} /><Detail label="Guardian Name" value={student.guardian} /><Detail label="Guardian Phone" value={student.guardianPhone} /><Detail label="Address" value={student.address || '—'} /></dl></article>
      </section>
      <section className="panel table-panel"><header className="panel-heading table-panel-heading"><h2>Marks Summary</h2></header><div className="empty-state"><Icon name="school" /><h3>No marks records</h3><p>Marks will appear here after examination results are recorded.</p></div></section>
      {editing && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setEditing(false) }}><section className="edit-modal" role="dialog" aria-modal="true" aria-labelledby="edit-title"><header><div><h2 id="edit-title">Edit Student Profile</h2><p>Update personal, academic, and guardian information.</p></div><button className="modal-close" aria-label="Close dialog" onClick={() => setEditing(false)}><Icon name="close" /></button></header>
        <form className="student-form" onSubmit={save}><FormSection title="Personal Information"><Field label="Full name" name="name" defaultValue={student.name} required /><Field label="Date of birth" name="dob" type="date" defaultValue={student.dob} required /><label className="form-field"><span>Gender</span><select name="gender" defaultValue={student.gender}><option>Male</option><option>Female</option><option>Other</option></select></label><Field label="Institutional email" name="email" type="email" defaultValue={student.email} required /></FormSection>
          <FormSection title="Academic & Enrolment Details">
            <label className="form-field"><span>Academic year (A.D.)</span><select name="academicYear" value={editAcademicYear} onChange={(event) => { setEditAcademicYear(event.target.value); setEditClassName('') }} required><option value="">Select academic year</option>{academicYears.map((year) => <option key={String(year.academic_year)} value={String(year.academic_year)}>{String(year.academic_year)}</option>)}</select></label>
            <label className="form-field"><span>Assign class &amp; section</span><select name="className" value={editClassName} onChange={(event) => setEditClassName(event.target.value)} disabled={!editAcademicYear} required><option value="">Select class and section</option>{classes.filter((classRecord) => String(classRecord.academic_year) === editAcademicYear).map((classRecord) => {
              const value = `${String(classRecord.class_name)} - ${String(classRecord.section)}`
              return <option key={String(classRecord.class_id)} value={value}>{value}</option>
            })}</select></label>
            <Field label="Roll number" name="roll" type="number" defaultValue={student.roll} required />
          </FormSection>
          <FormSection title="Guardian & Contact Information"><Field label="Guardian full name" name="guardian" defaultValue={student.guardian} required /><Field label="Contact phone" name="guardianPhone" defaultValue={student.guardianPhone} required /><Field label="Residential address" name="address" defaultValue={student.address} wide /></FormSection>
          <div className="form-actions"><button type="button" className="button button-secondary" onClick={() => setEditing(false)}>Cancel</button><button className="button button-primary" disabled={saving}>{saving ? 'Saving…' : 'Save Changes'}</button></div></form></section></div>}
      <div className="back-link-row"><button className="text-button" onClick={() => navigate('/admin/students')}><Icon name="arrow_back" />Back to Students</button></div>
    </main>
  )
}
