import { Card } from '../components/ui/Card';

export default function AdminDashboard() {
  return (
    <div className="max-w-full mx-auto space-y-6">
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="flex flex-col gap-1.5 p-4">
          <div className="w-9 h-9 rounded-lg bg-indigo-50 flex items-center justify-center text-lg mb-1">👥</div>
          <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">Total Users</div>
          <div className="text-2xl font-bold font-mono text-slate-900">4.2k</div>
          <div className="text-[11px] font-medium text-emerald-500">+124 this week</div>
        </Card>
        <Card className="flex flex-col gap-1.5 p-4">
          <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center text-lg mb-1">📝</div>
          <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">Active Exams</div>
          <div className="text-2xl font-bold font-mono text-slate-900">38</div>
          <div className="text-[11px] font-medium text-emerald-500">6 live now</div>
        </Card>
        <Card className="flex flex-col gap-1.5 p-4">
          <div className="w-9 h-9 rounded-lg bg-amber-50 flex items-center justify-center text-lg mb-1">🎓</div>
          <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">Teachers</div>
          <div className="text-2xl font-bold font-mono text-slate-900">24</div>
          <div className="text-[11px] font-medium text-emerald-500">2 pending approval</div>
        </Card>
        <Card className="flex flex-col gap-1.5 p-4">
          <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center text-lg mb-1">💰</div>
          <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">Revenue</div>
          <div className="text-2xl font-bold font-mono text-slate-900">₹48k</div>
          <div className="text-[11px] font-medium text-emerald-500">↑ 12% MoM</div>
        </Card>
      </div>

      {/* Lower Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Activity Feed */}
        <Card>
          <h2 className="text-[15px] font-semibold text-slate-900 mb-4">Recent Activity</h2>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2.5 text-xs">
              <div className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
              <span className="flex-1 text-slate-700">New student registered — <strong>Kavya Singh</strong></span>
              <span className="text-slate-400">2m ago</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs">
              <div className="w-2 h-2 rounded-full bg-indigo-500 shrink-0" />
              <span className="flex-1 text-slate-700">Exam published — <strong>JEE Mock Series 5</strong></span>
              <span className="text-slate-400">18m ago</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs">
              <div className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
              <span className="flex-1 text-slate-700">Teacher account pending — <strong>Dr. Amit Verma</strong></span>
              <span className="text-slate-400">1h ago</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs">
              <div className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
              <span className="flex-1 text-slate-700">Exam flagged for review — <strong>Chemistry Q18</strong></span>
              <span className="text-slate-400">3h ago</span>
            </div>
          </div>
        </Card>

        {/* Platform Health */}
        <Card>
          <h2 className="text-[15px] font-semibold text-slate-900 mb-4">Platform Health</h2>
          <div className="flex flex-col gap-4">
            
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-slate-600">Server Load</span>
                <span className="font-semibold text-emerald-500">42%</span>
              </div>
              <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full" style={{ width: '42%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-slate-600">DB Usage</span>
                <span className="font-semibold text-amber-500">68%</span>
              </div>
              <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-500 to-amber-400 rounded-full" style={{ width: '68%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-slate-600">Storage</span>
                <span className="font-semibold text-blue-500">55%</span>
              </div>
              <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full" style={{ width: '55%' }} />
              </div>
            </div>

          </div>
        </Card>
      </div>

    </div>
  );
}