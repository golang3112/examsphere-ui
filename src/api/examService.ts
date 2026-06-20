import { api } from './axios';
import type { PaginatedExams } from '../types/exam';
import type { ExamAttempt } from '../types/attempt';

export const examService = {
  // Fetch all available exams for the dashboard
  getExams: async (page = 1, limit = 10) => {
    const response = await api.get<PaginatedExams>(`/exams?page=${page}&limit=${limit}`);
    return response.data;
  },

  

  // 1. Load the current state of the exam
  getAttempt: async (attemptId: string) => {
    const response = await api.get<ExamAttempt>(`/attempts/${attemptId}`);
    return response.data;
  },

  

  

  registerForExam: async (examId: string) => {
    const response = await api.post(`/exams/${examId}/register`);
    return response.data;
  }
};