import React from 'react';
import { motion } from 'framer-motion';
import { Award, Star, Trophy, Target, BookOpen, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { StatCard } from '../../components/common/StatCard';

export const StudentPortfolioPage = () => {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
          <Award className="w-7 h-7 text-amber-500" /> Academic Ranker Portfolio & Honors
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
          Official academic badge showcase, certified test honors, and competitive score history.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard index={0} title="Institute Rank" value="Rank #1" subtitle="JEE Super 30" icon={Trophy} badgeColor="bg-amber-50 text-amber-600" />
        <StatCard index={1} title="AIR Projection" value="AIR #14" subtitle="All India CBT" icon={Star} badgeColor="bg-blue-50 text-blue-600" />
        <StatCard index={2} title="Attendance Honor" value="96%" subtitle="45/47 Classes" icon={CheckCircle2} badgeColor="bg-emerald-50 text-emerald-600" />
        <StatCard index={3} title="Scholarship Status" value="25% Merit" subtitle="Screening Topper" icon={ShieldCheck} badgeColor="bg-purple-50 text-purple-600" />
      </div>

      <Card topAccent className="space-y-4">
        <CardHeader>
          <CardTitle icon={Trophy} subtitle="Verified academic badges earned during 2025-26 session">
            Earned Merit Badges
          </CardTitle>
        </CardHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: 'Grand Mock Topper 🥇', desc: 'Rank #1 in JEE Full Length Test', color: 'from-amber-500 to-orange-500' },
            { title: 'Physics Wizard ⚡', desc: '96% score in Rotational Dynamics', color: 'from-blue-500 to-indigo-500' },
            { title: 'Chemistry Star 🧪', desc: '100% Organic Reactions accuracy', color: 'from-emerald-500 to-teal-500' },
            { title: '100% Attendance Badge 🎓', desc: 'Perfect monthly lecture attendance', color: 'from-purple-500 to-pink-500' },
          ].map((b, i) => (
            <div key={i} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs">
              <div className={`w-10 h-10 rounded-2xl bg-gradient-to-tr ${b.color} text-white flex items-center justify-center font-black text-base mb-3 shadow-md`}>
                ★
              </div>
              <h4 className="font-extrabold text-slate-900 dark:text-white text-sm">{b.title}</h4>
              <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
