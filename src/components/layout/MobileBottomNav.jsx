import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  BarChart3,
  Grid,
  FileText,
  BrainCircuit,
  BookOpen,
  Trophy,
  Upload,
  FileCheck,
  Calendar,
  CreditCard,
  UserCheck,
  X,
  Megaphone,
  Award,
  User,
  Settings,
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { useData } from '../../context/DataContext';

export const MobileBottomNav = () => {
  const { currentRole } = useData();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMoreOpen, setIsMoreOpen] = useState(false);

  // Define main 4 primary tabs + "More" tab for each role
  const getNavTabs = () => {
    if (currentRole === 'teacher') {
      return [
        { label: 'Overview', path: '/teacher/dashboard', icon: LayoutDashboard },
        { label: 'Material', path: '/teacher/materials', icon: Upload },
        { label: 'AI Test', path: '/teacher/tests', icon: BrainCircuit },
        { label: 'Evaluate', path: '/teacher/evaluation', icon: FileCheck },
      ];
    }
    if (currentRole === 'student') {
      return [
        { label: 'Tests', path: '/student/tests', icon: FileText },
        { label: 'Analysis', path: '/student/analysis', icon: BrainCircuit },
        { label: 'Courses', path: '/student/courses', icon: BookOpen },
        { label: 'Ranking', path: '/student/leaderboard', icon: Trophy },
      ];
    }
    if (currentRole === 'parent') {
      return [
        { label: 'Overview', path: '/parent/dashboard', icon: LayoutDashboard },
        { label: 'Scores', path: '/parent/performance', icon: BarChart3 },
        { label: 'Attendance', path: '/parent/attendance', icon: CalendarCheck },
        { label: 'Fees', path: '/parent/fees', icon: CreditCard },
      ];
    }
    // Admin default
    return [
      { label: 'Home', path: '/admin/dashboard', icon: LayoutDashboard },
      { label: 'Students', path: '/admin/students', icon: Users },
      { label: 'Attendance', path: '/admin/attendance', icon: CalendarCheck },
      { label: 'Reports', path: '/admin/reports', icon: BarChart3 },
    ];
  };

  // Define remaining menu items for the "More" bottom sheet
  const getMoreItems = () => {
    if (currentRole === 'teacher') {
      return [
        { label: 'My Batches', path: '/teacher/batches', icon: BookOpen },
        { label: 'My Students', path: '/teacher/students', icon: Users },
        { label: 'Homework & DPPs', path: '/teacher/homework', icon: FileText },
        { label: 'Planner Schedule', path: '/teacher/planner', icon: Calendar },
        { label: 'Faculty Notices', path: '/teacher/notices', icon: Megaphone },
        { label: 'My Profile', path: '/teacher/profile', icon: User },
        { label: 'Settings', path: '/teacher/settings', icon: Settings },
      ];
    }
    if (currentRole === 'student') {
      return [
        { label: 'My Portal Dashboard', path: '/student/dashboard', icon: LayoutDashboard },
        { label: 'Study Materials', path: '/student/materials', icon: Upload },
        { label: 'Class Schedule', path: '/student/schedule', icon: Calendar },
        { label: 'My Fee Details', path: '/student/fees', icon: CreditCard },
        { label: 'Student Notices', path: '/student/notices', icon: Megaphone },
        { label: 'Honors Portfolio', path: '/student/portfolio', icon: Award },
        { label: 'Student Passport', path: '/student/profile', icon: User },
        { label: 'Settings', path: '/student/settings', icon: Settings },
      ];
    }
    if (currentRole === 'parent') {
      return [
        { label: 'Child Profile', path: '/parent/child', icon: UserCheck },
        { label: 'Child Timetable', path: '/parent/timetable', icon: Calendar },
        { label: 'PTM Notices', path: '/parent/notices', icon: Megaphone },
        { label: 'Faculty Messages', path: '/parent/messages', icon: MessageSquare },
        { label: 'Guardian Profile', path: '/parent/profile', icon: User },
        { label: 'Settings', path: '/parent/settings', icon: Settings },
      ];
    }
    // Admin default
    return [
      { label: 'Faculty Members', path: '/admin/teachers', icon: Users },
      { label: 'Course Catalog', path: '/admin/courses', icon: BookOpen },
      { label: 'Batches', path: '/admin/batches', icon: BookOpen },
      { label: 'Admissions', path: '/admin/admissions', icon: UserCheck },
      { label: 'Fees & Invoices', path: '/admin/fees', icon: CreditCard },
      { label: 'Timetable Master', path: '/admin/timetable', icon: Calendar },
      { label: 'Announcements', path: '/admin/announcements', icon: Megaphone },
      { label: 'Settings', path: '/admin/settings', icon: Settings },
    ];
  };

  const navTabs = getNavTabs();
  const moreItems = getMoreItems();

  return (
    <>
      {/* Mobile Fixed Bottom Navigation Bar (Visible only below 1024px) */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-t border-slate-200/80 dark:border-slate-800 px-1 py-1 shadow-2xl transition-colors">
        <div className="grid grid-cols-5 items-center max-w-md mx-auto">
          {navTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = location.pathname === tab.path;

            return (
              <NavLink
                key={tab.path}
                to={tab.path}
                onClick={() => setIsMoreOpen(false)}
                className={`flex flex-col items-center justify-center min-h-[48px] py-1 rounded-2xl transition-all ${
                  isActive
                    ? 'text-primary font-black scale-105'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-semibold'
                }`}
              >
                <div className={`p-1 rounded-xl ${isActive ? 'bg-primary/10 dark:bg-primary/20' : ''}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[10px] tracking-tight truncate max-w-[64px] text-center leading-none mt-0.5">
                  {tab.label}
                </span>
              </NavLink>
            );
          })}

          {/* "More" Sheet Trigger Tab */}
          <button
            onClick={() => setIsMoreOpen(!isMoreOpen)}
            className={`flex flex-col items-center justify-center min-h-[48px] py-1 rounded-2xl transition-all ${
              isMoreOpen
                ? 'text-primary font-black scale-105'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-semibold'
            }`}
          >
            <div className={`p-1 rounded-xl ${isMoreOpen ? 'bg-primary/10 dark:bg-primary/20' : ''}`}>
              <Grid className="w-5 h-5" />
            </div>
            <span className="text-[10px] tracking-tight leading-none mt-0.5">More</span>
          </button>
        </div>
      </nav>

      {/* "More" Slide-up Mobile Bottom Sheet */}
      <AnimatePresence>
        {isMoreOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMoreOpen(false)}
              className="fixed inset-0 bg-slate-950/70 backdrop-blur-md"
            />

            {/* Bottom Sheet Container */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="relative z-10 w-full bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 rounded-t-3xl p-5 shadow-2xl max-h-[82vh] overflow-y-auto"
            >
              {/* Handle Bar */}
              <div className="w-12 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full mx-auto mb-4" />

              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-4">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-primary" /> {currentRole.toUpperCase()} Menu Vault
                  </h3>
                  <p className="text-xs text-slate-400 font-medium">All dedicated portal features</p>
                </div>
                <button
                  onClick={() => setIsMoreOpen(false)}
                  className="p-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Grid of More Pages */}
              <div className="grid grid-cols-2 gap-3 pb-8">
                {moreItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;

                  return (
                    <button
                      key={item.path}
                      onClick={() => {
                        setIsMoreOpen(false);
                        navigate(item.path);
                      }}
                      className={`flex items-center gap-3 p-3 rounded-2xl text-left border transition-all ${
                        isActive
                          ? 'bg-primary text-white border-primary shadow-md shadow-primary/20'
                          : 'bg-slate-50 dark:bg-slate-800/60 border-slate-100 dark:border-slate-800 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <div className={`p-2 rounded-xl shrink-0 ${isActive ? 'bg-white/20' : 'bg-primary/10 text-primary'}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
