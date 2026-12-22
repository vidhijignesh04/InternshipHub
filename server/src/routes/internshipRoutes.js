import { Router } from 'express'
import {
  createInternship,
  deleteInternship,
  getInternship,
  listInternships,
  updateInternship,
} from '../controllers/internshipController.js'
import asyncHandler from '../middleware/asyncHandler.js'
import validateRequest from '../middleware/validateRequest.js'
import {
  internshipBodySchema,
  internshipParamsSchema,
  internshipQuerySchema,
  internshipUpdateBodySchema,
} from '../validation/internshipSchemas.js'

const router = Router()

router.get('/', validateRequest({ query: internshipQuerySchema }), asyncHandler(listInternships))
router.post('/', validateRequest({ body: internshipBodySchema }), asyncHandler(createInternship))
router.get(
  '/:id',
  validateRequest({ params: internshipParamsSchema }),
  asyncHandler(getInternship),
)
router.put(
  '/:id',
  validateRequest({ params: internshipParamsSchema, body: internshipUpdateBodySchema }),
  asyncHandler(updateInternship),
)
router.delete(
  '/:id',
  validateRequest({ params: internshipParamsSchema }),
  asyncHandler(deleteInternship),
)

export default router
