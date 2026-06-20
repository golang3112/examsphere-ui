import {create} from 'zustand';
import type { User } from '../types/auth';

interface AuthState{
    token : string |null;
    user : User | null;
    setAuth :(token:string ,user :User)=> void;
    logout: ()=> void ;
    isAuthenticated: ()=>boolean;
    isAdmin : () => boolean;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  token: localStorage.getItem('access_token'),
  user: null, // Will be fetched via /users/me
  
  setAuth: (token, user) => {
    localStorage.setItem('access_token', token);
    set({ token, user });
  },
  
  logout: () => {
    localStorage.removeItem('access_token');
    set({ token: null, user: null });
  },

  isAuthenticated: () => !!get().token && !!get().user,
  isAdmin: () => get().user?.role === 'admin',
}));