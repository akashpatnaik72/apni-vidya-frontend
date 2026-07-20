import React from 'react';
import { motion } from 'framer-motion';
import { UserCheck, Award, CheckCircle2, Trophy, Star, BookOpen } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { StatCard } from '../../components/common/StatCard';

export const ParentChildPage = () => {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
          <UserCheck className="w-7 h-7 text-primary" /> My Child Profile & Academic Overview
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
          Comprehensive academic passport, attendance history, and batch standing for Aarav Sharma.
        </p>
      </div>

      <Card topAccent className="max-w-3xl space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pb-6 border-b border-slate-100 dark:border-slate-800">
          <img
            src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200"
            alt="Aarav Sharma"
            className="w-24 h-24 rounded-3xl object-cover ring-4 ring-primary/20 shadow-lg"
          />
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="primary">JEE Super 30 (Batch A)</Badge>
              <Badge variant="success">Batch Rank #1</Badge>
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">Aarav Sharma</h2>
            <p className="text-xs text-slate-400 font-mono mt-0.5 font-bold">Roll: 2026-JEE-01 • Guardian: Rajesh Sharma</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700">
            <span className="text-slate-400 uppercase font-bold block">Attendance Gauge</span>
            <span className="font-extrabold text-emerald-600 dark:text-emerald-400 text-base">96% Present</span>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700">
            <span className="text-slate-400 uppercase font-bold block">Grand Mock #4 Score</span>
            <span className="font-extrabold text-slate-900 dark:text-white text-base">282 / 300</span>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700">
            <span className="text-slate-400 uppercase font-bold block">Fee Settlement</span>
            <span className="font-extrabold text-emerald-600 dark:text-emerald-400 text-base">100% Cleared</span>
          </div>
        </div>
      </Card>
    </div>
  );
};
