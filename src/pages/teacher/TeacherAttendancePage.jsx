import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, CheckCircle2, XCircle, Clock, Save, QrCode } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Table, TableRow, TableCell } from '../../components/ui/Table';
import { useToast } from '../../context/ToastContext';
import { initialStudents } from '../../data/mockData';

export const TeacherAttendancePage = () => {
  const { showToast } = useToast();
  const [attendanceState, setAttendanceState] = useState(() => {
    const map = {};
    initialStudents.forEach((s) => { map[s.id] = 'Present'; });
    return map;
  });

  const toggleAttendance = (id, status) => {
    setAttendanceState({ ...attendanceState, [id]: status });
  };

  const handleSave = () => {
    showToast('Classroom Attendance Sheet Saved & SMS Dispatched to Guardians', 'success');
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
            <CalendarCheck className="w-7 h-7 text-primary" /> Mark Lecture Register
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
            Daily attendance register for JEE Super 30 (Batch A) • Room Lab 101.
          </p>
        </div>

        <Button variant="gradient" icon={Save} onClick={handleSave}>
          Save Register & Notify Parents
        </Button>
      </div>

      <Card padding="p-0" className="overflow-hidden">
        <Table headers={['Student Name', 'Roll Number', 'Batch', 'Attendance Action']}>
          {initialStudents.slice(0, 5).map((st) => {
            const status = attendanceState[st.id] || 'Present';
            return (
              <TableRow key={st.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <img src={st.avatar} alt={st.name} className="w-8 h-8 rounded-xl object-cover" />
                    <span className="font-extrabold text-slate-900 dark:text-white">{st.name}</span>
                  </div>
                </TableCell>
                <TableCell><span className="font-mono text-xs">{st.rollNo || '2026-STU-01'}</span></TableCell>
                <TableCell><span className="text-xs font-semibold">{st.batch}</span></TableCell>
                <TableCell>
                  <div className="flex gap-1.5">
                    <button onClick={() => toggleAttendance(st.id, 'Present')} className={`px-3 py-1 rounded-xl text-xs font-bold ${status === 'Present' ? 'bg-emerald-500 text-white' : 'bg-slate-100 dark:bg-slate-800'}`}>Present</button>
                    <button onClick={() => toggleAttendance(st.id, 'Absent')} className={`px-3 py-1 rounded-xl text-xs font-bold ${status === 'Absent' ? 'bg-rose-500 text-white' : 'bg-slate-100 dark:bg-slate-800'}`}>Absent</button>
                    <button onClick={() => toggleAttendance(st.id, 'Late')} className={`px-3 py-1 rounded-xl text-xs font-bold ${status === 'Late' ? 'bg-amber-500 text-white' : 'bg-slate-100 dark:bg-slate-800'}`}>Late</button>
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </Table>
      </Card>
    </div>
  );
};
