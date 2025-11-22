import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editValue, setEditValue] = useState('')

  
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos')
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos))
    }
  }, [])

  
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  
  const addTask = () => {
    if (inputValue.trim() !== '') {
      const newTodo = {
        id: Date.now(),
        text: inputValue.trim(),
        completed: false,
      }
      setTodos([...todos, newTodo])
      setInputValue('')
    }
  }

  
  const deleteTask = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  
  const startEdit = (id, text) => {
    setEditingId(id)
    setEditValue(text)
  }


  const saveEdit = (id) => {
    if (editValue.trim() !== '') {
      setTodos(
        todos.map((todo) =>
          todo.id === id ? { ...todo, text: editValue.trim() } : todo
        )
      )
      setEditingId(null)
      setEditValue('')
    }
  }

  
  const cancelEdit = () => {
    setEditingId(null)
    setEditValue('')
  }

  
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask()
    }
  }

  
  const handleEditKeyPress = (e, id) => {
    if (e.key === 'Enter') {
      saveEdit(id)
    } else if (e.key === 'Escape') {
      cancelEdit()
    }
  }

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">📝 Todo Application</h1>
        <p className="subtitle">Stay organized and get things done</p>

        {/* Add Task Section */}
        <div className="add-task-section">
          <input
            type="text"
            className="task-input"
            placeholder="Add a new task..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button className="add-button" onClick={addTask}>
            Add Task
          </button>
        </div>

        {/* Todo List */}
        <div className="todo-list">
          {todos.length === 0 ? (
            <div className="empty-state">
              <p>No tasks yet. Add one above to get started! 🚀</p>
            </div>
          ) : (
            todos.map((todo) => (
              <div
                key={todo.id}
                className={`todo-item ${todo.completed ? 'completed' : ''}`}
              >
                {editingId === todo.id ? (
                  <div className="edit-section">
                    <input
                      type="text"
                      className="edit-input"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onKeyDown={(e) => handleEditKeyPress(e, todo.id)}
                      autoFocus
                    />
                    <div className="edit-buttons">
                      <button
                        className="save-button"
                        onClick={() => saveEdit(todo.id)}
                      >
                        Save
                      </button>
                      <button className="cancel-button" onClick={cancelEdit}>
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="todo-content">
                      <input
                        type="checkbox"
                        className="checkbox"
                        checked={todo.completed}
                        onChange={() => toggleComplete(todo.id)}
                      />
                      <span className="todo-text">{todo.text}</span>
                    </div>
                    <div className="todo-actions">
                      <button
                        className="edit-button"
                        onClick={() => startEdit(todo.id, todo.text)}
                        disabled={todo.completed}
                      >
                        ✏️ Edit
                      </button>
                      <button
                        className="delete-button"
                        onClick={() => deleteTask(todo.id)}
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </div>

        {/* Stats */}
        {todos.length > 0 && (
          <div className="stats">
            <p>
              Total: {todos.length} | Completed: {todos.filter((t) => t.completed).length} | Pending:{' '}
              {todos.filter((t) => !t.completed).length}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App

