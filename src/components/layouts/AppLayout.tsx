import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, BookOpen, PenTool, Users, LogOut } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { authService } from '../../api/authService';

export const AppLayout = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  // Define navigation based on your actual React Router paths
  const navItems = [
    { path: '/student-dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['student', 'admin'] },
    { path: '/exams', label: 'Browse Exams', icon: BookOpen, roles: ['student'] },
    // { path: '/take-exam', label: 'Take Exam', icon: LayoutDashboard, roles: ['student'] },
    { path: '/my-progress', label: 'My Progress', icon: LayoutDashboard, roles: ['student'] },
    { path: '/result-rank', label: 'Results & Rank', icon: LayoutDashboard, roles: ['student'] },
    { path: '/admin-dashboard', label: 'Admin Panel', icon: Users, roles: ['admin'] },
    { path: '/admin/questions/add', label: 'Add Question', icon: PenTool, roles: ['admin'] },
  ];

  // Filter nav items based on the logged-in user's role
  const filteredNav = navItems.filter(item => item.roles.includes(user?.role || 'student'));

  const handleLogout = async () => {
    await authService.logout();
    logout();
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-[#f8f7ff] text-slate-800 font-sans">
      {/* Sidebar */}
      <div className="w-[220px] bg-[#1a1a2e] flex-shrink-0 flex flex-col py-5 relative z-10">
        <div className="px-5 pb-6 text-base font-bold text-white flex items-center gap-2 border-b border-white/10">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-sm">E</div>
          ExamSphere
        </div>

        <div className="py-3">
          <div className="px-5 py-1.5 text-[10px] font-semibold text-white/35 tracking-wider uppercase">
            {user?.role} Menu
          </div>
          {filteredNav.map(item => {
            const Icon = item.icon;
            const isActive = location.pathname.startsWith(item.path);
            return (
              <div 
                key={item.path} 
                onClick={() => navigate(item.path)}
                className={`flex items-center gap-2.5 px-5 py-2.5 cursor-pointer transition-all text-[13px] border-l-4 ${
                  isActive ? 'text-white bg-blue-600/20 border-blue-500 font-medium' : 'text-white/65 border-transparent hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon size={16} className="opacity-85" />
                {item.label}
              </div>
            );
          })}
        </div>

        <div className="mt-auto px-5 pt-4 border-t border-white/10 flex flex-col gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-semibold uppercase">
              {user?.email?.charAt(0) || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium text-white truncate">{user?.first_name || user?.email}</div>
              <div className="text-[10px] text-white/45 capitalize">{user?.role}</div>
            </div>
          </div>
          
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 text-white/65 hover:text-white text-xs transition-colors"
          >
            <LogOut size={14} />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <div className="bg-white border-b border-gray-200 px-7 h-14 flex items-center justify-between shrink-0">
          <div className="text-sm font-semibold capitalize">
            {location.pathname.split('/')[1] || 'Dashboard'}
          </div>
  
          <div className="flex items-center gap-3">            
            <div className="w-[34px] h-[34px] rounded-lg border border-gray-200 bg-white flex items-center justify-center cursor-pointer relative">
              <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[9px] text-white flex items-center justify-center font-bold">
                3
              </div>
            </div>
            
            <div className="w-8 h-8 rounded-full bg-[#6c63ff] flex items-center justify-center text-white text-xs font-semibold shrink-0 cursor-pointer" id="topbar-avatar">
              RS
            </div>
          </div>
        </div>

        {/* Dynamic Route Content Injected Here */}
        <div className="flex-1 overflow-y-auto p-7">
          <Outlet />
        </div>
      </div>
    </div>
  );
};