import Application from '../models/Application.js'
import Internship from '../models/Internship.js'

const statuses = ['Pending', 'Reviewed', 'Shortlisted', 'Rejected']

export async function getDashboardStats(_request, response) {
  const [totalInternships, totalApplications, groupedStatuses] = await Promise.all([
    Internship.countDocuments(),
    Application.countDocuments(),
    Application.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]),
  ])

  const applicationStatuses = Object.fromEntries(statuses.map((status) => [status, 0]))
  for (const result of groupedStatuses) {
    applicationStatuses[result._id] = result.count
  }

  return response.status(200).json({
    data: { totalInternships, totalApplications, applicationStatuses },
  })
}
