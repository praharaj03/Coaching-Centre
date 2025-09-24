'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from '../../contexts/ThemeContext';
import Navbar from '../../Navbar';
import Footer from '../../Footer';
import ProtectedRoute from '../../components/ProtectedRoute';

export default function AdminDashboard() {
  const { isDark } = useTheme();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('attendance');

  const [students, setStudents] = useState([
    { id: 1, name: 'John Smith', class: '10th Grade', attendance: false, feePaid: true },
    { id: 2, name: 'Sarah Johnson', class: '12th Grade', attendance: false, feePaid: false },
    { id: 3, name: 'Mike Davis', class: '11th Grade', attendance: false, feePaid: true },
    { id: 4, name: 'Emily Brown', class: '9th Grade', attendance: false, feePaid: false },
    { id: 5, name: 'David Wilson', class: '10th Grade', attendance: false, feePaid: true }
  ]);

  const [teachers, setTeachers] = useState([
    { id: 1, name: 'Dr. Alice Johnson', subject: 'Mathematics', salaryPaid: true },
    { id: 2, name: 'Prof. Robert Smith', subject: 'Physics', salaryPaid: false },
    { id: 3, name: 'Ms. Sarah Davis', subject: 'Chemistry', salaryPaid: true },
    { id: 4, name: 'Mr. Michael Brown', subject: 'Biology', salaryPaid: false },
    { id: 5, name: 'Dr. Emily Wilson', subject: 'English', salaryPaid: true }
  ]);

  const toggleStudentAttendance = (id: number) => {
    setStudents(students.map(student => 
      student.id === id ? { ...student, attendance: !student.attendance } : student
    ));
  };

  const toggleStudentFee = (id: number) => {
    setStudents(students.map(student => 
      student.id === id ? { ...student, feePaid: !student.feePaid } : student
    ));
  };

  const toggleTeacherSalary = (id: number) => {
    setTeachers(teachers.map(teacher => 
      teacher.id === id ? { ...teacher, salaryPaid: !teacher.salaryPaid } : teacher
    ));
  };

  const addStudent = (name: string, className: string, _phone: string) => {
    const newStudent = {
      id: Math.max(...students.map(s => s.id)) + 1,
      name,
      class: className,
      attendance: false,
      feePaid: false
    };
    setStudents([...students, newStudent]);
  };

  const deleteStudent = (id: number) => {
    setStudents(students.filter(student => student.id !== id));
  };

  const addTeacher = (name: string, subject: string) => {
    const newTeacher = {
      id: Math.max(...teachers.map(t => t.id)) + 1,
      name,
      subject,
      salaryPaid: false
    };
    setTeachers([...teachers, newTeacher]);
  };

  const deleteTeacher = (id: number) => {
    setTeachers(teachers.filter(teacher => teacher.id !== id));
  };

  return (
    <ProtectedRoute>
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
        
        <h1 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">Admin Dashboard</h1>
        
        <div className="flex justify-center mb-8">
          <div className="flex flex-wrap rounded-lg glass-effect p-2">
            <button
              onClick={() => setActiveTab('attendance')}
              className={`px-4 py-2 sm:px-6 sm:py-3 transition-colors text-sm sm:text-base ${
                activeTab === 'attendance'
                  ? (isDark ? 'bg-white text-black' : 'bg-black text-white')
                  : (isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-100')
              }`}
            >
              Attendance
            </button>
            <button
              onClick={() => setActiveTab('student-fees')}
              className={`px-4 py-2 sm:px-6 sm:py-3 border-l transition-colors text-sm sm:text-base ${
                isDark ? 'border-white' : 'border-black'
              } ${
                activeTab === 'student-fees'
                  ? (isDark ? 'bg-white text-black' : 'bg-black text-white')
                  : (isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-100')
              }`}
            >
              Student Fees
            </button>
            <button
              onClick={() => setActiveTab('teacher-salary')}
              className={`px-4 py-2 sm:px-6 sm:py-3 border-l transition-colors text-sm sm:text-base ${
                isDark ? 'border-white' : 'border-black'
              } ${
                activeTab === 'teacher-salary'
                  ? (isDark ? 'bg-white text-black' : 'bg-black text-white')
                  : (isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-100')
              }`}
            >
              Teacher Salary
            </button>
            <button
              onClick={() => setActiveTab('manage-students')}
              className={`px-4 py-2 sm:px-6 sm:py-3 border-l transition-colors text-sm sm:text-base ${
                isDark ? 'border-white' : 'border-black'
              } ${
                activeTab === 'manage-students'
                  ? (isDark ? 'bg-white text-black' : 'bg-black text-white')
                  : (isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-100')
              }`}
            >
              Manage Students
            </button>
            <button
              onClick={() => setActiveTab('manage-teachers')}
              className={`px-4 py-2 sm:px-6 sm:py-3 border-l transition-colors text-sm sm:text-base ${
                isDark ? 'border-white' : 'border-black'
              } ${
                activeTab === 'manage-teachers'
                  ? (isDark ? 'bg-white text-black' : 'bg-black text-white')
                  : (isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-100')
              }`}
            >
              Manage Teachers
            </button>
          </div>
        </div>

        <div className="max-w-6xl mx-auto">
          {activeTab === 'attendance' && (
            <div>
              <h2 className="text-2xl font-semibold mb-6">Mark Student Attendance</h2>
              <div className="grid gap-4">
                {students.map((student) => (
                  <div key={student.id} className={`flex items-center justify-between p-4 border ${
                    isDark ? 'border-white' : 'border-black'
                  }`}>
                    <div>
                      <h3 className="font-semibold">{student.name}</h3>
                      <p className="text-sm opacity-70">{student.class}</p>
                    </div>
                    <button
                      onClick={() => toggleStudentAttendance(student.id)}
                      className={`px-4 py-2 border transition-colors ${
                        student.attendance
                          ? 'bg-green-600 text-white border-green-600'
                          : (isDark ? 'border-white hover:bg-white hover:text-black' : 'border-black hover:bg-black hover:text-white')
                      }`}
                    >
                      {student.attendance ? 'Present' : 'Mark Present'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'student-fees' && (
            <div>
              <h2 className="text-2xl font-semibold mb-6">Student Fee Status</h2>
              <div className="grid gap-4">
                {students.map((student) => (
                  <div key={student.id} className={`flex items-center justify-between p-4 border ${
                    isDark ? 'border-white' : 'border-black'
                  }`}>
                    <div>
                      <h3 className="font-semibold">{student.name}</h3>
                      <p className="text-sm opacity-70">{student.class}</p>
                    </div>
                    <button
                      onClick={() => toggleStudentFee(student.id)}
                      className={`px-4 py-2 border transition-colors ${
                        student.feePaid
                          ? 'bg-green-600 text-white border-green-600'
                          : 'bg-red-600 text-white border-red-600'
                      }`}
                    >
                      {student.feePaid ? 'Paid' : 'Unpaid'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'teacher-salary' && (
            <div>
              <h2 className="text-2xl font-semibold mb-6">Teacher Salary Status</h2>
              <div className="grid gap-4">
                {teachers.map((teacher) => (
                  <div key={teacher.id} className={`flex items-center justify-between p-4 border ${
                    isDark ? 'border-white' : 'border-black'
                  }`}>
                    <div>
                      <h3 className="font-semibold">{teacher.name}</h3>
                      <p className="text-sm opacity-70">{teacher.subject}</p>
                    </div>
                    <button
                      onClick={() => toggleTeacherSalary(teacher.id)}
                      className={`px-4 py-2 border transition-colors ${
                        teacher.salaryPaid
                          ? 'bg-green-600 text-white border-green-600'
                          : 'bg-red-600 text-white border-red-600'
                      }`}
                    >
                      {teacher.salaryPaid ? 'Paid' : 'Unpaid'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'manage-students' && (
            <div>
              <h2 className="text-2xl font-semibold mb-6">Manage Students</h2>
              
              <div className={`p-6 border rounded-lg mb-6 ${isDark ? 'border-white' : 'border-black'}`}>
                <h3 className="text-lg font-semibold mb-4">Add New Student</h3>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.target as HTMLFormElement);
                  addStudent(
                    formData.get('name') as string,
                    formData.get('class') as string,
                    formData.get('phone') as string
                  );
                  (e.target as HTMLFormElement).reset();
                }} className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <input name="name" placeholder="Student Name" required className={`p-2 border rounded ${isDark ? 'bg-gray-800 border-white text-white' : 'bg-white border-black'}`} />
                  <input name="class" placeholder="Class" required className={`p-2 border rounded ${isDark ? 'bg-gray-800 border-white text-white' : 'bg-white border-black'}`} />
                  <input name="phone" placeholder="Phone" required className={`p-2 border rounded ${isDark ? 'bg-gray-800 border-white text-white' : 'bg-white border-black'}`} />
                  <button type="submit" className={`p-2 border rounded transition-colors ${isDark ? 'border-white hover:bg-white hover:text-black' : 'border-black hover:bg-black hover:text-white'}`}>Add Student</button>
                </form>
              </div>
              
              <div className="grid gap-4">
                {students.map((student) => (
                  <div key={student.id} className={`flex items-center justify-between p-4 border rounded ${isDark ? 'border-white' : 'border-black'}`}>
                    <div>
                      <h3 className="font-semibold">{student.name}</h3>
                      <p className="text-sm opacity-70">{student.class}</p>
                    </div>
                    <button
                      onClick={() => deleteStudent(student.id)}
                      className="px-4 py-2 bg-red-600 text-white border border-red-600 rounded transition-colors hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'manage-teachers' && (
            <div>
              <h2 className="text-2xl font-semibold mb-6">Manage Teachers</h2>
              
              <div className={`p-6 border rounded-lg mb-6 ${isDark ? 'border-white' : 'border-black'}`}>
                <h3 className="text-lg font-semibold mb-4">Add New Teacher</h3>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.target as HTMLFormElement);
                  addTeacher(
                    formData.get('name') as string,
                    formData.get('subject') as string
                  );
                  (e.target as HTMLFormElement).reset();
                }} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input name="name" placeholder="Teacher Name" required className={`p-2 border rounded ${isDark ? 'bg-gray-800 border-white text-white' : 'bg-white border-black'}`} />
                  <input name="subject" placeholder="Subject" required className={`p-2 border rounded ${isDark ? 'bg-gray-800 border-white text-white' : 'bg-white border-black'}`} />
                  <button type="submit" className={`p-2 border rounded transition-colors ${isDark ? 'border-white hover:bg-white hover:text-black' : 'border-black hover:bg-black hover:text-white'}`}>Add Teacher</button>
                </form>
              </div>
              
              <div className="grid gap-4">
                {teachers.map((teacher) => (
                  <div key={teacher.id} className={`flex items-center justify-between p-4 border rounded ${isDark ? 'border-white' : 'border-black'}`}>
                    <div>
                      <h3 className="font-semibold">{teacher.name}</h3>
                      <p className="text-sm opacity-70">{teacher.subject}</p>
                    </div>
                    <button
                      onClick={() => deleteTeacher(teacher.id)}
                      className="px-4 py-2 bg-red-600 text-white border border-red-600 rounded transition-colors hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
      </div>
    </ProtectedRoute>
  );
}