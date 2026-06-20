import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge } from '../components/ui/Badge';
import { api } from '../api/axios'; // Adjust path if needed

// 1. Define the TypeScript interface based on your Go backend models
interface Exam {
  id: string;
  title: string;
  duration_minutes: number;
  passing_score: number;
  // If your backend doesn't send tags/stats yet, we'll gracefully handle it
  tags?: string[];
  total_questions?: number;
}

const filters = ['All', 'Free', 'Premium'];

export default function BrowseExams() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // 2. Real State for Live Data
  const [exams, setExams] = useState<Exam[]>([]);
  const [loading, setLoading] = useState(true);
  
  const navigate = useNavigate();

  // 3. The Live Data Fetcher with Debounce
  useEffect(() => {
    const fetchExams = async () => {
      setLoading(true);
      try {
        
        const response = await api.get(`/exams?page=1&limit=50&search=${searchQuery}`);
        setExams(response.data.data || []);
      } catch (error) {
        console.error("Failed to fetch exams:", error);
      } finally {
        setLoading(false);
      }
    };
    const debounceTimer = setTimeout(() => {
      fetchExams();
    }, 300);

    return () => clearTimeout(debounceTimer);
  }, [searchQuery]); // Re-run when the search query changes

  // Frontend filtering for things like "Free" vs "Premium" (Optional: move this to backend later)
  const filteredExams = exams.filter((exam) => {
    // Just an example: If passing score is 0, consider it 'Free', else 'Premium'
    const isFree = exam.passing_score === 0; 
    if (activeFilter === 'Free' && !isFree) return false;
    if (activeFilter === 'Premium' && isFree) return false;
    return true;
  });

  // A helper function to assign random pretty gradients to exams based on their ID
  const getGradient = (id: string) => {
    const gradients = [
      'from-[#6c63ff] to-[#a78bfa]',
      'from-[#10b981] to-[#34d399]',
      'from-[#f59e0b] to-[#fbbf24]',
      'from-[#3b82f6] to-[#60a5fa]',
      'from-[#8b5cf6] to-[#c084fc]'
    ];
    // Simple hash to consistently pick a gradient based on the UUID
    const charCode = id.charCodeAt(id.length - 1) || 0;
    return gradients[charCode % gradients.length];
  };

  return (
    <div className="max-w-full mx-auto">
      
      {/* Top Toolbar: Search & Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <input 
          type="text" 
          placeholder="Search live exams by title..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1 min-w-[180px] px-3 py-2 border border-gray-200 rounded-lg text-[13px] text-slate-800 outline-none transition-colors focus:border-[#6c63ff] focus:ring-1 focus:ring-[#6c63ff]"
        />
        
        {/* Custom Toggle Group */}
        <div className="flex bg-[#f8f7ff] border border-gray-200 rounded-lg p-1 gap-1">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                activeFilter === filter 
                  ? 'bg-white text-[#6c63ff] shadow-sm' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="py-10 text-center text-slate-500 text-sm">Loading exams...</div>
      ) : filteredExams.length === 0 ? (
        <div className="py-10 text-center text-slate-500 text-sm">No exams found matching your search.</div>
      ) : (        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Grid of Exam Cards */}
          {filteredExams.map((exam) => {
            const gradient = getGradient(exam.id);
            const isFree = exam.passing_score === 0;

            return (
              <div 
                key={exam.id} 
                onClick={() =>navigate('/instructions', { state: { examId: exam.id } })} 
                // onClick={() => navigate(`/take-exam?examId=${exam.id}`)}
                className="bg-white border border-gray-200 rounded-xl p-4 cursor-pointer transition-all hover:border-[#6c63ff] hover:shadow-[0_4px_20px_rgba(108,99,255,0.1)] relative overflow-hidden flex flex-col"
              >
                {/* Top Accent Gradient Bar */}
                <div className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r ${gradient}`} />
                
                <div className="mt-1 flex justify-between items-start">
                  <h3 className="text-[14px] font-semibold text-slate-900 line-clamp-1">{exam.title}</h3>
                  <Badge variant={isFree ? "green" : "purple"}>
                    {isFree ? "Free" : "Premium"}
                  </Badge>
                </div>
                
                <div className="text-[11px] text-slate-500 my-2">
                  {exam.total_questions || 0} Qs · {exam.duration_minutes} min passing score: {exam.passing_score}
                </div>
                
                {/* Progress Bar Component (Visual Placeholder until you have tracking) */}
                <div className="mt-auto pt-4">
                  <div className="h-1.5 w-full bg-[#f0eeff] rounded-full overflow-hidden my-2.5">
                    <div 
                      className={`h-full rounded-full bg-gradient-to-r ${gradient}`} 
                      style={{ width: `0%` }} /* Set to 0 since they haven't started */
                    />
                  </div>
                  <div className="text-[10px] text-slate-400">
                    Not started yet
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}