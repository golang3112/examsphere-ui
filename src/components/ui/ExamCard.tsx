// Example snippet inside a BrowseExams.tsx page
import { useState } from 'react';
import { examService } from '../../api/examService';
import { Button } from '../../components/ui/Button';

export function ExamCard({ exam }) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [hasRegistered, setHasRegistered] = useState(false);

  const handleRegister = async () => {
    setIsRegistering(true);
    try {
      await examService.registerForExam(exam.id);
      setHasRegistered(true);
      // Optional: Show a toast notification here
    } catch (error) {
      alert("Failed to register. Please try again.");
    } finally {
      setIsRegistering(false);
    }
  };

  return (
    <div className="border p-4 rounded-xl">
      <h3>{exam.title}</h3>
      <p>Starts: {new Date(exam.start_time).toLocaleString()}</p>
      
      {hasRegistered ? (
        <span className="text-emerald-600 font-semibold">✓ Registered</span>
      ) : (
        <Button onClick={handleRegister} disabled={isRegistering}>
          {isRegistering ? 'Registering...' : 'Register Now'}
        </Button>
      )}
    </div>
  );
}