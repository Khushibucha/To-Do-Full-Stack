import React, { useState, useEffect } from 'react';
import { User, Lock, Plus, Edit2, Trash2, Check, X, Settings, LogOut } from 'lucide-react';

const TodoApp = () => {
  const [users, setUsers] = useState([
    { id: 1, username: 'admin', password: 'admin123', email: 'admin@example.com', role: 'admin' },
    { id: 2, username: 'user1', password: 'password', email: 'user1@example.com', role: 'user' }
  ]);
  
  const [todos, setTodos] = useState([
    { id: 1, userId: 2, text: 'Sample todo', completed: false, createdAt: new Date().toISOString(), dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0] },
    { id: 2, userId: 2, text: 'Another task', completed: true, createdAt: new Date().toISOString(), dueDate: new Date(Date.now() + 172800000).toISOString().split('T')[0] }
  ]);
  
  const [currentUser, setCurrentUser] = useState(null);
  const [view, setView] = useState('login'); // login, register, todos, admin
  const [editingTodo, setEditingTodo] = useState(null);
  const [newTodo, setNewTodo] = useState('');
  const [newDueDate, setNewDueDate] = useState('');
  const [sortBy, setSortBy] = useState('dueDate'); // 'dueDate', 'created', 'alphabetical'
  
  // Login/Register form states
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [registerData, setRegisterData] = useState({ username: '', email: '', password: '', confirmPassword: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (currentUser) {
      setView(currentUser.role === 'admin' ? 'admin' : 'todos');
    }
  }, [currentUser]);

  const handleLogin = (e) => {
    if (e) e.preventDefault();
    const user = users.find(u => u.username === loginData.username && u.password === loginData.password);
    if (user) {
      setCurrentUser(user);
      setMessage('Login successful!');
      setLoginData({ username: '', password: '' });
    } else {
      setMessage('Invalid credentials!');
    }
  };

  const handleRegister = (e) => {
    if (e) e.preventDefault();
    if (registerData.password !== registerData.confirmPassword) {
      setMessage('Passwords do not match!');
      return;
    }
    if (users.find(u => u.username === registerData.username)) {
      setMessage('Username already exists!');
      return;
    }
    const newUser = {
      id: users.length + 1,
      username: registerData.username,
      email: registerData.email,
      password: registerData.password,
      role: 'user'
    };
    setUsers([...users, newUser]);
    setMessage('Registration successful! Please login.');
    setView('login');
    setRegisterData({ username: '', email: '', password: '', confirmPassword: '' });
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setView('login');
    setMessage('');
  };

  const addTodo = (e) => {
    e.preventDefault();
    if (newTodo.trim()) {
      const todo = {
        id: todos.length + 1,
        userId: currentUser.id,
        text: newTodo,
        completed: false,
        createdAt: new Date().toISOString(),
        dueDate: newDueDate || new Date(Date.now() + 86400000).toISOString().split('T')[0] // Default to tomorrow
      };
      setTodos([...todos, todo]);
      setNewTodo('');
      setNewDueDate('');
    }
  };

  const deleteTodo = (todoId) => {
    setTodos(todos.filter(t => t.id !== todoId));
  };

  const toggleTodo = (todoId) => {
    setTodos(todos.map(t => 
      t.id === todoId ? { ...t, completed: !t.completed } : t
    ));
  };

  const updateTodo = (todoId, newText, newDueDate) => {
    setTodos(todos.map(t => 
      t.id === todoId ? { ...t, text: newText, dueDate: newDueDate || t.dueDate } : t
    ));
    setEditingTodo(null);
  };

  const deleteUser = (userId) => {
    setUsers(users.filter(u => u.id !== userId && u.role !== 'admin'));
    setTodos(todos.filter(t => t.userId !== userId));
  };

  const userTodos = todos.filter(t => t.userId === currentUser?.id);
  
  // Sort todos based on selected criteria
  const sortedTodos = [...userTodos].sort((a, b) => {
    switch (sortBy) {
      case 'dueDate':
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
      case 'created':
        return new Date(b.createdAt) - new Date(a.createdAt);
      case 'alphabetical':
        return a.text.toLowerCase().localeCompare(b.text.toLowerCase());
      default:
        return 0;
    }
  });

  // Helper function to get due date status
  const getDueDateStatus = (dueDate) => {
    if (!dueDate) return 'none';
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'overdue';
    if (diffDays === 0) return 'today';
    if (diffDays === 1) return 'tomorrow';
    if (diffDays <= 7) return 'thisWeek';
    return 'future';
  };

  const getDueDateColor = (status, completed) => {
    if (completed) return 'text-gray-500';
    switch (status) {
      case 'overdue': return 'text-red-600';
      case 'today': return 'text-orange-600';
      case 'tomorrow': return 'text-yellow-600';
      case 'thisWeek': return 'text-blue-600';
      default: return 'text-gray-600';
    }
  };
  const allTodos = todos.map(t => ({
    ...t,
    username: users.find(u => u.id === t.userId)?.username
  }));

  if (view === 'login') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
          <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">Todo App</h1>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={loginData.username}
                  onChange={(e) => setLoginData({...loginData, username: e.target.value})}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter username"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="password"
                  value={loginData.password}
                  onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                  onKeyDown={(e) => e.key === 'Enter' && handleLogin(e)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter password"
                />
              </div>
            </div>
            <button
              onClick={handleLogin}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition duration-200 font-medium"
            >
              Login
            </button>
          </div>
          <div className="mt-6 text-center">
            <button
              onClick={() => setView('register')}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Don't have an account? Register
            </button>
          </div>
          {message && (
            <div className={`mt-4 p-3 rounded-lg text-center ${
              message.includes('successful') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
              {message}
            </div>
          )}
          <div className="mt-6 text-sm text-gray-600 text-center">
            <p><strong>Demo accounts:</strong></p>
            <p>Admin: admin / admin123</p>
            <p>User: user1 / password</p>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'register') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
          <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">Register</h1>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
              <input
                type="text"
                value={registerData.username}
                onChange={(e) => setRegisterData({...registerData, username: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Choose username"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={registerData.email}
                onChange={(e) => setRegisterData({...registerData, email: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter email"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={registerData.password}
                onChange={(e) => setRegisterData({...registerData, password: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter password"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
              <input
                type="password"
                value={registerData.confirmPassword}
                onChange={(e) => setRegisterData({...registerData, confirmPassword: e.target.value})}
                onKeyDown={(e) => e.key === 'Enter' && handleRegister(e)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Confirm password"
              />
            </div>
            <button
              onClick={handleRegister}
              className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition duration-200 font-medium"
            >
              Register
            </button>
          </div>
          <div className="mt-6 text-center">
            <button
              onClick={() => setView('login')}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Already have an account? Login
            </button>
          </div>
          {message && (
            <div className={`mt-4 p-3 rounded-lg text-center ${
              message.includes('successful') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
              {message}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (view === 'todos') {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-800">My Todos</h1>
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">Welcome, {currentUser.username}!</span>
              {currentUser.role === 'admin' && (
                <button
                  onClick={() => setView('admin')}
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
            
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-gray-700">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="dueDate">Due Date</option>
                <option value="created">Date Created</option>
                <option value="alphabetical">Alphabetical</option>
              </select>
            </div>
          </div>

          <div className="space-y-4">
            {sortedTodos.map((todo) => {
              const dueDateStatus = getDueDateStatus(todo.dueDate);
              const dueDateColor = getDueDateColor(dueDateStatus, todo.completed);
              
              return (
                <div key={todo.id} className="bg-white rounded-lg shadow-sm border p-4 space-y-2">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => toggleTodo(todo.id)}
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        todo.completed 
                          ? 'bg-green-500 border-green-500 text-white' 
                          : 'border-gray-300 hover:border-green-400'
                      }`}
                    >
                      {todo.completed && <Check className="w-4 h-4" />}
                    </button>
                    
                    {editingTodo === todo.id ? (
                      <div className="flex-1 space-y-2">
                        <input
                          type="text"
                          defaultValue={todo.text}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              const textInput = e.target;
                              const dateInput = textInput.parentElement.querySelector('input[type="date"]');
                              updateTodo(todo.id, textInput.value, dateInput.value);
                            } else if (e.key === 'Escape') {
                              setEditingTodo(null);
                            }
                          }}
                          className="w-full px-3 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                          autoFocus
                        />
                        <input
                          type="date"
                          defaultValue={todo.dueDate}
                          className="px-3 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                          min={new Date().toISOString().split('T')[0]}
                        />
                        <div className="flex space-x-2">
                          <button
                            onClick={() => {
                              const container = document.querySelector(`[key="${todo.id}"] .flex-1`);
                              const textInput = container.querySelector('input[type="text"]');
                              const dateInput = container.querySelector('input[type="date"]');
                              updateTodo(todo.id, textInput.value, dateInput.value);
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
                          <span className={`block ${todo.completed ? 'text-gray-500 line-through' : 'text-gray-800'}`}>
                            {todo.text}
                          </span>
                          {todo.dueDate && (
                            <span className={`text-sm ${dueDateColor}`}>
                              Due: {new Date(todo.dueDate).toLocaleDateString()} 
                              {dueDateStatus === 'overdue' && ' (Overdue)'}
                              {dueDateStatus === 'today' && ' (Today)'}
                              {dueDateStatus === 'tomorrow' && ' (Tomorrow)'}
                            </span>
                          )}
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => setEditingTodo(todo.id)}
                            className="text-blue-600 hover:text-blue-800"
                          >
                            <Edit2 className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => deleteTodo(todo.id)}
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
            
            {sortedTodos.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                <p className="text-lg">No todos yet!</p>
                <p>Add your first todo above to get started.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (view === 'admin') {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setView('todos')}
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
                    <tr key={user.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {user.username}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {user.email}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                          user.role === 'admin' 
                            ? 'bg-purple-100 text-purple-800' 
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {todos.filter(t => t.userId === user.id).length}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        {user.role !== 'admin' && (
                          <button
                            onClick={() => deleteUser(user.id)}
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
              {allTodos.map((todo) => (
                <div key={todo.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <span className={`w-3 h-3 rounded-full ${
                      todo.completed ? 'bg-green-500' : 'bg-yellow-500'
                    }`}></span>
                    <div>
                      <p className={`font-medium ${todo.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                        {todo.text}
                      </p>
                      <p className="text-sm text-gray-500">
                        by {todo.username} • {new Date(todo.createdAt).toLocaleDateString()}
                        {todo.dueDate && ` • Due: ${new Date(todo.dueDate).toLocaleDateString()}`}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
              
              {allTodos.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <p>No todos found.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }
};

export default TodoApp;