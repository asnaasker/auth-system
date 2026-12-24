
import { createContext, useState, useEffect } from 'react';

import {
  getUserByEmail,
  getUserByUsername,
  registerUser,
  getUserById
} from '../services/authApi';

import { validateEmail } from '../utils/validation';

// Create Context
export const AuthContext = createContext();

// Create Provider
export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check whether username already exists[]
  const checkUsername = async (username) => {
    const response = await getUserByUsername(username);

    return response.data.length > 0;
  };

  // Register a new user
  const register = async (userData) => {

    const usernameExists = await checkUsername(userData.username);

    if (usernameExists) {
      throw new Error('Username already exists');
    }

    const response = await registerUser({
      ...userData,
      avatar: '',
      createdAt: new Date().toISOString()
    });

    setUser(response.data);

    localStorage.setItem('userId', response.data.id);

    return response.data;
  };

  // Login user
  const login = async (credentials) => {

    const response = await getUserByEmail(credentials.email);

    const foundUser = response.data[0];

    if (!foundUser || foundUser.password !== credentials.password) {
      throw new Error('Invalid email or password');
    }

    setUser(foundUser);

    localStorage.setItem('userId', foundUser.id);

    return foundUser;
  };

  // Get currently logged-in user
  const fetchCurrentUser = async () => {

    const userId = localStorage.getItem('userId');

    if (!userId) {
      setUser(null);
      setIsLoading(false);
      return;
    }

    try {
      const response = await getUserById(userId);
      setUser(response.data);
    } catch (error) {
      localStorage.removeItem('userId');
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  // Logout user
  const logout = () => {
    localStorage.removeItem('userId');
    setUser(null);
  };

  // Check whether user is logged in
  const isAuthenticated = () => {
    return user !== null;
  };

  // Check login status when app starts
  useEffect(() => {
    fetchCurrentUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        isAuthenticated,
        fetchCurrentUser,
        checkUsername
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

