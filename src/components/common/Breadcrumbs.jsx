import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export const Breadcrumbs = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  if (pathnames.length === 0) return null;

  const getHomeLink = () => {
    if (location.pathname.startsWith('/student')) return '/student/dashboard';
    if (location.pathname.startsWith('/teacher')) return '/teacher/dashboard';
    if (location.pathname.startsWith('/parent')) return '/parent/dashboard';
    return '/admin/dashboard';
  };

  return (
    <nav className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-6 sm:mb-8">
      <Link
        to={getHomeLink()}
        className="flex items-center gap-1 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
      >
        <Home className="w-3.5 h-3.5" />
        <span>Home</span>
      </Link>

      {pathnames.map((value, index) => {
        const to = `/${pathnames.slice(0, index + 1).join('/')}`;
        const isLast = index === pathnames.length - 1;
        const formatted = value.charAt(0).toUpperCase() + value.slice(1);

        return (
          <React.Fragment key={to}>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 shrink-0" />
            {isLast ? (
              <span className="font-extrabold text-slate-900 dark:text-white capitalize">
                {formatted}
              </span>
            ) : (
              <Link
                to={to}
                className="hover:text-slate-700 dark:hover:text-slate-200 transition-colors capitalize"
              >
                {formatted}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
