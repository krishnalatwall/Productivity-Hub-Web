import { Router } from 'express'
import jwt from 'jsonwebtoken'
import { OAuth2Client } from 'google-auth-library'
import User from '../models/User.js'
import { auth } from '../middleware/auth.js'
import { sendVerificationEmail, sendResetPasswordEmail } from '../utils/email.js'

const router = Router()
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID)

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' })

router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body
    const exists = await User.findOne({ email })
    if (exists) return res.status(400).json({ message: 'Email already registered' })
    
    const user = new User({ name, email, password })
    const verificationToken = user.generateVerificationToken()
    await user.save()
    
    try {
      await sendVerificationEmail(email, verificationToken)
    } catch (emailErr) {
      console.log('Email sending failed:', emailErr.message)
    }
    
    const token = generateToken(user._id)
    res.status(201).json({ 
      token, 
      user: { id: user._id, name: user.name, email: user.email, isVerified: user.isVerified },
      message: 'Account created! Check your email to verify.'
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email })
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }
    const token = generateToken(user._id)
    res.json({ 
      token, 
      user: { id: user._id, name: user.name, email: user.email, isVerified: user.isVerified }
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Google Sign-In
router.post('/google', async (req, res) => {
  try {
    const { credential } = req.body
    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID
    })
    const payload = ticket.getPayload()
    const { sub: googleId, email, name, email_verified } = payload
    
    let user = await User.findOne({ $or: [{ googleId }, { email }] })
    
    if (!user) {
      user = await User.create({
        name,
        email,
        googleId,
        isVerified: email_verified
      })
    } else if (!user.googleId) {
      user.googleId = googleId
      user.isVerified = true
      await user.save()
    }
    
    const token = generateToken(user._id)
    res.json({ 
      token, 
      user: { id: user._id, name: user.name, email: user.email, isVerified: user.isVerified }
    })
  } catch (err) {
    res.status(401).json({ message: 'Google authentication failed' })
  }
})

// Forgot Password
router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body
    const user = await User.findOne({ email })
    
    if (!user) {
      return res.json({ message: 'If that email exists, a reset link has been sent.' })
    }
    
    const resetToken = user.generateResetToken()
    await user.save()
    
    await sendResetPasswordEmail(email, resetToken)
    res.json({ message: 'If that email exists, a reset link has been sent.' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Reset Password
router.post('/reset-password/:token', async (req, res) => {
  try {
    const { password } = req.body
    const user = await User.findOne({
      resetPasswordToken: req.params.token,
      resetPasswordExpires: { $gt: Date.now() }
    })
    
    if (!user) {
      return res.status(400).json({ message: 'Invalid or expired reset link' })
    }
    
    user.password = password
    user.resetPasswordToken = undefined
    user.resetPasswordExpires = undefined
    await user.save()
    
    res.json({ message: 'Password reset successfully!' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.get('/verify/:token', async (req, res) => {
  try {
    const user = await User.findOne({
      verificationToken: req.params.token,
      verificationExpires: { $gt: Date.now() }
    })
    
    if (!user) {
      return res.status(400).json({ message: 'Invalid or expired verification link' })
    }
    
    user.isVerified = true
    user.verificationToken = undefined
    user.verificationExpires = undefined
    await user.save()
    
    res.json({ message: 'Email verified successfully!' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password')
    res.json({ user: { id: user._id, name: user.name, email: user.email, isVerified: user.isVerified } })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

export default router
