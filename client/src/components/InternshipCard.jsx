import { ArrowUpRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  getInternshipBrandColor,
  getInternshipId,
  getInternshipInitials,
  getInternshipSummary,
  getInternshipWorkMode,
} from '../utils/internshipPresentation.js'

function formatStipend(amount) {
  return `₹${amount.toLocaleString('en-IN')}/mo`
}

function InternshipCard({ internship, featured = false }) {
  const internshipId = getInternshipId(internship)

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-line bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-950/[0.05] sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className={`grid size-12 shrink-0 place-items-center rounded-xl text-base font-bold ${getInternshipBrandColor(internship)}`}>
          {getInternshipInitials(internship)}
        </div>
        {featured && (
          <span className="rounded-full bg-brand-soft px-2.5 py-1 text-[11px] font-semibold text-brand">
            Featured
          </span>
        )}
      </div>

      <p className="mt-5 text-sm font-medium text-muted">{internship.company}</p>
      <h3 className="mt-1 text-lg font-semibold leading-snug tracking-tight text-ink">
        <Link
          className="rounded-sm transition hover:text-brand"
          to={`/internships/${internshipId}`}
        >
          {internship.title}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">{getInternshipSummary(internship)}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        <span className="rounded-lg bg-canvas px-2.5 py-1.5 text-xs font-medium text-muted">
          {getInternshipWorkMode(internship)}
        </span>
        <span className="rounded-lg bg-canvas px-2.5 py-1.5 text-xs font-medium text-muted">
          {internship.internshipType || 'Internship'}
        </span>
        <span className="rounded-lg bg-canvas px-2.5 py-1.5 text-xs font-medium text-muted">
          {internship.duration}
        </span>
      </div>

      <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-5 mt-5">
        <div>
          <p className="flex items-center gap-1.5 text-xs text-muted">
            <MapPin aria-hidden="true" size={14} />
            {internship.location}
          </p>
          <p className="mt-2 text-sm font-semibold text-ink">{formatStipend(internship.stipend)}</p>
        </div>
        <Link
          aria-label={`View ${internship.title} at ${internship.company}`}
          className="grid size-9 shrink-0 place-items-center rounded-lg border border-line text-muted transition hover:border-brand hover:bg-brand-soft hover:text-brand"
          to={`/internships/${internshipId}`}
        >
          <ArrowUpRight aria-hidden="true" size={17} />
        </Link>
      </div>
    </article>
  )
}

export default InternshipCard
