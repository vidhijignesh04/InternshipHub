import mongoose from 'mongoose'

const internshipSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: 180,
    },
    title: { type: String, required: true, trim: true, maxlength: 160 },
    company: { type: String, required: true, trim: true, maxlength: 160 },
    category: { type: String, required: true, trim: true, maxlength: 100 },
    location: { type: String, required: true, trim: true, maxlength: 160 },
    internshipType: { type: String, required: true, enum: ['Full-time', 'Part-time'] },
    workMode: { type: String, required: true, enum: ['Remote', 'Hybrid', 'On-site'] },
    duration: { type: String, required: true, trim: true, maxlength: 80 },
    stipend: { type: Number, required: true, min: 0, max: 10000000 },
    description: { type: String, required: true, trim: true, maxlength: 5000 },
    responsibilities: {
      type: [{ type: String, trim: true, maxlength: 1000 }],
      required: true,
      validate: [(items) => items.length > 0, 'At least one responsibility is required.'],
    },
    requirements: {
      type: [{ type: String, trim: true, maxlength: 1000 }],
      required: true,
      validate: [(items) => items.length > 0, 'At least one requirement is required.'],
    },
    skills: {
      type: [{ type: String, trim: true, maxlength: 80 }],
      required: true,
      validate: [(items) => items.length > 0, 'At least one skill is required.'],
    },
    deadline: { type: Date, required: true },
  },
  { timestamps: true },
)

internshipSchema.index({ title: 'text', company: 'text', category: 'text', skills: 'text' })
internshipSchema.index({ category: 1, internshipType: 1, workMode: 1, location: 1 })

const Internship = mongoose.model('Internship', internshipSchema)

export default Internship
