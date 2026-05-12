'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { signUp, signIn, saveAuth } from '@/lib/api'
import { useAuth } from '@/components/AuthContext'

export default function SignUpPage() {
  const router = useRouter()
  const { login } = useAuth()

  const [form, setForm] = useState({ username: '', email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
    setApiError('')
  }

  const validate = () => {
    const newErrors = {}
    if (!form.username.trim()) newErrors.username = 'Username is required'
    if (!form.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = 'Enter a valid email address'
    if (!form.password) newErrors.password = 'Password is required'
    else if (form.password.length < 6)
      newErrors.password = 'Password must be at least 6 characters'
    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setLoading(true)
    setApiError('')

    try {
      await signUp(form)
      // Auto sign in after registration
      const data = await signIn({ identifier: form.email, password: form.password })
      saveAuth(data.jwt, data.user)
      login(data.user)
      router.push('/dashboard')
    } catch (err) {
      setApiError(err.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-ink text-cream flex-col justify-between p-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute border border-cream"
              style={{
                width: `${(i + 1) * 150}px`,
                height: `${(i + 1) * 80}px`,
                top: '50%',
                left: '30%',
                transform: 'translate(-50%, -50%) rotate(15deg)',
              }}
            />
          ))}
        </div>
        <div className="relative">
          <div className="text-xs tracking-[0.3em] uppercase text-cream/40 mb-2">TaskFlow</div>
        </div>
        <div className="relative">
          <h1 className="font-display text-5xl leading-tight mb-6">
            Start fresh.<br />Stay focused.<br />Get it done.
          </h1>
          <p className="text-cream/50 font-body font-light leading-relaxed max-w-xs">
            Join thousands who've traded chaos for clarity. Your task list is waiting.
          </p>
        </div>
        <div className="relative text-cream/25 text-xs font-body">
          © 2025 TaskFlow
        </div>
      </div>

      {/* Right auth panel */}
      <div className="flex-1 flex items-center justify-center p-8 page-enter">
        <div className="w-full max-w-sm">
          <div className="lg:hidden text-xs tracking-[0.3em] uppercase text-muted mb-10">
            TaskFlow
          </div>

          <div className="mb-10">
            <h2 className="font-display text-3xl text-ink mb-2">Create account</h2>
            <p className="text-muted font-body text-sm">Set up your personal workspace</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-7">
            <div>
              <label className="block text-xs tracking-[0.2em] uppercase text-muted mb-3">
                Username
              </label>
              <input
                type="text"
                name="username"
                value={form.username}
                onChange={handleChange}
                placeholder="johndoe"
                className="input-field"
                autoComplete="username"
              />
              {errors.username && (
                <p className="mt-2 text-xs text-red-600">{errors.username}</p>
              )}
            </div>

            <div>
              <label className="block text-xs tracking-[0.2em] uppercase text-muted mb-3">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="input-field"
                autoComplete="email"
              />
              {errors.email && (
                <p className="mt-2 text-xs text-red-600">{errors.email}</p>
              )}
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
                placeholder="Min. 6 characters"
                className="input-field"
                autoComplete="new-password"
              />
              {errors.password && (
                <p className="mt-2 text-xs text-red-600">{errors.password}</p>
              )}
            </div>

            {apiError && (
              <div className="text-sm text-red-700 bg-red-50 border border-red-200 px-4 py-3 animate-fade-in">
                {apiError}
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
                  Creating account…
                </>
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-muted text-sm">
            Already have an account?{' '}
            <Link href="/signin" className="text-ink underline underline-offset-4 hover:text-amber-700 transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
