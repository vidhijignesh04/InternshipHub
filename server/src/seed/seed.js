import 'dotenv/config'
import { pathToFileURL } from 'node:url'
import connectDatabase from '../config/database.js'
import Internship from '../models/Internship.js'
import frontendInternships from '../../../client/src/data/internships.js'

const DEFAULT_DEADLINE = new Date('2027-12-31T23:59:59.000Z')

export async function seedInternships() {
  const operations = frontendInternships.map((item) => ({
    updateOne: {
      filter: { slug: item.id },
      update: {
        $set: {
          slug: item.id,
          title: item.title,
          company: item.company,
          category: item.category,
          location: item.location,
          internshipType: item.internshipType || 'Full-time',
          workMode: item.type,
          duration: item.duration,
          stipend: item.stipend,
          description: item.description,
          responsibilities: item.responsibilities,
          requirements: item.requirements,
          skills: item.skills,
          deadline: item.deadline || DEFAULT_DEADLINE,
        },
      },
      upsert: true,
    },
  }))

  if (operations.length > 0) {
    await Internship.bulkWrite(operations, { ordered: true })
  }

  return operations.length
}

async function runSeed() {
  try {
    await connectDatabase()
    const count = await seedInternships()
    console.log(`Seeded ${count} internship records.`)
  } finally {
    await (await import('mongoose')).default.disconnect()
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runSeed().catch((error) => {
    console.error('Unable to seed internships:', error)
    process.exitCode = 1
  })
}
