import React from 'react';
import { Megaphone } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';

export const ParentNoticesPage = () => {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
          <Megaphone className="w-7 h-7 text-primary" /> Parent Broadcast Notices & PTM Alerts
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">Important announcements sent to guardians.</p>
      </div>

      <Card topAccent className="space-y-3">
        <Badge variant="warning">PTM Notice</Badge>
        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">Physical PTM Scheduled for Saturday 26th July</h3>
        <p className="text-xs text-slate-500 font-medium">10:00 AM to 02:00 PM at South Extension Campus.</p>
      </Card>
    </div>
  );
};
