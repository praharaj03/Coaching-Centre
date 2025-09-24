'use client';

import { useRouter } from 'next/navigation';
import { useTheme } from '../../contexts/ThemeContext';
import Navbar from '../../Navbar';
import Footer from '../../Footer';
import ProtectedRoute from '../../components/ProtectedRoute';

export default function TeachersPage() {
  const { isDark } = useTheme();
  const router = useRouter();

  const combinedTeachers = [
    { id: 1, name: 'Dr. Alice Johnson', contact: '+1 (555) 111-2222', subject: 'Mathematics', campus: 'Main Campus' },
    { id: 2, name: 'Prof. Robert Smith', contact: '+1 (555) 333-4444', subject: 'Physics', campus: 'Main Campus' },
    { id: 3, name: 'Ms. Sarah Davis', contact: '+1 (555) 555-6666', subject: 'Chemistry', campus: 'Branch Campus' },
    { id: 4, name: 'Mr. Michael Brown', contact: '+1 (555) 777-8888', subject: 'Biology', campus: 'Main Campus' },
    { id: 5, name: 'Dr. Emily Wilson', contact: '+1 (555) 999-0000', subject: 'English', campus: 'Branch Campus' },
    { id: 6, name: 'Prof. James Lee', contact: '+1 (555) 222-3333', subject: 'History', campus: 'Branch Campus' },
    { id: 7, name: 'Ms. Maria Garcia', contact: '+1 (555) 444-5555', subject: 'Spanish', campus: 'Main Campus' },
    { id: 8, name: 'Dr. Kevin Park', contact: '+1 (555) 666-7777', subject: 'Computer Science', campus: 'Branch Campus' }
  ];

  return (
    <ProtectedRoute>
      <div className={`min-h-screen flex flex-col ${
        isDark ? 'bg-gray-900 text-white' : 'bg-white text-black'
      }`}>
      <Navbar />
      <div className="flex-1 container mx-auto px-4 py-6 sm:py-12">
        <button 
          onClick={() => router.back()}
          className="mb-6 cool-back-btn"
        >
          <span className="bending-arrow">↩</span>
          Back
        </button>
        
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center mb-8 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">All Teachers - Both Campuses</h1>
        
        <div className="max-w-7xl mx-auto">
          <div className="overflow-x-auto">
            <table className="w-full rounded-2xl overflow-hidden shadow-2xl glass-effect">
              <thead>
                <tr className={isDark ? 'bg-white text-black' : 'bg-black text-white'}>
                  <th className="p-4 text-left border-r border-current">Name</th>
                  <th className="p-4 text-left border-r border-current">Contact</th>
                  <th className="p-4 text-left border-r border-current">Subject</th>
                  <th className="p-4 text-left">Campus</th>
                </tr>
              </thead>
              <tbody>
                {combinedTeachers.map((teacher) => (
                  <tr key={teacher.id} className={`border-b ${isDark ? 'border-gray-600' : 'border-gray-300'}`}>
                    <td className="p-4 border-r border-current">{teacher.name}</td>
                    <td className="p-4 border-r border-current">{teacher.contact}</td>
                    <td className="p-4 border-r border-current">{teacher.subject}</td>
                    <td className={`p-4 font-semibold ${
                      teacher.campus === 'Main Campus' ? 'text-blue-600' : 'text-green-600'
                    }`}>
                      {teacher.campus}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl shadow-lg glass-effect hover-lift">
              <h3 className="text-lg font-semibold mb-4">Campus Summary</h3>
              <div className="space-y-2">
                <p><span className="text-blue-600 font-semibold">Main Campus:</span> {combinedTeachers.filter(t => t.campus === 'Main Campus').length} teachers</p>
                <p><span className="text-green-600 font-semibold">Branch Campus:</span> {combinedTeachers.filter(t => t.campus === 'Branch Campus').length} teachers</p>
                <p className="font-bold">Total: {combinedTeachers.length} teachers</p>
              </div>
            </div>
            
            <div className="p-6 rounded-2xl shadow-lg glass-effect hover-lift">
              <h3 className="text-lg font-semibold mb-4">Subject Distribution</h3>
              <div className="space-y-2 text-sm">
                <p>Mathematics, Physics, Chemistry, Biology</p>
                <p>English, History, Spanish</p>
                <p>Computer Science</p>
                <p className="font-semibold mt-2">8 Different Subjects</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
      </div>
    </ProtectedRoute>
  );
}