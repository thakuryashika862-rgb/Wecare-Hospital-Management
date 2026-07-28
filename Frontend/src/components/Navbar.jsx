import React, { useState } from 'react';
import { Heart, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <a href="#home" className="flex items-center gap-2 text-2xl font-bold text-slate-900">
            <Heart className="w-8 h-8 text-sky-600 fill-sky-600/20" />
            <span>WeCare <span className="text-sky-600">Hospital</span></span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 font-medium text-slate-600">
            <a href="#home" className="hover:text-sky-600 transition">Home</a>
            <a href="#about" className="hover:text-sky-600 transition">About</a>
            <a href="#departments" className="hover:text-sky-600 transition">Departments</a>
            <a href="#doctors" className="hover:text-sky-600 transition">Doctors</a>
            <a 
              href="#appointment" 
              className="bg-sky-600 text-white px-6 py-2.5 rounded-full hover:bg-sky-700 transition shadow-sm font-semibold"
            >
              Book Appointment
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-700">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Links */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-6 space-y-3 font-medium text-slate-700">
          <a href="#home" onClick={() => setIsOpen(false)} className="block py-2">Home</a>
          <a href="#about" onClick={() => setIsOpen(false)} className="block py-2">About</a>
          <a href="#departments" onClick={() => setIsOpen(false)} className="block py-2">Departments</a>
          <a href="#doctors" onClick={() => setIsOpen(false)} className="block py-2">Doctors</a>
          <a 
            href="#appointment" 
            onClick={() => setIsOpen(false)} 
            className="block text-center bg-sky-600 text-white py-3 rounded-xl font-semibold"
          >
            Book Appointment
          </a>
        </div>
      )}
    </nav>
  );
}