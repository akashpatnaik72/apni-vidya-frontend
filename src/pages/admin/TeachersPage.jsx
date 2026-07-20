import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Star, BookOpen, Mail, Phone, Plus, Search, Filter, Eye, Award } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { EmptyState } from '../../components/ui/EmptyState';

export const TeachersPage = () => {
  const { teachers, addTeacher } = useData();
  const { showToast } = useToast();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [form, setForm] = useState({
    name: '',
    subject: 'Physics (Advanced)',
    experience: '8+ Years',
    phone: '',
    email: '',
    bio: '',
  });

  const handleAddSubmit = (e) => {
    e.preventDefault();
    addTeacher({
      ...form,
      rating: 4.9,
      assignedBatches: ['JEE Super 30 (Batch B)'],
      activeClassesCount: 15,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    });
    showToast(`Added Faculty ${form.name}`, 'success');
    setIsAddModalOpen(false);
    setForm({ name: '', subject: 'Physics (Advanced)', experience: '8+ Years', phone: '', email: '', bio: '' });
  };

  const filteredTeachers = teachers.filter((t) => {
    const matchesSearch =
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.subject.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject = selectedSubject === 'All' || t.subject.includes(selectedSubject);
    return matchesSearch && matchesSubject;
  });

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
            <GraduationCap className="w-7 h-7 text-primary" /> Faculty & Educators Directory
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
            Manage 42 senior faculty leads, subject HODs, student rating benchmarks, and batch assignments.
          </p>
        </div>

        <Button variant="gradient" icon={Plus} onClick={() => setIsAddModalOpen(true)}>
          Add New Faculty Member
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
            placeholder="Search faculty name or subject..."
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white rounded-xl border border-slate-200/80 dark:border-slate-800 focus:border-primary focus:outline-none font-medium"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="px-3 py-2 text-xs bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white rounded-xl border border-slate-200/80 dark:border-slate-800 font-bold"
          >
            <option value="All">All Subjects</option>
            <option value="Physics">Physics</option>
            <option value="Chemistry">Chemistry</option>
            <option value="Mathematics">Mathematics</option>
            <option value="Botany">Botany / Biology</option>
          </select>
        </div>
      </Card>

      {/* Faculty Grid Cards */}
      {filteredTeachers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTeachers.map((t) => (
            <motion.div key={t.id} whileHover={{ y: -4 }} transition={{ duration: 0.2 }} className="h-full">
              <Card topAccent className="h-full flex flex-col justify-between group">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-14 h-14 rounded-2xl object-cover ring-2 ring-primary/30 group-hover:scale-105 transition-transform"
                    />
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-amber-500 font-extrabold text-xs">
                        <Star className="w-4 h-4 fill-current" />
                        <span>{t.rating} / 5.0</span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono block mt-0.5">{t.id}</span>
                    </div>
                  </div>

                  <h3 className="text-lg font-black text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                    {t.name}
                  </h3>
                  <Badge variant="primary" size="sm" className="mt-1">
                    {t.subject}
                  </Badge>

                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 line-clamp-2 font-medium leading-relaxed">
                    {t.bio}
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs space-y-2 font-medium">
                    <div className="flex justify-between text-slate-600 dark:text-slate-300">
                      <span className="text-slate-400">Experience:</span>
                      <span className="font-bold">{t.experience}</span>
                    </div>
                    <div className="flex justify-between text-slate-600 dark:text-slate-300">
                      <span className="text-slate-400">Active Batches:</span>
                      <span className="font-bold">{t.assignedBatches.length} Classes</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                  <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                    {t.performance}% Rating
                  </span>
                  <Button variant="ghost" size="sm" icon={Eye} onClick={() => setSelectedTeacher(t)}>
                    View Portfolio
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No Faculty Found"
          description="No teachers match your search or subject filter."
          actionLabel="Reset Search"
          onAction={() => { setSearchQuery(''); setSelectedSubject('All'); }}
        />
      )}

      {/* Teacher Portfolio Modal */}
      {selectedTeacher && (
        <Modal
          isOpen={!!selectedTeacher}
          onClose={() => setSelectedTeacher(null)}
          title={`Faculty Credentials — ${selectedTeacher.name}`}
          subtitle={`${selectedTeacher.subject} • ${selectedTeacher.experience}`}
        >
          <div className="space-y-4 text-xs">
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <img src={selectedTeacher.avatar} alt={selectedTeacher.name} className="w-16 h-16 rounded-2xl object-cover ring-2 ring-primary/30" />
              <div>
                <h4 className="font-extrabold text-slate-900 dark:text-white text-base">{selectedTeacher.name}</h4>
                <p className="text-primary font-bold">{selectedTeacher.subject}</p>
                <p className="text-slate-400 text-[11px] mt-0.5">{selectedTeacher.email} • {selectedTeacher.phone}</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2">
              <span className="font-extrabold text-slate-900 dark:text-white text-sm block">Educator Bio & Background</span>
              <p className="text-slate-600 dark:text-slate-300 font-medium leading-relaxed">{selectedTeacher.bio}</p>
            </div>

            <div className="pt-2 flex justify-end">
              <Button variant="outline" onClick={() => setSelectedTeacher(null)}>Close Window</Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Add Teacher Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Faculty Member"
        subtitle="Register new educator profile and subject specialization"
      >
        <form onSubmit={handleAddSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
              Faculty Full Name
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Dr. R. K. Handa"
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Subject Stream
              </label>
              <select
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold"
              >
                <option>Physics (Advanced)</option>
                <option>Organic & Inorganic Chemistry</option>
                <option>Mathematics & Calculus</option>
                <option>Botany & Zoology</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Teaching Experience
              </label>
              <input
                type="text"
                required
                value={form.experience}
                onChange={(e) => setForm({ ...form, experience: e.target.value })}
                placeholder="e.g. 12+ Years"
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
              Short Bio & Background
            </label>
            <textarea
              rows={3}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              placeholder="Educator qualifications, achievements, ex-institutes..."
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-medium"
            />
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
            <Button variant="outline" type="button" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
            <Button variant="gradient" type="submit" icon={Plus}>Register Faculty</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
