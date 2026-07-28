import React from 'react';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 text-xl font-bold text-white mb-4">
            <Heart className="w-6 h-6 text-sky-500 fill-sky-500/20" />
            <span>WeCare</span>
          </div>
          <p className="text-sm leading-relaxed">Providing high-standard, compassionate medical support for you and your family.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#home" className="hover:text-white transition">Home</a></li>
            <li><a href="#about" className="hover:text-white transition">About Us</a></li>
            <li><a href="#departments" className="hover:text-white transition">Departments</a></li>
            <li><a href="#doctors" className="hover:text-white transition">Doctors</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Departments</h4>
          <ul className="space-y-2 text-sm">
            <li>Cardiology</li>
            <li>Neurology</li>
            <li>Pediatrics</li>
            <li>Orthopedics</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Contact</h4>
          <p className="text-sm mb-2">123 Healthcare Blvd, Medical City</p>
          <p className="text-sm mb-2">+1 (800) 932-2731</p>
          <p className="text-sm">info@wecarehospital.com</p>
        </div>
      </div>
      <div className="text-center text-xs border-t border-slate-900 mt-12 pt-6">
        &copy; 2026 WeCare Hospital. All Rights Reserved.
      </div>
    </footer>
  );
}