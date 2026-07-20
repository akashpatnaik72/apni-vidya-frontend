import React from 'react';
import { motion } from 'framer-motion';
import { Inbox, Sparkles } from 'lucide-react';
import { Button } from './Button';

export const EmptyState = ({
  title = 'No Data Found',
  description = 'There are no records matching your current filter criteria.',
  icon: Icon = Inbox,
  actionLabel,
  onAction,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center p-8 sm:p-12 text-center rounded-3xl bg-slate-50/50 dark:bg-slate-900/40 border border-dashed border-slate-200 dark:border-slate-800 my-4"
    >
      <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4 ring-4 ring-primary/5">
        <Icon className="w-7 h-7" />
      </div>

      <h4 className="text-base font-extrabold text-slate-900 dark:text-white tracking-tight">
        {title}
      </h4>

      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-sm leading-relaxed">
        {description}
      </p>

      {actionLabel && onAction && (
        <div className="mt-6">
          <Button variant="gradient" size="sm" icon={Sparkles} onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </motion.div>
  );
};
