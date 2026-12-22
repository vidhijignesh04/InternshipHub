import { MapPin, Search } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function InternshipSearchForm({ initialKeyword = '', initialLocation = '', compact = false, onSearch }) {
  const [keyword, setKeyword] = useState(initialKeyword)
  const [location, setLocation] = useState(initialLocation)
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault()
    onSearch?.()
    const params = new URLSearchParams()
    if (keyword.trim()) params.set('keyword', keyword.trim())
    if (location.trim()) params.set('location', location.trim())
    const query = params.toString()
    onSearch?.(query)
    navigate(query ? `/internships?${query}` : '/internships')
  }

  return (
    <form
      className={`grid gap-3 rounded-2xl border border-line bg-white p-3 shadow-xl shadow-indigo-950/[0.06] sm:grid-cols-[1fr_0.85fr_auto] sm:items-center ${
        compact ? 'max-w-3xl' : 'max-w-4xl'
      }`}
      onSubmit={handleSubmit}
      role="search"
    >
      <label className="flex min-h-12 items-center gap-3 px-3">
        <Search aria-hidden="true" className="shrink-0 text-brand" size={19} />
        <span className="sr-only">Keyword or role</span>
        <input
          className="min-w-0 flex-1 border-0 bg-transparent text-sm text-ink outline-none placeholder:text-muted/80"
          onChange={(event) => setKeyword(event.target.value)}
          placeholder="Role, skill, or company"
          type="search"
          value={keyword}
        />
      </label>

      <label className="flex min-h-12 items-center gap-3 border-t border-line px-3 sm:border-l sm:border-t-0">
        <MapPin aria-hidden="true" className="shrink-0 text-brand" size={19} />
        <span className="sr-only">Location</span>
        <input
          className="min-w-0 flex-1 border-0 bg-transparent text-sm text-ink outline-none placeholder:text-muted/80"
          onChange={(event) => setLocation(event.target.value)}
          placeholder="City or remote"
          type="search"
          value={location}
        />
      </label>

      <button
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-5 text-sm font-semibold text-white transition hover:bg-brand-dark"
        type="submit"
      >
        <Search aria-hidden="true" size={16} />
        Search internships
      </button>
    </form>
  )
}

export default InternshipSearchForm
