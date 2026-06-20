import { api } from './axios';
import type { AuthResponse, User } from '../types/auth';

export const authService = {
  login: async (email: string, password: string) => {
    // 1. Get the token
    const { data: authRespose } = await api.post<AuthResponse>('/auth/login', { email, password });
    console.log(authRespose)
    // Temporarily set token in local storage so the next request works
    localStorage.setItem('access_token', authRespose.access_token);
    localStorage.setItem('refresh_token', authRespose.refresh_token);
    
    // 2. Immediately fetch the user profile (Role, ID, etc.)
    const { data: userData } = await api.get<User>('/users/me', {
      headers: {
        Authorization: `Bearer ${authRespose.access_token}`
      }
    });
    return { token: authRespose.access_token, user: userData };
  },

  logout: async () => {
    await api.post('/users/logout'); // Clears the Redis session on the Go backend
  },

  fetchProfile: async () => {
    // The Axios interceptor will automatically attach the token from localStorage
    const { data } = await api.get<User>('/users/me');
    return data;
  }
};