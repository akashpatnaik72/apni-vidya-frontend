import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, GraduationCap, Users, Plus, CheckCircle2 } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';

export const TimetablePage = () => {
  const { timetable, teachers, batches } = useData();
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [isSlotModalOpen, setIsSlotModalOpen] = useState(false);

  const currentDayData = timetable.find((t) => t.day === selectedDay) || timetable[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
            <Calendar className="w-7 h-7 text-primary" /> Timetable & Lecture Schedule
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Weekly classroom timetables, faculty load distribution, and room allocation matrix.
          </p>
        </div>

        <Button variant="gradient" icon={Plus} onClick={() => setIsSlotModalOpen(true)}>
          Add Schedule Slot
        </Button>
      </div>

      {/* Days Tabs Bar */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-2xl">
        {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((day) => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedDay === day
                ? 'bg-primary text-white shadow-md shadow-primary/20'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/60'
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      {/* Slots List Timeline */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Clock className="w-4 h-4 text-primary" /> Scheduled Lectures for {selectedDay}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentDayData.slots.map((slot, idx) => (
            <motion.div key={idx} whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
              <Card className="border-l-4 border-l-primary hover:shadow-lg transition-all">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-black text-primary bg-primary/10 px-2.5 py-1 rounded-lg">
                    <Clock className="w-3.5 h-3.5" /> {slot.time}
                  </span>
                  <Badge variant="secondary" size="sm">{slot.room}</Badge>
                </div>

                <h4 className="text-base font-extrabold text-slate-900 dark:text-white mt-1">
                  {slot.subject}
                </h4>

                <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                  <span className="flex items-center gap-1.5 font-medium">
                    <GraduationCap className="w-4 h-4 text-slate-400" /> {slot.teacher}
                  </span>
                  <span className="flex items-center gap-1 font-bold text-slate-900 dark:text-white">
                    <Users className="w-3.5 h-3.5 text-primary" /> {slot.batch}
                  </span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Add Slot Modal */}
      <Modal
        isOpen={isSlotModalOpen}
        onClose={() => setIsSlotModalOpen(false)}
        title="Schedule Lecture Slot"
        subtitle="Allocate time, faculty member, room and target batch"
      >
        <form onSubmit={(e) => { e.preventDefault(); alert("Lecture slot scheduled!"); setIsSlotModalOpen(false); }} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Day of Week
              </label>
              <select className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold">
                <option>Monday</option>
                <option>Tuesday</option>
                <option>Wednesday</option>
                <option>Thursday</option>
                <option>Friday</option>
                <option>Saturday</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Timing Window
              </label>
              <input
                type="text"
                required
                defaultValue="08:30 AM - 10:30 AM"
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Subject Topic
              </label>
              <input
                type="text"
                required
                defaultValue="Physics Mechanics"
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Faculty Lead
              </label>
              <select className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-semibold">
                {teachers.map((t) => (
                  <option key={t.id} value={t.name}>{t.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
            <Button variant="outline" type="button" onClick={() => setIsSlotModalOpen(false)}>Cancel</Button>
            <Button variant="gradient" type="submit" icon={CheckCircle2}>Confirm Slot</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
