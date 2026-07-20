import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { DataProvider } from './context/DataContext';
import { ToastProvider } from './context/ToastContext';

// Layout
import { DashboardLayout } from './layouts/DashboardLayout';

// Auth Pages
import { Login } from './pages/auth/Login';
import { Register } from './pages/auth/Register';

// 1. Admin Portal Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { StudentsPage } from './pages/admin/StudentsPage';
import { TeachersPage } from './pages/admin/TeachersPage';
import { CoursesPage } from './pages/admin/CoursesPage';
import { BatchesPage } from './pages/admin/BatchesPage';
import { AdmissionsPage } from './pages/admin/AdmissionsPage';
import { AttendancePage } from './pages/admin/AttendancePage';
import { FeesPage } from './pages/admin/FeesPage';
import { TimetablePage } from './pages/admin/TimetablePage';
import { ReportsPage } from './pages/admin/ReportsPage';
import { AnnouncementsPage } from './pages/admin/AnnouncementsPage';
import { SettingsPage } from './pages/admin/SettingsPage';

// 2. Teacher Portal Pages
import { TeacherDashboard } from './pages/teacher/TeacherDashboard';
import { TeacherBatchesPage } from './pages/teacher/TeacherBatchesPage';
import { TeacherStudentsPage } from './pages/teacher/TeacherStudentsPage';
import { TeacherAttendancePage } from './pages/teacher/TeacherAttendancePage';
import { TeacherMaterialsPage } from './pages/teacher/TeacherMaterialsPage';
import { TeacherHomeworkPage } from './pages/teacher/TeacherHomeworkPage';
import { TeacherTestsPage } from './pages/teacher/TeacherTestsPage';
import { TeacherEvaluationPage } from './pages/teacher/TeacherEvaluationPage';
import { TeacherReportsPage } from './pages/teacher/TeacherReportsPage';
import { TeacherPlannerPage } from './pages/teacher/TeacherPlannerPage';
import { TeacherNoticesPage } from './pages/teacher/TeacherNoticesPage';
import { TeacherProfilePage } from './pages/teacher/TeacherProfilePage';
import { TeacherSettingsPage } from './pages/teacher/TeacherSettingsPage';

// 3. Student Portal Pages
import { StudentDashboard } from './pages/student/StudentDashboard';
import { StudentCoursesPage } from './pages/student/StudentCoursesPage';
import { StudentMaterialsPage } from './pages/student/StudentMaterialsPage';
import { StudentSchedulePage } from './pages/student/StudentSchedulePage';
import { StudentFeesPage } from './pages/student/StudentFeesPage';
import { StudentNoticesPage } from './pages/student/StudentNoticesPage';
import { StudentTestsPage } from './pages/student/StudentTestsPage';
import { StudentAnalysisPage } from './pages/student/StudentAnalysisPage';
import { StudentLeaderboardPage } from './pages/student/StudentLeaderboardPage';
import { StudentPortfolioPage } from './pages/student/StudentPortfolioPage';
import { StudentProfilePage } from './pages/student/StudentProfilePage';
import { StudentSettingsPage } from './pages/student/StudentSettingsPage';

// 4. Parent Portal Pages
import { ParentDashboard } from './pages/parent/ParentDashboard';
import { ParentChildPage } from './pages/parent/ParentChildPage';
import { ParentAttendancePage } from './pages/parent/ParentAttendancePage';
import { ParentPerformancePage } from './pages/parent/ParentPerformancePage';
import { ParentFeesPage } from './pages/parent/ParentFeesPage';
import { ParentTimetablePage } from './pages/parent/ParentTimetablePage';
import { ParentNoticesPage } from './pages/parent/ParentNoticesPage';
import { ParentMessagesPage } from './pages/parent/ParentMessagesPage';
import { ParentProfilePage } from './pages/parent/ParentProfilePage';
import { ParentSettingsPage } from './pages/parent/ParentSettingsPage';

export function App() {
  return (
    <ThemeProvider>
      <DataProvider>
        <ToastProvider>
          <BrowserRouter>
            <Routes>
              {/* Auth Routes */}
              <Route path="/" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Four Independent Portals under DashboardLayout */}
              <Route element={<DashboardLayout />}>

                {/* ==================== 1. ADMIN PORTAL ==================== */}
                <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/students" element={<StudentsPage />} />
                <Route path="/admin/teachers" element={<TeachersPage />} />
                <Route path="/admin/courses" element={<CoursesPage />} />
                <Route path="/admin/batches" element={<BatchesPage />} />
                <Route path="/admin/admissions" element={<AdmissionsPage />} />
                <Route path="/admin/attendance" element={<AttendancePage />} />
                <Route path="/admin/fees" element={<FeesPage />} />
                <Route path="/admin/reports" element={<ReportsPage />} />
                <Route path="/admin/timetable" element={<TimetablePage />} />
                <Route path="/admin/announcements" element={<AnnouncementsPage />} />
                <Route path="/admin/settings" element={<SettingsPage />} />

                {/* ==================== 2. TEACHER PORTAL ==================== */}
                <Route path="/teacher" element={<Navigate to="/teacher/dashboard" replace />} />
                <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
                <Route path="/teacher/batches" element={<TeacherBatchesPage />} />
                <Route path="/teacher/students" element={<TeacherStudentsPage />} />
                <Route path="/teacher/attendance" element={<TeacherAttendancePage />} />
                <Route path="/teacher/materials" element={<TeacherMaterialsPage />} />
                <Route path="/teacher/homework" element={<TeacherHomeworkPage />} />
                <Route path="/teacher/tests" element={<TeacherTestsPage />} />
                <Route path="/teacher/evaluation" element={<TeacherEvaluationPage />} />
                <Route path="/teacher/reports" element={<TeacherReportsPage />} />
                <Route path="/teacher/planner" element={<TeacherPlannerPage />} />
                <Route path="/teacher/notices" element={<TeacherNoticesPage />} />
                <Route path="/teacher/profile" element={<TeacherProfilePage />} />
                <Route path="/teacher/settings" element={<TeacherSettingsPage />} />

                {/* ==================== 3. STUDENT PORTAL ==================== */}
                <Route path="/student" element={<Navigate to="/student/dashboard" replace />} />
                <Route path="/student/dashboard" element={<StudentDashboard />} />
                <Route path="/student/courses" element={<StudentCoursesPage />} />
                <Route path="/student/materials" element={<StudentMaterialsPage />} />
                <Route path="/student/schedule" element={<StudentSchedulePage />} />
                <Route path="/student/tests" element={<StudentTestsPage />} />
                <Route path="/student/analysis" element={<StudentAnalysisPage />} />
                <Route path="/student/leaderboard" element={<StudentLeaderboardPage />} />
                <Route path="/student/fees" element={<StudentFeesPage />} />
                <Route path="/student/notices" element={<StudentNoticesPage />} />
                <Route path="/student/portfolio" element={<StudentPortfolioPage />} />
                <Route path="/student/profile" element={<StudentProfilePage />} />
                <Route path="/student/settings" element={<StudentSettingsPage />} />

                {/* ==================== 4. PARENT PORTAL ==================== */}
                <Route path="/parent" element={<Navigate to="/parent/dashboard" replace />} />
                <Route path="/parent/dashboard" element={<ParentDashboard />} />
                <Route path="/parent/child" element={<ParentChildPage />} />
                <Route path="/parent/attendance" element={<ParentAttendancePage />} />
                <Route path="/parent/performance" element={<ParentPerformancePage />} />
                <Route path="/parent/fees" element={<ParentFeesPage />} />
                <Route path="/parent/timetable" element={<ParentTimetablePage />} />
                <Route path="/parent/notices" element={<ParentNoticesPage />} />
                <Route path="/parent/messages" element={<ParentMessagesPage />} />
                <Route path="/parent/profile" element={<ParentProfilePage />} />
                <Route path="/parent/settings" element={<ParentSettingsPage />} />

              </Route>

              {/* Fallback Catch-All */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </ToastProvider>
      </DataProvider>
    </ThemeProvider>
  );
}

export default App;
