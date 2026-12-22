import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import BrandMark from './BrandMark.jsx'
import toast from 'react-hot-toast'

const currentYear = new Date().getFullYear()

function SiteFooter() {
  return (
    <footer className="bg-[#111a2e] text-white" id="about">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:px-10">
        <div className="grid gap-10 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.9fr]">
          <div>
            <Link aria-label="InternshipHub home" className="inline-flex rounded-lg bg-white px-3 py-2" to="/">
              <BrandMark />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-slate-300">
              A clearer starting point for your career. Discover internships, learn about the work,
              and take your next step with confidence.
            </p>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white">Explore</h2>
            <div className="mt-4 flex flex-col items-start gap-3 text-sm text-slate-300">
              <Link className="transition hover:text-white" to="/">Home</Link>
              <Link className="transition hover:text-white" to="/internships">Find internships</Link>
              <Link className="transition hover:text-white" to="/#how-it-works">How it works</Link>
            </div>
          </div>
          <div id="recruiters">
            <h2 className="text-sm font-semibold text-white">For teams</h2>
            <p className="mt-4 text-sm leading-6 text-slate-300">
              Meet emerging talent and help the next generation do meaningful work.
            </p>
            <button
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-300 transition hover:text-white"
              onClick={() => toast('Recruiter onboarding will be available in a future InternshipHub release.', {
                icon: 'ℹ️',
                duration: 4500,
              })}
              type="button"
            >
              Recruiter onboarding
              <ArrowUpRight aria-hidden="true" size={15} />
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} InternshipHub. Made for what’s next.</p>
          <p>Opportunity data shown in this preview is illustrative.</p>
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter
