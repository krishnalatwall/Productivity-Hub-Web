import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

export default function ResetPassword() {
  const { token } = useParams()
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    
    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }
    
    try {
      const res = await fetch(`/api/auth/reset-password/${token}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      })
      const data = await res.json()
      
      if (!res.ok) throw new Error(data.message)
      
      setSuccess(true)
      setTimeout(() => navigate('/'), 2000)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#faf9f7] via-white to-[#f5f3ef] flex items-center justify-center p-4">
      <div className="card-3d w-full max-w-md bg-white border border-[var(--color-notion-border)] rounded-2xl p-8 shadow-xl">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-[var(--color-notion-text)]">Reset Password</h1>
          <p className="text-[var(--color-notion-text-light)] text-sm mt-1">Enter your new password</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-[var(--color-notion-red)] text-[var(--color-notion-red)] rounded-lg px-4 py-3 mb-6 text-sm">
            {error}
          </div>
        )}

        {success ? (
          <div className="bg-green-50 border border-[var(--color-notion-green)] text-[var(--color-notion-green)] rounded-lg px-4 py-3 text-sm text-center">
            Password reset successfully! Redirecting...
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[var(--color-notion-text-light)] mb-1.5">New Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[var(--color-notion-sidebar)] border border-[var(--color-notion-border)] rounded-lg px-4 py-2.5 text-[var(--color-notion-text)] focus:outline-none focus:border-[var(--color-notion-accent)]"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--color-notion-text-light)] mb-1.5">Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-[var(--color-notion-sidebar)] border border-[var(--color-notion-border)] rounded-lg px-4 py-2.5 text-[var(--color-notion-text)] focus:outline-none focus:border-[var(--color-notion-accent)]"
                required
              />
            </div>
            <button
              type="submit"
              className="fab w-full py-3 bg-[var(--color-notion-accent)] text-white font-medium rounded-lg"
            >
              Reset Password
            </button>
          </form>
        )}
      </div>
    </div>
  )
}


