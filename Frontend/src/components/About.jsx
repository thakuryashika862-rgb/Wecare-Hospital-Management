import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  const highlights = [
    'Advanced ICU Units',
    '24/7 Emergency & Pharmacy',
    'World-Class Specialists',
    'Modern Diagnostic Lab'
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <img 
            src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80" 
            alt="Medical Team" 
            className="rounded-2xl shadow-xl w-full object-cover h-[400px]"
          />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">About WeCare Hospital</h2>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Founded with a vision to redefine medical care, WeCare Hospital combines cutting-edge technology with empathetic patient support. Our multi-disciplinary team is dedicated to medical innovation and excellent outcomes.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 font-semibold text-slate-800">
                <CheckCircle2 className="w-5 h-5 text-sky-600" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}