// import { useState, useEffect, useRef } from 'react';
// import { useSearchParams, useNavigate } from 'react-router-dom';
// import { Card } from '../components/ui/Card';
// import { Badge } from '../components/ui/Badge';
// import { Button } from '../components/ui/Button';
// import type {  SafeQuestion,ExamSessionResponse } from '../types/attempt';
// import { attemptService } from '../api/attemptService';



// export default function TakeExam() {
//   const [searchParams] = useSearchParams();
//   const examId = searchParams.get('examId');
//   const navigate = useNavigate();

//   // 2. Data State Management
//   const [exam, setExam] = useState<ExamSessionResponse | null>(null);
//   const [questions, setQuestions] = useState<SafeQuestion[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [answers, setAnswers] = useState<Record<string, string>>({});
//   const [flagged, setFlagged] = useState<Set<string>>(new Set());
//   const [timeLeft, setTimeLeft] = useState(0);
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   // const debounceTimer = useRef<NodeJS.Timeout | null>(null);
//   const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

//   // 4. Fetch the Exam Data on Component Mount
//   useEffect(() => {
//     if (!examId) return;

//     const loadExam = async () => {
//       try {
//         setLoading(true);
//         const response = await attemptService.startAttempt(examId);
//         if (!response.attempt_id) throw new Error("Attempt id is missing");

//         setExam(response);
//         setQuestions(response.questions || []);

//         // RECOVERY: Pull from DB and merge with LocalStorage drafts
//         const recoveredAnswers: Record<string, string> = {};
//         response.questions?.forEach(q => {
//           const dbAnswer = q.id || q.content; // need to check
//           const localDraft = localStorage.getItem(`draft_${response.attempt_id}_q_${q.id}`);
          
//           // Local storage draft takes priority over DB if the browser crashed before syncing
//           if (localDraft) {
//             recoveredAnswers[q.id] = localDraft;
//           } else if (dbAnswer) {
//             recoveredAnswers[q.id] = dbAnswer;
//           }
//         });
//         setAnswers(recoveredAnswers);
//         setTimeLeft(response.duration_minutes * 60);
//       } catch (err) {
//         setError("Failed to load the exam.");
//       } finally {
//         setLoading(false);
//       }
//     };
//     loadExam();
//   }, [examId]);

//   const forceBackendSave = (questionId: string, answer: string, isMCQ: boolean) => {
//     if (!answer.trim() && !isMCQ) return; 
//     attemptService.saveResponse(exam?.attempt_id || "", questionId, answer, isMCQ).catch(err => {
//       console.error("Failed to auto-save to backend", err);
//     });
//   };

//   const handleSelectAnswer = (questionId: string, answer: string, isMCQ: boolean) => {
//     // A. Update UI Instantly
//     setAnswers(prev => ({ ...prev, [questionId]: answer }));
    
//     // B. LAYER 1: Save to browser hard drive instantly
//     localStorage.setItem(`draft_${exam?.attempt_id}_q_${questionId}`, answer);

//     if (isMCQ) {
//       // MCQs sync instantly
//       forceBackendSave(questionId, answer, true);
//     } else {
//       // C. LAYER 3: Lazy Sync Debounce (8 Seconds)
//       if (debounceTimer.current) clearTimeout(debounceTimer.current);
//       debounceTimer.current = setTimeout(() => {
//         forceBackendSave(questionId, answer, false);
//       }, 8000); 
//     }
//   };

//   useEffect(() => {
//     if (!exam?.attempt_id || isSubmitting) return;

//     // A. PREVENTION: Warn user on tab close
//     const handleBeforeUnload = (e: BeforeUnloadEvent) => {
//       if (timeLeft > 0) {
//         e.preventDefault();
//         e.returnValue = ''; // Required for Chrome pop-up
//       }
//     };

//     // B. LAST GASP: Fire beacon if they close anyway
//     const handleVisibilityChange = () => {
//       if (document.visibilityState === 'hidden') {
//         const payload = JSON.stringify({
//           event_type: "TAB_CLOSED_OR_HIDDEN",
//           metadata: { timestamp: new Date().toISOString() }
//         });
//         const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1';
//         const blob = new Blob([payload], { type: 'application/json' });
        
//         // This fires in the background even as the tab is destroyed
//         navigator.sendBeacon(`${baseUrl}/attempts/${exam.attempt_id}/proctor-event`, blob);
//       }
//     };

//     window.addEventListener('beforeunload', handleBeforeUnload);
//     document.addEventListener('visibilitychange', handleVisibilityChange);

//     return () => {
//       window.removeEventListener('beforeunload', handleBeforeUnload);
//       document.removeEventListener('visibilitychange', handleVisibilityChange);
//     };
//   }, [exam?.attempt_id, timeLeft, isSubmitting]);

//   const executeSubmission = async (isAutoSubmit = false) => {
//     try {
//       setIsSubmitting(true);
//       // Optional: Clear any pending debounces before final submit
//       if (debounceTimer.current) clearTimeout(debounceTimer.current);
      
//       const res = await attemptService.submitAttempt(exam?.attempt_id || "");
      
//       // Clean up local storage drafts on success
//       questions.forEach(q => localStorage.removeItem(`draft_${exam?.attempt_id}_q_${q.id}`));
      
//       alert(isAutoSubmit ? "Time is up! Exam auto-submitted." : `${res.message}`);
//       navigate('/student-dashboard');
//     } catch (err) {
//       setIsSubmitting(false);
//       alert("Failed to submit exam.");
//     }
//   };

//   useEffect(() => {
//     if (loading || timeLeft <= 0 || isSubmitting || !exam) return;
    
//     // Auto-submit when time hits 0
//     if (timeLeft === 1) {
//       executeSubmission(true);
//       return;
//     }

//     const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
//     return () => clearInterval(timer);
//   }, [loading, timeLeft, isSubmitting, exam]);

//   // 5. Timer Logic (Only runs when not loading)
//   useEffect(() => {
//     if (loading || timeLeft <= 0) return;
//     const timer = setInterval(() => setTimeLeft((prev) => Math.max(0, prev - 1)), 1000);
//     return () => clearInterval(timer);
//   }, [loading, timeLeft]);

//   const formatTime = (seconds: number) => {
//     const m = Math.floor(seconds / 60).toString().padStart(2, '0');
//     const s = (seconds % 60).toString().padStart(2, '0');
//     return `${m}:${s}`;
//   };

  

//   const toggleFlag = (questionId: string) => {
//     setFlagged(prev => {
//       const newFlags = new Set(prev);
//       if (newFlags.has(questionId)) newFlags.delete(questionId);
//       else newFlags.add(questionId);
//       return newFlags;
//     });
//   };

//   const handleSubmit = async () => {
//     if (window.confirm('Are you sure you want to submit your exam?')) {
//       try {
        
//         // In the future, this will hit your Submit Endpoint:
//         const examResponse =await attemptService.submitAttempt(exam?.attempt_id || "")
//         alert(`${examResponse.message} Answered: ${answeredCount}/${TOTAL_QUESTIONS}`);
//         navigate('/student-dashboard');
//       } catch (err) {
//         alert("Failed to submit exam. Please try again.");
//       }
//     }
//   };

//   // Safety Checks for rendering
//   if (loading) return <div className="p-10 text-center text-slate-500 font-medium animate-pulse">Loading exam environment...</div>;
//   if (error) return <div className="p-10 text-center text-red-500 font-medium">{error}</div>;
//   if (!exam || questions.length === 0) return <div className="p-10 text-center text-slate-500">This exam currently has no questions.</div>;

//   // Derived Variables
//   const currentQ = questions[currentIndex];
//   const TOTAL_QUESTIONS = questions.length;
//   const answeredCount = Object.keys(answers).length;

//   return (
//     <div className="max-w-full mx-auto space-y-4">
      
//       {/* ===== HEADER ===== */}
//       <Card className="flex items-center justify-between py-3.5 px-5">
//         <div>
//           <div className="text-[15px] font-bold text-slate-900">{exam.title}</div>
//           <div className="text-xs text-slate-500 mt-0.5">Question {currentIndex + 1} of {TOTAL_QUESTIONS}</div>
//         </div>
//         <div className="flex items-center gap-5">
//           <div>
//             <div className="text-[10px] text-slate-500 font-medium mb-0.5 tracking-wide">TIME LEFT</div>
//             <div className={`text-2xl font-mono font-bold tracking-widest ${timeLeft < 300 ? 'text-red-500 animate-pulse' : 'text-slate-800'}`}>
//               {formatTime(timeLeft)}
//             </div>
//           </div>
//           <Button variant="danger" size="sm" onClick={handleSubmit}>Submit Exam</Button>
//         </div>
//       </Card>

//       <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-5 items-start">
        
//         {/* ===== LEFT: QUESTION PANEL ===== */}
//         <Card className="flex flex-col min-h-[500px]">
//           {/* Question Metadata */}
//           <div className="flex items-center gap-2 mb-4">
//             <Badge variant="blue">Q{currentIndex + 1}</Badge>
//             <Badge variant="gray">{currentQ.points} marks</Badge>
//             <button 
//               onClick={() => toggleFlag(currentQ.id)}
//               className={`ml-auto text-xs font-medium hover:underline flex items-center gap-1 transition-colors ${flagged.has(currentQ.id) ? 'text-amber-600' : 'text-amber-400 hover:text-amber-600'}`}
//             >
//               {flagged.has(currentQ.id) ? '⚑ Flagged' : '⚑ Flag question'}
//             </button>
//           </div>

//           {/* Question Text */}
//           <div className="text-[15px] font-medium leading-relaxed text-slate-900 mb-6">
//             {currentQ.content}
//           </div>
//           {/* Answer Input Area */}
//           <div className="mb-8">
//             {currentQ.type === 'ESSAY' ? (
//               // Render a Text Area for Essay Questions
//               <textarea
//                 className="w-full h-40 p-4 border-2 border-gray-200 rounded-xl focus:border-[#6c63ff] focus:ring-1 focus:ring-[#6c63ff] outline-none resize-none transition-all"
//                 placeholder="Type your essay answer here..."
//                 value={answers[currentQ.id] || ''}
//                 onChange={(e) => handleSelectAnswer(currentQ.id, e.target.value,false)}
//                 onBlur={(e) => forceBackendSave(currentQ.id, e.target.value, false)}
//               />
//             ) : (
//               // Render Multiple Choice Options for MCQ Questions
//               <div className="space-y-2">
//                 {currentQ.options?.map((opt) => {
//                   const isSelected = answers[currentQ.id] === opt.id;
//                   return (
//                     <div 
//                       key={opt.id}
//                       onClick={() => handleSelectAnswer(currentQ.id, opt.id,true)}
//                       className={`flex items-center gap-3 p-3 border-2 rounded-xl cursor-pointer transition-all ${
//                         isSelected 
//                           ? 'border-[#6c63ff] bg-[#ede9ff]/50' 
//                           : 'border-gray-200 hover:border-[#6c63ff] hover:bg-slate-50'
//                       }`}
//                     >
//                       <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${isSelected ? 'border-[#6c63ff] bg-[#6c63ff]' : 'border-gray-300'}`}>
//                         {isSelected && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
//                       </div>
//                       <span className="text-[13px] text-slate-800">{opt.option_text}</span>
//                     </div>
//                   );
//                 })}
//               </div>
//             )}
//           </div>

//           {/* Bottom Navigation */}
//           <div className="flex gap-2 mt-auto pt-4 border-t border-gray-100">
//             <Button 
//               variant="outline" 
//               size="sm" 
//               onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))} 
//               disabled={currentIndex === 0}
//             >
//               ← Previous
//             </Button>
//             <Button 
//               className="ml-auto bg-[#6c63ff] hover:bg-[#5b52e0] text-white" 
//               size="sm" 
//               onClick={() => setCurrentIndex(prev => Math.min(TOTAL_QUESTIONS - 1, prev + 1))}
//               disabled={currentIndex === TOTAL_QUESTIONS - 1}
//             >
//               Next →
//             </Button>
//           </div>
//         </Card>

//         {/* ===== RIGHT: SIDEBAR ===== */}
//         <div className="space-y-4">
          
//           {/* Question Navigator */}
//           <Card>
//             <h2 className="text-[13px] font-semibold text-slate-900 mb-3">Question Navigator</h2>
            
//             {/* Grid */}
//             <div className="grid grid-cols-8 gap-1.5 mb-4">
//               {questions.map((q, idx) => {
//                 const isCurrent = currentIndex === idx;
//                 const isAnswered = answers[q.id];
//                 const isFlagged = flagged.has(q.id);
                
//                 let btnClass = "bg-gray-100 text-gray-500 border-gray-200 hover:border-gray-300"; // Unattempted
//                 if (isCurrent) btnClass = "bg-[#6c63ff] text-white border-[#6c63ff]";
//                 else if (isAnswered) btnClass = "bg-emerald-100 text-emerald-700 border-emerald-200";
//                 else if (isFlagged) btnClass = "bg-amber-100 text-amber-700 border-amber-200";

//                 return (
//                   <button
//                     key={q.id}
//                     onClick={() => setCurrentIndex(idx)}
//                     className={`h-8 rounded-md text-[11px] font-semibold border-[1.5px] transition-all flex items-center justify-center ${btnClass}`}
//                   >
//                     {idx + 1}
//                   </button>
//                 );
//               })}
//             </div>

//             {/* Legend */}
//             <div className="grid grid-cols-2 gap-2 mt-4 text-[11px] text-slate-500">
//               <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-emerald-100 border border-emerald-200" /> Answered</div>
//               <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-amber-100 border border-amber-200" /> Flagged</div>
//               <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-[#6c63ff]" /> Current</div>
//               <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-gray-100 border border-gray-200" /> Unattempted</div>
//             </div>
//           </Card>

//           {/* Exam Summary */}
//           <Card>
//             <h2 className="text-[13px] font-semibold text-slate-900 mb-3">Exam Summary</h2>
            
//             {/* Donut Chart Row */}
//             <div className="flex items-center gap-3 mb-4">
//               <div className="relative w-20 h-20 flex-shrink-0">
//                 <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
//                   <circle cx="40" cy="40" r="30" fill="none" stroke="#f0eeff" strokeWidth="10" />
//                   <circle 
//                     cx="40" cy="40" r="30" fill="none" stroke="#6c63ff" strokeWidth="10" strokeLinecap="round" 
//                     strokeDasharray={`${(answeredCount / Math.max(TOTAL_QUESTIONS, 1)) * 188.5} 188.5`}
//                     className="transition-all duration-500 ease-out"
//                   />
//                 </svg>
//                 <div className="absolute inset-0 flex flex-col items-center justify-center">
//                   <span className="text-[13px] font-bold text-[#6c63ff]">{answeredCount}/{TOTAL_QUESTIONS}</span>
//                   <span className="text-[9px] text-slate-400">done</span>
//                 </div>
//               </div>
//               <div>
//                 <div className="text-xs font-medium text-slate-900 mb-1">Progress</div>
//                 <div className="text-[11px] text-slate-500">{Math.round((answeredCount / Math.max(TOTAL_QUESTIONS, 1)) * 100)}% complete</div>
//               </div>
//             </div>

//             {/* Stats List */}
//             <div className="flex flex-col gap-1.5 text-[11px] text-slate-500">
//               <div className="flex justify-between"><span>Answered</span><span className="font-semibold text-emerald-600">{answeredCount}</span></div>
//               <div className="flex justify-between"><span>Flagged for review</span><span className="font-semibold text-amber-600">{flagged.size}</span></div>
//               <div className="flex justify-between"><span>Not visited</span><span className="font-semibold text-slate-400">{TOTAL_QUESTIONS - answeredCount}</span></div>
//             </div>
//           </Card>

//         </div>
//       </div>
//     </div>
//   );
// }

import { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate, useLocation } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import type { SafeQuestion, ExamSessionResponse } from '../types/attempt';
import { attemptService } from '../api/attemptService';

export default function TakeExam() {
  const [searchParams] = useSearchParams();
  const examId = searchParams.get('examId');
  const navigate = useNavigate();
  const location = useLocation();

  // 1. Fullscreen State Management
  const [isFullscreen, setIsFullscreen] = useState(true);

  // 2. Data State Management
  const [exam, setExam] = useState<ExamSessionResponse | null>(null);
  const [questions, setQuestions] = useState<SafeQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [flagged, setFlagged] = useState<Set<string>>(new Set());
  const [timeLeft, setTimeLeft] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Helper to safely exit browser fullscreen
  const handleExitFullscreen = () => {
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch((err) => console.warn(err));
    }
  };

  // Helper to setup the state (reusable for both router state and API fetch)
  const setupExamState = (response: ExamSessionResponse) => {
    setExam(response);
    setQuestions(response.questions || []);

    const recoveredAnswers: Record<string, string> = {};

    // 1. FIRST: Map the saved responses from the Go Backend
    if (response.responses) {
      response.responses.forEach(res => {
        const answerVal = res.SelectedOptionID || res.TextAnswer || '';
        if (answerVal) {
          recoveredAnswers[res.QuestionID] = answerVal;
        }
      });
    }

    // 2. SECOND: Check Local Storage (In case the browser crashed before syncing to DB)
    response.questions?.forEach(q => {
      const localDraft = localStorage.getItem(`draft_${response.attempt_id}_q_${q.id}`);
      if (localDraft) {
        // Local storage takes priority because it might be a newer unsaved draft
        recoveredAnswers[q.id] = localDraft; 
      }
    });

    setAnswers(recoveredAnswers);
    const startTimeMs = new Date(response.started_at).getTime();
    const durationMs = response.duration_minutes * 60 * 1000;
    const absoluteEndTimeMs = startTimeMs + durationMs;
    const currentTimeMs = Date.now();
    const remainingSeconds = Math.floor((absoluteEndTimeMs - currentTimeMs) / 1000);
    console.log({
  "1. Backend Started At String": response.started_at,
  "2. Browser Parsed Start Time": new Date(response.started_at).toLocaleString(),
  "3. Current Browser Time": new Date(currentTimeMs).toLocaleString(),
  "4. Calculated End Time": new Date(absoluteEndTimeMs).toLocaleString(),
  "5. Remaining Seconds": remainingSeconds
});
    if (remainingSeconds <= 0) {
      setTimeLeft(0);
      // Optional: If they refresh after time is up, auto-submit immediately
      // executeSubmission(true); 
    } else {
      setTimeLeft(remainingSeconds);
    }
    setLoading(false);
  };

  // 3. Fullscreen Event Listener
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // 4. Fetch the Exam Data on Component Mount
  useEffect(() => {
    // SCENARIO A: Data was passed directly from ExamInstructions (Zero Loading)
    if (location.state?.initialAttemptData) {
      setupExamState(location.state.initialAttemptData);
      // Clear the history state so a page refresh forces a real network fetch
      window.history.replaceState({}, document.title);
      return;
    }

    // SCENARIO B: No data passed, fetch/start from API (e.g., User refreshed the page)
    if (!examId) return;
    const loadExam = async () => {
      try {
        setLoading(true);
        const response = await attemptService.startAttempt(examId);
        if (!response.attempt_id) throw new Error("Attempt id is missing");
        setupExamState(response);
      } catch (err) {
        setError("Failed to load the exam.");
        setLoading(false);
      }
    };
    loadExam();
  }, [examId, location.state]);

  const forceBackendSave = (questionId: string, answer: string, isMCQ: boolean) => {
    if (!answer.trim() && !isMCQ) return; 
    attemptService.saveResponse(exam?.attempt_id || "", questionId, answer, isMCQ).catch(err => {
      console.error("Failed to auto-save to backend", err);
    });
  };

  const handleSelectAnswer = (questionId: string, answer: string, isMCQ: boolean) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
    localStorage.setItem(`draft_${exam?.attempt_id}_q_${questionId}`, answer);

    if (isMCQ) {
      forceBackendSave(questionId, answer, true);
    } else {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
      debounceTimer.current = setTimeout(() => {
        forceBackendSave(questionId, answer, false);
      }, 8000); 
    }
  };

  // Anti-Cheat & Unload logic
  useEffect(() => {
    if (!exam?.attempt_id || isSubmitting) return;

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (timeLeft > 0) {
        e.preventDefault();
        e.returnValue = ''; 
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        const payload = JSON.stringify({
          event_type: "TAB_CLOSED_OR_HIDDEN",
          metadata: { timestamp: new Date().toISOString() }
        });
        const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1';
        const blob = new Blob([payload], { type: 'application/json' });
        navigator.sendBeacon(`${baseUrl}/attempts/${exam.attempt_id}/proctor-event`, blob);
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [exam?.attempt_id, timeLeft, isSubmitting]);

  // Submission Logic
  const executeSubmission = async (isAutoSubmit = false) => {
    try {
      setIsSubmitting(true);
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
      
      const res = await attemptService.submitAttempt(exam?.attempt_id || "");
      
      questions.forEach(q => localStorage.removeItem(`draft_${exam?.attempt_id}_q_${q.id}`));
      
      alert(isAutoSubmit ? "Time is up! Exam auto-submitted." : `${res.message}`);
      
      // CRITICAL: Exit fullscreen before routing away
      handleExitFullscreen();
      navigate('/student-dashboard');
    } catch (err) {
      setIsSubmitting(false);
      alert("Failed to submit exam.");
    }
  };

  useEffect(() => {
    if (loading || timeLeft <= 0 || isSubmitting || !exam) return;
    
    if (timeLeft === 1) {
      executeSubmission(true);
      return;
    }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [loading, timeLeft, isSubmitting, exam]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const toggleFlag = (questionId: string) => {
    setFlagged(prev => {
      const newFlags = new Set(prev);
      if (newFlags.has(questionId)) newFlags.delete(questionId);
      else newFlags.add(questionId);
      return newFlags;
    });
  };

  const handleSubmit = async () => {
    if (window.confirm('Are you sure you want to submit your exam?')) {
      await executeSubmission(false);
    }
  };

  // Fullscreen Block UI
  if (!isFullscreen && !loading && !error && exam) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center bg-slate-900 px-4 text-center">
        <div className="max-w-md rounded-2xl bg-white p-8 shadow-2xl">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-600">
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="mb-2 text-2xl font-bold text-slate-900">Fullscreen Exited</h2>
          <p className="mb-8 text-slate-600">This exam must be taken in fullscreen mode. Your actions have been recorded. Please return to fullscreen to continue your exam.</p>
          <button 
            onClick={async () => await document.documentElement.requestFullscreen()}
            className="w-full rounded-xl bg-[#6c63ff] px-6 py-3.5 font-bold text-white transition-all hover:bg-[#5b52e0]"
          >
            Resume Fullscreen
          </button>
        </div>
      </div>
    );
  }

  // Safety Checks for rendering
  if (loading) return <div className="flex h-screen items-center justify-center text-slate-500 font-medium animate-pulse">Loading exam environment...</div>;
  if (error) return <div className="flex h-screen items-center justify-center text-red-500 font-medium">{error}</div>;
  if (!exam || questions.length === 0) return <div className="flex h-screen items-center justify-center text-slate-500">This exam currently has no questions.</div>;

  // Derived Variables
  const currentQ = questions[currentIndex];
  const TOTAL_QUESTIONS = questions.length;
  // Make sure we only count actual answers, not empty strings
  const answeredCount = Object.values(answers).filter(val => val.trim() !== '').length;

  return (
    <div className="max-w-full mx-auto space-y-4 p-4">
      {/* ===== HEADER ===== */}
      <Card className="flex items-center justify-between py-3.5 px-5">
        <div>
          <div className="text-[15px] font-bold text-slate-900">{exam.title}</div>
          <div className="text-xs text-slate-500 mt-0.5">Question {currentIndex + 1} of {TOTAL_QUESTIONS}</div>
        </div>
        <div className="flex items-center gap-5">
          <div>
            <div className="text-[10px] text-slate-500 font-medium mb-0.5 tracking-wide">TIME LEFT</div>
            <div className={`text-2xl font-mono font-bold tracking-widest ${timeLeft < 300 ? 'text-red-500 animate-pulse' : 'text-slate-800'}`}>
              {formatTime(timeLeft)}
            </div>
          </div>
          <Button variant="danger" size="sm" onClick={handleSubmit}>Submit Exam</Button>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-5 items-start">
        {/* ===== LEFT: QUESTION PANEL ===== */}
        <Card className="flex flex-col min-h-[500px]">
          {/* Question Metadata */}
          <div className="flex items-center gap-2 mb-4">
            <Badge variant="blue">Q{currentIndex + 1}</Badge>
            <Badge variant="gray">{currentQ.points} marks</Badge>
            <button 
              onClick={() => toggleFlag(currentQ.id)}
              className={`ml-auto text-xs font-medium hover:underline flex items-center gap-1 transition-colors ${flagged.has(currentQ.id) ? 'text-amber-600' : 'text-amber-400 hover:text-amber-600'}`}
            >
              {flagged.has(currentQ.id) ? '⚑ Flagged' : '⚑ Flag question'}
            </button>
          </div>

          {/* Question Text */}
          <div className="text-[15px] font-medium leading-relaxed text-slate-900 mb-6 whitespace-pre-wrap">
            {currentQ.content}
          </div>
          
          {/* Answer Input Area */}
          <div className="mb-8">
            {currentQ.type === 'ESSAY' ? (
              <textarea
                className="w-full h-40 p-4 border-2 border-gray-200 rounded-xl focus:border-[#6c63ff] focus:ring-1 focus:ring-[#6c63ff] outline-none resize-none transition-all"
                placeholder="Type your essay answer here..."
                value={answers[currentQ.id] || ''}
                onChange={(e) => handleSelectAnswer(currentQ.id, e.target.value, false)}
                onBlur={(e) => forceBackendSave(currentQ.id, e.target.value, false)}
              />
            ) : (
              <div className="space-y-2">
                {currentQ.options?.map((opt) => {
                  const isSelected = answers[currentQ.id] === opt.id;
                  return (
                    <div 
                      key={opt.id}
                      onClick={() => handleSelectAnswer(currentQ.id, opt.id, true)}
                      className={`flex items-center gap-3 p-3 border-2 rounded-xl cursor-pointer transition-all ${
                        isSelected 
                          ? 'border-[#6c63ff] bg-[#ede9ff]/50' 
                          : 'border-gray-200 hover:border-[#6c63ff] hover:bg-slate-50'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${isSelected ? 'border-[#6c63ff] bg-[#6c63ff]' : 'border-gray-300'}`}>
                        {isSelected && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                      </div>
                      <span className="text-[13px] text-slate-800">{opt.option_text}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Bottom Navigation */}
          <div className="flex gap-2 mt-auto pt-4 border-t border-gray-100">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))} 
              disabled={currentIndex === 0}
            >
              ← Previous
            </Button>
            <Button 
              className="ml-auto bg-[#6c63ff] hover:bg-[#5b52e0] text-white" 
              size="sm" 
              onClick={() => setCurrentIndex(prev => Math.min(TOTAL_QUESTIONS - 1, prev + 1))}
              disabled={currentIndex === TOTAL_QUESTIONS - 1}
            >
              Next →
            </Button>
          </div>
        </Card>

        {/* ===== RIGHT: SIDEBAR ===== */}
        <div className="space-y-4">
          <Card>
            <h2 className="text-[13px] font-semibold text-slate-900 mb-3">Question Navigator</h2>
            <div className="grid grid-cols-8 gap-1.5 mb-4">
              {questions.map((q, idx) => {
                const isCurrent = currentIndex === idx;
                const isAnswered = answers[q.id] && answers[q.id].trim() !== '';
                const isFlagged = flagged.has(q.id);
                
                let btnClass = "bg-gray-100 text-gray-500 border-gray-200 hover:border-gray-300"; 
                if (isCurrent) btnClass = "bg-[#6c63ff] text-white border-[#6c63ff]";
                else if (isAnswered) btnClass = "bg-emerald-100 text-emerald-700 border-emerald-200";
                else if (isFlagged) btnClass = "bg-amber-100 text-amber-700 border-amber-200";

                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-8 rounded-md text-[11px] font-semibold border-[1.5px] transition-all flex items-center justify-center ${btnClass}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            {/* Legend... (unchanged) */}
            <div className="grid grid-cols-2 gap-2 mt-4 text-[11px] text-slate-500">
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-emerald-100 border border-emerald-200" /> Answered</div>
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-amber-100 border border-amber-200" /> Flagged</div>
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-[#6c63ff]" /> Current</div>
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-gray-100 border border-gray-200" /> Unattempted</div>
            </div>
          </Card>

          <Card>
            <h2 className="text-[13px] font-semibold text-slate-900 mb-3">Exam Summary</h2>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-20 h-20 flex-shrink-0">
                <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
                  <circle cx="40" cy="40" r="30" fill="none" stroke="#f0eeff" strokeWidth="10" />
                  <circle 
                    cx="40" cy="40" r="30" fill="none" stroke="#6c63ff" strokeWidth="10" strokeLinecap="round" 
                    strokeDasharray={`${(answeredCount / Math.max(TOTAL_QUESTIONS, 1)) * 188.5} 188.5`}
                    className="transition-all duration-500 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[13px] font-bold text-[#6c63ff]">{answeredCount}/{TOTAL_QUESTIONS}</span>
                  <span className="text-[9px] text-slate-400">done</span>
                </div>
              </div>
              <div>
                <div className="text-xs font-medium text-slate-900 mb-1">Progress</div>
                <div className="text-[11px] text-slate-500">{Math.round((answeredCount / Math.max(TOTAL_QUESTIONS, 1)) * 100)}% complete</div>
              </div>
            </div>
            <div className="flex flex-col gap-1.5 text-[11px] text-slate-500">
              <div className="flex justify-between"><span>Answered</span><span className="font-semibold text-emerald-600">{answeredCount}</span></div>
              <div className="flex justify-between"><span>Flagged for review</span><span className="font-semibold text-amber-600">{flagged.size}</span></div>
              <div className="flex justify-between"><span>Not visited</span><span className="font-semibold text-slate-400">{TOTAL_QUESTIONS - answeredCount}</span></div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}