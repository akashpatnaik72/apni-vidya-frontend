import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { Card } from '../ui/Card';
import { AnimatedCounter } from './AnimatedCounter';

export const StatCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendType = 'up',
  badgeColor = 'bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400',
  index = 0,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
    >
      <Card hoverEffect glass topAccent padding="p-5" className="relative overflow-hidden group">
        {/* Glow accent element */}
        <div className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-primary/10 dark:bg-primary/20 blur-xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

        <div className="flex items-start justify-between">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {title}
          </span>
          {Icon && (
            <div className={`p-2.5 rounded-xl border border-slate-100 dark:border-slate-800 ${badgeColor} transition-transform group-hover:scale-110 shadow-sm`}>
              <Icon className="w-4 h-4" />
            </div>
          )}
        </div>

        <div className="mt-3">
          <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            <AnimatedCounter value={value} />
          </div>

          <div className="mt-3 flex items-center gap-2">
            {trend && (
              <span
                className={`inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${
                  trendType === 'up'
                    ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-800/50'
                    : 'bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400 border border-rose-200/50 dark:border-rose-800/50'
                }`}
              >
                {trendType === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {trend}
              </span>
            )}
            {subtitle && (
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium truncate leading-relaxed">
                {subtitle}
              </span>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
};
