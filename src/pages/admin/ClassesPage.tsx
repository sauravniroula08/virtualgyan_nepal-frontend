import { AdminResourceManager } from '../../components/AdminResourceManager'

export default function ClassesPage() {
  return <AdminResourceManager
    resource="classes"
    title="Classes & Sections"
    description="Create class and section records for an academic year."
    fields={[
      { name: 'class_name', label: 'Class / grade', placeholder: 'Grade 1', required: true },
      { name: 'section', label: 'Section', placeholder: 'A', required: true },
      { name: 'academic_year', label: 'Academic year (A.D.)', placeholder: '2026-2027 AD', required: true },
    ]}
    columns={[
      { name: 'class_name', label: 'Class' },
      { name: 'section', label: 'Section' },
      { name: 'academic_year', label: 'Academic year' },
    ]}
  />
}
