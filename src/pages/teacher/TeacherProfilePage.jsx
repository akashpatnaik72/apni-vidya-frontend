import React from 'react';
import { User, Star, GraduationCap } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';

export const TeacherProfilePage = () => {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
          <User className="w-7 h-7 text-primary" /> Faculty Credentials & Profile
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">Educator profile, academic HOD credentials and contact details.</p>
      </div>

      <Card topAccent className="max-w-2xl space-y-4">
        <div className="flex items-center gap-4">
          <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200" alt="Dr. R. K. Handa" className="w-20 h-20 rounded-2xl object-cover ring-4 ring-primary/20" />
          <div>
            <Badge variant="primary">Physics HOD</Badge>
            <h2 className="text-xl font-black text-slate-900 dark:text-white mt-1">Dr. R. K. Handa</h2>
            <p className="text-xs text-slate-400 font-medium">14+ Years Experience • Ex-FIITJEE Senior HOD</p>
          </div>
        </div>
      </Card>
    </div>
  );
};
