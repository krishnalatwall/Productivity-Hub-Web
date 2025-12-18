import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [mode, setMode] = useState('login') // login, register, forgot
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const { login, register, googleLogin } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')
    try {
      if (mode === 'register') {
        await register(name, email, password)
      } else if (mode === 'login') {
        await login(email, password)
      } else if (mode === 'forgot') {
        const res = await fetch('/api/auth/forgot-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email })
        })
        const data = await res.json()
        setMessage(data.message)
      }
    } catch (err) {
      setError(err.message)
    }
  }

  const handleGoogleLogin = () => {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID
    if (!clientId) {
      setError('Google login not configured')
      return
    }
    
    const redirectUri = encodeURIComponent(window.location.origin + '/auth/google/callback')
    const scope = encodeURIComponent('email profile')
    const url = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=token&scope=${scope}`
    window.location.href = url
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#faf9f7] via-white to-[#f5f3ef] flex items-center justify-center p-4">
      <div className="card-3d w-full max-w-md bg-white border border-[var(--color-notion-border)] rounded-2xl p-8 shadow-xl">
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[var(--color-notion-accent)] to-[var(--color-notion-purple)] flex items-center justify-center text-white text-2xl shadow-lg">
            📋
          </div>
          <h1 className="text-2xl font-bold text-[var(--color-notion-text)]">Tracker</h1>
          <p className="text-[var(--color-notion-text-light)] text-sm mt-1">
            {mode === 'register' ? 'Create your workspace' : mode === 'forgot' ? 'Reset your password' : 'Welcome back'}
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-[var(--color-notion-red)] text-[var(--color-notion-red)] rounded-lg px-4 py-3 mb-6 text-sm">
            {error}
          </div>
        )}

        {message && (
          <div className="bg-green-50 border border-[var(--color-notion-green)] text-[var(--color-notion-green)] rounded-lg px-4 py-3 mb-6 text-sm">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-medium text-[var(--color-notion-text-light)] mb-1.5">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[var(--color-notion-sidebar)] border border-[var(--color-notion-border)] rounded-lg px-4 py-2.5 text-[var(--color-notion-text)] focus:outline-none focus:border-[var(--color-notion-accent)] focus:ring-2 focus:ring-[var(--color-notion-accent)]/20 transition-all"
                required
              />
            </div>
          )}
          <div>
            <label className="block text-xs font-medium text-[var(--color-notion-text-light)] mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[var(--color-notion-sidebar)] border border-[var(--color-notion-border)] rounded-lg px-4 py-2.5 text-[var(--color-notion-text)] focus:outline-none focus:border-[var(--color-notion-accent)] focus:ring-2 focus:ring-[var(--color-notion-accent)]/20 transition-all"
              required
            />
          </div>
          {mode !== 'forgot' && (
            <div>
              <label className="block text-xs font-medium text-[var(--color-notion-text-light)] mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[var(--color-notion-sidebar)] border border-[var(--color-notion-border)] rounded-lg px-4 py-2.5 text-[var(--color-notion-text)] focus:outline-none focus:border-[var(--color-notion-accent)] focus:ring-2 focus:ring-[var(--color-notion-accent)]/20 transition-all"
                required
              />
            </div>
          )}
          
          {mode === 'login' && (
            <div className="text-right">
              <button
                type="button"
                onClick={() => setMode('forgot')}
                className="text-xs text-[var(--color-notion-accent)] hover:underline"
              >
                Forgot password?
              </button>
            </div>
          )}

          <button
            type="submit"
            className="fab w-full py-3 bg-[var(--color-notion-accent)] text-white font-medium rounded-lg transition-all"
          >
            {mode === 'register' ? 'Create workspace' : mode === 'forgot' ? 'Send reset link' : 'Continue'}
          </button>
        </form>

        {mode !== 'forgot' && (
          <>
            <div className="my-6 flex items-center gap-4">
              <div className="flex-1 h-px bg-[var(--color-notion-border)]"></div>
              <span className="text-xs text-[var(--color-notion-text-light)]">or</span>
              <div className="flex-1 h-px bg-[var(--color-notion-border)]"></div>
            </div>

            <button
              onClick={handleGoogleLogin}
              className="w-full py-3 border border-[var(--color-notion-border)] rounded-lg font-medium text-[var(--color-notion-text)] hover:bg-[var(--color-notion-hover)] transition-all flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </button>
          </>
        )}

        <div className="mt-6 text-center">
          <p className="text-[var(--color-notion-text-light)] text-sm">
            {mode === 'login' && (
              <>
                Don't have an account?{' '}
                <button onClick={() => setMode('register')} className="text-[var(--color-notion-accent)] hover:underline font-medium">
                  Sign up
                </button>
              </>
            )}
            {mode === 'register' && (
              <>
                Already have an account?{' '}
                <button onClick={() => setMode('login')} className="text-[var(--color-notion-accent)] hover:underline font-medium">
                  Sign in
                </button>
              </>
            )}
            {mode === 'forgot' && (
              <button onClick={() => setMode('login')} className="text-[var(--color-notion-accent)] hover:underline font-medium">
                Back to login
              </button>
            )}
          </p>
        </div>
      </div>
    </div>
  )
}
