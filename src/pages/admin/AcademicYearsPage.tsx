import { AdminResourceManager } from '../../components/AdminResourceManager'

export default function AcademicYearsPage() {
  return <AdminResourceManager
    resource="academic-years"
    title="Academic Years"
    description="Add academic year records used by classes and examinations. Use the A.D. calendar year."
    fields={[
      { name: 'academic_year', label: 'Academic year (A.D.)', placeholder: '2026-2027 AD', required: true },
      { name: 'start_date', label: 'Start date', type: 'date', required: true },
      { name: 'end_date', label: 'End date', type: 'date', required: true },
    ]}
    columns={[
      { name: 'academic_year', label: 'Academic year (A.D.)' },
      { name: 'start_date', label: 'Start date' },
      { name: 'end_date', label: 'End date' },
      { name: 'created_at', label: 'Created' },
    ]}
  />
}
