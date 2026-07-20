import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Users, GraduationCap, BookOpen, Layers, CreditCard, Settings, ArrowRight, X } from 'lucide-react';
import { useData } from '../../context/DataContext';

export const GlobalSearchModal = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { students, teachers, courses, batches } = useData();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const results = [
    ...students
      .filter((s) => s.name.toLowerCase().includes(query.toLowerCase()) || s.batch.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 3)
      .map((s) => ({ type: 'Student', title: s.name, subtitle: s.batch, route: '/admin/students', icon: Users })),
    ...teachers
      .filter((t) => t.name.toLowerCase().includes(query.toLowerCase()) || t.subject.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 2)
      .map((t) => ({ type: 'Teacher', title: t.name, subtitle: t.subject, route: '/admin/teachers', icon: GraduationCap })),
    ...courses
      .filter((c) => c.name.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 2)
      .map((c) => ({ type: 'Course', title: c.name, subtitle: c.category, route: '/admin/courses', icon: BookOpen })),
    ...batches
      .filter((b) => b.name.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 2)
      .map((b) => ({ type: 'Batch', title: b.name, subtitle: `Faculty: ${b.teacher}`, route: '/admin/batches', icon: Layers })),
  ];

  const handleSelect = (route) => {
    onClose();
    navigate(route);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-md"
        />

        {/* Search Command Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="relative w-full max-w-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden z-10"
        >
          {/* Input Header */}
          <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-100 dark:border-slate-800">
            <Search className="w-5 h-5 text-primary" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search anything (e.g. Aarav, Physics, JEE Super 30, Settings)..."
              className="w-full text-sm font-semibold bg-transparent text-slate-900 dark:text-white focus:outline-none"
            />
            <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Results List */}
          <div className="p-3 max-h-80 overflow-y-auto space-y-1">
            {results.length > 0 ? (
              results.map((res, i) => {
                const Icon = res.icon;
                return (
                  <button
                    key={i}
                    onClick={() => handleSelect(res.route)}
                    className="w-full flex items-center justify-between p-3 rounded-2xl text-left hover:bg-slate-100/80 dark:hover:bg-slate-800/60 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-primary/10 text-primary">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-xs font-extrabold text-slate-900 dark:text-white block">{res.title}</span>
                        <span className="text-[10px] text-slate-400 font-semibold">{res.type} • {res.subtitle}</span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </button>
                );
              })
            ) : (
              <div className="py-8 text-center text-xs text-slate-400">
                No matching results found.
              </div>
            )}
          </div>

          {/* Footer Shortcuts */}
          <div className="px-5 py-2.5 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 font-semibold">
            <span>Navigation shortcut keys</span>
            <div className="flex items-center gap-3">
              <span><kbd className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-mono">ESC</kbd> Close</span>
              <span><kbd className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-mono">↵</kbd> Select</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
