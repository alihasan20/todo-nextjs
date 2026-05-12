'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { signIn, saveAuth } from '@/lib/api'
import { useAuth } from '@/components/AuthContext'

export default function SignInPage() {
  const router = useRouter()
  const { login } = useAuth()

  const [form, setForm] = useState({ identifier: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.identifier || !form.password) {
      setError('Please fill in all fields.')
      return
    }

    setLoading(true)
    setError('')

    try {
      const data = await signIn(form)
      saveAuth(data.jwt, data.user)
      login(data.user)
      router.push('/dashboard')
    } catch (err) {
      setError(err.message || 'Invalid credentials. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-ink text-cream flex-col justify-between p-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute border border-cream"
              style={{
                width: `${(i + 1) * 120}px`,
                height: `${(i + 1) * 120}px`,
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                borderRadius: '50%',
              }}
            />
          ))}
        </div>
        <div className="relative">
          <div className="text-xs tracking-[0.3em] uppercase text-cream/40 mb-2">TaskFlow</div>
        </div>
        <div className="relative">
          <h1 className="font-display text-5xl leading-tight mb-6">
            Every great<br />day starts<br />with a list.
          </h1>
          <p className="text-cream/50 font-body font-light leading-relaxed max-w-xs">
            Capture your tasks, clear your mind. A focused workspace for focused people.
          </p>
        </div>
        <div className="relative text-cream/25 text-xs font-body">
          © 2025 TaskFlow
        </div>
      </div>

      {/* Right auth panel */}
      <div className="flex-1 flex items-center justify-center p-8 page-enter">
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <div className="lg:hidden text-xs tracking-[0.3em] uppercase text-muted mb-10">
            TaskFlow
          </div>

          <div className="mb-10">
            <h2 className="font-display text-3xl text-ink mb-2">Welcome back</h2>
            <p className="text-muted font-body text-sm">Sign in to continue to your workspace</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <label className="block text-xs tracking-[0.2em] uppercase text-muted mb-3">
                Email or Username
              </label>
              <input
                type="text"
                name="identifier"
                value={form.identifier}
                onChange={handleChange}
                placeholder="you@example.com"
                className="input-field"
                autoComplete="username"
              />
            </div>

            <div>
              <label className="block text-xs tracking-[0.2em] uppercase text-muted mb-3">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="input-field"
                autoComplete="current-password"
              />
            </div>

            {error && (
              <div className="text-sm text-red-700 bg-red-50 border border-red-200 px-4 py-3 animate-fade-in">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-3"
            >
              {loading ? (
                <>
                  <span className="spinner" />
                  Signing in…
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-muted text-sm">
            Don't have an account?{' '}
            <Link href="/signup" className="text-ink underline underline-offset-4 hover:text-amber-700 transition-colors">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
