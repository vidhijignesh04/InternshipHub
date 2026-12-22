import { useState } from 'react'
import { BriefcaseBusiness, CalendarDays, ExternalLink, Mail, UserRound } from 'lucide-react'

const statuses = ['Pending', 'Reviewed', 'Shortlisted', 'Rejected']

const statusStyles = {
  Pending: 'bg-amber-50 text-amber-800 ring-amber-200',
  Reviewed: 'bg-blue-50 text-blue-800 ring-blue-200',
  Shortlisted: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  Rejected: 'bg-rose-50 text-rose-800 ring-rose-200',
}

function formatApplicationDate(value) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value))
}

function ApplicationCard({ application, isUpdating, onStatusChange }) {
  const [coverLetterOpen, setCoverLetterOpen] = useState(false)
  const internship = application.internship

  return (
    <article className="rounded-2xl border border-line bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex items-start gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
              <UserRound aria-hidden="true" size={20} />
            </span>
            <div className="min-w-0">
              <h2 className="truncate text-base font-bold tracking-tight text-ink">
                {application.studentName}
              </h2>
              <a
                className="mt-1 inline-flex max-w-full items-center gap-1.5 truncate text-sm text-muted transition hover:text-brand"
                href={`mailto:${application.studentEmail}`}
              >
                <Mail aria-hidden="true" className="shrink-0" size={14} />
                <span className="truncate">{application.studentEmail}</span>
              </a>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="flex items-start gap-2.5 rounded-xl bg-canvas p-3.5">
              <BriefcaseBusiness aria-hidden="true" className="mt-0.5 shrink-0 text-brand" size={16} />
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-wide text-muted">Internship</p>
                <p className="mt-1 truncate text-sm font-semibold text-ink">
                  {internship?.title || 'Internship unavailable'}
                </p>
                <p className="mt-0.5 truncate text-xs text-muted">{internship?.company || 'Company unavailable'}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 rounded-xl bg-canvas p-3.5">
              <CalendarDays aria-hidden="true" className="mt-0.5 shrink-0 text-brand" size={16} />
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wide text-muted">Applied</p>
                <p className="mt-1 text-sm font-semibold text-ink">
                  {formatApplicationDate(application.createdAt)}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a
              className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-line px-3 py-2 text-xs font-semibold text-ink transition hover:border-brand hover:bg-brand-soft hover:text-brand"
              href={application.resumeUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              Open resume
              <ExternalLink aria-hidden="true" size={14} />
            </a>
            {application.coverLetter ? (
              <button
                aria-expanded={coverLetterOpen}
                className="min-h-9 rounded-lg px-3 py-2 text-xs font-semibold text-brand transition hover:bg-brand-soft"
                onClick={() => setCoverLetterOpen((open) => !open)}
                type="button"
              >
                {coverLetterOpen ? 'Hide cover letter' : 'Read cover letter'}
              </button>
            ) : (
              <span className="text-xs text-muted">No cover letter provided</span>
            )}
          </div>
          {coverLetterOpen && application.coverLetter && (
            <div className="mt-3 rounded-xl border border-line bg-canvas p-4">
              <p className="whitespace-pre-wrap text-sm leading-6 text-muted">{application.coverLetter}</p>
            </div>
          )}
        </div>

        <div className="flex flex-row items-center justify-between gap-3 border-t border-line pt-4 lg:w-44 lg:flex-col lg:items-stretch lg:border-t-0 lg:pt-0">
          <span className={`inline-flex w-fit items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${statusStyles[application.status]}`}>
            {application.status}
          </span>
          <label className="flex flex-col gap-1.5 text-[11px] font-medium text-muted lg:w-full">
            Update status
            <select
              className="min-h-10 rounded-lg border border-line bg-white px-2.5 text-xs font-semibold text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-indigo-100 disabled:cursor-wait disabled:opacity-60"
              disabled={isUpdating}
              onChange={(event) => onStatusChange(application._id, event.target.value)}
              value={application.status}
            >
              {statuses.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </label>
          {isUpdating && <span aria-live="polite" className="text-[11px] text-muted lg:text-center">Saving…</span>}
        </div>
      </div>
    </article>
  )
}

export default ApplicationCard
