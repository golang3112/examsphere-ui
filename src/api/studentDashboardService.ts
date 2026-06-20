import type { StudentDashboardResponse } from '../types/dashboard';
import { api } from './axios';

export const studentService = {
   getStudentDashboard: async () => {
    const response = await api.get<StudentDashboardResponse>('/dashboard/student');
    return response.data;
  }

}