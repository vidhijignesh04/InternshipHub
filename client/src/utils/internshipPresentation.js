const brandColors = {
  Design: 'bg-rose-100 text-rose-700',
  'Data Science': 'bg-emerald-100 text-emerald-700',
  Finance: 'bg-violet-100 text-violet-700',
  Marketing: 'bg-amber-100 text-amber-800',
  'People & Culture': 'bg-orange-100 text-orange-700',
  'Software Engineering': 'bg-indigo-100 text-indigo-700',
}

export function getInternshipId(internship) {
  return internship._id || internship.id
}

export function getInternshipWorkMode(internship) {
  return internship.workMode || internship.type
}

export function getInternshipSummary(internship) {
  return internship.summary || internship.description
}

export function getInternshipBrandColor(internship) {
  return brandColors[internship.category] || 'bg-sky-100 text-sky-700'
}

export function getInternshipInitials(internship) {
  return internship.company?.trim().charAt(0).toUpperCase() || 'I'
}
