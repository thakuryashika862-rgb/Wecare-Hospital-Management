import React, { useState } from 'react';
import { doctors, departments } from '../data/hospitalData';

export default function Doctors() {
  const [selectedDept, setSelectedDept] = useState('All');

  const filteredDoctors = selectedDept === 'All' 
    ? doctors 
    : doctors.filter(doc => doc.department === selectedDept);

  return (
    <section id="doctors" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Meet Our Specialists</h2>
          <p className="mt-3 text-slate-600">Qualified and experienced doctors ready to provide exceptional care.</p>
        </div>

        {/* Filter Buttons */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => setSelectedDept('All')}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition ${
              selectedDept === 'All' ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All
          </button>
          {departments.map(dept => (
            <button
              key={dept.id}
              onClick={() => setSelectedDept(dept.name)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition ${
                selectedDept === dept.name ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {dept.name}
            </button>
          ))}
        </div>

        {/* Doctors Grid */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDoctors.map(doctor => (
            <div key={doctor.id} className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition">
              <img src={doctor.image} alt={doctor.name} className="w-full h-64 object-cover" />
              <div className="p-6">
                <span className="text-xs font-bold uppercase tracking-wider text-sky-600">{doctor.department}</span>
                <h3 className="text-xl font-bold text-slate-900 mt-1">{doctor.name}</h3>
                <p className="text-slate-600 text-sm mt-1">{doctor.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}