'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useTheme } from '../../contexts/ThemeContext';
import Navbar from '../../Navbar';
import Footer from '../../Footer';

export default function StudentsDetailsPage() {
  const { isDark } = useTheme();
  const router = useRouter();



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
        <h1 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Students Details</h1>
        
        <div className="max-w-4xl mx-auto">
          <p className="text-lg mb-6">Manage and view student information, enrollment status, and academic progress.</p>
          <div className="grid md:grid-cols-2 gap-6">
            <Link href="/student-enrollment" className="p-8 rounded-2xl transition-all duration-500 hover-lift glass-effect bg-gradient-to-br from-blue-500/20 to-purple-500/20 hover:from-blue-600/30 hover:to-purple-600/30">
              <h3 className="text-xl font-semibold mb-4">Student Enrollment</h3>
              <p>Track new admissions and current enrollments</p>
            </Link>
            
            <Link href="/academic-records" className="p-8 rounded-2xl transition-all duration-500 hover-lift glass-effect bg-gradient-to-br from-green-500/20 to-blue-500/20 hover:from-green-600/30 hover:to-blue-600/30">
              <h3 className="text-xl font-semibold mb-4">Academic Records</h3>
              <p>View grades, attendance, and performance reports</p>
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}