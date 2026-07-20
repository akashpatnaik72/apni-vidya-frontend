import React from 'react';
import { motion } from 'framer-motion';

const variants = {
  primary: 'bg-primary text-white hover:bg-primary-700 shadow-md shadow-primary/25 focus:ring-primary/40 border border-primary-500/30',
  secondary: 'bg-secondary text-white hover:bg-secondary-700 shadow-md shadow-secondary/25 focus:ring-secondary/40 border border-secondary-500/30',
  accent: 'bg-accent text-white hover:bg-accent-600 shadow-md shadow-accent/25 focus:ring-accent/40',
  outline: 'border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 focus:ring-primary/20 shadow-sm',
  ghost: 'bg-transparent text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 focus:ring-slate-400',
  danger: 'bg-danger text-white hover:bg-danger-600 shadow-md shadow-danger/25 focus:ring-danger/40',
  gradient: 'bg-gradient-to-r from-blue-600 via-primary to-indigo-600 text-white hover:opacity-95 shadow-lg shadow-primary/30 focus:ring-primary/40 border border-white/10',
};

const sizes = {
  sm: 'px-3 py-1.5 text-xs font-semibold rounded-xl',
  md: 'px-4 py-2 text-xs sm:text-sm font-bold rounded-xl',
  lg: 'px-6 py-3 text-sm font-extrabold rounded-2xl',
  icon: 'p-2 rounded-xl',
};

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  icon: Icon,
  iconPosition = 'left',
  disabled = false,
  onClick,
  type = 'button',
  ...props
}) => {
  return (
    <motion.button
      whileTap={{ scale: disabled ? 1 : 0.96 }}
      whileHover={{ y: disabled ? 0 : -1.5 }}
      transition={{ type: 'spring', stiffness: 450, damping: 25 }}
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 dark:focus:ring-offset-slate-900 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0 transition-transform group-hover:scale-110" />}
      {children}
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5" />}
    </motion.button>
  );
};
