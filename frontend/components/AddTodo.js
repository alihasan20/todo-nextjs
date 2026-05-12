'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { createTodo } from '@/lib/api'

export default function AddTodo({ userId, onAdd }) {
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) {
      setError('Task cannot be empty')
      return
    }

    setLoading(true)
    setError('')

    try {
      const res = await createTodo({ title: trimmed, userId })
      onAdd(res.data)
      setTitle('')
    } catch (err) {
      setError('Failed to create task. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mb-8">
      <form onSubmit={handleSubmit} className="flex gap-0">
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
            setError('')
          }}
          placeholder="Add a new task…"
          className="flex-1 bg-white border border-ink/15 border-r-0 px-5 py-4 text-ink placeholder-muted/50 outline-none focus:border-ink transition-colors text-sm font-body"
          disabled={loading}
          maxLength={200}
        />
        <button
          type="submit"
          disabled={loading || !title.trim()}
          className="bg-ink text-cream px-5 py-4 hover:bg-amber-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2 text-sm font-medium"
        >
          {loading ? (
            <span className="spinner" />
          ) : (
            <Plus size={18} />
          )}
          <span className="hidden sm:inline">Add</span>
        </button>
      </form>
      {error && (
        <p className="mt-2 text-xs text-red-600 pl-1">{error}</p>
      )}
    </div>
  )
}
