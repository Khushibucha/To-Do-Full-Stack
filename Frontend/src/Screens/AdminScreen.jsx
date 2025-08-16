import React, { useState, useEffect, useContext } from 'react';
import { LogOut, Trash2 } from 'lucide-react';
import { deleteTodo, deleteUser, getAllTodos, getAllUsers } from '../utils/useApi';
import UserContext from '../context/UserContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

export const AdminScreen = () => {
  const navigate = useNavigate()
  const [users, setUsers] = useState([]);
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated, logout, user } = useContext(UserContext)

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'ADMIN') {
      navigate('/login')
    }
  }, [isAuthenticated, user])

  useEffect(() => {
    fetchData();
  }, []);

  const fetchUsers = async () => {
    const users = await getAllUsers()
    setUsers(users.data)
  }

  const fetchTodos = async () => {
    const todos = await getAllTodos()
    setTodos(todos.data)
  }

  const fetchData = async () => {
    try {
      fetchUsers()
      fetchTodos()
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    try {
        const response = await deleteUser(userId)
        fetchUsers()
        fetchTodos()
    } catch (error) {
        toast.error(error.message)
    }
  };

  const handleDeleteTodo = async (todoId) => {
    try {
        const response = await deleteTodo(todoId)
        fetchTodos()
    } catch (error) {
        toast.error(error.message)
    }
  };

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate('/todo')}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-200"
            >
              My Todos
            </button>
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

      <div className="max-w-6xl mx-auto p-4 space-y-8">
        {/* Users Management */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b">
            <h2 className="text-xl font-semibold text-gray-800">Users Management</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Todos</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {users.map((user) => (
                  <tr key={user._id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {user.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {user.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        user.role === 'ADMIN' 
                          ? 'bg-purple-100 text-purple-800' 
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {user.todoCount || 0}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      {user.role !== 'ADMIN' && (
                        <button
                          onClick={() => handleDeleteUser(user._id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          Delete
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* All Todos Management */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b">
            <h2 className="text-xl font-semibold text-gray-800">All Todos Management</h2>
          </div>
          <div className="p-6 space-y-4">
            {todos.map((todo) => (
              <div key={todo._id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-4">
                  <span className={`w-3 h-3 rounded-full ${
                    todo.status === 'COMPLETED' ? 'bg-green-500' : 'bg-yellow-500'
                  }`}></span>
                  <div>
                    <p className={`font-medium ${todo.status === 'COMPLETED' ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                      {todo.description}
                    </p>
                    <p className="text-sm text-gray-500">
                      {todo.user_id ? `by ${todo.user_id.name}` : 'by Unknown User'} • Created: {new Date(todo.created_at).toLocaleDateString()}
                      {todo.due_date && ` • Due: ${new Date(todo.due_date).toLocaleDateString()}`}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteTodo(todo._id)}
                  className="text-red-600 hover:text-red-800"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
            
            {todos.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <p>No todos found.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
