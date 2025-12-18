const API_URL = '/api'

const getHeaders = () => {
  const token = localStorage.getItem('token')
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` })
  }
}

// Notes API
export const notesApi = {
  getAll: async () => {
    const res = await fetch(`${API_URL}/notes`, { headers: getHeaders() })
    return res.json()
  },
  create: async (note) => {
    const res = await fetch(`${API_URL}/notes`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(note)
    })
    return res.json()
  },
  update: async (id, note) => {
    const res = await fetch(`${API_URL}/notes/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(note)
    })
    return res.json()
  },
  delete: async (id) => {
    const res = await fetch(`${API_URL}/notes/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    })
    return res.json()
  }
}

// Todos API
export const todosApi = {
  getAll: async () => {
    const res = await fetch(`${API_URL}/todos`, { headers: getHeaders() })
    return res.json()
  },
  create: async (todo) => {
    const res = await fetch(`${API_URL}/todos`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(todo)
    })
    return res.json()
  },
  update: async (id, todo) => {
    const res = await fetch(`${API_URL}/todos/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(todo)
    })
    return res.json()
  },
  delete: async (id) => {
    const res = await fetch(`${API_URL}/todos/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    })
    return res.json()
  }
}

