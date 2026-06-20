import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

export default function TeacherDashboard() {
  const navigate = useNavigate();

  return (
    <div className="max-w-full mx-auto space-y-6">
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="flex flex-col gap-1.5 p-4">
          <div className="w-9 h-9 rounded-lg bg-indigo-50 flex items-center justify-center text-lg mb-1">📝</div>
          <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">Exams Created</div>
          <div className="text-2xl font-bold font-mono text-slate-900">24</div>
          <div className="text-[11px] font-medium text-emerald-500">+2 this month</div>
        </Card>
        <Card className="flex flex-col gap-1.5 p-4">
          <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center text-lg mb-1">👥</div>
          <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">Students</div>
          <div className="text-2xl font-bold font-mono text-slate-900">342</div>
          <div className="text-[11px] font-medium text-emerald-500">+18 this week</div>
        </Card>
        <Card className="flex flex-col gap-1.5 p-4">
          <div className="w-9 h-9 rounded-lg bg-amber-50 flex items-center justify-center text-lg mb-1">📋</div>
          <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">Pending Essays</div>
          <div className="text-2xl font-bold font-mono text-slate-900">7</div>
          <div className="text-[11px] font-medium text-red-500">Needs attention</div>
        </Card>
        <Card className="flex flex-col gap-1.5 p-4">
          <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center text-lg mb-1">🎯</div>
          <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">Avg Class Score</div>
          <div className="text-2xl font-bold font-mono text-slate-900">71%</div>
          <div className="text-[11px] font-medium text-emerald-500">↑ 3% vs last</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* My Exams Table */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[15px] font-semibold text-slate-900">My Exams</h2>
            <Button size="sm" onClick={() => navigate('/teacher/create')}>+ New Exam</Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  <th className="pb-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wide border-b border-gray-200">Title</th>
                  <th className="pb-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wide border-b border-gray-200">Status</th>
                  <th className="pb-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wide border-b border-gray-200">Students</th>
                  <th className="pb-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wide border-b border-gray-200">Avg</th>
                </tr>
              </thead>
              <tbody className="text-[13px] text-slate-800">
                <tr className="hover:bg-slate-50 border-b border-gray-100 last:border-0">
                  <td className="py-3 pr-4">Calculus I Final</td>
                  <td className="py-3 pr-4"><Badge variant="green">Live</Badge></td>
                  <td className="py-3 pr-4">89</td>
                  <td className="py-3">74%</td>
                </tr>
                <tr className="hover:bg-slate-50 border-b border-gray-100 last:border-0">
                  <td className="py-3 pr-4">Physics Mid-Term</td>
                  <td className="py-3 pr-4"><Badge variant="amber">Scheduled</Badge></td>
                  <td className="py-3 pr-4">120</td>
                  <td className="py-3 text-slate-400">—</td>
                </tr>
                <tr className="hover:bg-slate-50 border-b border-gray-100 last:border-0">
                  <td className="py-3 pr-4">Chemistry Quiz 3</td>
                  <td className="py-3 pr-4"><Badge variant="gray">Draft</Badge></td>
                  <td className="py-3 pr-4 text-slate-400">—</td>
                  <td className="py-3 text-slate-400">—</td>
                </tr>
                <tr className="hover:bg-slate-50 border-b border-gray-100 last:border-0">
                  <td className="py-3 pr-4">English Essay Test</td>
                  <td className="py-3 pr-4"><Badge variant="red">Grading</Badge></td>
                  <td className="py-3 pr-4">67</td>
                  <td className="py-3 text-slate-400">—</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>

        {/* Pending Reviews */}
        <Card>
          <h2 className="text-[15px] font-semibold text-slate-900 mb-4">Essays Pending Review</h2>
          <div className="flex flex-col gap-3">
            {[
              { name: 'Arjun Mehta', test: 'English Essay Test · Q3' },
              { name: 'Sneha Iyer', test: 'English Essay Test · Q3' },
              { name: 'Rahul Sharma', test: 'English Essay Test · Q3' },
            ].map((student, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-gray-100">
                <div>
                  <div className="text-[13px] font-medium text-slate-900">{student.name}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{student.test}</div>
                </div>
                <Button size="sm" onClick={() => navigate('/teacher/grade')}>Grade →</Button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}