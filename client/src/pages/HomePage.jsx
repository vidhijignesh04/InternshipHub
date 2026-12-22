import { useCallback, useEffect, useState } from 'react'
import {
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  Code2,
  Compass,
  Megaphone,
  Palette,
  Search,
  Sparkles,
  Users,
} from 'lucide-react'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'
import CategoryCard from '../components/CategoryCard.jsx'
import InternshipCard from '../components/InternshipCard.jsx'
import InternshipSearchForm from '../components/InternshipSearchForm.jsx'
import { ErrorState, LoadingState } from '../components/RequestState.jsx'
import api from '../services/api.js'

const categories = [
  { name: 'Software Engineering', icon: Code2 },
  { name: 'Data Science', icon: BarChart3 },
  { name: 'Design', icon: Palette },
  { name: 'Marketing', icon: Megaphone },
  { name: 'Finance', icon: BriefcaseBusiness },
  { name: 'People & Culture', icon: Users },
]

const steps = [
  {
    number: '01',
    title: 'Find your direction',
    description: 'Explore roles by skill, location, and the kind of work you want to do.',
    icon: Search,
  },
  {
    number: '02',
    title: 'Get the full picture',
    description: 'See the team, expectations, work style, and stipend before you decide.',
    icon: Compass,
  },
  {
    number: '03',
    title: 'Take your next step',
    description: 'Choose an opportunity that helps you learn and build real experience.',
    icon: Sparkles,
  },
]

function HomePage() {
  const [internships, setInternships] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const featuredInternships = internships.slice(0, 4)
  const workModes = new Set(internships.map((internship) => internship.workMode))

  const loadInternships = useCallback(async (signal) => {
    try {
      const response = await api.get('/internships', {
        params: { limit: 100 },
        signal,
      })
      setInternships(response.data.data)
    } catch (error) {
      if (signal?.aborted) return
      setErrorMessage(error.response?.data?.message || 'Check that the InternshipHub API is running, then retry.')
    } finally {
      if (!signal?.aborted) setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    api.get('/internships', {
      params: { limit: 100 },
      signal: controller.signal,
    })
      .then((response) => setInternships(response.data.data))
      .catch((error) => {
        if (controller.signal.aborted) return
        setErrorMessage(error.response?.data?.message || 'Check that the InternshipHub API is running, then retry.')
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false)
      })
    return () => controller.abort()
  }, [])

  function showRecruiterNotice() {
    toast('Recruiter onboarding will be available in a future InternshipHub release.', {
      icon: 'ℹ️',
      duration: 4500,
    })
  }

  return (
    <>
      <section className="relative isolate overflow-hidden bg-canvas">
        <div className="pointer-events-none absolute -right-32 -top-32 -z-10 size-[34rem] rounded-full bg-indigo-100/70 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-48 left-[-10rem] -z-10 size-[30rem] rounded-full bg-blue-100/60 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-10 lg:py-24">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-3.5 py-2 text-xs font-semibold tracking-wide text-brand shadow-sm sm:text-sm">
              <Sparkles aria-hidden="true" size={15} />
              A FRESH START FOR YOUR CAREER
            </div>
            <h1 className="max-w-xl text-5xl font-bold leading-[1.06] tracking-[-0.055em] text-ink sm:text-6xl lg:text-[4.25rem]">
              Your next opportunity
              <span className="text-brand"> starts here.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-muted sm:text-lg sm:leading-8">
              Find internships where you can do meaningful work, learn from great teams,
              and build a career on your own terms.
            </p>
            <div className="mt-9">
              <InternshipSearchForm />
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted sm:text-sm">
              <span className="font-semibold text-ink">Trending:</span>
              {['Frontend', 'Data analyst', 'Remote'].map((term, index) => (
                <span className="inline-flex items-center gap-3" key={term}>
                  <Link
                    className="rounded underline decoration-indigo-200 underline-offset-4 transition hover:text-brand"
                    to={`/internships?keyword=${encodeURIComponent(term)}`}
                  >
                    {term}
                  </Link>
                  {index < 2 && <span aria-hidden="true" className="text-slate-300">·</span>}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -left-5 top-14 hidden size-14 rounded-2xl border border-white/80 bg-white/90 shadow-xl shadow-indigo-100/50 backdrop-blur sm:grid sm:place-items-center">
              <Sparkles aria-hidden="true" className="text-amber-500" size={22} />
            </div>
            <div className="absolute -right-4 bottom-12 hidden size-14 rounded-2xl border border-white/80 bg-white/90 shadow-xl shadow-indigo-100/50 backdrop-blur sm:grid sm:place-items-center">
              <BriefcaseBusiness aria-hidden="true" className="text-brand" size={22} />
            </div>
            <div className="rounded-[2rem] border border-white bg-white p-5 shadow-[0_24px_80px_-28px_rgba(54,65,112,0.28)] sm:p-7">
              <div className="flex items-center justify-between border-b border-line pb-5">
                <div>
                  <p className="text-sm font-semibold text-ink">A better place to begin</p>
                  <p className="mt-1 text-xs text-muted">Find work that helps you grow</p>
                </div>
                <span className="grid size-10 place-items-center rounded-xl bg-brand-soft text-brand">
                  <Compass aria-hidden="true" size={20} />
                </span>
              </div>
              <div className="space-y-3 py-5">
                {[
                  ['Discover roles that fit', Search],
                  ['Know what to expect', BriefcaseBusiness],
                  ['Build skills that matter', Sparkles],
                ].map(([label, Icon]) => (
                  <div className="flex items-center gap-3 rounded-xl bg-canvas px-4 py-4" key={label}>
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white text-brand shadow-sm">
                      <Icon aria-hidden="true" size={16} />
                    </span>
                    <span className="text-sm font-medium text-ink">{label}</span>
                    <ArrowRight aria-hidden="true" className="ml-auto text-muted" size={16} />
                  </div>
                ))}
              </div>
              <div className="rounded-xl bg-ink px-4 py-4 text-white sm:px-5">
                <p className="text-xs font-medium text-slate-300">Small steps. Meaningful momentum.</p>
                <p className="mt-1 text-lg font-semibold tracking-tight">Make your next move count.</p>
              </div>
            </div>
            <div className="absolute -bottom-5 left-8 -z-10 h-24 w-4/5 rounded-full bg-indigo-200/70 blur-2xl" />
          </div>
        </div>
      </section>

      <section aria-label="Platform preview statistics" className="border-y border-line bg-white">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 py-8 sm:grid-cols-3 sm:px-8 lg:px-10">
          {[
            [isLoading ? '…' : `${internships.length}`, 'live internships'],
            [`${categories.length}`, 'career categories'],
            [isLoading ? '…' : `${workModes.size}`, 'ways to work'],
          ].map(([value, label]) => (
            <div className="flex items-baseline gap-2 sm:justify-center" key={label}>
              <span className="text-2xl font-bold tracking-tight text-ink">{value}</span>
              <span className="text-sm text-muted">{label}</span>
            </div>
          ))}
          <p className="text-center text-[11px] text-muted sm:col-span-3">
            Counts reflect internships currently available from the InternshipHub API.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-brand">Explore by interest</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Find your kind of work.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-muted sm:text-base">
              Start with an area you care about. There is more than one way to get started.
            </p>
          </div>
          <Link className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark" to="/internships">
            Browse all internships <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map(({ name, icon: Icon }) => (
            <CategoryCard
              category={name}
              count={internships.filter((internship) => internship.category === name).length}
              icon={Icon}
              key={name}
            />
          ))}
        </div>
      </section>

      <section className="bg-canvas">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-brand">A few places to start</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Featured opportunities.
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
                Explore a sample of the roles in our internship preview.
              </p>
            </div>
            <Link className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark" to="/internships">
              See all opportunities <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <div className="mt-8">
            {isLoading ? (
              <LoadingState label="Loading featured internships…" />
            ) : errorMessage ? (
              <ErrorState
                message={errorMessage}
                onRetry={() => {
                  setIsLoading(true)
                  setErrorMessage('')
                  loadInternships()
                }}
              />
            ) : featuredInternships.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {featuredInternships.map((internship) => (
                  <InternshipCard featured internship={internship} key={internship._id} />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-line bg-white px-6 py-10 text-center text-sm text-muted">
                No internship listings are available yet. Check back soon.
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10" id="how-it-works">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-brand">Simple by design</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            From searching to starting.
          </h2>
          <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
            A clearer way to find an internship that fits where you want to go.
          </p>
        </div>
        <div className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-6">
          {steps.map(({ number, title, description, icon: Icon }) => (
            <article className="rounded-2xl border border-line bg-white p-6" key={number}>
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl bg-brand-soft text-brand">
                  <Icon aria-hidden="true" size={20} />
                </span>
                <span className="text-sm font-bold tracking-widest text-indigo-200">{number}</span>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-10" id="recruiters">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[1.75rem] bg-ink px-6 py-10 text-white sm:px-10 sm:py-12 lg:px-14">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-indigo-300">For recruiters</p>
              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Meet the people ready to make a difference.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                Share meaningful early-career opportunities with people eager to learn, contribute,
                and grow with your team.
              </p>
            </div>
            <button
              className="inline-flex min-h-12 w-fit items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:bg-indigo-50"
              onClick={showRecruiterNotice}
              type="button"
            >
              Talk to our team
              <ArrowRight aria-hidden="true" size={17} />
            </button>
          </div>
        </div>
      </section>
    </>
  )
}

export default HomePage
