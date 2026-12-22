import cors from 'cors'
import express from 'express'
import errorHandler from './middleware/errorHandler.js'
import notFound from './middleware/notFound.js'
import applicationRoutes from './routes/applicationRoutes.js'
import dashboardRoutes from './routes/dashboardRoutes.js'
import healthRoutes from './routes/healthRoutes.js'
import internshipRoutes from './routes/internshipRoutes.js'

const app = express()

app.disable('x-powered-by')
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
}))
app.use(express.json({ limit: '100kb' }))
app.use(express.urlencoded({ extended: false, limit: '100kb' }))

app.use('/api/health', healthRoutes)
app.use('/api/internships', internshipRoutes)
app.use('/api/applications', applicationRoutes)
app.use('/api/dashboard', dashboardRoutes)

app.use(notFound)
app.use(errorHandler)

export default app
