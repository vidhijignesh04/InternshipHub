import { AlertCircle, RefreshCw } from 'lucide-react'

export function LoadingState({ label = 'Loading internships…' }) {
  return (
    <div aria-live="polite" className="flex items-center justify-center gap-3 rounded-2xl border border-line bg-white px-6 py-12 text-sm font-medium text-muted">
      <RefreshCw aria-hidden="true" className="animate-spin text-brand" size={18} />
      {label}
    </div>
  )
}

export function ErrorState({ message, onRetry }) {
  return (
    <div aria-live="assertive" className="rounded-2xl border border-rose-200 bg-white px-6 py-10 text-center">
      <AlertCircle aria-hidden="true" className="mx-auto text-rose-500" size={24} />
      <h3 className="mt-3 text-base font-semibold text-ink">We couldn’t load this right now</h3>
      <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-muted">{message}</p>
      <button
        className="mt-5 inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
        onClick={onRetry}
        type="button"
      >
        <RefreshCw aria-hidden="true" size={15} />
        Try again
      </button>
    </div>
  )
}
