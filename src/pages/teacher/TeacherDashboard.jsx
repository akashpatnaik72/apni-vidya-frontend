import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Clock,
  BookOpen,
  Upload,
  Sparkles,
  FileCheck,
  Calendar,
  CheckCircle2,
  BrainCircuit,
  Users,
  Plus,
  Send,
  FileText,
  BarChart3,
  TrendingUp,
  Zap,
  CalendarCheck,
  Play,
  UserCheck
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Card, CardHeader, CardTitle } from '../../components/ui/Card';
import { StatCard } from '../../components/common/StatCard';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { CustomChartTooltip } from '../../components/common/CustomChartTooltip';
import { batchComparisonData, homeworkCompletionTrend } from '../../data/mockData';

export const TeacherDashboard = () => {
  const navigate = useNavigate();
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isNewHwModalOpen, setIsNewHwModalOpen] = useState(false);
  const [selectedLectureForAttendance, setSelectedLectureForAttendance] = useState(null);

  const [homeworkList, setHomeworkList] = useState([
    { id: 1, title: 'DPP #14: Rotational Dynamics & Torque', batch: 'JEE Super 30', due: 'Tomorrow 09 AM', submitted: '24/28' },
    { id: 2, title: 'NCERT Botany Chapter 4 Line Breakdown', batch: 'NEET Achievers', due: '22 Jul 2026', submitted: '38/42' },
  ]);

  const [newHwTitle, setNewHwTitle] = useState('');

  const handleCreateHw = (e) => {
    e.preventDefault();
    if (!newHwTitle) return;
    setHomeworkList([
      { id: Date.now(), title: newHwTitle, batch: 'JEE Super 30', due: '25 Jul 2026', submitted: '0/28' },
      ...homeworkList,
    ]);
    setNewHwTitle('');
    setIsNewHwModalOpen(false);
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Top Banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 via-purple-700 to-slate-900 p-5 sm:p-8 text-white shadow-xl"
      >
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="w-full md:w-auto">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider px-3 py-0.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-indigo-200">
                Faculty Portal
              </span>
              <span className="text-xs text-white/80 font-medium">| Dr. R. K. Handa</span>
            </div>
            <h1 className="text-xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-snug">
              Welcome Back, Dr. Handa 👨‍🏫
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-indigo-100 font-medium max-w-xl leading-relaxed">
              You have 3 lectures scheduled today across JEE Super 30 and JEE Velocity.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0 w-full md:w-auto pt-3 md:pt-0 border-t md:border-t-0 border-white/15">
            <Button
              variant="gradient"
              size="sm"
              icon={Sparkles}
              className="w-full sm:w-auto justify-center"
              onClick={() => setIsAiModalOpen(true)}
            >
              AI Test Generator
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Quick Actions Card */}
      <Card topAccent className="p-4 sm:p-5">
        <CardHeader>
          <CardTitle icon={Zap} subtitle="Fast access shortcuts for faculty actions">
            Quick Actions
          </CardTitle>
        </CardHeader>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3">
          {[
            { label: 'Attendance', icon: CalendarCheck, path: '/teacher/attendance', color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' },
            { label: 'Live Class', icon: Play, path: '/teacher/planner', color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400' },
            { label: 'AI Test Generator', icon: BrainCircuit, path: '/teacher/tests', color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400' },
            { label: 'Planner & Leave', icon: Calendar, path: '/teacher/planner', color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400' },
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

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          index={0}
          title="Classes Today"
          value="3 Lectures"
          subtitle="Lab 101 & Room 302"
          icon={Clock}
          badgeColor="bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400"
        />
        <StatCard
          index={1}
          title="Active Batches"
          value="2 Batches"
          subtitle="70 Total Students"
          icon={Users}
          badgeColor="bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400"
        />
        <StatCard
          index={2}
          title="Evaluations Pending"
          value="12 Papers"
          subtitle="JEE Mock #4 subjective"
          icon={FileCheck}
          badgeColor="bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400"
        />
        <StatCard
          index={3}
          title="Faculty Rating"
          value="4.9 / 5.0"
          subtitle="98% Positive Feedback"
          icon={GraduationCap}
          badgeColor="bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400"
        />
      </div>

      {/* Teacher Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Batch Performance BarChart */}
        <Card topAccent>
          <CardHeader>
            <CardTitle icon={BarChart3} subtitle="Batch average score comparison">
              Batch Test Performance Comparison
            </CardTitle>
          </CardHeader>
          <div className="h-60 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={batchComparisonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.3} />
                <XAxis dataKey="batch" stroke="#94A3B8" tick={{ fontSize: 11 }} />
                <YAxis stroke="#94A3B8" domain={[60, 100]} />
                <Tooltip content={<CustomChartTooltip unit="%" />} />
                <Bar dataKey="avgScore" fill="#6366F1" radius={[8, 8, 0, 0]} name="Avg Score %" isAnimationActive animationDuration={1500} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Homework Submission Rate AreaChart */}
        <Card topAccent>
          <CardHeader>
            <CardTitle icon={TrendingUp} subtitle="Weekly assignment submission rate %">
              DPP Sheet Submission Curve
            </CardTitle>
          </CardHeader>
          <div className="h-60 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={homeworkCompletionTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="hwGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="week" stroke="#94A3B8" tick={{ fontSize: 11 }} />
                <YAxis domain={[70, 100]} stroke="#94A3B8" tick={{ fontSize: 11 }} />
                <Tooltip content={<CustomChartTooltip unit="%" />} />
                <Area type="monotone" dataKey="rate" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#hwGrad)" isAnimationActive animationDuration={1500} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Grid: Schedule & AI suite */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card topAccent className="lg:col-span-2">
          <CardHeader>
            <CardTitle icon={Clock} subtitle="Your daily lecture schedule for today">
              Today's Teaching Schedule
            </CardTitle>
            <Badge variant="primary">3 Classes</Badge>
          </CardHeader>
          <div className="space-y-3">
            {[
              { time: '08:30 AM - 10:30 AM', topic: 'Rotation Mechanics & Center of Mass', batch: 'JEE Super 30', room: 'Lab 101', status: 'Completed' },
              { time: '11:00 AM - 01:00 PM', topic: 'Electrostatics & Gauss Law Problem Shortcuts', batch: 'JEE Velocity', room: 'Class 302', status: 'Live Now' },
              { time: '03:00 PM - 05:00 PM', topic: 'Doubt Resolution Session (Advanced Level)', batch: 'All JEE Batches', room: 'Doubt Counter #1', status: 'Upcoming' },
            ].map((cls, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-extrabold text-primary">{cls.time}</span>
                    <Badge variant={cls.status === 'Live Now' ? 'danger' : cls.status === 'Completed' ? 'success' : 'neutral'} size="sm">
                      {cls.status}
                    </Badge>
                  </div>
                  <h4 className="text-sm font-extrabold text-slate-900 dark:text-white leading-snug">{cls.topic}</h4>
                  <p className="text-xs text-slate-400 mt-0.5 font-medium">{cls.batch} • Room {cls.room}</p>
                </div>
                <Button variant="outline" size="sm" className="w-full sm:w-auto justify-center" onClick={() => setSelectedLectureForAttendance(cls)}>
                  Mark Register
                </Button>
              </div>
            ))}
          </div>
        </Card>

        {/* AI Generator Card */}
        <Card topAccent className="bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 text-white flex flex-col justify-between border-indigo-500/20">
          <div>
            <div className="flex items-center gap-2 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-2">
              <BrainCircuit className="w-4 h-4 text-cyan-400" /> AI Assistant Suite
            </div>
            <h3 className="text-xl font-black text-white leading-snug">Generate Instant OMR Test Paper</h3>
            <p className="text-xs text-indigo-200 mt-2 leading-relaxed font-medium">
              Auto-generate 30 questions aligned to NTA JEE Main/Advanced weightage matrix with complete answer keys.
            </p>
          </div>

          <div className="mt-6 space-y-2">
            <Button variant="gradient" className="w-full justify-center" icon={Sparkles} onClick={() => setIsAiModalOpen(true)}>
              Generate Mock Paper with AI
            </Button>
            <Button variant="outline" className="w-full border-indigo-700 text-indigo-200 hover:bg-indigo-800/60 justify-center" icon={Upload} onClick={() => setIsUploadModalOpen(true)}>
              Upload Study Material PDF
            </Button>
          </div>
        </Card>
      </div>

      {/* AI Mock Test Generator Modal */}
      <Modal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        title="AI Competitive Question Paper Generator"
        subtitle="Specify subject chapter weightage & question pattern"
      >
        <div className="space-y-4 text-xs">
          <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-900 to-purple-900 text-white space-y-2">
            <h4 className="font-extrabold text-sm flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" /> AI Paper Engine Active
            </h4>
            <p className="text-indigo-200 leading-relaxed">Generated 30 Questions (15 Single Choice, 5 Multi-Correct, 10 Integer Numerical) for Physics Mechanics.</p>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsAiModalOpen(false)}>Cancel</Button>
            <Button variant="gradient" icon={CheckCircle2} onClick={() => setIsAiModalOpen(false)}>Export Question Paper PDF</Button>
          </div>
        </div>
      </Modal>

      {/* Upload Study Material Modal */}
      <Modal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        title="Upload Study Material PDF"
        subtitle="Publish notes and problem sheets to student portals"
      >
        <form onSubmit={(e) => { e.preventDefault(); setIsUploadModalOpen(false); }} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
              Document Title
            </label>
            <input
              type="text"
              required
              defaultValue="Physics DPP #15 - Gravitation & Keplers Laws.pdf"
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold"
            />
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
            <Button variant="outline" type="button" onClick={() => setIsUploadModalOpen(false)}>Cancel</Button>
            <Button variant="gradient" type="submit" icon={Upload}>Publish Material</Button>
          </div>
        </form>
      </Modal>

      {/* New Homework Modal */}
      <Modal
        isOpen={isNewHwModalOpen}
        onClose={() => setIsNewHwModalOpen(false)}
        title="Create New Homework Assignment"
        subtitle="Assign DPP sheet and submission deadline"
      >
        <form onSubmit={handleCreateHw} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
              Assignment Title
            </label>
            <input
              type="text"
              required
              value={newHwTitle}
              onChange={(e) => setNewHwTitle(e.target.value)}
              placeholder="e.g. Electrostatics DPP Sheet #08"
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold"
            />
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
            <Button variant="outline" type="button" onClick={() => setIsNewHwModalOpen(false)}>Cancel</Button>
            <Button variant="gradient" type="submit" icon={Plus}>Create Assignment</Button>
          </div>
        </form>
      </Modal>

      {/* Lecture Attendance Modal */}
      {selectedLectureForAttendance && (
        <Modal
          isOpen={!!selectedLectureForAttendance}
          onClose={() => setSelectedLectureForAttendance(null)}
          title={`Lecture Register — ${selectedLectureForAttendance.topic}`}
          subtitle={`${selectedLectureForAttendance.batch} • ${selectedLectureForAttendance.time}`}
        >
          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 font-bold text-emerald-800 dark:text-emerald-300">
              Biometric checkins logged: 28 / 28 Students Present in {selectedLectureForAttendance.room}.
            </div>
            <div className="pt-2 flex justify-end">
              <Button variant="outline" onClick={() => setSelectedLectureForAttendance(null)}>Close</Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
