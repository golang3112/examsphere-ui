export interface Option {
  id: string;
  option_text: string;
}

export interface Question {
  id: string;
  content: string;
  question_type: 'MCQ' | 'ESSAY';
  points: number;
  options: Option[];
}

export interface ExamAttempt {
  attempt_id: string;
  started_at: string;
  duration_minutes: number;
  title: string;
  questions: Question[];
  // If your backend returns previously saved answers when resuming, we store them here
  saved_responses?: Record<string, string>; 
}


export interface SafeOption {
  id: string;
  option_text: string;
  // Notice: is_correct is intentionally missing here to prevent cheating
}

export interface SafeQuestion {
  id: string;
  content: string;
  type: 'MCQ' | 'ESSAY';
  points: number;
  options?: SafeOption[]; // Optional because ESSAY questions won't have options
}

export interface ExamSessionResponse {
  attempt_id: string;
  started_at: string; // ISO date string
  duration_minutes: number;
  title: string;
  questions: SafeQuestion[];
  responses?: SavedResponse[];
}
export interface SavedResponse {
  QuestionID: string;
  SelectedOptionID?: string;
  TextAnswer?: string;
}