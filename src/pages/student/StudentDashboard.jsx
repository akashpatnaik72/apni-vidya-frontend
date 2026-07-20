import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Users,
  Award,
  BookOpen,
  Calendar,
  Download,
  CheckCircle2,
  TrendingUp,
  Clock,
  Sparkles,
  FileText,
  Star,
  Target,
  Trophy,
  HelpCircle,
  Play,
  CreditCard,
  Zap
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { Card, CardHeader, CardTitle } from '../../components/ui/Card';
import { StatCard } from '../../components/common/StatCard';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';

export const StudentDashboard = () => {
  const navigate = useNavigate();
  const [selectedDownload, setSelectedDownload] = useState(null);
  const [isDoubtModalOpen, setIsDoubtModalOpen] = useState(false);

  const performanceData = [
    { test: 'Mock 1', score: 240 },
    { test: 'Mock 2', score: 255 },
    { test: 'Mock 3', score: 268 },
    { test: 'Mock 4', score: 282 },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Student Banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 p-5 sm:p-8 text-white shadow-xl"
      >
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full md:w-auto">
            <img
              src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150"
              alt="Aarav Sharma"
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-4 ring-white/20 shadow-md shrink-0"
            />
            <div className="w-full">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/20 text-white">
                  JEE Main & Advanced 2026
                </span>
                <span className="text-xs text-blue-100 font-medium">Roll: 2026-JEE-01</span>
              </div>
              <h1 className="text-xl sm:text-3xl font-black tracking-tight leading-snug">
                Welcome, Aarav Sharma 🎓
              </h1>
              <p className="text-xs sm:text-sm text-blue-100 font-semibold mt-1 leading-relaxed">
                JEE Super 30 (Batch A) • <strong className="text-amber-300">Institute Batch Rank #1</strong>
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto pt-3 md:pt-0 border-t md:border-t-0 border-white/15">
            <Button variant="outline" className="w-full sm:w-auto bg-white/10 border-white/20 text-white hover:bg-white/20 justify-center" icon={HelpCircle} onClick={() => setIsDoubtModalOpen(true)}>
              Book Doubt Session
            </Button>
            <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-center">
              <span className="text-[10px] uppercase font-bold text-blue-200 block">Overall Percentile</span>
              <span className="text-xl sm:text-2xl font-black text-amber-300">99.84 %ile</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Quick Actions Card */}
      <Card topAccent className="p-4 sm:p-5">
        <CardHeader>
          <CardTitle icon={Zap} subtitle="Fast access shortcuts for key student actions">
            Quick Actions
          </CardTitle>
        </CardHeader>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3">
          {[
            { label: 'Live Class', icon: Play, path: '/student/courses', color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400' },
            { label: 'Homework', icon: BookOpen, path: '/student/materials', color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' },
            { label: 'Certificates', icon: Award, path: '/student/portfolio', color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400' },
            { label: 'Pay Fees', icon: CreditCard, path: '/student/fees', color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400' },
          ].map((act, i) => {
            const Icon = act.icon;
            return (
              <button
                key={i}
                onClick={() => navigate(act.path)}
                className="flex flex-col items-center justify-center p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 hover:border-primary/50 transition-all group min-h-[88px]"
              >
                <div className={`p-3 rounded-2xl ${act.color} group-hover:scale-110 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-extrabold text-slate-900 dark:text-white mt-2 text-center leading-tight">
                  {act.label}
                </span>
              </button>
            );
          })}
        </div>
      </Card>

      {/* Top Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          index={0}
          title="Attendance Gauge"
          value="96%"
          subtitle="45/47 Classes Attended"
          icon={CheckCircle2}
          badgeColor="bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400"
        />
        <StatCard
          index={1}
          title="Batch Leaderboard Rank"
          value="Rank #1"
          subtitle="Top among 30 Students"
          icon={Trophy}
          badgeColor="bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400"
        />
        <StatCard
          index={2}
          title="Completed Assignments"
          value="24 / 26"
          subtitle="2 Pending DPP Sheets"
          icon={BookOpen}
          badgeColor="bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400"
        />
        <StatCard
          index={3}
          title="Fee Status"
          value="Paid In Full"
          subtitle="Zero Pending Dues"
          icon={Award}
          badgeColor="bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400"
        />
      </div>

      {/* Grid: Test Performance & Upcoming Exams */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card topAccent className="lg:col-span-2">
          <CardHeader>
            <CardTitle icon={TrendingUp} subtitle="Score progression across last 4 Grand Mock Tests">
              Mock Test Score Trend (Out of 300)
            </CardTitle>
            <Badge variant="success">Consistent +12 Marks Increase</Badge>
          </CardHeader>
          <div className="h-64 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="studentScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="test" stroke="#94A3B8" />
                <YAxis domain={[200, 300]} stroke="#94A3B8" />
                <Tooltip contentStyle={{ backgroundColor: '#090D16', borderRadius: '14px', color: '#FFF', border: '1px solid #1F2937' }} />
                <Area type="monotone" dataKey="score" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#studentScore)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card topAccent>
          <CardHeader>
            <CardTitle icon={Clock} subtitle="Next competitive test dates">
              Upcoming Exams Countdown
            </CardTitle>
          </CardHeader>
          <div className="space-y-3">
            {[
              { title: 'All India Grand Mock #5', date: 'Sunday, 26 Jul', days: 'In 6 Days', mode: 'CBT Computer Test' },
              { title: 'Physics Mechanics Mastery', date: 'Wednesday, 29 Jul', days: 'In 9 Days', mode: 'Classroom OMR' },
            ].map((t, i) => (
              <div key={i} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <Badge variant="primary" size="sm">{t.days}</Badge>
                  <span className="text-[10px] text-slate-400 font-semibold">{t.mode}</span>
                </div>
                <h4 className="text-xs font-extrabold text-slate-900 dark:text-white mt-1.5 leading-snug">{t.title}</h4>
                <p className="text-[11px] text-slate-500 font-medium mt-0.5">{t.date}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Row: Study Materials & Achievements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card topAccent>
          <CardHeader>
            <CardTitle icon={Download} subtitle="Download PDF DPPs & faculty notes">
              Study Materials Repository
            </CardTitle>
          </CardHeader>
          <div className="space-y-3">
            {[
              { title: 'Rotational Dynamics Advanced DPP #14.pdf', size: '2.4 MB', date: '18 Jul 2026' },
              { title: 'Calculus Integration PYQ 10-Year Master.pdf', size: '4.8 MB', date: '15 Jul 2026' },
              { title: 'Organic Reaction Mechanism Quick Sheet.pdf', size: '1.9 MB', date: '10 Jul 2026' },
            ].map((doc, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 gap-3">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-primary shrink-0" />
                  <div>
                    <h4 className="text-xs font-extrabold text-slate-900 dark:text-white leading-snug">{doc.title}</h4>
                    <span className="text-[10px] text-slate-400 font-medium">{doc.size} • Uploaded {doc.date}</span>
                  </div>
                </div>
                <Button variant="ghost" size="sm" icon={Download} className="w-full sm:w-auto justify-center" onClick={() => setSelectedDownload(doc)}>
                  Download
                </Button>
              </div>
            ))}
          </div>
        </Card>

        <Card topAccent>
          <CardHeader>
            <CardTitle icon={Award} subtitle="Your earned badges & certificate honors">
              Achievements & Badges
            </CardTitle>
          </CardHeader>
          <div className="grid grid-cols-2 gap-3">
            {[
              { title: 'Grand Mock Topper #1', desc: 'Score: 282/300 in JEE Full Test', color: 'from-amber-500 to-orange-500' },
              { title: '100% Attendance Badge', desc: 'Perfect attendance for June', color: 'from-emerald-500 to-teal-500' },
              { title: 'Physics Wizard', desc: 'Highest score in Mechanics', color: 'from-blue-500 to-indigo-500' },
              { title: 'DPP Speedstar', desc: 'Submitted all 24 DPPs on time', color: 'from-purple-500 to-pink-500' },
            ].map((ach, i) => (
              <div key={i} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 text-xs">
                <div className={`w-8 h-8 rounded-xl bg-gradient-to-tr ${ach.color} text-white flex items-center justify-center mb-2 shadow-md`}>
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <h4 className="font-extrabold text-slate-900 dark:text-white leading-snug">{ach.title}</h4>
                <p className="text-[10px] text-slate-400 font-medium mt-0.5 leading-relaxed">{ach.desc}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Download Material Modal */}
      {selectedDownload && (
        <Modal
          isOpen={!!selectedDownload}
          onClose={() => setSelectedDownload(null)}
          title="Download Study PDF"
          subtitle={selectedDownload.title}
        >
          <div className="space-y-4 text-xs">
            <p className="text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
              You are downloading <strong>{selectedDownload.title}</strong> ({selectedDownload.size}).
            </p>
            <div className="pt-2 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setSelectedDownload(null)}>Cancel</Button>
              <Button variant="gradient" icon={Download} onClick={() => setSelectedDownload(null)}>Start Download</Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Book Doubt Session Modal */}
      <Modal
        isOpen={isDoubtModalOpen}
        onClose={() => setIsDoubtModalOpen(false)}
        title="Book 1-on-1 Doubt Clearing Slot"
        subtitle="Schedule doubt resolution with Dr. R. K. Handa"
      >
        <form onSubmit={(e) => { e.preventDefault(); setIsDoubtModalOpen(false); }} className="space-y-4 text-xs">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
              Select Subject / Topic
            </label>
            <select className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold">
              <option>Physics — Rotational Mechanics Doubt</option>
              <option>Mathematics — Integration PYQs</option>
              <option>Chemistry — Organic Mechanisms</option>
            </select>
          </div>
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
            <Button variant="outline" type="button" onClick={() => setIsDoubtModalOpen(false)}>Cancel</Button>
            <Button variant="gradient" type="submit" icon={CheckCircle2}>Confirm Appointment</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
