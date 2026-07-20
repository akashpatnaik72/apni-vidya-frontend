import React from 'react';
import { motion } from 'framer-motion';

export const Card = ({
  children,
  className = '',
  hoverEffect = true,
  glass = false,
  padding = 'p-5 sm:p-6',
  topAccent = true,
  ...props
}) => {
  const baseClasses = glass
    ? 'glass-card rounded-2xl shadow-stripe-subtle transition-all duration-300'
    : 'bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800/80 rounded-2xl shadow-stripe-subtle transition-all duration-300';

  const hoverClasses = hoverEffect
    ? 'hover:shadow-stripe-elevated hover:-translate-y-1 hover:border-primary/40 dark:hover:border-primary/40'
    : '';

  const accentClass = topAccent ? 'card-linear-accent' : '';

  return (
    <div className={`${baseClasses} ${hoverClasses} ${accentClass} ${padding} ${className}`} {...props}>
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = '' }) => (
  <div className={`flex flex-wrap items-center justify-between gap-3 pb-3.5 sm:pb-4 border-b border-slate-100 dark:border-slate-800/80 mb-5 sm:mb-6 ${className}`}>
    {children}
  </div>
);

export const CardTitle = ({ children, className = '', icon: Icon, subtitle }) => (
  <div>
    <div className="flex items-center gap-2.5">
      {Icon && <Icon className="w-5 h-5 text-primary shrink-0" />}
      <h3 className={`text-base font-extrabold text-slate-900 dark:text-white tracking-tight ${className}`}>
        {children}
      </h3>
    </div>
    {subtitle && (
      <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 font-medium leading-relaxed">{subtitle}</p>
    )}
  </div>
);
