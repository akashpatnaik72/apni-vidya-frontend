import React from 'react';
import { Calendar } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';

export const ParentTimetablePage = () => {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
          <Calendar className="w-7 h-7 text-primary" /> Child Class Timetable
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">Classroom timetable for Aarav Sharma (JEE Super 30 - Batch A).</p>
      </div>

      <Card topAccent className="space-y-3">
        <Badge variant="primary">Batch A Schedule</Badge>
        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">Monday to Friday: 08:30 AM - 01:00 PM</h3>
        <p className="text-xs text-slate-500 font-medium">Lab Hall 101 • Dr. R. K. Handa (Physics Lead).</p>
      </Card>
    </div>
  );
};
