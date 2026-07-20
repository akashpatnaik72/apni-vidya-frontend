import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  School,
  Mail,
  Lock,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Shield,
  GraduationCap,
  Users,
  UserCheck,
  Building2,
  Award,
  Zap,
  Star
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { Button } from '../../components/ui/Button';

export const Login = () => {
  const navigate = useNavigate();
  const { setCurrentRole } = useData();

  const [email, setEmail] = useState('admin@apnividya2.org');
  const [password, setPassword] = useState('••••••••••••');
  const [rememberMe, setRememberMe] = useState(true);
  const [selectedRole, setSelectedRole] = useState('admin');

  const handleLogin = (e) => {
    e.preventDefault();
    setCurrentRole(selectedRole);
    if (selectedRole === 'admin') navigate('/admin/dashboard');
    else if (selectedRole === 'teacher') navigate('/teacher/dashboard');
    else if (selectedRole === 'student') navigate('/student/dashboard');
    else navigate('/parent/dashboard');
  };

  const handleQuickDemo = (role) => {
    setSelectedRole(role);
    setCurrentRole(role);
    if (role === 'admin') setEmail('admin@apnividya2.org');
    else if (role === 'teacher') setEmail('handa.physics@apnividya2.org');
    else if (role === 'student') setEmail('aarav.sharma@student.org');
    else setEmail('rajesh.sharma@parent.org');
  };

  const testimonialAvatars = [
    { src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120', name: 'Dr. Sunita Deshmukh' },
    { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120', name: 'Dr. R. K. Handa' },
    { src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120', name: 'Ananya Gupta' },
    { src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120', name: 'Er. Vineet Agarwal' },
  ];

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-slate-900 text-white overflow-hidden relative">
      {/* Dynamic Animated Gradient Orbs in Background */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-blue-600/20 blur-[120px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-indigo-600/20 blur-[140px] pointer-events-none" />

      {/* Left Side Highlights Section */}
      <div className="lg:w-1/2 p-8 lg:p-16 flex flex-col justify-between relative z-10 bg-slate-900/60 backdrop-blur-md border-r border-slate-800/80">
        <div>
          {/* Brand Header */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary to-secondary text-white font-extrabold shadow-lg shadow-primary/30">
              <School className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight text-white flex items-center gap-2">
                Apni Vidya <span className="text-xs font-bold text-primary px-2 py-0.5 rounded-full bg-primary/20 border border-primary/30">2.0</span>
              </h1>
              <p className="text-xs text-slate-400 font-semibold tracking-wider uppercase">Coaching Institute SaaS Platform</p>
            </div>
          </div>

          {/* Hero Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-12 lg:mt-20 max-w-lg"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary-400 mb-6">
              <Sparkles className="w-3.5 h-3.5" /> Next-Gen Enterprise Operating System
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-white tracking-tight">
              Scale your institute with <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-400">Zero Friction.</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-300 font-normal leading-relaxed">
              Complete multi-tier portal for Admins, Teachers, Students & Parents. Automated fee collections, attendance tracking, AI mock test evaluation, and live analytics.
            </p>
          </motion.div>

          {/* Feature Highlights Grid */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
            {[
              { title: 'Automated Fee Management', desc: 'Instant UPI receipts & reminder notifications' },
              { title: 'Biometric & QR Attendance', desc: 'Real-time parent SMS sync & month reports' },
              { title: 'AI Mock Test Analytics', desc: 'Instant OMR rank generation & weak area insights' },
              { title: 'Multi-Role Dashboards', desc: 'Dedicated views for Admin, Faculty & Guardians' },
            ].map((f, i) => (
              <div key={i} className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-700/60 backdrop-blur-sm flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white">{f.title}</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Social Proof Testimonial Section */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* Overlapping Avatar Stack */}
            <div className="flex -space-x-2.5">
              {testimonialAvatars.map((person, i) => (
                <img
                  key={i}
                  src={person.src}
                  alt={person.name}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(person.name)}&background=2563eb&color=ffffff&bold=true`;
                  }}
                  className="w-9 h-9 rounded-full border-2 border-slate-900 object-cover shadow-md ring-1 ring-white/10"
                />
              ))}
            </div>

            <div className="text-xs">
              <div className="flex items-center gap-1 text-amber-400 font-bold">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-3.5 h-3.5 fill-current" />
                ))}
                <span className="ml-1 text-white font-black text-xs">4.9/5 Rating</span>
              </div>
              <p className="text-[11px] text-slate-300 font-medium mt-0.5">
                <strong className="text-white font-extrabold">500+</strong> Coaching Institutes • <strong className="text-white font-extrabold">50,000+</strong> Students
              </p>
            </div>
          </div>

          <span className="text-[10px] text-slate-400 font-mono font-bold bg-slate-800/80 px-2.5 py-1 rounded-md border border-slate-700">v2.0 Enterprise</span>
        </div>
      </div>

      {/* Right Side Login Form Card */}
      <div className="lg:w-1/2 p-6 sm:p-12 lg:p-16 flex items-center justify-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md bg-slate-800/80 border border-slate-700/80 rounded-3xl p-8 shadow-2xl backdrop-blur-xl"
        >
          <div className="text-center">
            <h2 className="text-2xl font-extrabold text-white">Welcome Back</h2>
            <p className="text-xs text-slate-400 mt-1">Sign in to access your portal dashboard</p>
          </div>

          {/* Role Quick Tabs */}
          <div className="mt-6 p-1 bg-slate-900/80 rounded-2xl border border-slate-700/60 grid grid-cols-4 gap-1">
            {[
              { id: 'admin', label: 'Admin', icon: Shield },
              { id: 'teacher', label: 'Faculty', icon: GraduationCap },
              { id: 'student', label: 'Student', icon: Users },
              { id: 'parent', label: 'Parent', icon: UserCheck },
            ].map((r) => {
              const Icon = r.icon;
              const isSel = selectedRole === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => handleQuickDemo(r.id)}
                  className={`py-2 px-1 rounded-xl text-xs font-bold flex flex-col items-center gap-1 transition-all ${
                    isSel
                      ? 'bg-primary text-white shadow-md shadow-primary/30'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="text-[10px]">{r.label}</span>
                </button>
              );
            })}
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-900/90 text-white text-sm rounded-xl border border-slate-700 focus:border-primary focus:outline-none transition-colors"
                  placeholder="name@institute.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-900/90 text-white text-sm rounded-xl border border-slate-700 focus:border-primary focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 cursor-pointer text-slate-300">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded accent-primary bg-slate-900 border-slate-700"
                />
                <span>Remember me</span>
              </label>
              <a href="#forgot" onClick={(e) => { e.preventDefault(); alert("Password reset link sent to demo email."); }} className="text-primary-400 hover:underline font-semibold">
                Forgot password?
              </a>
            </div>

            <Button
              type="submit"
              variant="gradient"
              size="lg"
              className="w-full mt-2"
              icon={ArrowRight}
              iconPosition="right"
            >
              Sign In to {selectedRole.toUpperCase()} Dashboard
            </Button>
          </form>

          {/* Divider & Create Institute Button */}
          <div className="mt-6 pt-6 border-t border-slate-700/60 text-center">
            <p className="text-xs text-slate-400 mb-3">Want to register a new institute?</p>
            <Link to="/register" className="w-full inline-block">
              <Button
                variant="outline"
                size="md"
                className="w-full border-slate-700 hover:bg-slate-700/50 text-slate-200"
                icon={Building2}
              >
                Create Institute Account
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
