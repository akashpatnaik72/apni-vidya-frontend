import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Users, Clock, Plus, Search, Filter, Eye, CheckCircle2, Award } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { EmptyState } from '../../components/ui/EmptyState';

export const CoursesPage = () => {
  const { courses, addCourse } = useData();
  const { showToast } = useToast();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCourseForSyllabus, setSelectedCourseForSyllabus] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [newCourseForm, setNewCourseForm] = useState({
    name: '',
    category: 'Engineering',
    targetExam: 'JEE Main & Advanced 2027',
    duration: '24 Months',
    totalFee: 135000,
    modulesCount: 24,
    description: '',
  });

  const handleAddSubmit = (e) => {
    e.preventDefault();
    addCourse(newCourseForm);
    showToast(`Created Course ${newCourseForm.name}`, 'success');
    setIsAddModalOpen(false);
    setNewCourseForm({
      name: '',
      category: 'Engineering',
      targetExam: 'JEE Main & Advanced 2027',
      duration: '24 Months',
      totalFee: 135000,
      modulesCount: 24,
      description: '',
    });
  };

  const filteredCourses = courses.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.targetExam.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || c.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
            <BookOpen className="w-7 h-7 text-primary" /> Academic Programs & Courses
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
            Manage 18 competitive courses, syllabus progress tracking, fee structures and enrollment stats.
          </p>
        </div>

        <Button variant="gradient" icon={Plus} onClick={() => setIsAddModalOpen(true)}>
          Create New Course
        </Button>
      </div>

      {/* Filter Toolbar */}
      <Card padding="p-4" className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search course title or exam..."
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white rounded-xl border border-slate-200/80 dark:border-slate-800 focus:border-primary focus:outline-none font-medium"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 text-xs bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white rounded-xl border border-slate-200/80 dark:border-slate-800 font-bold"
          >
            <option value="All">All Categories</option>
            <option value="Engineering">Engineering (IIT-JEE)</option>
            <option value="Medical">Medical (NEET)</option>
            <option value="Foundation">Foundation (Class 9-10)</option>
            <option value="Crash Course">Crash Course</option>
          </select>
        </div>
      </Card>

      {/* Course Cards Grid */}
      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCourses.map((c) => (
            <motion.div key={c.id} whileHover={{ y: -4 }} transition={{ duration: 0.2 }} className="h-full">
              <Card topAccent className="h-full flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <Badge variant="primary" size="sm">{c.category}</Badge>
                    <span className="text-xs font-mono font-bold text-slate-400">{c.id}</span>
                  </div>

                  <h3 className="text-xl font-black text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                    {c.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">{c.description}</p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">Duration</span>
                      <span className="font-extrabold text-slate-900 dark:text-white">{c.duration}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">Enrolled</span>
                      <span className="font-extrabold text-primary">{c.enrolledStudents} Rankers</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">Modules</span>
                      <span className="font-extrabold text-slate-900 dark:text-white">{c.modulesCount} Chapters</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Fee</span>
                      <span className="font-black text-emerald-600 dark:text-emerald-400">₹{c.totalFee.toLocaleString()}</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                      <span className="text-slate-600 dark:text-slate-400">Syllabus Completion Gauge</span>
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
                  <Button variant="ghost" size="sm" icon={Eye} onClick={() => setSelectedCourseForSyllabus(c)}>
                    View Syllabus Matrix
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No Courses Found"
          description="No academic programs match your search term."
          actionLabel="Reset Search"
          onAction={() => { setSearchQuery(''); setSelectedCategory('All'); }}
        />
      )}

      {/* Syllabus Matrix Modal */}
      {selectedCourseForSyllabus && (
        <Modal
          isOpen={!!selectedCourseForSyllabus}
          onClose={() => setSelectedCourseForSyllabus(null)}
          title={`Syllabus Breakdown — ${selectedCourseForSyllabus.name}`}
          subtitle={`Total Modules: ${selectedCourseForSyllabus.modulesCount} • Target: ${selectedCourseForSyllabus.targetExam}`}
        >
          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-slate-800/60 border border-blue-100 dark:border-slate-700 space-y-1 font-bold text-slate-900 dark:text-white">
              <span>Course Syllabus Completion: {selectedCourseForSyllabus.progress}%</span>
              <p className="text-slate-500 font-medium">All 500+ hours of video lectures and problem solving DPPs mapped to NTA blueprint.</p>
            </div>

            <div className="pt-2 flex justify-end">
              <Button variant="outline" onClick={() => setSelectedCourseForSyllabus(null)}>Close Window</Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Add Course Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Create New Academic Course"
        subtitle="Define course category, target competitive exam, duration and fees"
      >
        <form onSubmit={handleAddSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
              Course Title
            </label>
            <input
              type="text"
              required
              value={newCourseForm.name}
              onChange={(e) => setNewCourseForm({ ...newCourseForm, name: e.target.value })}
              placeholder="e.g. IIT-JEE 2-Year Pinnacle Program"
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Category
              </label>
              <select
                value={newCourseForm.category}
                onChange={(e) => setNewCourseForm({ ...newCourseForm, category: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold"
              >
                <option>Engineering</option>
                <option>Medical</option>
                <option>Foundation</option>
                <option>Crash Course</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Target Exam
              </label>
              <input
                type="text"
                required
                value={newCourseForm.targetExam}
                onChange={(e) => setNewCourseForm({ ...newCourseForm, targetExam: e.target.value })}
                placeholder="e.g. JEE Main & Advanced 2027"
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Total Course Fee (₹)
              </label>
              <input
                type="number"
                required
                value={newCourseForm.totalFee}
                onChange={(e) => setNewCourseForm({ ...newCourseForm, totalFee: Number(e.target.value) })}
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Duration
              </label>
              <input
                type="text"
                required
                value={newCourseForm.duration}
                onChange={(e) => setNewCourseForm({ ...newCourseForm, duration: e.target.value })}
                placeholder="e.g. 24 Months"
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
              Course Description
            </label>
            <textarea
              rows={3}
              value={newCourseForm.description}
              onChange={(e) => setNewCourseForm({ ...newCourseForm, description: e.target.value })}
              placeholder="Short course highlights and syllabus features..."
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-medium"
            />
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
            <Button variant="outline" type="button" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
            <Button variant="gradient" type="submit" icon={Plus}>Publish Course</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
