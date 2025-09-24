"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../../Navbar";
import Footer from "../../Footer";
import { useTheme } from "../../contexts/ThemeContext";
import ProtectedRoute from "../../components/ProtectedRoute";

export default function HomePage() {
  const [selectedVenue, setSelectedVenue] = useState<string>("");
  const { isDark } = useTheme();

  const venues = [
    {
      id: "venue1",
      name: "Main Campus",
      address: "123 Education Street, Downtown City, State 12345",
      phone: "+1 (555) 123-4567",
    },
    {
      id: "venue2",
      name: "Branch Campus",
      address: "456 Learning Avenue, Uptown District, State 67890",
      phone: "+1 (555) 987-6543",
    },
  ];

  return (
    <ProtectedRoute>
      <div
        className={`min-h-screen flex flex-col ${
          isDark ? "bg-gray-900 text-white" : "bg-white text-black"
        }`}
      >
      <Navbar />
      <div className="flex-1 container mx-auto px-4 py-6 sm:py-12">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 sm:mb-12 gap-4">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center sm:text-left bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Select Your Preferred Location
          </h1>
          <Link
            href="/admin-dashboard"
            className="px-6 py-3 rounded-full text-sm sm:text-base bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600 transition-all duration-300 hover-lift shadow-lg"
          >
            Admin Dashboard
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 max-w-4xl mx-auto">
          {venues.map((venue) => (
            <div
              key={venue.id}
              className={`rounded-2xl p-6 sm:p-8 cursor-pointer transition-all duration-500 hover-lift glass-effect ${
                selectedVenue === venue.id
                  ? 'bg-gradient-to-br from-purple-600 to-pink-600 text-white'
                  : 'hover:bg-gradient-to-br hover:from-blue-500/20 hover:to-purple-500/20'
              }`}
              onClick={() => setSelectedVenue(venue.id)}
            >
              <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold mb-3 sm:mb-4">{venue.name}</h2>
              <div className="space-y-2">
                <p className="text-xs sm:text-sm break-words">📍 {venue.address}</p>
                <p className="text-xs sm:text-sm">📞 {venue.phone}</p>
              </div>
            </div>
          ))}
        </div>

        {selectedVenue && (
          <div className="mt-8 sm:mt-12">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-center mb-6 sm:mb-8">
              {venues.find((v) => v.id === selectedVenue)?.name} - Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-3xl mx-auto">
              <Link href="/studentsdetails" className="p-6 sm:p-8 text-center rounded-2xl transition-all duration-500 hover-lift glass-effect bg-gradient-to-br from-blue-500/20 to-purple-500/20 hover:from-blue-600/30 hover:to-purple-600/30">
                <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Students Details</h3>
                <p className="text-sm sm:text-base">Manage student information and records</p>
              </Link>
              
              <Link href="/teachersdetails" className="p-6 sm:p-8 text-center rounded-2xl transition-all duration-500 hover-lift glass-effect bg-gradient-to-br from-green-500/20 to-blue-500/20 hover:from-green-600/30 hover:to-blue-600/30">
                <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Teachers Details</h3>
                <p className="text-sm sm:text-base">View faculty and teaching schedules</p>
              </Link>
            </div>
          </div>
        )}
      </div>
      <Footer />
      </div>
    </ProtectedRoute>
  );
}
