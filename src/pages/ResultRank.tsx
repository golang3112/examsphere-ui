import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

export default function ResultRank() {
  // Mock Data extracted for clean JSX
  const recentResults = [
    { subject: 'Calculus I', score: '94%', status: 'success' },
    { subject: 'Physics Mechanics', score: '67%', status: 'warning' },
    { subject: 'English Grammar', score: '81%', status: 'success' },
  ];

  const leaderboardData = [
    { rank: 1, name: 'Priya Kapoor', score: '285/300', accuracy: '95%', time: '2h 44m', badgeLabel: 'Gold', badgeColor: 'amber', isMe: false },
    { rank: 2, name: 'Arjun Mehta', score: '272/300', accuracy: '90.7%', time: '2h 58m', badgeLabel: 'Silver', badgeColor: 'gray', isMe: false },
    { rank: 3, name: 'Sneha Iyer', score: '265/300', accuracy: '88.3%', time: '2h 50m', badgeLabel: 'Bronze', badgeColor: 'pink', isMe: false },
    { rank: 42, name: 'You (Rahul Sharma)', score: '186/300', accuracy: '62%', time: '3h 0m', badgeLabel: 'Top 15%', badgeColor: 'purple', isMe: true },
  ];

  return (
    <div className="max-w-full mx-auto space-y-6">
      
      {/* ===== TOP SECTION: CARDS ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Global Rank Card */}
        <Card>
          <div className="flex items-center gap-6">
            <div className="text-center shrink-0">
              <div className="text-5xl font-extrabold text-[#6c63ff] font-mono tracking-tight">#42</div>
              <div className="text-xs text-slate-500 mt-1 uppercase tracking-wide font-medium">Global Rank</div>
            </div>
            <div className="flex-1">
              <div className="text-[14px] font-semibold text-slate-900 mb-2">Your standing</div>
              <div className="text-[13px] text-slate-600 leading-relaxed">
                You're in the <strong className="text-slate-900 font-semibold">top 15%</strong> of all 285 students who took this exam. Keep going!
              </div>
              <div className="mt-3 flex items-center gap-2">
                <Badge variant="purple">Top 15%</Badge>
                <Badge variant="green">Rising ↑</Badge>
              </div>
            </div>
          </div>
        </Card>

        {/* Recent Exam Results */}
        <Card>
          <h2 className="text-[15px] font-semibold text-slate-900 mb-4">Recent Exam Results</h2>
          <div className="flex flex-col gap-3">
            {recentResults.map((result, idx) => (
              <div key={idx} className="flex justify-between items-center text-[13px] border-b border-gray-100 last:border-0 pb-2 last:pb-0">
                <span className="text-slate-700">{result.subject}</span>
                <span className={`font-bold font-mono ${result.status === 'success' ? 'text-emerald-500' : 'text-amber-500'}`}>
                  {result.score}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* ===== BOTTOM SECTION: LEADERBOARD ===== */}
      <Card>
        <h2 className="text-[15px] font-semibold text-slate-900 mb-4">Leaderboard — JEE Mock Test Series 4</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr>
                <th className="pb-3 px-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wide border-b border-gray-200">Rank</th>
                <th className="pb-3 px-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wide border-b border-gray-200">Student</th>
                <th className="pb-3 px-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wide border-b border-gray-200">Score</th>
                <th className="pb-3 px-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wide border-b border-gray-200">Accuracy</th>
                <th className="pb-3 px-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wide border-b border-gray-200">Time Taken</th>
                <th className="pb-3 px-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wide border-b border-gray-200">Badge</th>
              </tr>
            </thead>
            <tbody className="text-[13px]">
              {leaderboardData.map((row) => {
                
                // Determine styling for the rank number bubble
                let rankClass = "w-[26px] h-[26px] rounded-full flex items-center justify-center text-xs font-mono font-bold ";
                if (row.rank === 1) rankClass += "bg-amber-100 text-amber-600";
                else if (row.rank === 2) rankClass += "bg-slate-200 text-slate-600";
                else if (row.rank === 3) rankClass += "bg-pink-100 text-pink-600";
                else rankClass = "text-[#6c63ff] font-bold font-mono text-[14px]";

                return (
                  <tr key={row.rank} className={`border-b border-gray-100 last:border-0 ${row.isMe ? 'bg-[#faf9ff]' : 'hover:bg-slate-50'}`}>
                    <td className="py-3 px-3">
                      {row.rank <= 3 ? (
                        <div className={rankClass}>{row.rank}</div>
                      ) : (
                        <span className={rankClass}>#{row.rank}</span>
                      )}
                    </td>
                    <td className="py-3 px-3 text-slate-900">
                      {row.isMe ? <strong>{row.name}</strong> : row.name}
                    </td>
                    <td className="py-3 px-3">
                      <span className={`font-mono font-bold ${row.isMe ? 'text-[#6c63ff]' : 'text-emerald-500'}`}>
                        {row.score}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-600">{row.accuracy}</td>
                    <td className="py-3 px-3 text-slate-600">{row.time}</td>
                    <td className="py-3 px-3">
                      {/* Note: In your real Badge component, make sure it supports these variant names, 
                          or adjust the string mapping logic here to match your Badge variants. */}
                      {row.badgeColor === 'pink' ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-pink-100 text-pink-600">
                          {row.badgeLabel}
                        </span>
                      ) : (
                        <Badge variant={row.badgeColor as any}>{row.badgeLabel}</Badge>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

    </div>
  );
}