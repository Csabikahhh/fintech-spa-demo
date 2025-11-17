/**
 * User role types
 */
export type UserRole = 'business' | 'retail';

/**
 * Authentication credentials
 */
export interface LoginCredentials {
  email?: string;
  customerId?: string;
  password?: string;
  pin?: string;
}

/**
 * Authentication response
 */
export interface AuthResponse {
  token: string;
  user: User;
  expiresIn: number;
}

/**
 * User entity
 */
export interface User {
  id: string;
  email?: string;
  customerId: string;
  name: string;
  role: UserRole;
}

/**
 * Decoded JWT token payload (mock structure)
 */
export interface TokenPayload {
  userId: string;
  customerId: string;
  role: UserRole;
  exp: number;
  iat: number;
}

