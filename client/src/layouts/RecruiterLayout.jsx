import { BriefcaseBusiness, LayoutDashboard, ShieldAlert, Users } from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'
import { RecruiterProvider } from '../context/RecruiterContext.jsx'

function RecruiterLayout() {
  return (
    <RecruiterProvider>
      <div className="min-h-[65vh] bg-canvas">
        <div className="border-b border-line bg-white">
          <div className="mx-auto max-w-7xl px-5 py-5 sm:px-8 lg:px-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-brand">Recruiter workspace</p>
                <h1 className="mt-1 text-xl font-bold tracking-tight text-ink">Application management</h1>
              </div>
              <nav aria-label="Recruiter navigation" className="flex gap-2">
                <NavLink
                  className={({ isActive }) =>
                    `inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition ${
                      isActive ? 'bg-brand-soft text-brand' : 'text-muted hover:bg-white hover:text-ink'
                    }`
                  }
                  end
                  to="/recruiter"
                >
                  <LayoutDashboard aria-hidden="true" size={16} />
                  Overview
                </NavLink>
                <NavLink
                  className={({ isActive }) =>
                    `inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition ${
                      isActive ? 'bg-brand-soft text-brand' : 'text-muted hover:bg-white hover:text-ink'
                    }`
                  }
                  to="/recruiter/applications"
                >
                  <Users aria-hidden="true" size={16} />
                  Applications
                </NavLink>
              </nav>
            </div>

            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-3 text-xs leading-5 text-amber-900">
              <ShieldAlert aria-hidden="true" className="mt-0.5 shrink-0 text-amber-700" size={16} />
              <p>
                <strong>Demo interface:</strong> recruiter management APIs are unauthenticated.
                Use only in a local assessment environment; do not expose this interface publicly.
              </p>
              <BriefcaseBusiness aria-hidden="true" className="ml-auto hidden shrink-0 text-amber-700 sm:block" size={16} />
            </div>
          </div>
        </div>
        <Outlet />
      </div>
    </RecruiterProvider>
  )
}

export default RecruiterLayout
