
import axios from 'axios';

const API_URL = 'http://localhost:3001/users';

// Get all users with matching email
export const getUserByEmail = (email) => {
  return axios.get(`${API_URL}?email=${email}`);
};

// Get all users with matching username
export const getUserByUsername = (username) => {
  return axios.get(`${API_URL}?username=${username}`);
};

// Register a new user
export const registerUser = (userData) => {
  return axios.post(API_URL, userData);
};

// Get user by ID
export const getUserById = (id) => {
  return axios.get(`${API_URL}/${id}`);
};
