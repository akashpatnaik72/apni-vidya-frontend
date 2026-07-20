import React from 'react';
import { Megaphone } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';

export const TeacherNoticesPage = () => {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
          <Megaphone className="w-7 h-7 text-primary" /> Faculty Announcements & Notices
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">Broadcast notices to your assigned student batches.</p>
      </div>

      <Card topAccent className="space-y-3">
        <Badge variant="primary">Faculty Board</Badge>
        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">All India Grand Mock #5 Scheduled for Sunday</h3>
        <p className="text-xs text-slate-500">Mandatory for all JEE Advanced aspirants. Invigilation roster published.</p>
      </Card>
    </div>
  );
};
