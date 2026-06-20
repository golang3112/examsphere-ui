import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

export default function CreateExam() {
  const inputClass = "w-full border border-gray-200 rounded-lg px-3 py-2 text-[13px] text-slate-800 outline-none transition-colors focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500";
  const labelClass = "block text-xs font-medium text-slate-500 mb-1.5";

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 items-start">
      
      {/* Left Column: Form Editor */}
      <div className="space-y-4">
        {/* Exam Details Card */}
        <Card>
          <h2 className="text-[15px] font-semibold text-slate-900 mb-4">Exam Details</h2>
          <div className="space-y-4">
            <div>
              <label className={labelClass}>Exam Title</label>
              <input type="text" className={inputClass} defaultValue="Mathematics — Calculus I Final" placeholder="Enter exam title" />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Subject</label>
                <select className={inputClass}>
                  <option>Mathematics</option>
                  <option>Physics</option>
                  <option>Chemistry</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Duration (Minutes)</label>
                <input type="number" className={inputClass} defaultValue="60" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Start Date</label>
                <input type="date" className={inputClass} defaultValue="2026-05-05" />
              </div>
              <div>
                <label className={labelClass}>Visibility</label>
                <select className={inputClass}>
                  <option>Public (Free)</option>
                  <option>Registered Only</option>
                  <option>Premium</option>
                </select>
              </div>
            </div>

            <div>
              <label className={labelClass}>Instructions</label>
              <textarea className={inputClass} rows={3} defaultValue="All answers are final. No negative marking. Calculator not allowed." />
            </div>
          </div>
        </Card>

        {/* Question Builder Card */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[15px] font-semibold text-slate-900">Questions (8 added)</h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">From Bank</Button>
              <Button size="sm">+ Add Question</Button>
            </div>
          </div>

          {/* Question Type Tabs */}
          <div className="flex flex-wrap gap-2 mb-4">
            {['MCQ', 'True / False', 'Multi-select', 'Short Answer', 'Essay / Long'].map((type, i) => (
              <button 
                key={type}
                className={`px-3.5 py-2 rounded-lg border-2 text-xs font-medium transition-colors ${
                  i === 0 ? 'border-indigo-500 text-indigo-600 bg-indigo-50' : 'border-gray-200 text-slate-500 hover:border-indigo-500 hover:text-indigo-600'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Active Question Editor */}
          <div className="bg-slate-50 border-2 border-dashed border-indigo-400 rounded-xl p-4">
            <div className="mb-4">
              <label className={labelClass}>Question Text</label>
              <textarea className={inputClass} rows={2} defaultValue="Find the derivative of f(x) = 3x² + 5x − 2" />
            </div>

            <div className="mb-4">
              <label className={labelClass}>Options (MCQ)</label>
              <div className="space-y-2">
                {[
                  { val: '6x + 5', correct: true },
                  { val: '3x + 5', correct: false },
                  { val: '6x − 2', correct: false },
                  { val: '3x² + 5', correct: false }
                ].map((opt, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded-full border-2 flex shrink-0 items-center justify-center ${opt.correct ? 'border-indigo-500' : 'border-gray-300'}`}>
                      {opt.correct && <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />}
                    </div>
                    <input type="text" className={inputClass} defaultValue={opt.val} />
                    {opt.correct && <Badge variant="green" className="shrink-0 text-[10px]">Correct</Badge>}
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <label className={labelClass}>Tags</label>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-2.5 py-1 bg-indigo-50 border border-indigo-100 rounded-full text-[11px] text-indigo-600 font-medium">Calculus</span>
                <span className="inline-flex items-center px-2.5 py-1 bg-indigo-50 border border-indigo-100 rounded-full text-[11px] text-indigo-600 font-medium">Derivatives</span>
                <input type="text" className={`${inputClass} w-32 py-1 h-7 text-[11px]`} placeholder="+ Add tag" />
              </div>
            </div>

            <div className="flex items-end gap-3 mt-4 pt-4 border-t border-gray-200">
              <div>
                <label className={labelClass}>Marks</label>
                <input type="number" className={`${inputClass} w-16`} defaultValue="2" />
              </div>
              <div>
                <label className={labelClass}>Difficulty</label>
                <select className={`${inputClass} w-28`}>
                  <option>Medium</option>
                  <option>Easy</option>
                  <option>Hard</option>
                </select>
              </div>
              <Button size="sm" className="ml-auto">Save Question</Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Right Column: Sticky Sidebar Preview */}
      <div className="space-y-4 sticky top-6">
        <Card>
          <h2 className="text-[15px] font-semibold text-slate-900 mb-3">Exam Summary</h2>
          <div className="flex flex-col gap-2 text-xs">
            <div className="flex justify-between"><span className="text-slate-500">Total Questions</span><span className="font-bold">8</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Total Marks</span><span className="font-bold">30</span></div>
            <div className="flex justify-between"><span className="text-slate-500">MCQ</span><span>6</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Essay</span><span className="text-amber-500">1 (manual)</span></div>
          </div>
          <Button className="w-full justify-center mt-5">Publish Exam</Button>
          <Button variant="outline" className="w-full justify-center mt-2">Save as Draft</Button>
        </Card>

        <Card>
          <h2 className="text-[15px] font-semibold text-slate-900 mb-3">Question List</h2>
          <div className="flex flex-col gap-1.5">
            {[
              { num: 'Q1', text: 'Find the limit of x² as x→0', active: false },
              { num: 'Q2', text: 'Derivative of sin(x) is...', active: false },
              { num: 'Q3', text: 'Find derivative of 3x² + 5x − 2', active: true },
            ].map((q) => (
              <div key={q.num} className={`flex items-center gap-2 p-2 rounded-lg border text-xs ${q.active ? 'bg-indigo-50 border-indigo-200' : 'bg-slate-50 border-transparent'}`}>
                <span className="font-bold text-indigo-600">{q.num}</span>
                <span className="flex-1 truncate">{q.text}</span>
                <Badge variant="gray" className="text-[10px]">2m</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>

    </div>
  );
}