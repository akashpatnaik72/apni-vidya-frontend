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

  const totalRankers = performanceCategoryData.reduce((acc, curr) => acc + curr.value, 0);

  return (
    <div className="mt-3 space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3 leading-snug">
            <BarChart3 className="w-7 h-7 text-primary shrink-0" /> Reports & Analytics Hub
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1.5 font-medium leading-relaxed">
            Institutional revenue trends, academic score distributions, and attendance growth.
          </p>
        </div>

        <Button variant="gradient" icon={Download} onClick={() => setIsExportModalOpen(true)} className="shrink-0">
          Download Master Executive Report
        </Button>
      </div>

      {/* Timeframe Filter Bar */}
      <Card padding="py-2.5 px-4" className="relative z-30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-3 sm:mb-4">
        <div className="flex items-center gap-3 text-xs">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          <span className="font-extrabold text-slate-900 dark:text-white leading-none">Report Timeframe:</span>
          <select
            value={selectedTimeframe}
            onChange={(e) => setSelectedTimeframe(e.target.value)}
            className="px-3 py-1 text-xs bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white rounded-xl border border-slate-200/80 dark:border-slate-800 font-bold focus:outline-none leading-tight"
          >
            <option>YTD 2026</option>
            <option>Q2 April - June 2026</option>
            <option>Last 30 Days</option>
            <option>Academic Session 2025-26</option>
          </select>
        </div>
        <Badge variant="primary" size="sm" className="self-center sm:self-auto">Updated 10 mins ago</Badge>
      </Card>

      {/* Row 1 Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Financial Revenue Projection AreaChart */}
        <Card topAccent className="h-full flex flex-col justify-between">
          <div>
            <CardHeader>
              <CardTitle icon={TrendingUp} subtitle="Monthly cashflow projection in ₹ Lakhs">
                Financial Revenue & Growth Projection ({selectedTimeframe})
              </CardTitle>
              <Badge variant="success">+18.5% YoY</Badge>
            </CardHeader>
            <div className="h-72 w-full mt-2 pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData} margin={{ top: 10, right: 20, left: 15, bottom: 0 }}>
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
          </div>
        </Card>

        {/* Refined Academic Performance Breakdown Donut Chart */}
        <Card topAccent className="h-full flex flex-col justify-between">
          <div>
            <CardHeader className="mb-3 sm:mb-4">
              <CardTitle icon={PieIcon} subtitle="Ranker distribution across competitive streams">
                Academic Performance Breakdown
              </CardTitle>
            </CardHeader>

            {/* Donut Container with centered badge label & 10-15% larger radius */}
            <div className="relative h-64 sm:h-68 w-full flex items-center justify-center">
              {/* Centered Donut Summary Label */}
              <div className="absolute top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none select-none z-10">
                <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white block leading-none tracking-tight">
                  {totalRankers}
                </span>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mt-1">
                  Rankers
                </span>
              </div>

              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={performanceCategoryData}
                    cx="50%"
                    cy="42%"
                    innerRadius={58}
                    outerRadius={96}
                    paddingAngle={4}
                    dataKey="value"
                    isAnimationActive
                    animationDuration={1500}
                  >
                    {performanceCategoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomChartTooltip unit="Students" />} />
                  <Legend
                    verticalAlign="bottom"
                    align="center"
                    iconType="circle"
                    iconSize={8}
                    wrapperStyle={{ paddingTop: '8px', fontSize: '11px', fontWeight: '700' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>
      </div>

      {/* Row 2 Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Weekly Attendance BarChart */}
        <Card topAccent className="h-full flex flex-col justify-between">
          <div>
            <CardHeader>
              <CardTitle icon={BarChart3} subtitle="Weekly attendance percentages vs absentees">
                Weekly Attendance Analytics
              </CardTitle>
            </CardHeader>
            <div className="h-72 w-full mt-2 pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={attendanceTrendData} margin={{ top: 10, right: 20, left: 15, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.3} />
                  <XAxis dataKey="week" stroke="#94A3B8" />
                  <YAxis stroke="#94A3B8" domain={[80, 100]} />
                  <Tooltip content={<CustomChartTooltip unit="%" />} />
                  <Bar dataKey="present" fill="#10B981" radius={[8, 8, 0, 0]} name="Present %" isAnimationActive animationDuration={1500} />
                  <Bar dataKey="absent" fill="#F43F5E" radius={[8, 8, 0, 0]} name="Absent %" isAnimationActive animationDuration={1500} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>

        {/* Batch Score Comparison BarChart */}
        <Card topAccent className="h-full flex flex-col justify-between">
          <div>
            <CardHeader>
              <CardTitle icon={Layers} subtitle="Average percentage score per batch program">
                Batch Performance Standard
              </CardTitle>
            </CardHeader>
            <div className="h-72 w-full mt-2 pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={batchComparisonData} margin={{ top: 10, right: 20, left: 15, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.3} />
                  <XAxis dataKey="batch" stroke="#94A3B8" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#94A3B8" domain={[60, 100]} />
                  <Tooltip content={<CustomChartTooltip unit="%" />} />
                  <Bar dataKey="avgScore" fill="#6366F1" radius={[8, 8, 0, 0]} name="Avg Score %" isAnimationActive animationDuration={1500} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>
      </div>

      {/* Export Report Modal */}
      <Modal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        title="Export Master Executive PDF Report"
        subtitle="Generate comprehensive PDF with all charts & metrics"
      >
        <div className="space-y-4 text-xs">
          <p className="text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
            Generating high-resolution executive report for <strong>{selectedTimeframe}</strong>.
          </p>
          <div className="pt-2 flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsExportModalOpen(false)}>Cancel</Button>
            <Button variant="gradient" icon={Download} onClick={() => setIsExportModalOpen(false)}>Export PDF Now</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
