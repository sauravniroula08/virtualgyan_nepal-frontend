import { AdminResourceManager } from '../../components/AdminResourceManager'

export default function TeachersPage() {
  return <AdminResourceManager
    resource="teachers"
    title="Teachers"
    description="Create teacher accounts and manage staff records."
    fields={[
      { name: 'full_name', label: 'Full name', required: true },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'password', label: 'Temporary password (12+ characters)', type: 'password', required: true },
      { name: 'phone', label: 'Phone' },
      { name: 'employee_code', label: 'Employee code', required: true },
      { name: 'department', label: 'Department' },
      { name: 'qualification', label: 'Qualification' },
      { name: 'hire_date', label: 'Hire date', type: 'date' },
      { name: 'academic_year', label: 'Assigned academic year (A.D.)', placeholder: '2026-2027 AD', required: true },
      { name: 'assigned_classroom', label: 'Assigned classroom / section', placeholder: 'Grade 10 - Section A', required: true },
    ]}
    columns={[
      { name: 'full_name', label: 'Teacher' },
      { name: 'email', label: 'Email' },
      { name: 'employee_code', label: 'Employee code' },
      { name: 'department', label: 'Department' },
      { name: 'qualification', label: 'Qualification' },
      { name: 'assigned_classroom', label: 'Assigned classroom' },
      { name: 'academic_year', label: 'Academic year (A.D.)' },
    ]}
  />
}
