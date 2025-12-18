import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
})

export const sendVerificationEmail = async (email, token) => {
  const verifyUrl = `${process.env.CLIENT_URL || 'http://localhost:5173'}/verify/${token}`
  
  await transporter.sendMail({
    from: `"Tracker" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: 'Verify your Tracker account',
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 500px; margin: 0 auto; padding: 40px 20px;">
        <h1 style="color: #37352f; font-size: 24px; margin-bottom: 20px;">Welcome to Tracker!</h1>
        <p style="color: #787774; font-size: 16px; line-height: 1.5;">
          Please verify your email address by clicking the button below:
        </p>
        <a href="${verifyUrl}" style="display: inline-block; margin: 24px 0; padding: 12px 24px; background: #2eaadc; color: white; text-decoration: none; border-radius: 6px; font-weight: 500;">
          Verify Email
        </a>
        <p style="color: #787774; font-size: 14px;">
          This link expires in 24 hours.
        </p>
      </div>
    `
  })
}

export const sendResetPasswordEmail = async (email, token) => {
  const resetUrl = `${process.env.CLIENT_URL || 'http://localhost:5173'}/reset-password/${token}`
  
  await transporter.sendMail({
    from: `"Tracker" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: 'Reset your Tracker password',
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 500px; margin: 0 auto; padding: 40px 20px;">
        <h1 style="color: #37352f; font-size: 24px; margin-bottom: 20px;">Reset Password</h1>
        <p style="color: #787774; font-size: 16px; line-height: 1.5;">
          You requested to reset your password. Click the button below:
        </p>
        <a href="${resetUrl}" style="display: inline-block; margin: 24px 0; padding: 12px 24px; background: #2eaadc; color: white; text-decoration: none; border-radius: 6px; font-weight: 500;">
          Reset Password
        </a>
        <p style="color: #787774; font-size: 14px;">
          This link expires in 1 hour. If you didn't request this, ignore this email.
        </p>
      </div>
    `
  })
}
