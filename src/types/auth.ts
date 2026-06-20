export type Role = 'student' | 'admin'

export const UserRole = {
  STUDENT: 'student',
  ADMIN: 'admin',
} as const;

export type UserRole = typeof UserRole[keyof typeof UserRole];

export interface User{
    id: string;
    email: string;
    first_name?: string;
    last_name?: string;
    role: Role;
    subscription_tier: string;
}

export interface AuthResponse{
    access_token: string;
    refresh_token : string;
}


export interface LoginCredentials {
  email: string;
  password: string;
}