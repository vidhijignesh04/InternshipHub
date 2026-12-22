import { Router } from 'express'
import {
  createApplication,
  getApplication,
  listApplications,
  updateApplicationStatus,
} from '../controllers/applicationController.js'
import asyncHandler from '../middleware/asyncHandler.js'
import validateRequest from '../middleware/validateRequest.js'
import {
  applicationBodySchema,
  applicationParamsSchema,
  applicationQuerySchema,
  applicationStatusBodySchema,
} from '../validation/applicationSchemas.js'

const router = Router()

router.post('/', validateRequest({ body: applicationBodySchema }), asyncHandler(createApplication))
router.get('/', validateRequest({ query: applicationQuerySchema }), asyncHandler(listApplications))
router.get(
  '/:id',
  validateRequest({ params: applicationParamsSchema }),
  asyncHandler(getApplication),
)
router.patch(
  '/:id/status',
  validateRequest({ params: applicationParamsSchema, body: applicationStatusBodySchema }),
  asyncHandler(updateApplicationStatus),
)

export default router
