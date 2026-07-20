import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, Users, Clock, MapPin, Eye, BookOpen } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';

export const TeacherBatchesPage = () => {
  const [selectedBatch, setSelectedBatch] = useState(null);

  const teacherBatches = [
    { id: 'BAT-01', name: 'JEE Super 30 (Batch A)', course: 'IIT-JEE 2-Year Pinnacle Program', enrolled: 28, capacity: 30, room: 'Lab Hall 101', schedule: 'Mon, Wed, Fri | 08:30 AM - 12:30 PM', progress: 68 },
    { id: 'BAT-04', name: 'JEE Crash Velocity', course: 'JEE Main 90-Day Crash Course', enrolled: 48, capacity: 50, room: 'Classroom 302', schedule: 'Mon to Sat | 02:00 PM - 05:00 PM', progress: 88 }
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
          <Layers className="w-7 h-7 text-primary" /> My Assigned Batches
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
          View your assigned classroom batches, seat capacity gauges, and lecture progress.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {teacherBatches.map((b) => (
          <Card key={b.id} topAccent className="flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <Badge variant="primary">{b.id}</Badge>
                <span className="text-xs font-mono font-bold text-slate-400">{b.room}</span>
              </div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white">{b.name}</h3>
              <p className="text-xs text-slate-500 font-medium mt-1">{b.course}</p>

              <div className="my-4 space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-400">Timings:</span>
                  <span className="font-bold text-slate-900 dark:text-white">{b.schedule}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-400">Students Enrolled:</span>
                  <span className="font-bold text-primary">{b.enrolled} / {b.capacity} Seats</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span>Batch Syllabus Progress</span>
                  <span className="text-primary">{b.progress}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-primary to-indigo-600" style={{ width: `${b.progress}%` }} />
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <Button variant="outline" size="sm" icon={Eye} onClick={() => setSelectedBatch(b)}>View Roster</Button>
            </div>
          </Card>
        ))}
      </div>

      {selectedBatch && (
        <Modal isOpen={!!selectedBatch} onClose={() => setSelectedBatch(null)} title={`Batch Roster — ${selectedBatch.name}`} subtitle={`Room: ${selectedBatch.room}`}>
          <div className="space-y-4 text-xs">
            <p className="text-slate-600 dark:text-slate-300 font-medium">Showing enrolled rankers in <strong>{selectedBatch.name}</strong> ({selectedBatch.enrolled} Total).</p>
            <div className="pt-2 flex justify-end"><Button variant="outline" onClick={() => setSelectedBatch(null)}>Close</Button></div>
          </div>
        </Modal>
      )}
    </div>
  );
};
