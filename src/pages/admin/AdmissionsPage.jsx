import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UserCheck, CheckCircle2, XCircle, Clock, Plus } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { DataTable } from '../../components/ui/Table';
import { Modal } from '../../components/ui/Modal';

export const AdmissionsPage = () => {
  const { admissions, updateAdmissionStatus, courses } = useData();
  const { showToast } = useToast();

  const [selectedAdmission, setSelectedAdmission] = useState(null);

  const columns = [
    {
      header: 'Applicant ID & Name',
      accessor: 'studentName',
      sortable: true,
      render: (adm) => (
        <div>
          <span className="font-extrabold text-slate-900 dark:text-white block">{adm.studentName}</span>
          <span className="text-[10px] text-slate-400 font-mono font-medium">{adm.id} • {adm.phone}</span>
        </div>
      )
    },
    {
      header: 'Course Applied',
      accessor: 'courseApplied',
      sortable: true,
      render: (adm) => <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{adm.courseApplied}</span>
    },
    {
      header: 'Screening Score',
      accessor: 'admissionTestScore',
      sortable: true,
      render: (adm) => (
        <span className="font-mono text-xs font-extrabold text-primary px-2 py-0.5 rounded-md bg-primary/10 border border-primary/20">
          {adm.admissionTestScore}
        </span>
      )
    },
    {
      header: 'Applied Date',
      accessor: 'appliedDate',
      sortable: true,
      render: (adm) => <span className="text-xs text-slate-500 font-medium">{adm.appliedDate}</span>
    },
    {
      header: 'Status',
      accessor: 'status',
      sortable: true,
      render: (adm) => (
        <Badge variant={adm.status === 'Approved' ? 'success' : adm.status === 'Pending' ? 'warning' : 'danger'}>
          {adm.status}
        </Badge>
      )
    }
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
          <UserCheck className="w-7 h-7 text-primary" /> Admissions & Screening Pipeline
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
          Review screening test scores, scholarship eligibility, and approve candidate applications.
        </p>
      </div>

      {/* Advanced DataTable */}
      <DataTable
        columns={columns}
        data={admissions}
        searchPlaceholder="Search applicant name, course or phone..."
        initialRowsPerPage={5}
        onView={(adm) => setSelectedAdmission(adm)}
        customActions={(adm, closeMenu) => (
          <>
            <button
              onClick={() => {
                updateAdmissionStatus(adm.id, 'Approved');
                showToast(`Approved admission for ${adm.studentName}`, 'success');
                closeMenu();
              }}
              className="w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40"
            >
              <CheckCircle2 className="w-3.5 h-3.5" /> Approve Candidate
            </button>
            <button
              onClick={() => {
                updateAdmissionStatus(adm.id, 'Rejected');
                showToast(`Rejected application ${adm.id}`, 'error');
                closeMenu();
              }}
              className="w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40"
            >
              <XCircle className="w-3.5 h-3.5" /> Reject Application
            </button>
          </>
        )}
      />

      {/* Admission Review Modal */}
      {selectedAdmission && (
        <Modal
          isOpen={!!selectedAdmission}
          onClose={() => setSelectedAdmission(null)}
          title={`Admission Application — ${selectedAdmission.studentName}`}
          subtitle={`Application ID: ${selectedAdmission.id} • Date: ${selectedAdmission.appliedDate}`}
        >
          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-extrabold text-slate-900 dark:text-white text-sm">{selectedAdmission.studentName}</span>
                <Badge variant={selectedAdmission.status === 'Approved' ? 'success' : 'warning'}>{selectedAdmission.status}</Badge>
              </div>
              <p className="text-slate-500 font-medium">Applied Course: {selectedAdmission.courseApplied}</p>
              <p className="text-slate-500 font-medium">Screening Score: {selectedAdmission.admissionTestScore}</p>
              <p className="text-slate-600 dark:text-slate-300 font-medium pt-2 border-t border-slate-200 dark:border-slate-700">
                Notes: {selectedAdmission.notes}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setSelectedAdmission(null)}>Close</Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
