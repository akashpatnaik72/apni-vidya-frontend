import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  UserCheck,
  TrendingUp,
  CreditCard,
  CalendarCheck,
  Award,
  Phone,
  MessageSquare,
  AlertCircle,
  CheckCircle2,
  HelpCircle,
  LineChart as LineIcon,
  BarChart3,
  Zap,
  Calendar,
  Trophy
} from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Card, CardHeader, CardTitle } from '../../components/ui/Card';
import { StatCard } from '../../components/common/StatCard';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { CustomChartTooltip } from '../../components/common/CustomChartTooltip';
import { childRankHistoryData, attendanceTrendData } from '../../data/mockData';

export const ParentDashboard = () => {
  const navigate = useNavigate();
  const [isPtmModalOpen, setIsPtmModalOpen] = useState(false);
  const [isFeePayModalOpen, setIsFeePayModalOpen] = useState(false);

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Top Banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 p-6 sm:p-8 text-white shadow-xl"
      >
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center text-2xl font-black text-primary">
              👨‍👩‍👦
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-0.5 rounded-full bg-white/10 text-blue-300">
                  Parent Portal
                </span>
                <span className="text-xs text-slate-300 font-medium">Guardian: Rajesh Sharma</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
                Aarav Sharma's Progress Portal
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
                JEE Super 30 (Batch A) • Roll No: <strong className="text-white">2026-JEE-01</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="gradient" size="sm" icon={Phone} onClick={() => setIsPtmModalOpen(true)}>
              Request Mentor Call
            </Button>
            <Button variant="outline" size="sm" className="border-white/20 text-white hover:bg-white/10" icon={CreditCard} onClick={() => setIsFeePayModalOpen(true)}>
              Pay Pending Installment
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Quick Actions Card */}
      <Card topAccent className="p-4 sm:p-5">
        <CardHeader>
          <CardTitle icon={Zap} subtitle="Fast access shortcuts for parent actions">
            Quick Actions
          </CardTitle>
        </CardHeader>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3">
          {[
            { label: 'Pay Fees', icon: CreditCard, path: '/parent/fees', color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400' },
            { label: 'Book PTM', icon: MessageSquare, path: '/parent/messages', color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400' },
            { label: 'Attendance', icon: CalendarCheck, path: '/parent/attendance', color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' },
            { label: 'Child Ranking', icon: Trophy, path: '/parent/child', color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400' },
          ].map((act, i) => {
            const Icon = act.icon;
            return (
              <button
                key={i}
                onClick={() => navigate(act.path)}
                className="flex flex-col items-center justify-center p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 hover:border-primary/50 transition-all group"
              >
                <div className={`p-3 rounded-2xl ${act.color} group-hover:scale-110 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-extrabold text-slate-900 dark:text-white mt-2 text-center">
                  {act.label}
                </span>
              </button>
            );
          })}
        </div>
      </Card>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          index={0}
          title="Overall Batch Rank"
          value="Rank #1"
          subtitle="Top in JEE Super 30"
          icon={Award}
          badgeColor="bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400"
        />
        <StatCard
          index={1}
          title="Attendance Gauge"
          value="96%"
          subtitle="45/47 Lectures Attended"
          icon={CalendarCheck}
          badgeColor="bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400"
        />
        <StatCard
          index={2}
          title="Recent Mock Score"
          value="282 / 300"
          subtitle="AIR Percentile: 99.84%"
          icon={TrendingUp}
          badgeColor="bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400"
        />
        <StatCard
          index={3}
          title="Fee Installment"
          value="Cleared"
          subtitle="Zero Pending Balance"
          icon={CreditCard}
          badgeColor="bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400"
        />
      </div>

      {/* Recharts Charts Section for Parent */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Child Rank Progression LineChart */}
        <Card topAccent>
          <CardHeader>
            <CardTitle icon={LineIcon} subtitle="Rank trajectory across last 4 All India Mock Tests">
              Mock Test Rank Trajectory
            </CardTitle>
            <Badge variant="success">Consistent Rank #1 - #3</Badge>
          </CardHeader>
          <div className="h-60 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={childRankHistoryData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.3} />
                <XAxis dataKey="test" stroke="#94A3B8" tick={{ fontSize: 11 }} />
                <YAxis reversed domain={[1, 10]} stroke="#94A3B8" tick={{ fontSize: 11 }} />
                <Tooltip content={<CustomChartTooltip unit="Rank" />} />
                <Line type="monotone" dataKey="rank" stroke="#F59E0B" strokeWidth={3} dot={{ r: 5 }} isAnimationActive animationDuration={1500} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Weekly Attendance BarChart */}
        <Card topAccent>
          <CardHeader>
            <CardTitle icon={BarChart3} subtitle="Weekly attendance percentage record">
              Weekly Attendance Track
            </CardTitle>
          </CardHeader>
          <div className="h-60 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.3} />
                <XAxis dataKey="week" stroke="#94A3B8" tick={{ fontSize: 11 }} />
                <YAxis domain={[80, 100]} stroke="#94A3B8" tick={{ fontSize: 11 }} />
                <Tooltip content={<CustomChartTooltip unit="%" />} />
                <Bar dataKey="present" fill="#10B981" radius={[8, 8, 0, 0]} name="Present %" isAnimationActive animationDuration={1500} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Request PTM Call Modal */}
      <Modal
        isOpen={isPtmModalOpen}
        onClose={() => setIsPtmModalOpen(false)}
        title="Request 1-on-1 Faculty Call"
        subtitle="Connect with Dr. R. K. Handa (Lead Mentor)"
      >
        <form onSubmit={(e) => { e.preventDefault(); setIsPtmModalOpen(false); }} className="space-y-4 text-xs">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
              Preferred Call Time
            </label>
            <select className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold">
              <option>Tomorrow Evening (05:00 PM - 06:00 PM)</option>
              <option>Saturday Morning (11:00 AM - 12:00 PM)</option>
            </select>
          </div>
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
            <Button variant="outline" type="button" onClick={() => setIsPtmModalOpen(false)}>Cancel</Button>
            <Button variant="gradient" type="submit" icon={CheckCircle2}>Schedule Request</Button>
          </div>
        </form>
      </Modal>

      {/* Pay Fee Modal */}
      <Modal
        isOpen={isFeePayModalOpen}
        onClose={() => setIsFeePayModalOpen(false)}
        title="Pay Installment Online"
        subtitle="Instant HDFC & UPI Gateway Integration"
      >
        <div className="space-y-4 text-xs">
          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 font-bold text-emerald-800 dark:text-emerald-300">
            Current Pending Balance: ₹0.00 (All Installments Paid).
          </div>
          <div className="pt-2 flex justify-end">
            <Button variant="outline" onClick={() => setIsFeePayModalOpen(false)}>Close Window</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
