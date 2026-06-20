import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Award, FileText, Loader2, LogOut } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { examService } from '../api/examService';
import type { Exam } from '../types/exam';
import { authService } from '../api/authService';

export default function Dashboard() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  
  const [exams, setExams] = useState<Exam[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [startingExamId, setStartingExamId] = useState<string | null>(null);

  // Fetch exams when the component mounts
  useEffect(() => {
    const fetchExams = async () => {
      try {
       const response = await examService.getExams();
        // Look closely here! We changed response.exams to response.data
        setExams(response.data || []);
      } catch (err) {
        setError('Failed to load exams. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchExams();
  }, []);

  const handleStartExam = async (examId: string) => {
    try {
      setStartingExamId(examId);
      const attemptData = await examService.startAttempt(examId);
      localStorage.setItem('active_attempt_id', attemptData.attempt_id );
      navigate(`/exam/${attemptData.attempt_id}`, { 
        state: { initialAttemptData: attemptData } 
      });
      
    } catch (err) {
      alert('Failed to start the exam. Please try again.');
      setStartingExamId(null);
    }
  };

  const handleLogout = async () => {
    await authService.logout();
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      

      {/* Main Content Area */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Available Exams</h2>
          <p className="mt-1 text-sm text-slate-500">Select an exam below to begin your attempt.</p>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="rounded-md bg-red-50 p-4 text-sm text-red-700 ring-1 ring-inset ring-red-600/20">
            {error}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !error && exams.length === 0 && (
          <div className="text-center py-12 rounded-xl border-2 border-dashed border-slate-300">
            <FileText className="mx-auto h-12 w-12 text-slate-400" />
            <h3 className="mt-2 text-sm font-semibold text-slate-900">No exams available</h3>
            <p className="mt-1 text-sm text-slate-500">Check back later for new assignments.</p>
          </div>
        )}

        {/* Exam Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {exams.map((exam) => (
            <div
              key={exam.id}
              className="flex flex-col justify-between overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200 transition-all hover:shadow-md"
            >
              <div className="p-6">
                <h3 className="text-lg font-semibold text-slate-900">{exam.title}</h3>
                <p className="mt-2 text-sm text-slate-600 line-clamp-2">
                  {exam.description}
                </p>
                
                <div className="mt-6 flex items-center gap-4 text-sm text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-slate-400" />
                    <span>{exam.duration_minutes} mins</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Award className="h-4 w-4 text-slate-400" />
                    <span>Pass: {exam.passing_score}%</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-slate-50 px-6 py-4">
                <button
                  onClick={() => handleStartExam(exam.id)}
                  disabled={startingExamId === exam.id}
                  className="flex w-full justify-center rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-70"
                >
                  {startingExamId === exam.id ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Starting...
                    </>
                  ) : (
                    'Start Exam'
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}