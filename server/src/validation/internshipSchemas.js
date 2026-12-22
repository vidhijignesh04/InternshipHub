import { z } from 'zod'
import { idParamsSchema, paginationSchema } from './commonSchemas.js'

const text = (max = 2000) => z.string().trim().min(1).max(max)

export const internshipBodySchema = z.object({
  title: text(160),
  company: text(160),
  category: text(100),
  location: text(160),
  internshipType: z.enum(['Full-time', 'Part-time']),
  workMode: z.enum(['Remote', 'Hybrid', 'On-site']),
  duration: text(80),
  stipend: z.coerce.number().min(0).max(10000000),
  description: text(5000),
  responsibilities: z.array(text(1000)).min(1).max(20),
  requirements: z.array(text(1000)).min(1).max(20),
  skills: z.array(text(80)).min(1).max(30),
  deadline: z.coerce.date(),
})

export const internshipUpdateBodySchema = internshipBodySchema.partial().refine(
  (value) => Object.keys(value).length > 0,
  'At least one field must be provided.',
)

export const internshipParamsSchema = idParamsSchema

export const internshipQuerySchema = paginationSchema.extend({
  keyword: z.string().trim().max(120).optional(),
  location: z.string().trim().max(160).optional(),
  category: z.string().trim().max(100).optional(),
  internshipType: z.enum(['Full-time', 'Part-time']).optional(),
  workMode: z.enum(['Remote', 'Hybrid', 'On-site']).optional(),
  minStipend: z.coerce.number().min(0).optional(),
  maxStipend: z.coerce.number().min(0).optional(),
}).refine(
  ({ minStipend, maxStipend }) => minStipend === undefined || maxStipend === undefined || minStipend <= maxStipend,
  { path: ['maxStipend'], message: 'Maximum stipend must be greater than or equal to minimum stipend.' },
)
