import { ArrowRight, BriefcaseBusiness, CheckCircle2, Clock3, Eye, XCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ErrorState, LoadingState } from '../components/RequestState.jsx'
import useRecruiter from '../context/useRecruiter.js'

const metrics = [
  {
    label: 'Total internships',
    key: 'totalInternships',
    icon: BriefcaseBusiness,
    color: 'bg-indigo-50 text-indigo-600',
    description: 'Opportunities currently listed',
  },
  {
    label: 'Total applications',
    key: 'totalApplications',
    icon: Clock3,
    color: 'bg-sky-50 text-sky-600',
    description: 'Applications received',
  },
  {
    label: 'Pending',
    key: 'Pending',
    icon: Clock3,
    color: 'bg-amber-50 text-amber-700',
    description: 'Waiting for review',
  },
  {
    label: 'Reviewed',
    key: 'Reviewed',
    icon: Eye,
    color: 'bg-blue-50 text-blue-700',
    description: 'Reviewed by your team',
  },
  {
    label: 'Shortlisted',
    key: 'Shortlisted',
    icon: CheckCircle2,
    color: 'bg-emerald-50 text-emerald-700',
    description: 'Moving to the next stage',
  },
  {
    label: 'Rejected',
    key: 'Rejected',
    icon: XCircle,
    color: 'bg-rose-50 text-rose-700',
    description: 'Closed applications',
  },
]

function RecruiterDashboardPage() {
  const { stats, isLoading, errorMessage, refreshStats } = useRecruiter()

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
        <LoadingState label="Loading recruiter dashboard…" />
      </div>
    )
  }

  if (errorMessage) {
    return (
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
        <ErrorState message={errorMessage} onRetry={refreshStats} />
      </div>
    )
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-brand">Recruiter overview</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Your hiring at a glance
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Track incoming applications and where candidates are in your review process.
          </p>
        </div>
        <Link
          className="inline-flex min-h-11 w-fit items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
          to="/recruiter/applications"
        >
          Review applications
          <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {metrics.map(({ label, key, icon: Icon, color, description }) => {
          const value = key === 'totalInternships' || key === 'totalApplications'
            ? stats[key]
            : stats.applicationStatuses[key]

          return (
            <article className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6" key={key}>
              <div className="flex items-start justify-between gap-4">
                <span className={`grid size-11 place-items-center rounded-xl ${color}`}>
                  <Icon aria-hidden="true" size={20} />
                </span>
                <span className="text-3xl font-bold tracking-tight text-ink">{value}</span>
              </div>
              <h3 className="mt-5 text-sm font-semibold text-ink">{label}</h3>
              <p className="mt-1 text-xs text-muted">{description}</p>
            </article>
          )
        })}
      </div>

      <div className="mt-8 rounded-2xl border border-line bg-white p-5 sm:flex sm:items-center sm:justify-between sm:p-6">
        <div>
          <h3 className="text-base font-semibold text-ink">Ready to review candidates?</h3>
          <p className="mt-1 text-sm text-muted">
            Search applications, open resumes, and update a candidate’s status.
          </p>
        </div>
        <Link
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark sm:mt-0"
          to="/recruiter/applications"
        >
          Open application manager
          <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </div>
    </section>
  )
}

export default RecruiterDashboardPage
