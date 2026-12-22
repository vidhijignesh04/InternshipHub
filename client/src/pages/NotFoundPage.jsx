import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-5 py-16 text-center">
      <p className="text-sm font-bold tracking-widest text-brand">404</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink">We can’t find that page.</h1>
      <p className="mt-3 text-sm leading-6 text-muted">
        The page may have moved, but your next opportunity is still out there.
      </p>
      <Link
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
        to="/"
      >
        <ArrowLeft aria-hidden="true" size={16} />
        Go to homepage
      </Link>
    </section>
  )
}

export default NotFoundPage
