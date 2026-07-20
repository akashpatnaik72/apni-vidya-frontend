import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { School, Building2, User, Mail, Phone, MapPin, CheckCircle, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';
import { Button } from '../../components/ui/Button';

export const Register = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    instituteName: 'Allen Apex Coaching Academy',
    category: 'IIT-JEE & NEET Coaching',
    phone: '+91 98765 11223',
    email: 'contact@allenapex.org',
    city: 'New Delhi',
    adminName: 'Dr. Suresh Bansal',
    password: 'password123',
    studentsCount: '500-1000',
  });

  const handleFinish = (e) => {
    e.preventDefault();
    navigate('/admin/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-2xl bg-slate-800/90 border border-slate-700 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-xl relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-700/60 pb-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-extrabold">
              <School className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Create New Institute</h2>
              <p className="text-xs text-slate-400">Step {step} of 3: {step === 1 ? 'Institute Profile' : step === 2 ? 'Admin Account' : 'Finalize Setup'}</p>
            </div>
          </div>
          <Link to="/" className="text-xs font-bold text-slate-400 hover:text-white">
            Back to Login
          </Link>
        </div>

        {/* Step Indicators */}
        <div className="flex items-center gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-2 flex-1 rounded-full transition-colors ${
                s <= step ? 'bg-primary' : 'bg-slate-700'
              }`}
            />
          ))}
        </div>

        {/* Step Forms */}
        <form onSubmit={step === 3 ? handleFinish : (e) => { e.preventDefault(); setStep(step + 1); }}>
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                  Institute Name
                </label>
                <div className="relative">
                  <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={formData.instituteName}
                    onChange={(e) => setFormData({ ...formData, instituteName: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-900 text-white rounded-xl border border-slate-700 text-sm focus:border-primary focus:outline-none"
                    placeholder="e.g. Vibrant Academy"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                    Primary Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-900 text-white rounded-xl border border-slate-700 text-sm focus:border-primary focus:outline-none"
                  >
                    <option>IIT-JEE & NEET Coaching</option>
                    <option>Class 8th-10th Foundation</option>
                    <option>CUET & Board Prep Academy</option>
                    <option>Commerce & CA Foundation</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                    Student Capacity
                  </label>
                  <select
                    value={formData.studentsCount}
                    onChange={(e) => setFormData({ ...formData, studentsCount: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-900 text-white rounded-xl border border-slate-700 text-sm focus:border-primary focus:outline-none"
                  >
                    <option>100 - 500 Students</option>
                    <option>500 - 1000 Students</option>
                    <option>1000 - 5000 Students</option>
                    <option>5000+ Enterprise</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                  City / Location
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-900 text-white rounded-xl border border-slate-700 text-sm focus:border-primary focus:outline-none"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                  Administrator Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={formData.adminName}
                    onChange={(e) => setFormData({ ...formData, adminName: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-900 text-white rounded-xl border border-slate-700 text-sm focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                    Contact Phone
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-900 text-white rounded-xl border border-slate-700 text-sm focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                    Official Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-900 text-white rounded-xl border border-slate-700 text-sm focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-6">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black text-white">Setup Ready for Launch!</h3>
              <p className="text-xs text-slate-300 mt-2 max-w-md mx-auto">
                We've configured your institute workspace <span className="text-primary-400 font-bold">{formData.instituteName}</span> with default JEE & NEET batch structures, fee rules, and demo credentials.
              </p>
            </motion.div>
          )}

          {/* Navigation Buttons */}
          <div className="mt-8 pt-6 border-t border-slate-700/60 flex items-center justify-between">
            {step > 1 ? (
              <Button type="button" variant="ghost" onClick={() => setStep(step - 1)} icon={ArrowLeft}>
                Back
              </Button>
            ) : (
              <div />
            )}

            <Button type="submit" variant="gradient" icon={step === 3 ? Sparkles : ArrowRight} iconPosition="right">
              {step === 3 ? 'Launch Admin Workspace' : 'Continue Step'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
