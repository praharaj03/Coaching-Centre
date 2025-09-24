'use client';

import { useRouter } from 'next/navigation';
import { useTheme } from '../../contexts/ThemeContext';
import Navbar from '../../Navbar';
import Footer from '../../Footer';

export default function PaymentsPage() {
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
        <h1 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">Payments</h1>
        <div className="max-w-4xl mx-auto">
          <p className="text-lg mb-6">Handle fee payments, billing, and financial records.</p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl glass-effect hover-lift">
              <h3 className="text-xl font-semibold mb-4">Fee Collection</h3>
              <p>Process tuition and other fee payments</p>
            </div>
            <div className="p-6 rounded-2xl glass-effect hover-lift">
              <h3 className="text-xl font-semibold mb-4">Payment History</h3>
              <p>View transaction records and receipts</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}