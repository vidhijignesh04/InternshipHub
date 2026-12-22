import { randomUUID } from 'node:crypto'
import Application from '../models/Application.js'
import Internship from '../models/Internship.js'

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export async function listInternships(request, response) {
  const { keyword, location, category, internshipType, workMode, minStipend, maxStipend, page, limit } =
    request.validated.query
  const filter = {}

  if (keyword) {
    const expression = new RegExp(escapeRegex(keyword), 'i')
    filter.$or = [
      { title: expression },
      { company: expression },
      { category: expression },
      { skills: expression },
      { description: expression },
    ]
  }
  if (location) filter.location = new RegExp(escapeRegex(location), 'i')
  if (category) filter.category = new RegExp(`^${escapeRegex(category)}$`, 'i')
  if (internshipType) filter.internshipType = internshipType
  if (workMode) filter.workMode = workMode
  if (minStipend !== undefined || maxStipend !== undefined) {
    filter.stipend = {}
    if (minStipend !== undefined) filter.stipend.$gte = minStipend
    if (maxStipend !== undefined) filter.stipend.$lte = maxStipend
  }

  const [items, total] = await Promise.all([
    Internship.find(filter)
      .sort({ createdAt: -1, _id: 1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Internship.countDocuments(filter),
  ])

  response.status(200).json({
    data: items,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  })
}

export async function getInternship(request, response) {
  const internship = await Internship.findById(request.validated.params.id).lean()
  if (!internship) return response.status(404).json({ message: 'Internship not found.' })
  return response.status(200).json({ data: internship })
}

export async function createInternship(request, response) {
  const slugBase = `${request.validated.body.company}-${request.validated.body.title}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 160)
  const internship = await Internship.create({
    ...request.validated.body,
    slug: `${slugBase}-${randomUUID().slice(0, 8)}`,
  })
  return response.status(201).json({ data: internship })
}

export async function updateInternship(request, response) {
  const internship = await Internship.findByIdAndUpdate(
    request.validated.params.id,
    request.validated.body,
    { new: true, runValidators: true },
  )
  if (!internship) return response.status(404).json({ message: 'Internship not found.' })
  return response.status(200).json({ data: internship })
}

export async function deleteInternship(request, response) {
  const { id } = request.validated.params
  const internship = await Internship.findById(id)
  if (!internship) return response.status(404).json({ message: 'Internship not found.' })

  const hasApplications = await Application.exists({ internship: id })
  if (hasApplications) {
    return response.status(409).json({
      message: 'This internship has applications and cannot be deleted.',
    })
  }

  await internship.deleteOne()
  return response.status(204).end()
}
