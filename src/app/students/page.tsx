'use client';

import { useRouter } from 'next/navigation';
import { useTheme } from '../../contexts/ThemeContext';
import Navbar from '../../Navbar';
import Footer from '../../Footer';
import ProtectedRoute from '../../components/ProtectedRoute';

export default function StudentsPage() {
  const { isDark } = useTheme();
  const router = useRouter();

  const combinedStudents = [
    { id: 1, name: 'John Smith', class: '10th Grade', phone: '+1 (555) 123-4567', campus: 'Main Campus' },
    { id: 2, name: 'Sarah Johnson', class: '12th Grade', phone: '+1 (555) 234-5678', campus: 'Main Campus' },
    { id: 3, name: 'Mike Davis', class: '11th Grade', phone: '+1 (555) 345-6789', campus: 'Branch Campus' },
    { id: 4, name: 'Emily Brown', class: '9th Grade', phone: '+1 (555) 456-7890', campus: 'Main Campus' },
    { id: 5, name: 'David Wilson', class: '10th Grade', phone: '+1 (555) 567-8901', campus: 'Branch Campus' },
    { id: 6, name: 'Lisa Chen', class: '12th Grade', phone: '+1 (555) 678-9012', campus: 'Branch Campus' },
    { id: 7, name: 'Alex Rodriguez', class: '11th Grade', phone: '+1 (555) 789-0123', campus: 'Main Campus' },
    { id: 8, name: 'Maya Patel', class: '9th Grade', phone: '+1 (555) 890-1234', campus: 'Branch Campus' }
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
        
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">All Students - Both Campuses</h1>
        
        <div className="max-w-7xl mx-auto">
          <div className="overflow-x-auto">
            <table className="w-full rounded-2xl overflow-hidden shadow-2xl glass-effect">
              <thead>
                <tr className={isDark ? 'bg-white text-black' : 'bg-black text-white'}>
                  <th className="p-4 text-left border-r border-current">Name</th>
                  <th className="p-4 text-left border-r border-current">Class</th>
                  <th className="p-4 text-left border-r border-current">Phone</th>
                  <th className="p-4 text-left">Campus</th>
                </tr>
              </thead>
              <tbody>
                {combinedStudents.map((student) => (
                  <tr key={student.id} className={`border-b ${isDark ? 'border-gray-600' : 'border-gray-300'}`}>
                    <td className="p-4 border-r border-current">{student.name}</td>
                    <td className="p-4 border-r border-current">{student.class}</td>
                    <td className="p-4 border-r border-current">{student.phone}</td>
                    <td className={`p-4 font-semibold ${
                      student.campus === 'Main Campus' ? 'text-blue-600' : 'text-green-600'
                    }`}>
                      {student.campus}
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
                <p><span className="text-blue-600 font-semibold">Main Campus:</span> {combinedStudents.filter(s => s.campus === 'Main Campus').length} students</p>
                <p><span className="text-green-600 font-semibold">Branch Campus:</span> {combinedStudents.filter(s => s.campus === 'Branch Campus').length} students</p>
                <p className="font-bold">Total: {combinedStudents.length} students</p>
              </div>
            </div>
            
            <div className="p-6 rounded-2xl shadow-lg glass-effect hover-lift">
              <h3 className="text-lg font-semibold mb-4">Grade Distribution</h3>
              <div className="space-y-2">
                <p>9th Grade: {combinedStudents.filter(s => s.class === '9th Grade').length} students</p>
                <p>10th Grade: {combinedStudents.filter(s => s.class === '10th Grade').length} students</p>
                <p>11th Grade: {combinedStudents.filter(s => s.class === '11th Grade').length} students</p>
                <p>12th Grade: {combinedStudents.filter(s => s.class === '12th Grade').length} students</p>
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