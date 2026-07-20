import React from 'react';
import { TrendingUp, Trophy, Award } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { StatCard } from '../../components/common/StatCard';

export const ParentPerformancePage = () => {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
          <TrendingUp className="w-7 h-7 text-primary" /> Child Academic Performance & Mocks
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">Grand Mock test scores, rank trajectory and AIR percentile reports for Aarav Sharma.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard index={0} title="Batch Rank" value="Rank #1" subtitle="JEE Super 30" icon={Trophy} badgeColor="bg-amber-50 text-amber-600" />
        <StatCard index={1} title="AIR Projection" value="AIR #14" subtitle="All India CBT Mocks" icon={Award} badgeColor="bg-blue-50 text-blue-600" />
        <StatCard index={2} title="Latest Score" value="282 / 300" subtitle="Grand Mock #4" icon={TrendingUp} badgeColor="bg-emerald-50 text-emerald-600" />
      </div>

      <Card topAccent className="space-y-3">
        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">Recent Mock Test Performance Summary</h3>
        <p className="text-xs text-slate-500 font-medium">Aarav Sharma scored 282 / 300 in JEE Main Full Length Mock #4 (99.84 percentile).</p>
      </Card>
    </div>
  );
};
