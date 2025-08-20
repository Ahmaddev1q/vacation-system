// src/services/usersService.ts

import axios from "axios";

/**
 * User registration payload (as expected by backend).
 */
export interface RegisterForm {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

/**
 * User login payload.
 */
export interface LoginForm {
  email: string;
  password: string;
}

/**
 * User object as returned from the backend after login.
 */
export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: "user" | "admin";
}

/**
 * Auth response from backend.
 */
export interface AuthResponse {
  token: string;
  user: User;
}

// Set your backend base URL here
const BASE_URL = "http://localhost:4000/api/users";

/**
 * Registers a new user.
 * @param form User registration form values
 * @returns The registered user object (excluding password)
 * @throws Error if registration fails
 */
export async function registerUser(form: RegisterForm): Promise<User> {
  const res = await axios.post<User>(`${BASE_URL}/register`, form);
  return res.data;
}

/**
 * Logs in a user (returns JWT token and user object).
 * @param form Login form values
 * @returns Auth response with JWT token and user data
 * @throws Error if login fails
 */
export async function loginUser(form: LoginForm): Promise<AuthResponse> {
  const res = await axios.post<AuthResponse>(`${BASE_URL}/login`, form);
  return res.data;
}

/**
 * Helper to add the JWT token to any axios request (used for protected endpoints).
 * @param token JWT token string
 * @returns Axios headers config
 */
export function authHeader(token: string) {
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
}

// OPTIONAL: Example of a protected request (profile, not required for MVP)
/*
export async function getProfile(token: string): Promise<User> {
  const res = await axios.get<User>(`${BASE_URL}/profile`, authHeader(token));
  return res.data;
}
*/

// --- Error handling should be handled in UI components or via a global interceptor ---

