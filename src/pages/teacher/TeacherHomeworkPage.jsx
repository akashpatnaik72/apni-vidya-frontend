import React from 'react';
import { BookOpen, Plus, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

export const TeacherHomeworkPage = () => {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
            <BookOpen className="w-7 h-7 text-primary" /> Homework & DPP Assignments
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">Track daily homework submissions across your batches.</p>
        </div>
        <Button variant="gradient" icon={Plus}>Create Assignment</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { title: 'DPP #14: Rotational Dynamics', batch: 'JEE Super 30', due: 'Tomorrow 09 AM', submitted: '24/28' },
          { title: 'NCERT Organic Chapter Line Breakdown', batch: 'NEET Achievers', due: '22 Jul 2026', submitted: '38/42' },
        ].map((hw, i) => (
          <Card key={i} topAccent>
            <div className="flex justify-between items-center">
              <Badge variant="primary">{hw.batch}</Badge>
              <span className="text-xs font-mono text-emerald-600 font-extrabold">{hw.submitted} Submitted</span>
            </div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white mt-2">{hw.title}</h3>
            <p className="text-xs text-slate-400 mt-1 font-medium">Due Date: {hw.due}</p>
          </Card>
        ))}
      </div>
    </div>
  );
};
