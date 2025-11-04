import globalVariables from "../../globalVariables.js";

// Base API URL - update this with your actual backend URL
const API_BASE_URL = globalVariables.apiBaseUrl;

/**
 * Sign up a new user
 * @param {Object} userData - User registration data
 * @param {string} userData.name - User's name
 * @param {string} userData.email - User's email
 * @param {string} userData.password - User's password
 * @returns {Promise<Object>} Response with token and user data
 */
export const signup = async (userData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: userData.name,
        email: userData.email,
        password: userData.password,
      }),
    });

    const data = await response.json();

    console.log("Signup response data:", data);

    if (!response.ok) {
      throw new Error(data.error || "Signup failed");
    }

    // Store token in localStorage
    if (data.token) {
      localStorage.setItem("authToken", data.token);
    }

    return {
      success: true,
      data: data,
      token: data.token,
      user: data.user,
    };
  } catch (error) {
    console.error("Signup error:", error);
    return {
      success: false,
      error: error.message || "An error occurred during signup",
    };
  }
};

/**
 * Log in an existing user
 * @param {Object} credentials - User login credentials
 * @param {string} credentials.email - User's email
 * @param {string} credentials.password - User's password
 * @returns {Promise<Object>} Response with token and user data
 */
export const login = async (credentials) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: credentials.email,
        password: credentials.password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Login failed");
    }

    // Store token in localStorage
    if (data.token) {
      localStorage.setItem("authToken", data.token);
    }

    return {
      success: true,
      data: data,
      token: data.token,
      user: data.user,
    };
  } catch (error) {
    console.error("Login error:", error);
    return {
      success: false,
      error: error.message || "An error occurred during login",
    };
  }
};

/**
 * Log out the current user
 */
export const logout = () => {
  localStorage.removeItem("authToken");
  // Optionally, make a call to backend to invalidate token
};

/**
 * Get the current auth token
 * @returns {string|null} The auth token or null if not found
 */
export const getAuthToken = () => {
  return localStorage.getItem("authToken");
};

/**
 * Check if user is authenticated
 * @returns {boolean} True if user has a valid token
 */
export const isAuthenticated = () => {
  return !!localStorage.getItem("authToken");
};
