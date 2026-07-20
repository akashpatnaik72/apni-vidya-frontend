import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Search,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  Download,
  Filter
} from 'lucide-react';
import { Button } from './Button';
import { Badge } from './Badge';
import { EmptyState } from './EmptyState';

// Standard Table Components
export const Table = ({ children, className = '' }) => (
  <div className={`w-full overflow-x-auto rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-stripe-subtle ${className}`}>
    <table className="w-full text-left border-collapse">{children}</table>
  </div>
);

export const TableHeader = ({ children, className = '' }) => (
  <thead className={`sticky top-0 z-10 bg-slate-100/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 ${className}`}>
    {children}
  </thead>
);

export const TableBody = ({ children, className = '' }) => (
  <tbody className={`divide-y divide-slate-100 dark:divide-slate-800/80 bg-white dark:bg-slate-900 ${className}`}>
    {children}
  </tbody>
);

export const TableRow = ({ children, onClick, className = '' }) => (
  <tr
    onClick={onClick}
    className={`transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/50 ${onClick ? 'cursor-pointer' : ''} ${className}`}
  >
    {children}
  </tr>
);

export const TableHead = ({ children, className = '', sortable = false, isSorted = false, sortDir = 'asc', onSort }) => (
  <th
    onClick={sortable ? onSort : undefined}
    className={`px-5 py-3.5 select-none ${sortable ? 'cursor-pointer hover:text-slate-900 dark:hover:text-white transition-colors' : ''} ${className}`}
  >
    <div className="flex items-center gap-1.5">
      <span>{children}</span>
      {sortable && (
        <span className="text-slate-400">
          {isSorted ? (
            sortDir === 'asc' ? <ArrowUp className="w-3.5 h-3.5 text-primary" /> : <ArrowDown className="w-3.5 h-3.5 text-primary" />
          ) : (
            <ArrowUpDown className="w-3.5 h-3.5 opacity-60 hover:opacity-100" />
          )}
        </span>
      )}
    </div>
  </th>
);

export const TableCell = ({ children, className = '' }) => (
  <td className={`px-5 py-3.5 text-xs font-semibold text-slate-700 dark:text-slate-300 ${className}`}>
    {children}
  </td>
);

// Advanced Interactive DataTable Component with Desktop Table & Mobile Stacked Cards
export const DataTable = ({
  columns,
  data,
  searchPlaceholder = 'Search records...',
  initialRowsPerPage = 5,
  onView,
  onEdit,
  onDelete,
  onDownload,
  customActions,
  emptyTitle = 'No Records Found',
  emptyDescription = 'Try adjusting your search criteria.'
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState(null);
  const [sortDirection, setSortDirection] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(initialRowsPerPage);
  const [activeMenuRowId, setActiveMenuRowId] = useState(null);

  // Search filter
  const filteredData = useMemo(() => {
    if (!searchQuery.trim()) return data;
    return data.filter((row) =>
      Object.values(row).some(
        (val) => val && String(val).toLowerCase().includes(searchQuery.toLowerCase())
      )
    );
  }, [data, searchQuery]);

  // Sort
  const sortedData = useMemo(() => {
    if (!sortField) return filteredData;
    return [...filteredData].sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];

      if (typeof aVal === 'string') aVal = aVal.toLowerCase();
      if (typeof bVal === 'string') bVal = bVal.toLowerCase();

      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortField, sortDirection]);

  // Pagination
  const totalPages = Math.ceil(sortedData.length / rowsPerPage) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return sortedData.slice(start, start + rowsPerPage);
  }, [sortedData, currentPage, rowsPerPage]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  return (
    <div className="space-y-4">
      {/* Top Search & Filter Bar with fixed dropdown positioning & z-index */}
      <div className="relative z-20 flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-stripe-subtle">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder={searchPlaceholder}
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl border border-slate-200/80 dark:border-slate-700 focus:border-primary focus:outline-none font-medium"
          />
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <span>Show</span>
            <select
              value={rowsPerPage}
              onChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="px-2.5 py-1 text-xs bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg border border-slate-200 dark:border-slate-700 font-bold focus:outline-none"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
            <span>entries</span>
          </div>
        </div>
      </div>

      {paginatedData.length > 0 ? (
        <>
          {/* Mobile Stacked Card View (< 640px) with 8px reduced vertical padding and zero extra whitespace */}
          <div className="block sm:hidden space-y-2.5">
            {paginatedData.map((row, rowIndex) => (
              <div
                key={row.id || rowIndex}
                className="py-2.5 px-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2"
              >
                {columns.map((col, colIndex) => (
                  <div key={colIndex} className="flex justify-between items-start text-xs border-b border-slate-100 dark:border-slate-800/60 pb-1.5 last:border-0 last:pb-0">
                    <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                      {col.header}
                    </span>
                    <div className="font-extrabold text-slate-900 dark:text-white text-right">
                      {col.render ? col.render(row) : row[col.accessor]}
                    </div>
                  </div>
                ))}

                {(onView || onEdit || onDelete || onDownload) && (
                  <div className="pt-1.5 flex items-center justify-end gap-2 border-t border-slate-100 dark:border-slate-800">
                    {onView && (
                      <Button variant="ghost" size="sm" icon={Eye} onClick={() => onView(row)}>
                        View
                      </Button>
                    )}
                    {onEdit && (
                      <Button variant="ghost" size="sm" icon={Edit} onClick={() => onEdit(row)}>
                        Edit
                      </Button>
                    )}
                    {onDownload && (
                      <Button variant="ghost" size="sm" icon={Download} onClick={() => onDownload(row)}>
                        PDF
                      </Button>
                    )}
                    {onDelete && (
                      <Button variant="ghost" size="sm" icon={Trash2} className="text-rose-500" onClick={() => onDelete(row)}>
                        Delete
                      </Button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Desktop Tabular View (>= 640px) */}
          <div className="hidden sm:block w-full overflow-x-auto rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-stripe-subtle max-h-[520px] overflow-y-auto">
            <table className="w-full text-left border-collapse">
              <TableHeader>
                <tr>
                  {columns.map((col, idx) => (
                    <TableHead
                      key={idx}
                      sortable={col.sortable}
                      isSorted={sortField === col.accessor}
                      sortDir={sortDirection}
                      onSort={() => col.sortable && handleSort(col.accessor)}
                    >
                      {col.header}
                    </TableHead>
                  ))}
                  {(onView || onEdit || onDelete || onDownload || customActions) && (
                    <TableHead className="text-right">Actions</TableHead>
                  )}
                </tr>
              </TableHeader>
              <TableBody>
                {paginatedData.map((row, rowIndex) => (
                  <TableRow key={row.id || rowIndex}>
                    {columns.map((col, colIndex) => (
                      <TableCell key={colIndex}>
                        {col.render ? col.render(row) : row[col.accessor]}
                      </TableCell>
                    ))}

                    {(onView || onEdit || onDelete || onDownload || customActions) && (
                      <TableCell className="text-right relative">
                        <div className="relative inline-block z-30">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveMenuRowId(activeMenuRowId === (row.id || rowIndex) ? null : (row.id || rowIndex));
                            }}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                          >
                            <MoreVertical className="w-4 h-4" />
                          </button>

                          <AnimatePresence>
                            {activeMenuRowId === (row.id || rowIndex) && (
                              <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: 5 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 5 }}
                                onClick={(e) => e.stopPropagation()}
                                className="absolute right-0 top-full mt-1 w-44 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl p-1 z-40 text-left space-y-0.5"
                              >
                                {onView && (
                                  <button
                                    onClick={() => { onView(row); setActiveMenuRowId(null); }}
                                    className="w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                                  >
                                    <Eye className="w-3.5 h-3.5 text-primary" /> View Details
                                  </button>
                                )}
                                {onEdit && (
                                  <button
                                    onClick={() => { onEdit(row); setActiveMenuRowId(null); }}
                                    className="w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                                  >
                                    <Edit className="w-3.5 h-3.5 text-amber-500" /> Edit Record
                                  </button>
                                )}
                                {onDownload && (
                                  <button
                                    onClick={() => { onDownload(row); setActiveMenuRowId(null); }}
                                    className="w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                                  >
                                    <Download className="w-3.5 h-3.5 text-emerald-500" /> Download PDF
                                  </button>
                                )}
                                {customActions && customActions(row, () => setActiveMenuRowId(null))}
                                {onDelete && (
                                  <button
                                    onClick={() => { onDelete(row); setActiveMenuRowId(null); }}
                                    className="w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" /> Delete
                                  </button>
                                )}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </TableCell>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </table>
          </div>
        </>
      ) : (
        <EmptyState
          title={emptyTitle}
          description={emptyDescription}
          actionLabel="Reset Search"
          onAction={() => setSearchQuery('')}
        />
      )}

      {/* Pagination Footer Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-2 py-1 text-xs text-slate-500 dark:text-slate-400 font-semibold">
        <div>
          Showing <strong className="text-slate-900 dark:text-white">
            {sortedData.length === 0 ? 0 : (currentPage - 1) * rowsPerPage + 1}
          </strong> to <strong className="text-slate-900 dark:text-white">
            {Math.min(currentPage * rowsPerPage, sortedData.length)}
          </strong> of <strong className="text-slate-900 dark:text-white">{sortedData.length}</strong> records
        </div>

        <div className="flex items-center gap-1.5">
          <Button
            variant="outline"
            size="sm"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
            icon={ChevronLeft}
          >
            Previous
          </Button>

          <div className="flex items-center gap-1 px-2 font-mono font-bold text-slate-900 dark:text-white">
            Page {currentPage} of {totalPages}
          </div>

          <Button
            variant="outline"
            size="sm"
            disabled={currentPage >= totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
            icon={ChevronRight}
            iconPosition="right"
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
};
