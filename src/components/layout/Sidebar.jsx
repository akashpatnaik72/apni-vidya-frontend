import React from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  Layers,
  UserCheck,
  CalendarCheck,
  CreditCard,
  Calendar,
  BarChart3,
  Megaphone,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  School,
  FileText,
  BrainCircuit,
  Trophy,
  Download,
  Award,
  User,
  Upload,
  FileCheck,
  Sparkles,
  MessageSquare,
  X
} from 'lucide-react';
import { useData } from '../../context/DataContext';

export const Sidebar = ({ isCollapsed, setIsCollapsed, isMobileOpen, setIsMobileOpen }) => {
  const { currentRole } = useData();
  const navigate = useNavigate();
  const location = useLocation();

  const getMenuItems = () => {
    if (currentRole === 'teacher') {
      return [
        { label: 'Overview', path: '/teacher/dashboard', icon: LayoutDashboard },
        { label: 'My Batches', path: '/teacher/batches', icon: Layers },
        { label: 'My Students', path: '/teacher/students', icon: Users },
        { label: 'Mark Attendance', path: '/teacher/attendance', icon: CalendarCheck },
        { label: 'Study Materials', path: '/teacher/materials', icon: Upload },
        { label: 'Homework & DPPs', path: '/teacher/homework', icon: BookOpen },
        { label: 'Tests Creator', path: '/teacher/tests', icon: BrainCircuit },
        { label: 'OMR Evaluation', path: '/teacher/evaluation', icon: FileCheck },
        { label: 'Performance Reports', path: '/teacher/reports', icon: BarChart3 },
        { label: 'Planner Schedule', path: '/teacher/planner', icon: Calendar },
        { label: 'Faculty Notices', path: '/teacher/notices', icon: Megaphone },
        { label: 'My Profile', path: '/teacher/profile', icon: User },
        { label: 'Settings', path: '/teacher/settings', icon: Settings },
      ];
    }
    if (currentRole === 'student') {
      return [
        { label: 'My Portal', path: '/student/dashboard', icon: LayoutDashboard },
        { label: 'Enrolled Courses', path: '/student/courses', icon: BookOpen },
        { label: 'Study Materials', path: '/student/materials', icon: Download },
        { label: 'Class Schedule', path: '/student/schedule', icon: Calendar },
        { label: 'Give Test', path: '/student/tests', icon: FileText },
        { label: 'Analysis Report', path: '/student/analysis', icon: BrainCircuit },
        { label: 'Leaderboard', path: '/student/leaderboard', icon: Trophy },
        { label: 'My Fee Details', path: '/student/fees', icon: CreditCard },
        { label: 'Student Notices', path: '/student/notices', icon: Megaphone },
        { label: 'Honors Portfolio', path: '/student/portfolio', icon: Award },
        { label: 'Student Passport', path: '/student/profile', icon: User },
        { label: 'Settings', path: '/student/settings', icon: Settings },
      ];
    }
    if (currentRole === 'parent') {
      return [
        { label: 'Child Dashboard', path: '/parent/dashboard', icon: LayoutDashboard },
        { label: 'Child Profile', path: '/parent/child', icon: UserCheck },
        { label: 'Attendance Track', path: '/parent/attendance', icon: CalendarCheck },
        { label: 'Academic Scores', path: '/parent/performance', icon: BarChart3 },
        { label: 'Fee Receipts', path: '/parent/fees', icon: CreditCard },
        { label: 'Child Timetable', path: '/parent/timetable', icon: Calendar },
        { label: 'PTM Notices', path: '/parent/notices', icon: Megaphone },
        { label: 'Faculty Messages', path: '/parent/messages', icon: MessageSquare },
        { label: 'Guardian Profile', path: '/parent/profile', icon: User },
        { label: 'Settings', path: '/parent/settings', icon: Settings },
      ];
    }
    // Admin default
    return [
      { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
      { label: 'Students', path: '/admin/students', icon: Users },
      { label: 'Teachers', path: '/admin/teachers', icon: GraduationCap },
      { label: 'Courses', path: '/admin/courses', icon: BookOpen },
      { label: 'Batches', path: '/admin/batches', icon: Layers },
      { label: 'Admissions', path: '/admin/admissions', icon: UserCheck },
      { label: 'Attendance', path: '/admin/attendance', icon: CalendarCheck },
      { label: 'Fees & Invoices', path: '/admin/fees', icon: CreditCard },
      { label: 'Reports & Analytics', path: '/admin/reports', icon: BarChart3 },
      { label: 'Timetable Master', path: '/admin/timetable', icon: Calendar },
      { label: 'Announcements', path: '/admin/announcements', icon: Megaphone },
      { label: 'Settings', path: '/admin/settings', icon: Settings },
    ];
  };

  const menuItems = getMenuItems();

  return (
    <>
      {/* Mobile Drawer Overlay with Smooth Fade Animation */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileOpen(false)}
            className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-md lg:hidden"
          />
        )}
      </AnimatePresence>

      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 flex flex-col bg-white dark:bg-slate-900 border-r border-slate-200/80 dark:border-slate-800 transition-transform duration-300 ease-out ${
          isCollapsed ? 'w-20' : 'w-64'
        } ${
          isMobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between h-14 sm:h-16 px-4 border-b border-slate-100 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-primary to-indigo-600 text-white font-black text-xl shadow-md shadow-primary/25 shrink-0">
              <School className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            {!isCollapsed && (
              <div className="flex flex-col truncate">
                <span className="font-extrabold text-sm sm:text-base tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
                  Apni Vidya <span className="text-[10px] font-extrabold text-primary px-1.5 py-0.5 rounded-md bg-primary/10 border border-primary/20">2.0</span>
                </span>
                <span className="text-[9px] sm:text-[10px] text-slate-400 font-extrabold truncate uppercase tracking-wider">
                  ERP Platform
                </span>
              </div>
            )}
          </div>

          {/* Mobile close button */}
          <button
            onClick={() => setIsMobileOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 lg:hidden"
            aria-label="Close Navigation Drawer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Desktop collapse toggle */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:flex items-center justify-center w-7 h-7 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Role Quick Switcher Badge */}
        {!isCollapsed && (
          <div className="px-4 py-2.5 bg-slate-50/70 dark:bg-slate-800/40 border-b border-slate-100 dark:border-slate-800/80 shrink-0">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Active Portal</span>
              <span className="text-[10px] sm:text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 capitalize">
                {currentRole}
              </span>
            </div>
          </div>
        )}

        {/* Navigation Links */}
        <div className="flex-1 px-3 py-3 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileOpen(false)}
                className={`relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 group ${
                  isActive
                    ? 'bg-primary text-white shadow-md shadow-primary/25 border border-white/10'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100/80 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                    isActive ? 'text-white' : 'text-slate-400 group-hover:text-primary'
                  }`}
                />
                {!isCollapsed && (
                  <span className="truncate">{item.label}</span>
                )}
                {isCollapsed && (
                  <div className="absolute left-full ml-2 px-2.5 py-1 bg-slate-900 text-white text-xs font-medium rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity z-50 whitespace-nowrap shadow-xl">
                    {item.label}
                  </div>
                )}
              </NavLink>
            );
          })}
        </div>

        {/* User Sign Out */}
        <div className="p-3 border-t border-slate-100 dark:border-slate-800 shrink-0">
          <button
            onClick={() => navigate('/')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors ${
              isCollapsed ? 'justify-center' : ''
            }`}
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {!isCollapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>
    </>
  );
};
