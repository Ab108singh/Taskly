import { useState, useEffect } from 'react'
import './App.css'
import TodoItem from './components/TodoItem'
import AddTask from './components/AddTask'

const TABS = [
  { id: 'imp',    label: '🔥 Important',  emoji: '🔥' },
  { id: 'justdo', label: '📋 Just Do',    emoji: '📋' },
]

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')
  const [activeTab, setActiveTab] = useState('imp')
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks')
    return saved ? JSON.parse(saved) : [
      { id: 1, text: 'Finish project report', type: 'imp',    done: false, createdAt: new Date(Date.now() - 5*60000).toISOString() },
      { id: 2, text: 'Buy groceries',          type: 'justdo', done: false, createdAt: new Date(Date.now() - 20*60000).toISOString() },
      { id: 3, text: 'Call the doctor',        type: 'imp',    done: false, createdAt: new Date(Date.now() - 60*60000).toISOString() },
      { id: 4, text: 'Clean the desk',         type: 'justdo', done: true,  createdAt: new Date(Date.now() - 2*3600000).toISOString() },
    ]
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  /* Adding a task auto-uses the current active tab's type */
  const addTask = (text) => {
    setTasks(prev => [...prev, { id: Date.now(), text, type: activeTab, done: false, createdAt: new Date().toISOString() }])
  }

  const toggleDone = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  const updateProgress = (id, value) => {
    setTasks(prev => prev.map(t =>
      t.id === id ? { ...t, progress: value, done: value === 100 } : t
    ))
  }

  const clearCompleted = () => {
    setTasks(prev => prev.filter(t => !(t.done && t.type === activeTab)))
  }

  const visibleTasks   = tasks.filter(t => t.type === activeTab)
  const pendingCount   = visibleTasks.filter(t => !t.done).length
  const completedCount = visibleTasks.filter(t => t.done).length

  const impTotal    = tasks.filter(t => t.type === 'imp').length
  const justDoTotal = tasks.filter(t => t.type === 'justdo').length

  const formatTimestamp = (isoString) => {
    if (!isoString) return ''
    const date = new Date(isoString)
    const now = new Date()
    const isToday =
      date.getDate() === now.getDate() &&
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear()
    const yesterday = new Date(now)
    yesterday.setDate(now.getDate() - 1)
    const isYesterday =
      date.getDate() === yesterday.getDate() &&
      date.getMonth() === yesterday.getMonth() &&
      date.getFullYear() === yesterday.getFullYear()
    const timeStr = date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })
    if (isToday) return timeStr
    if (isYesterday) return `Yesterday, ${timeStr}`
    return `${date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}, ${timeStr}`
  }

  return (
    <div className="app-wrapper">
      <div className="app-container">

        {/* Header */}
        <header className="app-header">
          <div className="header-left">
            <div className="logo">
              <span className="logo-icon">✓</span>
              <h1>Taskly</h1>
            </div>
            <p className="subtitle">Stay organized, stay focused</p>
          </div>
          <button
            className="theme-toggle"
            onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}
            aria-label="Toggle theme"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </header>

        {/* Main Tabs */}
        <div className="main-tabs">
          {TABS.map(tab => {
            const total = tab.id === 'imp' ? impTotal : justDoTotal
            return (
              <button
                key={tab.id}
                className={`main-tab tab-${tab.id} ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="tab-emoji">{tab.emoji}</span>
                <span className="tab-label">{tab.id === 'imp' ? 'Important' : 'Just Do'}</span>
                <span className="tab-count">{total}</span>
              </button>
            )
          })}
        </div>

        {/* Active Section Header */}
        <div className={`section-header type-${activeTab}`}>
          <div className="section-info">
            <span className="section-title">
              {activeTab === 'imp' ? '🔥 Important Tasks' : '📋 Just Do Tasks'}
            </span>
            <span className="section-desc">
              {activeTab === 'imp'
                ? 'High priority — needs attention'
                : 'Quick wins — get them done'}
            </span>
          </div>
          <div className="section-stats">
            <span className="stat-pill pending">{pendingCount} pending</span>
            {completedCount > 0 && (
              <span className="stat-pill done">{completedCount} done</span>
            )}
          </div>
        </div>

        {/* Add Task */}
        <AddTask onAdd={addTask} type={activeTab} />

        {/* Task List */}
        <div className="task-list">
          {visibleTasks.length === 0 ? (
            <div className="empty-state">
              <span>{activeTab === 'imp' ? '🔥' : '📋'}</span>
              <p>No {activeTab === 'imp' ? 'important' : 'just-do'} tasks yet</p>
              <p className="empty-hint">Add one above ↑</p>
            </div>
          ) : (
            visibleTasks.map(task => (
              <div key={task.id} className="task-wrapper">
                <TodoItem
                  task={task}
                  onToggle={toggleDone}
                  onDelete={deleteTask}
                  onProgress={updateProgress}
                />
                <div className="task-timestamp">{formatTimestamp(task.createdAt)}</div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {completedCount > 0 && (
          <div className="footer">
            <span className="remaining">{pendingCount} task{pendingCount !== 1 ? 's' : ''} remaining</span>
            <button className="clear-btn" onClick={clearCompleted}>
              Clear Completed
            </button>
          </div>
        )}

      </div>
    </div>
  )
}

export default App
