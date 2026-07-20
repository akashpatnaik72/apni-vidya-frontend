import React from 'react';

export const Skeleton = ({ className = '', height = 'h-4', width = 'w-full', rounded = 'rounded-xl' }) => {
  return (
    <div className={`animate-shimmer ${height} ${width} ${rounded} ${className}`} />
  );
};

export const StatCardSkeleton = () => (
  <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-3">
    <div className="flex justify-between items-center">
      <Skeleton width="w-24" height="h-3" />
      <Skeleton width="w-8" height="h-8" rounded="rounded-xl" />
    </div>
    <Skeleton width="w-32" height="h-8" />
    <Skeleton width="w-20" height="h-3" />
  </div>
);

export const TableRowSkeleton = ({ columns = 5 }) => (
  <tr className="border-b border-slate-100 dark:border-slate-800/60">
    {Array.from({ length: columns }).map((_, idx) => (
      <td key={idx} className="px-6 py-4">
        <Skeleton height="h-4" width={idx === 0 ? 'w-36' : 'w-24'} />
      </td>
    ))}
  </tr>
);
