import React, { useState } from 'react';
import { doctors, departments } from '../data/hospitalData';

export default function AppointmentForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    department: '',
    doctor: '',
    date: '',
    time: ''
  });

  const availableDoctors = doctors.filter(doc => doc.department === formData.department);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! Your appointment with ${formData.doctor} on ${formData.date} has been submitted.`);
    setFormData({ name: '', phone: '', department: '', doctor: '', date: '', time: '' });
  };

  return (
    <section id="appointment" className="py-20 bg-slate-900 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold sm:text-4xl">Book An Appointment</h2>
          <p className="mt-2 text-slate-400">Select a department and specialist to schedule your visit.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white text-slate-900 p-8 sm:p-10 rounded-3xl shadow-xl space-y-6">
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold mb-2">Full Name</label>
              <input
                type="text"
                required
                placeholder="John Doe"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                className="w-full p-3 border border-slate-200 rounded-xl focus:outline-sky-600"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Phone Number</label>
              <input
                type="tel"
                required
                placeholder="+1 (555) 000-0000"
                value={formData.phone}
                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                className="w-full p-3 border border-slate-200 rounded-xl focus:outline-sky-600"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Department</label>
              <select
                required
                value={formData.department}
                onChange={e => setFormData({ ...formData, department: e.target.value, doctor: '' })}
                className="w-full p-3 border border-slate-200 rounded-xl focus:outline-sky-600 bg-white"
              >
                <option value="">Select Department</option>
                {departments.map(dept => (
                  <option key={dept.id} value={dept.name}>{dept.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Doctor</label>
              <select
                required
                disabled={!formData.department}
                value={formData.doctor}
                onChange={e => setFormData({ ...formData, doctor: e.target.value })}
                className="w-full p-3 border border-slate-200 rounded-xl focus:outline-sky-600 bg-white disabled:bg-slate-100"
              >
                <option value="">{formData.department ? 'Select Doctor' : 'Choose Department First'}</option>
                {availableDoctors.map(doc => (
                  <option key={doc.id} value={doc.name}>{doc.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Date</label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={e => setFormData({ ...formData, date: e.target.value })}
                className="w-full p-3 border border-slate-200 rounded-xl focus:outline-sky-600"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Time</label>
              <input
                type="time"
                required
                value={formData.time}
                onChange={e => setFormData({ ...formData, time: e.target.value })}
                className="w-full p-3 border border-slate-200 rounded-xl focus:outline-sky-600"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-sky-600 text-white font-bold py-4 rounded-xl hover:bg-sky-700 transition"
          >
            Confirm Appointment
          </button>
        </form>
      </div>
    </section>
  );
}