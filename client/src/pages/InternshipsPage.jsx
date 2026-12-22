import { useCallback, useEffect, useState } from 'react'
import { ArrowDownUp, BriefcaseBusiness, SlidersHorizontal, X } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import InternshipCard from '../components/InternshipCard.jsx'
import InternshipSearchForm from '../components/InternshipSearchForm.jsx'
import { ErrorState, LoadingState } from '../components/RequestState.jsx'
import api from '../services/api.js'

const stipendRanges = [
  { value: '', label: 'Any stipend' },
  { value: 'under-20000', label: 'Under ₹20,000 / month', minStipend: 0, maxStipend: 19999 },
  { value: '20000-24999', label: '₹20,000 – ₹24,999 / month', minStipend: 20000, maxStipend: 24999 },
  { value: '25000-plus', label: '₹25,000+ / month', minStipend: 25000 },
]

function getApiQuery(queryString) {
  const currentParams = new URLSearchParams(queryString)
  const requestedKeyword = currentParams.get('keyword') || ''
  const workModeKeywords = {
    hybrid: 'Hybrid',
    'on-site': 'On-site',
    remote: 'Remote',
  }
  const workStyleFromKeyword = workModeKeywords[requestedKeyword.toLowerCase()] || ''
  const selectedRange = stipendRanges.find((range) => range.value === (currentParams.get('stipend') || ''))

  return {
    keyword: workStyleFromKeyword ? undefined : requestedKeyword || undefined,
    location: currentParams.get('location') || undefined,
    category: currentParams.get('category') || undefined,
    internshipType: currentParams.get('type') || undefined,
    workMode: currentParams.get('workMode') || workStyleFromKeyword || undefined,
    minStipend: selectedRange?.minStipend,
    maxStipend: selectedRange?.maxStipend,
    limit: 100,
  }
}

function InternshipsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [internships, setInternships] = useState([])
  const [pagination, setPagination] = useState({ total: 0 })
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const queryString = searchParams.toString()
  const params = new URLSearchParams(queryString)
  const keyword = params.get('keyword') || ''
  const location = params.get('location') || ''
  const type = params.get('type') || ''
  const workMode = params.get('workMode') || ''
  const stipend = params.get('stipend') || ''
  const category = params.get('category') || ''
  const activeFilters = Boolean(keyword || location || type || workMode || stipend || category)

  const loadInternships = useCallback(async (signal) => {
    try {
      const response = await api.get('/internships', { params: getApiQuery(queryString), signal })
      setInternships(response.data.data)
      setPagination(response.data.pagination)
    } catch (error) {
      if (signal?.aborted) return
      setErrorMessage(error.response?.data?.message || 'Check that the InternshipHub API is running, then retry.')
    } finally {
      if (!signal?.aborted) setIsLoading(false)
    }
  }, [queryString])

  useEffect(() => {
    const controller = new AbortController()
    api.get('/internships', {
      params: getApiQuery(queryString),
      signal: controller.signal,
    })
      .then((response) => {
        setInternships(response.data.data)
        setPagination(response.data.pagination)
      })
      .catch((error) => {
        if (controller.signal.aborted) return
        setErrorMessage(error.response?.data?.message || 'Check that the InternshipHub API is running, then retry.')
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false)
      })
    return () => controller.abort()
  }, [queryString])

  function updateFilter(key, value) {
    setIsLoading(true)
    setErrorMessage('')
    setSearchParams((current) => {
      const next = new URLSearchParams(current)
      if (value) next.set(key, value)
      else next.delete(key)
      return next
    }, { replace: true })
  }

  function clearFilters() {
    setIsLoading(true)
    setErrorMessage('')
    setSearchParams({})
  }

  function prepareSearch(nextQuery) {
    if (nextQuery === queryString) return
    setIsLoading(true)
    setErrorMessage('')
  }

  function retrySearch() {
    setIsLoading(true)
    setErrorMessage('')
    loadInternships()
  }

  return (
    <div className="min-h-[65vh] bg-canvas">
      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-brand">Find your next step</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Internship opportunities
            </h1>
            <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
              Explore early-career roles and find the kind of work you want to grow into.
            </p>
          </div>
          <div className="mt-7">
            <InternshipSearchForm
              compact
              initialKeyword={keyword}
              initialLocation={location}
              key={queryString}
              onSearch={prepareSearch}
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-9 sm:px-8 sm:py-12 lg:px-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm font-medium text-muted">
              <BriefcaseBusiness aria-hidden="true" size={16} className="text-brand" />
              Internship search
            </div>
            <h2 className="mt-2 text-xl font-bold tracking-tight text-ink">
              {isLoading ? 'Searching opportunities…' : `${pagination.total} ${pagination.total === 1 ? 'opportunity' : 'opportunities'}${activeFilters ? ' found' : ' to explore'}`}
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center">
            <label className="flex min-h-11 items-center gap-2 rounded-xl border border-line bg-white px-3 text-sm text-muted">
              <SlidersHorizontal aria-hidden="true" className="shrink-0 text-brand" size={16} />
              <span className="sr-only">Filter by internship type</span>
              <select
                className="min-w-0 flex-1 border-0 bg-transparent py-2 text-sm font-medium text-ink outline-none"
                onChange={(event) => updateFilter('type', event.target.value)}
                value={type}
              >
                <option value="">All internship types</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
              </select>
            </label>

            <label className="flex min-h-11 items-center gap-2 rounded-xl border border-line bg-white px-3 text-sm text-muted">
              <BriefcaseBusiness aria-hidden="true" className="shrink-0 text-brand" size={16} />
              <span className="sr-only">Filter by work mode</span>
              <select
                className="min-w-0 flex-1 border-0 bg-transparent py-2 text-sm font-medium text-ink outline-none"
                onChange={(event) => updateFilter('workMode', event.target.value)}
                value={workMode}
              >
                <option value="">All work styles</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
              </select>
            </label>

            <label className="flex min-h-11 items-center gap-2 rounded-xl border border-line bg-white px-3 text-sm text-muted">
              <ArrowDownUp aria-hidden="true" className="shrink-0 text-brand" size={16} />
              <span className="sr-only">Filter by monthly stipend</span>
              <select
                className="min-w-0 flex-1 border-0 bg-transparent py-2 text-sm font-medium text-ink outline-none"
                onChange={(event) => updateFilter('stipend', event.target.value)}
                value={stipend}
              >
                {stipendRanges.map((range) => (
                  <option key={range.value} value={range.value}>{range.label}</option>
                ))}
              </select>
            </label>

            {activeFilters && (
              <button
                className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl px-3 text-sm font-semibold text-brand transition hover:bg-indigo-50"
                onClick={clearFilters}
                type="button"
              >
                <X aria-hidden="true" size={15} />
                Clear filters
              </button>
            )}
          </div>
        </div>

        <div aria-live="polite" className="mt-7">
          {isLoading ? (
            <LoadingState label="Finding internships…" />
          ) : errorMessage ? (
            <ErrorState message={errorMessage} onRetry={retrySearch} />
          ) : internships.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {internships.map((internship) => (
                <InternshipCard internship={internship} key={internship._id} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
              <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-brand-soft text-brand">
                <BriefcaseBusiness aria-hidden="true" size={22} />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-ink">No internships match those filters</h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
                Try a different keyword, location, or work style to see more opportunities.
              </p>
              <button
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
                onClick={clearFilters}
                type="button"
              >
                <X aria-hidden="true" size={15} />
                Clear all filters
              </button>
            </div>
          )}
        </div>
        <p className="mt-7 text-center text-xs text-muted">
          Internship information is provided by the InternshipHub API.
        </p>
        <div className="mt-3 text-center">
          <Link className="text-sm font-semibold text-brand hover:text-brand-dark" to="/">
            Back to InternshipHub home
          </Link>
        </div>
      </section>
    </div>
  )
}

export default InternshipsPage
