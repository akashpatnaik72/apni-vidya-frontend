import React from 'react';
import { UserCheck } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';

export const ParentProfilePage = () => {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
          <UserCheck className="w-7 h-7 text-primary" /> Guardian Profile & Contact Details
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">Guardian registration profile for Rajesh Sharma.</p>
      </div>

      <Card topAccent className="max-w-2xl space-y-4">
        <Badge variant="primary font-bold">Guardian Account</Badge>
        <h2 className="text-xl font-black text-slate-900 dark:text-white">Rajesh Sharma</h2>
        <p className="text-xs text-slate-400 font-medium">Phone: +91 98123 00001 • Linked Child: Aarav Sharma (JEE Super 30)</p>
      </Card>
    </div>
  );
};
