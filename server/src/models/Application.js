import mongoose from 'mongoose'

const applicationSchema = new mongoose.Schema(
  {
    internship: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Internship',
      required: true,
      index: true,
    },
    studentName: { type: String, required: true, trim: true, maxlength: 120 },
    studentEmail: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    resumeUrl: { type: String, required: true, trim: true, maxlength: 2048 },
    coverLetter: { type: String, trim: true, maxlength: 5000, default: '' },
    status: {
      type: String,
      enum: ['Pending', 'Reviewed', 'Shortlisted', 'Rejected'],
      default: 'Pending',
      required: true,
    },
  },
  { timestamps: true },
)

applicationSchema.index({ internship: 1, studentEmail: 1 }, { unique: true })
applicationSchema.index({ status: 1, createdAt: -1 })

const Application = mongoose.model('Application', applicationSchema)

export default Application
