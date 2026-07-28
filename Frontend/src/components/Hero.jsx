import React from 'react';

export default function Hero() {
  return (
    <section id="home" className="bg-gradient-to-br from-sky-50 via-slate-50 to-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block px-4 py-1.5 bg-sky-100 text-sky-700 font-semibold text-sm rounded-full mb-4">
            Welcome to WeCare
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
            Your Health, <br /><span className="text-sky-600">Our Priority</span>
          </h1>
          <p className="mt-6 text-lg text-slate-600 leading-relaxed">
            Providing world-class, compassionate healthcare services with modern technology and top-tier medical specialists.
          </p>
          
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#appointment" className="bg-sky-600 text-white px-8 py-3.5 rounded-full hover:bg-sky-700 transition font-semibold shadow-lg shadow-sky-600/20">
              Book Appointment
            </a>
            <a href="#doctors" className="bg-white border border-slate-200 text-slate-700 px-8 py-3.5 rounded-full hover:bg-slate-50 transition font-semibold">
              Find a Doctor
            </a>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 pt-8 border-t border-slate-200">
            <div>
              <div className="text-3xl font-bold text-sky-600">50+</div>
              <div className="text-sm text-slate-500 font-medium mt-1">Specialists</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-sky-600">100k+</div>
              <div className="text-sm text-slate-500 font-medium mt-1">Happy Patients</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-sky-600">24/7</div>
              <div className="text-sm text-slate-500 font-medium mt-1">Emergency Care</div>
            </div>
          </div>
        </div>

        <div className="relative">
          <img 
            src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=800&q=80" 
            alt="Hospital Facility" 
            className="rounded-3xl shadow-2xl object-cover w-full h-[480px]"
          />
        </div>
      </div>
    </section>
  );
}