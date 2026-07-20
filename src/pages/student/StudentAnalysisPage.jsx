import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  TrendingUp,
  BrainCircuit,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Award,
  BookOpen,
  Target,
  ArrowUpRight,
  ShieldCheck,
  Zap
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend
} from 'recharts';
import { Card, CardHeader, CardTitle } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { StatCard } from '../../components/common/StatCard';
import { CustomChartTooltip } from '../../components/common/CustomChartTooltip';
import { subjectPerformanceTrend } from '../../data/mockData';

export const StudentAnalysisPage = () => {
  const performanceTrendData = [
    { test: 'Mock 1', physics: 88, chemistry: 92, maths: 84 },
    { test: 'Mock 2', physics: 90, chemistry: 94, maths: 88 },
    { test: 'Mock 3', physics: 94, chemistry: 96, maths: 90 },
    { test: 'Mock 4', physics: 96, chemistry: 98, maths: 94 },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
            <BrainCircuit className="w-7 h-7 text-primary" /> AI Analysis Report & Academic SWOT
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
            AI-driven score diagnostic, subject accuracy breakdown, and personalized improvement roadmap.
          </p>
        </div>

        <Badge variant="success" size="lg">
          AIR Rank Projection: #14 (All India)
        </Badge>
      </div>

      {/* Top 4 Performance Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          index={0}
          title="Overall Percentile"
          value="99.84 %ile"
          subtitle="Top 0.16% Nationally"
          trend="+0.6%"
          trendType="up"
          icon={Award}
          badgeColor="bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400"
        />
        <StatCard
          index={1}
          title="Physics Proficiency"
          value="96%"
          subtitle="Mechanics & Optics Strong"
          icon={Zap}
          badgeColor="bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400"
        />
        <StatCard
          index={2}
          title="Chemistry Proficiency"
          value="98%"
          subtitle="Organic Name Reactions 100%"
          icon={CheckCircle2}
          badgeColor="bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400"
        />
        <StatCard
          index={3}
          title="Mathematics Proficiency"
          value="94%"
          subtitle="Calculus Speed Improving"
          icon={Target}
          badgeColor="bg-purple-50 text-purple-600 dark:bg-purple-950/50 dark:text-purple-400"
        />
      </div>

      {/* AI Diagnostic Summary Card */}
      <Card topAccent className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white border-indigo-500/30">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" /> AI Academic Engine Diagnosis
            </div>
            <h3 className="text-xl font-black text-white">High Potential for AIR Top 50 Rank in JEE Advanced</h3>
            <p className="text-xs text-indigo-200 leading-relaxed font-medium max-w-2xl">
              Your conceptual mastery in Physics & Chemistry is in the 99.8th percentile. Focusing 15 additional minutes per test on Calculus numerical calculations can push your total score beyond 290 / 300.
            </p>
          </div>

          <Badge variant="primary" size="lg" className="shrink-0 bg-white/10 border-white/20 text-white">
            Confidence Index: 98.4%
          </Badge>
        </div>
      </Card>

      {/* Recharts Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Score Progression LineChart */}
        <Card topAccent>
          <CardHeader>
            <CardTitle icon={TrendingUp} subtitle="Subject-wise percentage score across Grand Mocks">
              Subject Score Progression Trend
            </CardTitle>
          </CardHeader>
          <div className="h-64 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.3} />
                <XAxis dataKey="test" stroke="#94A3B8" tick={{ fontSize: 11 }} />
                <YAxis domain={[80, 100]} stroke="#94A3B8" tick={{ fontSize: 11 }} />
                <Tooltip content={<CustomChartTooltip unit="%" />} />
                <Legend verticalAlign="top" height={36} />
                <Line type="monotone" dataKey="physics" stroke="#2563EB" strokeWidth={3} dot={{ r: 4 }} isAnimationActive animationDuration={1500} />
                <Line type="monotone" dataKey="chemistry" stroke="#10B981" strokeWidth={3} dot={{ r: 4 }} isAnimationActive animationDuration={1500} />
                <Line type="monotone" dataKey="maths" stroke="#F59E0B" strokeWidth={3} dot={{ r: 4 }} isAnimationActive animationDuration={1500} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Subject Accuracy Comparison BarChart */}
        <Card topAccent>
          <CardHeader>
            <CardTitle icon={BarChart3} subtitle="Correct vs Incorrect attempts ratio">
              Subject Accuracy & Speed Breakdown
            </CardTitle>
          </CardHeader>
          <div className="h-64 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { subject: 'Physics', accuracy: 96, speed: 90 },
                { subject: 'Chemistry', accuracy: 98, speed: 94 },
                { subject: 'Mathematics', accuracy: 94, speed: 88 },
              ]} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.3} />
                <XAxis dataKey="subject" stroke="#94A3B8" tick={{ fontSize: 11 }} />
                <YAxis domain={[80, 100]} stroke="#94A3B8" tick={{ fontSize: 11 }} />
                <Tooltip content={<CustomChartTooltip unit="%" />} />
                <Bar dataKey="accuracy" fill="#4F46E5" radius={[8, 8, 0, 0]} name="Accuracy %" isAnimationActive animationDuration={1500} />
                <Bar dataKey="speed" fill="#06B6D4" radius={[8, 8, 0, 0]} name="Speed %" isAnimationActive animationDuration={1500} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Academic SWOT Analysis Matrix Grid */}
      <Card topAccent className="space-y-4">
        <CardHeader>
          <CardTitle icon={Target} subtitle="Personalized Strength, Weakness, Opportunity & Threat matrix">
            Academic SWOT Analysis Matrix
          </CardTitle>
        </CardHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {/* Strengths */}
          <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-2">
            <h4 className="font-extrabold text-emerald-900 dark:text-emerald-300 text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Core Strengths (Rank Accelerators)
            </h4>
            <ul className="list-disc list-inside text-emerald-800 dark:text-emerald-400 space-y-1 font-medium">
              <li>Organic Reaction Mechanisms: 100% accuracy rate across last 5 tests.</li>
              <li>Rotational Dynamics & Torque: Solved 15/15 numerical questions in under 2 mins each.</li>
              <li>Low Negative Marking ratio (only 2 wrong answers in Mock #4).</li>
            </ul>
          </div>

          {/* Weaknesses */}
          <div className="p-4 rounded-2xl bg-rose-50/70 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 space-y-2">
            <h4 className="font-extrabold text-rose-900 dark:text-rose-300 text-sm flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-500" /> Key Weaknesses (Revision Areas)
            </h4>
            <ul className="list-disc list-inside text-rose-800 dark:text-rose-400 space-y-1 font-medium">
              <li>Calculus Integration by Parts: 2 calculation errors due to time rush.</li>
              <li>Inorganic Metallurgy Coordination Compounds memory retention.</li>
              <li>Speed in Section B Integer Numerical Questions.</li>
            </ul>
          </div>

          {/* Opportunities */}
          <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 space-y-2">
            <h4 className="font-extrabold text-blue-900 dark:text-blue-300 text-sm flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-500" /> Opportunities (Score Boost Potential)
            </h4>
            <ul className="list-disc list-inside text-blue-800 dark:text-blue-400 space-y-1 font-medium">
              <li>Attempting 3 additional Math questions can bump AIR rank from #14 to Top 5.</li>
              <li>Attending Dr. Handa's Advanced Doubt Clearing Counter on Wednesdays.</li>
            </ul>
          </div>

          {/* AI Suggestions */}
          <div className="p-4 rounded-2xl bg-purple-50/70 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 space-y-2">
            <h4 className="font-extrabold text-purple-900 dark:text-purple-300 text-sm flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-500" /> AI Recommended Roadmap
            </h4>
            <ul className="list-disc list-inside text-purple-800 dark:text-purple-400 space-y-1 font-medium">
              <li>Solve 20 PYQ Integer questions daily from 2018-2025 archives.</li>
              <li>Re-attempt missed Calculus questions using step-by-step AI video hints.</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};
