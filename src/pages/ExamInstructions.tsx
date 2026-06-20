import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { attemptService } from '../api/attemptService'; 
import type { Exam } from '../types/exam';

export default function ExamInstructions() {
  const location = useLocation();
  const navigate = useNavigate();

  const examId = location.state?.examId;
  
  // State Management
  const [step, setStep] = useState<1 | 2>(1);
  const [examData, setExamData] = useState<Exam | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isStarting, setIsStarting] = useState(false);
  
  // User Preferences & Agreements
  const [language, setLanguage] = useState('English');
  const [hasAgreed, setHasAgreed] = useState(false);

  // 1. Fetch exam details on load
  useEffect(() => {
    if (!examId) {
      navigate('/exams', { replace: true });
      return;
    }
    try{
      const fetchMetaData = async () =>{
        const examMetaData = await attemptService.getExamMetaData(examId)
        setExamData(examMetaData)
        setIsLoading(false)
      }
      fetchMetaData()
    }catch(err){
      console.error("Failed to fetch exam", err);
      alert("Failed to load exam details.");
      navigate(-1);
    }
  }, [examId, navigate]);

  // 2. Handle Starting the Exam
  const handleStartExam = async () => {
    if (!examData || !hasAgreed) return;
    setIsStarting(true);

    // A. Request Native Browser Fullscreen (F11 Style)
    try {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
    } catch (err) {
      console.warn("Fullscreen request was denied:", err);
    }

    // B. Start the attempt via API
    try {
      const attemptData = await attemptService.startAttempt(examData.id);
      
      // C. Navigate to the engine, passing the attempt data (Zero-Load Handoff)
      navigate(`/exam-engine?examId=${examData.id}`, { 
        state: { initialAttemptData: attemptData },
        replace: true 
      });
    } catch (error) {
      alert("Failed to start exam. Please try again.");
      setIsStarting(false);
      if (document.fullscreenElement) document.exitFullscreen();
    }
  };

  if (isLoading || !examData) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#6c63ff] border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col bg-white font-sans">
      
      {/* HEADER */}
      <header className="flex h-14 items-center justify-between border-b bg-[#f8f9fa] px-6">
        <h1 className="text-[15px] font-bold text-slate-800">{examData.title}</h1>
        <div className="text-sm font-medium text-slate-500">Instruction Page</div>
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="flex flex-1 overflow-hidden">
        
        {/* === LEFT SIDEBAR === */}
        <aside className="w-80 border-r bg-slate-50 p-6 overflow-y-auto">
          {step === 1 ? (
            <div className="animate-in fade-in slide-in-from-left-4 duration-300">
              <h2 className="mb-4 text-sm font-bold text-slate-800">Please read the instructions carefully</h2>
              
              <div className="mb-6">
                <label className="mb-2 block text-xs font-semibold text-slate-600">Choose your default language:</label>
                <select 
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full rounded border border-slate-300 p-2 text-sm outline-none focus:border-[#6c63ff] focus:ring-1 focus:ring-[#6c63ff]"
                >
                  <option value="English">English</option>
                  <option value="Hindi">Hindi</option>
                </select>
              </div>

              <div className="rounded border border-red-100 bg-red-50 p-3 text-xs text-red-800">
                <span className="font-bold">Please note</span> all questions will appear in your default language. This language can be changed for a particular question later on.
              </div>
            </div>
          ) : (
            <div className="animate-in fade-in slide-in-from-left-4 duration-300">
              <div className="mb-6 border-b border-slate-200 pb-4">
                <h2 className="text-lg font-bold text-slate-800 mb-1">{examData.title}</h2>
                <div className="flex items-center justify-between text-sm text-slate-600 mt-3">
                  <span className="font-semibold">Duration:</span>
                  <span>{examData.duration_minutes} mins</span>
                </div>
                <div className="flex items-center justify-between text-sm text-slate-600 mt-1">
                  <span className="font-semibold">Maximum Marks:</span>
                  <span>{examData.total_marks || 'N/A'}</span>
                </div>
              </div>

              <h3 className="text-sm font-bold text-slate-800 mb-2">Read the following instructions carefully.</h3>
              <p className="text-xs text-slate-600 mb-4">
                The test contains questions based on standard curriculum. Ensure you manage your time effectively.
              </p>
            </div>
          )}
        </aside>

        {/* === RIGHT MAIN CONTENT === */}
        <section className="flex-1 overflow-y-auto p-8">
          {step === 1 ? (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300 max-w-4xl">
              <h2 className="mb-6 text-xl font-bold text-slate-800 underline decoration-slate-300 underline-offset-4">General Instructions:</h2>
              
              <ol className="list-decimal pl-5 space-y-4 text-[14px] text-slate-700">
                <li>Total duration of the examination is <strong>{examData.duration_minutes} minutes</strong>.</li>
                <li>The clock will be set at the server. The countdown timer in the top right corner of screen will display the remaining time available for you to complete the examination.</li>
                <li>
                  The Question Palette displayed on the right side of screen will show the status of each question using one of the following symbols:
                  <ul className="mt-3 space-y-3 pl-2 list-none">
                    <li className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-sm border bg-slate-200 text-slate-600">1</div>
                      <span>You have not visited the question yet.</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-red-500 text-white">2</div>
                      <span>You have not answered the question.</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-green-500 text-white">3</div>
                      <span>You have answered the question.</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-600 text-white">4</div>
                      <span>You have NOT answered the question, but have marked the question for review.</span>
                    </li>
                  </ul>
                </li>
                <li>You can click on the "&gt;" arrow which appears to the left of question palette to collapse the question palette thereby maximizing the question window.</li>
                <li>
                  <strong>Navigating to a Question:</strong> To answer a question, do the following:
                  <ul className="list-disc pl-5 mt-2 space-y-1 text-slate-600">
                    <li>Click on the question number in the Question Palette to go to that question directly.</li>
                    <li>Click on <strong>Save & Next</strong> to save your answer for the current question and then go to the next question.</li>
                  </ul>
                </li>
              </ol>
            </div>
          ) : (
            <div className="animate-in fade-in slide-in-from-right-4 duration-300 max-w-4xl h-full flex flex-col">
              <h2 className="mb-6 text-xl font-bold text-slate-800 underline decoration-slate-300 underline-offset-4">Exam Summary:</h2>
              
              <div className="rounded-md border border-slate-200 overflow-hidden mb-8">
                <table className="w-full text-left text-sm text-slate-600">
                  <thead className="bg-slate-100 text-slate-700">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Section Name</th>
                      <th className="px-4 py-3 font-semibold text-center">No. of Questions</th>
                      <th className="px-4 py-3 font-semibold text-center">Marks</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-slate-200">
                      <td className="px-4 py-3">General Section</td>
                      <td className="px-4 py-3 text-center">{examData.total_questions || 'TBD'}</td>
                      <td className="px-4 py-3 text-center">{examData.total_marks || 'N/A'}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Push checkbox to the bottom of the content area */}
              <div className="mt-auto border-t border-slate-200 pt-6">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="mt-0.5 relative flex items-center justify-center">
                    <input 
                      type="checkbox" 
                      className="peer sr-only"
                      checked={hasAgreed}
                      onChange={(e) => setHasAgreed(e.target.checked)}
                    />
                    <div className="h-5 w-5 rounded border-2 border-slate-300 bg-white transition peer-checked:border-[#6c63ff] peer-checked:bg-[#6c63ff] group-hover:border-[#6c63ff]"></div>
                    <svg className="absolute w-3 h-3 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 5L4.5 8.5L13 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span className="text-[13px] text-slate-700 leading-relaxed font-medium">
                    I have read and understood the instructions. All computer hardware allotted to me are in proper working condition. I declare that I am not in possession of / not wearing / not carrying any prohibited gadget like mobile phone, bluetooth devices etc. /any prohibited material with me into the Examination Hall. I agree that in case of not adhering to the instructions, I shall be liable to be debarred from this Test and/or to disciplinary action, which may include ban from future Tests / Examinations.
                  </span>
                </label>
              </div>

            </div>
          )}
        </section>
      </main>

      {/* FOOTER NAVIGATION BAR */}
      <footer className="flex h-16 shrink-0 items-center justify-between border-t bg-white px-8 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <button
          onClick={() => setStep(1)}
          disabled={step === 1}
          className="rounded border border-slate-300 px-6 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>

        {step === 1 ? (
          <button
            onClick={() => setStep(2)}
            className="rounded bg-[#6c63ff] px-8 py-2 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#5b52e0]"
          >
            Next
          </button>
        ) : (
          <button
            onClick={handleStartExam}
            disabled={!hasAgreed || isStarting}
            className={`rounded px-8 py-2 text-sm font-bold text-white shadow-sm transition-colors ${
              hasAgreed && !isStarting 
                ? 'bg-[#6c63ff] hover:bg-[#5b52e0]' 
                : 'bg-slate-300 cursor-not-allowed text-slate-500'
            }`}
          >
            {isStarting ? 'Preparing Engine...' : 'I am ready to begin'}
          </button>
        )}
      </footer>
    </div>
  );
}