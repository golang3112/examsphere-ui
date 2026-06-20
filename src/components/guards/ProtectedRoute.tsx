import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

interface ProtectedRouteProps {
  allowedRoles?: string[];
}

export const ProtectedRoute = ({ allowedRoles }: ProtectedRouteProps) => {
  const { token, user } = useAuthStore();

  // 1. Not logged in at all
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // 2. Waiting for /users/me to finish loading
  if (!user) {
    return <div className="flex h-screen items-center justify-center">Loading session...</div>;
  }

  // 3. Role verification (if roles were specified)
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Kick students out of admin areas
    return <Navigate to="/unauthorized" replace />;
  }

  // 4. Authorized! Render the child routes.
  return <Outlet />;
};