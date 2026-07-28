import React from 'react';
import { departments } from '../data/hospitalData';
import { Activity, Brain, Baby, Bone } from 'lucide-react';

const iconMap = {
  Activity: Activity,
  Brain: Brain,
  Baby: Baby,
  Bone: Bone,
};

export default function Departments() {
  return (
    <section id="departments" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Our Departments</h2>
          <p className="mt-3 text-slate-600">Comprehensive medical care tailored across key specialized fields.</p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {departments.map((dept) => {
            const IconComponent = iconMap[dept.icon];
            return (
              <div 
                key={dept.id} 
                className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition group hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-sky-100 rounded-xl flex items-center justify-center text-sky-600 mb-6 group-hover:bg-sky-600 group-hover:text-white transition">
                  <IconComponent className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{dept.name}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{dept.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}