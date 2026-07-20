import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, Users, Clock, MapPin, UserCheck, Plus, Search, Filter, Eye, CheckCircle2 } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { EmptyState } from '../../components/ui/EmptyState';

export const BatchesPage = () => {
  const { batches, teachers, students, addBatch } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedBatchForRoster, setSelectedBatchForRoster] = useState(null);

  const [newBatchForm, setNewBatchForm] = useState({
    name: '',
    course: 'IIT-JEE 2-Year Pinnacle Program',
    teacher: 'Dr. R. K. Handa',
    capacity: 30,
    room: 'Lab Hall 101',
    schedule: 'Mon, Wed, Fri | 08:30 AM - 12:30 PM',
  });

  const handleAddSubmit = (e) => {
    e.preventDefault();
    addBatch(newBatchForm);
    setIsAddModalOpen(false);
    setNewBatchForm({
      name: '',
      course: 'IIT-JEE 2-Year Pinnacle Program',
      teacher: 'Dr. R. K. Handa',
      capacity: 30,
      room: 'Lab Hall 101',
      schedule: 'Mon, Wed, Fri | 08:30 AM - 12:30 PM',
    });
  };

  const filteredBatches = batches.filter((b) =>
    b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.teacher.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
            <Layers className="w-7 h-7 text-primary" /> Active Batches & Classrooms
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
            Track student batch allocations, room schedules, capacity thresholds, and faculty leads.
          </p>
        </div>

        <Button variant="gradient" icon={Plus} onClick={() => setIsAddModalOpen(true)}>
          Create New Batch
        </Button>
      </div>

      {/* Filter Toolbar */}
      <Card padding="p-4" className="flex items-center justify-between gap-4">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search batch title or lead teacher..."
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white rounded-xl border border-slate-200/80 dark:border-slate-800 focus:border-primary focus:outline-none font-medium"
          />
        </div>
        <span className="text-xs font-bold text-slate-400 hidden sm:inline">Showing {filteredBatches.length} Batches</span>
      </Card>

      {/* Batches Grid or Empty State */}
      {filteredBatches.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredBatches.map((b) => (
            <motion.div key={b.id} whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
              <Card topAccent className="h-full flex flex-col justify-between relative overflow-hidden group">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <Badge variant="primary" size="sm">
                      {b.status}
                    </Badge>
                    <span className="text-xs font-bold text-slate-400 font-mono">{b.id}</span>
                  </div>

                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                    {b.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-medium">{b.course}</p>

                  <div className="my-4 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                      <span className="flex items-center gap-2 text-slate-500 font-medium">
                        <UserCheck className="w-4 h-4 text-primary" /> Lead Faculty
                      </span>
                      <span className="font-bold text-slate-900 dark:text-white">{b.teacher}</span>
                    </div>

                    <div className="flex items-center justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                      <span className="flex items-center gap-2 text-slate-500 font-medium">
                        <Clock className="w-4 h-4 text-primary" /> Timing Schedule
                      </span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">{b.schedule}</span>
                    </div>

                    <div className="flex items-center justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                      <span className="flex items-center gap-2 text-slate-500 font-medium">
                        <MapPin className="w-4 h-4 text-primary" /> Allocated Room
                      </span>
                      <Badge variant="secondary" size="sm">{b.room}</Badge>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                      <span className="text-slate-600 dark:text-slate-400">Batch Capacity Gauge</span>
                      <span className="text-primary font-mono">{b.enrolled}/{b.capacity} Seats Filled</span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          (b.enrolled / b.capacity) >= 0.9 ? 'bg-amber-500' : 'bg-primary'
                        }`}
                        style={{ width: `${(b.enrolled / b.capacity) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-500">
                  <span>Course Progress: <strong className="text-slate-900 dark:text-white">{b.progress}%</strong></span>
                  <Button variant="ghost" size="sm" icon={Eye} onClick={() => setSelectedBatchForRoster(b)}>
                    View Batch Roster
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No Batches Found"
          description="No active batches match your search term."
          actionLabel="Reset Search"
          onAction={() => setSearchQuery('')}
        />
      )}

      {/* Batch Roster Modal */}
      {selectedBatchForRoster && (
        <Modal
          isOpen={!!selectedBatchForRoster}
          onClose={() => setSelectedBatchForRoster(null)}
          title={`Enrolled Students Roster — ${selectedBatchForRoster.name}`}
          subtitle={`Lead Teacher: ${selectedBatchForRoster.teacher} • Room: ${selectedBatchForRoster.room}`}
        >
          <div className="space-y-4">
            <div className="p-3.5 rounded-2xl bg-blue-50/70 dark:bg-slate-800/60 border border-blue-100 dark:border-slate-700 text-xs flex items-center justify-between font-bold text-slate-900 dark:text-white">
              <span>Total Enrolled Rankers: {selectedBatchForRoster.enrolled}</span>
              <Badge variant="primary">{selectedBatchForRoster.capacity - selectedBatchForRoster.enrolled} Seats Open</Badge>
            </div>

            <div className="space-y-2 text-xs max-h-60 overflow-y-auto">
              {students
                .filter((st) => st.batch === selectedBatchForRoster.name)
                .map((st) => (
                  <div key={st.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img src={st.avatar} alt={st.name} className="w-8 h-8 rounded-lg object-cover" />
                      <div>
                        <span className="font-bold text-slate-900 dark:text-white block">{st.name}</span>
                        <span className="text-[10px] text-slate-400 font-mono">Roll: {st.rollNo || 'N/A'}</span>
                      </div>
                    </div>
                    <Badge variant={st.feeStatus === 'Paid' ? 'success' : 'warning'}>{st.feeStatus}</Badge>
                  </div>
                ))}
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
              <Button variant="outline" onClick={() => setSelectedBatchForRoster(null)}>Close Window</Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Add Batch Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Create New Batch"
        subtitle="Assign teacher, seat capacity limit and room allocation"
      >
        <form onSubmit={handleAddSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
              Batch Name
            </label>
            <input
              type="text"
              required
              value={newBatchForm.name}
              onChange={(e) => setNewBatchForm({ ...newBatchForm, name: e.target.value })}
              placeholder="e.g. JEE Super 30 (Batch B)"
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-primary focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Assigned Faculty
              </label>
              <select
                value={newBatchForm.teacher}
                onChange={(e) => setNewBatchForm({ ...newBatchForm, teacher: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-primary focus:outline-none font-semibold"
              >
                {teachers.map((t) => (
                  <option key={t.id} value={t.name}>{t.name} ({t.subject})</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Seat Capacity Limit
              </label>
              <input
                type="number"
                required
                value={newBatchForm.capacity}
                onChange={(e) => setNewBatchForm({ ...newBatchForm, capacity: Number(e.target.value) })}
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Allocated Room / Lab
              </label>
              <input
                type="text"
                required
                value={newBatchForm.room}
                onChange={(e) => setNewBatchForm({ ...newBatchForm, room: e.target.value })}
                placeholder="e.g. Lab 102"
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Days & Time Schedule
              </label>
              <input
                type="text"
                required
                value={newBatchForm.schedule}
                onChange={(e) => setNewBatchForm({ ...newBatchForm, schedule: e.target.value })}
                placeholder="Mon, Wed, Fri | 09:00 AM - 01:00 PM"
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
            <Button variant="outline" type="button" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="gradient" type="submit" icon={Plus}>
              Create Batch
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
