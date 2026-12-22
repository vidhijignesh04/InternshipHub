import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function CategoryCard({ category, icon: Icon, count }) {
  return (
    <Link
      className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-4 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-950/[0.04] sm:p-5"
      to={`/internships?category=${encodeURIComponent(category)}`}
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-white">
        <Icon aria-hidden="true" size={20} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-ink">{category}</span>
        <span className="mt-1 block text-xs text-muted">{count} opportunities</span>
      </span>
      <ArrowUpRight aria-hidden="true" className="shrink-0 text-muted transition group-hover:text-brand" size={17} />
    </Link>
  )
}

export default CategoryCard
