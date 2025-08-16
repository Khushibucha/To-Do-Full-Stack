import { createContext, useContext, useState, useEffect } from 'react';
import { getCurrentUser, logoutUser } from '../utils/useApi';

// Create the context
const UserContext = createContext();

// User provider component
export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check for existing user data on component mount
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await getCurrentUser()
        setUser(userData?.data)
        setIsAuthenticated(true)
      } catch (error) {
        console.error('Error fetching user:', error)
      }
    }
    fetchUser()
  }, []);

  // Logout function
  const logout = async () => {
    await logoutUser()
    setIsAuthenticated(false);
    localStorage.removeItem('access_token');
  };

  // Context value
  const value = {
    user,
    setUser,
    isAuthenticated,
    setIsAuthenticated,
    logout
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

export default UserContext;
