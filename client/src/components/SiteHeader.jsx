import { ArrowRight, BriefcaseBusiness, Menu, X } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { Link, NavLink } from 'react-router-dom'
import BrandMark from './BrandMark.jsx'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Find Internships', to: '/internships' },
  { label: 'Recruiter Demo', to: '/recruiter' },
  { label: 'For Recruiters', to: '/#recruiters' },
  { label: 'About', to: '/#about' },
]

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  function showSignInNotice() {
    toast('Sign-in will be available when InternshipHub launches authentication.', {
      icon: 'ℹ️',
      duration: 4500,
    })
    setMenuOpen(false)
  }

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link aria-label="InternshipHub home" className="rounded-lg" onClick={closeMenu} to="/">
          <BrandMark />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {links.map(({ label, to }) => (
            <NavLink
              className={({ isActive }) =>
                `rounded-md text-sm font-medium transition hover:text-brand ${
                  isActive && to !== '/#recruiters' && to !== '/#about'
                    ? 'text-brand'
                    : 'text-muted'
                }`
              }
              end={to === '/'}
              key={label}
              to={to}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            className="rounded-lg px-3 py-2 text-sm font-semibold text-ink transition hover:bg-canvas"
            onClick={showSignInNotice}
            type="button"
          >
            Login
          </button>
          <Link
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
            to="/internships"
          >
            Get started
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>

        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="grid size-10 place-items-center rounded-lg border border-line text-ink transition hover:bg-canvas md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-line bg-white px-5 pb-5 pt-3 shadow-lg shadow-slate-950/5 md:hidden">
          <nav aria-label="Mobile navigation" className="mx-auto flex max-w-7xl flex-col">
            {links.map(({ label, to }) => (
              <Link
                className="rounded-lg px-3 py-3 text-sm font-medium text-ink transition hover:bg-canvas hover:text-brand"
                key={label}
                onClick={closeMenu}
                to={to}
              >
                {label}
              </Link>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-3 border-t border-line pt-4">
              <button
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-line px-3 py-3 text-sm font-semibold text-ink"
                onClick={showSignInNotice}
                type="button"
              >
                <BriefcaseBusiness aria-hidden="true" size={16} />
                Login
              </button>
              <Link
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-3 py-3 text-sm font-semibold text-white"
                onClick={closeMenu}
                to="/internships"
              >
                Get started
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

export default SiteHeader
