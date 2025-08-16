import React, { useContext, useEffect, useState } from 'react'
import UserContext from '../context/UserContext.jsx'
import { useNavigate } from 'react-router-dom'
import { Plus, Check, X, Edit2, Trash2, Settings, LogOut } from 'lucide-react'
import { createTodo, deleteTodo, getTodos, updateTodo } from '../utils/useApi.js'
import { toast } from 'react-hot-toast'

const TodoScreen = () => {
  const navigate = useNavigate()
  const { isAuthenticated, logout, user } = useContext(UserContext)
  
  // State variables
  const [todos, setTodos] = useState([])
  const [newTodo, setNewTodo] = useState('')
  const [newDueDate, setNewDueDate] = useState('')
  const [editingTodo, setEditingTodo] = useState(null)
  const [selectedTodo, setSelectedTodo] = useState(null)
  const [selectedTodoDueDate, setSelectedTodoDueDate] = useState(null)

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
    }
  }, [isAuthenticated, navigate])

  const fetchTodos = async () => {
    const todos = await getTodos()
    setTodos(todos.data)
  }

  useEffect(() => {
    fetchTodos()
  }, [])

  const handleEditTodo = (todo) => {
    setEditingTodo(todo._id)
    setSelectedTodo(todo.description)
    setSelectedTodoDueDate(todo.due_date)
  }

  // Todo management functions
  const addTodo = async () => {
    if (!newTodo.trim()) return
    try {
        const todo = {
            description: newTodo.trim(),
            due_date : newDueDate
        }
        await createTodo(todo)
        toast.success('Todo created successfully')
        fetchTodos()
        setNewTodo('')
        setNewDueDate('')
    } catch (error) {
        toast.error(error.message)
    }
  }

  const toggleTodo = async (id, status) => {
    await updateTodo(id, { status: status === 'COMPLETED' ? 'PENDING' : 'COMPLETED' })
    fetchTodos()
  }

  const editTodo = async (id) => {
    if (!selectedTodo.trim()) return
    
    try {
        await updateTodo(id, { description: selectedTodo.trim(), due_date: selectedTodoDueDate })
        toast.success('Todo updated successfully')
        fetchTodos()
        setEditingTodo(null)
        setSelectedTodo(null)
        setSelectedTodoDueDate(null)
    } catch (error) {
        toast.error(error.message)
    }
  }

  const handleDeleteTodo = async (id) => {
    await deleteTodo(id)
    toast.success('Todo deleted successfully')
    fetchTodos()
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-800">My Todos</h1>
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">Welcome, {user?.name}!</span>
              {user?.role === 'ADMIN' && (
                <button
                  onClick={() => navigate('/admin')}
                  className="flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition duration-200"
                >
                  <Settings className="w-4 h-4" />
                  <span>Admin</span>
                </button>
              )}
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition duration-200"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto p-4">
          <div className="mb-8 space-y-4">
            <div className="flex space-x-4">
              <input
                type="text"
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addTodo(e)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Add a new todo..."
              />
              <input
                type="date"
                value={newDueDate}
                onChange={(e) => setNewDueDate(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min={new Date().toISOString().split('T')[0]}
              />
              <button
                onClick={addTodo}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition duration-200 flex items-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Add</span>
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {todos.map((todo) => {
              return (
                <div key={todo.id} className="bg-white rounded-lg shadow-sm border p-4 space-y-2">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => toggleTodo(todo._id, todo.status)}
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        todo.status === 'COMPLETED'  
                          ? 'bg-green-500 border-green-500 text-white' 
                          : 'border-gray-300 hover:border-green-400'
                      }`}
                    >
                      {todo.status === 'COMPLETED' && <Check className="w-4 h-4" />}
                    </button>
                    
                    {editingTodo === todo._id ? (
                      <div className="flex-1 space-y-2">
                        <input
                          type="text"
                          defaultValue={selectedTodo}
                          onChange={(e) => setSelectedTodo(e.target.value)}
                          className="w-full px-3 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                          autoFocus
                        />
                        <input
                          type="date"
                          defaultValue={selectedTodoDueDate}
                          onChange={(e) => setSelectedTodoDueDate(e.target.value)}
                          className="px-3 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                          min={new Date().toISOString()}
                        />
                        <div className="flex space-x-2">
                          <button
                            onClick={(e) => {
                              editTodo(todo._id, selectedTodo, selectedTodoDueDate);
                            }}
                            className="text-green-600 hover:text-green-800"
                          >
                            <Check className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => setEditingTodo(null)}
                            className="text-gray-600 hover:text-gray-800"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex-1">
                          <span className={`block ${todo.status === 'COMPLETED' ? 'text-gray-500 line-through' : 'text-gray-800'}`}>
                            {todo?.description}
                          </span>
                          {todo?.due_date && (
                            <span className={`text-sm`}>
                              Due: {new Date(todo?.due_date).toLocaleDateString()} 
                            </span>
                          )}
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleEditTodo(todo)}
                            className="text-blue-600 hover:text-blue-800"
                          >
                            <Edit2 className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleDeleteTodo(todo._id)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
            
            {todos.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                <p className="text-lg">No todos yet!</p>
                <p>Add your first todo above to get started.</p>
              </div>
            )}
          </div>
        </div>
      </div>
  )
}

export default TodoScreen