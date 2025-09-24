'use client';

import { useRouter } from 'next/navigation';
import { useTheme } from '../../contexts/ThemeContext';
import Navbar from '../../Navbar';
import Footer from '../../Footer';

export default function StudentEnrollmentPage() {
  const { isDark } = useTheme();
  const router = useRouter();

  const students = [
    { id: 1, name: 'John Smith', class: '10th Grade', phone: '+1 (555) 123-4567' },
    { id: 2, name: 'Sarah Johnson', class: '12th Grade', phone: '+1 (555) 234-5678' },
    { id: 3, name: 'Mike Davis', class: '11th Grade', phone: '+1 (555) 345-6789' },
    { id: 4, name: 'Emily Brown', class: '9th Grade', phone: '+1 (555) 456-7890' },
    { id: 5, name: 'David Wilson', class: '10th Grade', phone: '+1 (555) 567-8901' }
  ];

  return (
    <div className={`min-h-screen flex flex-col ${
      isDark ? 'bg-gray-900 text-white' : 'bg-white text-black'
    }`}>
      <Navbar />
      <div className="flex-1 container mx-auto px-4 py-12">
        <button 
          onClick={() => router.back()}
          className="mb-6 cool-back-btn"
        >
          <span className="bending-arrow">↩</span>
          Back
        </button>
        
        <h1 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Student Enrollment</h1>
        
        <div className="max-w-6xl mx-auto">
          <div className="overflow-x-auto">
            <table className="w-full rounded-2xl overflow-hidden shadow-2xl glass-effect">
              <thead>
                <tr className={isDark ? 'bg-white text-black' : 'bg-black text-white'}>
                  <th className="p-4 text-left border-r border-current">Name</th>
                  <th className="p-4 text-left border-r border-current">Class</th>
                  <th className="p-4 text-left">Phone Number</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id} className={`border-b ${isDark ? 'border-gray-600' : 'border-gray-300'}`}>
                    <td className="p-4 border-r border-current">{student.name}</td>
                    <td className="p-4 border-r border-current">{student.class}</td>
                    <td className="p-4">{student.phone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}