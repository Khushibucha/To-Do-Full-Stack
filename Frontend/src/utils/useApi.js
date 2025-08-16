import axios from 'axios'

const API_BASE_URL = 'http://localhost:8000/api/v1'

const setToken = (token) => {
    localStorage.setItem('access_token', token)
}

const getToken = () => {
    return localStorage.getItem('access_token')
}

const getHeaders = () => {
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getToken()}`
    }
}

export const registerUser = async (userData) => {
    try {
        const { data } = await axios.post(`${API_BASE_URL}/users/register`, userData)
        return data
    } catch (error) {
        throw error.response.data
    }
    
}

export const loginUser = async (userData) => {
    try {
        const { data } = await axios.post(`${API_BASE_URL}/users/login`, userData)
        setToken(data.data.accessToken)
        return data
    } catch (error) {
        throw error.response.data
    }
    
}

export const getCurrentUser = async () => {
    try {
        const { data } = await axios.get(`${API_BASE_URL}/users/me`, { headers: getHeaders() })
        return data
    } catch (error) {
        throw error.response.data
    }
}

export const logoutUser = async () => {
    try {
        const { data } = await axios.post(`${API_BASE_URL}/users/logout`, { headers: getHeaders() })
        return data
    } catch (error) {
        throw error.response.data
    }
}

export const deleteUser = async (userId) => {   
    try {
        const { data } = await axios.delete(`${API_BASE_URL}/users/${userId}`, { headers: getHeaders() })
        return data
    } catch (error) {
        throw error.response.data
    }
}

export const createTodo = async (todoData) => {
    try {
        const { data } = await axios.post(`${API_BASE_URL}/todos/create`, todoData, { headers: getHeaders() })
        return data
    } catch (error) {
        throw error.response.data
    }
}

export const getTodos = async () => {
    try {
        const { data } = await axios.get(`${API_BASE_URL}/todos`, { headers: getHeaders() })
        return data
    } catch (error) {
        throw error.response.data
    }
}

export const updateTodo = async (todoId, todoData) => {
    try {
        const { data } = await axios.put(`${API_BASE_URL}/todos/${todoId}`, todoData, { headers: getHeaders() })
        return data
    } catch (error) {
        throw error.response.data
    }
}

export const deleteTodo = async (todoId) => {
    try {
        const { data } = await axios.delete(`${API_BASE_URL}/todos/${todoId}`, { headers: getHeaders() })
        return data
    } catch (error) {
        throw error.response.data
    }
}

export const getAllUsers = async () => {
    try {
        const { data } = await axios.get(`${API_BASE_URL}/users/all`, { headers: getHeaders() })
        return data
    } catch (error) {
        throw error.response.data
    }
}

export const getAllTodos = async () => {
    try {
        const { data } = await axios.get(`${API_BASE_URL}/todos/all`, { headers: getHeaders() })
        return data
    } catch (error) {
        throw error.response.data
    }
}