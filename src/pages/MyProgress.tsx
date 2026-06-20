import { Card } from '../components/ui/Card';

export default function MyProgress() {
  // Mock data to keep the JSX clean
  const trendData = [
    { label: 'E1', height: 52 },
    { label: 'E2', height: 42 },
    { label: 'E3', height: 48 },
    { label: 'E4', height: 38 },
    { label: 'E5', height: 56 },
    { label: 'E6', height: 50 },
    { label: 'E7', height: 58 },
    { label: 'E8', height: 60, active: true },
  ];

  const subjectData = [
    { name: 'Mathematics', score: 78 },
    { name: 'Physics', score: 65 },
    { name: 'Chemistry', score: 82 },
    { name: 'Biology', score: 91 },
    { name: 'English', score: 70 },
  ];

  const peerData = [
    { range: '0-40%', percent: 12, height: 30, active: false },
    { range: '41-60%', percent: 28, height: 55, active: false },
    { range: '61-80%', percent: 35, height: 80, active: true },
    { range: '81-90%', percent: 18, height: 48, active: false },
    { range: '91-100%', percent: 7, height: 28, active: false },
  ];

  return (
    <div className="max-w-full mx-auto space-y-6">
      
      {/* ===== TOP STATS GRID ===== */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="flex flex-col gap-1.5 p-4">
          <div className="w-9 h-9 rounded-lg bg-indigo-50 flex items-center justify-center text-lg mb-1">📊</div>
          <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">Tests Completed</div>
          <div className="text-2xl font-bold font-mono text-slate-900">18</div>
        </Card>
        <Card className="flex flex-col gap-1.5 p-4">
          <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center text-lg mb-1">✅</div>
          <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">Best Score</div>
          <div className="text-2xl font-bold font-mono text-slate-900">94%</div>
        </Card>
        <Card className="flex flex-col gap-1.5 p-4">
          <div className="w-9 h-9 rounded-lg bg-amber-50 flex items-center justify-center text-lg mb-1">⏱</div>
          <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">Total Time</div>
          <div className="text-2xl font-bold font-mono text-slate-900">42h</div>
        </Card>
        <Card className="flex flex-col gap-1.5 p-4">
          <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center text-lg mb-1">📈</div>
          <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">Accuracy</div>
          <div className="text-2xl font-bold font-mono text-slate-900">72%</div>
        </Card>
      </div>

      {/* ===== MIDDLE CHARTS GRID ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Score Trend Bar Chart */}
        <Card>
          <h2 className="text-[15px] font-semibold text-slate-900 mb-6">Score Trend (Last 8 exams)</h2>
          <div className="flex items-end gap-1.5 h-20">
            {trendData.map((item, i) => (
              <div key={i} className="flex-1 flex flex-col items-center group">
                <div 
                  className={`w-full rounded-t-sm transition-opacity cursor-pointer ${item.active ? 'bg-[#6c63ff] opacity-100' : 'bg-[#6c63ff] opacity-70 group-hover:opacity-100'}`}
                  style={{ height: `${item.height}px` }} 
                />
                <div className="text-[10px] text-slate-400 mt-1.5 font-medium">{item.label}</div>
              </div>
            ))}
          </div>
        </Card>

        {/* Subject-wise Accuracy */}
        <Card>
          <h2 className="text-[15px] font-semibold text-slate-900 mb-4">Subject-wise Accuracy</h2>
          <div className="flex flex-col gap-3.5">
            {subjectData.map((subject, i) => (
              <div key={i}>
                <div className="flex justify-between text-[12px] mb-1">
                  <span className="text-slate-700 font-medium">{subject.name}</span>
                  <span className="font-semibold text-[#6c63ff]">{subject.score}%</span>
                </div>
                <div className="h-1.5 w-full bg-[#f0eeff] rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full bg-gradient-to-r from-[#6c63ff] to-[#a78bfa]" 
                    style={{ width: `${subject.score}%` }} 
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

      </div>

      {/* ===== BOTTOM HISTOGRAM ===== */}
      <Card>
        <h2 className="text-[15px] font-semibold text-slate-900 mb-6">Comparison with peers — Mathematics</h2>
        <div className="grid grid-cols-5 gap-1.5 items-end h-[120px] pb-4">
          {peerData.map((tier, i) => (
            <div key={i} className="flex flex-col items-center relative">
              
              {/* Highlight badge for current user's tier */}
              {tier.active && (
                <div className="absolute -top-7 text-[10px] font-bold text-[#6c63ff] whitespace-nowrap bg-white px-2 py-0.5 rounded shadow-sm border border-indigo-100">
                  You are here
                </div>
              )}
              
              {/* Bar */}
              <div 
                className={`w-full rounded-t-md ${tier.active ? 'bg-[#6c63ff]' : 'bg-[#ede9ff]'}`}
                style={{ height: `${tier.height}px` }}
              />
              
              {/* Labels */}
              <div className="text-[10px] text-slate-400 mt-1.5 font-medium">{tier.range}</div>
              <div className="text-[11px] text-slate-600 font-semibold">{tier.percent}%</div>
            </div>
          ))}
        </div>
      </Card>

    </div>
  );
}