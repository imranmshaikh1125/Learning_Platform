import mongoose from 'mongoose'

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['student', 'admin'], default: 'student' },
    whatsapp: { type: String, default: '' },
    progress: {
      html: { type: [String], default: [] },
      css: { type: [String], default: [] },
      jsOpened: { type: Boolean, default: false },
    },
    certificateStatus: {
      type: String,
      enum: ['not_eligible', 'pending', 'approved', 'rejected'],
      default: 'not_eligible',
    },
  },
  { timestamps: true }
)

export default mongoose.model('User', userSchema)