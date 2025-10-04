import { LOGIN_ENDPOINT } from "../constants/api";

// Interface for login credentials
export interface LoginCredentials {
  email: string;
  password: string;
}

// Interface for registration data
export interface RegisterUserData {
  fullName: string;
  email: string;
  mobileNo: string;
  password: string;
  address: string;
}

// Interface for login response
export interface LoginResponse {
  status: string;
  message: string;
  data?: {
    user: any;
    token: string;
  };
}

// Interface for registration response
export interface RegisterResponse {
  status: string;
  message: string;
  data?: any;
}

/**
 * Registers a new user with the provided data
 * @param token JWT token for authentication
 * @param userData User registration data
 * @returns Promise with registration response
 */
export const registerUser = async (
  token: string,
  userData: RegisterUserData
): Promise<RegisterResponse> => {
  try {
    const response = await fetch(
      "http://192.168.18.41:8080/api/v1/auth/register",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(userData),
      }
    );

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Registration error:", error);
    return {
      status: "failed",
      message: "Network error. Please check your connection and try again.",
    };
  }
};

/**
 * Authenticates a user with the provided credentials
 * @param credentials User login credentials (email and password)
 * @returns Promise with login response
 */
export const loginUser = async (
  credentials: LoginCredentials
): Promise<LoginResponse> => {
  try {
    const response = await fetch(LOGIN_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Login error:", error);
    return {
      status: "failed",
      message: "Network error. Please check your connection and try again.",
    };
  }
};

/**
 * Stores user authentication data in localStorage
 * @param token JWT token
 * @param userData User data object
 */
export const storeAuthData = (token: string, userData: any): void => {
  localStorage.setItem("authToken", token);
  localStorage.setItem("userData", JSON.stringify(userData));
};

/**
 * Retrieves the stored authentication token
 * @returns The stored JWT token or null if not found
 */
export const getAuthToken = (): string | null => {
  return localStorage.getItem("authToken");
};

/**
 * Retrieves the stored user data
 * @returns The stored user data or null if not found
 */
export const getUserData = (): any | null => {
  const userData = localStorage.getItem("userData");
  return userData ? JSON.parse(userData) : null;
};

/**
 * Clears all authentication data from storage
 */
export const logout = (): void => {
  localStorage.removeItem("authToken");
  localStorage.removeItem("userData");
};
