import Application from '../models/Application.js'
import Internship from '../models/Internship.js'

export async function createApplication(request, response) {
  const applicationData = request.validated.body
  const internshipExists = await Internship.exists({ _id: applicationData.internship })
  if (!internshipExists) {
    return response.status(404).json({ message: 'Internship not found.' })
  }

  try {
    const application = await Application.create(applicationData)
    return response.status(201).json({ data: application })
  } catch (error) {
    if (error.code === 11000) {
      return response.status(409).json({
        message: 'You have already applied to this internship with this email address.',
      })
    }
    throw error
  }
}

export async function listApplications(request, response) {
  const { internship, status, page, limit } = request.validated.query
  const filter = {}
  if (internship) filter.internship = internship
  if (status) filter.status = status

  const [items, total] = await Promise.all([
    Application.find(filter)
      .populate('internship', 'title company slug location')
      .sort({ createdAt: -1, _id: 1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Application.countDocuments(filter),
  ])

  return response.status(200).json({
    data: items,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  })
}

export async function getApplication(request, response) {
  const application = await Application.findById(request.validated.params.id)
    .populate('internship', 'title company slug location')
    .lean()
  if (!application) return response.status(404).json({ message: 'Application not found.' })
  return response.status(200).json({ data: application })
}

export async function updateApplicationStatus(request, response) {
  const application = await Application.findByIdAndUpdate(
    request.validated.params.id,
    { status: request.validated.body.status },
    { new: true, runValidators: true },
  )
    .populate('internship', 'title company slug location')
    .lean()
  if (!application) return response.status(404).json({ message: 'Application not found.' })
  return response.status(200).json({ data: application })
}
