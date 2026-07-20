import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, Calendar as CalendarIcon, CheckCircle2, XCircle, Clock, Users, QrCode, Filter, Camera, Send, ShieldCheck, TrendingUp } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { useData } from '../../context/DataContext';
import { Card } from '../../components/ui/Card';
import { Table, TableRow, TableCell } from '../../components/ui/Table';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { CustomChartTooltip } from '../../components/common/CustomChartTooltip';
import { dailyAttendanceTrend } from '../../data/mockData';

export const AttendancePage = () => {
  const { students, batches } = useData();
  const [selectedBatch, setSelectedBatch] = useState('JEE Super 30 (Batch A)');
  const [selectedDate, setSelectedDate] = useState('2026-07-20');

  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [isNotifyModalOpen, setIsNotifyModalOpen] = useState(false);

  const [attendanceState, setAttendanceState] = useState(() => {
    const map = {};
    students.forEach((s) => {
      map[s.id] = 'Present';
    });
    if (students.length > 2) map[students[1].id] = 'Absent';
    if (students.length > 3) map[students[2].id] = 'Late';
    return map;
  });

  const toggleAttendance = (studentId, status) => {
    setAttendanceState((prev) => ({ ...prev, [studentId]: status }));
  };

  const batchStudents = students.filter((s) => s.batch === selectedBatch || selectedBatch === 'All');

  const presentCount = Object.values(attendanceState).filter((v) => v === 'Present').length;
  const absentCount = Object.values(attendanceState).filter((v) => v === 'Absent').length;
  const lateCount = Object.values(attendanceState).filter((v) => v === 'Late').length;

  const pieData = [
    { name: 'Present', value: presentCount, color: '#10B981' },
    { name: 'Absent', value: absentCount, color: '#F43F5E' },
    { name: 'Late / On Leave', value: lateCount, color: '#F59E0B' },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
            <CalendarCheck className="w-7 h-7 text-primary" /> Attendance Control Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
            Biometric scan sync, QR code self-checkin, and daily attendance register.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline" icon={QrCode} onClick={() => setIsQrModalOpen(true)}>
            Launch QR Scanner
          </Button>
          <Button variant="gradient" icon={CheckCircle2} onClick={() => setIsNotifyModalOpen(true)}>
            Save & Notify Parents
          </Button>
        </div>
      </div>

      {/* Grid: Filters & Attendance Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card topAccent className="space-y-4">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Filter className="w-4 h-4 text-primary" /> Select Register Parameters
          </h3>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
              Attendance Date
            </label>
            <div className="relative">
              <CalendarIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-primary focus:outline-none font-bold text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
              Select Batch Classroom
            </label>
            <select
              value={selectedBatch}
              onChange={(e) => setSelectedBatch(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-primary focus:outline-none font-bold text-slate-900 dark:text-white"
            >
              <option value="All">All Batches Combined</option>
              {batches.map((b) => (
                <option key={b.id} value={b.name}>{b.name}</option>
              ))}
            </select>
          </div>

          <div className="p-3.5 rounded-xl bg-blue-50/70 dark:bg-slate-800/60 border border-blue-100 dark:border-slate-700 text-xs space-y-1">
            <span className="font-extrabold text-primary block">Biometric Gateway #01</span>
            <p className="text-slate-600 dark:text-slate-300 font-medium">Connected: All 4 Classroom Turnstiles Online</p>
          </div>
        </Card>

        {/* PieChart Donut */}
        <Card topAccent className="flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">Attendance Breakdown</h3>
              <p className="text-xs text-slate-400 font-medium">Batch: {batchStudents.length} Students</p>
            </div>
            <Badge variant="success">94.6% Avg</Badge>
          </div>

          <div className="h-52 w-full my-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  isAnimationActive
                  animationDuration={1500}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomChartTooltip unit="Students" />} />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Daily Attendance Trend AreaChart */}
        <Card topAccent className="flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">7-Day Attendance Curve</h3>
              <p className="text-xs text-slate-400 font-medium">Mon-Sat Present Ratio</p>
            </div>
            <Badge variant="primary">Weekly Trend</Badge>
          </div>

          <div className="h-52 w-full my-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dailyAttendanceTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="attGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#94A3B8" tick={{ fontSize: 11 }} />
                <YAxis domain={[90, 100]} stroke="#94A3B8" tick={{ fontSize: 11 }} />
                <Tooltip content={<CustomChartTooltip unit="%" />} />
                <Area type="monotone" dataKey="presentPct" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#attGradient)" isAnimationActive animationDuration={1500} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Attendance Register Table */}
      <Card padding="p-0" className="overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800/80 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/40">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
            Daily Attendance Register ({selectedDate})
          </h3>
          <span className="text-xs text-slate-400 font-mono font-bold">Showing {batchStudents.length} Students</span>
        </div>

        <Table headers={['Student Name', 'Roll Number', 'Batch', 'Overall %', 'Today Status Action']}>
          {batchStudents.map((st) => {
            const status = attendanceState[st.id] || 'Present';
            return (
              <TableRow key={st.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <img src={st.avatar} alt={st.name} className="w-9 h-9 rounded-xl object-cover" />
                    <div>
                      <span className="font-extrabold text-slate-900 dark:text-white block">{st.name}</span>
                      <span className="text-[10px] text-slate-400 font-medium">{st.phone}</span>
                    </div>
                  </div>
                </TableCell>

                <TableCell>
                  <span className="font-mono text-xs font-extrabold">{st.rollNo || '2026-STU-01'}</span>
                </TableCell>

                <TableCell>
                  <span className="text-xs font-semibold">{st.batch}</span>
                </TableCell>

                <TableCell>
                  <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">{st.attendance}%</span>
                </TableCell>

                <TableCell>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => toggleAttendance(st.id, 'Present')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
                        status === 'Present'
                          ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Present
                    </button>

                    <button
                      onClick={() => toggleAttendance(st.id, 'Absent')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
                        status === 'Absent'
                          ? 'bg-rose-500 text-white shadow-md shadow-rose-500/20'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                      }`}
                    >
                      <XCircle className="w-3.5 h-3.5" /> Absent
                    </button>

                    <button
                      onClick={() => toggleAttendance(st.id, 'Late')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
                        status === 'Late'
                          ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5" /> Late
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </Table>
      </Card>

      {/* QR Scanner Simulation Modal */}
      <Modal
        isOpen={isQrModalOpen}
        onClose={() => setIsQrModalOpen(false)}
        title="Student QR Code Scanner Gateway"
        subtitle="Hold student ID card QR code in front of camera sensor"
      >
        <div className="space-y-4 text-center">
          <div className="relative w-full h-64 bg-slate-900 rounded-3xl overflow-hidden border-2 border-primary/40 flex items-center justify-center">
            <Camera className="w-12 h-12 text-primary/40 animate-pulse" />
            <div className="absolute inset-8 border-2 border-dashed border-primary rounded-2xl animate-pulse pointer-events-none" />
            <span className="absolute bottom-4 text-xs font-bold text-slate-300">Biometric Sensor Ready • Scanning 30 FPS</span>
          </div>
          <div className="pt-2 flex justify-end">
            <Button variant="outline" onClick={() => setIsQrModalOpen(false)}>Close Scanner</Button>
          </div>
        </div>
      </Modal>

      {/* Attendance Notification Modal */}
      <Modal
        isOpen={isNotifyModalOpen}
        onClose={() => setIsNotifyModalOpen(false)}
        title="Confirm Parent Attendance Dispatch"
        subtitle="Review SMS alert dispatch for absent & late students"
      >
        <div className="space-y-4 text-xs">
          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-2">
            <h4 className="font-extrabold text-emerald-900 dark:text-emerald-300 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" /> Ready to Dispatch Parent SMS Notifications
            </h4>
            <p className="text-emerald-700 dark:text-emerald-400 font-medium">
              Attendance sheet for <strong>{selectedBatch}</strong> saved. {presentCount} Present, {absentCount} Absent, {lateCount} Late.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsNotifyModalOpen(false)}>Cancel</Button>
            <Button variant="gradient" icon={Send} onClick={() => setIsNotifyModalOpen(false)}>Dispatch SMS Alerts</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
