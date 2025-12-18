import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import crypto from 'crypto'

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String },
  googleId: { type: String },
  isVerified: { type: Boolean, default: false },
  verificationToken: { type: String },
  verificationExpires: { type: Date },
  resetPasswordToken: { type: String },
  resetPasswordExpires: { type: Date }
}, { timestamps: true })

userSchema.pre('save', async function(next) {
  if (!this.isModified('password') || !this.password) return next()
  this.password = await bcrypt.hash(this.password, 10)
  next()
})

userSchema.methods.comparePassword = function(password) {
  if (!this.password) return false
  return bcrypt.compare(password, this.password)
}

userSchema.methods.generateVerificationToken = function() {
  this.verificationToken = crypto.randomBytes(32).toString('hex')
  this.verificationExpires = Date.now() + 24 * 60 * 60 * 1000
  return this.verificationToken
}

userSchema.methods.generateResetToken = function() {
  this.resetPasswordToken = crypto.randomBytes(32).toString('hex')
  this.resetPasswordExpires = Date.now() + 60 * 60 * 1000 // 1 hour
  return this.resetPasswordToken
}

export default mongoose.model('User', userSchema)
