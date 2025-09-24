'use client';

import { useRouter } from 'next/navigation';
import { useTheme } from '../../contexts/ThemeContext';
import Navbar from '../../Navbar';
import Footer from '../../Footer';

export default function TeachersDetailsPage() {
  const { isDark } = useTheme();
  const router = useRouter();

  const teachers = [
    { id: 1, name: 'Dr. Alice Johnson', payment: '$3,500', contact: '+1 (555) 111-2222', subject: 'Mathematics', paymentDue: 'Paid' },
    { id: 2, name: 'Prof. Robert Smith', payment: '$3,200', contact: '+1 (555) 333-4444', subject: 'Physics', paymentDue: 'Due' },
    { id: 3, name: 'Ms. Sarah Davis', payment: '$2,800', contact: '+1 (555) 555-6666', subject: 'Chemistry', paymentDue: 'Paid' },
    { id: 4, name: 'Mr. Michael Brown', payment: '$3,000', contact: '+1 (555) 777-8888', subject: 'Biology', paymentDue: 'Due' },
    { id: 5, name: 'Dr. Emily Wilson', payment: '$3,300', contact: '+1 (555) 999-0000', subject: 'English', paymentDue: 'Paid' }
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
        <h1 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">Teachers Details</h1>
        
        <div className="max-w-7xl mx-auto">
          <div className="overflow-x-auto">
            <table className="w-full rounded-2xl overflow-hidden shadow-2xl glass-effect">
              <thead>
                <tr className={isDark ? 'bg-white text-black' : 'bg-black text-white'}>
                  <th className="p-4 text-left border-r border-current">Name</th>
                  <th className="p-4 text-left border-r border-current">Payment</th>
                  <th className="p-4 text-left border-r border-current">Contact</th>
                  <th className="p-4 text-left border-r border-current">Subject</th>
                  <th className="p-4 text-left">Payment Status</th>
                </tr>
              </thead>
              <tbody>
                {teachers.map((teacher) => (
                  <tr key={teacher.id} className={`border-b ${isDark ? 'border-gray-600' : 'border-gray-300'}`}>
                    <td className="p-4 border-r border-current">{teacher.name}</td>
                    <td className="p-4 border-r border-current">{teacher.payment}</td>
                    <td className="p-4 border-r border-current">{teacher.contact}</td>
                    <td className="p-4 border-r border-current">{teacher.subject}</td>
                    <td className={`p-4 font-semibold ${
                      teacher.paymentDue === 'Paid' 
                        ? 'text-green-600' 
                        : 'text-red-600'
                    }`}>
                      {teacher.paymentDue}
                    </td>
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