import assert from 'node:assert/strict'
import { after, before, beforeEach, test } from 'node:test'
import mongoose from 'mongoose'
import { MongoMemoryServer } from 'mongodb-memory-server'
import request from 'supertest'
import app from '../src/app.js'
import connectDatabase from '../src/config/database.js'
import Application from '../src/models/Application.js'
import Internship from '../src/models/Internship.js'
import { seedInternships } from '../src/seed/seed.js'

let mongoServer

const internshipInput = {
  title: 'Test Engineering Intern',
  company: 'Test Company',
  category: 'Software Engineering',
  location: 'Bengaluru, India',
  internshipType: 'Full-time',
  workMode: 'Hybrid',
  duration: '6 months',
  stipend: 25000,
  description: 'Build and test useful software.',
  responsibilities: ['Write tests.', 'Work with engineers.'],
  requirements: ['Know JavaScript.'],
  skills: ['JavaScript', 'Testing'],
  deadline: '2027-12-31T23:59:59.000Z',
}

before(async () => {
  mongoServer = await MongoMemoryServer.create()
  await connectDatabase(mongoServer.getUri())
})

beforeEach(async () => {
  await Promise.all([Internship.deleteMany({}), Application.deleteMany({})])
  await Promise.all([Internship.syncIndexes(), Application.syncIndexes()])
})

after(async () => {
  await mongoose.disconnect()
  await mongoServer.stop()
})

test('health endpoint reports the database connection', async () => {
  const response = await request(app).get('/api/health')
  assert.equal(response.status, 200)
  assert.deepEqual(response.body, { status: 'ok', database: 'connected' })
})

test('internship CRUD validates input and supports filtering', async () => {
  const invalid = await request(app).post('/api/internships').send({ title: 'Incomplete' })
  assert.equal(invalid.status, 400)
  assert.equal(invalid.body.message, 'Request validation failed.')

  const created = await request(app).post('/api/internships').send(internshipInput)
  assert.equal(created.status, 201)
  assert.equal(created.body.data.title, internshipInput.title)
  const id = created.body.data._id

  const filtered = await request(app)
    .get('/api/internships')
    .query({ keyword: 'javascript', location: 'bengaluru', category: 'Software Engineering', workMode: 'Hybrid' })
  assert.equal(filtered.status, 200)
  assert.equal(filtered.body.pagination.total, 1)

  const updated = await request(app).put(`/api/internships/${id}`).send({ stipend: 30000 })
  assert.equal(updated.status, 200)
  assert.equal(updated.body.data.stipend, 30000)

  const details = await request(app).get(`/api/internships/${id}`)
  assert.equal(details.status, 200)
  assert.equal(details.body.data._id, id)

  const invalidId = await request(app).get('/api/internships/not-an-id')
  assert.equal(invalidId.status, 400)

  const removed = await request(app).delete(`/api/internships/${id}`)
  assert.equal(removed.status, 204)
  const missing = await request(app).get(`/api/internships/${id}`)
  assert.equal(missing.status, 404)
})

test('applications reject duplicate normalized email and support status updates', async () => {
  const internship = await Internship.create({ ...internshipInput, slug: 'test-engineering-intern' })
  const application = {
    internship: internship.id,
    studentName: 'Test Student',
    studentEmail: 'STUDENT@example.com',
    resumeUrl: 'https://example.com/resume.pdf',
    coverLetter: 'I would love to learn.',
  }

  const created = await request(app).post('/api/applications').send(application)
  assert.equal(created.status, 201)
  assert.equal(created.body.data.studentEmail, 'student@example.com')

  const duplicate = await request(app)
    .post('/api/applications')
    .send({ ...application, studentEmail: 'student@example.com' })
  assert.equal(duplicate.status, 409)

  const listed = await request(app).get('/api/applications').query({ internship: internship.id })
  assert.equal(listed.status, 200)
  assert.equal(listed.body.pagination.total, 1)
  assert.equal(listed.body.data[0].internship.title, internshipInput.title)

  const updated = await request(app)
    .patch(`/api/applications/${created.body.data._id}/status`)
    .send({ status: 'Shortlisted' })
  assert.equal(updated.status, 200)
  assert.equal(updated.body.data.status, 'Shortlisted')

  const detail = await request(app).get(`/api/applications/${created.body.data._id}`)
  assert.equal(detail.status, 200)

  const stats = await request(app).get('/api/dashboard/stats')
  assert.equal(stats.status, 200)
  assert.equal(stats.body.data.totalInternships, 1)
  assert.equal(stats.body.data.totalApplications, 1)
  assert.equal(stats.body.data.applicationStatuses.Shortlisted, 1)

  const blockedDelete = await request(app).delete(`/api/internships/${internship.id}`)
  assert.equal(blockedDelete.status, 409)
})

test('seeding is idempotent and loads the eight shared frontend listings', async () => {
  const firstCount = await seedInternships()
  const secondCount = await seedInternships()
  assert.equal(firstCount, 8)
  assert.equal(secondCount, 8)
  assert.equal(await Internship.countDocuments(), 8)

  const listingResponse = await request(app).get('/api/internships')
  assert.equal(listingResponse.status, 200)
  assert.equal(listingResponse.body.pagination.total, 8)
})

test('application validation and unknown routes return controlled errors', async () => {
  const invalidApplication = await request(app)
    .post('/api/applications')
    .send({ internship: 'bad-id', studentEmail: 'not-an-email' })
  assert.equal(invalidApplication.status, 400)

  const notFound = await request(app).get('/api/not-a-route')
  assert.equal(notFound.status, 404)
  assert.equal(notFound.body.message, 'Route not found: GET /api/not-a-route')
})
