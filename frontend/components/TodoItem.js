'use client'

import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import { updateTodo, deleteTodo } from '@/lib/api'

export default function TodoItem({ todo, onUpdate, onDelete }) {
  const [loading, setLoading] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const documentId = todo.documentId
  const numId = todo.id
  const title = todo.title ?? todo.attributes?.title ?? ''
  const isCompleted = todo.isCompleted ?? todo.attributes?.isCompleted ?? false

  const handleToggle = async () => {
    if (loading) return
    setLoading(true)
    try {
      const res = await updateTodo(documentId, { isCompleted: !isCompleted })
      onUpdate(numId, res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (deleting) return
    setDeleting(true)
    try {
      await deleteTodo(documentId)
      onDelete(numId)
    } catch (err) {
      console.error(err)
      setDeleting(false)
    }
  }

  return (
    <div className="todo-item">
      <button onClick={handleToggle} disabled={loading}
        style={{ appearance:'none', width:'20px', height:'20px', border:'2px solid #0f0e0c', background: isCompleted ? '#0f0e0c' : 'transparent', cursor:'pointer', flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center' }}>
        {isCompleted && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path d="M1 4L4 7L9 1" stroke="#f5f0e8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>
      <div className="flex-1 min-w-0">
        <span className={`text-sm transition-all duration-200 ${isCompleted ? 'text-muted line-through' : 'text-ink'}`}>
          {title}
        </span>
      </div>
      <span className={`hidden sm:inline-flex text-xs px-2 py-1 flex-shrink-0 ${isCompleted ? 'bg-ink/10 text-muted' : 'bg-amber-100 text-amber-800'}`}>
        {isCompleted ? 'Done' : 'Pending'}
      </span>
      <button onClick={handleDelete} disabled={deleting}
        style={{ flexShrink:0, background:'none', border:'none', cursor:'pointer', padding:'4px', color:'#6b6456' }}
        onMouseEnter={e => e.currentTarget.style.color='#dc2626'}
        onMouseLeave={e => e.currentTarget.style.color='#6b6456'}>
        <Trash2 size={15} />
      </button>
    </div>
  )
}
