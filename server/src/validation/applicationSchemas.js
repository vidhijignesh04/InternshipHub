import { z } from 'zod'
import { idParamsSchema, paginationSchema } from './commonSchemas.js'

export const applicationBodySchema = z.object({
  internship: z.string().regex(/^[a-f\d]{24}$/i, 'Must be a valid internship ID.'),
  studentName: z.string().trim().min(2).max(120),
  studentEmail: z.string().trim().email().max(254).transform((email) => email.toLowerCase()),
  resumeUrl: z.string().trim().url().max(2048),
  coverLetter: z.string().trim().max(5000).optional().default(''),
})

export const applicationParamsSchema = idParamsSchema

export const applicationQuerySchema = paginationSchema.extend({
  internship: z.string().regex(/^[a-f\d]{24}$/i).optional(),
  status: z.enum(['Pending', 'Reviewed', 'Shortlisted', 'Rejected']).optional(),
})

export const applicationStatusBodySchema = z.object({
  status: z.enum(['Pending', 'Reviewed', 'Shortlisted', 'Rejected']),
})
