import { Navigate, Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from './components/ProtectedRoute'
import { AdminLayout } from './layouts/AdminLayout'
import AcademicYearsPage from './pages/admin/AcademicYearsPage'
import AddStudentPage from './pages/admin/AddStudentPage'
import AdminDashboardPage from './pages/admin/AdminDashboardPage'
import AdminLoginPage from './pages/admin/AdminLoginPage'
import AuditLogsPage from './pages/admin/AuditLogsPage'
import ClassesPage from './pages/admin/ClassesPage'
import ExaminationsPage from './pages/admin/ExaminationsPage'
import NoticesPage from './pages/admin/NoticesPage'
import StudentDetailsPage from './pages/admin/StudentDetailsPage'
import StudentListPage from './pages/admin/StudentListPage'
import SubjectsPage from './pages/admin/SubjectsPage'
import TeachersPage from './pages/admin/TeachersPage'
import StudentLoginPage from './pages/student/StudentLoginPage'
import StudentDashboardPage from './pages/student/StudentDashboardPage'
import StudentAssignmentsPage from './pages/student/StudentAssignmentsPage'
import StudentAttendancePage from './pages/student/StudentAttendancePage'
import StudentAdmitCard from './pages/student/StudentAdmitCard'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<StudentLoginPage />} />
      <Route element={<ProtectedRoute requiredRole="student" loginPath="/login" />}>
        <Route path="/student/dashboard" element={<StudentDashboardPage />} />
        <Route path="/student/assignments" element={<StudentAssignmentsPage />} />
        <Route path="/student/attendance" element={<StudentAttendancePage />} />
        <Route path="/student/admit-card" element={<StudentAdmitCard />} />
      </Route>
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="dashboard" element={<AdminDashboardPage />} />
          <Route path="students" element={<StudentListPage />} />
          <Route path="students/new" element={<AddStudentPage />} />
          <Route path="students/:id" element={<StudentDetailsPage />} />
          <Route path="teachers" element={<TeachersPage />} />
          <Route path="academic-years" element={<AcademicYearsPage />} />
          <Route path="classes" element={<ClassesPage />} />
          <Route path="subjects" element={<SubjectsPage />} />
          <Route path="examinations" element={<ExaminationsPage />} />
          <Route path="notices" element={<NoticesPage />} />
          <Route path="audit-logs" element={<AuditLogsPage />} />
        </Route>
      </Route>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
