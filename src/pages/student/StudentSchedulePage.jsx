import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, User, CheckCircle2, AlertCircle } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

export const StudentSchedulePage = () => {
  const [selectedDay, setSelectedDay] = useState('Monday');

  const studentSchedule = [
    {
      day: 'Monday',
      slots: [
        { time: '08:30 AM - 10:30 AM', subject: 'Physics — Rotation Mechanics', teacher: 'Dr. R. K. Handa', room: 'Lab Hall 101', status: 'Completed' },
        { time: '11:00 AM - 01:00 PM', subject: 'Chemistry — Organic Reactions', teacher: 'Prof. Sunita Deshmukh', room: 'Class 302', status: 'Live Now' },
        { time: '02:00 PM - 04:00 PM', subject: 'Mathematics — Calculus & Integration', teacher: 'Er. Vineet Agarwal', room: 'Lab Hall 101', status: 'Upcoming' },
      ]
    },
    {
      day: 'Tuesday',
      slots: [
        { time: '08:30 AM - 10:30 AM', subject: 'Physics — Electrostatics & Gauss Law', teacher: 'Dr. R. K. Handa', room: 'Class 302', status: 'Upcoming' },
        { time: '11:00 AM - 01:00 PM', subject: 'Chemistry — Inorganic Metallurgy', teacher: 'Prof. Sunita Deshmukh', room: 'Lab Hall 101', status: 'Upcoming' },
      ]
    },
    {
      day: 'Wednesday',
      slots: [
        { time: '08:30 AM - 10:30 AM', subject: 'Mathematics — Differential Equations', teacher: 'Er. Vineet Agarwal', room: 'Lab Hall 101', status: 'Upcoming' },
        { time: '02:00 PM - 04:00 PM', subject: 'Doubt Resolution Session', teacher: 'Senior Mentors', room: 'Doubt Counter 1', status: 'Upcoming' },
      ]
    },
    {
      day: 'Thursday',
      slots: [
        { time: '08:30 AM - 10:30 AM', subject: 'Chemistry — Physical Thermodynamics', teacher: 'Prof. Sunita Deshmukh', room: 'Class 302', status: 'Upcoming' },
        { time: '11:00 AM - 01:00 PM', subject: 'Physics — Optics & Wave Optics', teacher: 'Dr. R. K. Handa', room: 'Lab Hall 101', status: 'Upcoming' },
      ]
    },
    {
      day: 'Friday',
      slots: [
        { time: '08:30 AM - 10:30 AM', subject: 'Mathematics — Vector Algebra 3D', teacher: 'Er. Vineet Agarwal', room: 'Lab Hall 101', status: 'Upcoming' },
        { time: '02:00 PM - 04:00 PM', subject: 'Grand Mock Test Practice Session', teacher: 'Dr. R. K. Handa', room: 'Grand Auditorium', status: 'Upcoming' },
      ]
    },
    {
      day: 'Saturday',
      slots: [
        { time: '09:00 AM - 12:00 PM', subject: 'All India CBT Grand Mock #5', teacher: 'Invigilator Panel', room: 'CBT Lab 1-4', status: 'Upcoming' },
      ]
    }
  ];

  const currentDaySchedule = studentSchedule.find((s) => s.day === selectedDay) || studentSchedule[0];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
            <Calendar className="w-7 h-7 text-primary" /> My Weekly Class Schedule
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
            Personalized timetable for <strong className="text-slate-900 dark:text-white">JEE Super 30 (Batch A)</strong> • Roll: 2026-JEE-01.
          </p>
        </div>

        <Badge variant="primary" size="lg">
          Batch A Schedule Active
        </Badge>
      </div>

      {/* Day Switcher Tabs */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl">
        {studentSchedule.map((s) => (
          <button
            key={s.day}
            onClick={() => setSelectedDay(s.day)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedDay === s.day
                ? 'bg-primary text-white shadow-md shadow-primary/20'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {s.day}
          </button>
        ))}
      </div>

      {/* Selected Day Slots List */}
      <Card topAccent className="space-y-4">
        <CardHeader>
          <CardTitle icon={Clock} subtitle={`Scheduled lectures for ${selectedDay}`}>
            {selectedDay} Lecture Slots
          </CardTitle>
          <Badge variant="neutral">{currentDaySchedule.slots.length} Lectures</Badge>
        </CardHeader>

        <div className="space-y-3">
          {currentDaySchedule.slots.map((slot, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold text-primary">{slot.time}</span>
                  <Badge variant={slot.status === 'Live Now' ? 'danger' : slot.status === 'Completed' ? 'success' : 'neutral'} size="sm">
                    {slot.status}
                  </Badge>
                </div>
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">{slot.subject}</h4>
                <div className="flex items-center gap-4 text-xs text-slate-500 font-medium">
                  <span className="flex items-center gap-1"><User className="w-3.5 h-3.5 text-slate-400" /> {slot.teacher}</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-slate-400" /> {slot.room}</span>
                </div>
              </div>

              <Button
                variant={slot.status === 'Live Now' ? 'gradient' : 'outline'}
                size="sm"
              >
                {slot.status === 'Live Now' ? 'Join Live Lecture' : 'View Syllabus'}
              </Button>
            </motion.div>
          ))}
        </div>
      </Card>
    </div>
  );
};
