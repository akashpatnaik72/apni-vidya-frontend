import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Plus, Search, Filter, Eye, Edit, Trash2 } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { DataTable } from '../../components/ui/Table';
import { StudentProfileModal } from './StudentProfileModal';
import { Modal } from '../../components/ui/Modal';

export const StudentsPage = () => {
  const { students, addStudent, batches } = useData();
  const { showToast } = useToast();

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [newStudent, setNewStudent] = useState({
    name: '',
    phone: '',
    email: '',
    batch: 'JEE Super 30 (Batch A)',
    feeStatus: 'Paid',
    totalFee: 125000,
    paidAmount: 125000,
    parentName: '',
    parentPhone: '',
  });

  const handleAddSubmit = (e) => {
    e.preventDefault();
    addStudent({
      ...newStudent,
      attendance: 95,
      pendingAmount: newStudent.totalFee - newStudent.paidAmount,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    });
    showToast(`Added ${newStudent.name} to ${newStudent.batch}`, 'success');
    setIsAddModalOpen(false);
    setNewStudent({
      name: '',
      phone: '',
      email: '',
      batch: 'JEE Super 30 (Batch A)',
      feeStatus: 'Paid',
      totalFee: 125000,
      paidAmount: 125000,
      parentName: '',
      parentPhone: '',
    });
  };

  const columns = [
    {
      header: 'Student Details',
      accessor: 'name',
      sortable: true,
      render: (st) => (
        <div className="flex items-center gap-3">
          <img src={st.avatar} alt={st.name} className="w-9 h-9 rounded-xl object-cover ring-2 ring-primary/20" />
          <div>
            <span className="font-extrabold text-slate-900 dark:text-white block">{st.name}</span>
            <span className="text-[10px] text-slate-400 font-mono font-medium">{st.id} • {st.phone}</span>
          </div>
        </div>
      )
    },
    {
      header: 'Batch Program',
      accessor: 'batch',
      sortable: true,
      render: (st) => <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{st.batch}</span>
    },
    {
      header: 'Attendance %',
      accessor: 'attendance',
      sortable: true,
      render: (st) => (
        <div className="flex items-center gap-2">
          <div className="w-16 h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
            <div
              className={`h-full rounded-full ${st.attendance >= 90 ? 'bg-emerald-500' : 'bg-amber-500'}`}
              style={{ width: `${st.attendance}%` }}
            />
          </div>
          <span className="font-extrabold text-xs text-slate-900 dark:text-white">{st.attendance}%</span>
        </div>
      )
    },
    {
      header: 'Fee Clearance',
      accessor: 'feeStatus',
      sortable: true,
      render: (st) => (
        <Badge
          variant={st.feeStatus === 'Paid' ? 'success' : st.feeStatus === 'Partial' ? 'warning' : 'danger'}
        >
          {st.feeStatus}
        </Badge>
      )
    },
    {
      header: 'Guardian Info',
      accessor: 'parentName',
      sortable: false,
      render: (st) => (
        <div className="text-xs leading-tight">
          <span className="font-bold text-slate-800 dark:text-slate-200 block">{st.parentName || 'N/A'}</span>
          <span className="text-[10px] text-slate-400 font-mono">{st.parentPhone}</span>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
            <Users className="w-7 h-7 text-primary" /> Students Directory & Records
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
            Manage 1,485 enrolled students, track fee clearance, attendance percentages and passports.
          </p>
        </div>

        <Button variant="gradient" icon={Plus} onClick={() => setIsAddModalOpen(true)}>
          Enroll New Student
        </Button>
      </div>

      {/* Advanced DataTable */}
      <DataTable
        columns={columns}
        data={students}
        searchPlaceholder="Search student name, batch or phone..."
        initialRowsPerPage={5}
        onView={(st) => setSelectedStudent(st)}
        onEdit={(st) => showToast(`Editing profile for ${st.name}`, 'info')}
        onDelete={(st) => showToast(`Archived student record ${st.id}`, 'error')}
      />

      {/* Student Passport Modal */}
      {selectedStudent && (
        <StudentProfileModal
          student={selectedStudent}
          onClose={() => setSelectedStudent(null)}
        />
      )}

      {/* Enroll Student Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Enroll New Student"
        subtitle="Fill student registration details and batch allotment"
      >
        <form onSubmit={handleAddSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                value={newStudent.name}
                onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                placeholder="e.g. Aarav Sharma"
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Student Phone
              </label>
              <input
                type="text"
                required
                value={newStudent.phone}
                onChange={(e) => setNewStudent({ ...newStudent, phone: e.target.value })}
                placeholder="+91 98123 45678"
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Select Batch
              </label>
              <select
                value={newStudent.batch}
                onChange={(e) => setNewStudent({ ...newStudent, batch: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-primary focus:outline-none font-semibold"
              >
                {batches.map((b) => (
                  <option key={b.id} value={b.name}>{b.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Fee Clearance Status
              </label>
              <select
                value={newStudent.feeStatus}
                onChange={(e) => setNewStudent({ ...newStudent, feeStatus: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-primary focus:outline-none font-semibold"
              >
                <option value="Paid">Paid Full</option>
                <option value="Partial">Partial Installment</option>
                <option value="Overdue">Overdue Pending</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Guardian Name
              </label>
              <input
                type="text"
                required
                value={newStudent.parentName}
                onChange={(e) => setNewStudent({ ...newStudent, parentName: e.target.value })}
                placeholder="Parent/Guardian Full Name"
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Guardian Phone
              </label>
              <input
                type="text"
                required
                value={newStudent.parentPhone}
                onChange={(e) => setNewStudent({ ...newStudent, parentPhone: e.target.value })}
                placeholder="+91 Parent Contact"
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
            <Button variant="outline" type="button" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="gradient" type="submit" icon={Plus}>
              Confirm Enrollment
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
