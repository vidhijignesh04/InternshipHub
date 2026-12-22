import { useCallback, useEffect, useMemo, useState } from 'react'
import { Search, Users, X } from 'lucide-react'
import toast from 'react-hot-toast'
import ApplicationCard from '../components/ApplicationCard.jsx'
import { ErrorState, LoadingState } from '../components/RequestState.jsx'
import useRecruiter from '../context/useRecruiter.js'
import api from '../services/api.js'

const statuses = ['Pending', 'Reviewed', 'Shortlisted', 'Rejected']

function RecruiterApplicationsPage() {
  const [applications, setApplications] = useState([])
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [updatingId, setUpdatingId] = useState('')
  const { refreshStats } = useRecruiter()

  const loadApplications = useCallback(async (signal) => {
    try {
      const response = await api.get('/applications', {
        params: { limit: 100, status: statusFilter || undefined },
        signal,
      })
      setApplications(response.data.data)
    } catch (error) {
      if (signal?.aborted) return
      setErrorMessage(
        error.response?.data?.message || 'Applications are unavailable. Check the API connection and retry.',
      )
    } finally {
      if (!signal?.aborted) setIsLoading(false)
    }
  }, [statusFilter])

  useEffect(() => {
    const controller = new AbortController()
    api.get('/applications', {
      params: { limit: 100, status: statusFilter || undefined },
      signal: controller.signal,
    })
      .then((response) => setApplications(response.data.data))
      .catch((error) => {
        if (controller.signal.aborted) return
        setErrorMessage(
          error.response?.data?.message || 'Applications are unavailable. Check the API connection and retry.',
        )
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false)
      })

    return () => controller.abort()
  }, [statusFilter])

  const visibleApplications = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return applications

    return applications.filter((application) => [
      application.studentName,
      application.studentEmail,
      application.internship?.title,
      application.internship?.company,
    ].some((value) => value?.toLowerCase().includes(query)))
  }, [applications, search])

  async function handleStatusChange(applicationId, status) {
    const existingApplication = applications.find((application) => application._id === applicationId)
    if (!existingApplication || existingApplication.status === status) return

    setUpdatingId(applicationId)
    try {
      const response = await api.patch(`/applications/${applicationId}/status`, { status })
      setApplications((current) => current.map((application) => (
        application._id === applicationId ? response.data.data : application
      )))
      toast.success(`Application marked ${status.toLowerCase()}.`)
      await refreshStats()
    } catch (error) {
      const message = error.response?.data?.message || 'Could not update the application status. Please retry.'
      toast.error(message)
    } finally {
      setUpdatingId('')
    }
  }

  function retryApplications() {
    setIsLoading(true)
    setErrorMessage('')
    loadApplications()
  }

  function clearSearch() {
    setSearch('')
    setIsLoading(true)
    setErrorMessage('')
    setStatusFilter('')
  }

  function updateStatusFilter(status) {
    setIsLoading(true)
    setErrorMessage('')
    setStatusFilter(status)
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-brand">Candidate pipeline</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Applications
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            Review candidate details and keep each application’s progress up to date.
          </p>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm font-semibold text-ink">
          <Users aria-hidden="true" className="text-brand" size={17} />
          {isLoading ? 'Loading…' : `${visibleApplications.length} ${visibleApplications.length === 1 ? 'result' : 'results'}`}
        </span>
      </div>

      <div className="mt-7 grid gap-3 sm:grid-cols-[minmax(0,1fr)_220px_auto]">
        <label className="flex min-h-11 items-center gap-2.5 rounded-xl border border-line bg-white px-3.5 focus-within:border-brand focus-within:ring-2 focus-within:ring-indigo-100">
          <Search aria-hidden="true" className="shrink-0 text-brand" size={17} />
          <span className="sr-only">Search applications</span>
          <input
            className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-muted"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search student, email, internship, or company"
            type="search"
            value={search}
          />
        </label>
        <label className="flex min-h-11 items-center rounded-xl border border-line bg-white px-3.5">
          <span className="sr-only">Filter applications by status</span>
          <select
            className="w-full bg-transparent py-2 text-sm font-medium text-ink outline-none"
            onChange={(event) => updateStatusFilter(event.target.value)}
            value={statusFilter}
          >
            <option value="">All statuses</option>
            {statuses.map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </label>
        {(search || statusFilter) && (
          <button
            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl px-3 text-sm font-semibold text-brand transition hover:bg-white"
            onClick={clearSearch}
            type="button"
          >
            <X aria-hidden="true" size={15} />
            Clear
          </button>
        )}
      </div>

      <div aria-live="polite" className="mt-6">
        {isLoading ? (
          <LoadingState label="Loading applications…" />
        ) : errorMessage ? (
          <ErrorState message={errorMessage} onRetry={retryApplications} />
        ) : visibleApplications.length > 0 ? (
          <div className="space-y-4">
            {visibleApplications.map((application) => (
              <ApplicationCard
                application={application}
                isUpdating={updatingId === application._id}
                key={application._id}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-brand-soft text-brand">
              <Users aria-hidden="true" size={21} />
            </span>
            <h3 className="mt-4 text-lg font-semibold text-ink">
              {search || statusFilter ? 'No applications match these filters' : 'No applications yet'}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
              {search || statusFilter
                ? 'Try another search or choose a different status.'
                : 'New student applications will appear here when submitted.'}
            </p>
            {(search || statusFilter) && (
              <button
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
                onClick={clearSearch}
                type="button"
              >
                <X aria-hidden="true" size={15} />
                Clear filters
              </button>
            )}
          </div>
        )}
      </div>
      <p className="mt-6 text-center text-xs leading-5 text-muted">
        The demo manager shows up to 100 applications per status selection. Search applies to the loaded results.
      </p>
    </section>
  )
}

export default RecruiterApplicationsPage
