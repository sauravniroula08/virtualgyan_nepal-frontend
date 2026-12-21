import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Field, FormSection, Icon } from '../../components/AdminPrimitives'
import { getErrorMessage } from '../../services/api'
import { createStudent, listAdminResource } from '../../services/adminService'
import type { AdminRecord, StudentInput } from '../../types'

export default function AddStudentPage() {
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [classes, setClasses] = useState<AdminRecord[]>([])
  const [academicYears, setAcademicYears] = useState<AdminRecord[]>([])
  const [selectedYear, setSelectedYear] = useState('')
  const [selectedClass, setSelectedClass] = useState('')

  useEffect(() => {
    Promise.all([listAdminResource('classes'), listAdminResource('academic-years')])
      .then(([classRecords, yearRecords]) => {
        setClasses(classRecords)
        setAcademicYears(yearRecords)
      })
      .catch((reason) => setError(getErrorMessage(reason, 'Unable to load class and academic year options.')))
  }, [])
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setSaving(true)
    const data = new FormData(event.currentTarget)
    const input: StudentInput = {
      name: String(data.get('name')),
      email: String(data.get('email')),
      academicYear: String(data.get('academicYear')),
      password: String(data.get('password')),
      registration_no: String(data.get('registration_no')),
      className: String(data.get('className')),
      roll: String(data.get('roll')),
      guardian: String(data.get('guardian')),
      guardianPhone: String(data.get('guardianPhone')),
      dob: String(data.get('dob')),
      gender: String(data.get('gender')),
      address: String(data.get('address')),
    }
    try {
      const student = await createStudent(input)
      navigate(`/admin/students/${encodeURIComponent(student.id)}`)
    } catch (reason) {
      setError(getErrorMessage(reason, 'Unable to create student record.'))
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="page-content form-content">
      <header className="page-heading"><div><h1>Register New Student</h1><p>Create a student profile and assign it to an available academic year and class.</p></div><Link className="button button-secondary" to="/admin/students"><Icon name="arrow_back" />Back to List</Link></header>
      <form className="student-form" onSubmit={submit}>
        <FormSection title="Personal Information">
          <Field label="Full name" name="name" placeholder="e.g., Aarav Shrestha" required />
          <Field label="Date of birth" name="dob" type="date" required />
          <label className="form-field"><span>Gender</span><select name="gender"><option>Male</option><option>Female</option><option>Other</option></select></label>
          <Field label="Institutional email" name="email" type="email" placeholder="student@virtualgyan.edu.np" required />
          <Field label="Temporary password (12–72 characters)" name="password" type="password" minLength={12} maxLength={72} required />
        </FormSection>
        <FormSection title="Academic & Enrolment Details">
          <Field label="Student registration ID" name="registration_no" placeholder="e.g., VGN-2083-0105" required />
          <label className="form-field"><span>Academic year (A.D.)</span><select name="academicYear" value={selectedYear} onChange={(event) => { setSelectedYear(event.target.value); setSelectedClass('') }} required><option value="">Select academic year</option>{academicYears.map((year) => <option key={String(year.academic_year)} value={String(year.academic_year)}>{String(year.academic_year)}</option>)}</select></label>
          <label className="form-field"><span>Assign class &amp; section</span><select name="className" value={selectedClass} onChange={(event) => setSelectedClass(event.target.value)} disabled={!selectedYear} required><option value="">{selectedYear ? 'Select class and section' : 'Select academic year first'}</option>{classes.filter((classRecord) => String(classRecord.academic_year) === selectedYear).map((classRecord) => {
            const value = `${String(classRecord.class_name)} - ${String(classRecord.section)}`
            return <option key={String(classRecord.class_id)}>{value}</option>
          })}</select>{selectedYear && !classes.some((classRecord) => String(classRecord.academic_year) === selectedYear) && <small className="field-help">No classes are configured for this academic year. Add a class first.</small>}</label>
          <Field label="Roll number" name="roll" type="number" placeholder="e.g., 05" required />
        </FormSection>
        <FormSection title="Guardian & Contact Information">
          <Field label="Guardian full name" name="guardian" placeholder="e.g., Hari Shrestha" required />
          <Field label="Contact phone" name="guardianPhone" type="tel" placeholder="+977 98XXXXXXXX" required />
          <Field label="Residential address" name="address" placeholder="Ward, Municipality, District (e.g., Lalitpur-03, Pulchowk)" wide />
        </FormSection>
        {error && <div className="alert-error" role="alert">{error}</div>}
        <div className="form-actions"><Link className="button button-secondary" to="/admin/students">Cancel</Link><button className="button button-primary" type="submit" disabled={saving}>{saving ? 'Saving…' : 'Create Student Record'}</button></div>
      </form>
    </main>
  )
}
