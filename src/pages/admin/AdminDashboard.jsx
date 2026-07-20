import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Users,
  GraduationCap,
  BookOpen,
  DollarSign,
  Clock,
  UserPlus,
  QrCode,
  Layers,
  CreditCard,
  Megaphone,
  TrendingUp,
  CalendarCheck,
  ArrowRight,
  CheckSquare,
  Sparkles,
  Award,
  ChevronRight,
  Plus,
  RefreshCw,
  LineChart as LineIcon
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend
} from 'recharts';
import { useData } from '../../context/DataContext';
import { StatCard } from '../../components/common/StatCard';
import { Card, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { StatCardSkeleton } from '../../components/ui/Skeleton';
import { CustomChartTooltip } from '../../components/common/CustomChartTooltip';
import { revenueData, studentGrowthData, subjectPerformanceTrend } from '../../data/mockData';

export const AdminDashboard = () => {
  const navigate = useNavigate();
  const { stats, students, teachers, batches, admissions, feesHistory, activities, institute } = useData();

  const [isLoading, setIsLoading] = useState(false);

  const [tasks, setTasks] = useState([
    { id: 1, text: 'Review scholarship requests for Devansh Nanda', done: false },
    { id: 2, text: 'Clear faculty payroll for July second fortnight', done: true },
    { id: 3, text: 'Publish All India Grand Mock #5 result analytics', done: false },
    { id: 4, text: 'Approve new batch room allocation for Lab 101', done: false },
  ]);

  const toggleTask = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const handleSimulateReload = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 800);
  };

  return (
    <div className="space-y-8 lg:space-y-10">
      {/* Top Welcome Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-slate-900 p-6 sm:p-10 text-white shadow-stripe border border-white/10"
      >
        <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-15 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white via-blue-400 to-transparent pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-blue-200">
                Academic Session 2026-27
              </span>
              <span className="text-xs text-white/80 font-semibold">| {institute.name}</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
              Good Morning, Dr. Bansal 👋
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-blue-100/90 font-medium max-w-xl leading-relaxed">
              Here is your real-time institutional dashboard spanning 12 active batches, 1,485 rankers, and automated fee gateways.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button
              onClick={handleSimulateReload}
              variant="outline"
              size="sm"
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              icon={RefreshCw}
            >
              Sync Data
            </Button>
            <Button
              onClick={() => navigate('/admin/students')}
              variant="gradient"
              size="sm"
              icon={UserPlus}
            >
              Add Student
            </Button>
            <Button
              onClick={() => navigate('/admin/fees')}
              variant="outline"
              size="sm"
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              icon={CreditCard}
            >
              Collect Fee
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Quick Action Shortcuts */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4">
        {[
          { label: 'Add Student', icon: UserPlus, color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/50', route: '/admin/students' },
          { label: 'Generate QR', icon: QrCode, color: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-950/50', route: '/admin/attendance' },
          { label: 'Create Batch', icon: Layers, color: 'text-purple-500 bg-purple-50 dark:bg-purple-950/50', route: '/admin/batches' },
          { label: 'Collect Fee', icon: CreditCard, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/50', route: '/admin/fees' },
          { label: 'Announcements', icon: Megaphone, color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/50', route: '/admin/announcements' },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.button
              key={idx}
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate(item.route)}
              className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-linear hover:shadow-linear-hover transition-all flex items-center gap-3 text-left group"
            >
              <div className={`p-2.5 rounded-xl border border-transparent ${item.color} group-hover:scale-110 transition-transform`}>
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">{item.label}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Top Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {isLoading ? (
          Array.from({ length: 6 }).map((_, i) => <StatCardSkeleton key={i} />)
        ) : (
          <>
            <StatCard
              index={0}
              title="Total Students"
              value={stats.totalStudents.toLocaleString()}
              subtitle="Enrolled rankers"
              trend="+14.2%"
              trendType="up"
              icon={Users}
              badgeColor="bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400"
            />
            <StatCard
              index={1}
              title="Active Teachers"
              value={stats.totalTeachers}
              subtitle={stats.teachersActive}
              trend="100%"
              trendType="up"
              icon={GraduationCap}
              badgeColor="bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400"
            />
            <StatCard
              index={2}
              title="Courses Offered"
              value={stats.totalCourses}
              subtitle={stats.activeCourses}
              icon={BookOpen}
              badgeColor="bg-purple-50 text-purple-600 dark:bg-purple-950/50 dark:text-purple-400"
            />
            <StatCard
              index={3}
              title="Total Revenue"
              value={`₹${(stats.totalRevenue / 100000).toFixed(1)}L`}
              subtitle="Annual till date"
              trend="+18.5%"
              trendType="up"
              icon={DollarSign}
              badgeColor="bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400"
            />
            <StatCard
              index={4}
              title="Pending Fees"
              value={`₹${(stats.pendingFees / 100000).toFixed(1)}L`}
              subtitle="Due this month"
              trend="Overdue ₹1.8L"
              trendType="down"
              icon={CreditCard}
              badgeColor="bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400"
            />
            <StatCard
              index={5}
              title="Today Attendance"
              value={`${stats.todayAttendance}%`}
              subtitle={`${stats.attendanceBreakdown.present} Present`}
              trend="+1.2%"
              trendType="up"
              icon={CalendarCheck}
              badgeColor="bg-cyan-50 text-cyan-600 dark:bg-cyan-950/50 dark:text-cyan-400"
            />
          </>
        )}
      </div>

      {/* Main Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Revenue BarChart with Recharts animation */}
        <Card topAccent className="lg:col-span-2">
          <CardHeader>
            <CardTitle icon={TrendingUp} subtitle="Revenue vs Expense trajectory in Lakhs (₹)">
              Monthly Revenue Performance
            </CardTitle>
            <Badge variant="success">Target Exceeded</Badge>
          </CardHeader>
          <div className="h-72 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.3} />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94A3B8" />
                <YAxis tick={{ fontSize: 12 }} stroke="#94A3B8" tickFormatter={(val) => `₹${val / 100000}L`} />
                <Tooltip content={<CustomChartTooltip />} />
                <Bar dataKey="revenue" fill="#2563EB" radius={[8, 8, 0, 0]} name="Revenue" isAnimationActive animationDuration={1500} />
                <Bar dataKey="expenses" fill="#64748B" radius={[8, 8, 0, 0]} name="Expenses" isAnimationActive animationDuration={1500} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Student Growth AreaChart with Recharts animation */}
        <Card topAccent>
          <CardHeader>
            <CardTitle icon={Users} subtitle="Cumulative total student count">
              Student Growth Trend
            </CardTitle>
          </CardHeader>
          <div className="h-72 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={studentGrowthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="growthGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.3} />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94A3B8" />
                <YAxis tick={{ fontSize: 12 }} stroke="#94A3B8" />
                <Tooltip content={<CustomChartTooltip unit="Students" />} />
                <Area type="monotone" dataKey="total" stroke="#4F46E5" strokeWidth={3} fillOpacity={1} fill="url(#growthGradient)" isAnimationActive animationDuration={1500} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Row 2: Subject Performance LineChart with Recharts animation */}
      <Card topAccent>
        <CardHeader>
          <CardTitle icon={LineIcon} subtitle="Subject-wise average score progression across monthly mocks">
            Subject Average Score Trends (Physics, Chemistry, Maths, Biology)
          </CardTitle>
          <Badge variant="primary">2026 Batch Benchmark</Badge>
        </CardHeader>
        <div className="h-72 w-full mt-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={subjectPerformanceTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.3} />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94A3B8" />
              <YAxis domain={[60, 100]} tick={{ fontSize: 12 }} stroke="#94A3B8" />
              <Tooltip content={<CustomChartTooltip unit="%" />} />
              <Legend verticalAlign="top" height={36} />
              <Line type="monotone" dataKey="Physics" stroke="#2563EB" strokeWidth={3} dot={{ r: 4 }} isAnimationActive animationDuration={1500} />
              <Line type="monotone" dataKey="Chemistry" stroke="#10B981" strokeWidth={3} dot={{ r: 4 }} isAnimationActive animationDuration={1500} />
              <Line type="monotone" dataKey="Maths" stroke="#F59E0B" strokeWidth={3} dot={{ r: 4 }} isAnimationActive animationDuration={1500} />
              <Line type="monotone" dataKey="Biology" stroke="#8B5CF6" strokeWidth={3} dot={{ r: 4 }} isAnimationActive animationDuration={1500} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Grid Section: Top Batches, Latest Admissions & Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card topAccent>
          <CardHeader>
            <CardTitle icon={Layers} subtitle="Enrollment ratio vs seat capacity">
              Top Batches Capacity
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={() => navigate('/admin/batches')}>
              View All
            </Button>
          </CardHeader>
          <div className="space-y-4">
            {batches.map((b) => (
              <div key={b.id} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800/80">
                <div className="flex items-center justify-between text-xs font-extrabold mb-1.5">
                  <span className="text-slate-900 dark:text-white truncate">{b.name}</span>
                  <span className="text-primary font-mono">{b.enrolled}/{b.capacity} Seats</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-indigo-600 transition-all duration-500"
                    style={{ width: `${(b.enrolled / b.capacity) * 100}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400 mt-2 font-medium">
                  <span>Faculty: {b.teacher}</span>
                  <Badge variant="primary" size="sm">{b.room}</Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card topAccent>
          <CardHeader>
            <CardTitle icon={UserPlus} subtitle="Lead applications submitted this week">
              Latest Admissions
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={() => navigate('/admin/admissions')}>
              Pipeline
            </Button>
          </CardHeader>
          <div className="space-y-3">
            {admissions.map((adm) => (
              <div key={adm.id} className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800/80">
                <div>
                  <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">{adm.studentName}</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{adm.courseApplied}</p>
                  <span className="text-[10px] font-bold text-slate-400">Score: {adm.admissionTestScore}</span>
                </div>
                <Badge
                  variant={
                    adm.status === 'Approved' ? 'success' : adm.status === 'Pending' ? 'warning' : 'danger'
                  }
                >
                  {adm.status}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card topAccent>
          <CardHeader>
            <CardTitle icon={CheckSquare} subtitle="Action checklist for Dr. Bansal">
              Today's Tasks
            </CardTitle>
          </CardHeader>
          <div className="space-y-2.5">
            {tasks.map((task) => (
              <label
                key={task.id}
                onClick={() => toggleTask(task.id)}
                className={`flex items-start gap-3 p-3 rounded-xl border text-xs cursor-pointer transition-all ${
                  task.done
                    ? 'bg-slate-50 dark:bg-slate-800/30 border-slate-200 dark:border-slate-800/40 opacity-60 line-through'
                    : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-primary/40'
                }`}
              >
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => {}}
                  className="w-4 h-4 rounded text-primary focus:ring-primary mt-0.5"
                />
                <span className="text-slate-800 dark:text-slate-200 font-semibold leading-snug">{task.text}</span>
              </label>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80">
            <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-3">Live Feed Log</h4>
            <div className="space-y-3">
              {activities.slice(0, 3).map((act) => (
                <div key={act.id} className="flex items-start gap-2.5 text-xs">
                  <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" />
                  <div>
                    <p className="text-slate-700 dark:text-slate-300 font-medium">{act.text}</p>
                    <span className="text-[10px] text-slate-400">{act.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
