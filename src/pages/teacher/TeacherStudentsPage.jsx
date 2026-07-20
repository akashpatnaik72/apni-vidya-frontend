import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Search, Filter, Eye, Award } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { DataTable } from '../../components/ui/Table';
import { Modal } from '../../components/ui/Modal';
import { initialStudents } from '../../data/mockData';

export const TeacherStudentsPage = () => {
  const [selectedStudent, setSelectedStudent] = useState(null);

  const columns = [
    {
      header: 'Student Name',
      accessor: 'name',
      sortable: true,
      render: (st) => (
        <div className="flex items-center gap-3">
          <img src={st.avatar} alt={st.name} className="w-8 h-8 rounded-xl object-cover" />
          <div>
            <span className="font-extrabold text-slate-900 dark:text-white block">{st.name}</span>
            <span className="text-[10px] text-slate-400 font-mono">{st.id}</span>
          </div>
        </div>
      )
    },
    { header: 'Assigned Batch', accessor: 'batch', sortable: true },
    { header: 'Attendance %', accessor: 'attendance', sortable: true, render: (st) => <span className="font-bold text-emerald-600">{st.attendance}%</span> },
    { header: 'Rank', accessor: 'rank', sortable: true, render: (st) => <Badge variant="warning">Rank #{st.rank}</Badge> },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
          <Users className="w-7 h-7 text-primary" /> My Batch Students
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
          Monitor attendance percentages, ranker performance scores, and mock test analytics.
        </p>
      </div>

      <DataTable
        columns={columns}
        data={initialStudents}
        searchPlaceholder="Search student name or batch..."
        onView={(st) => setSelectedStudent(st)}
      />

      {selectedStudent && (
        <Modal isOpen={!!selectedStudent} onClose={() => setSelectedStudent(null)} title={`Student Performance — ${selectedStudent.name}`} subtitle={selectedStudent.batch}>
          <div className="space-y-4 text-xs">
            <p className="text-slate-600 dark:text-slate-300 font-medium">Attendance: {selectedStudent.attendance}% • Batch Rank: #{selectedStudent.rank}</p>
            <div className="pt-2 flex justify-end"><Button variant="outline" onClick={() => setSelectedStudent(null)}>Close</Button></div>
          </div>
        </Modal>
      )}
    </div>
  );
};
