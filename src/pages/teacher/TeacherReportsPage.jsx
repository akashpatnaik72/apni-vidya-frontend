import React from 'react';
import { BarChart3 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';

export const TeacherReportsPage = () => {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
          <BarChart3 className="w-7 h-7 text-primary" /> Faculty Performance Reports
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">Batch score distribution and student rating benchmarks.</p>
      </div>

      <Card topAccent className="space-y-3">
        <Badge variant="success">98% Positive Faculty Rating</Badge>
        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">Batch Performance Matrix</h3>
        <p className="text-xs text-slate-500">Average student score across JEE Super 30 is 268/300 (+12 marks gain YoY).</p>
      </Card>
    </div>
  );
};
