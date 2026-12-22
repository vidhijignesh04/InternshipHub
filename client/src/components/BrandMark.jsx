import { BriefcaseBusiness } from 'lucide-react'

function BrandMark({ compact = false }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="grid size-9 place-items-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-200">
        <BriefcaseBusiness aria-hidden="true" size={19} strokeWidth={2.2} />
      </span>
      {!compact && (
        <span className="text-[17px] font-bold tracking-tight text-ink">
          internship<span className="text-brand">hub</span>
        </span>
      )}
    </span>
  )
}

export default BrandMark
