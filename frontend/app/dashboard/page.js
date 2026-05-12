'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { LogOut, CheckCircle, Circle, ListChecks } from 'lucide-react'
import { useAuth } from '@/components/AuthContext'
import { getTodos } from '@/lib/api'
import AddTodo from '@/components/AddTodo'
import TodoItem from '@/components/TodoItem'

export default function DashboardPage() {
  const { user, logout } = useAuth()
  const router = useRouter()

  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [error, setError] = useState('')

  const fetchTodos = useCallback(async () => {
    if (!user) return
    try {
      const res = await getTodos(user.id)
      setTodos(res.data || [])
    } catch (err) {
      setError('Failed to load tasks. Please refresh.')
    } finally {
      setLoading(false)
    }
  }, [user])

  useEffect(() => { fetchTodos() }, [fetchTodos])

  const handleLogout = () => { logout(); router.push('/signin') }

  const handleAdd = (newTodo) => { setTodos((prev) => [newTodo, ...prev]) }

  const handleUpdate = (id, updatedTodo) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, ...updatedTodo, id } : t)))
  }

  const handleDelete = (id) => { setTodos((prev) => prev.filter((t) => t.id !== id)) }

  const isCompleted = (todo) => todo.isCompleted ?? todo.attributes?.isCompleted ?? false
  const getTitle = (todo) => todo.title ?? todo.attributes?.title ?? ''

  const filteredTodos = todos.filter((t) => {
    if (filter === 'pending') return !isCompleted(t)
    if (filter === 'completed') return isCompleted(t)
    return true
  })

  const completedCount = todos.filter((t) => isCompleted(t)).length
  const pendingCount = todos.filter((t) => !isCompleted(t)).length

  const greeting = () => {
    const h = new Date().getHours()
    if (h < 12) return 'Good morning'
    if (h < 17) return 'Good afternoon'
    return 'Good evening'
  }

  return (
    <div className="min-h-screen page-enter">
      <header className="border-b border-ink/10 bg-cream/90 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-xs tracking-[0.3em] uppercase text-muted font-body">TaskFlow</div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted hidden sm:block">{user?.username}</span>
            <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors">
              <LogOut size={15} />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-12">
        <div className="mb-10">
          <p className="text-muted text-sm mb-1">{greeting()},</p>
          <h1 className="font-display text-4xl text-ink capitalize">{user?.username}</h1>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-10">
          <div className="border border-ink/10 p-4 bg-white/60">
            <div className="flex items-center gap-2 text-muted mb-1">
              <ListChecks size={14} />
              <span className="text-xs uppercase tracking-wider">Total</span>
            </div>
            <div className="font-display text-2xl text-ink">{todos.length}</div>
          </div>
          <div className="border border-ink/10 p-4 bg-white/60">
            <div className="flex items-center gap-2 text-amber-700 mb-1">
              <Circle size={14} />
              <span className="text-xs uppercase tracking-wider">Pending</span>
            </div>
            <div className="font-display text-2xl text-ink">{pendingCount}</div>
          </div>
          <div className="border border-ink/10 p-4 bg-white/60">
            <div className="flex items-center gap-2 text-green-700 mb-1">
              <CheckCircle size={14} />
              <span className="text-xs uppercase tracking-wider">Done</span>
            </div>
            <div className="font-display text-2xl text-ink">{completedCount}</div>
          </div>
        </div>

        {user && <AddTodo userId={user.id} onAdd={handleAdd} />}

        <div className="flex gap-0 mb-6 border-b border-ink/10">
          {['all', 'pending', 'completed'].map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 text-xs uppercase tracking-wider capitalize transition-all border-b-2 -mb-px ${filter === f ? 'border-ink text-ink font-medium' : 'border-transparent text-muted hover:text-ink'}`}>
              {f}
            </button>
          ))}
        </div>

        {error && <div className="text-sm text-red-700 bg-red-50 border border-red-200 px-4 py-3 mb-4">{error}</div>}

        {loading ? (
          <div className="flex flex-col gap-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-14 bg-ink/5 animate-pulse" style={{ animationDelay: `${i * 100}ms` }} />
            ))}
          </div>
        ) : filteredTodos.length === 0 ? (
          <div className="text-center py-16">
            <div className="font-display text-6xl text-ink/10 mb-4">{filter === 'completed' ? '✓' : '○'}</div>
            <p className="text-muted text-sm">
              {filter === 'all' ? 'No tasks yet. Add one above!' : filter === 'pending' ? 'No pending tasks. Great work!' : 'No completed tasks yet.'}
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {filteredTodos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} onUpdate={handleUpdate} onDelete={handleDelete} />
            ))}
          </div>
        )}

        {todos.length > 0 && (
          <div className="mt-10 pt-6 border-t border-ink/10">
            <div className="flex justify-between text-xs text-muted mb-2">
              <span>Progress</span>
              <span>{Math.round((completedCount / todos.length) * 100)}%</span>
            </div>
            <div className="h-1 bg-ink/10 overflow-hidden">
              <div className="h-full bg-ink transition-all duration-500" style={{ width: `${(completedCount / todos.length) * 100}%` }} />
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
