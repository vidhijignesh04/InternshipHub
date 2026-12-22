import { useCallback, useEffect, useState } from 'react'
import { ArrowLeft, BriefcaseBusiness, CalendarDays, Check, Clock3, MapPin } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import ApplicationForm from '../components/ApplicationForm.jsx'
import { ErrorState, LoadingState } from '../components/RequestState.jsx'
import api from '../services/api.js'
import { getInternshipBrandColor, getInternshipInitials, getInternshipWorkMode } from '../utils/internshipPresentation.js'

function formatStipend(amount) {
  return `₹${amount.toLocaleString('en-IN')} / month`
}

function InternshipDetailsPage() {
  const { id } = useParams()
  const [internship, setInternship] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [notFound, setNotFound] = useState(false)

  const loadInternship = useCallback(async (signal) => {
    try {
      const response = await api.get(`/internships/${id}`, { signal })
      setInternship(response.data.data)
    } catch (error) {
      if (signal?.aborted) return
      if (error.response?.status === 404) {
        setNotFound(true)
      } else {
        setErrorMessage(error.response?.data?.message || 'Check that the InternshipHub API is running, then retry.')
      }
    } finally {
      if (!signal?.aborted) setIsLoading(false)
    }
  }, [id])

  function retryLoadInternship() {
    setIsLoading(true)
    setErrorMessage('')
    setNotFound(false)
    loadInternship()
  }

  useEffect(() => {
    const controller = new AbortController()
    api.get(`/internships/${id}`, { signal: controller.signal })
      .then((response) => setInternship(response.data.data))
      .catch((error) => {
        if (controller.signal.aborted) return
        if (error.response?.status === 404) {
          setNotFound(true)
        } else {
          setErrorMessage(error.response?.data?.message || 'Check that the InternshipHub API is running, then retry.')
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false)
      })
    return () => controller.abort()
  }, [id])

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10">
        <LoadingState label="Loading internship details…" />
      </div>
    )
  }

  if (errorMessage) {
    return (
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-10">
        <ErrorState message={errorMessage} onRetry={retryLoadInternship} />
      </div>
    )
  }

  if (notFound || !internship) {
    return (
      <section className="mx-auto flex min-h-[65vh] max-w-3xl flex-col items-center justify-center px-5 py-16 text-center">
        <span className="grid size-14 place-items-center rounded-2xl bg-brand-soft text-brand">
          <BriefcaseBusiness aria-hidden="true" size={25} />
        </span>
        <p className="mt-5 text-sm font-semibold text-brand">Opportunity not found</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink">This internship may have moved.</h1>
        <p className="mt-3 max-w-md text-sm leading-6 text-muted">
          The link may be incorrect, or this opportunity is no longer available.
        </p>
        <Link
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
          to="/internships"
        >
          <ArrowLeft aria-hidden="true" size={16} />
          Back to internships
        </Link>
      </section>
    )
  }

  return (
    <div className="bg-canvas">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
        <Link
          className="inline-flex items-center gap-2 rounded-md text-sm font-semibold text-muted transition hover:text-brand"
          to="/internships"
        >
          <ArrowLeft aria-hidden="true" size={16} />
          Back to internships
        </Link>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_340px]">
          <article className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <span className={`grid size-14 shrink-0 place-items-center rounded-2xl text-lg font-bold ${getInternshipBrandColor(internship)}`}>
                {getInternshipInitials(internship)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-muted">{internship.company}</p>
                <h1 className="mt-1 text-2xl font-bold leading-tight tracking-tight text-ink sm:text-3xl">
                  {internship.title}
                </h1>
                <p className="mt-2 text-sm text-muted">{internship.category}</p>
              </div>
              <span className="w-fit rounded-full bg-brand-soft px-3 py-1.5 text-xs font-semibold text-brand">
                {getInternshipWorkMode(internship)}
              </span>
            </div>

            <div className="mt-7 grid gap-3 border-y border-line py-5 sm:grid-cols-2">
              {[
                [MapPin, 'Location', internship.location],
                [CalendarDays, 'Duration', internship.duration],
                [BriefcaseBusiness, 'Internship type', internship.internshipType],
                [Clock3, 'Monthly stipend', formatStipend(internship.stipend)],
              ].map(([Icon, label, value]) => (
                <div className="flex items-start gap-3 rounded-xl bg-canvas p-3.5" key={label}>
                  <span className="mt-0.5 text-brand">
                    <Icon aria-hidden="true" size={17} />
                  </span>
                  <span>
                    <span className="block text-xs text-muted">{label}</span>
                    <span className="mt-1 block text-sm font-semibold text-ink">{value}</span>
                  </span>
                </div>
              ))}
            </div>

            <section className="mt-7">
              <h2 className="text-lg font-bold text-ink">About this internship</h2>
              <p className="mt-3 text-sm leading-7 text-muted">{internship.description}</p>
            </section>

            <section className="mt-7">
              <h2 className="text-lg font-bold text-ink">What you’ll do</h2>
              <ul className="mt-3 space-y-3">
                {internship.responsibilities.map((responsibility) => (
                  <li className="flex gap-3 text-sm leading-6 text-muted" key={responsibility}>
                    <Check aria-hidden="true" className="mt-1 shrink-0 text-emerald-600" size={16} />
                    {responsibility}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-7">
              <h2 className="text-lg font-bold text-ink">What you’ll bring</h2>
              <ul className="mt-3 space-y-3">
                {internship.requirements.map((requirement) => (
                  <li className="flex gap-3 text-sm leading-6 text-muted" key={requirement}>
                    <Check aria-hidden="true" className="mt-1 shrink-0 text-emerald-600" size={16} />
                    {requirement}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-7">
              <h2 className="text-lg font-bold text-ink">Skills you’ll use</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {internship.skills.map((skill) => (
                  <span className="rounded-lg bg-brand-soft px-3 py-1.5 text-xs font-medium text-brand" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          </article>

          <aside className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6 lg:sticky lg:top-24">
            <p className="text-sm font-semibold text-muted">Opportunity summary</p>
            <p className="mt-2 text-2xl font-bold tracking-tight text-ink">{formatStipend(internship.stipend)}</p>
            <p className="mt-1 text-sm text-muted">{internship.duration} · {getInternshipWorkMode(internship)}</p>
            <p className="mt-2 text-xs text-muted">{internship.internshipType}</p>
            <ApplicationForm internshipId={internship._id} />
          </aside>
        </div>
      </div>
    </div>
  )
}

export default InternshipDetailsPage
