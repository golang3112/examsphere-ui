import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ProtectedRoute } from './components/guards/ProtectedRoute';
import { AppLayout } from './components/layouts/AppLayout';

import Login from './pages/Login';
import ExamEngine from './pages/ExamEngine';
import { useAuthStore } from './store/authStore';
import { useEffect } from 'react';
import { authService } from './api/authService';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import BrowseExam from './pages/BrowseExam';
import TakeExam from './pages/TakeExam';
import MyProgress from './pages/MyProgress';
import ResultRank from './pages/ResultRank';
import ExamInstructions from './pages/ExamInstructions';

function App() {
  const { token, user, setAuth, logout } = useAuthStore();

  useEffect(() => {
    if (token && !user) {
      authService.fetchProfile()
        .then((userData) => setAuth(token, userData))
        .catch(() => logout());
    }
  }, [token, user, setAuth, logout]);
  
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* Protected Routes Wrapper */}
        <Route element={<ProtectedRoute />}>
          
          {/* ROUTES WITH THE SIDEBAR LAYOUT */}
          <Route element={<AppLayout />}>
            <Route path="/student-dashboard" element={<StudentDashboard />} />
            <Route path="/exams" element={<BrowseExam />} />
            
            <Route path="/my-progress" element={<MyProgress />} />
            <Route path="/result-rank" element={<ResultRank />} />
            
            {/* Admin-Only Nested Routes */}
            <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/questions/add" element={<div>Add Question</div>} />
            </Route>
          </Route>

          {/* ROUTES WITHOUT THE SIDEBAR (Full Screen) */}
          {/* <Route path="/exam/:id" element={<TakeExam />} /> */}
          <Route path="/instructions" element={<ExamInstructions />} />
          <Route path="/exam-engine" element={<TakeExam />} />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;