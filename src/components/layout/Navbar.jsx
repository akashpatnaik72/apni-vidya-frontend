import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Bell,
  Sun,
  Moon,
  Menu,
  Shield,
  UserCheck,
  GraduationCap,
  Users,
  CheckCircle2,
  ChevronDown,
  Sparkles,
  Command,
  Settings,
  LogOut,
  School,
  X
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { GlobalSearchModal } from '../common/GlobalSearchModal';

export const Navbar = ({ setIsMobileOpen }) => {
  const { theme, toggleTheme } = useTheme();
  const { currentRole, setCurrentRole } = useData();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showRoleSelector, setShowRoleSelector] = useState(false);

  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Fee Payment Received', desc: '₹35,000 paid by Aarav Sharma', time: '10m ago', unread: true },
    { id: 2, title: 'New Admission Lead', desc: 'Devansh Nanda applied for JEE Pinnacle', time: '45m ago', unread: true },
    { id: 3, title: 'Attendance Warning', desc: 'NEET Achievers 3 absent today', time: '2h ago', unread: false },
  ]);

  // Command K Shortcut Listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const roles = [
    { role: 'admin', label: 'Administrator', icon: Shield, route: '/admin/dashboard' },
    { role: 'teacher', label: 'Faculty / Teacher', icon: GraduationCap, route: '/teacher/dashboard' },
    { role: 'student', label: 'Student Portal', icon: Users, route: '/student/dashboard' },
    { role: 'parent', label: 'Parent Portal', icon: UserCheck, route: '/parent/dashboard' },
  ];

  const handleRoleSwitch = (r) => {
    setCurrentRole(r.role);
    setShowRoleSelector(false);
    showToast(`Switched to ${r.label} Portal`, 'info');
    navigate(r.route);
  };

  const markAllNotificationsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, unread: false })));
    showToast('All notifications marked as read', 'success');
  };

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <>
      <header className="sticky top-0 z-30 flex items-center justify-between h-14 sm:h-16 px-3 sm:px-6 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800 transition-colors">
        {/* Left section: Mobile Hamburger & App Brand / Search */}
        <div className="flex items-center gap-2 sm:gap-4 flex-1 min-w-0">
          <button
            onClick={() => setIsMobileOpen(true)}
            className="p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl lg:hidden transition-colors shrink-0"
            aria-label="Open Navigation Drawer"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Mobile App Title & Role Badge (Visible on < 1024px) */}
          <div className="flex lg:hidden items-center gap-2 overflow-hidden shrink-0">
            <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-gradient-to-tr from-blue-600 via-primary to-indigo-600 text-white font-black text-xs shadow-sm shrink-0">
              <School className="w-3.5 h-3.5 text-white" />
            </div>
            <div className="flex flex-col truncate">
              <span className="font-black text-xs sm:text-sm text-slate-900 dark:text-white leading-tight truncate">
                ApniVidya
              </span>
              <span className="text-[8px] sm:text-[9px] font-black text-primary uppercase tracking-wider">
                {currentRole}
              </span>
            </div>
          </div>

          {/* Search bar trigger (Visible on Desktop) */}
          <div
            onClick={() => setIsSearchOpen(true)}
            className="relative hidden lg:block w-full max-w-sm cursor-pointer"
          >
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              readOnly
              placeholder="Search students, courses, fees..."
              className="w-full pl-10 pr-12 py-2 text-xs sm:text-sm bg-slate-100/90 dark:bg-slate-800/90 text-slate-900 dark:text-white rounded-xl border border-transparent hover:border-primary/40 focus:outline-none transition-all cursor-pointer shadow-inner"
            />
            <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-slate-200/70 dark:bg-slate-700/70 text-[10px] font-bold text-slate-500 dark:text-slate-400">
              <Command className="w-3 h-3" /> K
            </div>
          </div>
        </div>

        {/* Right section: Quick search, Role switcher, Notifications, Dark mode, Profile */}
        <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
          {/* Mobile Search Button */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl lg:hidden transition-colors"
          >
            <Search className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Quick Role Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => { setShowRoleSelector(!showRoleSelector); setShowNotifications(false); setShowProfileDropdown(false); }}
              className="flex items-center gap-1 px-2 py-1 sm:px-2.5 sm:py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200/60 dark:border-slate-700 hover:border-primary/50 transition-all shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse shrink-0" />
              <span className="hidden sm:inline capitalize">Role: {currentRole}</span>
              <span className="sm:hidden uppercase text-[10px] font-extrabold">{currentRole[0]}</span>
              <ChevronDown className="w-3 h-3 text-slate-400 shrink-0" />
            </button>

            <AnimatePresence>
              {showRoleSelector && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="fixed top-14 left-3 right-3 sm:absolute sm:top-auto sm:right-0 sm:left-auto sm:mt-2 sm:w-60 max-w-[calc(100vw-1.5rem)] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-1.5 z-50"
                >
                  <div className="px-3 py-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                    <span>Switch Portal View</span>
                    <button onClick={() => setShowRoleSelector(false)} className="sm:hidden text-slate-400">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {roles.map((r) => {
                    const Icon = r.icon;
                    const isSelected = currentRole === r.role;
                    return (
                      <button
                        key={r.role}
                        onClick={() => handleRoleSwitch(r)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-colors ${
                          isSelected
                            ? 'bg-primary/10 text-primary dark:bg-primary/20'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon className="w-4 h-4" />
                          <span>{r.label}</span>
                        </div>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-primary" />}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => { setShowNotifications(!showNotifications); setShowRoleSelector(false); setShowProfileDropdown(false); }}
              className="relative p-1.5 sm:p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
            >
              <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
              {unreadCount > 0 && (
                <>
                  <span className="absolute top-1 right-1 sm:top-1.5 sm:right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900 animate-ping" />
                  <span className="absolute top-1 right-1 sm:top-1.5 sm:right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900" />
                </>
              )}
            </button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="fixed top-14 left-3 right-3 sm:absolute sm:top-auto sm:right-0 sm:left-auto sm:mt-2 sm:w-80 max-w-[calc(100vw-1.5rem)] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-4 z-50"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                    <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">Notifications</h4>
                    <div className="flex items-center gap-2">
                      {unreadCount > 0 ? (
                        <button
                          onClick={markAllNotificationsRead}
                          className="text-[10px] font-bold text-primary hover:underline"
                        >
                          Mark all read
                        </button>
                      ) : (
                        <span className="text-[10px] text-slate-400 font-semibold">All Read</span>
                      )}
                      <button onClick={() => setShowNotifications(false)} className="sm:hidden text-slate-400 p-0.5">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 space-y-2 max-h-64 overflow-y-auto">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`p-3 rounded-xl border text-xs transition-colors ${
                          n.unread
                            ? 'bg-blue-50/70 dark:bg-slate-800/80 border-blue-100 dark:border-slate-700'
                            : 'bg-slate-50 dark:bg-slate-800/40 border-slate-100 dark:border-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900 dark:text-white">{n.title}</span>
                          <span className="text-[10px] text-slate-400">{n.time}</span>
                        </div>
                        <p className="text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">{n.desc}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Dark Mode Toggle Button */}
          <button
            onClick={() => {
              toggleTheme();
              showToast(`Switched to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`, 'info');
            }}
            className="p-1.5 sm:p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
            title="Toggle Dark/Light Mode"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-slate-600" />
            )}
          </button>

          {/* Profile Avatar & Interactive Dropdown */}
          <div className="relative">
            <button
              onClick={() => { setShowProfileDropdown(!showProfileDropdown); setShowNotifications(false); setShowRoleSelector(false); }}
              className="flex items-center gap-2 pl-1.5 sm:pl-2.5 border-l border-slate-200 dark:border-slate-800 hover:opacity-90 transition-opacity"
            >
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
                alt="Profile Avatar"
                className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl object-cover ring-2 ring-primary/30"
              />
              <div className="hidden md:flex flex-col text-left">
                <span className="text-xs font-extrabold text-slate-900 dark:text-white leading-tight">
                  Dr. S. K. Bansal
                </span>
                <span className="text-[10px] font-bold text-slate-400 capitalize">
                  {currentRole} Administrator
                </span>
              </div>
            </button>

            <AnimatePresence>
              {showProfileDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="fixed top-14 left-3 right-3 sm:absolute sm:top-auto sm:right-0 sm:left-auto sm:mt-2 sm:w-56 max-w-[calc(100vw-1.5rem)] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-2 z-50 space-y-1"
                >
                  <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800 flex justify-between items-start">
                    <div>
                      <span className="font-extrabold text-xs text-slate-900 dark:text-white block">Dr. S. K. Bansal</span>
                      <span className="text-[10px] text-slate-400 font-semibold">contact@apnividya2.org</span>
                    </div>
                    <button onClick={() => setShowProfileDropdown(false)} className="sm:hidden text-slate-400 p-0.5">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    onClick={() => { setShowProfileDropdown(false); navigate('/admin/settings'); }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
                  >
                    <Settings className="w-4 h-4 text-slate-400" />
                    <span>Institute Settings</span>
                  </button>

                  <button
                    onClick={() => {
                      toggleTheme();
                      setShowProfileDropdown(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
                  >
                    {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-400" />}
                    <span>Theme: {theme.toUpperCase()}</span>
                  </button>

                  <div className="pt-1 border-t border-slate-100 dark:border-slate-800">
                    <button
                      onClick={() => { setShowProfileDropdown(false); navigate('/'); }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* Global Command Search Modal */}
      <GlobalSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};
