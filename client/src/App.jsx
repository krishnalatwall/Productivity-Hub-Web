import { useState, useEffect } from 'react'
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { notesApi, todosApi } from './utils/api'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Notes from './pages/Notes'
import Todos from './pages/Todos'
import Login from './pages/Login'
import ResetPassword from './pages/ResetPassword'

function AppContent() {
  const { user, loading, logout, googleLogin } = useAuth()
  const [activeTab, setActiveTab] = useState('dashboard')
  const [notes, setNotes] = useState([])
  const [todos, setTodos] = useState([])
  const [selectedNoteId, setSelectedNoteId] = useState(null)
  const navigate = useNavigate()
  const location = useLocation()

  // Handle Google OAuth callback
  useEffect(() => {
    if (location.hash && location.pathname === '/auth/google/callback') {
      const params = new URLSearchParams(location.hash.substring(1))
      const accessToken = params.get('access_token')
      if (accessToken) {
        // Exchange access token for user info and login
        handleGoogleCallback(accessToken)
      }
    }
  }, [location])

  const handleGoogleCallback = async (accessToken) => {
    try {
      const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
        headers: { Authorization: `Bearer ${accessToken}` }
      })
      const profile = await res.json()
      
      // Send to our backend
      const loginRes = await fetch('/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          credential: accessToken,
          profile 
        })
      })
      const data = await loginRes.json()
      if (loginRes.ok) {
        localStorage.setItem('token', data.token)
        window.location.href = '/'
      }
    } catch (err) {
      console.error('Google login failed:', err)
      navigate('/')
    }
  }

  useEffect(() => {
    if (user) {
      loadData()
    }
  }, [user])

  const loadData = async () => {
    const [notesData, todosData] = await Promise.all([
      notesApi.getAll(),
      todosApi.getAll()
    ])
    setNotes(Array.isArray(notesData) ? notesData : [])
    setTodos(Array.isArray(todosData) ? todosData : [])
    if (notesData?.length > 0) {
      setSelectedNoteId(notesData[0]._id)
    }
  }

  const handleCreateNote = async (note) => {
    const created = await notesApi.create(note)
    setNotes([created, ...notes])
    setSelectedNoteId(created._id)
    return created
  }

  const handleUpdateNote = async (id, note) => {
    const updated = await notesApi.update(id, note)
    setNotes(notes.map(n => n._id === id ? updated : n))
  }

  const handleDeleteNote = async (id) => {
    await notesApi.delete(id)
    const remaining = notes.filter(n => n._id !== id)
    setNotes(remaining)
    if (selectedNoteId === id) {
      setSelectedNoteId(remaining[0]?._id || null)
    }
  }

  const handleNewNote = async () => {
    const created = await notesApi.create({ title: 'Untitled', content: '' })
    setNotes([created, ...notes])
    setSelectedNoteId(created._id)
  }

  const handleCreateTodo = async (todo) => {
    const created = await todosApi.create(todo)
    setTodos([created, ...todos])
  }

  const handleUpdateTodo = async (id, updates) => {
    const updated = await todosApi.update(id, updates)
    setTodos(todos.map(t => t._id === id ? updated : t))
  }

  const handleDeleteTodo = async (id) => {
    await todosApi.delete(id)
    setTodos(todos.filter(t => t._id !== id))
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--color-notion-bg)] flex items-center justify-center">
        <div className="animate-pulse text-[var(--color-notion-text-light)]">Loading...</div>
      </div>
    )
  }

  return (
    <Routes>
      <Route path="/reset-password/:token" element={<ResetPassword />} />
      <Route path="/auth/google/callback" element={<div className="min-h-screen flex items-center justify-center">Signing in...</div>} />
      <Route path="*" element={
        !user ? <Login /> : (
          <div className="min-h-screen bg-[var(--color-notion-bg)]">
            <Sidebar 
              activeTab={activeTab} 
              setActiveTab={setActiveTab}
              notes={notes}
              selectedNoteId={selectedNoteId}
              onSelectNote={setSelectedNoteId}
              onNewNote={handleNewNote}
              user={user}
            />
            
            <main className="ml-60 transition-all duration-300">
              <div className="sticky top-0 z-10 bg-[var(--color-notion-bg)]/80 backdrop-blur-sm border-b border-[var(--color-notion-border)] px-8 py-3 flex justify-between items-center">
                <div className="text-sm text-[var(--color-notion-text-light)]">
                  {activeTab === 'dashboard' && '🏠 Dashboard'}
                  {activeTab === 'notes' && '📄 Notes'}
                  {activeTab === 'todos' && '☑️ Todos'}
                </div>
                <button 
                  onClick={logout} 
                  className="text-sm text-[var(--color-notion-text-light)] hover:text-[var(--color-notion-text)] transition-colors"
                >
                  Log out
                </button>
              </div>

              <div className="p-8">
                {activeTab === 'dashboard' && <Dashboard notes={notes} todos={todos} />}
                {activeTab === 'notes' && (
                  <Notes
                    notes={notes}
                    selectedNoteId={selectedNoteId}
                    onCreate={handleCreateNote}
                    onUpdate={handleUpdateNote}
                    onDelete={handleDeleteNote}
                  />
                )}
                {activeTab === 'todos' && (
                  <Todos
                    todos={todos}
                    onCreate={handleCreateTodo}
                    onUpdate={handleUpdateTodo}
                    onDelete={handleDeleteTodo}
                  />
                )}
              </div>
            </main>
          </div>
        )
      } />
    </Routes>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App
