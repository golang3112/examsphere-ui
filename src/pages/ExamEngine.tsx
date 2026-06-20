import { useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { Loader2, CheckCircle2, AlertCircle, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { examService } from '../api/examService';
import {attemptService} from '../api/attemptService'
import type { ExamAttempt, Question } from '../types/attempt';

export default function ExamEngine() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const location = useLocation();
  const initialAttemptData = location.state?.initialAttemptData as ExamAttempt | undefined;

  const [attempt, setAttempt] = useState<ExamAttempt | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  
  const [isLoading, setIsLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);

  

  // 1. Fetch the attempt data on load
  useEffect(() => {
    if (!id) return;

    // HELPER FUNCTION: Sets up the exam regardless of where data came from
    const initializeExam = (data: ExamAttempt) => {
      setAttempt(data);
      setAnswers(data.saved_responses || {});
      const startTime = new Date(data.started_at).getTime();
      const endTime = startTime + (data.duration_minutes * 60 * 1000);
      setTimeLeft(Math.max(0, Math.floor((endTime - Date.now()) / 1000)));
      setIsLoading(false);
    };

    // THE LOGIC BRANCH:
    if (initialAttemptData) {
      // SCENARIO A: Coming straight from the Dashboard. Zero network calls!
      initializeExam(initialAttemptData);
      
      // Crucial: Clear the location state so a refresh triggers SCENARIO B
      window.history.replaceState({}, document.title); 
    } else {
      // SCENARIO B: The user hit refresh. We MUST fetch from the backend.
      examService.getAttempt(id)
        .then(initializeExam)
        .catch(() => alert('Failed to load exam. Please refresh.'));
    }
  }, [id, initialAttemptData]);

  // 2. Timer Countdown Logic
  useEffect(() => {
    if (timeLeft === null || timeLeft <= 0) return;
    
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev && prev <= 1) {
          clearInterval(timer);
          handleAutoSubmit(); // Time is up!
          return 0;
        }
        return prev ? prev - 1 : 0;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  // 3. Handle Saving (For MCQs and Essays)
  const handleSaveAnswer = async (questionId: string, answerValue: string,isMCQ :boolean) => {
    console.log("handleSaveAnswer",questionId,answerValue)
    if (!id) return;

    setAnswers((prev) => ({ ...prev, [questionId]: answerValue }));
    setSaveStatus('saving');

    try {
      await attemptService.saveResponse(id, questionId, answerValue,isMCQ);
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    } catch (error) {
      setSaveStatus('error');
    }
  };

  const handleAutoSubmit = async () => {
    if (!id) return;
    setIsSubmitting(true);
    try {
      await attemptService.submitAttempt(id);
      alert('Time is up! Your exam has been auto-submitted.');
      navigate('/dashboard');
    } catch (e) {
      alert('Error auto-submitting exam.');
    }
  };

  const handleManualSubmit = async () => {
    if (!id) return;
    if (!window.confirm("Are you sure you want to submit? You cannot change your answers after this.")) return;

    setIsSubmitting(true);
    try {
      await attemptService.submitAttempt(id);
      alert('Exam submitted successfully!');
      navigate('/dashboard');
    } catch (error) {
      alert('Failed to submit exam. Please try again.');
      setIsSubmitting(false);
    }
  };

  // Helper to format seconds into MM:SS
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  if (isLoading || !attempt) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  const currentQuestion: Question = attempt.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === attempt.questions.length - 1;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Header */}
      <header className="bg-white shadow-sm ring-1 ring-slate-200 sticky top-0 z-10">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <div>
            <h1 className="text-lg font-bold text-slate-900">{attempt.title}</h1>
            
            {/* Real-time Save Indicator */}
            <div className="flex items-center text-sm font-medium mt-0.5">
              {saveStatus === 'saving' && <span className="text-slate-500 flex items-center"><Loader2 className="mr-1 h-3 w-3 animate-spin"/> Saving...</span>}
              {saveStatus === 'saved' && <span className="text-green-600 flex items-center"><CheckCircle2 className="mr-1 h-3 w-3"/> Saved</span>}
              {saveStatus === 'error' && <span className="text-red-600 flex items-center"><AlertCircle className="mr-1 h-3 w-3"/> Save Failed</span>}
            </div>
          </div>

          <div className="flex items-center gap-6">
            {/* Countdown Timer */}
            <div className={`flex items-center font-mono text-lg font-bold ${timeLeft && timeLeft < 300 ? 'text-red-600' : 'text-slate-700'}`}>
              <Clock className="mr-2 h-5 w-5" />
              {timeLeft !== null ? formatTime(timeLeft) : '--:--'}
            </div>

            <button
              onClick={handleManualSubmit}
              disabled={isSubmitting}
              className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 disabled:opacity-50"
            >
              {isSubmitting ? 'Submitting...' : 'Finish & Submit'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Question Area */}
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6">
        <div className="mb-6 flex items-center justify-between text-sm font-medium text-slate-500">
          <span>Question {currentQuestionIndex + 1} of {attempt.questions.length}</span>
          <span className="rounded-full bg-blue-100 px-3 py-1 text-blue-700">{currentQuestion.points} Points</span>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
          <h2 className="text-xl font-medium text-slate-900 mb-8 whitespace-pre-wrap">
            {currentQuestion.content}
          </h2>

          <div className="space-y-3">
            {/* CONDITIONAL RENDERING BASED ON QUESTION TYPE */}
            
            {currentQuestion.question_type === 'MCQ' && currentQuestion.options.map((option) => {
              const isSelected = answers[currentQuestion.id] === option.id;
              
              return (
                <label
                  key={option.id}
                  className={`flex cursor-pointer items-center rounded-lg border p-4 transition-colors ${
                    isSelected 
                      ? 'border-blue-600 bg-blue-50 ring-1 ring-blue-600' 
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="radio"
                    name={currentQuestion.id}
                    value={option.id}
                    checked={isSelected}
                    onChange={() => handleSaveAnswer(currentQuestion.id, option.id,true)}
                    className="h-4 w-4 border-slate-300 text-blue-600 focus:ring-blue-600"
                  />
                  <span className="ml-3 text-slate-900">{option.option_text}</span>
                </label>
              );
            })}

            {currentQuestion.question_type === 'ESSAY' && (
              <textarea
                value={answers[currentQuestion.id] || ''}
                onChange={(e) => setAnswers((prev) => ({ ...prev, [currentQuestion.id]: e.target.value }))}
                onBlur={(e) => handleSaveAnswer(currentQuestion.id, e.target.value,false)}
                placeholder="Type your answer here. It will auto-save when you click outside the box..."
                className="w-full h-48 rounded-lg border border-slate-300 p-4 text-slate-900 focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
              />
            )}
            
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="mt-8 flex items-center justify-between">
          <button
            onClick={() => setCurrentQuestionIndex((p) => Math.max(0, p - 1))}
            disabled={currentQuestionIndex === 0}
            className="flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 hover:bg-slate-50 disabled:opacity-50"
          >
            <ChevronLeft className="h-4 w-4" /> Previous
          </button>

          <button
            onClick={() => setCurrentQuestionIndex((p) => Math.min(attempt.questions.length - 1, p + 1))}
            disabled={isLastQuestion}
            className="flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 hover:bg-slate-50 disabled:opacity-50"
          >
            Next <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </main>
    </div>
  );
}