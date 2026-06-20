import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { useAuthStore } from '../store/authStore';
import { useEffect, useState } from 'react';
import { studentService } from '../api/studentDashboardService';
import type { StudentDashboardResponse } from '../types/dashboard';

export default function StudentDashboard() {
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const [dashboardData, setDashboardData] = useState<StudentDashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const newCourses = [
  {
    id: '1',
    title: 'Advanced Biology',
    stats: '24 lessons · 8 exams',
    icon: '🧬',
    iconBg: 'bg-emerald-100',
  },
  {
    id: '2',
    title: 'Quantum Physics',
    stats: '18 lessons · 6 exams',
    icon: '💡',
    iconBg: 'bg-blue-100',
  },
];

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await studentService.getStudentDashboard();
        console.log(response);
        setDashboardData(response);
      } catch (error) {
        console.error('Failed to fetch dashboard:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  return (
    <div className="max-w-full mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">
            Good morning, {user?.first_name || 'Student'}! 👋
          </h1>
          <p className="text-sm text-slate-500 mt-1">You have 2 upcoming exams this week</p>
        </div>
        <Button onClick={() => navigate('/exams')}>Start Practice Exam</Button>
      </div>

      {/* Stats Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="flex flex-col gap-1.5 p-4">
              <div className="w-9 h-9 rounded-lg bg-gray-50 flex items-center justify-center text-lg mb-1">
                ⏳
              </div>
              <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">
                Loading...
              </div>
              <div className="text-2xl font-bold font-mono text-slate-900">-</div>
            </Card>
          ))}
        </div>
      ) : dashboardData ? (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="flex flex-col gap-1.5 p-4">
            <div className="w-9 h-9 rounded-lg bg-indigo-50 flex items-center justify-center text-lg mb-1">
              🏆
            </div>
            <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">
              Global Rank
            </div>
            <div className="text-2xl font-bold font-mono text-slate-900">
              #{dashboardData.stats.global_rank}
            </div>
            <div className="text-[11px] font-medium text-emerald-500">↑ 8 this week</div>
          </Card>

          <Card className="flex flex-col gap-1.5 p-4">
            <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center text-lg mb-1">
              📝
            </div>
            <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">
              Exams Taken
            </div>
            <div className="text-2xl font-bold font-mono text-slate-900">
              {dashboardData.stats.exams_taken}
            </div>
            <div className="text-[11px] font-medium text-emerald-500">+3 this month</div>
          </Card>

          <Card className="flex flex-col gap-1.5 p-4">
            <div className="w-9 h-9 rounded-lg bg-amber-50 flex items-center justify-center text-lg mb-1">
              ⭐
            </div>
            <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">
              Avg Score
            </div>
            <div className="text-2xl font-bold font-mono text-slate-900">
              {dashboardData.stats.average_score}%
            </div>
            <div className="text-[11px] font-medium text-emerald-500">↑ 5% vs last</div>
          </Card>

          <Card className="flex flex-col gap-1.5 p-4">
            <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center text-lg mb-1">
              🔥
            </div>
            <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">
              Streak
            </div>
            <div className="text-2xl font-bold font-mono text-slate-900">
              {dashboardData.stats.streak_days}d
            </div>
            <div className="text-[11px] font-medium text-emerald-500">Personal best!</div>
          </Card>
        </div>
      ) : (
        <div className="text-center text-slate-500">Failed to load dashboard data.</div>
      )}

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Free Exams List */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[15px] font-semibold text-slate-900">Free Exams Available</h2>
            <button
              onClick={() => navigate('/exams')}
              className="text-xs font-medium text-blue-600 hover:underline"
            >
              View all →
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {dashboardData?.available_exams && dashboardData.available_exams.length > 0 ? (
  dashboardData.available_exams.map((exam) => (
    <div
      key={exam.id}
      className="bg-white border border-gray-200 rounded-xl p-4 cursor-pointer hover:border-indigo-500 hover:shadow-lg transition-all relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-400" />
      <div className="flex items-start justify-between mt-1">
        <div>
          <div className="text-[13px] font-semibold mb-1">{exam.title}</div>
          <div className="text-[11px] text-slate-500">
            {exam.total_questions} questions · {exam.duration_minutes} mins
          </div>
        </div>
        <Badge variant="green">Free</Badge>
      </div>

      <div className="flex items-center gap-2 mt-3">
        {exam.tags?.map((tag) => (
          <Badge key={tag} variant="gray">
            {tag}
          </Badge>
        ))}
        <span className="ml-auto text-[11px] text-slate-400">
          {exam.attempts} attempts
        </span>
      </div>
    </div>
  ))
) : (
  // The Empty State UI
  <div className="col-span-full py-10 flex flex-col items-center justify-center bg-slate-50 border border-dashed border-slate-300 rounded-xl text-slate-500">
    <svg className="w-10 h-10 mb-3 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
    <p className="text-[13px] font-medium text-slate-600">No exams available</p>
    <p className="text-[11px] mt-1">You do not have any exams available at this time.</p>
  </div>
)}
          </div>
        </div>

        {/* Upcoming Exams */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[15px] font-semibold text-slate-900">Upcoming Exams</h2>
            <Badge variant="amber">{dashboardData?.upcoming_exams?.length || 0} soon</Badge>
          </div>
          
          <div className="flex flex-col gap-3">
            {!dashboardData?.upcoming_exams || dashboardData.upcoming_exams.length === 0 ? (
              <div className="text-sm text-slate-500 text-center py-6 bg-white border border-gray-200 rounded-lg">
                You have no upcoming scheduled exams.
              </div>
            ) : (
              dashboardData.upcoming_exams.map((exam) => {
                // Parse the date for the calendar badge
                const startDate = new Date(exam.start_time);
                const month = startDate.toLocaleString('default', { month: 'short' });
                const day = startDate.getDate().toString().padStart(2, '0');

                // Ensure tags exist to prevent .join() errors
                const tagString = exam.tags?.length > 0 ? exam.tags.join(' + ') : 'General';
                const durationHours = (exam.duration_minutes / 60).toFixed(1).replace('.0', '');

                return (
                  <div key={exam.id} className="bg-white border border-gray-200 rounded-lg p-4 flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-50 rounded flex items-center justify-center text-[11px] font-bold text-indigo-600 leading-tight text-center">
                      {month}<br/>{day}
                    </div>
                    <div className="flex-1">
                      <div className="text-[13px] font-semibold">{exam.title}</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        {tagString} · {durationHours} hrs
                      </div>
                    </div>
                    <Badge variant="purple">Registered</Badge>
                  </div>
                );
              })
            )}
          </div>
        

        {/* New courses*/}
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[15px] font-semibold text-slate-900">New Courses</h2>
          </div>
          <div className="flex flex-col gap-3">
            {!newCourses || newCourses.length === 0 ? (
              <div className="text-sm text-slate-500 text-center py-6 bg-white border border-gray-200 rounded-lg">
                New courses are comming soon...
              </div>
            ) : (
              newCourses.map((course) => {
                return (
                  <div 
                  key={course.id} 
                  className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-xl hover:border-indigo-500 hover:shadow-sm transition-all"
                >
                  {/* Icon Box */}
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-base shrink-0 ${course.iconBg}`}>
                    {course.icon}
                  </div>

                  {/* Text Content */}
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] font-semibold text-slate-900 truncate">
                      {course.title}
                    </div>
                    <div className="text-[11px] text-slate-500 truncate mt-0.5">
                      {course.stats}
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="shrink-0 ml-auto">
                      <Button size="sm" variant="outline" onClick={() => alert(`Enrolling in ${course.title}`)}>
                        Enroll
                      </Button>
                  </div>
                </div>
                      );
              })
            )}
          </div>
        </div>
      </div>

      
      {/* Leaderboard Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[15px] font-semibold text-slate-900">Top Performers — Global</h2>
          <button
            onClick={() => navigate('/leaderboard')}
            className="text-xs font-medium text-blue-600 hover:underline"
          >
            Full leaderboard →
          </button>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-[0_2px_12px_rgba(108,99,255,0.08)]">
          
          {dashboardData?.top_performers?.map((performer, index) => {
            
            // Logic to handle colors based on Rank
            let rankStyles = "bg-gray-100 text-gray-500";
            let avatarBg = "bg-slate-400";
            
            if (performer.rank === 1) {
              rankStyles = "bg-amber-100 text-amber-600";
              avatarBg = "bg-[#6c63ff]";
            } else if (performer.rank === 2) {
              rankStyles = "bg-slate-100 text-slate-500";
              avatarBg = "bg-[#10b981]";
            } else if (performer.rank === 3) {
              rankStyles = "bg-orange-100 text-orange-600";
              avatarBg = "bg-amber-500";
            }

            // Current User Styling Overrides
            if (performer.is_current_user) {
               rankStyles = "bg-[#ede9ff] text-[#6c63ff]";
               avatarBg = "bg-[#6c63ff]";
            }

            return (
              <div 
                key={performer.user_id} 
                className={`flex items-center gap-3 py-2.5 
                  ${performer.is_current_user 
                    ? "px-2 border-[1.5px] border-dashed border-[#6c63ff] bg-[#ede9ff]/50 rounded-lg mt-2" 
                    : "border-b border-gray-100 last:border-0"}`
                }
              >
                {/* Rank Badge */}
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm font-mono shrink-0 ${rankStyles}`}>
                  {performer.rank}
                </div>
                
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-[11px] font-semibold shrink-0 ${avatarBg}`}>
                  {performer.initials}
                </div>
                
                {/* User Info */}
                <div className="flex-1">
                  <div className={`text-[13px] ${performer.is_current_user ? 'font-semibold text-[#6c63ff]' : 'font-medium text-slate-900'}`}>
                    {performer.is_current_user ? `You (${performer.name})` : performer.name}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {performer.location} · {performer.average_score}% avg
                  </div>
                </div>
                
                {/* Points */}
                <div className="font-mono text-[13px] font-semibold text-[#6c63ff] ml-auto">
                  {performer.total_points.toLocaleString()} pts
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}