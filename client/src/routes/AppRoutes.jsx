import { Route, Routes } from 'react-router-dom'
import AppLayout from '../layouts/AppLayout.jsx'
import HomePage from '../pages/HomePage.jsx'
import InternshipDetailsPage from '../pages/InternshipDetailsPage.jsx'
import InternshipsPage from '../pages/InternshipsPage.jsx'
import NotFoundPage from '../pages/NotFoundPage.jsx'
import RecruiterDashboardPage from '../pages/RecruiterDashboardPage.jsx'
import RecruiterApplicationsPage from '../pages/RecruiterApplicationsPage.jsx'
import RecruiterLayout from '../layouts/RecruiterLayout.jsx'

function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />} path="/">
        <Route index element={<HomePage />} />
        <Route element={<InternshipsPage />} path="internships" />
        <Route element={<InternshipDetailsPage />} path="internships/:id" />
        <Route element={<RecruiterLayout />} path="recruiter">
          <Route index element={<RecruiterDashboardPage />} />
          <Route element={<RecruiterApplicationsPage />} path="applications" />
        </Route>
        <Route element={<NotFoundPage />} path="*" />
      </Route>
    </Routes>
  )
}

export default AppRoutes
