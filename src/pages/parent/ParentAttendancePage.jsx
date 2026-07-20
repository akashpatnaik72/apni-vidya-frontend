import React from 'react';
import { CalendarCheck, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';

export const ParentAttendancePage = () => {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
          <CalendarCheck className="w-7 h-7 text-primary" /> Child Attendance Track & SMS Logs
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">Daily biometric turnstile check-in logs for Aarav Sharma.</p>
      </div>

      <Card topAccent className="space-y-3">
        <div className="flex justify-between items-center">
          <Badge variant="success">96% Overall Attendance</Badge>
          <span className="text-xs font-mono text-slate-400">45/47 Lectures Attended</span>
        </div>
        <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs font-bold text-emerald-800 dark:text-emerald-300">
          Today (20 Jul 2026): Present in Lab Hall 101 at 08:24 AM (Biometric Gateway #1).
        </div>
      </Card>
    </div>
  );
};
