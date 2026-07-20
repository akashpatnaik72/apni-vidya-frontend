import React from 'react';
import { FileCheck, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

export const TeacherEvaluationPage = () => {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
          <FileCheck className="w-7 h-7 text-primary" /> OMR Evaluation & Subjective Grading
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">Evaluate student answer sheets and grade numerical section papers.</p>
      </div>

      <Card topAccent className="space-y-3">
        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">Pending Papers for Evaluation (12 Papers)</h3>
        {[
          { name: 'Aarav Sharma', test: 'JEE Mock #4 Subjective', score: 'Pending' },
          { name: 'Rohan Verma', test: 'JEE Mock #4 Subjective', score: 'Pending' },
        ].map((p, i) => (
          <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 flex justify-between items-center text-xs">
            <div>
              <span className="font-bold text-slate-900 dark:text-white block">{p.name}</span>
              <span className="text-slate-400">{p.test}</span>
            </div>
            <Button size="sm" variant="outline">Grade Paper</Button>
          </div>
        ))}
      </Card>
    </div>
  );
};
