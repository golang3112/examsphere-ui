import type { Exam } from './exam';

export interface StudentStats {
  global_rank: number;
  exams_taken: number;
  average_score: number;
  streak_days: number;
}

export interface StudentDashboardResponse {
  stats: StudentStats;
  available_exams: Exam[];
  upcoming_exams: UpcomingExam[];
  top_performers: LeaderboardEntry[];

}

export interface UpcomingExam {
  id: string;
  title: string;
  start_time: string;
  duration_minutes: number;
  tags: string[];
}
export interface LeaderboardEntry {
  rank: number;
  user_id: string;
  name: string;
  initials: string;
  location: string;
  average_score: number;
  total_points: number;
  is_current_user: boolean;
}