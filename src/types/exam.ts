export interface Exam {
  id: string;
  title: string;
  description?: string; // Made optional since it's not in your JSON
  duration_minutes: number;
  total_questions: number;
  passing_score: number;
  total_marks?: number; 
  user_id?: string;
  tags?: string[];
  attempts?:number;
  created_at: string;
  updated_at: string;
}

export interface PaginatedExams {
  data: Exam[];        
  total_rows: number;   
  total_pages: number;
  page: number;
  limit: number;        
}

