import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Clock, Download, FileText, CheckCircle2, Play, Sparkles, Award } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { useToast } from '../../context/ToastContext';

export const StudentCoursesPage = () => {
  const { showToast } = useToast();
  const [selectedDoc, setSelectedDoc] = useState(null);

  const enrolledCourses = [
    {
      id: 'CRS-101',
      name: 'IIT-JEE 2-Year Pinnacle Program',
      category: 'Engineering',
      targetExam: 'JEE Main & Advanced 2027',
      duration: '24 Months',
      progress: 68,
      modulesCount: 28,
      completedModules: 19,
      leadTeacher: 'Dr. R. K. Handa (Physics HOD)',
      status: 'Active Enrollment',
      description: 'Comprehensive 2-year classroom course covering XI & XII physics, chemistry and higher calculus.',
    },
    {
      id: 'CRS-104',
      name: 'Advanced Mechanics & Calculus Mastery',
      category: 'Special Batch',
      targetExam: 'JEE Advanced Rank Booster',
      duration: '6 Months',
      progress: 85,
      modulesCount: 12,
      completedModules: 10,
      leadTeacher: 'Er. Vineet Agarwal (Maths)',
      status: 'Active Enrollment',
      description: 'Special rank booster module covering rotational mechanics, center of mass, and integration short tricks.',
    }
  ];

  const studyMaterials = [
    { id: 1, title: 'Physics DPP #14: Rotational Dynamics & Torque.pdf', size: '2.4 MB', date: '18 Jul 2026', subject: 'Physics' },
    { id: 2, title: 'Calculus Integration PYQ 10-Year Master Sheet.pdf', size: '4.8 MB', date: '15 Jul 2026', subject: 'Mathematics' },
    { id: 3, title: 'Organic Chemistry Name Reactions Quick Summary.pdf', size: '1.9 MB', date: '10 Jul 2026', subject: 'Chemistry' },
  ];

  const upcomingClasses = [
    { time: '08:30 AM Today', topic: 'Rotation Mechanics Problem Solving', room: 'Lab Hall 101', teacher: 'Dr. R. K. Handa' },
    { time: '11:00 AM Today', topic: 'Electrostatics Gauss Law Shortcuts', room: 'Classroom 302', teacher: 'Prof. Sunita Deshmukh' },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
            <BookOpen className="w-7 h-7 text-primary" /> My Enrolled Courses & Study Materials
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
            View your active batch courses, syllabus progress, lecture notes, and downloadable DPP problem sheets.
          </p>
        </div>

        <Badge variant="success" size="lg">
          2 Active Course Enrollments
        </Badge>
      </div>

      {/* Enrolled Courses Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {enrolledCourses.map((c) => (
          <motion.div key={c.id} whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
            <Card topAccent className="h-full flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <Badge variant="primary" size="sm">{c.category}</Badge>
                  <Badge variant="success" size="sm">{c.status}</Badge>
                </div>

                <h3 className="text-xl font-black text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                  {c.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">{c.description}</p>

                <div className="my-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs space-y-2 font-medium">
                  <div className="flex justify-between text-slate-600 dark:text-slate-300">
                    <span className="text-slate-400">Lead Educator:</span>
                    <span className="font-bold">{c.leadTeacher}</span>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-300">
                    <span className="text-slate-400">Modules Finished:</span>
                    <span className="font-extrabold text-primary">{c.completedModules} / {c.modulesCount} Chapters</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                    <span className="text-slate-600 dark:text-slate-400">Syllabus Completion</span>
                    <span className="text-primary font-mono">{c.progress}% Finished</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-indigo-600 transition-all duration-500"
                      style={{ width: `${c.progress}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                <span className="text-xs text-slate-400 font-semibold">Target: <strong className="text-slate-800 dark:text-slate-200">{c.targetExam}</strong></span>
                <Button
                  variant="ghost"
                  size="sm"
                  icon={Play}
                  onClick={() => showToast(`Opening ${c.name} Study Vault...`, 'info')}
                >
                  Access Lectures
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Grid: Study Materials & Upcoming Classes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Study Materials List */}
        <Card topAccent>
          <CardHeader>
            <CardTitle icon={Download} subtitle="Download PDF lecture notes & problem sheets">
              Course Study Materials & DPP Sheets
            </CardTitle>
          </CardHeader>

          <div className="space-y-3">
            {studyMaterials.map((doc) => (
              <div key={doc.id} className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-primary shrink-0" />
                  <div>
                    <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">{doc.title}</h4>
                    <span className="text-[10px] text-slate-400 font-medium">{doc.subject} • {doc.size} • {doc.date}</span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  icon={Download}
                  onClick={() => {
                    setSelectedDoc(doc);
                    showToast(`Downloading ${doc.title}`, 'success');
                  }}
                >
                  Download
                </Button>
              </div>
            ))}
          </div>
        </Card>

        {/* Upcoming Classes */}
        <Card topAccent>
          <CardHeader>
            <CardTitle icon={Clock} subtitle="Today's live classroom lectures">
              Today's Enrolled Classes
            </CardTitle>
          </CardHeader>

          <div className="space-y-3">
            {upcomingClasses.map((cls, idx) => (
              <div key={idx} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-extrabold text-primary">{cls.time}</span>
                    <Badge variant="primary" size="sm">{cls.room}</Badge>
                  </div>
                  <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">{cls.topic}</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5 font-medium">Faculty: {cls.teacher}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Download Modal */}
      {selectedDoc && (
        <Modal
          isOpen={!!selectedDoc}
          onClose={() => setSelectedDoc(null)}
          title="Download PDF Document"
          subtitle={selectedDoc.title}
        >
          <div className="space-y-4 text-xs">
            <p className="text-slate-600 dark:text-slate-300 font-medium">
              You are downloading <strong>{selectedDoc.title}</strong> ({selectedDoc.size}).
            </p>
            <div className="pt-2 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setSelectedDoc(null)}>Cancel</Button>
              <Button variant="gradient" icon={Download} onClick={() => setSelectedDoc(null)}>Start Download</Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
