import { api } from "./axios";
import type {ExamSessionResponse} from "../types/attempt"
import type { Exam } from "../types/exam";

export interface ExamSubmitResponse {
  message: string;
  score: number | null;
  status: 'completed' | 'graded' | string; // Adjust the literal strings based on your Go constants
}
export const attemptService ={
      getExamMetaData: async (examId : string) =>{
        const response =await api.get<Exam>(`/attempts/exam/${examId}`)
        return response.data
      },

      startAttempt: async (examId: string) => {
        const response = await api.post<ExamSessionResponse>('/attempts/start', { exam_id: examId });
        console.log(response.data)
        return response.data;
      },
      // 2. Auto-save a single answer
      saveResponse: async (attemptId: string, questionId: string, answer: string, isMCQ: boolean) => {
        const payload = isMCQ 
          ? { selected_option_id: answer } 
          : { text_answer: answer };

        await api.patch(`/attempts/${attemptId}/responses`, {
          question_id: questionId,
          ...payload
        });
      },
      // 3. Finalize and submit
    submitAttempt: async (attemptId: string) => {
      const response = await api.post<ExamSubmitResponse>(`/attempts/${attemptId}/submit`);
      console.log(response.status)
      return response.data;
    },
}