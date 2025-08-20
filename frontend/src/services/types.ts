// src/services/types.ts

/**
 * Vacation entity, as returned from backend.
 * - followersCount: total followers for this vacation
 * - isFollowed: (optional) true if the current user is following (used in /api/vacations, /api/followers/my)
 */
export interface Vacation {
    id: number;
    destination: string;
    description: string;
    startDate: string;
    endDate: string;
    price: number;
    imageFileName: string;
    followersCount: number;
    isFollowed?: boolean;
  }
  
  /**
   * User entity (as received from backend in /api/users/login, /api/users/register responses).
   */
  export interface User {
    id: number;
    username: string;
    fullName: string;
    role: "user" | "admin";
    email?: string;
  }
  
  /**
   * Login response shape
   */
  export interface LoginResponse {
    token: string;
    user: User;
  }
  
  /**
   * Register response shape (might match user object)
   */
  export interface RegisterResponse {
    user: User;
  }
  
  /**
   * Report row, as returned from GET /api/reports/followers
   */
  export interface FollowersReportRow {
    id: number;
    destination: string;
    followersCount: number;
  }
  
  /**
   * Generic API error (optional)
   */
  export interface ApiError {
    message: string;
  }
  
  