import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sidebar } from '../components/layout/Sidebar';
import { Navbar } from '../components/layout/Navbar';
import { MobileBottomNav } from '../components/layout/MobileBottomNav';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { useData } from '../context/DataContext';

export const DashboardLayout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();
  const { currentRole, setCurrentRole } = useData();

  // Auto-sync active role with current URL path prefix
  useEffect(() => {
    if (location.pathname.startsWith('/student') && currentRole !== 'student') {
      setCurrentRole('student');
    } else if (location.pathname.startsWith('/teacher') && currentRole !== 'teacher') {
      setCurrentRole('teacher');
    } else if (location.pathname.startsWith('/parent') && currentRole !== 'parent') {
      setCurrentRole('parent');
    } else if (location.pathname.startsWith('/admin') && currentRole !== 'admin') {
      setCurrentRole('admin');
    }
  }, [location.pathname, currentRole, setCurrentRole]);

  return (
    <div className="min-h-screen bg-surface-light dark:bg-surface-darkBg text-slate-900 dark:text-slate-100 flex transition-colors duration-200 bg-grid-pattern overflow-x-hidden">
      {/* Sidebar for Desktop */}
      <Sidebar
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      {/* Main Content Area */}
      <div
        className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${
          isCollapsed ? 'lg:pl-20' : 'lg:pl-64'
        }`}
      >
        {/* Top Navbar */}
        <Navbar setIsMobileOpen={setIsMobileOpen} />

        {/* Page Content with Framer Motion Route Transitions */}
        <main className="flex-1 p-5 sm:p-7 lg:p-8 max-w-7xl w-full mx-auto space-y-6 sm:space-y-8 overflow-x-hidden pb-24 lg:pb-8">
          <Breadcrumbs />

          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Mobile Fixed Bottom App Navigation (Visible on mobile viewports < 1024px) */}
      <MobileBottomNav />
    </div>
  );
};
