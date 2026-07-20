import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Download, PieChart as PieIcon, LineChart as LineIcon, Filter, CheckCircle2, Layers } from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend
} from 'recharts';
import { Card, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { CustomChartTooltip } from '../../components/common/CustomChartTooltip';
import { revenueData, studentGrowthData, attendanceTrendData, batchComparisonData } from '../../data/mockData';

export const ReportsPage = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('YTD 2026');
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  const performanceCategoryData = [
    { name: 'JEE Advanced Rankers (AIR < 1000)', value: 45, color: '#2563EB' },
    { name: 'NEET Medical Top Rankers', value: 68, color: '#10B981' },
    { name: 'Foundation Olympiad Gold', value: 32, color: '#F59E0B' },
    { name: 'Needs Academic Improvement', value: 18, color: '#F43F5E' },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
            <BarChart3 className="w-7 h-7 text-primary" /> Reports & Analytics Hub
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
            Institutional revenue trends, academic score distributions, and attendance growth.
          </p>
        </div>

        <Button variant="gradient" icon={Download} onClick={() => setIsExportModalOpen(true)}>
          Download Master Executive Report
        </Button>
      </div>

      {/* Timeframe Filter Bar */}
      <Card padding="p-4" className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          <span className="text-xs font-extrabold text-slate-900 dark:text-white">Report Timeframe:</span>
          <select
            value={selectedTimeframe}
            onChange={(e) => setSelectedTimeframe(e.target.value)}
            className="px-3 py-1.5 text-xs bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white rounded-xl border border-slate-200/80 dark:border-slate-800 font-bold"
          >
            <option>YTD 2026</option>
            <option>Q2 April - June 2026</option>
            <option>Last 30 Days</option>
            <option>Academic Session 2025-26</option>
          </select>
        </div>
        <Badge variant="primary">Updated 10 mins ago</Badge>
      </Card>

      {/* Row 1 Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Financial Revenue Projection AreaChart */}
        <Card topAccent>
          <CardHeader>
            <CardTitle icon={TrendingUp} subtitle="Monthly cashflow projection in ₹ Lakhs">
              Financial Revenue & Growth Projection ({selectedTimeframe})
            </CardTitle>
            <Badge variant="success">+18.5% YoY</Badge>
          </CardHeader>
          <div className="h-72 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.3} />
                <XAxis dataKey="month" stroke="#94A3B8" />
                <YAxis stroke="#94A3B8" tickFormatter={(val) => `₹${val / 100000}L`} />
                <Tooltip content={<CustomChartTooltip />} />
                <Area type="monotone" dataKey="revenue" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" isAnimationActive animationDuration={1500} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Academic Performance Breakdown PieChart */}
        <Card topAccent>
          <CardHeader>
            <CardTitle icon={PieIcon} subtitle="Ranker distribution across competitive streams">
              Academic Performance Breakdown
            </CardTitle>
          </CardHeader>
          <div className="h-72 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={performanceCategoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="value"
                  isAnimationActive
                  animationDuration={1500}
                >
                  {performanceCategoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomChartTooltip unit="Students" />} />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Row 2 Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Attendance BarChart */}
        <Card topAccent>
          <CardHeader>
            <CardTitle icon={BarChart3} subtitle="Weekly attendance percentages vs absentees">
              Weekly Attendance Analytics
            </CardTitle>
          </CardHeader>
          <div className="h-72 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.3} />
                <XAxis dataKey="week" stroke="#94A3B8" />
                <YAxis stroke="#94A3B8" domain={[80, 100]} />
                <Tooltip content={<CustomChartTooltip unit="%" />} />
                <Bar dataKey="present" fill="#10B981" radius={[8, 8, 0, 0]} name="Present %" isAnimationActive animationDuration={1500} />
                <Bar dataKey="absent" fill="#F43F5E" radius={[8, 8, 0, 0]} name="Absent %" isAnimationActive animationDuration={1500} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Batch Comparison BarChart */}
        <Card topAccent>
          <CardHeader>
            <CardTitle icon={Layers} subtitle="Average test score vs attendance % per batch">
              Batch Performance Comparison
            </CardTitle>
          </CardHeader>
          <div className="h-72 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={batchComparisonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.3} />
                <XAxis dataKey="batch" stroke="#94A3B8" tick={{ fontSize: 11 }} />
                <YAxis stroke="#94A3B8" domain={[60, 100]} />
                <Tooltip content={<CustomChartTooltip unit="%" />} />
                <Bar dataKey="avgScore" fill="#4F46E5" radius={[8, 8, 0, 0]} name="Avg Score %" isAnimationActive animationDuration={1500} />
                <Bar dataKey="attendance" fill="#06B6D4" radius={[8, 8, 0, 0]} name="Attendance %" isAnimationActive animationDuration={1500} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Export Report Modal */}
      <Modal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        title="Export Master Executive Analytics"
        subtitle="Select format and metrics to compile report"
      >
        <form onSubmit={(e) => { e.preventDefault(); setIsExportModalOpen(false); }} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
              Select Export Format
            </label>
            <select className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold">
              <option>Executive PDF Report (With Graphs)</option>
              <option>Raw Financial Ledger CSV</option>
              <option>Student Performance Excel Matrix</option>
            </select>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
            <Button variant="outline" type="button" onClick={() => setIsExportModalOpen(false)}>Cancel</Button>
            <Button variant="gradient" type="submit" icon={CheckCircle2}>Generate & Download</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
