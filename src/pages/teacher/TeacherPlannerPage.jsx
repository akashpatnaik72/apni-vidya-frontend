import React from 'react';
import { Calendar, Clock } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';

export const TeacherPlannerPage = () => {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
          <Calendar className="w-7 h-7 text-primary" /> Faculty Academic Planner & Timetable
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">Daily lecture schedule, room allocations and doubt sessions.</p>
      </div>

      <Card topAccent className="space-y-3">
        <Badge variant="primary">3 Classes Today</Badge>
        {[
          { time: '08:30 AM - 10:30 AM', topic: 'Rotation Mechanics & Center of Mass', room: 'Lab Hall 101' },
          { time: '11:00 AM - 01:00 PM', topic: 'Electrostatics & Gauss Law Shortcuts', room: 'Classroom 302' },
        ].map((c, i) => (
          <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs flex justify-between items-center">
            <div>
              <span className="font-bold text-slate-900 dark:text-white block">{c.topic}</span>
              <span className="text-slate-400">{c.time} • Room {c.room}</span>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
};
