'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from '../../contexts/ThemeContext';
import Navbar from '../../Navbar';
import Footer from '../../Footer';

export default function AcademicRecordsPage() {
  const { isDark } = useTheme();
  const router = useRouter();
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const students = [
    { name: 'John Smith', attendance: 85 },
    { name: 'Sarah Johnson', attendance: 92 },
    { name: 'Mike Davis', attendance: 78 },
    { name: 'Emily Brown', attendance: 95 },
    { name: 'David Wilson', attendance: 88 }
  ];

  const generateMonthlyAttendance = (month: string) => {
    const daysInMonth = new Date(2024, months.indexOf(month) + 1, 0).getDate();
    const attendance = [];
    for (let day = 1; day <= daysInMonth; day++) {
      attendance.push({
        day,
        present: Math.random() > 0.3 // 70% chance of being present
      });
    }
    return attendance;
  };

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
        
        <h1 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Academic Records</h1>
        
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {students.map((student, index) => (
              <div key={index} className="p-6 rounded-2xl glass-effect hover-lift">
                <h3 className="text-lg font-semibold mb-4">{student.name}</h3>
                
                <div className="mb-4">
                  <div className="flex justify-between mb-2">
                    <span>Overall Attendance</span>
                    <span>{student.attendance}%</span>
                  </div>
                  <div className={`w-full h-3 border rounded ${isDark ? 'border-white' : 'border-black'}`}>
                    <div 
                      className={`h-full rounded ${isDark ? 'bg-white' : 'bg-black'}`}
                      style={{ width: `${student.attendance}%` }}
                    ></div>
                  </div>
                </div>
                
                <button
                  onClick={() => setSelectedStudent(selectedStudent === student.name ? null : student.name)}
                  className={`w-full p-2 border rounded transition-colors ${
                    isDark ? 'border-white hover:bg-white hover:text-black' : 'border-black hover:bg-black hover:text-white'
                  }`}
                >
                  {selectedStudent === student.name ? 'Hide Monthly View' : 'View Monthly Attendance'}
                </button>
                
                {selectedStudent === student.name && (
                  <div className="mt-4">
                    <h4 className="font-semibold mb-3">Select Month:</h4>
                    <div className="grid grid-cols-3 gap-2">
                      {months.map((month) => (
                        <button
                          key={month}
                          onClick={() => setSelectedMonth(selectedMonth === month ? null : month)}
                          className={`p-2 text-xs border rounded transition-colors ${
                            selectedMonth === month
                              ? (isDark ? 'bg-white text-black' : 'bg-black text-white')
                              : (isDark ? 'border-gray-600 hover:border-white' : 'border-gray-300 hover:border-black')
                          }`}
                        >
                          {month.slice(0, 3)}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
          
          {selectedMonth && selectedStudent && (
            <div className="p-6 rounded-2xl glass-effect hover-lift">
              <h3 className="text-xl font-semibold mb-4">
                {selectedStudent} - {selectedMonth} 2024
              </h3>
              
              <div className="grid grid-cols-7 gap-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div key={day} className="text-center font-semibold p-2">
                    {day}
                  </div>
                ))}
                
                {generateMonthlyAttendance(selectedMonth).map((dayData) => (
                  <div
                    key={dayData.day}
                    className={`text-center p-2 rounded border ${
                      dayData.present
                        ? 'bg-green-500 text-white border-green-500'
                        : 'bg-red-500 text-white border-red-500'
                    }`}
                  >
                    {dayData.day}
                  </div>
                ))}
              </div>
              
              <div className="mt-4 flex justify-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-500 rounded"></div>
                  <span>Present</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-red-500 rounded"></div>
                  <span>Absent</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}